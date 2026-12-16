from datetime import datetime, timezone

from bson import ObjectId
from fastapi import HTTPException, status

from app.config.database import applications_collection

from app.models.application import (
    ApplicationCreate,
    ApplicationUpdate
)


# Convert MongoDB document into API response
def serialize_application(application):

    return {
        "id": str(application["_id"]),
        "user_id": str(application["user_id"]),
        "title": application["title"],
        "status": application.get("status", "draft"),
        "notification_uploaded": application.get(
            "notification_uploaded", False
        ),
        "documents_uploaded": application.get(
            "documents_uploaded", 0
        ),
        "created_at": application["created_at"],
        "updated_at": application["updated_at"]
    }


# Validate application ID and ownership
def get_owned_application(application_id: str, user_id: str):

    if not ObjectId.is_valid(application_id):

        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid application ID"
        )

    application = applications_collection.find_one({
        "_id": ObjectId(application_id),
        "user_id": user_id
    })

    if not application:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Application not found"
        )

    return application


# Create new application
def create_application(
    application: ApplicationCreate,
    user_id: str
):

    now = datetime.now(timezone.utc)

    new_application = {
        "user_id": user_id,
        "title": application.title,
        "status": "draft",
        "notification_uploaded": False,
        "documents_uploaded": 0,
        "created_at": now,
        "updated_at": now
    }

    result = applications_collection.insert_one(
        new_application
    )

    new_application["_id"] = result.inserted_id

    return serialize_application(new_application)


# Get all applications belonging to a user
def get_applications(user_id: str):

    applications = applications_collection.find({
        "user_id": user_id
    }).sort("created_at", -1)

    return [
        serialize_application(application)
        for application in applications
    ]


# Get a specific application
def get_application(application_id: str, user_id: str):

    application = get_owned_application(
        application_id,
        user_id
    )

    return serialize_application(application)


# Update application title
def update_application(
    application_id: str,
    application: ApplicationUpdate,
    user_id: str
):

    get_owned_application(application_id, user_id)

    applications_collection.update_one(
        {
            "_id": ObjectId(application_id),
            "user_id": user_id
        },
        {
            "$set": {
                "title": application.title,
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )

    return get_application(application_id, user_id)


# Delete an empty draft application
def delete_application(application_id: str, user_id: str):

    application = get_owned_application(
        application_id,
        user_id
    )

    if (
        application.get("status") != "draft"
        or application.get("notification_uploaded", False)
        or application.get("documents_uploaded", 0) > 0
    ):

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Only empty draft applications can be deleted"
        )

    result = applications_collection.delete_one({
        "_id": ObjectId(application_id),
        "user_id": user_id,
        "status": "draft",
        "notification_uploaded": False,
        "documents_uploaded": 0
    })

    if result.deleted_count == 0:

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Application could not be deleted"
        )

    return {
        "message": "Application deleted successfully"
    }