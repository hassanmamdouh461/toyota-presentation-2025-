let currentSlide = 1;
const totalSlides = 15;

// Update total slides in progress bar
document.getElementById('total-slides-text').textContent = totalSlides;

// ==========================================
// PARTICLES SYSTEM
// ==========================================
class ParticlesSystem {
    constructor() {
        this.canvas = document.getElementById('particles-canvas');
        if (!this.canvas) {
            this.canvas = document.createElement('canvas');
            this.canvas.id = 'particles-canvas';
            document.body.insertBefore(this.canvas, document.body.firstChild);
        }

        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouseX = 0;
        this.mouseY = 0;

        this.resize();
        this.createParticles();
        this.animate();

        window.addEventListener('resize', () => this.resize());
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        const particleCount = 100;
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1,
                color: `rgba(235, 10, 30, ${Math.random() * 0.5 + 0.1})`
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Update and draw particles
        this.particles.forEach((particle, i) => {
            // Move particle
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Mouse interaction
            const dx = this.mouseX - particle.x;
            const dy = this.mouseY - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
                const angle = Math.atan2(dy, dx);
                const force = (150 - distance) / 150;
                particle.x -= Math.cos(angle) * force * 2;
                particle.y -= Math.sin(angle) * force * 2;
            }

            // Boundary check
            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;

            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = particle.color;
            this.ctx.fill();

            // Draw connections
            for (let j = i + 1; j < this.particles.length; j++) {
                const other = this.particles[j];
                const dx = particle.x - other.x;
                const dy = particle.y - other.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(235, 10, 30, ${0.15 * (1 - dist / 120)})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.moveTo(particle.x, particle.y);
                    this.ctx.lineTo(other.x, other.y);
                    this.ctx.stroke();
                }
            }
        });

        requestAnimationFrame(() => this.animate());
    }
}

// ==========================================
// SLIDE TRANSITIONS WITH 3D EFFECTS
// ==========================================
function showSlide(slideNumber) {
    const slides = document.querySelectorAll('.slide');
    const currentActive = document.querySelector('.slide.active');

    // Exit animation for current slide
    if (currentActive) {
        currentActive.classList.add('slide-exit');
        setTimeout(() => {
            currentActive.classList.remove('active', 'slide-exit');
        }, 400);
    }

    // Enter animation for new slide
    setTimeout(() => {
        const targetSlide = document.querySelector(`.slide[data-slide="${slideNumber}"]`);
        if (targetSlide) {
            targetSlide.classList.add('active');
            animateSlideElements(targetSlide);
        }
    }, 400);

    // Update progress bar and counter with animation
    const progressFill = document.getElementById('progress-fill');
    const currentSlideText = document.getElementById('current-slide-text');

    // Calculate progress percentage
    const progress = (slideNumber / totalSlides) * 100;

    // Animate progress bar
    progressFill.style.width = progress + '%';

    // Animate text counter
    currentSlideText.style.transform = 'scale(1.3)';
    currentSlideText.style.opacity = '0';

    setTimeout(() => {
        currentSlideText.textContent = slideNumber;
        currentSlideText.style.transform = 'scale(1)';
        currentSlideText.style.opacity = '1';
    }, 200);

    currentSlide = slideNumber;

    // Animate numbers if present
    animateNumbers(slideNumber);
}

// ==========================================
// ELEMENT ANIMATIONS
// ==========================================
function animateSlideElements(slide) {
    // Animate titles
    const titles = slide.querySelectorAll('.slide-title, .main-title');
    titles.forEach((title, index) => {
        title.style.opacity = '0';
        title.style.transform = 'translateY(30px)';
        setTimeout(() => {
            title.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            title.style.opacity = '1';
            title.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Animate cards with stagger
    const cards = slide.querySelectorAll('.goal-card, .audience-card, .channel-card, .idea-card, .package-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px) scale(0.9)';
        setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
        }, 300 + index * 100);
    });
}

// ==========================================
// NUMBER COUNTER ANIMATION
// ==========================================
function animateNumbers(slideNumber) {
    // Animate agenda numbers
    if (slideNumber === 2) {
        const numbers = document.querySelectorAll('.agenda-number');
        numbers.forEach((num, index) => {
            const target = parseInt(num.textContent);
            let current = 0;
            const increment = target / 30;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    num.textContent = String(target).padStart(2, '0');
                    clearInterval(timer);
                } else {
                    num.textContent = String(Math.floor(current)).padStart(2, '0');
                }
            }, 30);
        });
    }
}

// ==========================================
// MAGNETIC HOVER EFFECT
// ==========================================
function addMagneticEffect() {
    const magneticElements = document.querySelectorAll('.goal-card, .audience-card, .agenda-item');

    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            el.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) scale(1.02)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
        });
    });
}

// ==========================================
// NAVIGATION FUNCTIONS
// ==========================================
function nextSlide() {
    if (currentSlide < totalSlides) {
        showSlide(currentSlide + 1);
    }
}

function previousSlide() {
    if (currentSlide > 1) {
        showSlide(currentSlide - 1);
    }
}

// ==========================================
// KEYBOARD NAVIGATION
// ==========================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        previousSlide();
    } else if (e.key === 'Home') {
        e.preventDefault();
        showSlide(1);
    } else if (e.key === 'End') {
        e.preventDefault();
        showSlide(totalSlides);
    }
});

// ==========================================
// TOUCH NAVIGATION
// ==========================================
let touchStartX = 0;
let touchEndX = 0;
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const diffX = touchStartX - touchEndX;
    const diffY = touchStartY - touchEndY;

    // Horizontal swipe is more significant
    if (Math.abs(diffX) > Math.abs(diffY)) {
        if (diffX > 50) {
            nextSlide();
        } else if (diffX < -50) {
            previousSlide();
        }
    }
}

// ==========================================
// INITIALIZE
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize particles
    new ParticlesSystem();

    // Initialize magnetic effects
    setTimeout(() => {
        addMagneticEffect();
    }, 1000);

    // Show first slide
    showSlide(1);

    // Add pulse animation to Toyota logo
    const logo = document.querySelector('.toyota-logo');
    if (logo) {
        setInterval(() => {
            logo.style.animation = 'none';
            setTimeout(() => {
                logo.style.animation = 'logoGlow 3s ease-in-out infinite, pulse 2s ease-in-out';
            }, 10);
        }, 5000);
    }

    // Add floating animation to icons
    const icons = document.querySelectorAll('.goal-icon, .audience-icon');
    icons.forEach((icon, index) => {
        icon.style.animation = `float 3s ease-in-out ${index * 0.2}s infinite`;
    });
});

// ==========================================
// PERFORMANCE OPTIMIZATION
// ==========================================
// Disable animations on low-end devices
const isLowEndDevice = () => {
    return navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
};

if (isLowEndDevice()) {
    document.body.classList.add('reduce-animations');
}
