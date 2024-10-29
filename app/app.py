from flask import Flask, render_template, redirect, url_for, send_from_directory, jsonify
from flask_cors import CORS
import os
import json

app = Flask(__name__, template_folder='../www/templates', static_folder='../www/static')
cors = CORS(app)

@app.route('/')
def index():
    return render_template('home.html')

# Redirect '/home' to '/'
@app.route('/home')
def redirect_home():
    return redirect(url_for('index'))

@app.route('/ads')
def render_ads():
    return render_template('ads.html')

@app.route('/contact')
def render_contact():
    return render_template('contact.html')

@app.route('/info')
def render_info():
    return render_template('info.html')

@app.route('/map')
def render_map():
    return render_template('map.html')

# THIS WILL NEED TO BE CHANGED TO HANDLE ALL RESTAURANTS
@app.route('/restaurant')
def render_restaurant():
    return render_template('restaurant-page.html')

# allows the header and footer to get appended to pages
@app.route('/static/html/<path:filename>')
def serve_html(filename):
    return send_from_directory(os.path.join(app.root_path, '../www/static/html'), filename)

@app.route('/data', methods=['GET'])
def get_data():
    # Load JSON data from the file
    with open('sample json.json') as json_file:
        data = json.load(json_file)
    return jsonify(data)

if __name__ == '__main__':
    app.run(debug=True)
