// app.js
let users = [];

document.addEventListener('DOMContentLoaded', () => {

  // LOGIN
  document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if (user === 'admin' && pass === '1234') {
      document.getElementById('loginView').classList.add('d-none');
      document.getElementById('appView').classList.remove('d-none');
    } else {
      document.getElementById('loginError').textContent = 'Credenciales incorrectas';
    }
  });

  // FORM
  document.getElementById('userForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const id = document.getElementById('userId').value;

    if (!validateForm(name, email)) return;

    if (id === '') {
      users.push({ name, email });
    } else {
      users[id] = { name, email };
    }

    renderUsers();
    resetForm();
  });
});

function logout() {
  document.getElementById('appView').classList.add('d-none');
  document.getElementById('loginView').classList.remove('d-none');
}

function showSection(section) {
  document.getElementById('dashboardSection').classList.add('d-none');
  document.getElementById('usersSection').classList.add('d-none');
  document.getElementById(section + 'Section').classList.remove('d-none');
}

function validateForm(name, email) {
  let valid = true;

  document.getElementById('nameError').textContent = '';
  document.getElementById('emailError').textContent = '';

  if (name.trim().length < 3) {
    document.getElementById('nameError').textContent = 'Mínimo 3 caracteres';
    valid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    document.getElementById('emailError').textContent = 'Email válido requerido';
    valid = false;
  }

  return valid;
}

function renderUsers() {
  const table = document.getElementById('userTable');
  table.innerHTML = '';

  users.forEach((u, i) => {
    table.innerHTML += `
      <tr>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editUser(${i})">Editar</button>
          <button class="btn btn-danger btn-sm" onclick="deleteUser(${i})">Eliminar</button>
        </td>
      </tr>
    `;
  });

  document.getElementById('totalUsers').textContent = users.length;
}

function resetForm() {
  document.getElementById('userForm').reset();
  document.getElementById('userId').value = '';
}

function editUser(i) {
  const u = users[i];
  document.getElementById('name').value = u.name;
  document.getElementById('email').value = u.email;
  document.getElementById('userId').value = i;
}

function deleteUser(i) {
  if (confirm('¿Eliminar usuario?')) {
    users.splice(i, 1);
    renderUsers();
  }
}
