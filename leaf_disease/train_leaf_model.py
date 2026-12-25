import os
import json
import tensorflow as tf

from tensorflow.keras.preprocessing import image_dataset_from_directory
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.layers import Dense, Dropout, GlobalAveragePooling2D
from tensorflow.keras.models import Model
from tensorflow.keras.callbacks import (
    EarlyStopping,
    ModelCheckpoint,
    ReduceLROnPlateau
)

# ====================================================
# Paths
# ====================================================

DATASET_PATH = r"D:\SoilIQ\leaf_disease\dataset"

MODEL_DIR = r"D:\SoilIQ\leaf_disease\models"

os.makedirs(MODEL_DIR, exist_ok=True)

# ====================================================
# Image Settings
# ====================================================

IMG_SIZE = (224, 224)

BATCH_SIZE = 32

SEED = 42

# ====================================================
# Load Dataset
# ====================================================

train_dataset = image_dataset_from_directory(
    DATASET_PATH,
    validation_split=0.2,
    subset="training",
    seed=SEED,
    image_size=IMG_SIZE,
    batch_size=BATCH_SIZE
)

validation_dataset = image_dataset_from_directory(
    DATASET_PATH,
    validation_split=0.2,
    subset="validation",
    seed=SEED,
    image_size=IMG_SIZE,
    batch_size=BATCH_SIZE
)

class_names = train_dataset.class_names

print("\n==============================")
print("Classes Found:")
print(class_names)
print("==============================")

print(f"\nTotal Classes : {len(class_names)}")

print("\nChecking first training batch...")

for images, labels in train_dataset.take(1):
    print("Labels:", labels.numpy()[:10])

    print("\nCorresponding Classes:")
    for label in labels.numpy()[:10]:
        print(label, "->", class_names[label])

# Save class names for prediction

with open(os.path.join(MODEL_DIR, "class_names.json"), "w") as f:
    json.dump(class_names, f, indent=4)

# ====================================================
# Optimize Dataset
# ====================================================

AUTOTUNE = tf.data.AUTOTUNE

train_dataset = train_dataset.prefetch(AUTOTUNE)
validation_dataset = validation_dataset.prefetch(AUTOTUNE)

# ====================================================
# Data Augmentation
# ====================================================

data_augmentation = tf.keras.Sequential([
    tf.keras.layers.RandomFlip("horizontal"),
    tf.keras.layers.RandomRotation(0.2),
    tf.keras.layers.RandomZoom(0.2)
])

# ====================================================
# MobileNetV2 Base Model
# ====================================================

base_model = MobileNetV2(
    input_shape=(224, 224, 3),
    include_top=False,
    weights="imagenet"
)

base_model.trainable = False

# ====================================================
# Build Model
# ====================================================

inputs = tf.keras.Input(shape=(224,224,3))

x = data_augmentation(inputs)

x = tf.keras.applications.mobilenet_v2.preprocess_input(x)

x = base_model(x, training=False)

x = GlobalAveragePooling2D()(x)

x = Dropout(0.3)(x)

outputs = Dense(
    len(class_names),
    activation="softmax"
)(x)

model = Model(inputs, outputs)

model.compile(
    optimizer="adam",
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

model.summary()

# ====================================================
# Callbacks
# ====================================================

checkpoint = ModelCheckpoint(
    filepath=os.path.join(MODEL_DIR, "leaf_model.keras"),
    monitor="val_accuracy",
    save_best_only=True,
    mode="max",
    verbose=1
)

early_stop = EarlyStopping(
    monitor="val_loss",
    patience=3,
    restore_best_weights=True,
    verbose=1
)

reduce_lr = ReduceLROnPlateau(
    monitor="val_loss",
    factor=0.2,
    patience=2,
    min_lr=1e-6,
    verbose=1
)

# ====================================================
# Train Model
# ====================================================

history = model.fit(
    train_dataset,
    validation_data=validation_dataset,
    epochs=10,
    callbacks=[
        checkpoint,
        early_stop,
        reduce_lr
    ]
)

print("\nTraining Completed!")

print(f"Best model saved at: {os.path.join(MODEL_DIR, 'leaf_model.keras')}")

print("\nTesting on validation dataset...")

loss, acc = model.evaluate(validation_dataset)

print(f"Validation Accuracy: {acc:.4f}")

print("\nTesting one validation image...")

for images, labels in validation_dataset.take(1):
    preds = model.predict(images[:1], verbose=0)

    pred_index = tf.argmax(preds[0]).numpy()
    true_index = labels[0].numpy()

    print("True Label :", class_names[true_index])
    print("Predicted  :", class_names[pred_index])