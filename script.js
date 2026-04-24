const textToType = "Frontend Developer specializing in clean, digital experiences.";
const typingElement = document.querySelector('.typewriter-text');
let charIndex = 0;

// 1. Typing Effect
function type() {
    if (typingElement && charIndex < textToType.length) {
        typingElement.textContent += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(type, 60);
    }
}

// 2. Navbar Scroll Effect (Optimized)
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    // Using classList is cleaner than changing inline styles
    if (window.scrollY > 50) {
        navbar.style.borderBottomColor = 'var(--accent)';
        navbar.style.boxShadow = '0 5px 15px rgba(0, 255, 65, 0.1)';
    } else {
        navbar.style.borderBottomColor = '#333';
        navbar.style.boxShadow = 'none';
    }
});

// 3. Logo Interaction
const logo = document.querySelector('.logo');
if (logo) {
    logo.addEventListener('click', () => {
        logo.style.filter = "hue-rotate(90deg)"; // A simpler way to shift the gradient colors
        
        setTimeout(() => {
            logo.style.filter = "none";
        }, 200);
        
        console.log("CORE_SYSTEM_REBOOT...");
    });
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    type();
});

