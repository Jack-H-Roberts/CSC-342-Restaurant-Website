#
# Uses the Yelp! API at https://docs.developer.yelp.com/docs/fusion-intro.
#
# -Jack 11/15/24
#

import requests, json, time

# Jack's API key but should work for anyone
API_KEY = "DrL2_7-vPH_9o-gCAb7477dzkXRslP5LYp9YAOtdiBa3LrIubN_flzepL06USC409N26IC3gagphDpGMsN8RiNd7Jx-yk3Xx-nJDdJ29KEwranID7fY4hA1YU4U8Z3Yx"

BASE_URL = "https://api.yelp.com/v3/businesses/search"

# filter and sort requests around Greenville
latitude = 34.85154690731477
longitude = -82.39859504777532

def fetch_yelp_restaurants(offset):
    params = {
        "term": "restaurants",
        "latitude": latitude,
        "longitude": longitude,
        "limit": 50,
        "offset": offset,
        "sort_by": "distance",
    }

    headers = {
        "Authorization": f"Bearer {API_KEY}",
    }

    try:
        response = requests.get(BASE_URL, headers=headers, params=params)
        response.raise_for_status()  # Raise an exception for bad status codes
        return response.json()
    except requests.RequestException as e:
        print(f"Error fetching data for offset {offset}: {e}")
        return None

def main():
    all_restaurants = {
        "businesses": []
    }

    for i in range(6):
        offset = i * 50
        
        print(f"Fetching restaurants with offset {offset}")
        
        result = fetch_yelp_restaurants(offset)
        
        if result and 'businesses' in result:
            all_restaurants['businesses'].extend(result['businesses'])
            
            print("Waiting 15 seconds between requests...")
            time.sleep(15)
        else:
            print(f"No results or an error for offset {offset}")
            break

    if all_restaurants['businesses']:
        with open("www/static/json/data.json", "w") as file:
            json.dump(all_restaurants, file, indent=4)
        
        print(f"Saved total of {len(all_restaurants['businesses'])} restaurants to all_restaurants.json")
    else:
        print("No restaurants were collected.")

if __name__ == "__main__":
    main()