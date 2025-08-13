from pydantic import BaseModel, EmailStr
from enum import Enum

class RoleEnum(str, Enum):
    investor = "investor"
    strategist = "strategist"

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    role: str = "strategist"

class UserOut(BaseModel):
    id: int
    email: EmailStr
    is_active: bool

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str
    role: str