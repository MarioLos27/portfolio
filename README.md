# MARIO.EXE - Portafolio Profesional

Un portafolio profesional modularizado, futurista y altamente escalable basado en una interfaz HUD "Tactical Terminal".

## 📁 Estructura del Proyecto

```
Portfolio/
├── index.html                 # Documento HTML principal
├── README.md                  # Este archivo
│
├── css/                       # Estilos organizados modularmente
│   ├── base.css              # Estilos base y de tipografía
│   ├── animations.css        # Animaciones y transiciones
│   ├── components.css        # Estilos de componentes reutilizables
│   ├── utilities.css         # Clases utilidad
│   └── tailwind-config.css   # Documentación de config de Tailwind
│
├── js/                        # Scripts JavaScript modularizados
│   ├── main.js               # Punto de entrada principal
│   ├── config.js             # Configuración global
│   ├── utils.js              # Funciones utilidad reutilizables
│   └── interactions.js       # Manejadores de interacciones del usuario
│
├── components/               # (Disponible para HTML components en el futuro)
│
└── assets/                   # (Reservado para imágenes y recursos)
```

## 🎨 Estructura de Archivos CSS

### `base.css`
- Reset de estilos
- Estilos base del documento
- Tipografía
- Estilos de enlaces, botones e inputs
- Scroll personalizado

### `animations.css`
- Definición de keyframes
- Clases de animación reutilizables
- Transiciones suaves

### `components.css`
- Componentes UI (cards, panels, badges)
- Progress bars
- Sistema de espaciado y grid
- Efectos especiales (pixel-border, scanline, glitch)

### `utilities.css`
- Clases utilidad flexbox
- Spacing (margin, padding, gap)
- Tipografía
- Colores
- Efectos hover
- Responsive display
- Z-index

## 🚀 Estructura de Archivos JavaScript

### `config.js`
Configuración global del proyecto:
- Información personal
- URLs
- Colores personalizados
- Animaciones
- Breakpoints
- Mensajes

```javascript
import { CONFIG } from './config.js';
console.log(CONFIG.colors.primary); // #3c3cf6
```

### `utils.js`
Funciones utilidad para manipulación del DOM:
- Selectores (`$`, `$$`)
- Manipulación de clases
- Manejo de atributos
- Event listeners
- Scroll suave
- Detección de viewport
- Debounce y throttle
- Utilidades de móvil

```javascript
import { $, addClass, on, smoothScroll } from './utils.js';

on('#button', 'click', () => {
    smoothScroll('#section');
});
```

### `interactions.js`
Inicializadores de interacciones:
- Navegación
- Acordeones (dossiers)
- Botones interactivos
- Header sticky
- Menú móvil
- Tooltips
- Copiar al portapapeles
- Validación de formularios
- Tema (dark/light)
- Animaciones al scroll

```javascript
import { initAllInteractions } from './interactions.js';
initAllInteractions();
```

### `main.js`
Punto de entrada principal:
- Inicializa la aplicación
- Carga todas las interacciones
- Exporta CONFIG y Utils globalmente

## 💻 Cómo Usar

### HTML
El archivo `index.html` importa todos los estilos y scripts:

```html
<!-- CSS Modular -->
<link rel="stylesheet" href="css/base.css">
<link rel="stylesheet" href="css/animations.css">
<link rel="stylesheet" href="css/components.css">
<link rel="stylesheet" href="css/utilities.css">

<!-- Script modulado -->
<script type="module" src="js/main.js"></script>
```

### Agregar nuevas funcionalidades

**Para nuevos estilos:**
1. Crea un nuevo archivo CSS en `css/`
2. Importa el archivo en `index.html`

**Para nuevas interacciones:**
1. Agrega una función en `interactions.js`
2. Llámala desde `initAllInteractions()`

**Para nuevas utilidades:**
1. Agrega funciones en `utils.js`
2. Exporta las funciones
3. Importa donde las necesites

## 🎯 Características

### Componentes disponibles

- **Pixel Border**: Borde futurista con efecto glow
- **Scanline**: Efecto de pantalla de tubo CRT
- **Glow Text**: Texto con brillo cyan
- **HUD Line**: Línea decorativa con gradiente
- **Data Bar**: Barras animadas de datos
- **Cards**: Tarjetas reutilizables
- **Panels**: Paneles con header
- **Badges**: Etiquetas informativas
- **Progress Bars**: Barras de progreso

### Animaciones

- `dataFlow`: Barra de datos que fluye
- `pulse`: Efecto de pulso suave
- `glow`: Brillo pulsante
- `slideIn*`: Deslizamientos desde diferentes direcciones
- `fadeIn`: Desvanecimiento suave

## 📱 Responsividad

El proyecto utiliza Tailwind CSS para responsividad:
- **Mobile-first**: Estilos base para móvil
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
- **Clases responsivas**: `hidden-mobile`, `hidden-desktop`

## 🔧 Personalización

### Cambiar colores

En `index.html`, dentro de `<script id="tailwind-config">`:

```javascript
colors: {
    "primary": "#3c3cf6",        // Cambiar aquí
    "cyan-glow": "#00f2ff",       // Cambiar aquí
}
```

### Cambiar fuentes

En `index.html`:

```html
<link href="https://fonts.googleapis.com/..." rel="stylesheet"/>
```

Luego en la configuración de Tailwind:

```javascript
fontFamily: {
    "display": ["Nueva Fuente", "sans-serif"]
}
```

### Agregar animaciones

En `css/animations.css`:

```css
@keyframes miAnimacion {
    from { opacity: 0; }
    to { opacity: 1; }
}

.animate-mi-animacion {
    animation: miAnimacion 0.5s ease-in;
}
```

## 🌐 Compatibilidad

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Móviles modernos (iOS 12+, Android 8+)

## 📦 Dependencias

- **Tailwind CSS**: Framework CSS (CDN)
- **Google Fonts**: Space Grotesk, Material Symbols
- **Sin dependencias internas**: JavaScript vanilla modularizado

## 🚀 Mejoras futuras

- [ ] Componentes HTML reutilizables
- [ ] Sistema de temas más avanzado
- [ ] Animaciones basadas en scroll
- [ ] Integración con backend
- [ ] PWA features
- [ ] Optimización de imágenes
- [ ] SEO mejorado

## 📄 Licencia

Todos los derechos reservados © 2026 Mario Losada Enriquez

---

**Desarrollado con ❤️ usando Vanilla JavaScript, Tailwind CSS y un toque de futurismo**
