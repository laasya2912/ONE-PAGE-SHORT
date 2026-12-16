from pydantic import BaseModel, EmailStr, Field, field_validator


# User registration schema
class UserRegister(BaseModel):

    name: str = Field(min_length=2, max_length=100)

    email: EmailStr

    password: str = Field(min_length=8, max_length=72)

    @field_validator("name")
    @classmethod
    def validate_name(cls, value: str):

        value = value.strip()

        if len(value) < 2:
            raise ValueError("Name must contain at least 2 characters")

        return value

    @field_validator("password")
    @classmethod
    def validate_password(cls, value: str):

        if len(value.encode("utf-8")) > 72:
            raise ValueError("Password must not exceed 72 bytes")

        return value


# User login schema
class UserLogin(BaseModel):

    email: EmailStr

    password: str = Field(min_length=1, max_length=72)


# User response schema
class UserResponse(BaseModel):

    id: str

    name: str

    email: EmailStr


# Authentication response schema
class AuthResponse(BaseModel):

    message: str

    access_token: str

    token_type: str = "bearer"

    user: UserResponse