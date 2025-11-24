// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('active');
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
        threshold: 0, // Trigger as soon as 1px is visible
        rootMargin: '0px' // No offset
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
        const rect = el.getBoundingClientRect();
        // If element is completely above the viewport (scrolled past), show it immediately
        if (rect.bottom < 0) {
            el.classList.add('active');
        } else {
            // Observe everything else (in viewport or below viewport)
            // IntersectionObserver handles in-viewport elements immediately
            observer.observe(el);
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

// Fallback: Scroll event listener for guaranteed visibility
function checkRevealOnScroll() {
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right:not(.active)').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', checkRevealOnScroll);
// Run once on init
checkRevealOnScroll();


// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    // Initialize countdown
    updateCountdown();
    setInterval(updateCountdown, 60000);

    // Initialize scroll animations
    initScrollAnimations();

    // Re-check animations after full page load (images, etc.) to handle layout shifts
    window.addEventListener('load', initScrollAnimations);

    // Initialize tabs if on SEA Games page
    if (document.querySelector('.tab-link')) {
        initTabs();
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', function (event) {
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
});

// Re-check animations on scroll
window.addEventListener('scroll', () => {
    // This will be handled by IntersectionObserver
});