import httpx
import pytest

BASE_URL = "http://localhost"

@pytest.mark.parametrize("path", [
    "/", "/api/docs", "/api/health"
])
def test_public_endpoints(path):
    """Check if core endpoints are alive."""
    response = httpx.get(f"{BASE_URL}{path}", timeout=10)
    assert response.status_code in (200, 301, 302)

def test_api_proxy_pass():
    """Ensure that nginx forwards API routes to FastAPI."""
    response = httpx.get(f"{BASE_URL}/api/docs", timeout=10)
    assert "Swagger" in response.text or "FastAPI" in response.text
