from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_returns_ok() -> None:
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_unknown_origin_is_not_allowed_by_cors() -> None:
    response = client.get("/health", headers={"Origin": "https://unknown.example"})

    assert "access-control-allow-origin" not in response.headers
