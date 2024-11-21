/**
 * This code populates the feed on the home page.
 * 
 * -Ellie, Case, and Jack 11/5/24
 */

// load all restaurants without sorting by default
loadFeed();

async function loadFeed() {
    await loadRestaurants();
}

// load all restaurants with sorting
async function sortFeed() {
    const sortBy = document.getElementById("sort-by").value;
    const searchQuery = document.querySelector("#search-bar input").value.toLowerCase();
    await loadRestaurants(sortBy, searchQuery);
}

// allows user to press `ENTER` to search
function trySearch(e) {
    if (e.keyCode === 13) {
        sortFeed();
    }
}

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

// sorts restaurants according to #sort-by dropdown, if provided
async function loadRestaurants(sortBy = null, searchQuery = "") {
    const file = "/static/json/data.json";
    document.getElementById("feed").innerHTML = "";

    const data = await fetchData(file);
    const places = data.businesses

    if (!places.length) {
        document.getElementById("feed").innerHTML = "No Results";
        return;
    }

    // NEEDS TO SEARCH OTHER ATTRIBUTES WHEN WE GET REAL DATA
    // filters out by title according to search query
    const filteredPlaces = places.filter(place => 
        place.name.toLowerCase().includes(searchQuery)
        // || place.cuisine.toLowerCase().includes(searchQuery)   // example
    );

    // determines sorting method
    if (sortBy) {
        filteredPlaces.sort((a, b) => {
            switch (sortBy) {
                case "Highest Rated":       return b.rating - a.rating;
                case "Lowest Rated":        return a.rating - b.rating;
                case "Most Reviews":        return parseInt(b.review_count) - parseInt(a.review_count);
                case "Fewest Reviews":      return parseInt(a.review_count) - parseInt(b.review_count);
                case "Highest Price":       return b.price - a.price;
                case "Lowest Price":        return a.price - b.price;
                case "Alphabetical A-Z":    return a.name.localeCompare(b.name);
                case "Alphabetical Z-A":    return b.name.localeCompare(a.name);
                default: return 0;
            }
        });
    }

    displayRestaurants(filteredPlaces);
}

// displays the restuarants in the feed
function displayRestaurants(places) {
    const feedContainer = document.getElementById("feed");

    if (places.length === 0) {
        feedContainer.innerHTML = "No results found";
        return;
    }

    places.forEach((currPlace, index) => {
        const newItem = createRestaurantInfo(currPlace);

        // adds top and bottom feed item classes for css styling
        // a feed item can be BOTH the top and the bottom filter, so no "else if"
        if (index === 0) newItem.classList.add("top-feed");
        if (index === places.length - 1) newItem.classList.add("bottom-feed");

        feedContainer.appendChild(newItem);
    });
}

// builds a feed-item div with all of the restaurant info
function createRestaurantInfo(currPlace) {
    const feedItem = document.createElement("div");
    feedItem.className = "feed-item";

    // created the link element
    const link = document.createElement("a");
    link.href = `/restaurant/${currPlace.id}`;
    link.style.textDecoration = 'underline';
    link.style.fontWeight = 'bold';
    const title = document.createElement("div");
    title.appendChild(document.createTextNode(currPlace.name));
    link.appendChild(title);

    // add all the elements of the restaurant info
    const textContent = document.createElement("div");
    textContent.className = "feed-text";
    textContent.appendChild(link);
    textContent.appendChild(document.createTextNode(currPlace.location.address1));
    textContent.appendChild(document.createElement("br"));
    textContent.appendChild(document.createTextNode(currPlace.price));
    textContent.appendChild(document.createElement("br"));
    const stars = document.createTextNode(`${"⭐".repeat(Math.round(currPlace.rating))} ${currPlace.rating} (${currPlace.review_count})`)
    textContent.appendChild(stars)

    // Create map link (ChatGPT assist for linking - Jack 11/20/24)
    const mapLink = document.createElement("a");
    mapLink.href = `/map?lat=${currPlace.coordinates.latitude}&lng=${currPlace.coordinates.longitude}&name=${encodeURIComponent(currPlace.name)}`;
    mapLink.title = "View on Map";
    
    const mapIcon = document.createElement("img");
    mapIcon.src = "/static/img/icons/MapIcon.png";
    mapIcon.alt = "Map Icon";
    mapIcon.style.width = "32px";
    mapIcon.style.marginLeft = "10px";
    mapIcon.style.verticalAlign = "middle";
    
    mapLink.appendChild(mapIcon);
    textContent.appendChild(mapLink);

    // adds the image
    const imageWrapper = document.createElement("div");
    const image = document.createElement("img");

    if (currPlace.image_url) {
        image.src = currPlace.image_url;
    } else {
        image.src = "/static/img/defaults/DefaultRestaurant.png";
    }

    image.className = "feed-picture";
    
    imageWrapper.appendChild(image);
    imageWrapper.className = "feed-picture-wrapper";

    feedItem.appendChild(textContent);
    feedItem.appendChild(imageWrapper);

    return feedItem;
}

