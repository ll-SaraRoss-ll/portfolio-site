const header = document.querySelector('.site-header');
const toggleBtn = document.querySelector('.nav-toggle');
const navLinks = document.querySelectorAll('.nav-list a');

// Toggle the navigation menu when the toggle button is clicked
toggleBtn.addEventListener('click', ()=> {
    header.classList.toggle('active');

    //Optional: animate bars into an "X"
    toggleBtn.classList.toggle('open');
});

// Close the navigation menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        header.classList.remove('active');
        toggleBtn.classList.remove('open');
    });
});

// Restaurant slideshow pause/play

const slideshow = document.querySelector('.restaurant-slideshow');
const slideshowToggle = document.querySelector('.slideshow-toggle');

if (slideshow && slideshowToggle) {

    slideshowToggle.addEventListener('click', () => {

        const paused = slideshow.classList.toggle('is-paused');

        slideshowToggle.setAttribute(
            'aria-pressed',
            String(paused)
        );

        slideshowToggle.setAttribute(
            'aria-label',
            paused ? 'Play restaurant slideshow' : 'Pause restaurant slideshow'
        );

        slideshowToggle.innerHTML = paused
            ? '<i class="fas fa-play" aria-hidden="true"></i>'
            : '<i class="fas fa-pause" aria-hidden="true"></i>';

    });

}