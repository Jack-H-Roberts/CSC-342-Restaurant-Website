/**
 * This code sets active and inactive tabs of the nav bar.
 * 
 * -Jack 11/20/24
 */

const path = window.location.pathname;

const tabs = document.querySelectorAll('#nav-bar a');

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
/* set (in)active tabs */
