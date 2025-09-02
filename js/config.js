// Configuración de imágenes para CapStore
// Cambia esta configuración para usar tus propias imágenes

const IMAGE_CONFIG = {
    // Cambia a 'local' para usar tus propias imágenes
    // Cambia a 'unsplash' para usar imágenes de ejemplo
    mode: 'unsplash', // 'local' o 'unsplash'
    
    // Configuración para imágenes locales
    local: {
        basePath: 'images/products/',
        extensions: ['.jpg', '.jpeg', '.png', '.webp'],
        // Estructura de carpetas por categoría
        categories: {
            baseball: 'baseball/',
            snapback: 'snapback/',
            fitted: 'fitted/',
            bucket: 'bucket/'
        }
    },
    
    // Configuración para imágenes de Unsplash (ejemplo)
    unsplash: {
        baseUrl: 'https://images.unsplash.com/',
        // IDs de imágenes específicas para cada producto
        imageIds: {
            baseball: 'photo-1588850561407-ed78c282e89b',
            snapback: 'photo-1521369909029-2afed882baee',
            fitted: 'photo-1553062407-98eeb64c6a62',
            bucket: 'photo-1578662996442-48f60103fc96'
        }
    }
};

// Función para generar URLs de imágenes según la configuración
function getImageUrl(category, imageType = 'main', index = 0) {
    if (IMAGE_CONFIG.mode === 'local') {
        return getLocalImageUrl(category, imageType, index);
    } else {
        return getUnsplashImageUrl(category, imageType, index);
    }
}

// Generar URL para imagen local
function getLocalImageUrl(category, imageType, index) {
    const basePath = IMAGE_CONFIG.local.basePath;
    const categoryPath = IMAGE_CONFIG.local.categories[category];
    
    const imageTypes = {
        main: 'frontal',
        gallery: ['frontal', 'lateral', 'posterior', 'detalle']
    };
    
    if (imageType === 'main') {
        return `${basePath}${categoryPath}${imageTypes.main}.jpg`;
    } else {
        const type = imageTypes.gallery[index] || 'frontal';
        return `${basePath}${categoryPath}${type}.jpg`;
    }
}

// Generar URL para imagen de Unsplash
function getUnsplashImageUrl(category, imageType, index) {
    const baseUrl = IMAGE_CONFIG.unsplash.baseUrl;
    const imageId = IMAGE_CONFIG.unsplash.imageIds[category];
    
    const flips = ['', '&flip=h', '&flip=v', '&flip=both'];
    const flip = flips[index] || '';
    
    if (imageType === 'main') {
        return `${baseUrl}${imageId}?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80`;
    } else {
        return `${baseUrl}${imageId}?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80${flip}`;
    }
}

// Función para cambiar el modo de imágenes
function setImageMode(mode) {
    if (mode === 'local' || mode === 'unsplash') {
        IMAGE_CONFIG.mode = mode;
        console.log(`Modo de imágenes cambiado a: ${mode}`);
        
        // Recargar productos si la página ya está cargada
        if (typeof loadProducts === 'function') {
            loadProducts();
        }
    } else {
        console.error('Modo inválido. Usa "local" o "unsplash"');
    }
}

// Función para verificar si las imágenes locales existen
async function checkLocalImages() {
    const categories = Object.keys(IMAGE_CONFIG.local.categories);
    const results = {};
    
    for (const category of categories) {
        results[category] = {};
        const categoryPath = IMAGE_CONFIG.local.categories[category];
        
        for (let i = 0; i < 4; i++) {
            const imageUrl = getLocalImageUrl(category, 'gallery', i);
            try {
                const response = await fetch(imageUrl, { method: 'HEAD' });
                results[category][i] = response.ok;
            } catch (error) {
                results[category][i] = false;
            }
        }
    }
    
    return results;
}

// Función para mostrar el estado de las imágenes
function showImageStatus() {
    if (IMAGE_CONFIG.mode === 'local') {
        checkLocalImages().then(results => {
            console.log('Estado de imágenes locales:', results);
            
            // Mostrar advertencias para imágenes faltantes
            Object.keys(results).forEach(category => {
                Object.keys(results[category]).forEach(index => {
                    if (!results[category][index]) {
                        console.warn(`Imagen faltante: ${category} - índice ${index}`);
                    }
                });
            });
        });
    } else {
        console.log('Usando imágenes de Unsplash (modo ejemplo)');
    }
}

// Exportar configuración para uso global
window.IMAGE_CONFIG = IMAGE_CONFIG;
window.getImageUrl = getImageUrl;
window.setImageMode = setImageMode;
window.checkLocalImages = checkLocalImages;
window.showImageStatus = showImageStatus;

// Mostrar estado al cargar
document.addEventListener('DOMContentLoaded', () => {
    console.log('Configuración de imágenes cargada');
    console.log('Modo actual:', IMAGE_CONFIG.mode);
    console.log('Para cambiar a imágenes locales, usa: setImageMode("local")');
    console.log('Para verificar imágenes locales, usa: showImageStatus()');
});

