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

function createFilterData(values){

}