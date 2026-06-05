import { renderLogin } from './views/auth.js';
import { renderDashboard } from './views/dashboard.js';
import { renderReservations } from './views/reservations.js';

export function handleRouting() {
    const app = document.getElementById('app');
    const hash = window.location.hash || '#login';
    const userSession = JSON.parse(localStorage.getItem('userSession'));

    // Protección de rutas (Guards básicos)
    if (!userSession && hash !== '#login') {
        window.location.hash = '#login';
        return;
    }

    if (userSession && hash === '#login') {
        window.location.hash = '#dashboard';
        return;
    }

    // Renderizado según la URL
    switch (hash) {
        case '#login':
            app.innerHTML = renderLogin();
            break;
        case '#dashboard':
            app.innerHTML = renderDashboard();
            break;
        case '#reservations':
            app.innerHTML = renderReservations();
            break;
        default:
            app.innerHTML = '<div class="container p-5"><h2>404 - Página no encontrada</h2></div>';
    }
}