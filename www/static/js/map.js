/*
    This code was entirely copied from https://leafletjs.com/.

    Leaflet states:

        "Leaflet is the leading open-source JavaScript library 
        for mobile-friendly interactive maps. Weighing just about 
        42 KB of JS, it has all the mapping features most developers 
        ever need.

        Leaflet is designed with simplicity, performance and usability 
        in mind. It works efficiently across all major desktop and 
        mobile platforms, can be extended with lots of plugins, has 
        a beautiful, easy to use and well-documented API and a simple, 
        readable source code that is a joy to contribute to."

    The primary function of the following code is to control the default
    coordinates and zoom of the map.

    Anthropic's Claude 3.5 Sonnet used to aid in debugging.

    -Collin 12/2/24 
*/

const defaultLatitude = 34.85154690731477;
const defaultLongitude = -82.39859504777532;

const urlParams = new URLSearchParams(window.location.search);
const lat = parseFloat(urlParams.get('lat'));
const lng = parseFloat(urlParams.get('lng'));
const name = urlParams.get('name');

let mapLatitude, mapLongitude, zoomLevel;

function zoomLevelAdj() {
    const currWidth = window.innerWidth;
    // Mobile
    if (currWidth < 450) {
        return 18;
    // Tablets
    } else if (currWidth < 768) {
        return 16;
    // Desktop
    } else {
        return 15;
    }
}

if (!isNaN(lat) && !isNaN(lng)) {
    mapLatitude = lat;
    mapLongitude = lng;
    zoomLevel = 19;
} else {
    mapLatitude = defaultLatitude;
    mapLongitude = defaultLongitude;
    zoomLevel = zoomLevelAdj();
}

const map = createMap(mapLatitude, mapLongitude, zoomLevel);
addMarkers(map);

// fetch data from json file
async function fetchData(file) {
    try {
        const response = await fetch(file);
        if (!response.ok) throw new Error(`Response status: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error(error.message);
        return [];
    }
}

// creates the map with a given latitude, longitude, and zoom level
function createMap(lat, lng, zoomLevel) {
    const map = L.map('map').setView([lat, lng], zoomLevel);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        minZoom: 14,
        maxZoom: 19
    }).addTo(map);

    return map;
}

// adds all of the restaurants to the map
async function addMarkers(map) {
    const file = "../json/data.json";
    const data = await fetchData(file);
    const restaurants = data.businesses

    for (let restaurant of restaurants) {
        if (restaurant.coordinates && restaurant.coordinates.latitude && restaurant.coordinates.longitude) {
            addMarker(map, restaurant.coordinates.latitude, restaurant.coordinates.longitude, restaurant);
        }
    }
}

function addMarker(map, lat, lng, restaurant) {
    // Ensure coordinate are explicitly stated to avoid marker bugs
    const marker = L.marker([parseFloat(lat), parseFloat(lng)]);
    marker.addTo(map);
    
    // Link basic restaurant content & site to marker 
    marker.bindPopup(`
        <div class="link-content">
            <h3>${restaurant.name}</h3>
            <p>${restaurant.location.address1}</p>
            <a href="/restaurants/restaurant/${restaurant.id}" class="link-style">Find Out More!</a>
        </div>
    `);
}