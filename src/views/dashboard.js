export function renderDashboard() {
    const user = JSON.parse(localStorage.getItem('userSession'));
    
    return `
        <nav class="navbar navbar-expand navbar-dark bg-dark px-3">
            <span class="navbar-brand">Workspace App</span>
            <div class="navbar-nav ms-auto">
                <a class="nav-link active" href="#dashboard">Inicio</a>
                <a class="nav-link" href="#reservations">Reservas</a>
                <button class="btn btn-danger btn-sm ms-2" onclick="window.logout()">Salir</button>
            </div>
        </nav>
        <div class="container mt-4">
            <div class="card p-4 shadow-sm bg-white">
                <h2>Bienvenido, ${user.name}</h2>
                <p class="text-muted">Tu rol actual en el sistema es: <strong>${user.role.toUpperCase()}</strong></p>
                <hr>
                <p>Usa la barra de navegación para dirigirte al módulo de <strong>Reservas</strong> y gestionar las solicitudes del sistema.</p>
            </div>
        </div>
    `;
}