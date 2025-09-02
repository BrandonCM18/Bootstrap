// Gestión avanzada del carrito de compras
class CartManager {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('cart')) || [];
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.updateCartDisplay();
        this.setupCartAnimations();
    }
    
    // Agregar producto al carrito
    addToCart(productId, quantity = 1) {
        const product = this.getProductById(productId);
        if (!product) return false;
        
        const existingItem = this.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                ...product,
                quantity: quantity,
                addedAt: new Date().toISOString()
            });
        }
        
        this.saveCart();
        this.updateCartDisplay();
        this.showAddToCartAnimation(product);
        this.showNotification(`${product.name} agregado al carrito`, 'success');
        
        return true;
    }
    
    // Remover producto del carrito
    removeFromCart(productId) {
        const initialLength = this.cart.length;
        this.cart = this.cart.filter(item => item.id !== productId);
        
        if (this.cart.length < initialLength) {
            this.saveCart();
            this.updateCartDisplay();
            this.showNotification('Producto removido del carrito', 'info');
            return true;
        }
        
        return false;
    }
    
    // Actualizar cantidad de un producto
    updateQuantity(productId, newQuantity) {
        const item = this.cart.find(item => item.id === productId);
        if (!item) return false;
        
        if (newQuantity <= 0) {
            return this.removeFromCart(productId);
        }
        
        item.quantity = newQuantity;
        this.saveCart();
        this.updateCartDisplay();
        
        return true;
    }
    
    // Limpiar carrito
    clearCart() {
        this.cart = [];
        this.saveCart();
        this.updateCartDisplay();
        this.showNotification('Carrito vaciado', 'info');
    }
    
    // Obtener producto por ID
    getProductById(productId) {
        // Esta función debería obtener el producto de la base de datos
        // Por ahora, usamos los datos del main.js
        return window.products ? window.products.find(p => p.id === productId) : null;
    }
    
    // Guardar carrito en localStorage
    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
        this.updateCartBadge();
    }
    
    // Actualizar badge del carrito
    updateCartBadge() {
        const badge = document.getElementById('cart-badge');
        if (!badge) return;
        
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
        
        // Animación del badge
        if (totalItems > 0) {
            badge.classList.add('pulse');
            setTimeout(() => badge.classList.remove('pulse'), 1000);
        }
        
        // Mostrar/ocultar badge
        badge.style.display = totalItems > 0 ? 'block' : 'none';
    }
    
    // Función pública para actualizar badge desde otros archivos
    refreshCartBadge() {
        this.updateCartBadge();
    }
    
    // Actualizar display del carrito
    updateCartDisplay() {
        const cartItems = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');
        const checkoutBtn = document.getElementById('checkout-btn');
        
        if (!cartItems || !cartTotal) return;
        
        if (this.cart.length === 0) {
            this.showEmptyCart(cartItems);
            cartTotal.textContent = '$0.00';
            if (checkoutBtn) checkoutBtn.disabled = true;
            return;
        }
        
        this.renderCartItems(cartItems);
        this.updateCartTotal(cartTotal);
        if (checkoutBtn) checkoutBtn.disabled = false;
    }
    
    // Mostrar carrito vacío
    showEmptyCart(container) {
        container.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-shopping-cart text-muted" style="font-size: 4rem; opacity: 0.3;"></i>
                <h5 class="mt-3 text-muted">Tu carrito está vacío</h5>
                <p class="text-muted mb-4">Agrega algunos productos para comenzar tu compra</p>
                <button class="btn btn-warning" data-bs-dismiss="modal">
                    <i class="fas fa-shopping-bag me-2"></i>Ver Catálogo
                </button>
            </div>
        `;
    }
    
    // Renderizar items del carrito
    renderCartItems(container) {
        container.innerHTML = '';
        
        this.cart.forEach((item, index) => {
            const cartItem = this.createCartItemElement(item, index);
            container.appendChild(cartItem);
        });
    }
    
    // Crear elemento de item del carrito
    createCartItemElement(item, index) {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.style.animationDelay = `${index * 0.1}s`;
        
        const itemTotal = item.price * item.quantity;
        
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-category text-muted small">${this.getCategoryName(item.category)}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)} c/u</div>
                <div class="cart-item-total fw-bold text-warning">Total: $${itemTotal.toFixed(2)}</div>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-controls mb-2">
                    <button class="quantity-btn" onclick="cartManager.updateQuantity(${item.id}, ${item.quantity - 1})" 
                            ${item.quantity <= 1 ? 'disabled' : ''}>
                        <i class="fas fa-minus"></i>
                    </button>
                    <input type="number" class="quantity-input" value="${item.quantity}" 
                           min="1" max="99" onchange="cartManager.updateQuantity(${item.id}, this.value)">
                    <button class="quantity-btn" onclick="cartManager.updateQuantity(${item.id}, ${item.quantity + 1})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <button class="remove-item" onclick="cartManager.removeFromCart(${item.id})" title="Eliminar">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        
        return cartItem;
    }
    
    // Obtener nombre de categoría
    getCategoryName(category) {
        const categories = {
            'baseball': 'Baseball',
            'snapback': 'Snapback',
            'fitted': 'Fitted',
            'bucket': 'Bucket Hat'
        };
        return categories[category] || category;
    }
    
    // Actualizar total del carrito
    updateCartTotal(element) {
        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        element.textContent = `$${total.toFixed(2)}`;
        
        // Animación del total
        element.classList.add('pulse');
        setTimeout(() => element.classList.remove('pulse'), 500);
    }
    
    // Mostrar carrito
    showCart() {
        const modalElement = document.getElementById('cartModal');
        if (!modalElement) return;
        
        this.updateCartDisplay();
        const modal = new bootstrap.Modal(modalElement, {
            backdrop: true,
            keyboard: true,
            focus: true
        });
        modal.show();
    }
    
    // Procesar compra
    async processCheckout() {
        if (this.cart.length === 0) {
            this.showNotification('Tu carrito está vacío', 'warning');
            return false;
        }
        
        const checkoutBtn = document.getElementById('checkout-btn');
        if (checkoutBtn) {
            this.setButtonLoading(checkoutBtn, 'Procesando...');
        }
        
        try {
            // Simular procesamiento de pago
            await this.simulatePayment();
            
            // Crear orden
            const order = this.createOrder();
            
            // Limpiar carrito
            this.clearCart();
            
            // Mostrar confirmación
            this.showOrderConfirmation(order);
            
            return true;
        } catch (error) {
            this.showNotification('Error al procesar el pago', 'danger');
            if (checkoutBtn) {
                this.setButtonLoading(checkoutBtn, 'Proceder al Pago', false);
            }
            return false;
        }
    }
    
    // Simular procesamiento de pago
    simulatePayment() {
        return new Promise((resolve) => {
            setTimeout(resolve, 2000);
        });
    }
    
    // Crear orden
    createOrder() {
        const order = {
            id: this.generateOrderId(),
            items: [...this.cart],
            total: this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            date: new Date().toISOString(),
            status: 'confirmed'
        };
        
        // Guardar orden en localStorage
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));
        
        return order;
    }
    
    // Generar ID de orden
    generateOrderId() {
        return 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    }
    
    // Mostrar confirmación de orden
    showOrderConfirmation(order) {
        // Cerrar modal del carrito
        const cartModalElement = document.getElementById('cartModal');
        const cartModal = bootstrap.Modal.getInstance(cartModalElement);
        if (cartModal) {
            cartModal.hide();
        }
        
        // Mostrar modal de confirmación después de un pequeño delay
        setTimeout(() => {
            const checkoutModalElement = document.getElementById('checkoutModal');
            if (checkoutModalElement) {
                this.updateCheckoutModal(order);
                const checkoutModal = new bootstrap.Modal(checkoutModalElement, {
                    backdrop: true,
                    keyboard: true,
                    focus: true
                });
                checkoutModal.show();
            }
        }, 300);
        
        this.showNotification('¡Compra realizada con éxito!', 'success');
    }
    
    // Actualizar modal de checkout
    updateCheckoutModal(order) {
        const modalBody = document.querySelector('#checkoutModal .modal-body');
        if (modalBody) {
            modalBody.innerHTML = `
                <div class="text-center">
                    <i class="fas fa-gift text-success" style="font-size: 4rem;"></i>
                    <h4 class="mt-3">¡Gracias por tu compra!</h4>
                    <p class="lead">Tu pedido #${order.id} está siendo procesado</p>
                    <div class="order-summary mt-4 p-3 bg-light rounded">
                        <h6>Resumen del pedido:</h6>
                        <p class="mb-1">${order.items.length} producto(s)</p>
                        <p class="mb-0 fw-bold">Total: $${order.total.toFixed(2)}</p>
                    </div>
                    <p class="text-muted mt-3">Recibirás un email de confirmación en breve.</p>
                </div>
            `;
        }
    }
    
    // Configurar botón de carga
    setButtonLoading(button, text, loading = true) {
        if (loading) {
            button.innerHTML = `<i class="fas fa-spinner fa-spin me-2"></i>${text}`;
            button.disabled = true;
        } else {
            button.innerHTML = `<i class="fas fa-credit-card me-2"></i>${text}`;
            button.disabled = false;
        }
    }
    
    // Configurar event listeners
    setupEventListeners() {
        // Link del carrito
        const cartLink = document.getElementById('cart-link');
        if (cartLink) {
            cartLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.showCart();
            });
        }
        
        // Botón de checkout
        const checkoutBtn = document.getElementById('checkout-btn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                this.processCheckout();
            });
        }
        
        // Botón de limpiar carrito
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('clear-cart')) {
                this.clearCart();
            }
        });
        
        // Limpiar event listeners de modales para evitar conflictos
        this.setupModalCleanup();
    }
    
    // Configurar limpieza de modales
    setupModalCleanup() {
        const cartModal = document.getElementById('cartModal');
        if (cartModal) {
            cartModal.addEventListener('hidden.bs.modal', () => {
                // Limpiar cualquier estado que pueda causar problemas
                document.body.style.overflow = '';
                document.body.style.paddingRight = '';
            });
        }
        
        const checkoutModal = document.getElementById('checkoutModal');
        if (checkoutModal) {
            checkoutModal.addEventListener('hidden.bs.modal', () => {
                // Limpiar estado después de cerrar modal de checkout
                document.body.style.overflow = '';
                document.body.style.paddingRight = '';
            });
        }
    }
    
    // Configurar animaciones del carrito
    setupCartAnimations() {
        // Animación de entrada para items del carrito
        this.setupCartItemAnimations();
        
        // Animación de hover para controles
        this.setupCartControlAnimations();
    }
    
    setupCartItemAnimations() {
        // Los items se animan cuando se agregan al carrito
        document.addEventListener('DOMContentLoaded', () => {
            const cartItems = document.querySelectorAll('.cart-item');
            cartItems.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateX(30px)';
                
                setTimeout(() => {
                    item.style.transition = 'all 0.3s ease-out';
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                }, index * 100);
            });
        });
    }
    
    setupCartControlAnimations() {
        // Animaciones para botones de cantidad
        document.addEventListener('click', (e) => {
            if (e.target.closest('.quantity-btn')) {
                const btn = e.target.closest('.quantity-btn');
                btn.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    btn.style.transform = 'scale(1)';
                }, 150);
            }
        });
    }
    
    // Mostrar animación de agregar al carrito
    showAddToCartAnimation(product) {
        // Crear elemento de animación
        const animation = document.createElement('div');
        animation.className = 'add-to-cart-animation';
        animation.innerHTML = `
            <div class="animation-content">
                <i class="fas fa-check-circle text-success"></i>
                <span>${product.name}</span>
            </div>
        `;
        
        animation.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 1rem 2rem;
            border-radius: 12px;
            z-index: 9999;
            animation: addToCartAnimation 2s ease-out forwards;
        `;
        
        document.body.appendChild(animation);
        
        setTimeout(() => {
            animation.remove();
        }, 2000);
    }
    
    // Mostrar notificación
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
        notification.style.cssText = 'top: 100px; right: 20px; z-index: 9999; min-width: 300px;';
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }
    
    // Obtener estadísticas del carrito
    getCartStats() {
        return {
            totalItems: this.cart.reduce((sum, item) => sum + item.quantity, 0),
            totalValue: this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            uniqueItems: this.cart.length,
            categories: [...new Set(this.cart.map(item => item.category))]
        };
    }
    
    // Exportar carrito
    exportCart() {
        const data = {
            cart: this.cart,
            stats: this.getCartStats(),
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cart-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
}

// CSS adicional para animaciones del carrito
const cartAnimationCSS = `
    @keyframes addToCartAnimation {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
        }
        20% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.1);
        }
        80% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
    }
    
    .cart-item {
        transition: all 0.3s ease-out;
    }
    
    .cart-item:hover {
        background-color: rgba(0, 0, 0, 0.02);
        transform: translateX(5px);
    }
    
    .quantity-btn {
        transition: all 0.2s ease-out;
    }
    
    .quantity-btn:hover {
        background-color: var(--accent-color);
        color: var(--primary-color);
        transform: scale(1.1);
    }
    
    .quantity-btn:active {
        transform: scale(0.95);
    }
    
    .remove-item {
        transition: all 0.2s ease-out;
    }
    
    .remove-item:hover {
        color: #c82333;
        transform: scale(1.2);
    }
    
    .cart-item-image {
        transition: all 0.3s ease-out;
    }
    
    .cart-item:hover .cart-item-image {
        transform: scale(1.1);
    }
`;

// Agregar CSS al documento
const cartStyle = document.createElement('style');
cartStyle.textContent = cartAnimationCSS;
document.head.appendChild(cartStyle);

// Inicializar CartManager
let cartManager;

document.addEventListener('DOMContentLoaded', () => {
    // Esperar un poco para asegurar que todos los elementos estén cargados
    setTimeout(() => {
        cartManager = new CartManager();
        window.cartManager = cartManager; // Hacer disponible globalmente
    }, 100);
});

// Exportar para uso global
window.CartManager = CartManager;
window.cartManager = cartManager;
