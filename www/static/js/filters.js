/*
    This code was entirely created by ChatGPT. The
    functionality was inspired by the filters on
    pcpartpicker.com. Functionality:

    1. The "All" filter is selected by default.
    2. The "All" filter cannot be unchecked.
    3. If some other filter is checked, the "All" filter is unchecked.
    4. If some other filter is unchecked, and no other filter is checked, 
        the "All" filter is checked.
    5. If the "All" filter is checked, all other filters are unchecked.

    -Jack 9/18/24
*/

function handleAllCheckboxChange(allCheckbox, filterCheckboxes) {
    if (allCheckbox.checked) {
        filterCheckboxes.forEach(cb => cb.checked = false);
    }
}

function updateAllCheckboxState(allCheckbox, filterCheckboxes) {
    const anyChecked = Array.from(filterCheckboxes).some(cb => cb.checked);
    allCheckbox.checked = !anyChecked;
}

const filterGroups = document.querySelectorAll('.filter');

filterGroups.forEach(group => {
    const allCheckbox = group.querySelector('.all-checkbox');
    const filterCheckboxes = group.querySelectorAll('.filter-checkbox');

    if (allCheckbox && filterCheckboxes.length > 0) {
        allCheckbox.addEventListener('change', function () {
            if (!this.checked) {
                this.checked = true;
            } else {
                handleAllCheckboxChange(allCheckbox, filterCheckboxes);
            }
        });

        filterCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function () {
                updateAllCheckboxState(allCheckbox, filterCheckboxes);
            });
        });

        updateAllCheckboxState(allCheckbox, filterCheckboxes);
    }
});