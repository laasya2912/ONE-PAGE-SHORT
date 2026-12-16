from fastapi import APIRouter, Depends

from app.utils.dependencies import get_current_user

from app.services.report_service import (
    generate_report,
    get_report
)


router = APIRouter(
    prefix="/api/reports",
    tags=["Reports"]
)


# Generate deficiency report
@router.post("/{application_id}/generate")
def generate(
    application_id: str,
    current_user: dict = Depends(get_current_user)
):

    return generate_report(
        application_id,
        current_user["id"]
    )


# Retrieve deficiency report
@router.get("/{application_id}")
def retrieve(
    application_id: str,
    current_user: dict = Depends(get_current_user)
):

    return get_report(
        application_id,
        current_user["id"]
    )