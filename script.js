// This ensures the page is ready before showing content, preventing "jumpy" loads
window.addEventListener('load', () => {
    console.log("Website Loaded Smoothly");
});

// Simple Scroll Reveal Logic
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
        }
    });
});

document.querySelectorAll('.card, .edu-item').forEach((el) => observer.observe(el));