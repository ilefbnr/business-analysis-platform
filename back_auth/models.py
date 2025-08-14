from sqlalchemy import Column, Integer, String, Boolean, DateTime, Enum
import enum
from datetime import datetime
from database import Base

# Nouveau Enum avec startup et company
class RoleEnumDB(enum.Enum):
    investor = "investor"
    startup = "startup"
    company = "company"

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    role = Column(Enum(RoleEnumDB), default=RoleEnumDB.investor, nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
