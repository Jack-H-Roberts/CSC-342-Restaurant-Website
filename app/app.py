from random import randint
from flask import Flask, render_template, jsonify, abort, request
import csv, json, os

# load restaurant data
def load_restaurant_data(app):
    json_file_path = os.path.join(app.root_path, '../www/restaurants/static/json/data.json')
    if not os.path.exists(json_file_path):
        raise FileNotFoundError(f"Could not find data.json at {json_file_path}")
    with open(json_file_path) as json_file:
        return json.load(json_file)

# def create_app(test_config=False, shared_server=False):
#     app = Flask(__name__, template_folder='../www/restaurants/templates', static_folder='../www/restaurants/static')
#     app.config['TESTING'] = test_config
#     app.config['SHARED_SERVER'] = shared_server
#     prepend = ''
#     if app.config['SHARED_SERVER']:
#         prepend = '/restaurants'

#     contact_csv = '../data/contact-form.csv'

#     if (test_config==True):
#         contact_csv = '../data/test-contact.csv'

#     data = load_restaurant_data(app)

#     # render default pages
#     @app.route(prepend + '/', defaults={'page': 'home'})
#     @app.route(prepend + '/<page>')
#     def render_page(page):
#         valid_pages = ['home', 'map', 'discover', 'info', 'contact']

#         if page not in valid_pages:
#             abort(404)

#         return render_template(f'{page}.html', prepend=prepend)

def create_app(test_config=False, shared_server=False):
    app = Flask(__name__, 
                template_folder='../www/restaurants/templates', 
                static_folder='../www/restaurants/static', 
                static_url_path='/restaurants/static')  # Add this line
    app.config['TESTING'] = test_config
    app.config['SHARED_SERVER'] = shared_server
    prepend = ''
    if app.config['SHARED_SERVER']:
        prepend = '/restaurants'

    contact_csv = '../data/contact-form.csv'

    if test_config:
        contact_csv = '../data/test-contact.csv'

    data = load_restaurant_data(app)

    # render default pages
    @app.route(prepend + '/', defaults={'page': 'home'})
    @app.route(prepend + '/<page>')
    def render_page(page):
        valid_pages = ['home', 'map', 'discover', 'info', 'contact']

        if page not in valid_pages:
            abort(404)

        return render_template(f'{page}.html', prepend=prepend)

    # render each restaurant
    @app.route(prepend + '/restaurant/<string:id>')
    def render_restaurant(id):
        restaurant = next((business for business in data['businesses'] if business['id'] == id), None)

        if restaurant is None:
            abort(404)

        return render_template('restaurant-page.html', restaurant=restaurant, prepend=prepend)
    
    @app.route(prepend + '/discover')
    def render_discover():
        random_id = randint(0, len(data['businesses'])-1)
        return render_template('discover.html', restaurant=data['businesses'][random_id])

    # get restaurant data
    @app.route(prepend + '/data', methods=['GET'])
    def get_data():
        return jsonify(data)

    # error handling
    @app.errorhandler(Exception)
    def handle_error(e):
        code = getattr(e, 'code', 500)
        description = getattr(e, 'description', "An unexpected error occurred.")
        
        return render_template("error.html", code=code, description=description), code

    # error testing
    @app.route(prepend + '/test/<int:error_code>')
    def test_error(error_code):
        abort(error_code)

    @app.route(prepend + '/formSubmit')
    def render_contact_submission():
        return render_template("formSubmit.html")
    
    @app.route(prepend + '/formSubmit')
    def render_form_error():
        return render_template("submitError.html")

    @app.route(prepend + "/contact", methods=['POST'])
    def add_contact_info():   
        name = request.form.get('name')
        email = request.form.get('email')
        request_type = request.form.get('request_type')  
        information = request.form.get('information')

        with open(contact_csv, mode='r+', newline='') as file:
            reader = csv.reader(file)
            line_count = sum(1 for _ in reader)
            
            if line_count >= 10:
                return render_form_error()
            
            writer = csv.writer(file)
            writer.writerow([name, email, request_type, information])
        
        return render_contact_submission()
    
    return app
