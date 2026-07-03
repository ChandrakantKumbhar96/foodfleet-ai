from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_sentiment_analysis():
    response = client.post("/nlp/analyze-review", json={"text": "Food was hot and delivery was quick"})
    assert response.status_code == 200
    body = response.json()
    assert body["sentiment"] == "positive"
    assert body["aspect"] in {"food", "delivery"}


def test_eta_prediction():
    response = client.post(
        "/eta/predict",
        json={"distanceKm": 5, "orderSize": 3, "preparationTime": 20, "trafficLevel": "high", "riderAvailability": 2}
    )
    assert response.status_code == 200
    assert response.json()["etaMinutes"] > 20
