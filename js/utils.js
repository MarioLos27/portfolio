/**
 * utils.js - Funciones utilitarias reutilizables
 * Contiene funciones auxiliares para el portafolio
 */

/**
 * Selecciona un elemento del DOM
 * @param {string} selector - Selector CSS
 * @returns {HTMLElement|null}
 */
export const $ = (selector) => document.querySelector(selector);

/**
 * Selecciona todos los elementos que coincidan
 * @param {string} selector - Selector CSS
 * @returns {NodeList}
 */
export const $$ = (selector) => document.querySelectorAll(selector);

/**
 * Crea un elemento HTML
 * @param {string} tag - Etiqueta HTML
 * @param {object} attributes - Atributos del elemento
 * @param {string|HTMLElement} content - Contenido
 * @returns {HTMLElement}
 */
export const createElement = (tag, attributes = {}, content = "") => {
    const el = document.createElement(tag);
    
    Object.entries(attributes).forEach(([key, value]) => {
        if (key === "class") {
            el.classList.add(...value.split(" "));
        } else if (key === "data") {
            Object.entries(value).forEach(([dataKey, dataValue]) => {
                el.dataset[dataKey] = dataValue;
            });
        } else {
            el.setAttribute(key, value);
        }
    });
    
    if (typeof content === "string") {
        el.innerHTML = content;
    } else if (content instanceof HTMLElement) {
        el.appendChild(content);
    }
    
    return el;
};

/**
 * Agrega una clase a un elemento
 * @param {HTMLElement} el - Elemento
 * @param {string} className - Clase a agregar
 */
export const addClass = (el, className) => {
    el.classList.add(...className.split(" "));
};

/**
 * Remueve una clase de un elemento
 * @param {HTMLElement} el - Elemento
 * @param {string} className - Clase a remover
 */
export const removeClass = (el, className) => {
    el.classList.remove(...className.split(" "));
};

/**
 * Alterna una clase en un elemento
 * @param {HTMLElement} el - Elemento
 * @param {string} className - Clase a alternar
 */
export const toggleClass = (el, className) => {
    el.classList.toggle(className);
};

/**
 * Verifica si un elemento tiene una clase
 * @param {HTMLElement} el - Elemento
 * @param {string} className - Clase a verificar
 * @returns {boolean}
 */
export const hasClass = (el, className) => {
    return el.classList.contains(className);
};

/**
 * Obtiene el valor de un atributo
 * @param {HTMLElement} el - Elemento
 * @param {string} attr - Atributo
 * @returns {string|null}
 */
export const getAttr = (el, attr) => el.getAttribute(attr);

/**
 * Establece el valor de un atributo
 * @param {HTMLElement} el - Elemento
 * @param {string} attr - Atributo
 * @param {string} value - Valor
 */
export const setAttr = (el, attr, value) => {
    el.setAttribute(attr, value);
};

/**
 * Obtiene el contenido HTML de un elemento
 * @param {HTMLElement} el - Elemento
 * @returns {string}
 */
export const getHTML = (el) => el.innerHTML;

/**
 * Establece el contenido HTML de un elemento
 * @param {HTMLElement} el - Elemento
 * @param {string} html - HTML
 */
export const setHTML = (el, html) => {
    el.innerHTML = html;
};

/**
 * Obtiene el texto de un elemento
 * @param {HTMLElement} el - Elemento
 * @returns {string}
 */
export const getText = (el) => el.textContent;

/**
 * Establece el texto de un elemento
 * @param {HTMLElement} el - Elemento
 * @param {string} text - Texto
 */
export const setText = (el, text) => {
    el.textContent = text;
};

/**
 * Agrega un event listener
 * @param {HTMLElement} el - Elemento
 * @param {string} event - Evento
 * @param {function} callback - Callback
 */
export const on = (el, event, callback) => {
    if (el instanceof NodeList) {
        el.forEach((element) => element.addEventListener(event, callback));
    } else {
        el.addEventListener(event, callback);
    }
};

/**
 * Remueve un event listener
 * @param {HTMLElement} el - Elemento
 * @param {string} event - Evento
 * @param {function} callback - Callback
 */
export const off = (el, event, callback) => {
    if (el instanceof NodeList) {
        el.forEach((element) => element.removeEventListener(event, callback));
    } else {
        el.removeEventListener(event, callback);
    }
};

/**
 * Dispara un evento personalizado
 * @param {string} eventName - Nombre del evento
 * @param {object} detail - Detalles del evento
 */
export const emit = (eventName, detail = {}) => {
    window.dispatchEvent(new CustomEvent(eventName, { detail }));
};

/**
 * Escucha un evento personalizado
 * @param {string} eventName - Nombre del evento
 * @param {function} callback - Callback
 */
export const listen = (eventName, callback) => {
    window.addEventListener(eventName, callback);
};

/**
 * Detiene la propagación de un evento
 * @param {Event} event - Evento
 */
export const stopPropagation = (event) => {
    event.stopPropagation();
};

/**
 * Previene el comportamiento por defecto de un evento
 * @param {Event} event - Evento
 */
export const preventDefault = (event) => {
    event.preventDefault();
};

/**
 * Navega a una sección suavemente
 * @param {string} target - Selector o ID de la sección
 */
export const smoothScroll = (target) => {
    const element = $(target);
    if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
};

/**
 * Comprueba si un elemento está visible en el viewport
 * @param {HTMLElement} el - Elemento
 * @returns {boolean}
 */
export const isInViewport = (el) => {
    const rect = el.getBoundingClientRect();
    return (
        rect.top < window.innerHeight &&
        rect.bottom > 0 &&
        rect.left < window.innerWidth &&
        rect.right > 0
    );
};

/**
 * Espera un tiempo determinado
 * @param {number} ms - Milisegundos
 * @returns {Promise}
 */
export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Debounce - ejecuta una función después de que dejen de llamarla
 * @param {function} func - Función
 * @param {number} wait - Tiempo de espera en ms
 * @returns {function}
 */
export const debounce = (func, wait = 300) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

/**
 * Throttle - limita la ejecución de una función
 * @param {function} func - Función
 * @param {number} limit - Tiempo límite en ms
 * @returns {function}
 */
export const throttle = (func, limit = 300) => {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
};

/**
 * Obtiene el ancho de la ventana
 * @returns {number}
 */
export const getWindowWidth = () => window.innerWidth;

/**
 * Obtiene la altura de la ventana
 * @returns {number}
 */
export const getWindowHeight = () => window.innerHeight;

/**
 * Comprueba si el dispositivo es móvil
 * @returns {boolean}
 */
export const isMobile = () => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
    );
};

/**
 * Copia un texto al portapapeles
 * @param {string} text - Texto a copiar
 */
export const copyToClipboard = async (text) => {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        console.error("Error al copiar:", err);
        return false;
    }
};

/**
 * Abre un enlace
 * @param {string} url - URL
 * @param {string} target - Target (blank, self, etc)
 */
export const openLink = (url, target = "_self") => {
    window.open(url, target);
};

export default {
    $,
    $$,
    createElement,
    addClass,
    removeClass,
    toggleClass,
    hasClass,
    getAttr,
    setAttr,
    getHTML,
    setHTML,
    getText,
    setText,
    on,
    off,
    emit,
    listen,
    stopPropagation,
    preventDefault,
    smoothScroll,
    isInViewport,
    delay,
    debounce,
    throttle,
    getWindowWidth,
    getWindowHeight,
    isMobile,
    copyToClipboard,
    openLink,
};
