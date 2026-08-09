from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert "RENTO AI Service" in data["service"]

def test_concierge_chat():
    response = client.post("/api/concierge/chat", json={
        "message": "I want a stargazing dome for two people in Aspen"
    })
    assert response.status_code == 200
    data = response.json()
    assert "reply" in data
    assert len(data["recommended_pods"]) > 0
    assert data["recommended_pods"][0]["pod_slug"] == "aurora-one"

def test_trip_builder():
    response = client.post("/api/trip-builder/plan", json={
        "occasion": "Anniversary",
        "vibe": "stargazing romantic",
        "location": "Aspen, CO",
        "dates": {"start": "2026-09-01", "end": "2026-09-04"},
        "guests": 2,
        "budget": "$500/night"
    })
    assert response.status_code == 200
    data = response.json()
    assert "itinerary" in data
    assert len(data["itinerary"]) == 3

def test_site_check():
    response = client.post("/api/site-check/analyze", json={
        "location_name": "Aspen Hilltop",
        "terrain_type": "mountain",
        "has_vehicle_access": True,
        "slope_degrees": 8.0,
        "overhead_clearance_meters": 4.5
    })
    assert response.status_code == 200
    data = response.json()
    assert data["feasible"] == True
