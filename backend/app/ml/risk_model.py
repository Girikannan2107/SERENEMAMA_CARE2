import joblib
import os
import numpy as np

class RiskModel:
    def __init__(self):
        self.model_path = "app/ml/models/risk_model.joblib"
        self.model = None
        self.load_model()
    
    def load_model(self):
        if os.path.exists(self.model_path):
            self.model = joblib.load(self.model_path)
        else:
            print("Warning: Risk model not found. Using mock fallback.")
            
    def predict(self, age: int, weight: float, systolic: int, diastolic: int, glucose: float):
        if not self.model:
            # Fallback if model missing
            risk_score = 0
            if age > 35: risk_score += 1
            if systolic > 140 or diastolic > 90: risk_score += 2
            
            if risk_score == 0: return "Low Risk", 0.95
            elif risk_score < 3: return "Medium Risk", 0.80
            else: return "High Risk", 0.70
            
        # Inference
        features = np.array([[age, weight, systolic, diastolic, glucose]])
        prediction = self.model.predict(features)[0]
        probs = self.model.predict_proba(features)[0]
        confidence = max(probs)
        
        labels = {0: "Low Risk", 1: "Medium Risk", 2: "High Risk"}
        return labels.get(prediction, "Unknown"), float(confidence)

model_service = RiskModel()
