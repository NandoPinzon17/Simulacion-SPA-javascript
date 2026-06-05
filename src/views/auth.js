export function renderLogin() {
    setTimeout(() => {
        const form = document.getElementById('login-form');
        if (form) form.addEventListener('submit', handleLogin);
    }, 50);

    return `
        <div class="container d-flex justify-content-center align-items-center vh-100">
            <div class="card p-4 shadow" style="width: 360px;">
                <h3 class="text-center mb-3">Reservas - Login</h3>
                <div id="error-msg" class="alert alert-danger d-none"></div>
                <form id="login-form">
                    <div class="mb-3">
                        <label>Correo Electrónico</label>
                        <input type="email" id="email" class="form-control" required>
                    </div>
                    <div class="mb-3">
                        <label>Contraseña</label>
                        <input type="password" id="password" class="form-control" required>
                    </div>
                    <button type="submit" class="btn btn-primary w-100">Ingresar</button>
                </form>
            </div>
        </div>
    `;
}

async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('error-msg');

    try {
        // Traemos todos los usuarios usando el método GET tradicional y seguro
        const res = await fetch('http://localhost:3000/users');
        const users = await res.json();

        // Validamos manualmente en JavaScript buscando la coincidencia exacta
        const validUser = users.find(u => u.email === email && u.password === password);

        if (validUser) {
            localStorage.setItem('userSession', JSON.stringify(validUser));
            window.location.hash = '#dashboard';
        } else {
            errorDiv.textContent = 'Correo o contraseña incorrectos.';
            errorDiv.classList.remove('d-none');
        }
    } catch (err) {
        errorDiv.textContent = 'Error de conexión con el servidor db.json.';
        errorDiv.classList.remove('d-none');
    }
}

window.logout = () => {
    localStorage.removeItem('userSession');
    window.location.hash = '#login';
};