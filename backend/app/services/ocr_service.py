from pathlib import Path

import pymupdf
from PIL import Image, ImageStat, ImageFilter

from app.utils.file_handler import DOCUMENT_DIR


# Extract selectable text from PDF
def extract_document_text(file_path: str):

    pages = []

    with pymupdf.open(file_path) as pdf:

        for page_number, page in enumerate(pdf, start=1):

            pages.append({
                "page_number": page_number,
                "text": page.get_text().strip()
            })

    text = "\n\n".join(
        page["text"] for page in pages
    ).strip()

    return {
        "extracted_text": text,
        "pages": pages,
        "requires_ocr": not bool(text)
    }


# Analyze image properties
def analyze_image(file_path: str):

    with Image.open(file_path) as image:

        width, height = image.size

        image_format = image.format

        grayscale = image.convert("L")

        grayscale.thumbnail((1000, 1000))

        statistics = ImageStat.Stat(grayscale)

        brightness = statistics.mean[0]

        contrast = statistics.stddev[0]

        edges = grayscale.filter(
            ImageFilter.FIND_EDGES
        )

        edge_statistics = ImageStat.Stat(edges)

        sharpness_score = edge_statistics.var[0]

        return {
            "width": width,
            "height": height,
            "format": image_format,
            "brightness": round(brightness, 2),
            "contrast": round(contrast, 2),
            "sharpness_score": round(sharpness_score, 2)
        }


# Analyze uploaded document
def analyze_document(document: dict):

    file_path = Path(
        document["file_path"]
    ).resolve()

    if (
        not file_path.is_relative_to(
            DOCUMENT_DIR.resolve()
        )
        or not file_path.is_file()
    ):

        return {
            "document_id": str(document["_id"]),
            "status": "failed",
            "error": "Document file not found"
        }

    result = {
        "document_id": str(document["_id"]),
        "document_type": document["document_type"],
        "original_filename": document["original_filename"],
        "file_size": document["file_size"],
        "content_type": document["content_type"],
        "status": "processed",
        "extracted_text": "",
        "pages": [],
        "image_analysis": None,
        "requires_ocr": False,
        "ocr_status": "not_required"
    }

    try:

        if document["file_extension"] == ".pdf":

            pdf_result = extract_document_text(
                str(file_path)
            )

            result.update(pdf_result)

            result["ocr_status"] = (
                "pending"
                if pdf_result["requires_ocr"]
                else "native_text_extracted"
            )

        else:

            result["image_analysis"] = analyze_image(
                str(file_path)
            )

            if document["document_type"] not in {
                "Photograph",
                "Signature"
            }:

                result["requires_ocr"] = True

                result["ocr_status"] = "pending"

        return result

    except Exception:

        result["status"] = "failed"

        result["error"] = "Unable to analyze document"

        return result