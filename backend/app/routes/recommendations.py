from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.deps import get_current_active_user
from app.models.all_models import User
from app.ml.risk_model import model_service

router = APIRouter()

@router.get("/")
def get_recommendations(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    profile = current_user.pregnancy_profile
    if not profile:
        return {"message": "Please set up your pregnancy profile first."}
    
    # 1. Trimester Logic
    trimester = 1
    if profile.gestational_week > 13: trimester = 2
    if profile.gestational_week > 26: trimester = 3
    
    # 2. Live Risk Prediction
    # Parse BP
    try:
        systolic, diastolic = map(int, profile.blood_pressure.split('/'))
    except:
        systolic, diastolic = 120, 80
        
    risk_level, confidence = model_service.predict(
        profile.age, profile.weight, systolic, diastolic, profile.sugar_levels
    )
    
    # 3. Generating Advice
    diet = []
    lifestyle = []
    warnings = []
    consult_doctor = False
    
    # Trimester-based
    if trimester == 1:
        diet.extend(["Folic acid (Spinach, Lentils)", "Vitamin B6 for nausea", "Stay hydrated"])
        lifestyle.extend(["Avoid heavy lifting", "Rest when tired"])
        warnings.extend(["Morning sickness", "Spotting (Consult doctor)"])
    elif trimester == 2:
        diet.extend(["Iron-rich foods (Lean meat, Beans)", "Calcium (Yogurt, Cheese)"])
        lifestyle.extend(["Prenatal yoga", "Sleep on side"])
        warnings.extend(["Edema (swelling)", "Headaches"])
    elif trimester == 3:
        diet.extend(["High fiber foods", "Omega-3 fatty acids"])
        lifestyle.extend(["Pelvic floor exercises", "Pack hospital bag"])
        warnings.extend(["Contractions", "Water breaking", "Reduced baby movement"])
        
    # Risk-based
    if risk_level == "High Risk":
        consult_doctor = True
        warnings.append("High Risk Detected! Monitoring required.")
        lifestyle.append("Strict bed rest might be advised.")
        diet.append("Low sodium diet if BP is high.")
    elif risk_level == "Medium Risk":
        diet.append("Balanced diet, watch sugar/salt intake.")
        warnings.append("Monitor BP and Sugar regularly.")
        
    # Specific Health Metrics
    if systolic > 130 or diastolic > 85:
        diet.append("DASH diet (Low Sodium)")
        warnings.append("Elevated Blood Pressure")
    
    if profile.sugar_levels > 140:
        diet.append("Low Glycemic Index foods")
        warnings.append("High Sugar Level - Risk of Gestational Diabetes")

    return {
        "trimester": trimester,
        "risk_level": risk_level,
        "consult_doctor": consult_doctor,
        "diet": diet,
        "lifestyle": lifestyle,
        "warnings": warnings
    }
