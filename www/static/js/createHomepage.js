async function loadHome(){
    sortByValues = ["Highest Rated", "Lowest Rated", "Most Reviews", "Highest Price", "Lowest Price", "Alphabetical A-Z", "Alphabetical Z-A"]
    sort_by = document.getElementById("sort-by");
    for (const value in sortByValues){
        const newOption = document.createElement("option");
        newOption.setAttribute("value", sortByValues[value]);
        newOption.text =  sortByValues[value];
        sort_by.append(newOption);
    }
}