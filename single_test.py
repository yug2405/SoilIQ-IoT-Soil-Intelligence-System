import tensorflow as tf
import numpy as np
import json

MODEL_PATH = r"D:\SoilIQ\leaf_disease\models\leaf_model.keras"

model = tf.keras.models.load_model(MODEL_PATH)

image_path = r"D:\SoilIQ\leaf_disease\dataset\Potato___healthy\0b3e5032-8ae8-49ac-8157-a1cac3df01dd___RS_HL 1817.JPG"

img = tf.keras.utils.load_img(image_path, target_size=(224,224))
img = tf.keras.utils.img_to_array(img)
img = np.expand_dims(img,0)

pred = model.predict(img, verbose=0)

with open(r"D:\SoilIQ\leaf_disease\models\class_names.json") as f:
    classes = json.load(f)

print(classes[np.argmax(pred)])
print(np.max(pred))