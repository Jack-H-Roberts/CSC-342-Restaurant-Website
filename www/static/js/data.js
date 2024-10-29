async function search() {
    // Clear search div
    document.getElementById("feed").innerHTML = "";
    document.getElementById("feed-container").innerHTML = "";

    //need to implement
    //let keyValue = document.getElementById("search-value").value.toLowerCase();

    let sortBy = document.getElementById("sort-by").value; 

    // AJAX request
    const file = "/static/json/sample json.json";

    try {
        const response = await fetch(file);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        let places = await response.json();
        console.log(places);
        // Sort the songs based on the `sortBy` criteria
        places = places.sort((a, b) => {
            if (sortBy === "highestRated") {
                return b.rating - a.rating; 
            } else if (sortBy === "lowestRated") {
                return a.rating - b.rating; 
            } else if (sortBy === "mostReviews") {
                return b.review_count - a.review_count; 
            } else if (sortBy === "fewestReviews") {
                return a.review_count - b.review_count; 
            } else if (sortBy === "highestPrice") {
                return b.price[1] - a.price[1]; 
            } else if (sortBy === "lowestPrice") {
                return a.price[1] - b.price[1]; 
            } else if (sortBy === "alphabeticalAZ") {
                return a.name[0] - b.name[0];
            } else if (sortBy === "alphabeticalZA") {
                return b.name[1] - a.name[1]; 
            }           
            return 0;
        });

        // Handle empty search result
        if (places.length === 0) {
            document.getElementById("feed").innerHTML = "No Results";
        } else {
            // create each item
            for (const currPlace of places) {
                newItem = createRestaurantInfo(currPlace);
                document.getElementById("feed-container").appendChild(newItem);
            }
        }
    } catch (error) {
        console.error(error.message);
    }
}

async function loadAll(){
// AJAX request
    document.getElementById("feed").innerHTML = "";

    const file = "/static/json/sample json.json";

    try {
        const response = await fetch(file);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        let places = await response.json();
        console.log(places);
        
        // Handle empty search result
        // create each item
        for (const currPlace of places) {
            newItem = createRestaurantInfo(currPlace);
            document.getElementById("feed-container").appendChild(newItem);
        }
    } catch (error) {
        console.error(error.message);
    }        
}

function createRestaurantInfo(currPlace){
    const feedItem = document.createElement("div");
    feedItem.setAttribute("class", "feed-item");

    // Title of place
    const paragraph = document.createElement("p");
    paragraph.setAttribute("class", "feed-text")
    paragraph.appendChild(document.createTextNode(`${currPlace.name}`));
    feedItem.appendChild(paragraph);
    feedItem.appendChild(document.createElement("br"));

    // address
    feedItem.appendChild(document.createTextNode(`${currPlace.address}`));
    feedItem.appendChild(document.createElement("br"));

    //Price Range
    feedItem.appendChild(document.createTextNode(`${currPlace.price.join("-")}`));
    feedItem.appendChild(document.createElement("br"));               

    //ratings
    feedItem.appendChild(document.createTextNode(`${currPlace.rating}` + `${currPlace.review_count}`));
    feedItem.appendChild(document.createElement("br"));               

    //image
    const image = document.createElement("img");
    image.src = "/static/img/defaults/DefaultRestaurant.png";
    image.setAttribute("class", "feed-picture");
    feedItem.appendChild(image);

    return feedItem;
}
