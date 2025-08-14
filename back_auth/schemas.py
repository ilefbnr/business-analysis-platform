from pydantic import BaseModel, EmailStr
from enum import Enum

# Enum avec les nouveaux rôles
class RoleEnum(str, Enum):
    investor = "investor"
    startup = "startup"
    company = "company"

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    role: RoleEnum = RoleEnum.startup  # valeur par défaut modifiée

class UserOut(BaseModel):
    id: int
    email: EmailStr
    is_active: bool
    role: RoleEnum  # inclure le rôle dans la sortie

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str
    role: RoleEnum  # type cohérent avec l'enum
