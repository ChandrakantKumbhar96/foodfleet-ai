from typing import Dict


def predict_eta(payload: Dict) -> Dict:
    traffic_factor = {"low": 2.6, "medium": 4.0, "high": 6.2}.get(payload.get("trafficLevel", "medium"), 4.0)
    rider_penalty = max(0, 5 - int(payload.get("riderAvailability", 4))) * 2
    eta = (
        float(payload.get("distanceKm", 4.0)) * traffic_factor
        + int(payload.get("preparationTime", 18))
        + int(payload.get("orderSize", 2)) * 1.8
        + rider_penalty
    )
    return {
        "etaMinutes": round(eta),
        "model": "heuristic-regression-fallback",
        "features": payload
    }
