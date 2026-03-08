/**
 * config.js - Configuración global del portafolio
 * Contiene todas las constantes y configuraciones del proyecto
 */

export const CONFIG = {
    // Información personal
    name: "MARIO LOSADA ENRIQUEZ",
    role: "Software Developer",
    email: "mario@example.com",
    
    // URLs
    urlLinkedin: "#",
    urlGithub: "#",
    urlResume: "#",
    
    // Colores personalizados
    colors: {
        primary: "#3c3cf6",
        cyan: "#00f2ff",
        background: "#04040d",
        card: "rgba(15, 23, 42, 0.4)",
        text: "#e2e8f0",
        textMuted: "#94a3b8",
    },
    
    // Animaciones
    animations: {
        duration: 300,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    },
    
    // Breakpoints
    breakpoints: {
        xs: 0,
        sm: 640,
        md: 768,
        lg: 1024,
        xl: 1280,
        "2xl": 1536,
    },
    
    // Secciones
    sections: {
        header: "header",
        hero: "#hero",
        about: "#about",
        skills: "#skills",
        dossier: "#dossier",
        education: "#education",
        languages: "#languages",
        contact: "#contact",
        footer: "footer",
    },
    
    // Mensajes
    messages: {
        success: "Operación completada",
        error: "Error al procesar la operación",
        loading: "Cargando...",
    },
};

export default CONFIG;
