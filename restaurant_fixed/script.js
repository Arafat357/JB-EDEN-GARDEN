/* ============================================
   JB-EDEN GARDEN - JAVASCRIPT
   ============================================ */

// ============================================
// MOBILE HAMBURGER MENU TOGGLE
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');

    const toggleMenu = () => {
        const isActive = navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', isActive);
    };

    hamburger.addEventListener('click', function() {
        toggleMenu();
    });

    // Close menu when a nav link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = event.target.closest('.nav-container');
        if (!isClickInsideNav && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });

    // ============================================
    // MOBILE SEARCH TOGGLE
    // ============================================
    const searchToggle = document.getElementById('searchToggle');
    const searchContainer = document.getElementById('searchContainer');

    if (searchToggle && searchContainer) {
        searchToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            const isMobile = window.innerWidth <= 768;
            if (isMobile) {
                searchContainer.classList.toggle('visible');
                if (searchContainer.classList.contains('visible')) {
                    document.getElementById('searchInput').focus();
                }
            }
        });
    }

    // On desktop, always show search container
    function handleSearchVisibility() {
        if (window.innerWidth > 768) {
            searchContainer.classList.remove('visible');
            searchContainer.style.display = '';
        } else {
            searchContainer.style.display = '';
        }
    }
    window.addEventListener('resize', handleSearchVisibility);
});

// ============================================
// SEARCH FUNCTIONALITY
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const menuItems = document.querySelectorAll('.menu-item');

    const performSearch = () => {
        const searchTerm = searchInput.value.toLowerCase().trim();

        menuItems.forEach(item => {
            const title = item.querySelector('h4').textContent.toLowerCase();
            const desc = item.querySelector('.menu-desc').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || desc.includes(searchTerm)) {
                item.style.display = 'block';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            } else {
                item.style.display = 'none';
            }
        });

        const categories = document.querySelectorAll('.menu-category');
        categories.forEach(cat => {
            const visibleItems = cat.querySelectorAll('.menu-item[style*="display: block"]');
            cat.style.display = (searchTerm !== "" && visibleItems.length === 0) ? 'none' : 'block';
        });
    };

    if (searchInput) {
        searchInput.addEventListener('input', performSearch);
        searchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            performSearch();
        });
    }
});

// ============================================
// SMOOTH SCROLL NAVIGATION
// ============================================
// Native smooth scroll is enabled via CSS: html { scroll-behavior: smooth; }
// This ensures all anchor links scroll smoothly

// Optional: Enhanced smooth scroll with polyfill for older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// CONTACT FORM HANDLING
// ============================================
// Static form - prevents default submission and shows confirmation
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        // Get form values
        const name = this.querySelector('input[type="text"]').value;

        // Show a brief alert before the page redirects to Formspree
        alert(`Thank you, ${name}! Redirecting your message...`);
        
        // We do NOT call preventDefault() here so that the form 
        // can actually submit to the Formspree URL in the 'action' attribute.
    });
}

// ============================================
// ACTIVE NAV LINK HIGHLIGHTING
// ============================================
// Highlight nav link based on current scroll position
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', function() {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY >= sectionTop) {
            current = sectionId;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (current && href === '#' + current || href === 'index.html#' + current) {
            link.classList.add('active');
        }
    });
});

// ============================================
// ANALYTICS & TRACKING
// ============================================
// Track button clicks (can be extended with actual analytics)
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
        // Log button click (replace with actual analytics)
        console.log('Button clicked:', this.textContent);
    });
});

// Track WhatsApp clicks
document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
    link.addEventListener('click', function() {
        console.log('WhatsApp link clicked');
    });
});

// ============================================
// LAZY LOADING FOR GALLERY (Optional Enhancement)
// ============================================
// Intersection Observer for fade-in effect on scroll
if ('IntersectionObserver' in window) {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe menu items
    document.querySelectorAll('.menu-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
}

// ============================================
// RESPONSIVE MENU CLOSE ON SCREEN RESIZE
// ============================================
// Close mobile menu if screen is resized to desktop size
let lastWidth = window.innerWidth;

window.addEventListener('resize', function() {
    const currentWidth = window.innerWidth;

    // If resizing from mobile to tablet/desktop, close menu
    if (lastWidth <= 768 && currentWidth > 768) {
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.getElementById('hamburger');
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    }

    lastWidth = currentWidth;
});

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================
// Ensure hamburger menu is keyboard accessible
document.getElementById('hamburger').addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
    }
});

// ============================================
// INITIALIZATION LOG
// ============================================
// Log when page is fully loaded
window.addEventListener('load', function() {
    console.log('✓ JB-EDEN GARDEN website loaded successfully');
    console.log('✓ Mobile menu toggle:', document.getElementById('hamburger') ? 'Active' : 'Inactive');
    console.log('✓ Smooth scroll:', 'Enabled');
    console.log('✓ Contact form:', document.getElementById('contactForm') ? 'Active' : 'Inactive');
});
