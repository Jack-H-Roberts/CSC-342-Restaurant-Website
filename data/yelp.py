#
# Uses the Yelp! API at https://docs.developer.yelp.com/docs/fusion-intro.
#
# -Jack 11/15/24
#

import requests, json

# Jack's API key but should work for anyone
API_KEY = "DrL2_7-vPH_9o-gCAb7477dzkXRslP5LYp9YAOtdiBa3LrIubN_flzepL06USC409N26IC3gagphDpGMsN8RiNd7Jx-yk3Xx-nJDdJ29KEwranID7fY4hA1YU4U8Z3Yx"

BASE_URL = "https://api.yelp.com/v3/businesses/search"

# filter and sort requests around Greenville
latitude = 34.85154690731477
longitude = -82.39859504777532

params = {
    "term": "restaurants",
    "latitude": latitude,
    "longitude": longitude,
    "limit": 50,
    "sort_by": "distance",
}

headers = {
    "Authorization": f"Bearer {API_KEY}",
}

# make call and save to data.json
response = requests.get(BASE_URL, headers=headers, params=params)

if response.status_code == 200:
    data = response.json()
    
    with open("www/static/json/data.json", "w") as file:
        json.dump(data, file, indent=4)
    print("Data saved to data.json.")
else:
    print(f"Failed to fetch data: {response.status_code}, {response.text}")
