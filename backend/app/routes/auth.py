from fastapi import APIRouter, Depends, status

from app.models.user import (
    UserRegister,
    UserLogin,
    AuthResponse,
    UserResponse
)

from app.services.auth_service import (
    register_user,
    login_user
)

from app.utils.dependencies import get_current_user


router = APIRouter(
    prefix="/api/auth",
    tags=["Authentication"]
)


# User registration endpoint
@router.post(
    "/register",
    response_model=AuthResponse,
    status_code=status.HTTP_201_CREATED
)
def register(user: UserRegister):

    return register_user(user)


# User login endpoint
@router.post(
    "/login",
    response_model=AuthResponse,
    status_code=status.HTTP_200_OK
)
def login(user: UserLogin):

    return login_user(user)


# Get authenticated user profile
@router.get(
    "/me",
    response_model=UserResponse
)
def get_profile(
    current_user: dict = Depends(get_current_user)
):

    return current_user