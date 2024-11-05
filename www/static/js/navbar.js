/**
 * This code sets active and inactive tabs of the nav bar.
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
