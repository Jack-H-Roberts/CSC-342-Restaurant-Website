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
    // Clear the existing feed content
    document.getElementById("feed-container").innerHTML = "";

    // Capture search query
    let keyValue = document.querySelector("#search-bar input[type='text']").value.toLowerCase();
    let sortBy = document.getElementById("sort-by").value;

    const file = "/static/json/sample json.json";

    try {
        const response = await fetch(file);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        let places = await response.json();
        
        // Filter based on search query
        places = places.filter(place => 
            place.name.toLowerCase().includes(keyValue) ||
            place.address.toLowerCase().includes(keyValue) ||
            place.cuisine.some(cuisine => cuisine.toLowerCase().includes(keyValue))
        );

        // Sorting logic based on selected criteria
        places.sort((a, b) => {
            if (sortBy === "Highest Rated") {
                return b.rating - a.rating;
            } else if (sortBy === "Lowest Rated") {
                return a.rating - b.rating;
            } else if (sortBy === "Most Reviews") {
                return parseInt(b.review_count.replace(/\D/g, '')) - parseInt(a.review_count.replace(/\D/g, ''));
            } else if (sortBy === "Highest Price") {
                return b.price[1] - a.price[1];
            } else if (sortBy === "Lowest Price") {
                return a.price[1] - b.price[1];
            } else if (sortBy === "Alphabetical A-Z") {
                return a.name.localeCompare(b.name);
            } else if (sortBy === "Alphabetical Z-A") {
                return b.name.localeCompare(a.name);
            } else {
                return 0; // default case if no sort option matches
            }
        });

        // Display results or 'No Results' if empty
        if (places.length === 0) {
            document.getElementById("feed-container").innerHTML = "No Results";
        } else {
            for (const currPlace of places) {
                let newItem = createRestaurantInfo(currPlace);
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
