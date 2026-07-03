from typing import Dict

POSITIVE = {"good", "great", "excellent", "hot", "fresh", "quick", "loved", "clean", "tasty", "fair"}
NEGATIVE = {"bad", "late", "cold", "leaked", "poor", "expensive", "small", "dirty", "stale", "slow"}
ASPECTS = {
    "delivery": {"delivery", "rider", "late", "quick", "tracking"},
    "packaging": {"packaging", "packed", "leaked", "box", "spill"},
    "price": {"price", "expensive", "cheap", "value", "fair", "portion"},
    "hygiene": {"clean", "dirty", "hygiene", "stale"},
    "food": {"taste", "food", "spicy", "fresh", "hot", "paneer", "biryani"}
}


def analyze(text: str) -> Dict:
    words = {word.strip(".,!?").lower() for word in text.split()}
    score = len(words & POSITIVE) - len(words & NEGATIVE)
    if score > 0:
        sentiment = "positive"
    elif score < 0:
        sentiment = "negative"
    else:
        sentiment = "neutral"

    aspect = "food"
    best = 0
    for name, keywords in ASPECTS.items():
        overlap = len(words & keywords)
        if overlap > best:
            aspect = name
            best = overlap

    confidence = min(0.95, 0.55 + abs(score) * 0.14 + best * 0.08)
    return {"sentiment": sentiment, "aspect": aspect, "confidence": round(confidence, 2)}
