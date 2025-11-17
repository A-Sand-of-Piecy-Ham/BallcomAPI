import pytest
import httpx

@pytest.mark.skip(reason="Run only after certbot is configured")
def test_https_redirect():
    """Verify HTTP redirects to HTTPS."""
    response = httpx.get("http://localhost", follow_redirects=False)
    assert response.status_code == 301
    assert "https://" in response.headers["Location"]
