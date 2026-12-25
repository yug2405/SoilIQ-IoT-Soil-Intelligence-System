import sys
import json
import joblib
import numpy as np
import pandas as pd

# ==========================================
# Load Model
# ==========================================

model = joblib.load("ai/disease_model.pkl")
label_encoder = joblib.load("ai/label_encoder.pkl")

# ==========================================
# Read Sensor Values
# ==========================================

temperature = float(sys.argv[1])
humidity = float(sys.argv[2])
soil_moisture = float(sys.argv[3])
rainfall = float(sys.argv[4])

# ==========================================
# Prepare Input
# ==========================================

sample = pd.DataFrame([{
    "Temperature": temperature,
    "Humidity": humidity,
    "Soil_Moisture": soil_moisture,
    "Rainfall": rainfall
}])

# ==========================================
# ML Prediction
# ==========================================

prediction = model.predict(sample)[0]

disease = label_encoder.inverse_transform([prediction])[0]

probabilities = model.predict_proba(sample)[0]

confidence = round(float(np.max(probabilities)) * 100, 2)

# Store all probabilities
all_probabilities = {}

for label, prob in zip(label_encoder.classes_, probabilities):
    all_probabilities[label] = round(float(prob) * 100, 2)

# ==========================================
# Safety Rules
# ==========================================

usedSafetyRule = False

# Severe Drought
if soil_moisture <= 20:

    disease = "Drought Stress"

    confidence = 98.0

    usedSafetyRule = True

# Root Rot
# Saturated soil is a root-rot risk even when rainfall is low.
elif soil_moisture >= 90:

    disease = "Root Rot Risk"

    confidence = 98.0

    usedSafetyRule = True

# Fungal Risk
elif humidity >= 80 and soil_moisture >= 70:

    disease = "Fungal Risk"

    confidence = 95.0

    usedSafetyRule = True

# Heat Stress
elif temperature >= 40 and soil_moisture <= 35:

    disease = "Heat Stress"

    confidence = 95.0

    usedSafetyRule = True

# ==========================================
# Recommendations
# ==========================================

recommendations = {

    "Healthy":
        "Plant is healthy. Continue regular monitoring.",

    "Heat Stress":
        "Increase irrigation and provide shade during peak sunlight.",

    "Drought Stress":
        "Immediate irrigation is required. Soil moisture is critically low.",

    "Fungal Risk":
        "Reduce excess moisture and improve air circulation.",

    "Root Rot Risk":
        "Improve soil drainage and avoid overwatering."

}

recommendation = recommendations.get(
    disease,
    "Continue monitoring the crop."
)

# ==========================================
# Return JSON
# ==========================================

result = {

    "prediction": disease,

    "confidence": confidence,

    "usedSafetyRule": usedSafetyRule,

    "all_probabilities": all_probabilities,

    "recommendation": recommendation

}

print(json.dumps(result))