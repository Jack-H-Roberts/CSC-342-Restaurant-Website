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