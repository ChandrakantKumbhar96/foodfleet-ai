from pathlib import Path
from typing import Dict

import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import OneHotEncoder

MODEL_DIR = Path("models")
MODEL_PATH = MODEL_DIR / "demand_model.pkl"
DATA_PATH = Path("data") / "order_history.csv"


def _training_frame() -> pd.DataFrame:
    if DATA_PATH.exists():
        return pd.read_csv(DATA_PATH)
    return pd.DataFrame(
        [
            {"dish": "Misal Pav", "day_of_week": "Saturday", "time_slot": "dinner", "festival_flag": False, "price": 130, "recent_demand": 36, "demand": 41},
            {"dish": "Paneer Tikka", "day_of_week": "Sunday", "time_slot": "dinner", "festival_flag": True, "price": 260, "recent_demand": 44, "demand": 58},
            {"dish": "Masala Dosa", "day_of_week": "Monday", "time_slot": "morning", "festival_flag": False, "price": 140, "recent_demand": 28, "demand": 31},
            {"dish": "Chicken Biryani", "day_of_week": "Friday", "time_slot": "dinner", "festival_flag": False, "price": 290, "recent_demand": 52, "demand": 55},
        ]
    )


def _encode(df: pd.DataFrame, encoder: OneHotEncoder | None = None):
    categorical = df[["dish", "day_of_week", "time_slot"]].astype(str)
    if encoder is None:
        encoder = OneHotEncoder(handle_unknown="ignore", sparse_output=False)
        encoded = encoder.fit_transform(categorical)
    else:
        encoded = encoder.transform(categorical)
    numeric = df[["festival_flag", "price", "recent_demand"]].astype(float).to_numpy()
    return np.hstack([encoded, numeric]), encoder


def _load_or_train():
    if MODEL_PATH.exists():
        return joblib.load(MODEL_PATH)

    df = _training_frame()
    if "recent_demand" not in df:
        df["recent_demand"] = df["demand"]
    if "price" not in df:
        df["price"] = 180
    x, encoder = _encode(df)
    model = RandomForestRegressor(n_estimators=40, random_state=42)
    model.fit(x, df["demand"].astype(float))
    MODEL_DIR.mkdir(exist_ok=True)
    joblib.dump((model, encoder), MODEL_PATH)
    return model, encoder


def forecast(payload: Dict) -> Dict:
    try:
        model, encoder = _load_or_train()
        df = pd.DataFrame(
            [
                {
                    "dish": payload.get("dish", "Paneer Tikka"),
                    "day_of_week": payload.get("dayOfWeek", "Saturday"),
                    "time_slot": payload.get("timeSlot", "dinner"),
                    "festival_flag": payload.get("festivalFlag", False),
                    "price": payload.get("price", 220),
                    "recent_demand": payload.get("recentDemand", 30),
                }
            ]
        )
        x, _ = _encode(df, encoder)
        prediction = float(model.predict(x)[0])
        model_name = "RandomForestRegressor"
    except Exception:
        multiplier = 1.35 if payload.get("festivalFlag") else 1.0
        if payload.get("timeSlot") == "dinner":
            multiplier += 0.15
        prediction = payload.get("recentDemand", 30) * multiplier
        model_name = "heuristic-fallback"

    return {
        "restaurantId": payload.get("restaurantId"),
        "dish": payload.get("dish"),
        "predictedDemand": max(1, round(prediction)),
        "confidence": 0.78 if model_name != "heuristic-fallback" else 0.61,
        "model": model_name,
        "drivers": ["recent demand", payload.get("dayOfWeek", "day"), payload.get("timeSlot", "slot")]
    }
