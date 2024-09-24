// This is code inspired from both this YouTube video https://www.youtube.com/watch?v=At4B7A4GOPg
// and Anthropic's Claude-3.5-Sonnet.

const toggleButton = document.getElementsByClassName("toggle-button")[0];
const navBarLinks = document.querySelectorAll("#nav-bar-container a");

toggleButton.addEventListener('click', () => {
    navBarLinks.forEach(link => {
        navBarLinks.classList.toggle('active')
    });
});
