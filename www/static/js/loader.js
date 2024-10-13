/*
    For maintainability and organization, each HTML file will load
    this and only this script. From here, all other relavent scripts
    and css files for that page will be loaded. These scripts and 
    files are divided into "common" (i.e. loaded for every page), 
    and "specific" (i.e. loaded for certain pages only).
    
    -Jack 10/12/24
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
    await loadCSS('static/css/common.css');
}

// loads css files that do not apply to all pages
async function loadSpecificCSS() {
    const path = window.location.pathname;

    if (path.endsWith('/home.html')) {
        await loadCSS('static/css/home.css');
    } else if (path.endsWith('/map.html')) {
        await loadCSS('static/css/map.css');
        await loadCSS('https://unpkg.com/leaflet@1.9.4/dist/leaflet.css');
    } else if (path.endsWith('/info.html')) {
        await loadCSS('static/css/info.css');
    }
}

// adds the favicon to all pages
function addFavicon() {
    const link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/x-icon';
    link.href = 'static/img/icons/Favicon.png';
    document.head.appendChild(link);
}

// waits for script to be loaded before calling it
// this function (and only this function) was written by ChatGPT -Jack 10/10/24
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
    await loadScript('static/js/darkmode.js');
    await loadScript('static/js/hamburgerMenu.js');
    darkmode();
    hamburgerMenu();
}

// loads js scripts that do not apply to all pages
async function loadSpecificScripts() {
    const path = window.location.pathname;

    if (path.endsWith('/home.html')) {
        await loadScript('static/js/filters.js');
        filters();
    } else if (path.endsWith('/map.html')) {
        await loadScript('static/js/map.js');
        await loadScript('https://unpkg.com/leaflet@1.9.4/dist/leaflet.js');
        map();
    }
}

async function init() {   
    // hide all content until css is loaded to prevent CLS
    document.body.style.display = 'none';
    
    await loadCommonCSS();
    await loadSpecificCSS();

    // reveal content
    document.body.style.display = 'flex';

    addFavicon();
    await loadCommonScripts();
    await loadSpecificScripts();
}

init();