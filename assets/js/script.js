// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuButton = document.querySelector('[onclick="toggleMobileMenu()"]');
    const isOpen = mobileMenu.classList.contains('active');
    
    // Toggle menu state
    mobileMenu.classList.toggle('active');
    
    // Update accessibility attributes
    if (menuButton) {
        menuButton.setAttribute('aria-expanded', !isOpen);
    }
    
    // Prevent body scroll when menu is open
    if (!isOpen) {
        document.body.style.overflow = 'hidden';
        // Focus trap for accessibility
        mobileMenu.focus();
    } else {
        document.body.style.overflow = '';
    }
    
    // Add touch-friendly gesture support
    if ('ontouchstart' in window) {
        mobileMenu.addEventListener('touchstart', handleTouchStart, { passive: true });
        mobileMenu.addEventListener('touchmove', handleTouchMove, { passive: true });
        mobileMenu.addEventListener('touchend', handleTouchEnd, { passive: true });
    }
}

// Touch gesture handling for mobile menu
let touchStartX = 0;
let touchEndX = 0;

function handleTouchStart(e) {
    touchStartX = e.changedTouches[0].screenX;
}

function handleTouchMove(e) {
    touchEndX = e.changedTouches[0].screenX;
}

function handleTouchEnd(e) {
    const swipeDistance = touchStartX - touchEndX;
    const mobileMenu = document.getElementById('mobileMenu');
    
    // Swipe right to close menu
    if (swipeDistance < -50 && mobileMenu.classList.contains('active')) {
        toggleMobileMenu();
    }
}

// Countdown Timer for SEA Games
function updateCountdown() {
    const seaGamesDate = new Date('December 1, 2025 00:00:00').getTime();
    const now = new Date().getTime();
    const distance = seaGamesDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    if (document.getElementById('countdown-days')) {
        document.getElementById('countdown-days').textContent = days.toString().padStart(2, '0');
    }
    if (document.getElementById('countdown-hours')) {
        document.getElementById('countdown-hours').textContent = hours.toString().padStart(2, '0');
    }
    if (document.getElementById('countdown-minutes')) {
        document.getElementById('countdown-minutes').textContent = minutes.toString().padStart(2, '0');
    }
}

// Scroll Animations - Fixed Version
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Stop observing after animation triggers
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all reveal elements
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
        // Only observe elements that aren't in the initial viewport
        const rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight) {
            observer.observe(el);
        } else {
            // Elements in initial viewport get animation immediately
            el.classList.add('active');
        }
    });
}

// Tab Navigation for SEA Games Tracker
function initTabs() {
    const tabs = document.querySelectorAll('.tab-link');
    const sections = document.querySelectorAll('.tab-section');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = tab.getAttribute('href').substring(1);
            
            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Show target section
            sections.forEach(section => {
                section.classList.add('hidden');
            });
            document.getElementById(targetId).classList.remove('hidden');
            
            // Scroll to section
            document.getElementById(targetId).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize countdown
    updateCountdown();
    setInterval(updateCountdown, 60000);

    // Initialize scroll animations
    initScrollAnimations();

    // Initialize tabs if on SEA Games page
    if (document.querySelector('.tab-link')) {
        initTabs();
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const mobileMenu = document.getElementById('mobileMenu');
        const menuButton = document.querySelector('[onclick="toggleMobileMenu()"]');
        
        if (menuButton && !menuButton.contains(event.target) && mobileMenu && !mobileMenu.contains(event.target)) {
            mobileMenu.classList.remove('active');
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Re-initialize animations on window resize
    window.addEventListener('resize', initScrollAnimations);
});

// Re-check animations on scroll
window.addEventListener('scroll', () => {
    // This will be handled by IntersectionObserver
});