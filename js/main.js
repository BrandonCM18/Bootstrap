// Datos de productos con múltiples ángulos específicos
const products = [
    {
        id: 1,
        name: "Gorra Baseball Clásica",
        description: "Gorra de béisbol tradicional con ajuste perfecto y materiales premium.",
        price: 29.99,
        image: "images/products/baseball/NY1.png",
        images: [
            "images/products/baseball/NY1.png", // Vista frontal
            "images/products/baseball/NY2.png", // Vista lateral
            "images/products/baseball/NY3.png", // Vista posterior
            "images/products/baseball/NY4.png" // Vista detalle
        ],
        category: "baseball",
        badge: "Popular"
    },
    {
        id: 2,
        name: "Snapback Urbana",
        description: "Gorra snapback con diseño moderno y ajuste personalizable.",
        price: 34.99,
        image: "images/products/snapback/SBC1.png",
        images: [
            "images/products/snapback/SBC1.png",
            "images/products/snapback/SBC2.png",
            "images/products/snapback/SBC3.png",
            "images/products/snapback/SBC4.png" // Vista detalle
        ],
        category: "snapback",
        badge: "Nuevo"
    },
    {
        id: 3,
        name: "Fitted Premium",
        description: "Gorra fitted de alta calidad con acabados perfectos.",
        price: 39.99,
        image: "images/products/fitted/FP1.png",
        images: [
            "images/products/fitted/FP1.png",
            "images/products/fitted/FP2.png",
            "images/products/fitted/FP3.png",
            "images/products/fitted/FP2.png"
        ],
        category: "fitted",
        badge: "Premium"
    },
    {
        id: 4,
        name: "Bucket Hat Casual",
        description: "Gorra bucket perfecta para el verano con protección UV.",
        price: 24.99,
        image: "images/products/bucket/B1.png",
        images: [
            "images/products/bucket/B1.png",
            "images/products/bucket/B2.png",
            "images/products/bucket/B3.png",
            "images/products/bucket/B4.png"
        ],
        category: "bucket",
        badge: "Verano"
    },
    {
        id: 5,
        name: "Baseball Deportiva",
        description: "Gorra deportiva con tecnología de secado rápido.",
        price: 32.99,
        image: "images/products/baseball/GorraMexico1.png",
        images: [
            "images/products/baseball/GorraMexico1.png", // Vista frontal
            "images/products/baseball/GorraMexico2.png", // Vista lateral
            "images/products/baseball/GorraMexico3.png", // Vista posterior
            "images/products/baseball/GorraMexico1.png" // Vista detalle
        ],
        category: "baseball",
        badge: "Deportiva"
    },
    {
        id: 6,
        name: "Snapback Vintage",
        description: "Gorra snapback con estilo retro y colores clásicos.",
        price: 28.99,
        image: "images/products/snapback/SBV1.png",
        images: [
            "images/products/snapback/SBV1.png",
            "images/products/snapback/SBV2.png",
            "images/products/snapback/SBV3.png",
            "images/products/snapback/SBV2.png"
        ],
        category: "snapback",
        badge: "Vintage"
    },
    {
        id: 7,
        name: "Fitted Elegante",
        description: "Gorra fitted con diseño minimalista y elegancia.",
        price: 44.99,
        image: "images/products/fitted/FN1.png",
        images: [
            "images/products/fitted/FN1.png",
            "images/products/fitted/FN2.png",
            "images/products/fitted/FN3.png",
            "images/products/fitted/FN4.png"
        ],
        category: "fitted",
        badge: "Elegante"
    },
    {
        id: 8,
        name: "Bucket Hat Estampada",
        description: "Gorra bucket con estampados únicos y diseño artístico.",
        price: 26.99,
        image: "images/products/bucket/BA1.png",
        images: [
            "images/products/bucket/BA1.png",
            "images/products/bucket/BA2.png",
            "images/products/bucket/BA3.png",
            "images/products/bucket/BA4.png"
        ],
        category: "bucket",
        badge: "Arte"
    }
];

// Variables globales
let currentFilter = 'all';

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    loadProducts();
    setupEventListeners();
    initializeAnimations();
    setupSmoothScrolling();
    
    // Inicializar badge del carrito después de que CartManager esté listo
    setTimeout(() => {
        if (window.cartManager) {
            window.cartManager.refreshCartBadge();
        }
    }, 200);
}

// Cargar productos
function loadProducts() {
    const container = document.getElementById('products-container');
    const filteredProducts = currentFilter === 'all' 
        ? products 
        : products.filter(product => product.category === currentFilter);
    
    container.innerHTML = '';
    
    filteredProducts.forEach((product, index) => {
        const productCard = createProductCard(product, index);
        container.appendChild(productCard);
    });
    
    // Animar entrada de productos
    animateProductCards();
}

// Crear tarjeta de producto
function createProductCard(product, index) {
    const col = document.createElement('div');
    col.className = 'col-lg-3 col-md-6 mb-4';
    col.style.animationDelay = `${index * 0.1}s`;
    
    col.innerHTML = `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            </div>
            <div class="product-info">
                <h5 class="product-title">${product.name}</h5>
                <p class="product-description">${product.description}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart me-2"></i>Agregar
                    </button>
                    <button class="btn-view-3d" onclick="viewProduct3D(${product.id})" title="Ver detalles">
                        <i class="fas fa-images"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return col;
}

// Configurar event listeners
function setupEventListeners() {
    // Filtros de productos
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover clase active de todos los botones
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            // Actualizar filtro y recargar productos
            currentFilter = this.dataset.filter;
            loadProducts();
        });
    });
    
    // Navegación suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
    
    // Carrito - delegado al CartManager
}

// Agregar al carrito
function addToCart(productId) {
    if (window.cartManager) {
        window.cartManager.addToCart(productId);
        animateAddToCart(productId);
    }
}

// Mostrar carrito
function showCart() {
    if (window.cartManager) {
        window.cartManager.showCart();
    }
}

// Funciones del carrito delegadas al CartManager

// Ver producto en detalle con múltiples ángulos
function viewProduct3D(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.innerHTML = `
        <div class="modal-dialog modal-xl">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">
                        <i class="fas fa-images me-2"></i>${product.name} - Vista Detallada
                    </h5>
                    <button type="button" class="btn-close-custom" data-bs-dismiss="modal" title="Cerrar">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="row">
                        <div class="col-lg-8">
                            <div class="product-gallery">
                                <div class="main-image-container">
                                    <img id="main-product-image" src="${product.images[0]}" 
                                         alt="${product.name}" class="main-product-image">
                                    <div class="image-zoom-overlay" id="zoom-overlay">
                                        <i class="fas fa-search-plus"></i>
                                        <span>Haz clic para zoom</span>
                                    </div>
                                </div>
                                <div class="thumbnail-container">
                                    ${product.images.map((img, index) => `
                                        <div class="thumbnail ${index === 0 ? 'active' : ''}" 
                                             onclick="changeMainImage('${img}', ${index})">
                                            <img src="${img}" alt="Vista ${index + 1}">
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-4">
                            <div class="product-details">
                                <h4 class="fw-bold mb-3">${product.name}</h4>
                                <p class="text-muted mb-3">${product.description}</p>
                                <div class="price-section mb-4">
                                    <span class="h3 text-warning fw-bold">$${product.price.toFixed(2)}</span>
                                </div>
                                <div class="features mb-4">
                                    <h6 class="fw-bold mb-2">Características:</h6>
                                    <ul class="list-unstyled">
                                        <li><i class="fas fa-check text-success me-2"></i>Material premium</li>
                                        <li><i class="fas fa-check text-success me-2"></i>Ajuste perfecto</li>
                                        <li><i class="fas fa-check text-success me-2"></i>Diseño exclusivo</li>
                                        <li><i class="fas fa-check text-success me-2"></i>Garantía de calidad</li>
                                    </ul>
                                </div>
                                <div class="actions">
                                    <button class="btn btn-warning btn-lg w-100 mb-2" 
                                            onclick="addToCart(${product.id}); bootstrap.Modal.getInstance(document.querySelector('.modal')).hide();">
                                        <i class="fas fa-shopping-cart me-2"></i>Agregar al Carrito
                                    </button>
                                    <button class="btn btn-outline-dark w-100">
                                        <i class="fas fa-heart me-2"></i>Agregar a Favoritos
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    const bootstrapModal = new bootstrap.Modal(modal);
    bootstrapModal.show();
    
    // Configurar zoom de imagen
    setupImageZoom();
    
    modal.addEventListener('hidden.bs.modal', () => {
        document.body.removeChild(modal);
    });
}

// Cambiar imagen principal
function changeMainImage(imageSrc, index) {
    const mainImage = document.getElementById('main-product-image');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    if (mainImage) {
        mainImage.src = imageSrc;
    }
    
    // Actualizar thumbnails activos
    thumbnails.forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
    });
}

// Configurar zoom de imagen
function setupImageZoom() {
    const mainImage = document.getElementById('main-product-image');
    const zoomOverlay = document.getElementById('zoom-overlay');
    
    if (!mainImage || !zoomOverlay) return;
    
    let isZoomed = false;
    
    mainImage.addEventListener('click', () => {
        if (!isZoomed) {
            // Activar zoom
            mainImage.style.transform = 'scale(2)';
            mainImage.style.cursor = 'zoom-out';
            zoomOverlay.style.opacity = '0';
            isZoomed = true;
        } else {
            // Desactivar zoom
            mainImage.style.transform = 'scale(1)';
            mainImage.style.cursor = 'zoom-in';
            zoomOverlay.style.opacity = '1';
            isZoomed = false;
        }
    });
    
    // Mostrar overlay al hacer hover
    mainImage.addEventListener('mouseenter', () => {
        if (!isZoomed) {
            zoomOverlay.style.opacity = '1';
        }
    });
    
    mainImage.addEventListener('mouseleave', () => {
        if (!isZoomed) {
            zoomOverlay.style.opacity = '0';
        }
    });
}

// Mostrar notificación
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 100px; right: 20px; z-index: 9999; min-width: 300px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remover después de 3 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

// Animar tarjetas de productos
function animateProductCards() {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease-out';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Animar botón agregar al carrito
function animateAddToCart(productId) {
    const button = document.querySelector(`[onclick="addToCart(${productId})"]`);
    if (button) {
        button.classList.add('pulse');
        setTimeout(() => button.classList.remove('pulse'), 1000);
    }
}

// Inicializar animaciones
function initializeAnimations() {
    // Intersection Observer para animaciones al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);
    
    // Observar elementos
    document.querySelectorAll('.feature-item, .about-image').forEach(el => {
        observer.observe(el);
    });
}

// Configurar scroll suave
function setupSmoothScrolling() {
    // Efecto parallax en hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-section');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// Efectos de hover en productos
document.addEventListener('DOMContentLoaded', function() {
    // Agregar efectos de hover dinámicos
    document.addEventListener('mouseover', function(e) {
        if (e.target.closest('.product-card')) {
            const card = e.target.closest('.product-card');
            card.style.transform = 'translateY(-10px) scale(1.02)';
        }
    });
    
    document.addEventListener('mouseout', function(e) {
        if (e.target.closest('.product-card')) {
            const card = e.target.closest('.product-card');
            card.style.transform = 'translateY(0) scale(1)';
        }
    });
});

// Función para recargar productos (útil para debugging)
function reloadProducts() {
    loadProducts();
}

// Exportar funciones para uso global
window.addToCart = addToCart;
window.viewProduct3D = viewProduct3D;
window.reloadProducts = reloadProducts;
window.products = products; // Hacer productos disponibles globalmente
