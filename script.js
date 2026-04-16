/**
 * ============================================
 * MAST FOUNDATION - NGO WEBSITE JAVASCRIPT
 * Interactive features, animations, and form handling
 * ============================================
 */

// ============================================
// WAIT FOR DOM TO LOAD
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initNavigation();
    initScrollEffects();
    initCounters();
    initFormValidation();
    initBackToTop();
    initSmoothScroll();
    initScrollAnimations();
});

// ============================================
// SECTION 1: NAVIGATION FUNCTIONALITY
// Mobile menu toggle and sticky navigation
// ============================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Mobile menu toggle
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('active');
            
            // Toggle icon
            const icon = this.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
                const icon = mobileToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });
    
    // Sticky navigation effect
    let lastScroll = 0;
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Add/remove scrolled class for styling
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// ============================================
// SECTION 2: SMOOTH SCROLLING
// Smooth scroll to sections when clicking nav links
// ============================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if href is just "#"
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                // Calculate offset for fixed navbar
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// SECTION 3: SCROLL ANIMATIONS
// Fade in elements as they come into view
// ============================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.service-card, .program-item, .resource-card, .impact-card, ' +
        '.gallery-item, .contact-card, .vm-card, .step'
    );
    
    // Add initial styles for animation
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => observer.observe(el));
}

// ============================================
// SECTION 4: IMPACT COUNTER ANIMATION
// Enhanced animated counting numbers with easing
// ============================================
function initCounters() {
    const counters = document.querySelectorAll('.impact-number');
    const impactCards = document.querySelectorAll('.impact-card');
    let hasAnimated = false;
    
    // Easing function for smooth animation
    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);
    
    const animateCounter = (counter, index) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2500; // 2.5 seconds
        const startTime = performance.now();
        
        // Add counting class for pulse effect
        const card = counter.closest('.impact-card');
        if (card) {
            card.classList.add('counting');
        }
        
        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutQuart(progress);
            const current = Math.floor(easedProgress * target);
            
            counter.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
                // Remove counting class after animation
                setTimeout(() => {
                    if (card) {
                        card.classList.remove('counting');
                    }
                }, 300);
            }
        };
        
        // Stagger animations
        setTimeout(() => {
            requestAnimationFrame(updateCounter);
        }, index * 200);
    };
    
    // Use Intersection Observer to trigger counters when visible
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                counters.forEach((counter, index) => animateCounter(counter, index));
            }
        });
    }, { threshold: 0.3 });
    
    const impactSection = document.getElementById('impact');
    if (impactSection) {
        counterObserver.observe(impactSection);
    }
}

// ============================================
// SECTION 5: FORM VALIDATION AND HANDLING
// Validate and handle all forms on the page
// ============================================
function initFormValidation() {
    // Help Request Form
    const helpForm = document.getElementById('helpForm');
    if (helpForm) {
        helpForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                // Get form data
                const formData = new FormData(this);
                const data = Object.fromEntries(formData);
                
                // Show success message
                showNotification('Thank you! Your help request has been submitted. We will contact you soon.', 'success');
                
                // Reset form
                this.reset();
                
                // Log form data (in real implementation, send to server)
                console.log('Help Request Submitted:', data);
            }
        });
    }
    
    // Volunteer Form
    const volunteerForm = document.getElementById('volunteerForm');
    if (volunteerForm) {
        volunteerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                const formData = new FormData(this);
                const data = Object.fromEntries(formData);
                
                // Generate volunteer registration receipt
                const receiptNum = 'MAST-VOL-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
                const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
                
                // Update receipt content for volunteer
                document.getElementById('receiptType').textContent = 'Volunteer Registration';
                document.getElementById('receiptStatusText').textContent = 'REGISTERED';
                document.getElementById('receiptNumber').textContent = receiptNum;
                document.getElementById('receiptDate').textContent = date;
                document.getElementById('receiptName').textContent = data.name || 'Volunteer';
                document.getElementById('receiptEmail').textContent = data.email || 'N/A';
                document.getElementById('receiptPhone').textContent = data.phone || 'N/A';
                document.getElementById('receiptSkills').textContent = data.skills || 'General Support';
                document.getElementById('receiptMessage').textContent = 
                    'Thank you for registering as a volunteer with MAST Foundation! We appreciate your willingness to help our community. Our team will contact you within 2-3 business days with further details.';
                
                // Hide amount row, show skills row
                document.getElementById('receiptAmountRow').style.display = 'none';
                document.getElementById('receiptSkillsRow').style.display = 'flex';
                
                // Show receipt modal
                showReceipt();
                
                this.reset();
                
                console.log('Volunteer Registration:', data);
            }
        });
    }
    
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                const formData = new FormData(this);
                const data = Object.fromEntries(formData);
                
                showNotification('Your message has been sent successfully! We will get back to you soon.', 'success');
                this.reset();
                
                console.log('Contact Form Submitted:', data);
            }
        });
    }
}

// Form validation helper function
function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    // Remove existing error messages
    form.querySelectorAll('.error-message').forEach(el => el.remove());
    
    requiredFields.forEach(field => {
        // Reset styles
        field.style.borderColor = '';
        
        // Check if empty
        if (!field.value.trim()) {
            isValid = false;
            field.style.borderColor = '#dc2626';
            showFieldError(field, 'This field is required');
        } else {
            // Validate email format
            if (field.type === 'email' && !isValidEmail(field.value)) {
                isValid = false;
                field.style.borderColor = '#dc2626';
                showFieldError(field, 'Please enter a valid email address');
            }
            
            // Validate phone format
            if (field.type === 'tel' && !isValidPhone(field.value)) {
                isValid = false;
                field.style.borderColor = '#dc2626';
                showFieldError(field, 'Please enter a valid phone number');
            }
        }
    });
    
    return isValid;
}

// Show error message below field
function showFieldError(field, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#dc2626';
    errorDiv.style.fontSize = '14px';
    errorDiv.style.marginTop = '4px';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation helper
function isValidPhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

// ============================================
// SECTION 6: NOTIFICATION SYSTEM
// Show toast notifications for user feedback
// ============================================
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background-color: ${type === 'success' ? '#059669' : '#dc2626'};
        color: white;
        padding: 16px 32px;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        box-shadow: 0 10px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideDown 0.3s ease;
        max-width: 90%;
        text-align: center;
    `;
    notification.textContent = message;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateX(-50%) translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideDown 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ============================================
// SECTION 7: BACK TO TOP BUTTON
// Show/hide button based on scroll position
// ============================================
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    if (backToTop) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ============================================
// SECTION 8: SCROLL EFFECTS
// Parallax and other scroll-based effects
// ============================================
function initScrollEffects() {
    // Highlight active navigation link based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
        let current = '';
        const navbarHeight = document.getElementById('navbar').offsetHeight;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - navbarHeight - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.pageYOffset >= sectionTop && 
                window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ============================================
// SECTION 9: DONATE BUTTON HANDLER
// Show donation receipt modal
// ============================================
function showDonateMessage() {
    // Generate random receipt number
    const receiptNum = 'MAST-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
    const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    
    // Random donation amount for demo
    const amounts = [500, 1000, 2000, 5000, 10000];
    const amount = amounts[Math.floor(Math.random() * amounts.length)];
    
    // Update receipt content
    document.getElementById('receiptType').textContent = 'Donation Receipt';
    document.getElementById('receiptStatusText').textContent = 'PAYMENT CONFIRMED';
    document.getElementById('receiptNumber').textContent = receiptNum;
    document.getElementById('receiptDate').textContent = date;
    document.getElementById('receiptName').textContent = 'Anonymous Donor';
    document.getElementById('receiptAmount').textContent = '₹' + amount.toLocaleString();
    document.getElementById('receiptEmail').textContent = 'donor@mastfoundation.org';
    document.getElementById('receiptPhone').textContent = '9876543210';
    document.getElementById('receiptMessage').textContent = 
        'Thank you for your generous donation of ₹' + amount.toLocaleString() + '! Your contribution will help us provide healthcare, education, and livelihood support to vulnerable communities in Bhandup West, Mumbai.';
    
    // Show amount row, hide skills row
    document.getElementById('receiptAmountRow').style.display = 'flex';
    document.getElementById('receiptSkillsRow').style.display = 'none';
    
    // Show modal
    showReceipt();
}

// ============================================
// RECEIPT MODAL FUNCTIONS
// ============================================
function showReceipt() {
    const modal = document.getElementById('receiptModal');
    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeReceipt() {
    const modal = document.getElementById('receiptModal');
    modal.setAttribute('aria-hidden', 'true');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function printReceipt() {
    window.print();
}

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modal = document.getElementById('receiptModal');
        if (modal.classList.contains('active')) {
            closeReceipt();
        }
    }
});

// ============================================
// SECTION 10: ACCESSIBILITY ENHANCEMENTS
// Keyboard navigation and screen reader support
// ============================================

// Escape key to close mobile menu
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const navMenu = document.getElementById('navMenu');
        const mobileToggle = document.getElementById('mobileToggle');
        
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
            const icon = mobileToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            mobileToggle.focus();
        }
    }
});

// Trap focus in mobile menu when open
const mobileToggle = document.getElementById('mobileToggle');
if (mobileToggle) {
    mobileToggle.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
        }
    });
}

// ============================================
// SECTION 11: LAZY LOADING IMAGES
// Defer loading of images until needed
// ============================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    // Observe all images with data-src attribute
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// SECTION 12: PERFORMANCE OPTIMIZATION
// Debounce function for scroll events
// ============================================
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

// Apply debouncing to scroll events
const debouncedScrollHandler = debounce(() => {
    // Scroll-based operations here
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// ============================================
// CONSOLE WELCOME MESSAGE
// ============================================
console.log('%c MAST Foundation ', 'background: linear-gradient(135deg, #2563eb, #059669); color: white; font-size: 24px; font-weight: bold; padding: 10px 20px; border-radius: 8px;');
console.log('%cThank you for visiting MAST Foundation website!', 'font-size: 14px; color: #4b5563;');
console.log('%cFor any technical issues, please contact the development team.', 'font-size: 12px; color: #6b7280;');
