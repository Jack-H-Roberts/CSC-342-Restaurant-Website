/**
 * This code sets active and inactive tabs of the 
 * hamburger menu, as well as swaps the open and 
 * close svg icons.
 * 
 * -Jack 11/20/24
 */

const hamburgerMode = document.getElementById("hamburger-mode");
const hamburgerMenu = document.getElementById("hamburger-menu");
const icons = hamburgerMode.querySelectorAll(".hamburger-mode-icon");
let isMenuOpen = false;

hamburgerMode.addEventListener("click", () => {
    isMenuOpen = !isMenuOpen;
    
    icons[0].style.display = isMenuOpen ? "block" : "none";
    icons[1].style.display = isMenuOpen ? "none" : "block";

    hamburgerMenu.style.display = isMenuOpen ? "grid" : "none";
});