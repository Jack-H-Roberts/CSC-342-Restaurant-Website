from flask import Flask, render_template, jsonify, abort
import os, json

app = Flask(__name__, template_folder='../www/templates', static_folder='../www/static')

# load restaurant data once at startup
def load_restaurant_data():
    json_file_path = os.path.join(app.root_path, '../www/static/json/sample json.json')
    with open(json_file_path) as json_file:
        return json.load(json_file)

restaurant_data = load_restaurant_data()

# render default pages
@app.route('/', defaults={'page': 'home'})
@app.route('/<page>')
def render_page(page):
    valid_pages = ['home', 'ads', 'contact', 'info', 'map']

    if page not in valid_pages:
        abort(404)

    return render_template(f'{page}.html')

# render each restaurant
@app.route('/restaurant/<int:id>')
def render_restaurant(id):
    if id < 1 or id > len(restaurant_data):
        abort(404)

    return render_template('restaurant-page.html', restaurant=restaurant_data[id - 1])

# get restaurant data
@app.route('/data', methods=['GET'])
def get_data():
    return jsonify(restaurant_data)

# error handling
@app.errorhandler(Exception)
def handle_error(e):
    code = getattr(e, 'code', 500)
    description = getattr(e, 'description', "An unexpected error occurred.")
    
    return render_template("error.html", code=code, description=description), code

# COMMENT OUT OR REMOVE BEFORE GOING LIVE
# error testing
@app.route('/test/<int:error_code>')
def test_error(error_code):
    abort(error_code)

if __name__ == '__main__':
    app.run(debug=True)
