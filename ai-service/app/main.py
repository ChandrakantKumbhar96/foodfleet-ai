from fastapi import FastAPI

from app.schemas import DemandForecastRequest, EtaRequest, RecommendationRequest, ReviewRequest
from app.services.demand import forecast
from app.services.eta import predict_eta
from app.services.inventory import alerts
from app.services.recommendations import recommend_food
from app.services.sentiment import analyze

app = FastAPI(
    title="FoodFleet AI Microservice",
    version="1.0.0",
    description="Recommendation, demand forecasting, sentiment, ETA, and inventory intelligence APIs."
)


@app.get("/health")
def health():
    return {"status": "ok", "service": "foodfleet-ai-service"}


@app.post("/recommendations/{customer_id}")
def recommendations(customer_id: str, payload: RecommendationRequest):
    return recommend_food(customer_id, payload.orderHistory, payload.menuItems)


@app.post("/forecast/demand")
def demand_forecast(payload: DemandForecastRequest):
    return forecast(payload.model_dump())


@app.post("/nlp/analyze-review")
def analyze_review(payload: ReviewRequest):
    return analyze(payload.text)


@app.post("/eta/predict")
def eta_prediction(payload: EtaRequest):
    return predict_eta(payload.model_dump())


@app.get("/inventory/alerts/{restaurant_id}")
def inventory_alerts(restaurant_id: str):
    return alerts(restaurant_id)
