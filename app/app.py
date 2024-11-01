from flask import Flask, render_template, redirect, url_for, jsonify
import os
import json

app = Flask(__name__, template_folder='../www/templates', static_folder='../www/static')

# data loaded only once at startup
def load_restaurant_data():
    json_file_path = os.path.join(app.root_path, '../www/static/json/sample json.json')
    with open(json_file_path) as json_file:
        return json.load(json_file)

restaurant_data = load_restaurant_data()

@app.route('/', defaults={'page': 'home'})
@app.route('/<page>')
def render_page(page):
    valid_pages = ['home', 'ads', 'contact', 'info', 'map']
    if page in valid_pages:
        return render_template(f'{page}.html')
    return redirect(url_for('render_page', page='home'))

@app.route('/restaurant/<int:id>')  # only allow ints as IDs
def render_restaurant(id):
    restaurant = next((item for item in restaurant_data if item['id'] == id), None)
    
    if restaurant is None:
        return jsonify({"error": "Restaurant not found"}), 404

    return render_template('restaurant-page.html', restaurant=restaurant)

@app.route('/data', methods=['GET'])
def get_data():
    return jsonify(restaurant_data)

if __name__ == '__main__':
    app.run(debug=True)
