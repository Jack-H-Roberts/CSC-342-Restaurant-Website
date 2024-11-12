import sys, os, pytest

proj_path = os.path.abspath(os.getcwd()).split()[0]
app_path = os.path.join(proj_path, 'app')

sys.path.insert(0, app_path)
os.chdir(app_path)

from app import create_app

app = create_app(test_config=True)

# provide a client for testing
@pytest.fixture
def client():
    with app.test_client() as client:
        yield client

# testing '/' and '/home' routes
def test_home_page(client):
    response = client.get('/')
    assert response.status_code == 200
    assert b'Home' in response.data

    response = client.get('/home')
    assert response.status_code == 308

# testing other default page routes
def test_valid_pages(client):
    valid_pages = ['ads', 'contact', 'info', 'map']
    
    for page in valid_pages:
        response = client.get(f'/{page}')
        assert response.status_code == 200
        assert bytes(page.capitalize(), 'utf-8') in response.data   # ChatGPT assisted for bytes() function -Jack 11/5/24

# testing valid restaurant pages
def test_restaurant_pages(client):
    valid_ids = range(1, 8)

    for restaurant_id in range(-100, 100):
        response = client.get(f'/restaurant/{restaurant_id}')
        
        if restaurant_id in valid_ids:
            assert response.status_code == 200
            assert b'Restaurant' in response.data
        else:
            assert response.status_code == 404

# testing data loading
def test_data_endpoint(client):
    response = client.get('/data')
    assert response.status_code == 200
    assert response.is_json
    
    data = response.get_json()
    assert isinstance(data, list)
    assert len(data) == 7  # NEEDS TO BE ADJUSTED WITH DATA CHANGES

# testing error pages
def test_error_handling(client):
    error_codes = [400, 401, 403, 404, 500, 502, 503]

    for error_code in error_codes:
        response = client.get(f'/test/{error_code}')
        assert response.status_code == error_code

#test the contact page
def test_contact(client):
    #Fills the csv
    for i in range(11):
        form_data = {
            'name': 'Ellie',
            'email': 'test@gamil.com',
            'request_type': 'Suggestion',
            'information': 'Real restaurants please!'
        }
        response = client.post('/contact', data=form_data)
        # Check if the response is correct (rendering the contact submission page)
        assert response.status_code == 200

    form_data = {
        'name': 'Ellie',
        'email': 'test@gamil.com',
        'request_type': 'Suggestion',
        'information': 'Real restaurants please!'
    }

    #makes sure no more than 10 submissions at a time. Number can change
    response = client.post('/contact', data=form_data)
    assert response.status_code == 500
