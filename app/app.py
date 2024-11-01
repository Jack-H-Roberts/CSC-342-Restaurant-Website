from flask import Flask, render_template, redirect, url_for, send_from_directory, jsonify
import os
import json

app = Flask(__name__, template_folder='../www/templates', static_folder='../www/static')

@app.route('/', defaults={'page': 'home'})
@app.route('/<page>')
def render_page(page):
    valid_pages = ['home', 'ads', 'contact', 'info', 'map']

    if page in valid_pages:
        return render_template(f'{page}.html')
    
    return redirect(url_for('render_page', page='home'))  # redirect to home page if not valid

@app.route('/restaurant/<id>')
def render_restaurant(id):
    json_file_path = os.path.join(app.root_path, '../www/static/json/sample json.json')

    with open(json_file_path) as json_file:
        data = json.load(json_file)

        # Find the restaurant by matching the ID
        restaurant = next((item for item in data if str(item['id']) == id), None)

    if restaurant is None:
        return "Restaurant not found", 404

    return render_template('restaurant-page.html', restaurant=restaurant)

# allows the header and footer to get appended to pages
@app.route('/static/html/<path:filename>')
def serve_html(filename):
    return send_from_directory(os.path.join(app.root_path, '../www/static/html'), filename)

@app.route('/data', methods=['GET'])
def get_data():
    json_file_path = os.path.join(app.root_path, '../www/static/json/sample json.json')
    
    with open(json_file_path) as json_file:
        data = json.load(json_file)
    return jsonify(data)

if __name__ == '__main__':
    app.run(debug=True)
