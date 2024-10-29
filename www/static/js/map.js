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

function map() {
    var map = L.map('map').setView([34.8525, -82.394167], 13);
        
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    L.marker([34.8482108, -82.3998427]).addTo(map)
    .bindPopup('Soby\'s <br> Check our information on them here <sitelink>!')
    .openPopup();

    L.marker([34.850436, -82.398654]).addTo(map)
    .bindPopup('Sulley Steamers <br> Check our information on them here <sitelink>!')
    .openPopup();

    L.marker([34.8490876, -82.3994831]).addTo(map)
    .bindPopup('Carolina Ale House <br> Check our information on them here <sitelink>!')
    .openPopup();

    L.marker([34.96675109863281, -82.44255828857422]).addTo(map)
    .bindPopup('Tandem <br> Check our information on them here <sitelink>!')
    .openPopup();

    L.marker([34.8450262, -82.4024397]).addTo(map)
    .bindPopup('Chicora Alley <br> Check our information on them here <sitelink>! <br> Looking for their TR location, check <link-to-marker>!')
    .openPopup();
}