import os
import glob
import json
import numpy as np
import tensorflow as tf
from PIL import Image

# ============================================
# Paths
# ============================================

MODEL_PATH = r"D:\SoilIQ\leaf_disease\models\leaf_model.keras"
CLASS_PATH = r"D:\SoilIQ\leaf_disease\models\class_names.json"

# Change this folder while testing
TEST_FOLDER = r"D:\SoilIQ\leaf_disease\dataset\Tomato_healthy"

# ============================================
# Load Model
# ============================================

print("\nLoading model...")

model = tf.keras.models.load_model(MODEL_PATH)

print("Model Loaded Successfully!")

# ============================================
# Load Class Names
# ============================================

with open(CLASS_PATH, "r") as f:
    class_names = json.load(f)

print("\n==============================")
print("CLASS INDEX MAPPING")
print("==============================")

for i, name in enumerate(class_names):
    print(f"{i:2d} -> {name}")

# ============================================
# Find Images
# ============================================

files = []

files.extend(glob.glob(os.path.join(TEST_FOLDER, "*.JPG")))
files.extend(glob.glob(os.path.join(TEST_FOLDER, "*.jpg")))
files.extend(glob.glob(os.path.join(TEST_FOLDER, "*.jpeg")))
files.extend(glob.glob(os.path.join(TEST_FOLDER, "*.png")))

print(f"\nFound {len(files)} images")

expected = os.path.basename(TEST_FOLDER)

correct = 0

# ============================================
# Test Images
# ============================================

for i, file in enumerate(files[:20]):

    print("\n" + "="*70)
    print(f"IMAGE {i+1}")
    print("="*70)

    print("File :", os.path.basename(file))

    img = Image.open(file).convert("RGB")
    img = img.resize((224, 224))

    img = np.array(img)
    img = np.expand_dims(img, axis=0)

    pred = model.predict(img, verbose=0)[0]

    pred_index = np.argmax(pred)

    prediction = class_names[pred_index]

    confidence = pred[pred_index] * 100

    print("\nExpected Class :", expected)
    print("Predicted Class:", prediction)
    print(f"Confidence     : {confidence:.2f}%")

    if prediction == expected:
        print("Result         : ✅ Correct")
        correct += 1
    else:
        print("Result         : ❌ Wrong")

    print("\nTop 5 Predictions")

    top5 = np.argsort(pred)[::-1][:5]

    for rank, idx in enumerate(top5, start=1):
        print(
            f"{rank}. Index {idx:2d} | "
            f"{class_names[idx]:45s} | "
            f"{pred[idx]*100:.4f}%"
        )

print("\n" + "="*70)
print(f"FINAL RESULT : {correct}/20 Correct")
print("="*70)