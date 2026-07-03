from typing import Dict


def alerts(restaurant_id: str) -> Dict:
    return {
        "restaurantId": restaurant_id,
        "alerts": [
            {
                "type": "high-demand",
                "message": "High paneer demand expected tomorrow; increase paneer and capsicum stock by 20%.",
                "confidence": 0.78
            },
            {
                "type": "surplus",
                "message": "Low dessert demand predicted after 9 PM; create a 15% smart discount for surplus sweets.",
                "confidence": 0.66
            },
            {
                "type": "prep-planning",
                "message": "Dinner slot will need one extra prep batch for biryani rice.",
                "confidence": 0.71
            }
        ]
    }
