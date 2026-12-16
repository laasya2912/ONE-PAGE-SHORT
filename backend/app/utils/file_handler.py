from io import BytesIO
from PIL import Image, UnidentifiedImageError
from pathlib import Path
from uuid import uuid4

import pymupdf

from fastapi import UploadFile, HTTPException, status


# Base upload directories
BASE_DIR = Path(__file__).resolve().parents[2]

UPLOAD_DIR = BASE_DIR / "uploads"

NOTIFICATION_DIR = UPLOAD_DIR / "notifications"

DOCUMENT_DIR = UPLOAD_DIR / "documents"


# Create directories if they do not exist
NOTIFICATION_DIR.mkdir(parents=True, exist_ok=True)

DOCUMENT_DIR.mkdir(parents=True, exist_ok=True)


# Maximum file sizes
MAX_NOTIFICATION_SIZE = 20 * 1024 * 1024

MAX_DOCUMENT_SIZE = 10 * 1024 * 1024


# Validate notification PDF
def validate_pdf(file: UploadFile):

    filename = file.filename or ""

    if Path(filename).suffix.lower() != ".pdf":

        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only PDF files are allowed"
        )

    file.file.seek(0)

    content = file.file.read(MAX_NOTIFICATION_SIZE + 1)

    file.file.seek(0)

    if not content:

        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file is empty"
        )

    if len(content) > MAX_NOTIFICATION_SIZE:

        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="PDF file size must not exceed 20 MB"
        )

    if not content.startswith(b"%PDF-"):

        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid PDF file content"
        )

    return content


# Extract text and page information
def extract_pdf_text(content: bytes):

    try:

        with pymupdf.open(
            stream=content,
            filetype="pdf"
        ) as pdf:

            if pdf.needs_pass:

                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Password-protected PDFs are not supported"
                )

            page_count = len(pdf)

            if page_count == 0:

                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="PDF does not contain any pages"
                )

            if page_count > 300:

                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="PDF must not exceed 300 pages"
                )

            pages = []

            for page_number, page in enumerate(pdf, start=1):

                pages.append({
                    "page_number": page_number,
                    "text": page.get_text().strip()
                })

            extracted_text = "\n\n".join(
                page["text"] for page in pages
            ).strip()

            return {
                "page_count": page_count,
                "extracted_text": extracted_text,
                "extracted_text_length": len(extracted_text),
                "pages": pages,
                "requires_ocr": not bool(extracted_text)
            }

    except HTTPException:

        raise

    except Exception:

        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Unable to read PDF. File may be corrupted"
        )


# Save notification PDF
def save_notification_file(content: bytes):

    unique_filename = f"{uuid4().hex}.pdf"

    file_path = NOTIFICATION_DIR / unique_filename

    try:

        with open(file_path, "xb") as output_file:

            output_file.write(content)

    except OSError:

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to save notification file"
        )

    return {
        "stored_filename": unique_filename,
        "file_path": str(file_path),
        "file_size": len(content)
    }


# Safely delete a stored file
def delete_file(file_path: str):

    path = Path(file_path).resolve()

    allowed_directory = UPLOAD_DIR.resolve()

    if not path.is_relative_to(allowed_directory):

        return False

    try:

        if path.is_file():

            path.unlink()

        return True

    except OSError:

        return False
        # Supported document formats
ALLOWED_DOCUMENT_EXTENSIONS = {
    ".pdf",
    ".jpg",
    ".jpeg",
    ".png"
}

IMAGE_ONLY_DOCUMENTS = {
    "Photograph",
    "Signature"
}

IMAGE_EXTENSIONS = {
    ".jpg",
    ".jpeg",
    ".png"
}


# Validate supporting document
def validate_document(
    file: UploadFile,
    document_type: str
):

    filename = file.filename or ""

    extension = Path(filename).suffix.lower()

    if extension not in ALLOWED_DOCUMENT_EXTENSIONS:

        raise HTTPException(
            status_code=400,
            detail="Only PDF, JPG, JPEG and PNG files are supported"
        )

    if (
        document_type in IMAGE_ONLY_DOCUMENTS
        and extension not in IMAGE_EXTENSIONS
    ):

        raise HTTPException(
            status_code=400,
            detail=f"{document_type} must be a JPG, JPEG or PNG image"
        )

    file.file.seek(0)

    content = file.file.read(MAX_DOCUMENT_SIZE + 1)

    file.file.seek(0)

    if not content:

        raise HTTPException(
            status_code=400,
            detail="Uploaded document is empty"
        )

    if len(content) > MAX_DOCUMENT_SIZE:

        raise HTTPException(
            status_code=413,
            detail="Document size must not exceed 10 MB"
        )

    metadata = {
        "file_extension": extension,
        "file_size": len(content),
        "width": None,
        "height": None,
        "page_count": None,
        "content_type": None
    }

    # Validate PDF documents
    if extension == ".pdf":

        if not content.startswith(b"%PDF-"):

            raise HTTPException(
                status_code=400,
                detail="Invalid PDF content"
            )

        try:

            with pymupdf.open(
                stream=content,
                filetype="pdf"
            ) as pdf:

                if pdf.needs_pass:

                    raise HTTPException(
                        status_code=400,
                        detail="Password-protected PDFs are not supported"
                    )

                if len(pdf) == 0:

                    raise HTTPException(
                        status_code=400,
                        detail="PDF does not contain any pages"
                    )

                if len(pdf) > 100:

                    raise HTTPException(
                        status_code=400,
                        detail="Supporting documents must not exceed 100 pages"
                    )

                metadata["page_count"] = len(pdf)

                metadata["content_type"] = "application/pdf"

        except HTTPException:

            raise

        except Exception:

            raise HTTPException(
                status_code=400,
                detail="Invalid or corrupted PDF"
            )

    # Validate image documents
    else:

        try:

            with Image.open(BytesIO(content)) as image:

                width, height = image.size

                image_format = image.format

                if width * height > 25_000_000:

                    raise HTTPException(
                        status_code=400,
                        detail="Image resolution is too large"
                    )

                if image_format not in {"JPEG", "PNG"}:

                    raise HTTPException(
                        status_code=400,
                        detail="Unsupported image format"
                    )

                expected_format = (
                    "PNG"
                    if extension == ".png"
                    else "JPEG"
                )

                if image_format != expected_format:

                    raise HTTPException(
                        status_code=400,
                        detail="Image content does not match file extension"
                    )

                image.verify()

            # Confirm that the image can be decoded
            with Image.open(BytesIO(content)) as image:

                image.load()

            metadata["width"] = width

            metadata["height"] = height

            metadata["content_type"] = (
                "image/png"
                if image_format == "PNG"
                else "image/jpeg"
            )

        except HTTPException:

            raise

        except (
            UnidentifiedImageError,
            OSError,
            ValueError,
            SyntaxError,
            Image.DecompressionBombError
        ):

            raise HTTPException(
                status_code=400,
                detail="Invalid or corrupted image"
            )

    return content, metadata


# Save supporting document
def save_document_file(
    content: bytes,
    extension: str
):

    if extension not in ALLOWED_DOCUMENT_EXTENSIONS:

        raise HTTPException(
            status_code=400,
            detail="Unsupported document extension"
        )

    unique_filename = f"{uuid4().hex}{extension}"

    file_path = DOCUMENT_DIR / unique_filename

    try:

        with open(file_path, "xb") as output_file:

            output_file.write(content)

    except OSError:

        raise HTTPException(
            status_code=500,
            detail="Unable to save document"
        )

    return {
        "stored_filename": unique_filename,
        "file_path": str(file_path),
        "file_size": len(content)
    }