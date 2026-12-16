from datetime import datetime, timezone

from app.config.database import reports_collection

from app.services.application_service import (
    get_owned_application
)

from app.services.notification_service import (
    get_notification_record
)

from app.services.verification_service import (
    get_verification_result
)


# Generate application deficiency report
def generate_report(application_id: str, user_id: str):

    application = get_owned_application(
        application_id,
        user_id
    )

    application_id = str(application["_id"])

    notification = get_notification_record(
        application_id,
        user_id
    )

    verification = get_verification_result(
        application_id,
        user_id
    )

    findings = verification.get("findings", [])

    high_risks = [
        finding for finding in findings
        if finding["severity"] == "high"
    ]

    medium_risks = [
        finding for finding in findings
        if finding["severity"] == "medium"
    ]

    information = [
        finding for finding in findings
        if finding["severity"] == "info"
    ]

    # Determine preliminary risk status
    if high_risks:

        risk_level = "High Risk"

        recommendation = (
            "Resolve the identified high-risk deficiencies "
            "before submitting your application."
        )

    elif medium_risks:

        risk_level = "Needs Review"

        recommendation = (
            "Review the identified issues before submission."
        )

    elif verification["status"] != "completed":

        risk_level = "Assessment Pending"

        recommendation = (
            "Complete all pending verification checks "
            "before submitting your application."
        )

    else:

        risk_level = "No Detected Deficiencies"

        recommendation = (
            "Review the official notification before submission."
        )

    now = datetime.now(timezone.utc)

    report = {
        "application_id": application_id,
        "user_id": user_id,

        "report_title": (
            "ONE PAGE SHORT - Application Deficiency Report"
        ),

        "application_title": application["title"],

        "notification_filename": (
            notification["original_filename"]
        ),

        "verification_id": verification["id"],

        "verification_status": verification["status"],

        "rag_status": verification["rag_status"],

        "eligibility_status": (
            verification["eligibility_status"]
        ),

        "risk_level": risk_level,

        "summary": {
            "total_documents": verification["total_documents"],
            "total_findings": len(findings),
            "high_risk_count": len(high_risks),
            "medium_risk_count": len(medium_risks),
            "information_count": len(information)
        },

        "high_risks": high_risks,

        "medium_risks": medium_risks,

        "information": information,

        "recommendation": recommendation,

        "important_dates": verification.get(
            "requirements", {}
        ).get("important_dates", []),

        "verified_at": verification["verified_at"],

        "generated_at": now,

        "disclaimer": (
            "This report is an automated preliminary "
            "assessment and does not guarantee application "
            "acceptance or eligibility. Always refer to "
            "the official notification."
        )
    }

    query = {
        "application_id": application_id,
        "user_id": user_id
    }

    reports_collection.update_one(
        query,
        {"$set": report},
        upsert=True
    )

    saved_report = reports_collection.find_one(query)

    saved_report["id"] = str(saved_report.pop("_id"))

    return saved_report


# Retrieve report using current verification results
def get_report(application_id: str, user_id: str):

    # Regenerate from current verification to avoid
    # returning an outdated report.
    return generate_report(application_id, user_id)