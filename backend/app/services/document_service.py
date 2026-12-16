from datetime import datetime, timezone
from pathlib import Path

from bson import ObjectId
from fastapi import UploadFile, HTTPException
from pymongo.errors import PyMongoError

from app.config.database import (
    documents_collection,
    applications_collection
)

from app.services.application_service import (
    get_owned_application
)

from app.utils.file_handler import (
    validate_document,
    save_document_file,
    delete_file
)


# Convert MongoDB document into API response
def serialize_document(document):

    return {
        "id": str(document["_id"]),
        "application_id": document["application_id"],
        "user_id": document["user_id"],
        "document_type": document["document_type"],
        "original_filename": document["original_filename"],
        "file_size": document["file_size"],
        "content_type": document["content_type"],
        "file_extension": document["file_extension"],
        "width": document.get("width"),
        "height": document.get("height"),
        "page_count": document.get("page_count"),
        "status": document.get("status", "uploaded"),
        "uploaded_at": document["uploaded_at"],
        "updated_at": document["updated_at"]
    }


# Update application document count
def update_document_count(application_id: str, user_id: str):

    count = documents_collection.count_documents({
        "application_id": application_id,
        "user_id": user_id
    })

    applications_collection.update_one(
        {
            "_id": ObjectId(application_id),
            "user_id": user_id
        },
        {
            "$set": {
                "documents_uploaded": count,
                "status": (
                    "documents_uploaded"
                    if count > 0
                    else "draft"
                ),
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )

    return count


# Upload or replace a document
def upload_document(
    application_id: str,
    user_id: str,
    document_type: str,
    file: UploadFile
):

    application = get_owned_application(
        application_id,
        user_id
    )

    application_id = str(application["_id"])

    if application["status"] == "verifying":

        raise HTTPException(
            status_code=409,
            detail="Verification is currently in progress"
        )

    # Validate document
    content, metadata = validate_document(
        file,
        document_type
    )

    query = {
        "application_id": application_id,
        "user_id": user_id,
        "document_type": document_type
    }

    existing_document = documents_collection.find_one(query)

    # Save document locally
    saved_file = save_document_file(
        content,
        metadata["file_extension"]
    )

    now = datetime.now(timezone.utc)

    original_filename = Path(
        (file.filename or "document").replace("\\", "/")
    ).name

    document_data = {
        "application_id": application_id,
        "user_id": user_id,
        "document_type": document_type,
        "original_filename": original_filename,
        "stored_filename": saved_file["stored_filename"],
        "file_path": saved_file["file_path"],
        "file_size": metadata["file_size"],
        "content_type": metadata["content_type"],
        "file_extension": metadata["file_extension"],
        "width": metadata["width"],
        "height": metadata["height"],
        "page_count": metadata["page_count"],
        "status": "uploaded",
        "uploaded_at": now,
        "updated_at": now
    }

    try:

        documents_collection.update_one(
            query,
            {"$set": document_data},
            upsert=True
        )

    except PyMongoError:

        delete_file(saved_file["file_path"])

        raise HTTPException(
            status_code=500,
            detail="Unable to store document details"
        )

    # Remove previous file after replacement
    if existing_document:

        delete_file(existing_document["file_path"])

    # Update application document count
    update_document_count(
        application_id,
        user_id
    )

    document = documents_collection.find_one(query)

    return serialize_document(document)


# Retrieve all documents for an application
def get_documents(
    application_id: str,
    user_id: str
):

    application = get_owned_application(
        application_id,
        user_id
    )

    documents = documents_collection.find({
        "application_id": str(application["_id"]),
        "user_id": user_id
    }).sort("uploaded_at", -1)

    return [
        serialize_document(document)
        for document in documents
    ]


# Retrieve internal document record
def get_document_record(
    application_id: str,
    user_id: str,
    document_type: str
):

    application = get_owned_application(
        application_id,
        user_id
    )

    document = documents_collection.find_one({
        "application_id": str(application["_id"]),
        "user_id": user_id,
        "document_type": document_type
    })

    if not document:

        raise HTTPException(
            status_code=404,
            detail=f"{document_type} not uploaded"
        )

    return document


# Retrieve specific document details
def get_document(
    application_id: str,
    user_id: str,
    document_type: str
):

    document = get_document_record(
        application_id,
        user_id,
        document_type
    )

    return serialize_document(document)


# Delete document
def delete_document(
    application_id: str,
    user_id: str,
    document_type: str
):

    application = get_owned_application(
        application_id,
        user_id
    )

    application_id = str(application["_id"])

    if application["status"] == "verifying":

        raise HTTPException(
            status_code=409,
            detail="Verification is currently in progress"
        )

    document = get_document_record(
        application_id,
        user_id,
        document_type
    )

    result = documents_collection.delete_one({
        "_id": document["_id"],
        "user_id": user_id
    })

    if result.deleted_count == 0:

        raise HTTPException(
            status_code=404,
            detail="Document not found"
        )

    delete_file(document["file_path"])

    update_document_count(
        application_id,
        user_id
    )

    return {
        "message": "Document deleted successfully",
        "application_id": application_id,
        "document_type": document_type
    }