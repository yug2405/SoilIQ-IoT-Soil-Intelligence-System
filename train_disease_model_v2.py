import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier

# ==========================================
# Load Dataset
# ==========================================

df = pd.read_csv("plant_health_dataset_v4_1.csv")

print("Dataset Loaded:", len(df))

# ==========================================
# Features & Target
# ==========================================

X = df[[
    "Temperature",
    "Humidity",
    "Soil_Moisture",
    "Rainfall"
]]

y = df["Plant_Health_Status"]

# ==========================================
# Label Encoding
# ==========================================

encoder = LabelEncoder()

y_encoded = encoder.fit_transform(y)

# ==========================================
# Train Test Split
# ==========================================

X_train, X_test, y_train, y_test = train_test_split(

    X,
    y_encoded,

    test_size=0.2,

    random_state=42,

    stratify=y_encoded

)

# ==========================================
# Train Model
# ==========================================

model = RandomForestClassifier(

    n_estimators=300,

    random_state=42

)

model.fit(X_train, y_train)

# ==========================================
# Accuracy
# ==========================================

accuracy = model.score(X_test, y_test)

print()

print("Accuracy :", round(accuracy * 100, 2), "%")

# ==========================================
# Save Model
# ==========================================

joblib.dump(model, "ai/disease_model.pkl")

joblib.dump(encoder, "ai/label_encoder.pkl")

print()

print("Model Saved Successfully")

print()

print("Classes:")

for cls in encoder.classes_:
    print("-", cls)

from sklearn.metrics import classification_report
from sklearn.metrics import confusion_matrix

pred = model.predict(X_test)

print("\nClassification Report\n")

print(

    classification_report(

        y_test,

        pred,

        target_names=encoder.classes_

    )

)

print("\nConfusion Matrix\n")

print(

    confusion_matrix(

        y_test,

        pred

    )

)