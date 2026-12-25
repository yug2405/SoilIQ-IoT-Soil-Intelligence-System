import pandas as pd
import numpy as np

np.random.seed(42)

ROWS = 5000


def gaussian(mean, std, size, low, high):
    values = np.random.normal(mean, std, size)
    return np.clip(values, low, high)


def add_noise(data, percent=0.05):

    n = int(len(data) * percent)

    idx = np.random.choice(data.index, n, replace=False)

    for col in [
        "Temperature",
        "Humidity",
        "Soil_Moisture",
        "Rainfall"
    ]:

        data.loc[idx, col] += np.random.normal(
            0,
            data[col].std() * 0.15,
            n
        )

    data["Temperature"] = data["Temperature"].clip(20, 45)
    data["Humidity"] = data["Humidity"].clip(10, 100)
    data["Soil_Moisture"] = data["Soil_Moisture"].clip(0, 100)
    data["Rainfall"] = data["Rainfall"].clip(0, 25)

    return data


def make_dataset(
    name,
    temp_mean,
    temp_std,
    hum_mean,
    hum_std,
    moisture_mean,
    moisture_std,
    rain_mean,
    rain_std
):

    df = pd.DataFrame()

    df["Temperature"] = gaussian(
        temp_mean,
        temp_std,
        ROWS,
        20,
        45
    )

    df["Humidity"] = gaussian(
        hum_mean,
        hum_std,
        ROWS,
        10,
        100
    )

    df["Soil_Moisture"] = gaussian(
        moisture_mean,
        moisture_std,
        ROWS,
        0,
        100
    )

    df["Rainfall"] = gaussian(
        rain_mean,
        rain_std,
        ROWS,
        0,
        25
    )

    # -----------------------
    # Correlation
    # -----------------------

    df["Humidity"] += (
        df["Rainfall"] * 0.6
    )

    df["Soil_Moisture"] += (
        df["Rainfall"] * 0.8
    )

    df["Humidity"] -= (
        (df["Temperature"] - 28) * 0.5
    )

    df["Humidity"] = df["Humidity"].clip(10,100)

    df["Soil_Moisture"] = df["Soil_Moisture"].clip(0,100)

    df = add_noise(df)

    df = df.round(2)

    df["Plant_Health_Status"] = name

    return df


healthy = make_dataset(

    "Healthy",

    28,
    2,

    60,
    8,

    55,
    7,

    2,
    1

)

heat = make_dataset(

    "Heat Stress",

    41,
    1.8,

    35,
    6,

    30,
    5,

    0.5,
    0.5

)

drought = make_dataset(

    "Drought Stress",

    38,
    2,

    25,
    5,

    8,
    3,

    0.2,
    0.3

)

fungal = make_dataset(

    "Fungal Risk",

    28,
    2,

    90,
    3,

    72,
    5,

    5,
    2

)

root = make_dataset(

    "Root Rot Risk",

    26,
    2,

    92,
    3,

    96,
    2,

    12,
    3

)

dataset = pd.concat([

    healthy,
    heat,
    drought,
    fungal,
    root

])

dataset = dataset.sample(

    frac=1,

    random_state=42

).reset_index(drop=True)

dataset.to_csv(

    "plant_health_dataset_v4_1.csv",

    index=False

)

print("\nDataset Generated Successfully!\n")

print(dataset["Plant_Health_Status"].value_counts())

print()

print(dataset.describe())