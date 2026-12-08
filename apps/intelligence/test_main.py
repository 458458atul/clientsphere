from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "success"

def test_score_lead_full_data():
    payload = {
        "first_name": "John",
        "last_name": "Doe",
        "email": "john@example.com",
        "phone": "1234567890"
    }
    response = client.post("/api/v1/score-lead", json=payload)
    assert response.status_code == 200
    data = response.json()["data"]
    assert data["score"] == 50
    assert len(data["factors"]) == 2

def test_score_lead_missing_data():
    payload = {
        "first_name": "Jane",
        "last_name": "Doe"
    }
    response = client.post("/api/v1/score-lead", json=payload)
    assert response.status_code == 200
    data = response.json()["data"]
    assert data["score"] == 0
    assert len(data["factors"]) == 0