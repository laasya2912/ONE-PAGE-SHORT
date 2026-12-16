from fastapi import (
    APIRouter,
    Depends,
    UploadFile,
    File,
    HTTPException,
    status
)

from fastapi.responses import FileResponse

from pathlib import Path

from app.models.notification import (
    NotificationResponse,
    NotificationDeleteResponse
)

from app.services.notification_service import (
    upload_notification,
    get_notification,
    get_notification_record,
    delete_notification
)

from app.utils.dependencies import get_current_user
from app.utils.file_handler import NOTIFICATION_DIR


router = APIRouter(
    prefix="/api/notifications",
    tags=["Notifications"]
)


# Upload or replace notification PDF
@router.post(
    "/{application_id}/upload",
    response_model=NotificationResponse,
    status_code=status.HTTP_200_OK
)
def upload(
    application_id: str,
    file: UploadFile = File(...),
    current_user: dict = Depends(get_current_user)
):

    return upload_notification(
        application_id,
        current_user["id"],
        file
    )


# Get notification details
@router.get(
    "/{application_id}",
    response_model=NotificationResponse
)
def get_details(
    application_id: str,
    current_user: dict = Depends(get_current_user)
):

    return get_notification(
        application_id,
        current_user["id"]
    )


# Download notification PDF
@router.get("/{application_id}/download")
def download(
    application_id: str,
    current_user: dict = Depends(get_current_user)
):

    notification = get_notification_record(
        application_id,
        current_user["id"]
    )

    file_path = Path(
        notification["file_path"]
    ).resolve()

    if (
        not file_path.is_relative_to(
            NOTIFICATION_DIR.resolve()
        )
        or not file_path.is_file()
    ):

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Notification PDF file not found"
        )

    return FileResponse(
        path=file_path,
        media_type="application/pdf",
        filename=notification["original_filename"]
    )


# Delete notification PDF
@router.delete(
    "/{application_id}",
    response_model=NotificationDeleteResponse
)
def delete(
    application_id: str,
    current_user: dict = Depends(get_current_user)
):

    return delete_notification(
        application_id,
        current_user["id"]
    )