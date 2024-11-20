/**
 * This code sets active and inactive tabs of the 
 * hamburger menu, as well as swaps the open and 
 * close svg icons and handles responsive menu visibility.
 * 
 * -Jack 11/20/24
 */

const hamburgerMode = document.getElementById("hamburger-mode");
const hamburgerMenu = document.getElementById("hamburger-menu");
const icons = hamburgerMode.querySelectorAll(".hamburger-mode-icon");
let isMenuOpen = false;

// toggle between icons
hamburgerMode.addEventListener("click", () => {
    isMenuOpen = !isMenuOpen;
    
    icons[0].style.display = isMenuOpen ? "block" : "none";
    icons[1].style.display = isMenuOpen ? "none" : "block";

    hamburgerMenu.style.display = isMenuOpen ? "grid" : "none";
});

// reset the icons if user clicks off of them
document.addEventListener("click", (event) => {
    if (!hamburgerMode.contains(event.target) && !hamburgerMenu.contains(event.target) && isMenuOpen) {
        resetMenu();
    }
});

// resets menu if window is resized to nav-bar size
window.addEventListener('resize', () => {
    if (window.innerWidth > 425) {
        resetMenu();
    }
});

// reset icons and hamburger menu
function resetMenu() {
    isMenuOpen = false;
    icons[0].style.display = "none";
    icons[1].style.display = "block";
    hamburgerMenu.style.display = "none";
    hamburgerMenu.classList.remove("menu-open");
}

// sets active and inactive tabs
const path = window.location.pathname;

const tabs = document.querySelectorAll('#hamburger-menu a');

console.log(tabs.length)

tabs.forEach(tab => {
    tab.classList.remove('active-tab');
    tab.classList.add('inactive-tab');

    const tabText = tab.textContent.trim();

    if (tabText.toLowerCase() === path.substring(1).toLowerCase() || 
        (path === '/' && tabText.toLowerCase() === 'home')) {
        tab.classList.remove('inactive-tab');
        tab.classList.add('active-tab');
    }
});