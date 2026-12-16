from fastapi import APIRouter, Depends, status

from app.models.application import (
    ApplicationCreate,
    ApplicationUpdate,
    ApplicationResponse
)

from app.services.application_service import (
    create_application,
    get_applications,
    get_application,
    update_application,
    delete_application
)

from app.utils.dependencies import get_current_user


router = APIRouter(
    prefix="/api/applications",
    tags=["Applications"]
)


# Create a new application
@router.post(
    "",
    response_model=ApplicationResponse,
    status_code=status.HTTP_201_CREATED
)
def create(
    application: ApplicationCreate,
    current_user: dict = Depends(get_current_user)
):

    return create_application(
        application,
        current_user["id"]
    )


# Get all user applications
@router.get(
    "",
    response_model=list[ApplicationResponse]
)
def get_all(
    current_user: dict = Depends(get_current_user)
):

    return get_applications(
        current_user["id"]
    )


# Get a specific application
@router.get(
    "/{application_id}",
    response_model=ApplicationResponse
)
def get_one(
    application_id: str,
    current_user: dict = Depends(get_current_user)
):

    return get_application(
        application_id,
        current_user["id"]
    )


# Update application title
@router.patch(
    "/{application_id}",
    response_model=ApplicationResponse
)
def update(
    application_id: str,
    application: ApplicationUpdate,
    current_user: dict = Depends(get_current_user)
):

    return update_application(
        application_id,
        application,
        current_user["id"]
    )


# Delete an empty draft application
@router.delete("/{application_id}")
def delete(
    application_id: str,
    current_user: dict = Depends(get_current_user)
):

    return delete_application(
        application_id,
        current_user["id"]
    )