document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scroll for Nav Links
    const navLinks = document.querySelectorAll('nav ul a, .cta-button, .scroll-indicator');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 2. Scroll Animation (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to reveal
    const revealElements = document.querySelectorAll('.section-title, .about-text, .about-image-wrapper, .timeline-item, .map-wrapper');
    
    // Add hidden class initially via JS to ensure they show if JS is disabled
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });

    // Custom Visible Style
    const style = document.createElement('style');
    style.innerHTML = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // 3. Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '0.5rem 2rem';
            header.style.background = 'rgba(0, 0, 0, 0.95)';
        } else {
            header.style.padding = '1rem 2rem';
            header.style.background = 'rgba(0, 0, 0, 0.8)';
        }
    });

    // 4. Random Glitch Trigger for Hero CTA
    const cta = document.querySelector('.cta-button');
    setInterval(() => {
        cta.style.transform = `translateX(${Math.random() * 2 - 1}px)`;
        setTimeout(() => {
            cta.style.transform = 'none';
        }, 50);
    }, 3000);
});
