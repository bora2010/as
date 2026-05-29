// Particle Background
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random particle type
        const types = ['heart', 'star', ''];
        const type = types[Math.floor(Math.random() * types.length)];
        if (type) {
            particle.classList.add(type);
            particle.textContent = type === 'heart' ? '💜' : '⭐';
        } else {
            particle.style.width = Math.random() * 10 + 5 + 'px';
            particle.style.height = particle.style.width;
            particle.style.background = `rgba(${Math.random() * 100 + 155}, ${Math.random() * 100 + 100}, ${Math.random() * 155 + 100}, 0.6)`;
        }
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random animation delay
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = Math.random() * 10 + 10 + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// Theme Toggle
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
    }
    
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        const isLight = body.classList.contains('light-mode');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
}

// Music Button
function initMusicButton() {
    const musicBtn = document.getElementById('music-btn');
    const musicText = musicBtn.querySelector('.music-text');
    let isPlaying = false;
    
    // Create audio element (using a placeholder - user should replace with actual music file)
    const audio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
    audio.loop = true;
    audio.volume = 0.3;
    
    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            musicBtn.classList.remove('playing');
            musicText.textContent = 'Müzik Aç';
        } else {
            audio.play().catch(e => {
                console.log('Audio play failed:', e);
                alert('Müzik çalamıyor. Lütfen sayfayı yenileyin ve tekrar deneyin.');
            });
            musicBtn.classList.add('playing');
            musicText.textContent = 'Müzik Kapat';
        }
        isPlaying = !isPlaying;
    });
}

// Scroll Animations
function initScrollAnimations() {
    const sections = document.querySelectorAll('section:not(.hero)');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Timeline Countdown
function initCountdown() {
    // Set the date when you first met (change this to your actual date)
    const meetingDate = new Date('2023-01-01'); // Change this date
    
    function updateCountdown() {
        const now = new Date();
        const diff = now - meetingDate;
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Surprise Animation
function initSurprise() {
    const giftBtn = document.getElementById('gift-btn');
    const surpriseOverlay = document.getElementById('surprise-overlay');
    const heartsContainer = document.querySelector('.hearts-container');
    const starsContainer = document.querySelector('.stars-container');
    
    giftBtn.addEventListener('click', () => {
        surpriseOverlay.classList.add('active');
        createSurpriseParticles();
    });
    
    function createSurpriseParticles() {
        // Create hearts
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'surprise-heart';
                heart.textContent = '❤️';
                heart.style.left = Math.random() * 100 + '%';
                heart.style.animationDuration = Math.random() * 2 + 2 + 's';
                heart.style.animationDelay = Math.random() * 2 + 's';
                heartsContainer.appendChild(heart);
                
                // Remove heart after animation
                setTimeout(() => {
                    heart.remove();
                }, 5000);
            }, i * 100);
        }
        
        // Create stars
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const star = document.createElement('div');
                star.className = 'surprise-star';
                star.textContent = '⭐';
                star.style.left = Math.random() * 100 + '%';
                star.style.animationDuration = Math.random() * 2 + 2 + 's';
                star.style.animationDelay = Math.random() * 2 + 's';
                starsContainer.appendChild(star);
                
                // Remove star after animation
                setTimeout(() => {
                    star.remove();
                }, 5000);
            }, i * 100);
        }
        
        // Keep creating particles
        setInterval(() => {
            const heart = document.createElement('div');
            heart.className = 'surprise-heart';
            heart.textContent = '❤️';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = Math.random() * 2 + 2 + 's';
            heartsContainer.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 5000);
        }, 300);
        
        setInterval(() => {
            const star = document.createElement('div');
            star.className = 'surprise-star';
            star.textContent = '⭐';
            star.style.left = Math.random() * 100 + '%';
            star.style.animationDuration = Math.random() * 2 + 2 + 's';
            starsContainer.appendChild(star);
            
            setTimeout(() => {
                star.remove();
            }, 5000);
        }, 400);
    }
    
    // Close overlay on click (optional)
    surpriseOverlay.addEventListener('click', (e) => {
        if (e.target === surpriseOverlay) {
            // Uncomment if you want to allow closing
            // surpriseOverlay.classList.remove('active');
        }
    });
}

// Polaroid Card Hover Effects
function initPolaroidEffects() {
    const polaroidCards = document.querySelectorAll('.polaroid-card');
    
    polaroidCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'rotate(0deg) scale(1.05)';
        });
        
        card.addEventListener('mouseleave', () => {
            const isEven = Array.from(polaroidCards).indexOf(card) % 2 === 0;
            card.style.transform = isEven ? 'rotate(-3deg)' : 'rotate(3deg)';
        });
    });
}

// Smooth Scroll for Navigation
function initSmoothScroll() {
    // Add smooth scrolling to all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize Everything
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    initThemeToggle();
    initMusicButton();
    initScrollAnimations();
    initCountdown();
    initSurprise();
    initPolaroidEffects();
    initSmoothScroll();
    
    // Add initial animation to hero
    setTimeout(() => {
        document.querySelector('.hero').style.opacity = '1';
    }, 100);
});

// Handle window resize for particles
window.addEventListener('resize', () => {
    // Optional: recreate particles on resize for better distribution
    // createParticles();
});
