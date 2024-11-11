/**
 * This code sets active and inactive tabs of the nav bar.
 * 
 * - Few methods added and selector of elements changed according to current HTML structure.
 * - Collin 11/11/2024
 */


const path = window.location.pathname;

const tabs = document.querySelectorAll('#nav-bar-container ul li'); // Select <li> elements instead of <div>

tabs.forEach(tab => {
    const tabLink = tab.querySelector('a div'); // Get the <div> inside the <a> element

    // Remove active/inactive classes from <li> and <div>
    tab.classList.remove('active-tab');
    tab.classList.add('inactive-tab');
    tabLink.classList.remove('active-tab');
    tabLink.classList.add('inactive-tab');

    const tabIdWithoutPrefix = tabLink.id.replace('nav-', '');

    // Check if the tab corresponds to the current path
    if (tabIdWithoutPrefix === path.substring(1) || 
        (path === '/' && tabIdWithoutPrefix === 'home')) {
        tab.classList.remove('inactive-tab');
        tab.classList.add('active-tab');
        tabLink.classList.remove('inactive-tab');
        tabLink.classList.add('active-tab');
    }
});

const hamburgerIcon = document.getElementById('drop-menu-icon');
const closeIcon = document.getElementById('close-icon');
const desktopNav = document.querySelector('#nav-bar-container ul:not(.side-bar)');

// Function to show the sidebar
function showSidebar() {
    document.querySelector('.side-bar').classList.add('active'); 
    if (desktopNav) {
        desktopNav.classList.add('hidden');
    }
}

// Function to hide the sidebar
function hideSidebar() {
    document.querySelector('.side-bar').classList.remove('active');
    if (desktopNav) {
        desktopNav.classList.remove('hidden'); 
    }
}

// Add event listeners to handle clicks on the icons
hamburgerIcon.addEventListener('click', (e) => {
    e.preventDefault(); // Prevent the link from navigating
    showSidebar();
});

closeIcon.addEventListener('click', (e) => {
    e.preventDefault(); // Same function as above
    hideSidebar();
});


