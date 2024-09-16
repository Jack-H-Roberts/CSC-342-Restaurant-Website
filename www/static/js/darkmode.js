/* 
    This code was entirely copied from this video: 
    https://www.youtube.com/watch?v=_gKEUYarehE
    
    The video also assisted on the css side of things, 
    but I made significant changes based on our website's 
    themes and structure.           - Jack 9/15/24
*/

let darkmode = localStorage.getItem('darkmode')
const themeSwitch = document.getElementById('color-mode')

const enableDarkmode = () => {
    document.body.classList.add('darkmode')
    localStorage.setItem('darkmode', 'active')
}

const disableDarkmode = () => {
    document.body.classList.remove('darkmode')
    localStorage.setItem('darkmode', null)
}

if(darkmode === "active") enableDarkmode()

themeSwitch.addEventListener("click", () => {
    darkmode = localStorage.getItem('darkmode')
    darkmode !== "active" ? enableDarkmode() : disableDarkmode()
})