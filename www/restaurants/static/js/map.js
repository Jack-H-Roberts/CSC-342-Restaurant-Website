/*
    Map initialization adapted from the Leaflet quickstart (leafletjs.com).
    Sets the default coordinates and zoom for downtown Greenville.
    Claude (Anthropic) was used to aid in debugging.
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
async function fetchData() {
    try {
        const response = await fetch("/data");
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
    // const file = "../json/data.json";
    const data = await fetchData();
    const restaurants = data.businesses;

    for (let restaurant of restaurants) {
        if (restaurant.coordinates && restaurant.coordinates.latitude && restaurant.coordinates.longitude) {
            addMarker(map, restaurant.coordinates.latitude, restaurant.coordinates.longitude, restaurant);
        }
    }
}

function addMarker(map, lat, lng, restaurant) {
    
    const marker = L.marker([lat, lng]).addTo(map);
    const prefix = window.urlPrefix || ''; 
    
    // Link basic restaurant content & site to marker 
    marker.bindPopup(`
        <div class="link-content">
            <h3>${restaurant.name}</h3>
            <p>${restaurant.location.address1}</p>
            <a href="${prefix}/restaurant/${restaurant.id}" class="link-style">Find Out More!</a>
        </div>
    `);

    if (window.location.search.includes(`lat=${lat}`) && window.location.search.includes(`lng=${lng}`)) {
        marker.openPopup();
    }
}