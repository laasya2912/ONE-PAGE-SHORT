from app.services.notification_service import (
    get_notification_record
)


# Prepare notification data for the RAG engine
def prepare_notification_context(
    application_id: str,
    user_id: str
):

    notification = get_notification_record(
        application_id,
        user_id
    )

    return {
        "notification_id": str(notification["_id"]),
        "application_id": application_id,
        "filename": notification["original_filename"],
        "file_path": notification["file_path"],
        "page_count": notification["page_count"],
        "extracted_text": notification.get(
            "extracted_text", ""
        ),
        "pages": notification.get("pages", []),
        "requires_ocr": notification.get(
            "requires_ocr", False
        )
    }


# Extract requirements using the RAG engine
def extract_requirements(
    application_id: str,
    user_id: str
):

    context = prepare_notification_context(
        application_id,
        user_id
    )

    if context["requires_ocr"]:

        return {
            "status": "ocr_required",
            "message": "Notification requires OCR processing",
            "required_documents": [],
            "eligibility_criteria": [],
            "photograph_requirements": {},
            "signature_requirements": {},
            "important_dates": [],
            "source_references": []
        }

    # Integration point for teammate's RAG engine
    # Replace this response with actual RAG output

    return {
        "status": "pending",
        "message": "RAG engine integration is pending",
        "notification_id": context["notification_id"],
        "required_documents": [],
        "eligibility_criteria": [],
        "photograph_requirements": {},
        "signature_requirements": {},
        "important_dates": [],
        "source_references": []
    }