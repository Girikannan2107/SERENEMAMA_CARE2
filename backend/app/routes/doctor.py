from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.core.deps import get_current_doctor
from app.models.all_models import User, UserRole, RiskPrediction
from app.schemas.schemas import UserResponse, RiskPredictionResponse, DoctorNoteCreate, DoctorNoteResponse
from app.models.all_models import DoctorNote

router = APIRouter()

@router.get("/patients", response_model=List[UserResponse])
def get_assigned_patients(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_doctor)
):
    # In a real app, there might be an assignment table. For now, list all pregnant women.
    return db.query(User).filter(User.role == UserRole.PREGNANT_WOMAN).all()

@router.get("/patients/{patient_id}/history", response_model=List[RiskPredictionResponse])
def get_patient_history(
    patient_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_doctor)
):
    return db.query(RiskPrediction).filter(RiskPrediction.user_id == patient_id).all()

@router.post("/notes", response_model=DoctorNoteResponse)
def add_doctor_note(
    note: DoctorNoteCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_doctor)
):
    db_note = DoctorNote(
        doctor_id=current_user.id,
        patient_id=note.patient_id,
        note=note.note
    )
    db.add(db_note)
    db.commit()
    db.refresh(db_note)
    return db_note
