import json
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

with open('www\static\json\data.json', 'r') as file:
    data = json.load(file)

get_top_categories(data)