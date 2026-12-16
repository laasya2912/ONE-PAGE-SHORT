from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


# Supported document types
DocumentType = Literal[
    "Educational Certificate",
    "Caste Certificate",
    "Income Certificate",
    "Identity Proof",
    "Photograph",
    "Signature"
]


# Document processing status
DocumentStatus = Literal[
    "uploaded",
    "processing",
    "processed",
    "failed"
]


# Document response schema
class DocumentResponse(BaseModel):

    id: str

    application_id: str

    user_id: str

    document_type: DocumentType

    original_filename: str

    file_size: int = Field(ge=0)

    content_type: str

    file_extension: str

    width: int | None = None

    height: int | None = None

    page_count: int | None = None

    status: DocumentStatus = "uploaded"

    uploaded_at: datetime

    updated_at: datetime


# Document deletion response
class DocumentDeleteResponse(BaseModel):

    message: str

    application_id: str

    document_type: DocumentType