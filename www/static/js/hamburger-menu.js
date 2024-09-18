// This is code inspired from both this YouTube video https://www.youtube.com/watch?v=At4B7A4GOPg
// and Anthropic's Claude-3.5-Sonnet.

document.addEventListener('DOMContentLoaded', (event) => {
    const hamburger = document.querySelector('.toggle-button');
    const navBarContainer = document.querySelector('#nav-bar-container');

    hamburger.addEventListener('click', () => {
        navBarContainer.classList.toggle('active');
    });
});

// Non Functional**