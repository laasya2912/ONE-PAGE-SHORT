from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field, field_validator


# Application status
ApplicationStatus = Literal[
    "draft",
    "documents_uploaded",
    "verification_pending",
    "verifying",
    "verified",
    "verification_failed"
]


# Create application schema
class ApplicationCreate(BaseModel):

    title: str = Field(
        default="New Application",
        min_length=2,
        max_length=200
    )

    @field_validator("title")
    @classmethod
    def validate_title(cls, value: str):

        value = value.strip()

        if len(value) < 2:
            raise ValueError(
                "Application title must contain at least 2 characters"
            )

        return value


# Update application schema
class ApplicationUpdate(BaseModel):

    title: str = Field(
        min_length=2,
        max_length=200
    )

    @field_validator("title")
    @classmethod
    def validate_title(cls, value: str):

        value = value.strip()

        if len(value) < 2:
            raise ValueError(
                "Application title must contain at least 2 characters"
            )

        return value


# Application response schema
class ApplicationResponse(BaseModel):

    id: str

    user_id: str

    title: str

    status: ApplicationStatus = "draft"

    notification_uploaded: bool = False

    documents_uploaded: int = 0

    created_at: datetime

    updated_at: datetime