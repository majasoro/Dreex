'use strict';

const adminStatus = document.getElementById('adminStatus');
const search = document.getElementById('userSearch');
const rows = document.getElementById('adminUsers');
let users = [];

async function call(options) {
  const response = await fetch('/api/admin/users', options);
  if (response.status === 401 || response.status === 403) {
    if (!options || response.status === 401) window.location.assign('/');
  }
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}

// crea celdas con texto para que los nombres y correos no se interpreten como html.
function render() {
  const query = search.value.trim().toLowerCase();
  const results = users.filter(user => (user.name + ' ' + user.email).toLowerCase().includes(query));
  rows.replaceChildren(...results.map(user => {
    const row = document.createElement('tr');
    for (const value of [user.name, user.email, user.role === 'admin' ? 'Administrador' : 'Estudiante', user.disabled ? 'Suspendida' : 'Activa']) {
      row.insertCell().textContent = value;
    }
    const action = row.insertCell();
    if (user.role === 'student') {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn secondary';
      button.textContent = user.disabled ? 'Reactivar' : 'Suspender';
      button.setAttribute('aria-label', button.textContent + ' cuenta de ' + user.email);
      button.addEventListener('click', async () => {
        button.disabled = true;
        try {
          const result = await call({
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: user.email, disabled: !user.disabled })
          });
          users = users.map(item => item.email === user.email ? result.user : item);
          render();
          adminStatus.textContent = result.user.disabled ? 'Cuenta suspendida.' : 'Cuenta reactivada.';
          [...rows.querySelectorAll('button')].find(item => item.getAttribute('aria-label')?.endsWith(' ' + user.email))?.focus();
        } catch (error) {
          adminStatus.textContent = error.message;
          button.disabled = false;
        }
      });
      action.append(button);
    }
    return row;
  }));
  adminStatus.textContent = results.length ? results.length + ' cuentas visibles.' : 'No hay cuentas que coincidan.';
}

search.addEventListener('input', render);
call().then(result => { users = result.users; render(); })
  .catch(error => { adminStatus.textContent = error.message; });
