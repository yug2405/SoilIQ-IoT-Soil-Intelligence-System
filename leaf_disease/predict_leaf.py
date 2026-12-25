import os
import sys
import json
import numpy as np
import tensorflow as tf

from PIL import Image

# ==========================================
# Paths
# ==========================================

BASE_DIR = os.path.dirname(__file__)

MODEL_PATH = os.path.join(BASE_DIR, "models", "leaf_model.keras")
CLASS_PATH = os.path.join(BASE_DIR, "models", "class_names.json")

# ==========================================
# Load Model
# ==========================================

model = tf.keras.models.load_model(MODEL_PATH)

with open(CLASS_PATH, "r") as f:
    class_names = json.load(f)

# ==========================================
# Image Prediction Function
# ==========================================

def predict(image_path):

    img = Image.open(image_path).convert("RGB")
    img = img.resize((224, 224))

    # print("Image Shape:", np.array(img).shape)
    #print("Image Type:", np.array(img).dtype)
    # print("Pixel Range:", np.min(np.array(img)), np.max(np.array(img)))

    img = np.array(img)
    img = np.expand_dims(img, axis=0)

    predictions = model.predict(img, verbose=0)

    # print("\nRaw Predictions:")
    # print(predictions)

    # Top 5 predictions
    top5 = np.argsort(predictions[0])[::-1][:5]

    # print("\nTop 5 Predictions:")
    # for idx in top5:
    #     print(f"{class_names[idx]:45s} : {predictions[0][idx] * 100:.2f}%")

    index = np.argmax(predictions[0])

    # print("\nPredicted Index:", index)
    # print("Predicted Class:", class_names[index])

    confidence = float(predictions[0][index]) * 100

    return {
        "prediction": class_names[index],
        "confidence": round(confidence, 2)
    }


# ==========================================
# Main
# ==========================================

if __name__ == "__main__":

    if len(sys.argv) != 2:
        print("Usage: python predict_leaf.py image.jpg", file=sys.stderr)
        sys.exit(1)

    result = predict(sys.argv[1])

    print(json.dumps(result))