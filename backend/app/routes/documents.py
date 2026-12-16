from pathlib import Path

from fastapi import (
    APIRouter,
    Depends,
    UploadFile,
    File,
    Form,
    HTTPException
)

from fastapi.responses import FileResponse

from app.models.document import (
    DocumentType,
    DocumentResponse,
    DocumentDeleteResponse
)

from app.services.document_service import (
    upload_document,
    get_documents,
    get_document,
    get_document_record,
    delete_document
)

from app.utils.dependencies import get_current_user

from app.utils.file_handler import DOCUMENT_DIR


router = APIRouter(
    prefix="/api/documents",
    tags=["Documents"]
)


# Upload or replace supporting document
@router.post(
    "/{application_id}/upload",
    response_model=DocumentResponse
)
def upload(
    application_id: str,
    document_type: DocumentType = Form(...),
    file: UploadFile = File(...),
    current_user: dict = Depends(get_current_user)
):

    return upload_document(
        application_id,
        current_user["id"],
        document_type,
        file
    )


# Retrieve all uploaded documents
@router.get(
    "/{application_id}",
    response_model=list[DocumentResponse]
)
def get_all(
    application_id: str,
    current_user: dict = Depends(get_current_user)
):

    return get_documents(
        application_id,
        current_user["id"]
    )


# Retrieve a specific document
@router.get(
    "/{application_id}/{document_type}",
    response_model=DocumentResponse
)
def get_one(
    application_id: str,
    document_type: DocumentType,
    current_user: dict = Depends(get_current_user)
):

    return get_document(
        application_id,
        current_user["id"],
        document_type
    )


# Download a supporting document
@router.get(
    "/{application_id}/{document_type}/download"
)
def download(
    application_id: str,
    document_type: DocumentType,
    current_user: dict = Depends(get_current_user)
):

    document = get_document_record(
        application_id,
        current_user["id"],
        document_type
    )

    file_path = Path(
        document["file_path"]
    ).resolve()

    if (
        not file_path.is_relative_to(
            DOCUMENT_DIR.resolve()
        )
        or not file_path.is_file()
    ):

        raise HTTPException(
            status_code=404,
            detail="Document file not found"
        )

    return FileResponse(
        path=file_path,
        media_type=document["content_type"],
        filename=document["original_filename"]
    )


# Delete a supporting document
@router.delete(
    "/{application_id}/{document_type}",
    response_model=DocumentDeleteResponse
)
def delete(
    application_id: str,
    document_type: DocumentType,
    current_user: dict = Depends(get_current_user)
):

    return delete_document(
        application_id,
        current_user["id"],
        document_type
    )