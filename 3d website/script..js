// ============ PARTICLES BACKGROUND ============
function createParticles() {
    const particlesContainer = document.querySelector('.particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 5 + 10;
        const delay = Math.random() * 5;
        
        particle.style.left = x + '%';
        particle.style.bottom = '-10px';
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = delay + 's';
        
        particlesContainer.appendChild(particle);
        
        // Recreate particle when animation ends
        setTimeout(() => {
            particle.remove();
            createParticles();
        }, (duration + delay) * 1000);
    }
}

// Start particles on page load
window.addEventListener('load', createParticles);

// ============ SMOOTH SCROLL ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ============ MOUSE TRACKING EFFECT ============
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    // Affect floating objects
    const cube = document.querySelector('.floating-cube');
    const sphere = document.querySelector('.floating-sphere');
    
    if (cube) {
        cube.style.transform = `
            translateX(${mouseX * 50}px) 
            translateY(${mouseY * 50}px)
            rotateX(${mouseY * 10}deg)
            rotateY(${mouseX * 10}deg)
        `;
    }
    
    if (sphere) {
        sphere.style.transform = `
            translateX(${-mouseX * 50}px) 
            translateY(${-mouseY * 50}px)
            rotateX(${-mouseY * 10}deg)
            rotateY(${-mouseX * 10}deg)
        `;
    }
});

// ============ INTERSECTION OBSERVER FOR ANIMATIONS ============
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0) rotateX(0)';
        }
    });
}, observerOptions);

// Observe all cards and gallery items
document.querySelectorAll('.card, .gallery-item').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(50px) rotateX(20deg)';
    element.style.transition = 'all 0.8s ease';
    observer.observe(element);
});

// ============ CTA BUTTON ============
const ctaButton = document.querySelector('.cta-button');
ctaButton.addEventListener('click', () => {
    const featuresSection = document.querySelector('#features');
    featuresSection.scrollIntoView({ behavior: 'smooth' });
    
    // Add ripple effect
    const ripple = document.createElement('div');
    ripple.style.position = 'absolute';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    ripple.style.background = 'rgba(0, 247, 255, 0.6)';
    ripple.style.borderRadius = '50%';
    ripple.style.animation = 'rippleEffect 0.6s ease-out';
    
    ctaButton.style.position = 'relative';
    ctaButton.style.overflow = 'visible';
    ctaButton.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes rippleEffect {
        from {
            transform: scale(1);
            opacity: 0.8;
        }
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============ CONTACT FORM SUBMISSION ============
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Simple validation
        if (name && email && message) {
            // Show success message
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = '✓ Message Sent!';
            submitBtn.style.background = 'linear-gradient(135deg, #00ff00, #00cc00)';
            
            // Reset form
            contactForm.reset();
            
            // Restore button after 3 seconds
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = 'linear-gradient(135deg, var(--primary), var(--secondary))';
            }, 3000);
        }
    });
}

// ============ SCROLL PARALLAX EFFECT ============
window.addEventListener('scroll', () => {
    const scrollAmount = window.scrollY;
    
    // Affect hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.transform = `translateY(${scrollAmount * 0.5}px)`;
        heroContent.style.opacity = Math.max(0, 1 - scrollAmount / 800);
    }
    
    // Affect navbar
    const navbar = document.querySelector('.navbar');
    if (scrollAmount > 100) {
        navbar.style.boxShadow = `0 0 30px rgba(0, 247, 255, ${Math.min(0.8, scrollAmount / 500)})`;
    }
});

// ============ 3D TEXT EFFECT ============
const words = document.querySelectorAll('.word');
words.forEach((word, index) => {
    word.addEventListener('mouseenter', () => {
        word.style.transform = 'perspective(1000px) rotateX(20deg) rotateY(20deg) scale(1.1)';
        word.style.textShadow = '0 10px 30px rgba(0, 247, 255, 0.8)';
    });
    
    word.addEventListener('mouseleave', () => {
        word.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        word.style.textShadow = 'none';
    });
});

// ============ DYNAMIC BACKGROUND ============
const bgCanvas = document.createElement('canvas');
bgCanvas.style.position = 'fixed';
bgCanvas.style.top = '0';
bgCanvas.style.left = '0';
bgCanvas.style.zIndex = '0';
bgCanvas.style.pointerEvents = 'none';

// Make HTML content appear above canvas
document.body.insertBefore(bgCanvas, document.body.firstChild);
document.body.style.position = 'relative';

const ctx = bgCanvas.getContext('2d');
let animationFrameId;

function resizeCanvas() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// ============ GLOW EFFECT ON HOVER ============
const glowElements = document.querySelectorAll('.card, .gallery-item, .rotating-box, .rotating-pyramid, .rotating-sphere');

glowElements.forEach(element => {
    element.addEventListener('mouseenter', function() {
        this.style.filter = 'drop-shadow(0 0 30px rgba(0, 247, 255, 0.8))';
    });
    
    element.addEventListener('mouseleave', function() {
        this.style.filter = 'drop-shadow(0 0 0px transparent)';
    });
});

// ============ ACTIVE NAV LINK ============
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.borderBottomColor = 'var(--primary)';
        } else {
            link.style.borderBottomColor = 'transparent';
        }
    });
});

// ============ RANDOM COLOR SHIFT ============
function getRandomColor() {
    const colors = [
        'var(--primary)',
        'var(--secondary)',
        'var(--tertiary)'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Subtle color animations for certain elements
setInterval(() => {
    const title = document.querySelector('.hero-title');
    if (title) {
        title.style.textShadow = `0 0 30px rgba(0, 247, 255, ${Math.random() * 0.5 + 0.3})`;
    }
}, 2000);

// ============ PAGE LOAD ANIMATION ============
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    
    // Trigger initial animations
    setTimeout(() => {
        const subtitle = document.querySelector('.hero-subtitle');
        const button = document.querySelector('.cta-button');
        
        if (subtitle) {
            subtitle.style.animation = 'fadeIn 1s ease-out forwards';
        }
        if (button) {
            button.style.animation = 'fadeIn 1s ease-out 0.7s forwards';
            button.style.opacity = '0';
        }
    }, 100);
});

// ============ CONSOLE EASTER EGG ============
console.log('%c🎉 Welcome to 3D Verse!', 'font-size: 20px; color: #00f7ff; font-weight: bold;');
console.log('%cExplore the amazing 3D effects and animations!', 'font-size: 14px; color: #ff006e;');
console.log('%cTip: Hover over elements for interactive effects!', 'font-size: 12px; color: #8338ec;');
