from typing import Any, Dict, List, Optional

from pydantic import BaseModel, Field


class RecommendationRequest(BaseModel):
    customerId: str
    orderHistory: List[Dict[str, Any]] = Field(default_factory=list)
    menuItems: List[Dict[str, Any]] = Field(default_factory=list)


class DemandForecastRequest(BaseModel):
    restaurantId: str
    dish: str
    date: Optional[str] = None
    dayOfWeek: str = "Saturday"
    timeSlot: str = "dinner"
    festivalFlag: bool = False
    recentDemand: int = 30


class ReviewRequest(BaseModel):
    text: str


class EtaRequest(BaseModel):
    distanceKm: float = 4.0
    orderSize: int = 2
    preparationTime: int = 18
    trafficLevel: str = "medium"
    riderAvailability: int = 4
