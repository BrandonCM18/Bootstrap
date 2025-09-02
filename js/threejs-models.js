// Gestión de modelos 3D con Three.js
class ThreeJSManager {
    constructor() {
        this.scenes = new Map();
        this.renderers = new Map();
        this.cameras = new Map();
        this.controls = new Map();
        this.hats = new Map();
        this.animationIds = new Map();
        
        this.init();
    }
    
    init() {
        // Configurar geometrías base para diferentes tipos de gorras
        this.setupHatGeometries();
    }
    
    // Configurar geometrías de gorras
    setupHatGeometries() {
        this.geometries = {
            baseball: this.createBaseballHatGeometry(),
            snapback: this.createSnapbackHatGeometry(),
            fitted: this.createFittedHatGeometry(),
            bucket: this.createBucketHatGeometry()
        };
    }
    
    // Crear geometría para gorra de béisbol
    createBaseballHatGeometry() {
        const group = new THREE.Group();
        
        // Visera
        const visorGeometry = new THREE.CylinderGeometry(0.8, 0.6, 0.1, 16, 1, false, 0, Math.PI);
        const visorMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x2c2c2c,
            side: THREE.DoubleSide
        });
        const visor = new THREE.Mesh(visorGeometry, visorMaterial);
        visor.rotation.z = Math.PI / 2;
        visor.position.set(0.4, 0, 0);
        group.add(visor);
        
        // Corona principal
        const crownGeometry = new THREE.SphereGeometry(0.5, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.6);
        const crownMaterial = new THREE.MeshLambertMaterial({ 
            color: 0xffc107,
            side: THREE.DoubleSide
        });
        const crown = new THREE.Mesh(crownGeometry, crownMaterial);
        crown.position.y = 0.1;
        group.add(crown);
        
        // Ajuste posterior
        const backGeometry = new THREE.CylinderGeometry(0.3, 0.4, 0.2, 16);
        const backMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x1a1a1a,
            side: THREE.DoubleSide
        });
        const back = new THREE.Mesh(backGeometry, backMaterial);
        back.position.set(0, -0.1, 0);
        group.add(back);
        
        return group;
    }
    
    // Crear geometría para gorra snapback
    createSnapbackHatGeometry() {
        const group = new THREE.Group();
        
        // Visera más plana
        const visorGeometry = new THREE.BoxGeometry(1.2, 0.1, 0.3);
        const visorMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x2c2c2c,
            side: THREE.DoubleSide
        });
        const visor = new THREE.Mesh(visorGeometry, visorMaterial);
        visor.position.set(0.5, 0, 0);
        group.add(visor);
        
        // Corona más alta
        const crownGeometry = new THREE.CylinderGeometry(0.5, 0.5, 0.4, 16);
        const crownMaterial = new THREE.MeshLambertMaterial({ 
            color: 0xff6b6b,
            side: THREE.DoubleSide
        });
        const crown = new THREE.Mesh(crownGeometry, crownMaterial);
        crown.position.y = 0.2;
        group.add(crown);
        
        // Ajuste con botones
        const snapGeometry = new THREE.CylinderGeometry(0.3, 0.35, 0.15, 16);
        const snapMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x1a1a1a,
            side: THREE.DoubleSide
        });
        const snap = new THREE.Mesh(snapGeometry, snapMaterial);
        snap.position.set(0, -0.1, 0);
        group.add(snap);
        
        return group;
    }
    
    // Crear geometría para gorra fitted
    createFittedHatGeometry() {
        const group = new THREE.Group();
        
        // Visera curva
        const visorGeometry = new THREE.CylinderGeometry(0.7, 0.5, 0.08, 16, 1, false, 0, Math.PI);
        const visorMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x2c2c2c,
            side: THREE.DoubleSide
        });
        const visor = new THREE.Mesh(visorGeometry, visorMaterial);
        visor.rotation.z = Math.PI / 2;
        visor.position.set(0.35, 0, 0);
        group.add(visor);
        
        // Corona ajustada
        const crownGeometry = new THREE.SphereGeometry(0.45, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.7);
        const crownMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x4ecdc4,
            side: THREE.DoubleSide
        });
        const crown = new THREE.Mesh(crownGeometry, crownMaterial);
        crown.position.y = 0.05;
        group.add(crown);
        
        // Banda interior
        const bandGeometry = new THREE.CylinderGeometry(0.4, 0.42, 0.1, 16);
        const bandMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x1a1a1a,
            side: THREE.DoubleSide
        });
        const band = new THREE.Mesh(bandGeometry, bandMaterial);
        band.position.set(0, -0.15, 0);
        group.add(band);
        
        return group;
    }
    
    // Crear geometría para bucket hat
    createBucketHatGeometry() {
        const group = new THREE.Group();
        
        // Corona amplia
        const crownGeometry = new THREE.CylinderGeometry(0.6, 0.4, 0.3, 16);
        const crownMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x95e1d3,
            side: THREE.DoubleSide
        });
        const crown = new THREE.Mesh(crownGeometry, crownMaterial);
        crown.position.y = 0.15;
        group.add(crown);
        
        // Ala amplia
        const brimGeometry = new THREE.CylinderGeometry(0.8, 0.6, 0.05, 16);
        const brimMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x95e1d3,
            side: THREE.DoubleSide
        });
        const brim = new THREE.Mesh(brimGeometry, brimMaterial);
        brim.position.y = -0.1;
        group.add(brim);
        
        return group;
    }
    
    // Crear escena 3D para un contenedor
    createScene(containerId, product) {
        const container = document.getElementById(containerId);
        if (!container) return null;
        
        // Limpiar contenedor
        container.innerHTML = '';
        
        // Crear escena
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xf8f9fa);
        
        // Crear cámara
        const camera = new THREE.PerspectiveCamera(
            75, 
            container.clientWidth / container.clientHeight, 
            0.1, 
            1000
        );
        camera.position.set(0, 0, 2);
        
        // Crear renderer
        const renderer = new THREE.WebGLRenderer({ 
            antialias: true,
            alpha: true
        });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        container.appendChild(renderer.domElement);
        
        // Crear luces
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 5, 5);
        directionalLight.castShadow = true;
        scene.add(directionalLight);
        
        // Crear gorra
        const hatGeometry = this.geometries[product.category] || this.geometries.baseball;
        const hat = hatGeometry.clone();
        
        // Aplicar colores según el producto
        this.applyHatColors(hat, product);
        
        // Agregar sombras
        hat.traverse((child) => {
            if (child.isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;
            }
        });
        
        scene.add(hat);
        
        // Configurar controles de mouse
        this.setupMouseControls(container, camera, hat);
        
        // Guardar referencias
        this.scenes.set(containerId, scene);
        this.renderers.set(containerId, renderer);
        this.cameras.set(containerId, camera);
        this.hats.set(containerId, hat);
        
        // Iniciar animación
        this.animate(containerId);
        
        return { scene, camera, renderer, hat };
    }
    
    // Aplicar colores a la gorra según el producto
    applyHatColors(hat, product) {
        const colors = {
            1: 0xffc107, // Amarillo
            2: 0xff6b6b, // Rojo
            3: 0x4ecdc4, // Turquesa
            4: 0x95e1d3, // Verde menta
            5: 0xffc107, // Amarillo
            6: 0xff6b6b, // Rojo
            7: 0x4ecdc4, // Turquesa
            8: 0x95e1d3  // Verde menta
        };
        
        const color = colors[product.id] || 0xffc107;
        
        hat.traverse((child) => {
            if (child.isMesh && child.material.color) {
                // Mantener viseras y bandas en colores oscuros
                if (child.material.color.getHex() === 0x2c2c2c || 
                    child.material.color.getHex() === 0x1a1a1a) {
                    return; // No cambiar color
                }
                child.material.color.setHex(color);
            }
        });
    }
    
    // Configurar controles de mouse
    setupMouseControls(container, camera, hat) {
        let isMouseDown = false;
        let mouseX = 0;
        let mouseY = 0;
        let rotationX = 0;
        let rotationY = 0;
        
        container.addEventListener('mousedown', (e) => {
            isMouseDown = true;
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        container.addEventListener('mouseup', () => {
            isMouseDown = false;
        });
        
        container.addEventListener('mousemove', (e) => {
            if (!isMouseDown) return;
            
            const deltaX = e.clientX - mouseX;
            const deltaY = e.clientY - mouseY;
            
            rotationY += deltaX * 0.01;
            rotationX += deltaY * 0.01;
            
            hat.rotation.y = rotationY;
            hat.rotation.x = rotationX;
            
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        // Zoom con scroll
        container.addEventListener('wheel', (e) => {
            e.preventDefault();
            const delta = e.deltaY * 0.001;
            camera.position.z += delta;
            camera.position.z = Math.max(1, Math.min(5, camera.position.z));
        });
        
        // Rotación automática cuando no hay interacción
        let autoRotate = true;
        let lastInteraction = Date.now();
        
        container.addEventListener('mousedown', () => {
            autoRotate = false;
            lastInteraction = Date.now();
        });
        
        container.addEventListener('mouseup', () => {
            setTimeout(() => {
                if (Date.now() - lastInteraction > 2000) {
                    autoRotate = true;
                }
            }, 2000);
        });
        
        // Guardar referencia para animación automática
        hat.userData = { autoRotate, rotationX, rotationY };
    }
    
    // Animación de la escena
    animate(containerId) {
        const scene = this.scenes.get(containerId);
        const renderer = this.renderers.get(containerId);
        const camera = this.cameras.get(containerId);
        const hat = this.hats.get(containerId);
        
        if (!scene || !renderer || !camera || !hat) return;
        
        const animate = () => {
            const animationId = requestAnimationFrame(animate);
            this.animationIds.set(containerId, animationId);
            
            // Rotación automática
            if (hat.userData && hat.userData.autoRotate) {
                hat.rotation.y += 0.01;
            }
            
            // Efecto de flotación
            hat.position.y = Math.sin(Date.now() * 0.001) * 0.1;
            
            renderer.render(scene, camera);
        };
        
        animate();
    }
    
    // Limpiar escena
    disposeScene(containerId) {
        const animationId = this.animationIds.get(containerId);
        if (animationId) {
            cancelAnimationFrame(animationId);
            this.animationIds.delete(containerId);
        }
        
        const renderer = this.renderers.get(containerId);
        if (renderer) {
            renderer.dispose();
            this.renderers.delete(containerId);
        }
        
        const scene = this.scenes.get(containerId);
        if (scene) {
            scene.clear();
            this.scenes.delete(containerId);
        }
        
        this.cameras.delete(containerId);
        this.hats.delete(containerId);
    }
    
    // Redimensionar escena
    resizeScene(containerId) {
        const renderer = this.renderers.get(containerId);
        const camera = this.cameras.get(containerId);
        const container = document.getElementById(containerId);
        
        if (!renderer || !camera || !container) return;
        
        const width = container.clientWidth;
        const height = container.clientHeight;
        
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    }
    
    // Crear vista 3D para producto específico
    showProduct3D(productId) {
        const product = window.products.find(p => p.id === productId);
        if (!product) return;
        
        // Crear modal 3D
        const modal3D = document.createElement('div');
        modal3D.className = 'modal fade';
        modal3D.innerHTML = `
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">
                            <i class="fas fa-cube me-2"></i>${product.name} - Vista 3D
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body text-center">
                        <div id="product-3d-view-${productId}" style="height: 500px; width: 100%; border-radius: 12px; background: linear-gradient(45deg, #f8f9fa, #e9ecef);"></div>
                        <div class="mt-3">
                            <p class="text-muted mb-2">
                                <i class="fas fa-mouse me-2"></i>Arrastra para rotar
                            </p>
                            <p class="text-muted mb-0">
                                <i class="fas fa-arrows-alt-v me-2"></i>Scroll para zoom
                            </p>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                            <i class="fas fa-times me-2"></i>Cerrar
                        </button>
                        <button type="button" class="btn btn-warning" onclick="addToCart(${product.id}); bootstrap.Modal.getInstance(document.querySelector('.modal')).hide();">
                            <i class="fas fa-shopping-cart me-2"></i>Agregar al Carrito
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal3D);
        const modal = new bootstrap.Modal(modal3D);
        
        // Crear escena 3D cuando el modal se muestre
        modal3D.addEventListener('shown.bs.modal', () => {
            setTimeout(() => {
                this.createScene(`product-3d-view-${productId}`, product);
            }, 100);
        });
        
        // Limpiar cuando se cierre
        modal3D.addEventListener('hidden.bs.modal', () => {
            this.disposeScene(`product-3d-view-${productId}`);
            document.body.removeChild(modal3D);
        });
        
        modal.show();
    }
}

// Inicializar ThreeJSManager
let threeJSManager;

document.addEventListener('DOMContentLoaded', () => {
    // Esperar a que Three.js esté cargado
    if (typeof THREE !== 'undefined') {
        threeJSManager = new ThreeJSManager();
        window.threeJSManager = threeJSManager;
        
        // Crear gorra 3D para el hero
        setTimeout(() => {
            createHero3DHat();
        }, 500);
    } else {
        // Reintentar si Three.js no está cargado
        setTimeout(() => {
            if (typeof THREE !== 'undefined') {
                threeJSManager = new ThreeJSManager();
                window.threeJSManager = threeJSManager;
                
                // Crear gorra 3D para el hero
                setTimeout(() => {
                    createHero3DHat();
                }, 500);
            }
        }, 1000);
    }
});

// Crear gorra 3D para el hero
function createHero3DHat() {
    const heroContainer = document.getElementById('hero-3d-hat');
    if (!heroContainer || !window.threeJSManager) return;
    
    // Limpiar contenido CSS existente
    heroContainer.innerHTML = '';
    heroContainer.style.background = 'transparent';
    
    // Crear escena 3D para el hero
    const scene = new THREE.Scene();
    scene.background = null; // Transparente
    
    // Crear cámara
    const camera = new THREE.PerspectiveCamera(
        75, 
        heroContainer.clientWidth / heroContainer.clientHeight, 
        0.1, 
        1000
    );
    camera.position.set(0, 0, 2);
    
    // Crear renderer
    const renderer = new THREE.WebGLRenderer({ 
        antialias: true,
        alpha: true
    });
    renderer.setSize(heroContainer.clientWidth, heroContainer.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    heroContainer.appendChild(renderer.domElement);
    
    // Crear luces
    const ambientLight = new THREE.AmbientLight(0x404040, 0.8);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 5, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);
    
    // Crear gorra especial para el hero
    const hatGroup = new THREE.Group();
    
    // Visera
    const visorGeometry = new THREE.CylinderGeometry(0.8, 0.6, 0.1, 16, 1, false, 0, Math.PI);
    const visorMaterial = new THREE.MeshLambertMaterial({ 
        color: 0x2c2c2c,
        side: THREE.DoubleSide
    });
    const visor = new THREE.Mesh(visorGeometry, visorMaterial);
    visor.rotation.z = Math.PI / 2;
    visor.position.set(0.4, 0, 0);
    hatGroup.add(visor);
    
    // Corona principal con gradiente
    const crownGeometry = new THREE.SphereGeometry(0.5, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.6);
    const crownMaterial = new THREE.MeshLambertMaterial({ 
        color: 0xffc107,
        side: THREE.DoubleSide
    });
    const crown = new THREE.Mesh(crownGeometry, crownMaterial);
    crown.position.y = 0.1;
    hatGroup.add(crown);
    
    // Ajuste posterior
    const backGeometry = new THREE.CylinderGeometry(0.3, 0.4, 0.2, 16);
    const backMaterial = new THREE.MeshLambertMaterial({ 
        color: 0x1a1a1a,
        side: THREE.DoubleSide
    });
    const back = new THREE.Mesh(backGeometry, backMaterial);
    back.position.set(0, -0.1, 0);
    hatGroup.add(back);
    
    // Agregar sombras
    hatGroup.traverse((child) => {
        if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
        }
    });
    
    scene.add(hatGroup);
    
    // Animación del hero
    function animateHero() {
        requestAnimationFrame(animateHero);
        
        // Rotación automática
        hatGroup.rotation.y += 0.01;
        
        // Efecto de flotación
        hatGroup.position.y = Math.sin(Date.now() * 0.001) * 0.1;
        
        // Efecto de escala pulsante
        const scale = 1 + Math.sin(Date.now() * 0.002) * 0.05;
        hatGroup.scale.set(scale, scale, scale);
        
        renderer.render(scene, camera);
    }
    
    animateHero();
    
    // Interacción con mouse para el hero
    let isMouseDown = false;
    let mouseX = 0;
    let mouseY = 0;
    let rotationX = 0;
    let rotationY = 0;
    
    heroContainer.addEventListener('mousedown', (e) => {
        isMouseDown = true;
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    heroContainer.addEventListener('mouseup', () => {
        isMouseDown = false;
    });
    
    heroContainer.addEventListener('mousemove', (e) => {
        if (!isMouseDown) return;
        
        const deltaX = e.clientX - mouseX;
        const deltaY = e.clientY - mouseY;
        
        rotationY += deltaX * 0.01;
        rotationX += deltaY * 0.01;
        
        hatGroup.rotation.y = rotationY;
        hatGroup.rotation.x = rotationX;
        
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Guardar referencias para limpieza
    window.heroScene = { scene, camera, renderer, hatGroup };
}

// Exportar para uso global
window.ThreeJSManager = ThreeJSManager;
window.threeJSManager = threeJSManager;
