/**
 * This handles the scroll-to-top button logic
 * 
 * -Jack 11/20/24
 */

const scrollToTop = document.getElementById('scroll-to-top');

// scroll to top when button is clicked (🤯)
scrollToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});