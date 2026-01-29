from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime
from app.models.all_models import UserRole

# User Schemas
class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None
    role: UserRole = UserRole.PREGNANT_WOMAN

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    id: int
    is_active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

# Token Schema
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# Pregnancy Profile Schemas
class PregnancyProfileBase(BaseModel):
    age: int
    weight: float
    height: float
    gestational_week: int
    blood_pressure: str
    sugar_levels: float
    complications: Optional[str] = None

class PregnancyProfileCreate(PregnancyProfileBase):
    pass

class PregnancyProfileUpdate(BaseModel):
    age: Optional[int] = None
    weight: Optional[float] = None
    height: Optional[float] = None
    gestational_week: Optional[int] = None
    blood_pressure: Optional[str] = None
    sugar_levels: Optional[float] = None
    complications: Optional[str] = None

class PregnancyProfileResponse(PregnancyProfileBase):
    id: int
    user_id: int
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# Risk Prediction Schemas
class RiskPredictionBase(BaseModel):
    risk_level: str
    confidence_score: float
    details: Optional[str] = None

class RiskPredictionCreate(BaseModel):
    # Input parameters for prediction
    age: int
    weight: float
    systolic_bp: int
    diastolic_bp: int
    blood_glucose: float
    heart_rate: int

class RiskPredictionResponse(RiskPredictionBase):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True

# Doctor Note Schemas
class DoctorNoteCreate(BaseModel):
    patient_id: int
    note: str

class DoctorNoteResponse(BaseModel):
    id: int
    doctor_id: int
    patient_id: int
    note: str
    created_at: datetime

    class Config:
        from_attributes = True
