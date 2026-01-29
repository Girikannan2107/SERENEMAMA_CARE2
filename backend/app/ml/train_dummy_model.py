import os
import joblib
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

MODEL_PATH = "backend/app/ml/models/risk_model.joblib"

def train_model():
    # Synthetic data: [age, weight, systolic, diastolic, glucose]
    # Risk: 0 (Low), 1 (Medium), 2 (High)
    
    # 1. Generate Synthetic Data
    np.random.seed(42)
    n_samples = 1000
    
    # Normal range (Low Risk)
    X_low = np.column_stack((
        np.random.randint(20, 35, 500), # Age
        np.random.normal(65, 10, 500),  # Weight
        np.random.normal(115, 10, 500), # Systolic
        np.random.normal(75, 8, 500),   # Diastolic
        np.random.normal(90, 10, 500)   # Glucose
    ))
    y_low = np.zeros(500)
    
    # Risky data (High Risk)
    X_high = np.column_stack((
        np.random.randint(35, 45, 500), # Age
        np.random.normal(85, 15, 500),  # Weight
        np.random.normal(150, 15, 500), # Systolic
        np.random.normal(100, 10, 500), # Diastolic
        np.random.normal(160, 20, 500)  # Glucose
    ))
    y_high = np.random.choice([1, 2], 500, p=[0.4, 0.6]) # Mix of Med/High
    
    X = np.vstack((X_low, X_high))
    y = np.hstack((y_low, y_high))
    
    # 2. Train Model
    clf = RandomForestClassifier(n_estimators=100, random_state=42)
    clf.fit(X, y)
    
    # 3. Save Model
    os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)
    joblib.dump(clf, MODEL_PATH)
    print(f"Model saved to {MODEL_PATH}")

if __name__ == "__main__":
    train_model()
