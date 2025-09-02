// EJEMPLO: Cómo personalizar productos con tus propias imágenes
// Copia este código y reemplaza el array 'products' en js/main.js

const products = [
    {
        id: 1,
        name: "Mi Gorra Baseball Personalizada",
        description: "Gorra de béisbol con mi diseño exclusivo y materiales premium.",
        price: 35.99,
        // Imagen principal (la que se muestra en la tarjeta del producto)
        image: "images/products/baseball/mi_gorra_frontal.jpg",
        // Array de imágenes para la galería (múltiples ángulos)
        images: [
            "images/products/baseball/mi_gorra_frontal.jpg",    // Vista frontal
            "images/products/baseball/mi_gorra_lateral.jpg",    // Vista lateral
            "images/products/baseball/mi_gorra_posterior.jpg",  // Vista posterior
            "images/products/baseball/mi_gorra_detalle.jpg"     // Vista detalle
        ],
        category: "baseball",
        badge: "Exclusivo"
    },
    {
        id: 2,
        name: "Snapback de Mi Marca",
        description: "Gorra snapback con el logo de mi marca y colores únicos.",
        price: 42.99,
        image: "images/products/snapback/mi_snapback_frontal.jpg",
        images: [
            "images/products/snapback/mi_snapback_frontal.jpg",
            "images/products/snapback/mi_snapback_lateral.jpg",
            "images/products/snapback/mi_snapback_posterior.jpg",
            "images/products/snapback/mi_snapback_detalle.jpg"
        ],
        category: "snapback",
        badge: "Nuevo"
    },
    {
        id: 3,
        name: "Fitted Premium Personalizada",
        description: "Gorra fitted de alta calidad con mi diseño personalizado.",
        price: 49.99,
        image: "images/products/fitted/mi_fitted_frontal.jpg",
        images: [
            "images/products/fitted/mi_fitted_frontal.jpg",
            "images/products/fitted/mi_fitted_lateral.jpg",
            "images/products/fitted/mi_fitted_posterior.jpg",
            "images/products/fitted/mi_fitted_detalle.jpg"
        ],
        category: "fitted",
        badge: "Premium"
    },
    {
        id: 4,
        name: "Bucket Hat Artística",
        description: "Gorra bucket con estampado artístico único y diseño original.",
        price: 32.99,
        image: "images/products/bucket/mi_bucket_frontal.jpg",
        images: [
            "images/products/bucket/mi_bucket_frontal.jpg",
            "images/products/bucket/mi_bucket_lateral.jpg",
            "images/products/bucket/mi_bucket_posterior.jpg",
            "images/products/bucket/mi_bucket_detalle.jpg"
        ],
        category: "bucket",
        badge: "Arte"
    }
    // Puedes agregar más productos siguiendo el mismo patrón
];

// INSTRUCCIONES PARA USAR ESTE ARCHIVO:
// 1. Prepara tus imágenes y colócalas en las carpetas correspondientes
// 2. Reemplaza los nombres de archivo con los nombres reales de tus imágenes
// 3. Copia este array y reemplaza el array 'products' en js/main.js
// 4. Guarda el archivo y recarga la página

// ESTRUCTURA DE CARPETAS NECESARIA:
// images/
// └── products/
//     ├── baseball/
//     │   ├── mi_gorra_frontal.jpg
//     │   ├── mi_gorra_lateral.jpg
//     │   ├── mi_gorra_posterior.jpg
//     │   └── mi_gorra_detalle.jpg
//     ├── snapback/
//     │   ├── mi_snapback_frontal.jpg
//     │   ├── mi_snapback_lateral.jpg
//     │   ├── mi_snapback_posterior.jpg
//     │   └── mi_snapback_detalle.jpg
//     ├── fitted/
//     │   ├── mi_fitted_frontal.jpg
//     │   ├── mi_fitted_lateral.jpg
//     │   ├── mi_fitted_posterior.jpg
//     │   └── mi_fitted_detalle.jpg
//     └── bucket/
//         ├── mi_bucket_frontal.jpg
//         ├── mi_bucket_lateral.jpg
//         ├── mi_bucket_posterior.jpg
//         └── mi_bucket_detalle.jpg

// CONSEJOS:
// - Usa nombres de archivo descriptivos
// - Mantén la misma resolución en todas las imágenes (800x800px recomendado)
// - Usa formato JPG para fotos, PNG para imágenes con transparencia
// - Optimiza las imágenes para web (máximo 2MB por imagen)
// - Mantén la iluminación y fondo consistentes en todas las fotos del mismo producto

