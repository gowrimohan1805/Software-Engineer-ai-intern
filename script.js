// Intersection Observer for scroll animations
document.addEventListener("DOMContentLoaded", () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    const hiddenElements = document.querySelectorAll('.fade-in');
    
    // Add staggered delay to child cards if they appear at once
    let delay = 0;
    hiddenElements.forEach((el, index) => {
        // Add minimal transition delay to make them cascade nicely
        if (el.classList.contains('qa-card')) {
            el.style.transitionDelay = `${delay}s`;
            delay += 0.1;
        }
        observer.observe(el);
    });
});

// Subtle parallax effect on mouse move
document.addEventListener("mousemove", (e) => {
    const glow1 = document.querySelector('.ambient-glow:not(.glow-2)');
    const glow2 = document.querySelector('.glow-2');
    
    if(!glow1 || !glow2) return;

    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    glow1.style.transform = `translate(${x * -30}px, ${y * -30}px)`;
    glow2.style.transform = `translate(${x * 30}px, ${y * 30}px)`;
});
