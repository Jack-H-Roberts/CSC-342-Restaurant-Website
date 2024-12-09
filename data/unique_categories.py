import json
import os
from collections import Counter

def get_top_categories(json_data, top_n=10):
    category_counter = Counter()
    
    for business in json_data['businesses']:
        categories = business.get('categories', [])
        
        for category in categories:
            category_title = category.get('title', '')
            category_counter[category_title] += 1
    
    print(f"Top {top_n} Most Common Categories:")
    for category, count in category_counter.most_common(top_n):
        print(f"{category}: {count} businesses")
    
    return category_counter.most_common(top_n)

def get_unique_categories(json_data):
    category_counter = Counter()
    
    for business in json_data['businesses']:
        categories = business.get('categories', [])
        
        for category in categories:
            category_title = category.get('title', '')
            category_counter[category_title] += 1
    
    print("All Unique Categories:")
    for category, count in category_counter.items():
        #print(f"{category}: {count} businesses")
        print(f"{category}")
    
    return category_counter

script_dir = os.path.dirname(__file__)  # Directory of the script
data_path = os.path.join(script_dir, '../www/static/json/data.json')

with open(data_path, 'r') as file:
    data = json.load(file)

# get_top_categories(data)
get_unique_categories(data)