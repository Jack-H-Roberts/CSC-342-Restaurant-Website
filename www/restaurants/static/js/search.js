/**
 * This code populates the feed on the home page.
 * 
 * -Ellie, Case, and Jack 11/5/24
 */

// load all restaurants without sorting by default
let selectedFilters = { Categories: ["All"] };

updateFilters();

// allows user to press `ENTER` to search
const searchBar = document.querySelector("#search-bar input");

searchBar.addEventListener('keydown', (e) => {
    if (e.keyCode === 13) {
        updateFilters();
    }
});

// add event listener to sort dropdown
document.getElementById("sort-by").addEventListener('change', updateFilters);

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

// sorts restaurants according to #sort-by dropdown, if provided
async function loadRestaurants(sortBy = null, searchQuery = "") {
    //const file = "../json/data.json";

    document.getElementById("feed").innerHTML = "";
    //console.log(file)
    //const data = await fetchData(file);
    const data = await fetchData();

    const places = data.businesses
    console.log(places)
    if (!places.length) {
        document.getElementById("feed").innerHTML = "No Results";
        return;
    }

    // filters restaurants according to search query and checkbox filters
    const filteredPlaces = places.filter(place => {
        const matchesSearch = place.name.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategories = selectedFilters.Categories.includes("All") ||
            place.categories.some(cat => selectedFilters.Categories.includes(cat.title));
        
        return matchesSearch && matchesCategories;
    });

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

    //link.href = prepend + `/restaurant/${currPlace.id}`;
    link.href = `/restaurant/${currPlace.id}`;

    link.style.textDecoration = 'underline';
    link.style.fontWeight = 'bold';
    const title = document.createElement("div");
    title.appendChild(document.createTextNode(currPlace.name));
    link.appendChild(title);

    const textContent = document.createElement("div");
    textContent.className = "feed-text";
    textContent.appendChild(link);

    // Create address and rating container
    const addressAndRating = document.createElement("div");
    addressAndRating.className = "address-rating";

    addressAndRating.appendChild(document.createTextNode(currPlace.location.address1));
    addressAndRating.appendChild(document.createElement("br"));
    addressAndRating.appendChild(document.createTextNode(currPlace.price));
    addressAndRating.appendChild(document.createElement("br"));

    const stars = document.createTextNode(`${"⭐".repeat(Math.round(currPlace.rating))} ${currPlace.rating} (${currPlace.review_count})`);
    addressAndRating.appendChild(stars);

    // Create a container for map link and category bubbles
    const mapAndCategoriesWrapper = document.createElement("div");
    mapAndCategoriesWrapper.style.display = "flex";
    mapAndCategoriesWrapper.style.alignItems = "center";

    // Create map link and icon, now aligned directly after the address
    const mapLink = document.createElement("a");

    mapLink.href = `/map?lat=${currPlace.coordinates.latitude}&lng=${currPlace.coordinates.longitude}&name=${encodeURIComponent(currPlace.name)}`;

    mapLink.title = "View on Map";

    const mapIcon = document.createElement("img");
    // mapIcon.src = document.getElementById('map-icon-path').value; 

    // mapIcon.src = "/static/img/icons/MapIcon.png";
    mapIcon.src = window.mapIconUrl;
    mapIcon.alt = "Map Icon";
    mapIcon.style.width = "32px";
    mapIcon.style.marginLeft = "0px";
    mapIcon.style.verticalAlign = "middle";

    mapLink.appendChild(mapIcon);

// Create category bubbles container
const categoriesWrapper = document.createElement("div");
categoriesWrapper.className = "category-bubbles";

currPlace.categories.forEach(category => {
    const categoryBubble = document.createElement("span");
    categoryBubble.className = "category-bubble";
    categoryBubble.textContent = category.title;

    // Add event listener to category bubble
    categoryBubble.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedFilters.Categories = [category.title];
        document.querySelector("#search-bar input").value = "";
        updateFilters(true); 
    });

    categoriesWrapper.appendChild(categoryBubble);
});

    // Append map link and category bubbles to the new container
    mapAndCategoriesWrapper.appendChild(mapLink);
    mapAndCategoriesWrapper.appendChild(categoriesWrapper);

    addressAndRating.appendChild(mapAndCategoriesWrapper);
    textContent.appendChild(addressAndRating);

    // adds the image
    const imageWrapper = document.createElement("div");
    const image = document.createElement("img");

    if (currPlace.image_url) {
        image.src = currPlace.image_url;
    } else {
        image.src = "{{ url_for('static', filename='img/defaults/DefaultRestaurant.png') }}"; 
    }

    image.className = "feed-picture";

    imageWrapper.appendChild(image);
    imageWrapper.className = "feed-picture-wrapper";

    feedItem.appendChild(imageWrapper);
    feedItem.appendChild(textContent);

    return feedItem;
}

// Determines category filters from checkboxes
function updateFilters(isCategoryClick = false) {
    const categoryFilter = document.querySelector('#filters .filter');
    const checkedCheckboxes = categoryFilter.querySelectorAll('.filter-checkbox:checked, .all-checkbox:checked');

    // If it's a category click, use the selected category only
    if (isCategoryClick) {
        const categoryFilter = selectedFilters.Categories[0];
        selectedFilters.Categories = [categoryFilter];
    } else {
        selectedFilters.Categories = Array.from(checkedCheckboxes).map(cb =>
            cb.parentElement.textContent.trim()
        );

        // If 'All' is selected, reset category filters to include all
        if (selectedFilters.Categories.includes("All")) {
            selectedFilters.Categories = ["All"];
        }
    }

    const sortBy = document.getElementById("sort-by").value;
    const searchQuery = document.querySelector("#search-bar input").value;

    loadRestaurants(sortBy, searchQuery);  // Load filtered restaurants based on current filters
}
