// Animaciones avanzadas y efectos 3D
class AnimationManager {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupParticleSystem();
        this.setup3DAnimations();
        this.setupScrollAnimations();
        this.setupHoverEffects();
    }
    
    // Sistema de partículas para el hero
    setupParticleSystem() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;
        
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'particles-container';
        particlesContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
        `;
        
        heroSection.appendChild(particlesContainer);
        
        // Crear partículas
        for (let i = 0; i < 50; i++) {
            this.createParticle(particlesContainer);
        }
    }
    
    createParticle(container) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(255, 193, 7, 0.6);
            border-radius: 50%;
            animation: float-particle ${Math.random() * 10 + 10}s linear infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 10}s;
        `;
        
        container.appendChild(particle);
    }
    
    // Animaciones 3D para gorras
    setup3DAnimations() {
        this.setupHat3D();
        this.setupProduct3D();
    }
    
    setupHat3D() {
        const hat3D = document.getElementById('hero-3d-hat');
        if (!hat3D) return;
        
        // Rotación automática
        let rotationY = 0;
        setInterval(() => {
            rotationY += 0.5;
            hat3D.style.transform = `rotateY(${rotationY}deg) translateY(${Math.sin(Date.now() * 0.001) * 10}px)`;
        }, 50);
        
        // Interacción con mouse
        hat3D.addEventListener('mouseenter', () => {
            hat3D.style.animation = 'none';
            hat3D.style.transform = 'scale(1.1) rotateY(180deg)';
        });
        
        hat3D.addEventListener('mouseleave', () => {
            hat3D.style.animation = 'float 6s ease-in-out infinite';
            hat3D.style.transform = 'scale(1) rotateY(0deg)';
        });
    }
    
    setupProduct3D() {
        // Agregar efectos 3D a las tarjetas de productos
        document.addEventListener('DOMContentLoaded', () => {
            const productCards = document.querySelectorAll('.product-card');
            
            productCards.forEach(card => {
                card.addEventListener('mouseenter', (e) => {
                    this.animateProductCard(card, 'enter');
                });
                
                card.addEventListener('mouseleave', (e) => {
                    this.animateProductCard(card, 'leave');
                });
                
                card.addEventListener('mousemove', (e) => {
                    this.tiltCard(card, e);
                });
            });
        });
    }
    
    animateProductCard(card, action) {
        const image = card.querySelector('.product-image img');
        const info = card.querySelector('.product-info');
        
        if (action === 'enter') {
            card.style.transform = 'translateY(-15px) scale(1.02)';
            card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.2)';
            
            if (image) {
                image.style.transform = 'scale(1.1) rotate(2deg)';
            }
            
            if (info) {
                info.style.transform = 'translateY(-5px)';
            }
        } else {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            
            if (image) {
                image.style.transform = 'scale(1) rotate(0deg)';
            }
            
            if (info) {
                info.style.transform = 'translateY(0)';
            }
        }
    }
    
    tiltCard(card, event) {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    }
    
    // Animaciones de scroll
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateOnScroll(entry.target);
                }
            });
        }, observerOptions);
        
        // Observar elementos
        document.addEventListener('DOMContentLoaded', () => {
            const elementsToAnimate = document.querySelectorAll(
                '.feature-item, .about-image, .product-card, .filter-buttons'
            );
            
            elementsToAnimate.forEach(el => {
                observer.observe(el);
            });
        });
    }
    
    animateOnScroll(element) {
        const animationType = element.dataset.animation || 'fadeInUp';
        
        switch (animationType) {
            case 'fadeInUp':
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                element.style.transition = 'all 0.6s ease-out';
                
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, 100);
                break;
                
            case 'fadeInLeft':
                element.style.opacity = '0';
                element.style.transform = 'translateX(-30px)';
                element.style.transition = 'all 0.6s ease-out';
                
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateX(0)';
                }, 100);
                break;
                
            case 'fadeInRight':
                element.style.opacity = '0';
                element.style.transform = 'translateX(30px)';
                element.style.transition = 'all 0.6s ease-out';
                
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateX(0)';
                }, 100);
                break;
                
            case 'scaleIn':
                element.style.opacity = '0';
                element.style.transform = 'scale(0.8)';
                element.style.transition = 'all 0.6s ease-out';
                
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'scale(1)';
                }, 100);
                break;
        }
    }
    
    // Efectos de hover avanzados
    setupHoverEffects() {
        this.setupButtonHover();
        this.setupNavbarHover();
        this.setupImageHover();
    }
    
    setupButtonHover() {
        document.addEventListener('DOMContentLoaded', () => {
            const buttons = document.querySelectorAll('.btn');
            
            buttons.forEach(button => {
                button.addEventListener('mouseenter', () => {
                    button.style.transform = 'translateY(-2px) scale(1.05)';
                });
                
                button.addEventListener('mouseleave', () => {
                    button.style.transform = 'translateY(0) scale(1)';
                });
            });
        });
    }
    
    setupNavbarHover() {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;
        
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                // Scrolling down
                navbar.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up
                navbar.style.transform = 'translateY(0)';
            }
            
            lastScrollY = currentScrollY;
        });
    }
    
    setupImageHover() {
        document.addEventListener('DOMContentLoaded', () => {
            const images = document.querySelectorAll('.product-image img, .about-image img');
            
            images.forEach(img => {
                img.addEventListener('mouseenter', () => {
                    img.style.filter = 'brightness(1.1) contrast(1.1)';
                    img.style.transform = 'scale(1.05)';
                });
                
                img.addEventListener('mouseleave', () => {
                    img.style.filter = 'brightness(1) contrast(1)';
                    img.style.transform = 'scale(1)';
                });
            });
        });
    }
    
    // Efectos de carga
    showLoading(element) {
        element.classList.add('loading');
    }
    
    hideLoading(element) {
        element.classList.remove('loading');
    }
    
    // Animación de notificación
    showNotificationAnimation(notification) {
        notification.style.transform = 'translateX(100%)';
        notification.style.transition = 'transform 0.3s ease-out';
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
    }
    
    // Efecto de typing para texto
    typeWriter(element, text, speed = 50) {
        element.innerHTML = '';
        let i = 0;
        
        const timer = setInterval(() => {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
            }
        }, speed);
    }
    
    // Animación de contador
    animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            element.textContent = Math.floor(current);
            
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            }
        }, 16);
    }
    
    // Efecto de parallax
    setupParallax() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('[data-parallax]');
            
            parallaxElements.forEach(element => {
                const speed = element.dataset.parallax || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }
    
    // Efecto de morphing para botones
    morphButton(button, newText, newClass = '') {
        button.style.transform = 'scale(0.8)';
        button.style.opacity = '0.5';
        
        setTimeout(() => {
            button.innerHTML = newText;
            if (newClass) {
                button.className = newClass;
            }
            button.style.transform = 'scale(1)';
            button.style.opacity = '1';
        }, 150);
    }
    
    // Efecto de ripple en botones
    createRipple(event) {
        const button = event.currentTarget;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
}

// CSS adicional para animaciones
const animationCSS = `
    @keyframes float-particle {
        0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .particle {
        will-change: transform, opacity;
    }
    
    .product-card {
        will-change: transform;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .product-image img {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .btn {
        will-change: transform;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .navbar {
        transition: transform 0.3s ease-in-out;
    }
    
    [data-parallax] {
        will-change: transform;
    }
`;

// Agregar CSS al documento
const style = document.createElement('style');
style.textContent = animationCSS;
document.head.appendChild(style);

// Inicializar AnimationManager
let animationManager;

document.addEventListener('DOMContentLoaded', () => {
    animationManager = new AnimationManager();
    
    // Agregar efecto ripple a todos los botones
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', animationManager.createRipple);
    });
    
    // Configurar parallax
    animationManager.setupParallax();
});

// Exportar para uso global
window.AnimationManager = AnimationManager;
window.animationManager = animationManager;

