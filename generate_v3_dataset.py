import pandas as pd
import numpy as np

np.random.seed(42)

# Load existing dataset
df = pd.read_csv("plant_health_dataset_v2.csv")

print("Original Dataset:", len(df))

# ------------------------------------
# Generate Drought Stress samples
# ------------------------------------

rows = []

for _ in range(3000):

    temperature = round(np.random.uniform(34, 45), 2)

    humidity = round(np.random.uniform(20, 55), 2)

    moisture = round(np.random.uniform(0, 18), 2)

    rainfall = round(np.random.uniform(0, 3), 2)

    rows.append({

        "Temperature": temperature,

        "Humidity": humidity,

        "Soil_Moisture": moisture,

        "Rainfall": rainfall,

        "Plant_Health_Status": "Drought Stress"

    })

drought_df = pd.DataFrame(rows)

# ------------------------------------
# Merge
# ------------------------------------

new_df = pd.concat([df, drought_df], ignore_index=True)

# Shuffle

new_df = new_df.sample(frac=1, random_state=42).reset_index(drop=True)

# Save

new_df.to_csv("plant_health_dataset_v3.csv", index=False)

print()

print("New Dataset Saved!")

print("Rows:", len(new_df))

print()

print(new_df["Plant_Health_Status"].value_counts())