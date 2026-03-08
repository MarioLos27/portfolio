/**
 * interactions.js - Manejo de interacciones del usuario
 * Contiene listeners y manipulaciones del DOM para interactividad
 */

import { $, $$, on, smoothScroll, debounce, toggleClass } from "./utils.js";

/**
 * Inicializa los event listeners de navegación
 */
export const initNavigation = () => {
    const navLinks = $$("nav a[href^='#']");
    
    navLinks.forEach((link) => {
        on(link, "click", (e) => {
            e.preventDefault();
            const target = link.getAttribute("href");
            smoothScroll(target);
        });
    });
};

/**
 * Inicializa los acordeones (dossier)
 */
export const initAccordions = () => {
    const checkboxes = $$(".dossier-checkbox");
    
    checkboxes.forEach((checkbox) => {
        on(checkbox, "change", (e) => {
            if (e.target.checked) {
                // Cierra otros acordeones abiertos
                checkboxes.forEach((other) => {
                    if (other !== checkbox && other.checked) {
                        other.checked = false;
                    }
                });
            }
        });
    });
};

/**
 * Inicializa los botones interactivos
 */
export const initButtons = () => {
    const buttons = $$("button");
    
    buttons.forEach((button) => {
        on(button, "mouseenter", () => {
            button.style.transform = "translateY(-2px)";
        });
        
        on(button, "mouseleave", () => {
            button.style.transform = "translateY(0)";
        });
    });
};

/**
 * Inicializa el scroll suave
 */
export const initSmoothScroll = () => {
    on(document, "click", (e) => {
        if (e.target.closest("a[href^='#']")) {
            e.preventDefault();
            const href = e.target.closest("a").getAttribute("href");
            smoothScroll(href);
        }
    });
};

/**
 * Inicializa animaciones al desplazarse
 */
export const initScrollAnimations = () => {
    const animatedElements = $$("[data-animate]");
    
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const animation = entry.target.dataset.animate;
                    toggleClass(entry.target, `animate-${animation}`);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );
    
    animatedElements.forEach((el) => observer.observe(el));
};

/**
 * Inicializa el header sticky
 */
export const initStickyHeader = () => {
    const header = $("header");
    
    if (!header) return;
    
    const handleScroll = debounce(() => {
        if (window.scrollY > 50) {
            header.style.boxShadow = "0 4px 12px rgba(60, 60, 246, 0.2)";
        } else {
            header.style.boxShadow = "none";
        }
    }, 100);
    
    on(window, "scroll", handleScroll);
};

/**
 * Inicializa el menú móvil
 */
export const initMobileMenu = () => {
    const menuButton = $("[data-menu-toggle]");
    const menu = $("[data-mobile-menu]");
    
    if (!menuButton || !menu) return;
    
    on(menuButton, "click", () => {
        toggleClass(menu, "active");
        toggleClass(menuButton, "active");
    });
    
    const menuLinks = $$("[data-mobile-menu] a");
    menuLinks.forEach((link) => {
        on(link, "click", () => {
            toggleClass(menu, "active");
            toggleClass(menuButton, "active");
        });
    });
};

/**
 * Inicializa tooltips
 */
export const initTooltips = () => {
    const tooltips = $$("[data-tooltip]");
    
    tooltips.forEach((element) => {
        on(element, "mouseenter", () => {
            const tooltip = document.createElement("div");
            tooltip.className = "tooltip";
            tooltip.textContent = element.dataset.tooltip;
            tooltip.style.position = "absolute";
            tooltip.style.backgroundColor = "#3c3cf6";
            tooltip.style.color = "white";
            tooltip.style.padding = "0.5rem 1rem";
            tooltip.style.borderRadius = "0.25rem";
            tooltip.style.fontSize = "0.75rem";
            tooltip.style.whiteSpace = "nowrap";
            tooltip.style.zIndex = "1000";
            
            document.body.appendChild(tooltip);
            
            const rect = element.getBoundingClientRect();
            tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + "px";
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + "px";
        });
        
        on(element, "mouseleave", () => {
            const tooltip = $(".tooltip");
            if (tooltip) tooltip.remove();
        });
    });
};

/**
 * Inicializa copiar al portapapeles
 */
export const initCopyToClipboard = () => {
    const copyElements = $$("[data-copy]");
    
    copyElements.forEach((element) => {
        on(element, "click", async () => {
            const text = element.dataset.copy;
            
            try {
                await navigator.clipboard.writeText(text);
                const originalText = element.textContent;
                element.textContent = "Copiado!";
                
                setTimeout(() => {
                    element.textContent = originalText;
                }, 2000);
            } catch (err) {
                console.error("Error al copiar:", err);
            }
        });
    });
};

/**
 * Inicializa validación de formularios
 */
export const initFormValidation = () => {
    const forms = $$("form");
    
    forms.forEach((form) => {
        on(form, "submit", (e) => {
            const inputs = form.querySelectorAll("input, textarea");
            let isValid = true;
            
            inputs.forEach((input) => {
                if (!input.value.trim()) {
                    input.style.borderColor = "#ff0000";
                    isValid = false;
                } else {
                    input.style.borderColor = "";
                }
            });
            
            if (!isValid) {
                e.preventDefault();
            }
        });
    });
};

/**
 * Inicializa las preferencias de tema
 */
export const initTheme = () => {
    const htmlElement = document.documentElement;
    const savedTheme = localStorage.getItem("theme") || "dark";
    
    if (savedTheme === "dark") {
        htmlElement.classList.add("dark");
    } else {
        htmlElement.classList.remove("dark");
    }
    
    const themeToggle = $("[data-theme-toggle]");
    if (themeToggle) {
        on(themeToggle, "click", () => {
            const isDark = htmlElement.classList.toggle("dark");
            localStorage.setItem("theme", isDark ? "dark" : "light");
        });
    }
};

/**
 * Inicializa todas las interacciones
 */
export const initAllInteractions = () => {
    initNavigation();
    initAccordions();
    initButtons();
    initStickyHeader();
    initMobileMenu();
    initTooltips();
    initCopyToClipboard();
    initFormValidation();
    initTheme();
    initScrollAnimations();
};

export default {
    initNavigation,
    initAccordions,
    initButtons,
    initStickyHeader,
    initMobileMenu,
    initTooltips,
    initCopyToClipboard,
    initFormValidation,
    initTheme,
    initScrollAnimations,
    initAllInteractions,
};
