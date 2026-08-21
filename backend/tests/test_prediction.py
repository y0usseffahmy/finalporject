import pytest
from fastapi.testclient import TestClient
from app.main import app

def test_health_check():
    with TestClient(app) as client:
        response = client.get("/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"
        assert "model_loaded" in data
        assert data["model_loaded"] is True

def test_get_locations():
    with TestClient(app) as client:
        response = client.get("/locations")
        assert response.status_code == 200
        data = response.json()
        assert "locations" in data
        assert isinstance(data["locations"], list)

def test_predict_happy_path():
    with TestClient(app) as client:
        payload = {
            "location": "thane",
            "carpet_area_sqft": 650.0,
            "floor_num": 5.0,
            "bathroom": 2.0,
            "balcony": 1.0,
            "furnishing": "Semi-Furnished",
            "transaction": "Resale",
            "ownership": "Freehold",
            "facing": "East"
        }
        response = client.post("/predict", json=payload)
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "ok"
        assert "predicted_price" in data
        assert data["predicted_price"] > 0
        assert "formatted_price" in data

def test_predict_invalid_input_negative_area():
    with TestClient(app) as client:
        payload = {
            "location": "thane",
            "carpet_area_sqft": -500.0,
            "floor_num": 2.0,
            "bathroom": 1.0,
            "balcony": 1.0
        }
        response = client.post("/predict", json=payload)
        assert response.status_code == 422
