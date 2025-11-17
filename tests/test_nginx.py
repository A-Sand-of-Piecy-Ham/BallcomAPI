import subprocess

def test_nginx_config_valid():
    """Ensure nginx configuration syntax is valid."""
    result = subprocess.run(
        ["docker", "exec", "nginx", "nginx", "-t"],
        capture_output=True,
        text=True
    )
    print(result.stdout)
    assert result.returncode == 0, f"Nginx config invalid: {result.stderr}"
