from collections import Counter
from typing import Any, Dict, List


def _flatten_history(order_history: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    items: List[Dict[str, Any]] = []
    for order in order_history:
        for line in order.get("items", []):
            item = line.get("menuItem") or line
            if isinstance(item, dict):
                items.append(item)
    return items


def recommend_food(customer_id: str, order_history: List[Dict[str, Any]], menu_items: List[Dict[str, Any]]) -> Dict[str, Any]:
    history_items = _flatten_history(order_history)
    cuisine_pref = Counter(item.get("cuisine") for item in history_items if item.get("cuisine"))
    spice_pref = Counter(item.get("spiceLevel") or item.get("spice_level") for item in history_items)
    veg_pref = Counter(item.get("isVeg") for item in history_items if item.get("isVeg") is not None)

    favorite_cuisine = cuisine_pref.most_common(1)[0][0] if cuisine_pref else None
    favorite_spice = spice_pref.most_common(1)[0][0] if spice_pref else None
    favorite_veg = veg_pref.most_common(1)[0][0] if veg_pref else None

    scored = []
    for item in menu_items:
        score = float(item.get("rating") or 4)
        if favorite_cuisine and item.get("cuisine") == favorite_cuisine:
            score += 2.5
        if favorite_spice and item.get("spiceLevel") == favorite_spice:
            score += 1.4
        if favorite_veg is not None and item.get("isVeg") == favorite_veg:
            score += 1.2
        if item.get("price", 9999) <= 220:
            score += 0.4
        scored.append((score, item))

    scored.sort(key=lambda row: row[0], reverse=True)
    recommendations = []
    for score, item in scored[:8]:
        cuisine = item.get("cuisine", "popular")
        spice = item.get("spiceLevel", "balanced")
        diet = "veg" if item.get("isVeg") else "non-veg"
        reason = f"Recommended because you often order {spice} {diet} {favorite_cuisine or cuisine} food."
        recommendations.append({"item": item, "score": round(score, 2), "reason": reason})

    return {
        "customerId": customer_id,
        "strategy": "content-plus-history",
        "recommendations": recommendations
    }
