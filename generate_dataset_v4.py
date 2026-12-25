import pandas as pd
import numpy as np

np.random.seed(42)

ROWS_PER_CLASS = 5000


def generate_class(name, temp, hum, moisture, rain):

    data = pd.DataFrame({

        "Temperature": np.random.uniform(
            temp[0], temp[1], ROWS_PER_CLASS
        ),

        "Humidity": np.random.uniform(
            hum[0], hum[1], ROWS_PER_CLASS
        ),

        "Soil_Moisture": np.random.uniform(
            moisture[0], moisture[1], ROWS_PER_CLASS
        ),

        "Rainfall": np.random.uniform(
            rain[0], rain[1], ROWS_PER_CLASS
        )

    })

    data = data.round(2)

    data["Plant_Health_Status"] = name

    return data


# ==========================================
# Healthy
# ==========================================

healthy = generate_class(

    "Healthy",

    (24, 32),

    (45, 75),

    (40, 65),

    (0, 5)

)

# ==========================================
# Heat Stress
# ==========================================

heat = generate_class(

    "Heat Stress",

    (39, 45),

    (20, 50),

    (20, 45),

    (0, 2)

)

# ==========================================
# Drought Stress
# ==========================================

drought = generate_class(

    "Drought Stress",

    (34, 42),

    (15, 40),

    (0, 12),

    (0, 1)

)

# ==========================================
# Fungal Risk
# ==========================================

fungal = generate_class(

    "Fungal Risk",

    (24, 32),

    (82, 95),

    (60, 80),

    (2, 8)

)

# ==========================================
# Root Rot Risk
# ==========================================

root = generate_class(

    "Root Rot Risk",

    (22, 30),

    (85, 100),

    (90, 100),

    (8, 20)

)

# ==========================================
# Merge
# ==========================================

dataset = pd.concat([

    healthy,

    heat,

    drought,

    fungal,

    root

])

# Shuffle

dataset = dataset.sample(

    frac=1,

    random_state=42

).reset_index(drop=True)

# Save

dataset.to_csv(

    "plant_health_dataset_v4.csv",

    index=False

)

print()

print("Dataset Generated Successfully")

print()

print(dataset["Plant_Health_Status"].value_counts())

print()

print(dataset.head())