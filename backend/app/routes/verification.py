from fastapi import APIRouter, Depends

from app.utils.dependencies import get_current_user

from app.services.verification_service import (
    verify_application,
    get_verification_result
)


router = APIRouter(
    prefix="/api/verification",
    tags=["Verification"]
)


# Run application verification
@router.post("/{application_id}/run")
def run_verification(
    application_id: str,
    current_user: dict = Depends(get_current_user)
):

    return verify_application(
        application_id,
        current_user["id"]
    )


# Retrieve latest verification results
@router.get("/{application_id}")
def get_results(
    application_id: str,
    current_user: dict = Depends(get_current_user)
):

    return get_verification_result(
        application_id,
        current_user["id"]
    )