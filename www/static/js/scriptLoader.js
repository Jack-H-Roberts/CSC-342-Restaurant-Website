/*
    For maintainability and performance, each HTML file will load
    this and only this script. From here, all other relavent scripts
    for that page will be loaded. These scripts are divided into
    "common" scripts (i.e. scripts loaded for every page), and
    "specific" scripts (i.e. scripts loaded for certain pages only).
    
    -Jack 10/10/24
*/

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

async function loadCommonScripts() {
    await loadScript('static/js/darkmode.js');
    await loadScript('static/js/hamburgerMenu.js');
    darkmode();
    hamburgerMenu();
}

async function loadSpecificScripts() {
    const path = window.location.pathname;

    if (path.endsWith('/home.html')) {
        await loadScript('static/js/filters.js');
        filters();
    } else if (path.endsWith('/map.html')) {
        await loadScript('static/js/map.js');
        map();
    }
}

async function init() {
    await loadCommonScripts();
    await loadSpecificScripts();
}

init();
