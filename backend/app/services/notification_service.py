from datetime import datetime, timezone
from pathlib import Path

from bson import ObjectId
from fastapi import UploadFile, HTTPException, status
from pymongo.errors import PyMongoError

from app.config.database import (
    notifications_collection,
    applications_collection
)

from app.services.application_service import (
    get_owned_application
)

from app.utils.file_handler import (
    validate_pdf,
    extract_pdf_text,
    save_notification_file,
    delete_file
)


# Convert MongoDB document into API response
def serialize_notification(notification):

    return {
        "id": str(notification["_id"]),
        "application_id": notification["application_id"],
        "user_id": notification["user_id"],
        "original_filename": notification["original_filename"],
        "file_size": notification["file_size"],
        "content_type": notification["content_type"],
        "page_count": notification["page_count"],
        "extracted_text_length": notification["extracted_text_length"],
        "status": notification["status"],
        "uploaded_at": notification["uploaded_at"],
        "updated_at": notification["updated_at"]
    }


# Upload or replace notification PDF
def upload_notification(
    application_id: str,
    user_id: str,
    file: UploadFile
):

    application = get_owned_application(
        application_id,
        user_id
    )

    application_id = str(application["_id"])

    if application["status"] == "verifying":

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Verification is currently in progress"
        )

    # Validate PDF
    content = validate_pdf(file)

    # Extract PDF text
    pdf_data = extract_pdf_text(content)

    # Prevent oversized MongoDB records
    if len(pdf_data["extracted_text"].encode("utf-8")) > 5 * 1024 * 1024:

        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="Extracted PDF text is too large"
        )

    # Save PDF locally
    saved_file = save_notification_file(content)

    now = datetime.now(timezone.utc)

    query = {
        "application_id": application_id,
        "user_id": user_id
    }

    # Check for an existing notification
    existing_notification = notifications_collection.find_one(query)

    original_filename = Path(
        (file.filename or "notification.pdf").replace("\\", "/")
    ).name

    notification_data = {
        "application_id": application_id,
        "user_id": user_id,
        "original_filename": original_filename,
        "stored_filename": saved_file["stored_filename"],
        "file_path": saved_file["file_path"],
        "file_size": saved_file["file_size"],
        "content_type": "application/pdf",
        "page_count": pdf_data["page_count"],
        "extracted_text": pdf_data["extracted_text"],
        "extracted_text_length": pdf_data["extracted_text_length"],
        "pages": pdf_data["pages"],
        "requires_ocr": pdf_data["requires_ocr"],
        "status": (
            "uploaded"
            if pdf_data["requires_ocr"]
            else "processed"
        ),
        "uploaded_at": now,
        "updated_at": now
    }

    try:

        notifications_collection.update_one(
            query,
            {"$set": notification_data},
            upsert=True
        )

    except PyMongoError:

        delete_file(saved_file["file_path"])

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to store notification details"
        )

    # Update application status
    applications_collection.update_one(
        {
            "_id": ObjectId(application_id),
            "user_id": user_id
        },
        {
            "$set": {
                "notification_uploaded": True,
                "status": (
                    "documents_uploaded"
                    if application.get("documents_uploaded", 0) > 0
                    else "draft"
                ),
                "updated_at": now
            }
        }
    )

    # Remove old PDF after successful replacement
    if existing_notification:

        delete_file(existing_notification["file_path"])

    notification = notifications_collection.find_one(query)

    return serialize_notification(notification)


# Retrieve notification details
def get_notification(
    application_id: str,
    user_id: str
):

    application = get_owned_application(
        application_id,
        user_id
    )

    notification = notifications_collection.find_one({
        "application_id": str(application["_id"]),
        "user_id": user_id
    })

    if not notification:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No notification uploaded for this application"
        )

    return serialize_notification(notification)


# Retrieve stored notification for internal processing
def get_notification_record(
    application_id: str,
    user_id: str
):

    application = get_owned_application(
        application_id,
        user_id
    )

    notification = notifications_collection.find_one({
        "application_id": str(application["_id"]),
        "user_id": user_id
    })

    if not notification:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Notification not found"
        )

    return notification


# Delete notification
def delete_notification(
    application_id: str,
    user_id: str
):

    application = get_owned_application(
        application_id,
        user_id
    )

    application_id = str(application["_id"])

    if application["status"] == "verifying":

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Verification is currently in progress"
        )

    notification = get_notification_record(
        application_id,
        user_id
    )

    notifications_collection.delete_one({
        "_id": notification["_id"],
        "user_id": user_id
    })

    applications_collection.update_one(
        {
            "_id": ObjectId(application_id),
            "user_id": user_id
        },
        {
            "$set": {
                "notification_uploaded": False,
                "status": (
                    "documents_uploaded"
                    if application.get("documents_uploaded", 0) > 0
                    else "draft"
                ),
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )

    delete_file(notification["file_path"])

    return {
        "message": "Notification deleted successfully",
        "application_id": application_id
    }