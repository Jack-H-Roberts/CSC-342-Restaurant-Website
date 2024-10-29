import sys, os, pytest

base_dir = os.path.dirname(os.path.abspath(__file__))

app_path = os.path.join(base_dir, 'app')
sys.path.insert(0, app_path)
os.chdir(app_path)

from app import app

@pytest.fixture
def client():
    with app.test_client() as client:
        yield client

def test_some_route(client):
    response = client.get('/home')
    assert response.status_code == 200