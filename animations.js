// Advanced Animations Module
class AdvancedAnimations {
    constructor() {
        this.init();
    }

    init() {
        this.createFloatingElements();
        this.createGlowEffects();
        this.createRippleEffects();
        this.setupHoverAnimations();
        this.setupScrollAnimations();
        this.setupCursorEffects();
    }

    createFloatingElements() {
        // Already handled in CSS, but can add more dynamic elements
        this.addDynamicFloatingElements();
    }

    addDynamicFloatingElements() {
        const container = document.querySelector('.floating-elements');
        if (!container) return;

        // Add some random floating particles
        for (let i = 0; i < 10; i++) {
            const particle = document.createElement('div');
            particle.className = 'floating-particle';
            
            // Random properties
            const size = Math.random() * 6 + 2;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * -20;
            const color = this.getRandomColor();
            
            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                border-radius: 50%;
                top: ${posY}%;
                left: ${posX}%;
                opacity: ${Math.random() * 0.3 + 0.1};
                filter: blur(${size / 2}px);
                animation: float-particle ${duration}s infinite linear ${delay}s;
            `;
            
            container.appendChild(particle);
        }

        // Add CSS for particle animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes float-particle {
                0%, 100% {
                    transform: translate(0, 0) rotate(0deg);
                }
                25% {
                    transform: translate(${Math.random() * 50 - 25}px, -20px) rotate(90deg);
                }
                50% {
                    transform: translate(${Math.random() * 50 - 25}px, 0) rotate(180deg);
                }
                75% {
                    transform: translate(${Math.random() * 50 - 25}px, 20px) rotate(270deg);
                }
            }
        `;
        document.head.appendChild(style);
    }

    getRandomColor() {
        const colors = [
            '#ff0055', '#00ccff', '#9d00ff', '#00ff88', '#ffaa00'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    createGlowEffects() {
        // Add glow effects to interactive elements
        const elements = document.querySelectorAll('.checker-card, .control-btn, .action-btn, .panel-btn');
        
        elements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                this.addGlowEffect(element);
            });
            
            element.addEventListener('mouseleave', () => {
                this.removeGlowEffect(element);
            });
        });
    }

    addGlowEffect(element) {
        const rect = element.getBoundingClientRect();
        const glow = document.createElement('div');
        glow.className = 'element-glow';
        
        glow.style.cssText = `
            position: absolute;
            top: ${rect.top}px;
            left: ${rect.left}px;
            width: ${rect.width}px;
            height: ${rect.height}px;
            border-radius: inherit;
            background: radial-gradient(circle, var(--primary-red) 0%, transparent 70%);
            opacity: 0.3;
            filter: blur(20px);
            pointer-events: none;
            z-index: -1;
            animation: glow-pulse 2s infinite alternate;
        `;
        
        element.dataset.glowId = Date.now();
        glow.id = `glow-${element.dataset.glowId}`;
        
        document.body.appendChild(glow);
        
        // Update position on scroll/resize
        const updatePosition = () => {
            const rect = element.getBoundingClientRect();
            const glowEl = document.getElementById(`glow-${element.dataset.glowId}`);
            if (glowEl) {
                glowEl.style.top = `${rect.top}px`;
                glowEl.style.left = `${rect.left}px`;
            }
        };
        
        element.dataset.glowUpdater = setInterval(updatePosition, 100);
    }

    removeGlowEffect(element) {
        const glowId = element.dataset.glowId;
        if (glowId) {
            const glow = document.getElementById(`glow-${glowId}`);
            if (glow) {
                glow.style.opacity = '0';
                setTimeout(() => glow.remove(), 300);
            }
            
            if (element.dataset.glowUpdater) {
                clearInterval(element.dataset.glowUpdater);
            }
        }
    }

    createRippleEffects() {
        document.addEventListener('click', (e) => {
            // Only create ripples on buttons and cards
            if (e.target.tagName === 'BUTTON' || e.target.closest('button') || 
                e.target.closest('.checker-card') || e.target.closest('.control-btn')) {
                this.createRipple(e);
            }
        });
    }

    createRipple(event) {
        const element = event.currentTarget;
        const rect = element.getBoundingClientRect();
        const ripple = document.createElement('span');
        
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            width: ${size}px;
            height: ${size}px;
            top: ${y}px;
            left: ${x}px;
            pointer-events: none;
        `;
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }

    setupHoverAnimations() {
        // Add tilt effect to cards
        const cards = document.querySelectorAll('.checker-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                this.tiltElement(card, e);
            });
            
            card.addEventListener('mouseleave', () => {
                this.resetTilt(card);
            });
        });
    }

    tiltElement(element, event) {
        const rect = element.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateY = ((x - centerX) / centerX) * 5; // Max 5 degrees
        const rotateX = ((centerY - y) / centerY) * 5; // Max 5 degrees
        
        element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        element.style.transition = 'transform 0.1s ease';
    }

    resetTilt(element) {
        element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        element.style.transition = 'transform 0.5s ease';
    }

    setupScrollAnimations() {
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    this.parallaxEffect();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    parallaxEffect() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating-circle, .floating-triangle, .floating-hexagon');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }

    setupCursorEffects() {
        const cursor = document.createElement('div');
        cursor.id = 'custom-cursor';
        cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            border: 2px solid var(--primary-red);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            mix-blend-mode: difference;
            transition: transform 0.2s ease, width 0.2s ease, height 0.2s ease;
        `;
        
        document.body.appendChild(cursor);
        
        // Trail effect
        const trail = document.createElement('div');
        trail.id = 'cursor-trail';
        trail.style.cssText = `
            position: fixed;
            width: 40px;
            height: 40px;
            background: radial-gradient(circle, var(--primary-red) 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
            opacity: 0.3;
            filter: blur(5px);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(trail);
        
        let mouseX = 0, mouseY = 0;
        let trailX = 0, trailY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Update cursor
            cursor.style.left = `${mouseX - 10}px`;
            cursor.style.top = `${mouseY - 10}px`;
            
            // Smooth trail movement
            const dx = mouseX - trailX;
            const dy = mouseY - trailY;
            trailX += dx * 0.1;
            trailY += dy * 0.1;
            
            trail.style.left = `${trailX - 20}px`;
            trail.style.top = `${trailY - 20}px`;
            
            // Scale cursor on hover
            const target = e.target;
            if (target.tagName === 'BUTTON' || target.closest('button') || 
                target.closest('.checker-card') || target.closest('a')) {
                cursor.style.transform = 'scale(1.5)';
                cursor.style.borderColor = 'var(--primary-blue)';
            } else {
                cursor.style.transform = 'scale(1)';
                cursor.style.borderColor = 'var(--primary-red)';
            }
        });
        
        // Hide cursor on mouse leave
        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
            trail.style.opacity = '0';
        });
        
        document.addEventListener('mouseenter', () => {
            cursor.style.opacity = '1';
            trail.style.opacity = '0.3';
        });
        
        // Click effect
        document.addEventListener('click', () => {
            cursor.style.transform = 'scale(0.8)';
            setTimeout(() => {
                if (cursor.style.transform === 'scale(0.8)') {
                    cursor.style.transform = 'scale(1)';
                }
            }, 100);
        });
    }
}

// Initialize animations
let animations;
document.addEventListener('DOMContentLoaded', () => {
    animations = new AdvancedAnimations();
    window.animations = animations;
});

// Add CSS for animations
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes glow-pulse {
        0% {
            opacity: 0.2;
            transform: scale(1);
        }
        100% {
            opacity: 0.4;
            transform: scale(1.1);
        }
    }
    
    .no-animations * {
        animation: none !important;
        transition: none !important;
    }
`;
document.head.appendChild(animationStyles);