// Custom Cursor Logic
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

// Mouse Movement with "Lag"
let mouseX = 0;
let mouseY = 0;
let outlineX = 0;
let outlineY = 0;

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Dot is instant
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
});

function animateCursor() {
    // Smooth follow for outline
    let distX = mouseX - outlineX;
    let distY = mouseY - outlineY;

    outlineX += distX * 0.15; // Speed factor
    outlineY += distY * 0.15;

    cursorOutline.style.left = `${outlineX}px`;
    cursorOutline.style.top = `${outlineY}px`;

    requestAnimationFrame(animateCursor);
}
animateCursor();

// Magnetic & Hover Effects
document.querySelectorAll('a, button, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorOutline.style.width = '80px';
        cursorOutline.style.height = '80px';
        cursorOutline.style.borderColor = 'var(--accent-purple)';
        cursorOutline.style.backgroundColor = 'rgba(189, 0, 255, 0.1)';
        cursorDot.style.backgroundColor = 'var(--accent-purple)';
    });

    el.addEventListener('mouseleave', () => {
        cursorOutline.style.width = '50px';
        cursorOutline.style.height = '50px';
        cursorOutline.style.borderColor = 'var(--accent-cyan)';
        cursorOutline.style.backgroundColor = 'transparent';
        cursorDot.style.backgroundColor = 'var(--accent-cyan)';
        cursorOutline.style.transform = `translate(-50%, -50%)`; // Reset magnetic
    });
});

// Advanced Scroll Reveal
const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // Text scramble effect for headers (simple version)
            if (entry.target.tagName === 'H2' || entry.target.querySelector('h2')) {
                // Future: Add letter scrambler here
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal-text, .reveal-fracture, .section-header, .project-card, .skill-category').forEach(el => {
    observer.observe(el);
});

console.log("SYSTEM: ONLINE | INITIALIZED");
