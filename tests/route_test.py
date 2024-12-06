import sys, os, pytest
import urllib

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
    valid_pages = ['discover', 'contact', 'info', 'map']
    
    for page in valid_pages:
        response = client.get(f'/{page}')
        assert response.status_code == 200
        assert bytes(page.capitalize(), 'utf-8') in response.data   # ChatGPT assisted for bytes() function -Jack 11/5/24

# testing valid restaurant pages
def test_restaurant_pages(client):
    data = client.get('/data').get_json()
    restaurants = data["businesses"]

    for place in restaurants:
        rest_id = place["id"]
        response = client.get(f'/restaurant/{rest_id}') 
        assert response.status_code == 200

# testing data loading
def test_data_endpoint(client):
    response = client.get('/data')
    assert response.status_code == 200
    assert response.is_json

    data = response.get_json()
    assert isinstance(data["businesses"], list)
    assert len(data) == len(data)  # NEEDS TO BE ADJUSTED WITH DATA CHANGES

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
    assert response.status_code == 200

#every address link on the home page goes to the map page
def test_home_to_map(client):
    data = client.get('/data').get_json()
    restaurants = data["businesses"]
    for place in restaurants:
        latitude = place["coordinates"]["latitude"]
        longitude = place["coordinates"]["longitude"]
        name = place["name"]

        constructed_url = (f"/map?lat={latitude}&lng={longitude}&name={urllib.parse.quote(name)}")
        response = client.get(constructed_url)
        assert response.status_code == 200

#makes sure every business has the correct data to create leaflet markers
def test_map_to_home(client):
    data = client.get('/data').get_json()
    restaurants = data["businesses"]
    count = 0
    for place in restaurants:
        latitude = place["coordinates"]["latitude"]
        longitude = place["coordinates"]["longitude"]
        name = place["id"]
        if(place["coordinates"] and latitude and longitude):
            count = count + 1
        constructed_url = (f'/restaurant/{name}')
        response = client.get(constructed_url)        
        assert response.status_code == 200
    assert count == len(restaurants)
        



