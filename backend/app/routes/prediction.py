from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.deps import get_current_active_user
from app.models.all_models import User, RiskPrediction
from app.schemas.schemas import RiskPredictionCreate, RiskPredictionResponse
from app.ml.risk_model import model_service

router = APIRouter()

@router.post("/", response_model=RiskPredictionResponse)
def predict_risk(
    data: RiskPredictionCreate,
    db: Session = Depends(get_db),
    # current_user: User = Depends(get_current_active_user) # Optional: allow anonymous? No, req says user endpoint
    current_user: User = Depends(get_current_active_user)
):
    risk_level, confidence = model_service.predict(
        data.age, data.weight, data.systolic_bp, data.diastolic_bp, data.blood_glucose
    )
    
    prediction = RiskPrediction(
        user_id=current_user.id,
        risk_level=risk_level,
        confidence_score=confidence,
        details=f"Input: {data.dict()}"
    )
    db.add(prediction)
    db.commit()
    db.refresh(prediction)
    return prediction

@router.get("/history", response_model=list[RiskPredictionResponse])
def get_prediction_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    return db.query(RiskPrediction).filter(RiskPrediction.user_id == current_user.id).all()
