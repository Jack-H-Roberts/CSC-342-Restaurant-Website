/**
 * This handles the nav-bar and hamburger menu
 * display logic.
 * 
 * -Jack 11/20/24
 */

const hamburgerMode = document.getElementById("hamburger-mode");
const navBar = document.getElementById("nav-bar");
const icons = hamburgerMode.querySelectorAll(".hamburger-mode-icon");
let isMenuOpen = false;

// icons[0] is CloseNav.svg
// icons[1] is OpenNav.svg

// toggle between icons
hamburgerMode.addEventListener("click", () => {
    if (isMenuOpen) {
        resetNav();
    } else {
        isMenuOpen = true;
        icons[0].style.display = "block";
        icons[1].style.display = "none"; 
        navBar.style.display = "grid";
    }
});

// reset the nav if it is open and the user clicks off
document.addEventListener("click", (event) => {
    if (!hamburgerMode.contains(event.target) && !navBar.contains(event.target) && isMenuOpen) {
        resetNav();
    }
});

// reset the nav if a link is clicked
navBar.addEventListener("click", () => {
    if (window.innerWidth <= 425) {
        resetNav();
    }
});

// reset the nav if the window is resized to desktop size
window.addEventListener('resize', () => {
    if (window.innerWidth > 425) {
        resetNav("grid");
    } else {
        navBar.style.display = "none";
    }
});

// resets the nav bar to the desktop state
function resetNav(navDisplay="none") {
    isMenuOpen = false;
    icons[0].style.display = "none";
    icons[1].style.display = "block";
    navBar.style.display = navDisplay;
}
