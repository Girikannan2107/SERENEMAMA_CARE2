from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.routes import auth, profiles, prediction, doctor, recommendations
from app.core.database import engine, Base
from app.models import all_models
from app.core.logger import logger

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="SereneMama Care API", version="1.0.0")

@app.on_event("startup")
async def startup_event():
    logger.info("Starting SereneMama Care Backend...")

# CORS
origins = ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
app.include_router(profiles.router, prefix="/api/v1/profiles", tags=["profiles"])
app.include_router(prediction.router, prefix="/api/v1/prediction", tags=["prediction"])
app.include_router(doctor.router, prefix="/api/v1/doctor", tags=["doctor"])
app.include_router(recommendations.router, prefix="/api/v1/recommendations", tags=["recommendations"])

@app.get("/")
def read_root():
    return {"message": "Welcome to SereneMama Care API"}
