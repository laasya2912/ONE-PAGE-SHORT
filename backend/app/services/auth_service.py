from datetime import datetime, timezone

from fastapi import HTTPException, status
from pymongo.errors import DuplicateKeyError

from app.config.database import users_collection

from app.models.user import UserRegister, UserLogin

from app.utils.security import (
    hash_password,
    verify_password,
    create_access_token
)


# Create unique email index
def initialize_user_indexes():

    users_collection.create_index(
        "email",
        unique=True
    )


# Register new user
def register_user(user: UserRegister):

    email = user.email.lower().strip()

    existing_user = users_collection.find_one({
        "email": email
    })

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists"
        )

    new_user = {
        "name": user.name.strip(),
        "email": email,
        "password": hash_password(user.password),
        "role": "applicant",
        "is_active": True,
        "created_at": datetime.now(timezone.utc),
        "updated_at": datetime.now(timezone.utc)
    }

    try:

        result = users_collection.insert_one(new_user)

    except DuplicateKeyError:

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists"
        )

    user_id = str(result.inserted_id)

    access_token = create_access_token(user_id)

    return {
        "message": "Registration successful",
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user_id,
            "name": new_user["name"],
            "email": new_user["email"]
        }
    }


# Login existing user
def login_user(user: UserLogin):

    email = user.email.lower().strip()

    existing_user = users_collection.find_one({
        "email": email
    })

    if not existing_user or not verify_password(
        user.password,
        existing_user["password"]
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    if not existing_user.get("is_active", False):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account is inactive"
        )

    user_id = str(existing_user["_id"])

    access_token = create_access_token(user_id)

    users_collection.update_one(
        {"_id": existing_user["_id"]},
        {
            "$set": {
                "last_login": datetime.now(timezone.utc)
            }
        }
    )

    return {
        "message": "Login successful",
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user_id,
            "name": existing_user["name"],
            "email": existing_user["email"]
        }
    }