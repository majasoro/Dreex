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
    for (const value of [user.name, user.email, ({admin:'Administrador',reviewer:'Revisor editorial',student:'Estudiante'})[user.role], user.disabled ? 'Suspendida' : 'Activa']) {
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

// muestra el material entregado y recoge criterios explícitos del revisor.
const reviewQueue = document.getElementById('reviewQueue');
const reviewStatus = document.getElementById('reviewStatus');

function element(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

function reviewForm(entry) {
  const article = element('article');
  article.className = 'card section';
  article.append(element('h3', entry.title), element('p', entry.owner + ' · ' + entry.dimension),
    element('p', entry.prompt));
  if (entry.previousReview) article.append(element('h4', 'Revisión anterior'), element('p', entry.previousReview.feedback));
  if (entry.hasAudio) {
    const audio = element('audio');
    audio.controls = true;
    audio.preload = 'none';
    audio.src = '/api/learning/audio/' + encodeURIComponent(entry.id);
    audio.setAttribute('aria-label', 'Grabación de ' + entry.owner);
    article.append(audio);
  } else article.append(element('blockquote', entry.answer));
  const form = element('form');
  const ratings = entry.rubric.map((criterion, index) => {
    const label = element('label', criterion + ' ');
    const select = element('select');
    select.name = 'criterion-' + index;
    select.required = true;
    for (const [key, text] of [['', 'Selecciona una valoración'], ['logrado', 'Logrado'], ['parcial', 'Parcial'], ['por-revisar', 'Por revisar']]) {
      const option = element('option', text);
      option.value = key;
      select.append(option);
    }
    label.className = 'label';
    label.append(select);
    form.append(label);
    return select;
  });
  const label = element('label', 'Retroalimentación');
  label.className = 'label';
  const feedback = element('textarea');
  feedback.name = 'feedback';
  feedback.maxLength = 2000;
  feedback.required = true;
  label.append(feedback);
  const button = element('button', 'Guardar revisión');
  button.className = 'btn';
  button.type = 'submit';
  const message = element('p');
  message.setAttribute('role', 'status');
  form.append(label, button, message);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    button.disabled = true;
    try {
      await reviewRequest({
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: entry.id, ratings: ratings.map(field => field.value), feedback: feedback.value })
      });
      article.remove();
      reviewStatus.textContent = 'Revisión guardada.';
      document.getElementById('refreshReviews').focus();
    } catch (error) {
      message.textContent = error.message;
      button.disabled = false;
    }
  });
  article.append(form);
  return article;
}

async function reviewRequest(options) {
  const response = await fetch('/api/admin/reviews', options);
  if (response.status === 401) window.location.assign('/');
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}

async function loadReviews() {
  reviewStatus.textContent = 'Cargando entregas…';
  try {
    const { reviews } = await reviewRequest();
    reviewQueue.replaceChildren(...reviews.map(reviewForm));
    reviewStatus.textContent = reviews.length ? reviews.length + ' pendientes.' : 'No hay entregas pendientes.';
  } catch (error) {
    reviewStatus.textContent = error.message;
  }
}

document.getElementById('refreshReviews').addEventListener('click', loadReviews);
void loadReviews();
