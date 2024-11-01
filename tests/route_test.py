import sys
import os
import pytest

proj_path = os.path.abspath(os.getcwd()).split()[0]
app_path = os.path.join(proj_path, 'app')

sys.path.insert(0, app_path)
os.chdir(app_path)

from app import app

@pytest.fixture
def client():
    with app.test_client() as client:
        yield client

def test_home_page(client):
    response = client.get('/')
    
    assert response.status_code == 200
    assert b'Home' in response.data

    response = client.get('/home')
    
    assert response.status_code == 308

def test_valid_pages(client):
    valid_pages = ['ads', 'contact', 'info', 'map']
    
    for page in valid_pages:
        response = client.get(f'/{page}')
        
        assert response.status_code == 200
        assert bytes(page.capitalize(), 'utf-8') in response.data # chatGPT assist for bytes() function -Jack 11/1/24

def test_invalid_page_redirect(client):
    response = client.get('/invalid_page')
    
    assert response.status_code == 302
    assert response.location == '/'

def test_restaurant_pages(client):
    for restaurant_id in range(-100, 100):
        response = client.get(f'/restaurant/{restaurant_id}')
        
        if restaurant_id in range(1, 8):
            assert response.status_code == 200
            assert b'Restaurant' in response.data
        else:
            assert response.status_code == 404

def test_data_endpoint(client):
    response = client.get('/data')
    assert response.status_code == 200
    assert response.is_json

    data = response.get_json()
    
    assert isinstance(data, list)
    assert len(data) == 7
