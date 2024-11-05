/**
 * This code sets active and inactive tabs of the nav bar.
 * Additionally, when the viewport is <450px, this code
 * reveals and provides functionality for the mobile nav
 * bar.
 * 
 * -Jack 11/1/24
 */


const path = window.location.pathname;

const tabs = document.querySelectorAll('#nav-bar-container a div');

tabs.forEach(tab => {
    tab.classList.remove('active-tab');
    tab.classList.add('inactive-tab');

    const tabIdWithoutPrefix = tab.id.replace('nav-', '');

    if (tabIdWithoutPrefix === path.substring(1) || 
        (path === '/' && tabIdWithoutPrefix === 'home')) {
        tab.classList.remove('inactive-tab');
        tab.classList.add('active-tab');
    }
});
/* set (in)active tabs */

/* open/close hamburger menu
let hamburgerMode = 'closed';
const hamburgerSwitch = document.getElementById('hambruger-menu');

const setCSSVariables = (theme) => {
    if (theme === 'dark') {
        document.documentElement.style.setProperty('--alt-background', '#191a21');
        document.documentElement.style.setProperty('--border', '#3a3c4e');
    } else {
        document.documentElement.style.setProperty('--alt-background', '#e1eacd');
        document.documentElement.style.setProperty('--border', '#01352c');
    }
};

const openHamburgerMenu = () => {
    document.body.classList.add('darkmode')
    localStorage.setItem('darkmode', 'active');
    setCSSVariables('dark');
}

const disableDarkmode = () => {
    document.body.classList.remove('darkmode')
    localStorage.setItem('darkmode', null);
    setCSSVariables('light');
}

themeSwitch.addEventListener("click", () => {
    hamburgerMode !== "open" ? openHamburgerMenu() : closeHamburgerMenu();
});

/* open/close hamburger menu */
