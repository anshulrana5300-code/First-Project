tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                'orbitron': ['Orbitron', 'monospace'],
                'exo': ['Exo 2', 'sans-serif'],
                'space': ['Space Grotesk', 'sans-serif']
            },
            colors: {
                'primary': '#6366f1',
                'secondary': '#8b5cf6',
                'accent': '#06b6d4',
                'dark': '#0f172a',
                'light': '#f8fafc',
                'neon': '#00ff88',
                'purple': '#a855f7',
                'cyan': '#22d3ee'
            },
            animation: {
                'fade-in': 'fadeIn 0.8s ease-in-out',
                'slide-up': 'slideUp 0.6s ease-out',
                'typewriter': 'typewriter 3s steps(40) 1s 1 normal both',
                'float': 'float 6s ease-in-out infinite',
                'glow': 'glow 2s ease-in-out infinite alternate',
                'gradient': 'gradient 8s ease infinite',
                'bounce-slow': 'bounce 3s infinite'
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                },
                typewriter: {
                    '0%': { width: '0' },
                    '100%': { width: '100%' }
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' }
                },
                glow: {
                    '0%': { boxShadow: '0 0 20px rgba(99, 102, 241, 0.5)' },
                    '100%': { boxShadow: '0 0 30px rgba(99, 102, 241, 0.8), 0 0 40px rgba(99, 102, 241, 0.3)' }
                },
                gradient: {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' }
                }
            }
        }
    }
}
document.addEventListener('DOMContentLoaded', function() {
    function initSmoothScrolling() {
        const navLinks = document.querySelectorAll('a[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 100;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    updateActiveNavLink(targetId);
                }
            });
        });
    }
    function updateActiveNavLink(activeId) {
        document.querySelectorAll('nav a').forEach(link => {
            link.classList.remove('text-neon');
            link.classList.add('text-gray-300');
        });
        const activeLink = document.querySelector(`nav a[href="${activeId}"]`);
        if (activeLink) {
            activeLink.classList.remove('text-gray-300');
            activeLink.classList.add('text-neon');
        }
    }
    function initScrollSpy() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('nav a[href^="#"]');
        window.addEventListener('scroll', () => {
            let current = '';
            const scrollPosition = window.scrollY + 120;
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });
            navLinks.forEach(link => {
                link.classList.remove('text-neon');
                link.classList.add('text-gray-300');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.remove('text-gray-300');
                    link.classList.add('text-neon');
                }
            });
        });
    }
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-in');
                    const children = entry.target.querySelectorAll('.animate-stagger');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('animate-slide-up');
                        }, index * 150);
                    });
                }
            });
        }, observerOptions);
        document.querySelectorAll('section').forEach(section => {
            observer.observe(section);
        });
    }
    function initNavbarScroll() {
        const navbar = document.querySelector('nav');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('bg-black/40');
                navbar.classList.add('shadow-2xl');
                navbar.classList.add('backdrop-blur-xl');
            } else {
                navbar.classList.remove('bg-black/40');
                navbar.classList.remove('shadow-2xl');
                navbar.classList.remove('backdrop-blur-xl');
            }
        });
    }
    function initContactForm() {
        const form = document.querySelector('form');
        const submitButton = form.querySelector('button[type="submit"]');
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(form);
            const name = formData.get('name') || form.querySelector('input[type="text"]').value;
            const email = formData.get('email') || form.querySelector('input[type="email"]').value;
            const message = formData.get('message') || form.querySelector('textarea').value;
            if (!name || !email || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            submitButton.disabled = true;
            submitButton.innerHTML = '<span class="animate-spin">🚀</span> Sending...';
            setTimeout(() => {
                showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
                form.reset();
                submitButton.disabled = false;
                submitButton.innerHTML = '🚀 Send Message';
            }, 2000);
        });
    }
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    function showNotification(message, type = 'info') {
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        const notification = document.createElement('div');
        notification.className = `notification fixed top-24 right-6 z-50 p-6 rounded-2xl shadow-2xl transform transition-all duration-500 translate-x-full backdrop-blur-xl`;
        switch (type) {
            case 'success':
                notification.classList.add('bg-gradient-to-r', 'from-green-600/90', 'to-green-500/90', 'text-white', 'border', 'border-green-400/30');
                break;
            case 'error':
                notification.classList.add('bg-gradient-to-r', 'from-red-600/90', 'to-red-500/90', 'text-white', 'border', 'border-red-400/30');
                break;
            default:
                notification.classList.add('bg-gradient-to-r', 'from-purple-600/90', 'to-cyan-600/90', 'text-white', 'border', 'border-purple-400/30');
        }
        notification.innerHTML = `
            <div class="flex items-center space-x-3">
                <span class="text-2xl">${type === 'success' ? '✅' : type === 'error' ? '❌' : '🚀'}</span>
                <span class="font-space font-medium">${message}</span>
            </div>
        `;
        document.body.appendChild(notification);
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                notification.remove();
            }, 500);
        }, 5000);
    }
    function initSkillAnimations() {
        const skillIcons = document.querySelectorAll('.skill-icon');
        skillIcons.forEach((icon, index) => {
            setTimeout(() => {
                icon.style.opacity = '1';
                icon.style.transform = 'translateY(0)';
            }, index * 100);
            icon.addEventListener('mouseenter', () => {
                icon.style.transform = 'translateY(-8px) scale(1.05)';
                icon.style.filter = 'drop-shadow(0 0 20px rgba(0, 255, 136, 0.5))';
            });
            icon.addEventListener('mouseleave', () => {
                icon.style.transform = 'translateY(0) scale(1)';
                icon.style.filter = 'none';
            });
        });
    }
    function initProjectCards() {
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 200);
            const demoBtn = card.querySelector('button:first-of-type');
            const codeBtn = card.querySelector('button:last-of-type');
            if (demoBtn) {
                demoBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const projectName = card.querySelector('h3').textContent;
                    showNotification(`🚀 Opening ${projectName} demo...`, 'info');
                });
            }
            if (codeBtn) {
                codeBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const projectName = card.querySelector('h3').textContent;
                    showNotification(`💻 Opening ${projectName} source code...`, 'info');
                });
            }
        });
    }
    function initSocialLinks() {
        const socialLinks = document.querySelectorAll('.social-link, a[href="#"]');
        socialLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                if (link.getAttribute('href') === '#') {
                    e.preventDefault();
                    const platform = link.querySelector('p').textContent;
                    showNotification(`🔗 ${platform} link coming soon!`, 'info');
                }
            });
        });
    }
    function initTypingEffect() {
        const typewriterElement = document.querySelector('.typewriter-text');
        if (!typewriterElement) return;
        const texts = [
            'Full Stack Developer & Tech Enthusiast',
            'Problem Solver & Innovator',
            'Creative Coder & Designer',
            'Future Technology Explorer'
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        function type() {
            const currentText = texts[textIndex];
            if (isDeleting) {
                typewriterElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typewriterElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }
            let typeSpeed = isDeleting ? 50 : 100;
            if (!isDeleting && charIndex === currentText.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typeSpeed = 500;
            }
            setTimeout(type, typeSpeed);
        }
        setTimeout(type, 3000);
    }
    function initMobileMenu() {
        const mobileMenuButton = document.createElement('button');
        mobileMenuButton.className = 'md:hidden p-3 text-neon hover:text-white transition-all duration-300 rounded-xl hover:bg-neon/10';
        mobileMenuButton.innerHTML = `
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
        `;
        const nav = document.querySelector('nav');
        const navLinks = nav.querySelector('.hidden.md\\:block');
        nav.querySelector('.flex.justify-between').appendChild(mobileMenuButton);
        const mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-menu hidden fixed top-20 left-0 w-full z-40 backdrop-blur-xl border-t border-neon/20';
        mobileMenu.innerHTML = `
            <div class="flex flex-col space-y-4 p-6">
                <a href="#home" class="text-gray-300 hover:text-neon px-4 py-3 transition-all duration-300 font-space font-medium hover:bg-neon/10 rounded-xl">🏠 Home</a>
                <a href="#about" class="text-gray-300 hover:text-neon px-4 py-3 transition-all duration-300 font-space font-medium hover:bg-neon/10 rounded-xl">👨‍💻 About</a>
                <a href="#projects" class="text-gray-300 hover:text-neon px-4 py-3 transition-all duration-300 font-space font-medium hover:bg-neon/10 rounded-xl">🚀 Projects</a>
                <a href="#skills" class="text-gray-300 hover:text-neon px-4 py-3 transition-all duration-300 font-space font-medium hover:bg-neon/10 rounded-xl">⚡ Skills</a>
                <a href="#contact" class="text-gray-300 hover:text-neon px-4 py-3 transition-all duration-300 font-space font-medium hover:bg-neon/10 rounded-xl">💬 Contact</a>
            </div>
        `;
        document.body.appendChild(mobileMenu);
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            mobileMenuButton.classList.toggle('rotate-90');
        });
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileMenuButton.classList.remove('rotate-90');
            });
        });
    }
    function initScrollToTop() {
        const scrollToTopBtn = document.createElement('button');
        scrollToTopBtn.className = 'scroll-to-top fixed bottom-8 right-8 bg-gradient-to-r from-purple-600 to-cyan-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 opacity-0 pointer-events-none z-40 backdrop-blur-xl border border-neon/30';
        scrollToTopBtn.innerHTML = '🚀';
        document.body.appendChild(scrollToTopBtn);
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                scrollToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
            } else {
                scrollToTopBtn.classList.add('opacity-0', 'pointer-events-none');
            }
        });
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    function initParallaxEffect() {
        const heroSection = document.querySelector('#home');
        if (!heroSection) return;
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = heroSection.querySelector('.relative.z-10');
            if (parallax) {
                const speed = scrolled * 0.3;
                parallax.style.transform = `translateY(${speed}px)`;
            }
        });
    }
    function initParticleEffect() {
        const heroSection = document.querySelector('#home');
        if (!heroSection) return;
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 8 + 's';
            particle.style.animationDuration = (Math.random() * 8 + 4) + 's';
            heroSection.appendChild(particle);
        }
    }
    function initPerformanceOptimizations() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('image-loading');
                    imageObserver.unobserve(img);
                }
            });
        });
        images.forEach(img => imageObserver.observe(img));
        let ticking = false;
        function updateOnScroll() {
            ticking = false;
        }
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateOnScroll);
                ticking = true;
            }
        });
    }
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
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }
    function init() {
        console.log('🚀 Initializing Enhanced Portfolio Website...');
        initSmoothScrolling();
        initScrollSpy();
        initScrollAnimations();
        initNavbarScroll();
        initContactForm();
        initSkillAnimations();
        initProjectCards();
        initSocialLinks();
        initTypingEffect();
        initMobileMenu();
        initScrollToTop();
        initParallaxEffect();
        initParticleEffect();
        initPerformanceOptimizations();
        console.log('✅ Enhanced Portfolio Website initialized successfully!');
    }
    init();
});
window.PortfolioUtils = {
    showNotification: function(message, type) {
        const event = new CustomEvent('showNotification', {
            detail: { message, type }
        });
        document.dispatchEvent(event);
    },
    scrollToSection: function(sectionId) {
        const section = document.querySelector(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    },
    addParticle: function() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (Math.random() * 8 + 4) + 's';
        document.body.appendChild(particle);
        setTimeout(() => {
            particle.remove();
        }, 12000);
    }
};
document.addEventListener('showNotification', function(e) {
    console.log('Notification requested:', e.detail);
});
document.addEventListener('mousemove', function(e) {
    if (Math.random() < 0.1) {
        window.PortfolioUtils.addParticle();
    }
});
