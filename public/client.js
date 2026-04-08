const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');
const perfilBtn = document.getElementById('perfilBtn');

if (registerForm) {
  registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const username = document.getElementById('registerUsername').value;
    const password = document.getElementById('registerPassword').value;

    const response = await fetch('/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();
    const result = document.getElementById('registerResult');
    result.textContent = data.mensaje || data.error;
    console.log(data);
  });
}

if (loginForm) {
  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;

    const response = await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();
    const result = document.getElementById('loginResult');

    if (data.token) {
      localStorage.setItem('token', data.token);
      result.textContent = 'Login exitoso. Token guardado en localStorage.';
    } else {
      result.textContent = data.error;
    }

    console.log(data);
  });
}

if (perfilBtn) {
  perfilBtn.addEventListener('click', async () => {
    const token = localStorage.getItem('token');

    const response = await fetch('/perfil', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();
    const perfilResult = document.getElementById('perfilResult');
    perfilResult.textContent = JSON.stringify(data, null, 2);
    console.log(data);
  });
}
