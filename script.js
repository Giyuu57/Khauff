// Typewriter
class TypewriterEffect {
    constructor(element, messages) {
        this.element = element;
        this.messages = messages;
        this.currentMessage = '';
        this.messageIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.init();
    }

    init() {
        this.type();
    }

    type() {
        const message = this.messages[this.messageIndex];
        
        if (this.isDeleting) {
            this.currentMessage = message.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.currentMessage = message.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        this.element.textContent = this.currentMessage;

        let timeout = this.isDeleting ? 50 : 100;

        if (!this.isDeleting && this.charIndex === message.length) {
            timeout = 2000;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.messageIndex = (this.messageIndex + 1) % this.messages.length;
        }

        setTimeout(() => this.type(), timeout);
    }
}

// Toast Notification
class Toast {
    constructor() {
        this.container = document.getElementById('toast');
        this.titleElement = this.container.querySelector('.toast-title');
        this.descriptionElement = this.container.querySelector('.toast-description');
    }

    show(title, description, duration = 4000) {
        this.titleElement.textContent = title;
        this.descriptionElement.textContent = description;
        
        this.container.classList.add('show');
        
        setTimeout(() => {
            this.container.classList.remove('show');
        }, duration);
    }
}

// Confetti System
class ConfettiSystem {
    constructor() {
        this.container = document.getElementById('confetti-container');
        this.particles = [];
        this.isActive = false;
    }

    start() {
        if (this.isActive) return;
        
        this.isActive = true;
        const emojis = ['💖', '🐾', '💕', '✨', '🌟', '😸', '💝'];
        
        // 50 particles
        for (let i = 0; i < 50; i++) {
            this.createParticle(emojis[Math.floor(Math.random() * emojis.length)]);
        }

        // Stop after 5 seconds
        setTimeout(() => {
            this.stop();
        }, 5000);
    }

    createParticle(emoji) {
        const particle = document.createElement('div');
        particle.className = 'confetti-particle';
        particle.textContent = emoji;
        
        const x = Math.random() * window.innerWidth;
        const duration = Math.random() * 3 + 2; // 2-5 seconds
        const delay = Math.random() * 1; // 0-1 second delay
        
        particle.style.left = x + 'px';
        particle.style.top = '-50px';
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = delay + 's';
        
        this.container.appendChild(particle);
        this.particles.push(particle);
        
        // Remove particle
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
            const index = this.particles.indexOf(particle);
            if (index > -1) {
                this.particles.splice(index, 1);
            }
        }, (duration + delay) * 1000);
    }

    stop() {
        this.isActive = false;
        // Clear remaining particles
        this.particles.forEach(particle => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        });
        this.particles = [];
    }
}

class MusicToggle {
    constructor() {
        this.isPlaying = false;
        this.button = document.getElementById('music-toggle');
        this.icon = this.button.querySelector('i');
        this.audio = document.getElementById('bg-music'); // Get audio element
        this.audio.volume = 0.5; // Optional: Set volume
        this.init();
    }

    init() {
        this.button.addEventListener('click', () => this.toggle());
    }

    toggle() {
        this.isPlaying = !this.isPlaying;

        if (this.isPlaying) {
            this.audio.play();
            this.icon.className = 'fas fa-pause';
            console.log('Playing romantic cat music... 🎵');
        } else {
            this.audio.pause();
            this.icon.className = 'fas fa-music';
            console.log('Music paused');
        }
    }
}

// Initialize the music toggle after DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MusicToggle();
});


// Intersection
class AnimationObserver {
    constructor() {
        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );
        this.init();
    }

    init() {
        const elements = document.querySelectorAll(
            '.gallery-item, .feature-card, .message-card'
        );
        elements.forEach(el => this.observer.observe(el));
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                this.observer.unobserve(entry.target);
            }
        });
    }
}

// Gallery Effects
class GalleryEffects {
    constructor() {
        this.init();
    }

    init() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        galleryItems.forEach((item, index) => {
            // Add staggered animation delay
            item.style.animationDelay = (index * 0.1) + 's';
            
            // Add hover sound effect (visual feedback)
            item.addEventListener('mouseenter', () => {
                item.style.transform = 'scale(1.05) rotate(1deg)';
            });
            
            item.addEventListener('mouseleave', () => {
                item.style.transform = 'scale(1) rotate(0deg)';
            });
        });
    }
}

// Main Application
class ProposalApp {
    constructor() {
        this.toast = new Toast();
        this.confetti = new ConfettiSystem();
        this.musicToggle = new MusicToggle();
        this.animationObserver = new AnimationObserver();
        this.galleryEffects = new GalleryEffects();
        this.init();
    }

    init() {
        this.initTypewriter();
        this.initProposalButtons();
        this.addScrollEffects();
        this.addFeatureCardEffects();
    }

    initTypewriter() {
        const typewriterElement = document.getElementById('typewriter-text');
        const messages = [
            "Kuchuu Puchuu 💕",
            "Uhmm.. kya boluu..",
            "Babyyy..? 😸",
            "Will u be mine cutie..?✨"
        ];
        
        new TypewriterEffect(typewriterElement, messages);
    }

    initProposalButtons() {
        const yesBtn = document.getElementById('yes-btn');
        const maybeBtn = document.getElementById('maybe-btn');

        yesBtn.addEventListener('click', () => this.handleYes());
        maybeBtn.addEventListener('click', () => this.handleMaybe());
    }

    handleYes() {
        this.confetti.start();
        this.toast.show(
            "Uhmm... hehehehe cutieeee",
            "U are mine.. smjhe... hehe💕"
        );
    }

    handleMaybe() {
        this.toast.show(
            "koii nii hehe...",
            "i`ll try more cutiee🌹😸"
        );
    }

    addScrollEffects() {
        let ticking = false;
        
        const updateFloatingElements = () => {
            const scrollY = window.scrollY;
            const floatingElements = document.querySelectorAll('.floating-element');
            
            floatingElements.forEach((element, index) => {
                const speed = 0.5 + (index * 0.1);
                const yPos = scrollY * speed;
                element.style.transform = `translateY(${yPos}px) rotate(${yPos * 0.1}deg)`;
            });
            
            ticking = false;
        };

        const requestTick = () => {
            if (!ticking) {
                requestAnimationFrame(updateFloatingElements);
                ticking = true;
            }
        };

        window.addEventListener('scroll', requestTick);
    }

    addFeatureCardEffects() {
        const featureCards = document.querySelectorAll('.feature-card');
        
        featureCards.forEach((card, index) => {
            card.style.animationDelay = (index * 0.1) + 's';
            
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'scale(1.05) translateY(-5px)';
                card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'scale(1) translateY(0)';
                card.style.boxShadow = '';
            });
        });
    }
}

// Initialize DOM ready
document.addEventListener('DOMContentLoaded', () => {
    new ProposalApp();
});

// Add some fun easter eggs
document.addEventListener('keydown', (e) => {
    // (up, up, down, down, left, right, left, right, b, a)
    const konamiCode = [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'KeyB', 'KeyA'
    ];
    
    if (!window.konamiIndex) window.konamiIndex = 0;
    
    if (e.code === konamiCode[window.konamiIndex]) {
        window.konamiIndex++;
        if (window.konamiIndex === konamiCode.length) {
            // Easter egg activated!
            document.body.style.filter = 'hue-rotate(180deg)';
            setTimeout(() => {
                document.body.style.filter = '';
                window.konamiIndex = 0;
            }, 3000);
        }
    } else {
        window.konamiIndex = 0;
    }
});

// heart cursor trail
document.addEventListener('mousemove', (e) => {
    if (Math.random() < 0.1) { // 10% chance
        createHeartTrail(e.clientX, e.clientY);
    }
});

function createHeartTrail(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '💕';
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.pointerEvents = 'none';
    heart.style.fontSize = '12px';
    heart.style.opacity = '0.6';
    heart.style.zIndex = '1000';
    heart.style.animation = 'heartTrail 1s ease-out forwards';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 1000);
}

// heart trail animation
const style = document.createElement('style');
style.textContent = `
    @keyframes heartTrail {
        0% {
            transform: scale(1) translateY(0);
            opacity: 0.6;
        }
        100% {
            transform: scale(0) translateY(-20px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);