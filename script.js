
/* Smooth scrolling for navigation links */

document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener('click', function(event) {

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


/* Reveal sections when scrolling */

const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }

    });

}, {
    threshold: 0.15
});

sections.forEach(function(section) {
    section.classList.add('hidden');
    observer.observe(section);
});
