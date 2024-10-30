async function loadHome(){
    getSortBy();
    const filterTitles = ["Services", "Ambiance", "Cuisine", "Availability", "Special Features"];
    const filterData = [["All", "Dine-in", "Takeout", "Delivery", "Drive Thru"], ["All", "Casual", "Family-Friendly", "Fine-Dining", "Romantic", "Outdoor Seating"], ["All", "American", "Mexican", "Thai"], ["All", "Open", "Opening Soon", "Closed"],
                    ["All", "Wheelchair Accessible", "Pet Friendly", "Kid Friendly", "Free Wi-fi", "Live Music"]];
    createFilters(filterTitles, filterData);
}

function getSortBy(){
    const sortByValues = ["Highest Rated", "Lowest Rated", "Most Reviews", "Highest Price", "Lowest Price", "Alphabetical A-Z", "Alphabetical Z-A"]
    const sort_by = document.getElementById("sort-by");
    for (const value in sortByValues){
        const newOption = document.createElement("option");
        newOption.setAttribute("value", sortByValues[value]);
        newOption.text =  sortByValues[value];
        sort_by.append(newOption);
    }
}

function createFilters(titles, values){
    const mainFilter = document.getElementById("filters");

    for(i in titles){
        let filter = document.createElement("div");
        filter.setAttribute("class", "filter");

        let title = document.createElement("h2");
        let titleText = document.createTextNode(titles[i]);
        //creates span section of h2
        let span = document.createElement("span");
        span.setAttribute("class", "hide-filter");
        span.textContent = "-";
        title.appendChild(titleText);
        title.appendChild(span);
        filter.appendChild(title);

        for(y in values[i]){
            //create label element
            const newLabel = document.createElement("label");
            //create input element
            newInput = document.createElement("input");
            newInput.type = "checkbox";
            newInput.className = "filter-checkbox";
            //get the text then add to label
            text = document.createTextNode(values[i][y]);
            newLabel.appendChild(newInput);
            newLabel.appendChild(text);
            filter.appendChild(newLabel);
        }
        // let completeLabel = createFilterData(values, filter);
        // filter.appendChild(completeLabel);

        mainFilter.appendChild(filter);
    }
}

async function search() {
    // Clear search div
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
            document.getElementById("feed-container").innerHTML = "No Results";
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
