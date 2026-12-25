import tensorflow as tf
import json
import numpy as np

from tensorflow.keras.preprocessing import image_dataset_from_directory

# ==========================================
# Paths
# ==========================================

DATASET_PATH = r"D:\SoilIQ\leaf_disease\dataset"
MODEL_PATH = r"D:\SoilIQ\leaf_disease\models\leaf_model.keras"
CLASS_PATH = r"D:\SoilIQ\leaf_disease\models\class_names.json"

IMG_SIZE = (224, 224)
BATCH_SIZE = 32

# ==========================================
# Load Model
# ==========================================

print("Loading model...")

model = tf.keras.models.load_model(MODEL_PATH)

print("Model Loaded Successfully!\n")

# ==========================================
# Load Class Names
# ==========================================

with open(CLASS_PATH, "r") as f:
    class_names = json.load(f)

print("Class Mapping:")
for i, name in enumerate(class_names):
    print(f"{i:2d} -> {name}")

# ==========================================
# Load Validation Dataset
# ==========================================

validation_dataset = image_dataset_from_directory(
    DATASET_PATH,
    validation_split=0.2,
    subset="validation",
    seed=42,
    image_size=IMG_SIZE,
    batch_size=BATCH_SIZE,
    shuffle=True
)

# ==========================================
# Evaluate Entire Validation Dataset
# ==========================================

print("\n========================================")
print("Evaluating Entire Validation Dataset")
print("========================================\n")

loss, accuracy = model.evaluate(validation_dataset, verbose=1)

print("\n========================================")
print(f"Validation Loss     : {loss:.4f}")
print(f"Validation Accuracy : {accuracy*100:.2f}%")
print("========================================\n")

# ==========================================
# Test First 100 Images
# ==========================================

print("\n========================================")
print("Testing First 100 Validation Images")
print("========================================\n")

correct = 0
total = 0

for images, labels in validation_dataset:

    predictions = model.predict(images, verbose=0)

    pred_indices = np.argmax(predictions, axis=1)

    for i in range(len(images)):

        true_idx = int(labels[i])
        pred_idx = int(pred_indices[i])

        if true_idx == pred_idx:
            correct += 1

        total += 1

        print("=" * 60)
        print(f"Image {total}")
        print("=" * 60)

        print("True Label      :", class_names[true_idx])
        print("Predicted Label :", class_names[pred_idx])

        confidence = predictions[i][pred_idx] * 100
        print(f"Confidence      : {confidence:.2f}%")

        if true_idx == pred_idx:
            print("Result          : ✅ CORRECT")
        else:
            print("Result          : ❌ WRONG")

            print("\nTop 5 Predictions:")

            top5 = np.argsort(predictions[i])[::-1][:5]

            for rank, idx in enumerate(top5, start=1):
                print(
                    f"{rank}. {class_names[idx]:45s}"
                    f"{predictions[i][idx]*100:.2f}%"
                )

        print()

        if total == 100:
            break

    if total == 100:
        break

print("=" * 60)
print(f"Correct Predictions : {correct}/{total}")
print(f"Sample Accuracy     : {(correct/total)*100:.2f}%")
print("=" * 60)