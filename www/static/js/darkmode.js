/* 
    This code was mostly copied from this video: 
    https://www.youtube.com/watch?v=_gKEUYarehE.
    Edits were made to have the theme also apply
    to the scrollbar.
    
    The video also assisted on the css side of things, 
    but I made significant changes based on our website's 
    themes and structure.           - Jack 9/15/24
*/

function darkmode() {
    let darkmode = localStorage.getItem('darkmode')
    const themeSwitch = document.getElementById('color-mode')

    /* Only need to update alt-background and border for the scrollbar. */
    const setCSSVariables = (theme) => {
        if (theme === 'dark') {
            document.documentElement.style.setProperty('--alt-background', '#191a21');
            document.documentElement.style.setProperty('--border', '#3a3c4e');
        } else {
            document.documentElement.style.setProperty('--alt-background', '#e1eacd');
            document.documentElement.style.setProperty('--border', '#01352c');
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
}