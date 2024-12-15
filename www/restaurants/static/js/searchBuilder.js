/**
 * This code populates the filters on the home page.
 * 
 * -Ellie and Jack 10/29/24
 */

createFiltersAndSort();

// defines the categories and options in each category for checkbox filters
function createFiltersAndSort(){
    createSortBy();

    const filterTitles = ["Cuisine", "Style", "Food", "Bars and Alcohol", "Dietary Restrictions"];
    const filterData = [
                ["All", "Italian", "French", "Mexican", "American", "Cajun/Creole", "Japanese", "Barbeque", "Chinese", "Afghan", "Mediterranean"],
                ["All", "Venues & Event Spaces", "Cafes", "Fast Food", "Diners", "Music Venues", "Dinner Theater", "Food Delivery Services", "Food Trucks", "Caterers", "Pop-Up Restaurants"], 
                ["All", "Pizza", "Sandwiches", "Burgers", "Seafood", "Delis", "Steakhouses", "Breakfast & Brunch", "Salad", "Coffee & Tea", "Tacos"], 
                ["All", "Wine Bars", "Whiskey Bars", "Beer, Wine & Spirits", "Pubs", "Bars", "Cocktail Bars", "Tapas Bars", "Irish Pub", "Sports Bars", "Beverage Store"], 
                ["All", "Gluten-Free", "Vegan", "Vegetarian"]
            ]

    createFilters(filterTitles, filterData);
}

// creates the #sort-by dropdown div for search
function createSortBy(){
    const sortByValues = ["Most Reviews", "Fewest Reviews", "Highest Rated", "Lowest Rated", "Highest Price", "Lowest Price", "Alphabetical A-Z", "Alphabetical Z-A"];
    const sortBy = document.getElementById("sort-by");

    // for each way to sort, create it as an option in #sort-by dropdown
    sortByValues.forEach(value => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        sortBy.appendChild(option);
    });

    // call updateFilters() from search.js every time the dropdown is changed
    sortBy.onchange = function() {
        updateFilters();
    }
}

// creates each filter and filter options for search
function createFilters(titles, values){
    const filtersContainer = document.getElementById("filters");

    titles.forEach((title, i) => {
        const filter = document.createElement("div");
        filter.className = "filter";
        
        // adds top and bottom filter classes for css styling
        // a filter can be BOTH the top and the bottom filter, so no "else if"
        if (i === 0) filter.classList.add("top-filter");
        if (i === titles.length - 1) filter.classList.add("bottom-filter");

        // title
        const filterTitle = document.createElement("h2");
        filterTitle.textContent = title;
        
        // hide/show button
        const hideButton = document.createElement("span");
        hideButton.className = "hide-filter";
        hideButton.textContent = "-";
        filterTitle.appendChild(hideButton);

        filter.appendChild(filterTitle);

        // Create filter content div
        const filterContent = document.createElement("div");
        filterContent.className = "filter-content";

        // populate filter options
        values[i].forEach((value, index) => {
            const label = document.createElement("label");
            const input = document.createElement("input");
            input.type = "checkbox";
            
            if (index === 0) {
                input.className = "all-checkbox";
                input.checked = true;
            } else {
                input.className = "filter-checkbox";
            }
            
            //input.addEventListener('change', updateFilters());

            label.appendChild(input);
            label.appendChild(document.createTextNode(value));

            // hide options past the 3rd (not including the "All" option)
            if (index >= 4) label.classList.add("hidden");

            filterContent.appendChild(label);
        });

        // add a "Show more" button if the filter has more than 4 options ("All" + 3 defaults)
        if (values[i].length >= 5) {
            const showMore = document.createElement("div");
            showMore.className = "show-more";
            showMore.innerHTML = `Show more <span class="dropdown-arrow">▼</span>`;
            filterContent.appendChild(showMore);
        }

        filter.appendChild(filterContent);
        filtersContainer.appendChild(filter);
    });
}