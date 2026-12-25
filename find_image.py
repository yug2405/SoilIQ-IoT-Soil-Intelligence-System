import tensorflow as tf
import os

DATASET_PATH = r"D:\SoilIQ\leaf_disease\dataset"

ds = tf.keras.utils.image_dataset_from_directory(
    DATASET_PATH,
    validation_split=0.2,
    subset="validation",
    seed=42,
    image_size=(224,224),
    batch_size=1,
    shuffle=False
)

target = "0b3e5032-8ae8-49ac-8157-a1cac3df01dd___RS_HL 1817.JPG"

if hasattr(ds, "file_paths"):
    for i, path in enumerate(ds.file_paths):
        if os.path.basename(path) == target:
            print("FOUND at validation index:", i)
            break
    else:
        print("NOT FOUND in validation set")
else:
    print("This TensorFlow version does not expose file_paths.")