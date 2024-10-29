/**
 * This code populates the feed on the home page.
 * 
 * -Ellie and Jack 10/29/24
 */

// load all restaurants without sorting by default
async function data() {
    await loadRestaurants();
}

// load all restaurants with sorting
async function search() {
    const sortBy = document.getElementById("sort-by").value;
    await loadRestaurants(sortBy);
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
async function loadRestaurants(sortBy = null) {
    const file = "/static/json/sample json.json";
    document.getElementById("feed-container").innerHTML = "";

    const places = await fetchData(file);

    if (!places.length) {
        document.getElementById("feed-container").innerHTML = "No Results";
        return;
    }

    // determines sorting method
    if (sortBy) {
        places.sort((a, b) => {
            switch (sortBy) {
                case "Highest Rated":       return b.rating - a.rating;
                case "Lowest Rated":        return a.rating - b.rating;
                case "Most Reviews":        return parseInt(b.review_count) - parseInt(a.review_count);
                case "Fewest Reviews":      return parseInt(a.review_count) - parseInt(b.review_count);
                case "Highest Price":       return b.price[1] - a.price[1];
                case "Lowest Price":        return a.price[1] - b.price[1];
                case "Alphabetical A-Z":    return a.name.localeCompare(b.name);
                case "Alphabetical Z-A":    return b.name.localeCompare(a.name);
                default: return 0;
            }
        });
    }

    displayRestaurants(places);
}

// displays the restuarants in the feed
function displayRestaurants(places) {
    const feedContainer = document.getElementById("feed-container");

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

    // Create a URL-safe restaurant name
    const urlSafeName = currPlace.name.toLowerCase().replace(/ /g, '-');

    // Create an anchor element
    const link = document.createElement("a");
    link.href = `/restaurant/${urlSafeName}`;  // Use the URL-safe name in the link
    link.style.textDecoration = 'none'; // Optional: Remove underline from the link

    const paragraph = document.createElement("p");
    paragraph.className = "feed-text";
    paragraph.innerHTML = `
        ${currPlace.name}<br>
        ${currPlace.address}<br>
        ${"$".repeat(currPlace.price.length)}<br>
        ${"⭐".repeat(Math.round(currPlace.rating))} ${currPlace.rating} ${currPlace.review_count}
    `;

    // Append paragraph to the link
    link.appendChild(paragraph);

    const image = document.createElement("img");
    image.src = "/static/img/defaults/DefaultRestaurant.png";
    image.className = "feed-picture";
    
    // Append the image to the link
    link.appendChild(image);
    
    // Append the link to the feed item
    feedItem.appendChild(link);

    return feedItem;
}


