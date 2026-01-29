import random
from sqlalchemy.orm import Session
from app.core.database import SessionLocal, engine
from app.models.all_models import Base, User, PregnancyProfile, RiskPrediction, UserRole
from app.core.security import get_password_hash
from app.ml.risk_model import model_service

def init_db():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    
    # Check if data exists
    if db.query(User).count() > 0:
        print("Database already seeded.")
        return

    print("Seeding database...")
    
    # 1. Admin
    admin = User(
        email="admin@serenemama.com",
        hashed_password=get_password_hash("admin123"),
        full_name="Super Admin",
        role=UserRole.ADMIN
    )
    db.add(admin)
    
    # 2. Doctors (x2)
    doctors = []
    for i in range(1, 3):
        doc = User(
            email=f"doctor{i}@serenemama.com",
            hashed_password=get_password_hash("doc123"),
            full_name=f"Dr. Smith {i}",
            role=UserRole.DOCTOR
        )
        doctors.append(doc)
        db.add(doc)
    
    # 3. Pregnant Women (x5)
    for i in range(1, 6):
        user = User(
            email=f"mom{i}@serenemama.com",
            hashed_password=get_password_hash("mom123"),
            full_name=f"Jane Doe {i}",
            role=UserRole.PREGNANT_WOMAN
        )
        db.add(user)
        db.flush() # get ID
        
        # Profile
        age = random.randint(20, 40)
        weight = random.randint(50, 90)
        systolic = random.randint(110, 140)
        diastolic = random.randint(70, 90)
        glucose = random.randint(80, 120)
        
        profile = PregnancyProfile(
            user_id=user.id,
            age=age,
            weight=weight,
            height=1.65,
            gestational_week=random.randint(4, 36),
            blood_pressure=f"{systolic}/{diastolic}",
            sugar_levels=glucose,
            complications="None"
        )
        db.add(profile)
        
        # Risk Prediction
        risk_level, conf = model_service.predict(age, weight, systolic, diastolic, glucose)
        prediction = RiskPrediction(
            user_id=user.id,
            risk_level=risk_level,
            confidence_score=conf,
            details="Initial assessment"
        )
        db.add(prediction)

    db.commit()
    print("Database seeded successfully!")
    db.close()

if __name__ == "__main__":
    init_db()
