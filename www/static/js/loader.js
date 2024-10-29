/*
    For maintainability and organization, each HTML file will load
    this and only this script. From here, all other relavent scripts
    and css files for that page will be loaded. These scripts and 
    files are divided into "common" (i.e. loaded for every page), 
    and "specific" (i.e. loaded for certain pages only). This script
    now also handles the loading of the header, footer, and favicon.
    
    -Jack 10/13/24
*/

// waits for css to be loaded before calling it
function loadCSS(href) {
    return new Promise((resolve, reject) => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        link.onload = () => resolve();
        link.onerror = () => reject(new Error(`CSS load error: ${href}`));
        document.head.appendChild(link);
    });
}

// loads css files that apply to all pages
async function loadCommonCSS() {
    await loadCSS('/static/css/common.css');
}

// loads css files that do not apply to all pages
async function loadSpecificCSS() {
    const path = window.location.pathname;

    if (path === '/' || path === '/home') {
        await loadCSS('/static/css/home.css');
    } else if (path === '/map') {
        await loadCSS('/static/css/map.css');
        await loadCSS('https://unpkg.com/leaflet@1.9.4/dist/leaflet.css');
    } else if (path === '/info') {
        await loadCSS('/static/css/info.css');
    } else if (path === '/restaurant') { // THIS WILL NEED TO BE CHANGED TO HANDLE ALL RESTAURANTS
        await loadCSS('/static/css/restaurant-page.css');
    }
}

// adds the favicon to all pages
function addFavicon() {
    const link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/x-icon';
    link.href = '/static/img/icons/Favicon.png';
    document.head.appendChild(link);
}

// waits for script to be loaded before calling it
function loadScript(src) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.defer = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error(`Script load error: ${src}`));
        document.head.appendChild(script);
    });
}

// loads js scripts that apply to all pages
async function loadCommonScripts() {
    await loadScript('/static/js/darkmode.js');
    await loadScript('/static/js/hamburgerMenu.js');
    darkmode();
    hamburgerMenu();
}

// loads js scripts that do not apply to all pages
async function loadSpecificScripts() {
    const path = window.location.pathname;

    if (path === '/' || path === '/home') {
        await loadScript('/static/js/filters.js');
        await loadScript('/static/js/createHomepage.js')
        await loadScript('/static/js/data.js')
        filters();
        createHomepage();
        data();
    } else if (path === '/map') {
        await loadScript('/static/js/map.js');
        await loadScript('https://unpkg.com/leaflet@1.9.4/dist/leaflet.js');
        map();
    }
}

// load and insert header and footer to all pages
async function loadHeaderFooter() {
    try {
        const headerResponse = await fetch('/static/html/header.html');
        const headerHTML = await headerResponse.text();
        document.getElementById('page').insertAdjacentHTML('afterbegin', headerHTML);

        const footerResponse = await fetch('/static/html/footer.html');
        const footerHTML = await footerResponse.text();
        document.getElementById('page').insertAdjacentHTML('beforeend', footerHTML);

        setActiveTab();
    } catch (error) {
        console.error('Error loading header or footer: ', error);
    }
}

// sets active and inactive tabs of the nav bar
function setActiveTab() {
    const path = window.location.pathname;

    const tabs = document.querySelectorAll('#nav-bar-container a div');

    tabs.forEach(tab => {
        tab.classList.remove('active-tab');
        tab.classList.add('inactive-tab');

        // Adjust comparison to account for "nav-" prefix in the id
        const tabIdWithoutPrefix = tab.id.replace('nav-', '');

        if (tabIdWithoutPrefix === path.substring(1) || 
            (path === '/' && tabIdWithoutPrefix === 'home')) {
            tab.classList.remove('inactive-tab');
            tab.classList.add('active-tab');
        }
    });
}

async function init() {   
    // hide all content until css is loaded to prevent CLS
    document.body.style.display = 'none';
    
    // css
    await loadCommonCSS();
    await loadSpecificCSS();

    // html
    //await loadHeaderFooter();

    // reveal content
    document.body.style.display = 'flex';

    // js + favicon
    addFavicon();
    await loadCommonScripts();
    await loadSpecificScripts();

    // move to ID if applicable
    const hash = window.location.hash;
    if (hash) {
        const targetElement = document.querySelector(hash);
        if (targetElement) {
            targetElement.scrollIntoView({behavior: 'smooth'});
        }
    }
}

//init();

document.addEventListener('DOMContentLoaded', async () => {
    // hide all content until css is loaded to prevent CLS
    document.body.style.display = 'none';
    
    // css
    await loadCommonCSS();
    await loadSpecificCSS();

    // reveal content
    document.body.style.display = 'flex';

    // js + favicon
    addFavicon();
    await loadCommonScripts();
    await loadSpecificScripts();

    // move to ID if applicable
    const hash = window.location.hash;
    if (hash) {
        const targetElement = document.querySelector(hash);
        if (targetElement) {
            targetElement.scrollIntoView({behavior: 'smooth'});
        }
    }
});
