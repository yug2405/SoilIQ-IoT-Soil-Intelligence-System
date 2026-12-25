import tensorflow as tf
import numpy as np

DATASET_PATH = r"D:\SoilIQ\leaf_disease\dataset"

validation_dataset = tf.keras.preprocessing.image_dataset_from_directory(
    DATASET_PATH,
    validation_split=0.2,
    subset="validation",
    seed=42,
    image_size=(224,224),
    batch_size=32,
    shuffle=False
)

class_names = validation_dataset.class_names

print("\nClasses:")
for i, c in enumerate(class_names):
    print(i, c)

print("\nFirst 50 validation labels:")

count = 0

for images, labels in validation_dataset:
    for label in labels.numpy():
        print(count, "->", label, class_names[label])
        count += 1

        if count == 50:
            exit()