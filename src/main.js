import { handleRouting } from './router.js';

// Forzar redirección inicial si entran a la raíz sin hash
window.addEventListener('DOMContentLoaded', () => {
    if (!window.location.hash) {
        window.location.hash = '#login';
    } else {
        handleRouting();
    }
});

window.addEventListener('hashchange', handleRouting);