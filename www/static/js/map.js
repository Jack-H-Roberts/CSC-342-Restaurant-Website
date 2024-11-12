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

    -Collin 10/9/24 
*/

const map = createMap(34.8525, -82.394167, 13);

addMarker(map, 34.8482108, -82.3998427, 'Soby\'s <br> Check our information on them here <sitelink>!');
addMarker(map, 34.850436, -82.398654, 'Sulley Steamers <br> Check our information on them here <sitelink>!');
addMarker(map, 34.8490876, -82.3994831, 'Carolina Ale House <br> Check our information on them here <sitelink>!');
addMarker(map, 34.96675109863281, -82.44255828857422, 'Tandem <br> Check our information on them here <sitelink>!');
addMarker(map, 34.8450262, -82.4024397, 'Chicora Alley <br> Check our information on them here <sitelink>! <br> Looking for their TR location, check <link-to-marker>!');

// creates the map with a give latitude, longitude, and zoom level
function createMap(lat, lng, zoomLevel) {
    const map = L.map('map').setView([lat, lng], zoomLevel);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    return map;
}

// adds markers to the map
function addMarker(map, lat, lng, popupText) {
    L.marker([lat, lng]).addTo(map)
      .bindPopup(popupText)
      .openPopup();
}
