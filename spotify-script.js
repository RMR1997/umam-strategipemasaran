/* ============================================
   STRATEGI PEMASARAN SPOTIFY
   Interactive JavaScript functionalities
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // Mobile Navigation Toggle
    // ============================================
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger bars
            const bars = document.querySelectorAll('.bar');
            if (navMenu.classList.contains('active')) {
                bars[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const bars = document.querySelectorAll('.bar');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        });
    });
    
    // ============================================
    // Back to Top Button
    // ============================================
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ============================================
    // Navbar Background on Scroll
    // ============================================
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(18, 18, 18, 0.98)';
        } else {
            navbar.style.background = 'rgba(18, 18, 18, 0.95)';
        }
    });
    
    // ============================================
    // Smooth Scroll for Navigation Links
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ============================================
    // Scroll Animation - Fade In on Scroll
    // ============================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const fadeInObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe cards for fade-in animation
    const animatedElements = document.querySelectorAll('.stp-card, .swot-card, .solution-card, .intro-card, .pos-feature');
    
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        fadeInObserver.observe(el);
    });
    
    // ============================================
    // Active Navigation Link on Scroll
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', function() {
        let current = '';
        const scrollPosition = window.pageYOffset + navbar.offsetHeight + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
    
    // ============================================
    // Music Wave Animation Speed Control
    // ============================================
    const waveBars = document.querySelectorAll('.music-wave .bar');
    
    // Randomize animation delays on load for more organic feel
    waveBars.forEach((bar, index) => {
        bar.style.animationDelay = (index * 0.1) + 's';
    });
    
    // ============================================
    // Card Hover Effects Enhancement
    // ============================================
    const cards = document.querySelectorAll('.swot-card, .solution-card, .intro-card, .tier-card, .pos-feature');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // ============================================
    // Floating Elements Animation Reset
    // ============================================
    const floatItems = document.querySelectorAll('.float-item');
    
    floatItems.forEach((item, index) => {
        item.style.animationDelay = (index * 2) + 's';
    });
    
    // ============================================
    // Play Button Animation
    // ============================================
    const heroBtn = document.querySelector('.btn-primary');
    
    if (heroBtn) {
        heroBtn.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            icon.style.transform = 'translateX(3px)';
        });
        
        heroBtn.addEventListener('mouseleave', function() {
            const icon = this.querySelector('i');
            icon.style.transform = 'translateX(0)';
        });
    }
    
    // ============================================
    // Quote Box Typing Effect (Optional)
    // ============================================
    const quoteBox = document.querySelector('.quote-box');
    
    if (quoteBox) {
        const quoteObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    quoteBox.style.animation = 'fadeInUp 0.8s ease forwards';
                    quoteObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        quoteObserver.observe(quoteBox);
    }
    
    // ============================================
    // Keyframe Animations via JS
    // ============================================
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(40px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes slideInLeft {
            from {
                opacity: 0;
                transform: translateX(-40px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(40px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes scaleIn {
            from {
                opacity: 0;
                transform: scale(0.9);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
        
        @keyframes glow {
            0%, 100% {
                box-shadow: 0 0 5px rgba(29,185,84,0.5);
            }
            50% {
                box-shadow: 0 0 20px rgba(29,185,84,0.8), 0 0 40px rgba(29,185,84,0.4);
            }
        }
    `;
    document.head.appendChild(styleSheet);
    
    // ============================================
    // Stats Counter Animation
    // ============================================
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        updateCounter();
    }
    
    // Counter observer
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Could add number counting animation here if needed
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        counterObserver.observe(statsSection);
    }
    
    // ============================================
    // Parallax Effect for Hero Gradient
    // ============================================
    const heroGradient = document.querySelector('.hero-gradient');
    
    if (heroGradient && window.innerWidth > 768) {
        window.addEventListener('scroll', function() {
            const scrollPosition = window.pageYOffset;
            const parallaxSpeed = 0.3;
            heroGradient.style.transform = `translateY(${scrollPosition * parallaxSpeed}px)`;
        });
    }
    
    // ============================================
    // SWOT Card Interactive Highlights
    // ============================================
    const swotCards = document.querySelectorAll('.swot-card');
    
    swotCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Dim other cards slightly
            swotCards.forEach(otherCard => {
                if (otherCard !== card) {
                    otherCard.style.opacity = '0.7';
                }
            });
        });
        
        card.addEventListener('mouseleave', function() {
            // Restore all cards
            swotCards.forEach(otherCard => {
                otherCard.style.opacity = '1';
            });
        });
    });
    
    // ============================================
    // Solution Cards Stagger Animation
    // ============================================
    const solutionCards = document.querySelectorAll('.solution-card');
    
    const solutionObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 100);
                solutionObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    solutionCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateX(-30px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        solutionObserver.observe(card);
    });
    
    // ============================================
    // Prefers Reduced Motion
    // ============================================
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // Disable animations for users who prefer reduced motion
        document.querySelectorAll('*').forEach(el => {
            el.style.animation = 'none';
            el.style.transition = 'none';
        });
    }
    
    // ============================================
    // Console Welcome Message
    // ============================================
    console.log('%c🎵 Strategi Pemasaran Spotify', 'font-size: 20px; font-weight: bold; color: #1db954;');
    console.log('%cAnalisis Kasus: Loyalitas Pengguna Platform Musik Digital', 'font-size: 14px; color: #b3b3b3;');
    console.log('%cWebsite created with ❤️ and 🎶', 'font-size: 12px; color: #535353;');
    
    // ============================================
    // Spotify Easter Egg - Konami Code
    // ============================================
    let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;
    
    document.addEventListener('keydown', function(e) {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                // Easter egg triggered!
                document.body.style.animation = 'glow 1s ease-in-out 3';
                setTimeout(() => {
                    document.body.style.animation = '';
                }, 3000);
                konamiIndex = 0;
                console.log('%c🎉 Easter Egg Activated! You found the Konami Code!', 'font-size: 16px; font-weight: bold; color: #1db954;');
            }
        } else {
            konamiIndex = 0;
        }
    });
});

// ============================================
// Utility Functions
// ============================================

/**
 * Debounce function to limit how often a function can fire
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function to limit execution rate
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============================================
// Resize Handler with Debounce
// ============================================
const handleResize = debounce(function() {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768) {
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.querySelector('.hamburger');
        const bars = document.querySelectorAll('.bar');
        
        if (navMenu) navMenu.classList.remove('active');
        if (bars.length) {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    }
}, 250);

window.addEventListener('resize', handleResize);

// ============================================
// Spotify Audio Visualizer Effect (Visual Only)
// ============================================
function createVisualizerEffect() {
    const waveBars = document.querySelectorAll('.music-wave .bar');
    
    setInterval(() => {
        waveBars.forEach(bar => {
            const randomHeight = Math.floor(Math.random() * 60) + 40;
            bar.style.height = randomHeight + 'px';
        });
    }, 200);
}

// Uncomment to enable dynamic wave animation
// createVisualizerEffect();
