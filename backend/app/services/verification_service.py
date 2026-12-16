from datetime import datetime, timezone

from bson import ObjectId
from fastapi import HTTPException

from app.config.database import (
    applications_collection,
    documents_collection,
    verification_results_collection
)

from app.services.application_service import (
    get_owned_application
)

from app.services.notification_service import (
    get_notification_record
)

from app.services.ocr_service import analyze_document

from app.services.rag_service import extract_requirements


# Create a verification finding
def create_finding(
    category,
    severity,
    message,
    recommendation,
    source_page=None
):

    return {
        "category": category,
        "severity": severity,
        "message": message,
        "recommendation": recommendation,
        "source_page": source_page
    }


# Check required documents
def check_required_documents(requirements, documents):

    findings = []

    uploaded_types = {
        document["document_type"]
        for document in documents
    }

    for requirement in requirements:

        document_type = requirement.get("document_type")

        if not document_type:
            continue

        if document_type not in uploaded_types:

            if (
                requirement.get("mandatory") is True
                and not requirement.get("condition")
            ):

                findings.append(
                    create_finding(
                        category="Missing Document",
                        severity="high",
                        message=f"{document_type} is missing",
                        recommendation=f"Upload {document_type}",
                        source_page=requirement.get("source_page")
                    )
                )

            elif requirement.get("condition"):

                findings.append(
                    create_finding(
                        category="Conditional Requirement",
                        severity="medium",
                        message=(
                            f"{document_type} may be required: "
                            f"{requirement['condition']}"
                        ),
                        recommendation=(
                            "Confirm whether this condition applies to you"
                        ),
                        source_page=requirement.get("source_page")
                    )
                )

    return findings


# Check photograph and signature requirements
def check_image_requirements(document, requirements):

    findings = []

    document_type = document["document_type"]

    source_page = requirements.get("source_page")

    file_size_kb = document["file_size"] / 1024

    extension = document["file_extension"].lstrip(".").lower()

    allowed_formats = [
        str(value).lower().lstrip(".")
        for value in requirements.get("allowed_formats", [])
    ]

    if extension in {"jpg", "jpeg"}:
        extension = "jpeg"

    allowed_formats = [
        "jpeg" if value == "jpg" else value
        for value in allowed_formats
    ]

    # File format validation
    if allowed_formats and extension not in allowed_formats:

        findings.append(
            create_finding(
                category=document_type,
                severity="high",
                message=f"Invalid {document_type.lower()} format",
                recommendation=(
                    f"Use one of these formats: "
                    f"{', '.join(allowed_formats)}"
                ),
                source_page=source_page
            )
        )

    # Minimum file size
    min_size = requirements.get("min_size_kb")

    if min_size is not None and file_size_kb < min_size:

        findings.append(
            create_finding(
                category=document_type,
                severity="high",
                message=(
                    f"{document_type} file size is "
                    f"{file_size_kb:.2f} KB"
                ),
                recommendation=(
                    f"File size must be at least {min_size} KB"
                ),
                source_page=source_page
            )
        )

    # Maximum file size
    max_size = requirements.get("max_size_kb")

    if max_size is not None and file_size_kb > max_size:

        findings.append(
            create_finding(
                category=document_type,
                severity="high",
                message=(
                    f"{document_type} exceeds the allowed file size"
                ),
                recommendation=(
                    f"Reduce file size to {max_size} KB or less"
                ),
                source_page=source_page
            )
        )

    # Image dimensions
    required_width = requirements.get("width")
    required_height = requirements.get("height")

    if (
        required_width is not None
        and document.get("width") != required_width
    ):

        findings.append(
            create_finding(
                category=document_type,
                severity="high",
                message=f"Incorrect {document_type.lower()} width",
                recommendation=f"Required width: {required_width} pixels",
                source_page=source_page
            )
        )

    if (
        required_height is not None
        and document.get("height") != required_height
    ):

        findings.append(
            create_finding(
                category=document_type,
                severity="high",
                message=f"Incorrect {document_type.lower()} height",
                recommendation=f"Required height: {required_height} pixels",
                source_page=source_page
            )
        )

    return findings


# Main application verification
def verify_application(application_id: str, user_id: str):

    application = get_owned_application(
        application_id,
        user_id
    )

    application_id = str(application["_id"])

    # Ensure notification exists
    get_notification_record(application_id, user_id)

    documents = list(
        documents_collection.find({
            "application_id": application_id,
            "user_id": user_id
        })
    )

    if not documents:

        raise HTTPException(
            status_code=400,
            detail="Upload at least one supporting document"
        )

    # Prevent duplicate verification requests
    lock = applications_collection.update_one(
        {
            "_id": ObjectId(application_id),
            "user_id": user_id,
            "status": {"$ne": "verifying"}
        },
        {
            "$set": {
                "status": "verifying",
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )

    if lock.matched_count == 0:

        raise HTTPException(
            status_code=409,
            detail="Verification is already in progress"
        )

    try:

        findings = []

        document_analysis = []

        # Extract notification requirements
        requirements = extract_requirements(
            application_id,
            user_id
        )

        rag_ready = requirements.get("status") == "processed"

        # Analyze uploaded documents
        for document in documents:

            analysis = analyze_document(document)

            document_analysis.append(analysis)

            if analysis["status"] == "failed":

                findings.append(
                    create_finding(
                        category=document["document_type"],
                        severity="medium",
                        message="Document analysis failed",
                        recommendation="Check or re-upload the document"
                    )
                )

            elif analysis.get("requires_ocr"):

                findings.append(
                    create_finding(
                        category=document["document_type"],
                        severity="info",
                        message="OCR processing is required",
                        recommendation="Complete OCR analysis"
                    )
                )

        # Run requirement-based verification
        if rag_ready:

            findings.extend(
                check_required_documents(
                    requirements.get("required_documents", []),
                    documents
                )
            )

            for document in documents:

                if document["document_type"] == "Photograph":

                    findings.extend(
                        check_image_requirements(
                            document,
                            requirements.get(
                                "photograph_requirements", {}
                            )
                        )
                    )

                elif document["document_type"] == "Signature":

                    findings.extend(
                        check_image_requirements(
                            document,
                            requirements.get(
                                "signature_requirements", {}
                            )
                        )
                    )

        else:

            findings.append(
                create_finding(
                    category="Notification Analysis",
                    severity="info",
                    message="Notification requirement analysis is pending",
                    recommendation="Complete RAG or notification OCR processing"
                )
            )

        # Eligibility comparison is not integrated yet
        findings.append(
            create_finding(
                category="Eligibility",
                severity="info",
                message="Applicant eligibility has not been verified",
                recommendation=(
                    "Complete eligibility and information consistency checks"
                )
            )
        )

        high_count = sum(
            finding["severity"] == "high"
            for finding in findings
        )

        medium_count = sum(
            finding["severity"] == "medium"
            for finding in findings
        )

        info_count = sum(
            finding["severity"] == "info"
            for finding in findings
        )

        now = datetime.now(timezone.utc)

        result = {
            "application_id": application_id,
            "user_id": user_id,
            "status": "partial",
            "rag_status": requirements.get("status", "pending"),
            "eligibility_status": "not_verified",
            "total_documents": len(documents),
            "high_risk_count": high_count,
            "medium_risk_count": medium_count,
            "information_count": info_count,
            "total_findings": len(findings),
            "findings": findings,
            "document_analysis": document_analysis,
            "requirements": requirements,
            "verified_at": now,
            "disclaimer": (
                "This is an automated preliminary assessment. "
                "Final eligibility is determined by the official authority."
            )
        }

        query = {
            "application_id": application_id,
            "user_id": user_id
        }

        verification_results_collection.update_one(
            query,
            {"$set": result},
            upsert=True
        )

        applications_collection.update_one(
            {
                "_id": ObjectId(application_id),
                "user_id": user_id
            },
            {
                "$set": {
                    "status": "verification_pending",
                    "updated_at": now
                }
            }
        )

        return get_verification_result(
            application_id,
            user_id
        )

    except Exception:

        applications_collection.update_one(
            {
                "_id": ObjectId(application_id),
                "user_id": user_id
            },
            {
                "$set": {
                    "status": "verification_failed",
                    "updated_at": datetime.now(timezone.utc)
                }
            }
        )

        raise


# Retrieve latest verification result
def get_verification_result(
    application_id: str,
    user_id: str
):

    application = get_owned_application(
        application_id,
        user_id
    )

    if application["status"] not in {
        "verification_pending",
        "verified"
    }:

        raise HTTPException(
            status_code=409,
            detail="Run verification on the current application first"
        )

    result = verification_results_collection.find_one({
        "application_id": str(application["_id"]),
        "user_id": user_id
    })

    if not result:

        raise HTTPException(
            status_code=404,
            detail="Verification result not found"
        )

    result["id"] = str(result.pop("_id"))

    return result