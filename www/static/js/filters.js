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
    6. If the "All" filter is checked, checked hidden filters are reset to hidden.

    7. Clicking the "-" hides the filters. "+" reveals them again.

    8. Clicking the "show more" hides or reveals other options.
    9. Checked filters remain displayed after "show less" is clicked.

    -Jack 10/31/24
*/

function filters() {
    /* 1-6 */
    function handleAllCheckboxChange(allCheckbox, filterCheckboxes) {
        if (allCheckbox.checked) {
            filterCheckboxes.forEach(cb => cb.checked = false);
        }
    }

    function updateAllCheckboxState(allCheckbox, filterCheckboxes) {
        const anyChecked = Array.from(filterCheckboxes).some(cb => cb.checked);
        allCheckbox.checked = !anyChecked;
    }

    function resetHiddenItems(filterGroup) {
        const hiddenItems = filterGroup.querySelectorAll('.hidden');
        hiddenItems.forEach(item => {
            item.style.display = 'none';
        });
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
                    resetHiddenItems(group);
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
    /* 1-6 */

    /* 7 */
    document.querySelectorAll('.hide-filter').forEach(toggle => {
        toggle.addEventListener('click', function() {
            const filterContent = this.closest('.filter').querySelector('.filter-content');     
            filterContent.classList.toggle('collapsed');
            
            if (filterContent.classList.contains('collapsed')) {
                this.textContent = '+';
            } else {
                this.textContent = '-';
            }
        });
    });
    /* 7 */

    /* 8-9 */
    document.querySelectorAll('.show-more').forEach(showMore => {
        showMore.addEventListener('click', function() {
            const hiddenItems = this.closest('.filter-content').querySelectorAll('.hidden');
            
            hiddenItems.forEach(item => {
                const checkbox = item.querySelector('input[type="checkbox"]');
                
                if (!checkbox.checked) {
                    item.style.display = item.style.display === 'none' || item.style.display === '' ? 'flex' : 'none';
                } else {
                    item.style.display = 'flex'; // keep checked items visible
                }
            });
    
            const dropdownArrow = this.querySelector('.dropdown-arrow');
            dropdownArrow.classList.toggle('rotate');
            
            if (this.textContent.includes('Show more')) {
                this.innerHTML = 'Show less <span class="dropdown-arrow">▲</span>';
            } else {
                this.innerHTML = 'Show more <span class="dropdown-arrow">▼</span>';
            }
        });
    });    
    /* 8-9 */
}