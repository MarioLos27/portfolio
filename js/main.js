/**
 * main.js - Punto de entrada principal
 * Inicializa toda la aplicación
 */

import CONFIG from "./config.js";
import * as Utils from "./utils.js";
import * as Interactions from "./interactions.js";

/**
 * Actualiza la hora de Málaga en el footer
 */
const updateMalagaTime = () => {
    const timeElement = document.getElementById("malaga-time");
    if (timeElement) {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat("es-ES", {
            timeZone: "Europe/Madrid",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        });
        timeElement.textContent = formatter.format(now);
    }
};

/**
 * Inicializa la aplicación
 */
const init = () => {
    console.log("🚀 Inicializando portafolio...");
    console.log("📋 Configuración cargada:", CONFIG);
    
    // Actualiza la hora de Málaga inmediatamente
    updateMalagaTime();
    
    // Actualiza la hora cada segundo
    setInterval(updateMalagaTime, 1000);
    
    // Inicializa todas las interacciones
    Interactions.initAllInteractions();
    
    // Verifica si es la primera visita
    if (!localStorage.getItem("visitado")) {
        console.log("👋 Primera visita al portafolio");
        localStorage.setItem("visitado", "true");
    }
    
    console.log("✅ Portafolio inicializado correctamente");
};

/**
 * Ejecuta init cuando el DOM está completamente cargado
 */
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}

// Exporta CONFIG y Utils para acceso global si es necesario
window.CONFIG = CONFIG;
window.Utils = Utils;

export { CONFIG, Utils, Interactions };
