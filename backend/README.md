# SereneMama Care Backend

Production-ready backend for the SereneMama Care pregnancy health platform.

## Tech Stack
- **Framework**: FastAPI (Python)
- **Database**: PostgreSQL (SQLAlchemy ORM)
- **Auth**: JWT (OAuth2)
- **ML**: Custom Risk Prediction Model (Simulated)
- **Containerization**: Docker & Docker Compose

## Folder Structure
```
backend/
├── app/
│   ├── core/        # Config, Security, DB, Logger
│   ├── models/      # SQL Models
│   ├── schemas/     # Pydantic Schemas
│   ├── routes/      # API Routes
│   ├── services/    # Business Logic
│   ├── ml/          # AI Training & Inference
│   └── main.py      # Entry Point
├── tests/
├── requirements.txt
├── Dockerfile
└── docker-compose.yml
```

## Setup & Running

### Option 1: Docker (Recommended)
This will set up the Database and Backend automatically, including data seeding.
```bash
cd backend
docker-compose up --build
```
The API will be available at `http://localhost:8000`.
Swagger Docs: `http://localhost:8000/docs`.

### Option 2: Local Setup
Requires PostgreSQL installed and running locally.

1. **Install Dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

2. **Environment Variables**
   Update `.env` (or set env vars) with your DB credentials:
   ```bash
   DATABASE_URL=postgresql://user:password@localhost:5432/serenemama
   ```

3. **Initialize DB & Train Model**
   ```bash
   python -m app.ml.train_dummy_model
   python -m app.db_init
   ```

4. **Run Server**
   ```bash
   uvicorn app.main:app --reload
   ```

## Frontend Integration
The frontend is located in `../serenemama-care-main`.
It has been configured to connect to this backend via `.env` (`VITE_API_URL=http://localhost:8000/api/v1`).

To run the frontend:
```bash
cd ../serenemama-care-main
npm install
npm run dev
```

## Features
- **User Roles**: Pregnant Women, Doctors.
- **Health Profile**: Track vitals (BP, Sugar, Weight).
- **Risk AI**: Random Forest model predicts pregnancy risks.
- **Doctor Dashboard**: View assigned patients and logs.
- **Recommendations**: Smart diet and care advice.
