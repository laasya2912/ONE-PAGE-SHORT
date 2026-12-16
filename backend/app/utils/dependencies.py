from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from bson import ObjectId

from app.config.database import users_collection
from app.utils.security import decode_access_token


# Bearer token authentication
bearer_scheme = HTTPBearer(auto_error=False)


# Get authenticated user
def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(bearer_scheme)
):

    unauthorized = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid or expired authentication token",
        headers={"WWW-Authenticate": "Bearer"}
    )

    # Check whether token exists
    if credentials is None:
        raise unauthorized

    token = credentials.credentials

    # Decode JWT token
    payload = decode_access_token(token)

    if not payload:
        raise unauthorized

    user_id = payload.get("sub")

    # Validate MongoDB user ID
    if not isinstance(user_id, str) or not ObjectId.is_valid(user_id):
        raise unauthorized

    # Retrieve user from MongoDB
    user = users_collection.find_one(
        {"_id": ObjectId(user_id)},
        {"password": 0}
    )

    if not user:
        raise unauthorized

    # Check account status
    if not user.get("is_active", False):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account is inactive"
        )

    return {
        "id": str(user["_id"]),
        "name": user["name"],
        "email": user["email"],
        "role": user.get("role", "applicant")
    }