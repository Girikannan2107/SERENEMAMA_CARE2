from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.deps import get_current_active_user
from app.models.all_models import User, PregnancyProfile
from app.schemas.schemas import PregnancyProfileCreate, PregnancyProfileUpdate, PregnancyProfileResponse

router = APIRouter()

@router.post("/", response_model=PregnancyProfileResponse)
def create_profile(
    profile: PregnancyProfileCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if current_user.pregnancy_profile:
        raise HTTPException(status_code=400, detail="Profile already exists")
    
    db_profile = PregnancyProfile(**profile.dict(), user_id=current_user.id)
    db.add(db_profile)
    db.commit()
    db.refresh(db_profile)
    return db_profile

@router.get("/me", response_model=PregnancyProfileResponse)
def get_my_profile(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if not current_user.pregnancy_profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return current_user.pregnancy_profile

@router.put("/me", response_model=PregnancyProfileResponse)
def update_my_profile(
    profile_update: PregnancyProfileUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    db_profile = current_user.pregnancy_profile
    if not db_profile:
        raise HTTPException(status_code=404, detail="Profile not found")
        
    update_data = profile_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_profile, key, value)
    
    db.add(db_profile)
    db.commit()
    db.refresh(db_profile)
    return db_profile
