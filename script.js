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