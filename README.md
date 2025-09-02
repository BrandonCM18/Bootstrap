# 🧢 CapStore - Tienda de Gorras Premium

Una página web responsiva y moderna para una tienda de gorras que simula un e-commerce completo, con animaciones fluidas y una experiencia de usuario inmersiva.

## 🎯 Características Principales

### ✨ Diseño y UX
- **Diseño Responsivo**: Optimizado para móviles, tablets y desktop
- **Animaciones Fluidas**: Transiciones suaves y efectos 3D
- **Interfaz Moderna**: Diseño minimalista con colores vibrantes
- **Navegación Intuitiva**: Menú fijo con scroll suave

### 🛍️ Funcionalidades del E-commerce
- **Catálogo de Productos**: 8 gorras diferentes con filtros por categoría
- **Carrito de Compras**: Gestión completa con localStorage
- **Flujo de Compra**: Simulación completa desde selección hasta confirmación
- **Vista 3D**: Visualización interactiva de productos
- **Filtros Inteligentes**: Por tipo de gorra (Baseball, Snapback, Fitted, Bucket)

### 🎨 Animaciones y Efectos
- **Partículas Flotantes**: Efecto visual en el hero
- **Galería de Imágenes**: Múltiples ángulos de cada producto
- **Zoom Interactivo**: Ampliación de imágenes para ver detalles
- **Hover Effects**: Efectos de inclinación en tarjetas de productos
- **Transiciones Suaves**: Animaciones CSS avanzadas
- **Efectos de Carga**: Indicadores visuales durante procesos

## 🚀 Tecnologías Utilizadas

### Frontend
- **HTML5**: Estructura semántica
- **CSS3**: Animaciones, transiciones y efectos 3D
- **JavaScript ES6+**: Funcionalidad interactiva
- **Bootstrap 5.3**: Framework responsivo
- **Font Awesome 6.4**: Iconografía
- **Google Fonts**: Tipografía Inter

### Librerías y APIs
- **Three.js**: Animaciones 3D (preparado para implementación)
- **LocalStorage**: Persistencia del carrito
- **Intersection Observer**: Animaciones al hacer scroll

## 📁 Estructura del Proyecto

```
Bootstrap/
├── index.html              # Página principal
├── css/
│   └── styles.css          # Estilos personalizados
├── js/
│   ├── main.js            # Lógica principal
│   ├── cart.js            # Gestión del carrito
│   ├── animations.js      # Animaciones avanzadas
│   └── threejs-models.js  # Modelos 3D con Three.js
├── images/                # Imágenes del proyecto
└── README.md             # Documentación
```

## 🎨 Paleta de Colores

- **Primario**: Negro (#000000)
- **Secundario**: Blanco (#ffffff)
- **Acento**: Amarillo (#ffc107)
- **Texto Oscuro**: Gris oscuro (#333333)
- **Texto Claro**: Gris medio (#666666)

## 🛠️ Instalación y Uso

### Requisitos
- Navegador web moderno
- Servidor web local (opcional)

### Instalación
1. Clona o descarga el proyecto
2. Abre `index.html` en tu navegador
3. ¡Disfruta explorando la tienda!

### Archivos de Demostración
- **`index.html`**: Tienda principal completa
- **`demo.html`**: Demostración general de funcionalidades
- **`demo-3d.html`**: Demostración específica de modelos 3D

### Para Desarrollo
```bash
# Si tienes Python instalado
python -m http.server 8000

# Si tienes Node.js instalado
npx serve .

# O simplemente abre index.html directamente
```

## 📱 Responsive Design

El sitio está optimizado para:
- **Móviles**: 320px - 768px
- **Tablets**: 768px - 1024px
- **Desktop**: 1024px+

### Breakpoints Bootstrap
- `xs`: < 576px
- `sm`: ≥ 576px
- `md`: ≥ 768px
- `lg`: ≥ 992px
- `xl`: ≥ 1200px

## 🎯 Funcionalidades Detalladas

### Catálogo de Productos
- **8 Productos**: Diferentes tipos de gorras
- **Filtros**: Por categoría (Todas, Baseball, Snapback, Fitted, Bucket)
- **Badges**: Etiquetas especiales (Popular, Nuevo, Premium, etc.)
- **Precios**: Formato monetario con decimales

### Carrito de Compras
- **Agregar Productos**: Con animaciones de confirmación
- **Modificar Cantidades**: Botones +/- y input directo
- **Remover Items**: Con confirmación visual
- **Persistencia**: Guardado en localStorage
- **Cálculo Automático**: Total actualizado en tiempo real

### Flujo de Compra
1. **Selección**: Agregar productos al carrito
2. **Revisión**: Ver carrito con detalles
3. **Confirmación**: Procesar compra simulada
4. **Éxito**: Mensaje de confirmación con detalles

### Galería de Imágenes
- **Múltiples Ángulos**: 4 vistas diferentes de cada gorra
- **Zoom Interactivo**: Ampliación 2x al hacer clic
- **Thumbnails**: Navegación rápida entre imágenes
- **Responsive**: Adaptado para móviles y desktop
- **Overlay de Zoom**: Indicador visual para zoom
- **Transiciones Suaves**: Cambios fluidos entre imágenes


### Capturas de la web

![Interfaz de inicio de la pagina](images/capturas/Inicio.png)
![Interfaz de productos de la pagina](images/capturas/Productos.png)
![Acerca de la tienda](images/capturas/AcercaDe.png)
![Informacion de contacto de la tienda](images/capturas/Contacto.png)
![Interfaz para agregar productos al carrito](images/capturas/AgregarCarrito.png)
![Interfaz del carrito](images/capturas/Carrito.png)
![Compra realizada](images/capturas/Compra.png)

## 🔧 Características Técnicas

### Performance
- **Lazy Loading**: Imágenes cargadas bajo demanda
- **CSS Optimizado**: Transiciones con `will-change`
- **JavaScript Modular**: Código organizado en clases
- **LocalStorage**: Persistencia eficiente

### Accesibilidad
- **Semántica HTML**: Estructura accesible
- **Contraste**: Colores con buen contraste
- **Navegación**: Teclado y screen readers
- **Alt Text**: Imágenes descriptivas

### SEO
- **Meta Tags**: Configuración básica
- **Estructura**: Headings jerárquicos
- **Performance**: Carga rápida

## 🚀 Próximas Mejoras

### Funcionalidades
- [ ] Integración con Three.js para modelos 3D reales
- [ ] Sistema de búsqueda de productos
- [ ] Wishlist/Favoritos
- [ ] Comparador de productos
- [ ] Sistema de reviews y ratings

### Técnicas
- [ ] PWA (Progressive Web App)
- [ ] Service Workers para offline
- [ ] Integración con APIs de pago
- [ ] Base de datos real
- [ ] Sistema de usuarios

### Diseño
- [ ] Modo oscuro
- [ ] Más animaciones 3D
- [ ] Efectos de parallax avanzados
- [ ] Micro-interacciones

## 📞 Contacto

- **Desarrollador**: Brandon CM
- **Proyecto**: CapStore E-commerce
- **Tecnologías**: HTML5, CSS3, JavaScript, Bootstrap

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

¡Gracias por explorar CapStore! 🧢✨
