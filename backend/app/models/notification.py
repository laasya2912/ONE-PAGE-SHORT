from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


# Notification processing status
NotificationStatus = Literal[
    "uploaded",
    "processing",
    "processed",
    "failed"
]


# Notification response schema
class NotificationResponse(BaseModel):

    id: str

    application_id: str

    user_id: str

    original_filename: str

    file_size: int = Field(ge=0)

    content_type: str = "application/pdf"

    page_count: int = Field(default=0, ge=0)

    extracted_text_length: int = Field(default=0, ge=0)

    status: NotificationStatus = "uploaded"

    uploaded_at: datetime

    updated_at: datetime


# Notification deletion response
class NotificationDeleteResponse(BaseModel):

    message: str

    application_id: str