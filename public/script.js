// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive features
    initSmoothScrolling();
    initHeaderAnimation();
    initProjectAnimations();
    initTypingEffect();
    initParallaxEffect();
    initContactForm();
    initThemeToggle();
});

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Add active state animation
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            }
        });
    });
}

// Header scroll animation
function initHeaderAnimation() {
    const header = document.querySelector('header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        
        // Add background opacity based on scroll
        const opacity = Math.min(scrollTop / 100, 0.95);
        header.style.background = `rgba(255, 255, 255, ${opacity})`;
        
        lastScrollTop = scrollTop;
    });
}

// Project item animations
function initProjectAnimations() {
    const projectItems = document.querySelectorAll('.project-item');
    
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    projectItems.forEach((item, index) => {
        // Initial state
        item.style.opacity = '0';
        item.style.transform = 'translateY(50px)';
        item.style.transition = `all 0.6s ease ${index * 0.2}s`;
        
        // Observe for animation
        observer.observe(item);
        
        // Add click animation
        item.addEventListener('click', function(e) {
            if (!e.target.matches('a')) {
                this.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 100);
            }
        });
    });
}

// Typing effect for the main title
function initTypingEffect() {
    const title = document.querySelector('header h1');
    if (title) {
        const originalText = title.textContent;
        title.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                title.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                // Add blinking cursor effect
                title.innerHTML += '<span class="cursor">|</span>';
                
                // Add cursor blinking animation
                const style = document.createElement('style');
                style.textContent = `
                    .cursor {
                        animation: blink 1s infinite;
                    }
                    @keyframes blink {
                        0%, 50% { opacity: 1; }
                        51%, 100% { opacity: 0; }
                    }
                `;
                document.head.appendChild(style);
            }
        };
        
        // Start typing effect after a short delay
        setTimeout(typeWriter, 500);
    }
}

// Parallax effect for sections
function initParallaxEffect() {
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        
        sections.forEach((section, index) => {
            const rate = scrolled * -0.5;
            const yPos = -(rate / (index + 1));
            section.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Interactive contact form (if exists)
function initContactForm() {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
        // Add interactive email and LinkedIn links
        const emailText = contactSection.querySelector('p:first-of-type');
        const linkedinText = contactSection.querySelector('p:last-of-type');
        
        if (emailText) {
            emailText.style.cursor = 'pointer';
            emailText.addEventListener('click', function() {
                this.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
                
                // Copy email to clipboard
                navigator.clipboard.writeText('your.email@example.com').then(() => {
                    showNotification('Email copied to clipboard!');
                });
            });
        }
        
        if (linkedinText) {
            linkedinText.style.cursor = 'pointer';
            linkedinText.addEventListener('click', function() {
                this.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
            });
        }
    }
}

// Theme toggle functionality
function initThemeToggle() {
    // Create theme toggle button
    const themeToggle = document.createElement('button');
    themeToggle.innerHTML = '🌙';
    themeToggle.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(255, 255, 255, 0.9);
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 1.5rem;
        cursor: pointer;
        z-index: 1001;
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    `;
    
    document.body.appendChild(themeToggle);
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        this.innerHTML = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
        
        // Add click animation
        this.style.transform = 'scale(0.9) rotate(180deg)';
        setTimeout(() => {
            this.style.transform = 'scale(1) rotate(0deg)';
        }, 200);
    });
    
    // Add dark theme styles
    const darkThemeStyles = document.createElement('style');
    darkThemeStyles.textContent = `
        .dark-theme {
            background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%) !important;
        }
        .dark-theme section {
            background: rgba(44, 62, 80, 0.9) !important;
            color: #ecf0f1 !important;
        }
        .dark-theme h2 {
            color: #ecf0f1 !important;
        }
        .dark-theme .project-item {
            background: linear-gradient(135deg, #34495e 0%, #2c3e50 100%) !important;
            color: #ecf0f1 !important;
        }
        .dark-theme .tech-item {
            background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%) !important;
        }
    `;
    document.head.appendChild(darkThemeStyles);
}

// Notification system
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(45deg, #667eea, #764ba2);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        z-index: 1002;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Mouse trail effect
document.addEventListener('mousemove', function(e) {
    const trail = document.createElement('div');
    trail.style.cssText = `
        position: fixed;
        width: 6px;
        height: 6px;
        background: radial-gradient(circle, rgba(102, 126, 234, 0.8) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        left: ${e.clientX - 3}px;
        top: ${e.clientY - 3}px;
        animation: trailFade 0.5s ease-out forwards;
    `;
    
    document.body.appendChild(trail);
    
    // Add trail animation
    if (!document.querySelector('#trail-styles')) {
        const trailStyles = document.createElement('style');
        trailStyles.id = 'trail-styles';
        trailStyles.textContent = `
            @keyframes trailFade {
                0% {
                    opacity: 1;
                    transform: scale(1);
                }
                100% {
                    opacity: 0;
                    transform: scale(0.5);
                }
            }
        `;
        document.head.appendChild(trailStyles);
    }
    
    // Remove trail element after animation
    setTimeout(() => {
        if (trail.parentNode) {
            trail.parentNode.removeChild(trail);
        }
    }, 500);
});

// Project page specific interactions
if (window.location.pathname.includes('project1.html')) {
    document.addEventListener('DOMContentLoaded', function() {
        // Add interactive project showcase
        const projectImage = document.querySelector('.placeholder-image');
        if (projectImage) {
            projectImage.addEventListener('click', function() {
                this.style.transform = 'scale(1.05) rotate(2deg)';
                setTimeout(() => {
                    this.style.transform = 'scale(1) rotate(0deg)';
                }, 300);
            });
        }
        
        // Animate tech items on scroll
        const techItems = document.querySelectorAll('.tech-item');
        const techObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0) rotate(0deg)';
                    }, index * 200);
                }
            });
        });
        
        techItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(50px) rotate(-5deg)';
            item.style.transition = 'all 0.6s ease';
            techObserver.observe(item);
        });
    });
}

// Performance optimization: Debounce scroll events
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
const debouncedScrollHandler = debounce(function() {
    // Any scroll-based animations can be optimized here
}, 16); // ~60fps

window.addEventListener('scroll', debouncedScrollHandler);

