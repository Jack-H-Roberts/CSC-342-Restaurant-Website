# Greenville Spotlight

Restaurant discovery for Greenville, SC — a four-person team project for CSC-342 (Web Design & Development) at Furman University, Spring 2024.

<!-- screenshot: add one of the map or discover page, e.g. docs/screenshot.png -->

## What it does

- Browse **195 Greenville restaurants** with dynamic search and category/price filtering
- Per-restaurant pages with hours, contact info, ratings, and curated menu items
- An **interactive Leaflet map** of every restaurant in the dataset
- A Discover page that surfaces a random restaurant when you can't decide
- A contact form (submissions append to `data/contact-form.csv`)

## The data

Business data comes from the **Yelp Fusion API** (`data/yelp.py`), merged with a team-curated menu spreadsheet (`data/read_json.py`) into the snapshot the app serves: `www/restaurants/static/json/data.json`.

**The app runs without any API key** — it serves the committed snapshot. The key is only needed to refresh the data:

```bash
cp .env.example .env   # add your own Yelp Fusion key
export YELP_API_KEY=... 
python data/yelp.py
```

## Stack

Flask + Jinja templates on the back end; vanilla JavaScript on the front end; [Leaflet](https://leafletjs.com/) for the map (initialization adapted from the Leaflet quickstart).

## Running locally

```bash
python -m venv venv && source venv/bin/activate
pip install flask requests pytest
python app/wsgi.py        # serves on http://localhost:5000
pytest tests/             # route tests
```

## Structure

| Path | Contents |
|---|---|
| `app/` | Flask app factory, routes, WSGI entry points (local + shared-server) |
| `www/restaurants/templates/` | Jinja pages: home, discover, restaurant detail, map, info, contact |
| `www/restaurants/static/` | JS (search, filters, map), CSS, images, and the data snapshot |
| `data/` | Yelp API client, CSV→JSON tooling, contact-form storage |
| `tests/` | Route tests |

## Team

Jack Roberts ([@Jack-H-Roberts](https://github.com/Jack-H-Roberts)) · Collin Riddle ([@CollinRiddle](https://github.com/CollinRiddle)) · Case Riddle ([@CaseRiddle056](https://github.com/CaseRiddle056)) · Ellie ([@ELJ5](https://github.com/ELJ5))

Restaurant data © Yelp, via the Fusion API.

---
*Part of my portfolio — [jackhroberts.dev](https://jackhroberts.dev)*
