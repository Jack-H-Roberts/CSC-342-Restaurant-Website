        // Function to toggle filter sections
        function toggleFilter(sectionHeader) {
            const content = sectionHeader.nextElementSibling;
            content.style.display = content.style.display === 'block' ? 'none' : 'block';
        }

            // Get selected sizes
            document.querySelectorAll('input[name="size"]:checked').forEach((checkbox) => {
                selectedFilters.size.push(checkbox.value);
            });

            // Get selected colors
            document.querySelectorAll('input[name="color"]:checked').forEach((checkbox) => {
                selectedFilters.color.push(checkbox.value);
            });

            // Get selected price
            const selectedPrice = document.querySelector('input[name="price"]:checked');
            if (selectedPrice) {
                selectedFilters.price = selectedPrice.value;
            }

            // Display selected filters in console (you can replace this with logic to filter products)
            console.log("Selected Filters:", selectedFilters);

            // Update the UI (filteredResults) with the applied filters (replace with actual product filtering logic)
            const filteredResults = document.getElementById('filteredResults');
            filteredResults.innerHTML = `<strong>Applied Filters:</strong><br>Size: ${selectedFilters.size.join(', ')}<br>Color: ${selectedFilters.color.join(', ')}<br>Price Range: ${selectedFilters.price}`;