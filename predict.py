
import json
import pickle
import sys
from pathlib import Path

import pandas as pd

# Load new model
MODEL_PATH = Path(__file__).parent / "model_new.pkl"

# New model requires only 3 features
FEATURES = [
    "moisture",
    "temperature",
    "humidity"
]


def load_model():
    with open(MODEL_PATH, "rb") as file:
        return pickle.load(file)


def main():
    try:
        raw_data = sys.stdin.read().strip()

        if not raw_data:
            raise ValueError("No input received")

        sensor = json.loads(raw_data)

        model = load_model()

        values = {
            "moisture": float(sensor["moisture"]),
            "temperature": float(sensor["temperature"]),
            "humidity": float(sensor["humidity"])
        }

        X = pd.DataFrame(
            [[values[name] for name in FEATURES]],
            columns=FEATURES
        )

        prediction = model.predict(X)[0]

        result = {
            "prediction": str(prediction)
        }

        print(json.dumps(result))

    except Exception as error:
        print(json.dumps({
            "error": str(error)
        }))


if __name__ == "__main__":
    main()
