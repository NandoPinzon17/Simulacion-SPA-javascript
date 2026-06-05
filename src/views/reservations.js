// Array global temporal para guardar las reservas de la pantalla actual y evitar errores de comillas en el HTML
window.currentReservations = [];

export function renderReservations() {
    const user = JSON.parse(localStorage.getItem('userSession'));
    loadReservationsTable(user);

    return `
        <nav class="navbar navbar-expand navbar-dark bg-dark px-3">
            <span class="navbar-brand">Módulo de Reservas</span>
            <div class="navbar-nav ms-auto">
                <a class="nav-link" href="#dashboard">Inicio</a>
                <a class="nav-link active" href="#reservations">Reservas</a>
                <button class="btn btn-danger btn-sm ms-2" onclick="window.logout()">Salir</button>
            </div>
        </nav>
        <div class="container mt-4">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <h3>Listado de Reservas</h3>
                <button class="btn btn-success" onclick="window.showReservationForm()">Nueva Reserva</button>
            </div>
            
            <table class="table table-bordered table-striped bg-white shadow-sm">
                <thead class="table-dark">
                    <tr>
                        <th>Espacio</th>
                        <th>Fecha</th>
                        <th>Horario</th>
                        <th>Motivo</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody id="reservations-list">
                    <tr><td colspan="6" class="text-center">Cargando...</td></tr>
                </tbody>
            </table>

            <div id="crud-form-container"></div>
        </div>
    `;
}

async function loadReservationsTable(user) {
    try {
        const res = await fetch('http://localhost:3000/reservations');
        let data = await res.json();

        // Filtro estricto por rol: el usuario normal solo ve las suyas
        if (user.role === 'user') {
            data = data.filter(r => r.userId == user.id);
        }

        // Guardamos las reservas en el array global mapeado por su ID
        window.currentReservations = data;

        const tbody = document.getElementById('reservations-list');
        if (!tbody) return;

        tbody.innerHTML = data.map(r => `
            <tr>
                <td>${r.workspace}</td>
                <td>${r.date}</td>
                <td>${r.startHour} - ${r.endHour}</td>
                <td>${r.reason}</td>
                <td><span class="badge bg-${r.status === 'approved' ? 'success' : r.status === 'rejected' ? 'danger' : 'warning'}">${r.status.toUpperCase()}</span></td>
                <td>
                    ${user.role === 'admin' ? `
                        <button class="btn btn-sm btn-outline-success" onclick="window.updateStatus(${r.id}, 'approved')">✓</button>
                        <button class="btn btn-sm btn-outline-danger" onclick="window.updateStatus(${r.id}, 'rejected')">✗</button>
                        <button class="btn btn-sm btn-warning ms-2" onclick="window.showEditReservationForm(${r.id})">Editar</button>
                        <button class="btn btn-sm btn-danger" onclick="window.deleteReservation(${r.id})">Eliminar</button>
                    ` : `
                        <button class="btn btn-sm btn-warning" onclick="window.showEditReservationForm(${r.id})">Editar</button>
                        <button class="btn btn-sm btn-danger" onclick="window.deleteReservation(${r.id})">Eliminar</button>
                    `}
                </td>
            </tr>
        `).join('');
    } catch (err) {
        console.error("Error al cargar la tabla:", err);
    }
}

// Formulario para crear una nueva reserva
window.showReservationForm = function() {
    const container = document.getElementById('crud-form-container');
    container.innerHTML = `
        <div class="card p-4 mt-3 bg-white shadow-sm">
            <h4>Crear Reserva</h4>
            <form id="create-res-form">
                <div class="mb-2"><label>Espacio de Trabajo</label><input type="text" id="r-space" class="form-control" required></div>
                <div class="mb-2"><label>Fecha</label><input type="date" id="r-date" class="form-control" required></div>
                <div class="mb-2"><label>Hora Inicio</label><input type="time" id="r-start" class="form-control" required></div>
                <div class="mb-2"><label>Hora Fin</label><input type="time" id="r-end" class="form-control" required></div>
                <div class="mb-2"><label>Motivo</label><input type="text" id="r-reason" class="form-control" required></div>
                <button type="submit" class="btn btn-primary mt-2">Guardar Reserva</button>
            </form>
        </div>
    `;

    document.getElementById('create-res-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const user = JSON.parse(localStorage.getItem('userSession'));
        const newRes = {
            userId: user.id,
            workspace: document.getElementById('r-space').value,
            date: document.getElementById('r-date').value,
            startHour: document.getElementById('r-start').value,
            endHour: document.getElementById('r-end').value,
            reason: document.getElementById('r-reason').value,
            status: "pending"
        };

        await fetch('http://localhost:3000/reservations', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newRes)
        });
        renderReservations();
    });
};

// Formulario para editar: Busca la reserva usando el ID numérico seguro
window.showEditReservationForm = function(id) {
    const r = window.currentReservations.find(res => res.id == id);
    if (!r) return;

    const container = document.getElementById('crud-form-container');
    container.innerHTML = `
        <div class="card p-4 mt-3 bg-white shadow-sm">
            <h4>Editar Reserva #${r.id}</h4>
            <form id="edit-res-form">
                <div class="mb-2"><label>Espacio de Trabajo</label><input type="text" id="re-space" class="form-control" value="${r.workspace}" required></div>
                <div class="mb-2"><label>Fecha</label><input type="date" id="re-date" class="form-control" value="${r.date}" required></div>
                <div class="mb-2"><label>Hora Inicio</label><input type="time" id="re-start" class="form-control" value="${r.startHour}" required></div>
                <div class="mb-2"><label>Hora Fin</label><input type="time" id="re-end" class="form-control" value="${r.endHour}" required></div>
                <div class="mb-2"><label>Motivo</label><input type="text" id="re-reason" class="form-control" value="${r.reason}" required></div>
                <button type="submit" class="btn btn-warning mt-2">Actualizar Reserva</button>
            </form>
        </div>
    `;

    document.getElementById('edit-res-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const updatedRes = {
            userId: r.userId,
            workspace: document.getElementById('re-space').value,
            date: document.getElementById('re-date').value,
            startHour: document.getElementById('re-start').value,
            endHour: document.getElementById('re-end').value,
            reason: document.getElementById('re-reason').value,
            status: r.status
        };

        await fetch(`http://localhost:3000/reservations/${r.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedRes)
        });
        renderReservations();
    });
};

// Eliminar Reserva
window.deleteReservation = async function(id) {
    if (confirm('¿Seguro que deseas eliminar esta reserva?')) {
        await fetch(`http://localhost:3000/reservations/${id}`, { method: 'DELETE' });
        renderReservations();
    }
};

// Cambiar estado (Aprobar / Rechazar)
window.updateStatus = async function(id, newStatus) {
    await fetch(`http://localhost:3000/reservations/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
    });
    renderReservations();
};