/* 
    This code was mostly copied from this video: 
    https://www.youtube.com/watch?v=_gKEUYarehE.
    Edits were made to have the theme also apply
    to the scrollbar.
    
    The video also assisted on the css side of things, 
    but I made significant changes based on our website's 
    themes and structure.           - Jack 9/15/24
*/

let darkmode = localStorage.getItem('darkmode')
const themeSwitch = document.getElementById('color-mode')

const setCSSVariables = (theme) => {
    if (theme === 'dark') {
        document.documentElement.style.setProperty('--background', '#282a36');
        document.documentElement.style.setProperty('--alt-background', '#191a21');
        document.documentElement.style.setProperty('--border', '#3a3c4e');
        document.documentElement.style.setProperty('--foreground-transparent', 'rgba(58, 60, 78, 0.8)');
        document.documentElement.style.setProperty('--text', '#f8f8f2');
        document.documentElement.style.setProperty('--accent', '#bd93f9');
        document.documentElement.style.setProperty('--shadow', 'rgba(18, 0, 44, 0.4)');
    } else {
        document.documentElement.style.setProperty('--background', '#bad8b6');
        document.documentElement.style.setProperty('--alt-background', '#e1eacd');
        document.documentElement.style.setProperty('--border', '#01352c');
        document.documentElement.style.setProperty('--foreground-transparent', 'rgba(225, 234, 205, 0.8)');
        document.documentElement.style.setProperty('--text', '#01352c');
        document.documentElement.style.setProperty('--accent', '#ff6f61');
        document.documentElement.style.setProperty('--shadow', 'rgba(1, 19, 16, 0.4)');
    }
};

const enableDarkmode = () => {
    document.body.classList.add('darkmode')
    localStorage.setItem('darkmode', 'active');
    setCSSVariables('dark');
}

const disableDarkmode = () => {
    document.body.classList.remove('darkmode')
    localStorage.setItem('darkmode', null);
    setCSSVariables('light');
}

if (darkmode === "active") {
    enableDarkmode();
}

themeSwitch.addEventListener("click", () => {
    darkmode = localStorage.getItem('darkmode');
    darkmode !== "active" ? enableDarkmode() : disableDarkmode();
});