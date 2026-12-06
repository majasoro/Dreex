(() => {
  'use strict';

  // lee el temario y prepara los ayudantes que usan las pantallas.
  const course = courseData;
  const getElement = id => document.getElementById(id);
  const escapeHtml = x => String(x ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[c]);

  // conserva la clave para que el navegador reconozca el avance guardado.
  const storageKey = 'english-lab-b2-2026-v1';
  let account = localAccounts.current();
  let progress;
  let storageOK = true;
  let authMode = 'login';
  let passwordResetDone = false;
  const progressKey = () => account ? `${storageKey}:account:${account.email}` : storageKey;

  function loadProgress() {
    progress = { done: {}, days: {}, notes: {}, errors: [], scores: [], theme: 'light', quiz: {}, diagnostic: {}, plan: null, academyAttempts: {} };
    storageOK = true;
    try {
      const saved = JSON.parse(localStorage.getItem(progressKey()) || 'null');
      if (saved && typeof saved === 'object') {
        const attempts = saved.academyAttempts;
        progress = { ...progress, ...saved, plan: studyPlan.normalize(saved.plan),
          academyAttempts: attempts && typeof attempts === 'object' && !Array.isArray(attempts) ? attempts : {} };
      }
    } catch {
      storageOK = false;
    }
  }

  loadProgress();

  // guarda los cambios y detecta si el navegador bloquea el almacenamiento.
  function saveProgress() {
    try {
      localStorage.setItem(progressKey(), JSON.stringify(progress));
      storageOK = true;
    } catch (e) {
      storageOK = false;
    }
  }

  // define el orden del menú y los títulos de los módulos.
  const navigationGroups = [['Programa', [['home', '01', 'Inicio'], ['dashboard', '↗', 'Mi progreso'], ['learning', '◎', 'Academia piloto'], ['account', '◎', 'Mi cuenta y plan'], ['calendar', '02', 'Calendario diario'], ['evaluation', '03', 'Evaluación y diagnóstico']]], ['Temario', [['grammar', 'G', 'Grammar'], ['vocab', 'V', 'Vocabulary'], ['phrasal', 'PV', 'Phrasal verbs'], ['collocations', 'CO', 'Collocations'], ['idioms', 'ID', 'Idioms y funciones'], ['pronunciation', 'PR', 'Pronunciation'], ['listening', 'L', 'Listening'], ['speaking', 'S', 'Speaking'], ['reading', 'R', 'Reading'], ['writing', 'W', 'Writing']]], ['Herramientas', [['resources', '↗', 'Recursos y libros'], ['errors', '✎', 'Registro de errores']]]];
  const studySections = {
    grammar: ['Grammar', '118 temas de A1 a B2; algunos contenidos sirven de transición a C1.'],
    vocab: ['Vocabulary', '30 campos semánticos y formación de palabras.'],
    phrasal: ['Phrasal verbs', '36 ejemplos del temario original. Meta ampliable: 200–300, no requisito oficial.'],
    collocations: ['Collocations', 'Combinaciones frecuentes; objetivo ampliable de 300–500, no requisito oficial.'],
    idioms: ['Idioms y funciones', 'Expresiones idiomáticas y recursos para conversar naturalmente.'],
    pronunciation: ['Pronunciation', 'Inteligibilidad, ritmo, sonidos y acentos. No necesitas eliminar tu acento.'],
    listening: ['Listening', 'Comprensión de conversaciones y discursos relativamente complejos.'],
    speaking: ['Speaking', 'Comunicación espontánea, argumentación e interacción.'],
    reading: ['Reading', 'Tipos de textos y estrategias de comprensión.'],
    writing: ['Writing', 'Textos claros y coherentes, con registro y conectores adecuados.']
  };

  // usa el módulo y la posición de cada tema para identificarlo en el progreso.
  const trackedModules = ['vocab', 'phrasal', 'collocations', 'idioms', 'functions', 'pronunciation', 'listening', 'speaking', 'reading', 'writing', 'connectors', 'wordform'];
  const allIds = [...Object.entries(course.grammar).flatMap(([l, arr]) => arr.map((_, i) => `grammar-${l}-${i}`)), ...trackedModules.flatMap(k => course[k].map((_, i) => `${k}-${i}`))];
  const totalTopics = allIds.length;

  // genera fechas en utc para mantener el calendario aunque cambie la zona horaria.
  const baseSessions = [];
  const sessionDate = new Date(Date.UTC(2026, 11, 4));
  course.weeks.forEach((w, wi) => w[3].forEach((task, di) => {
    baseSessions.push({
      id: sessionDate.toISOString().slice(0, 10),
      label: new Intl.DateTimeFormat('es-MX', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        timeZone: 'UTC'
      }).format(sessionDate),
      wi,
      di,
      task
    });
    sessionDate.setUTCDate(sessionDate.getUTCDate() + 1);
  }));

  let sessions = studyPlan.schedule(baseSessions, progress.plan);
  const sessionMinutes = () => progress.plan?.minutes ?? 240;
  const formatHours = minutes => new Intl.NumberFormat('es-MX', { maximumFractionDigits: 2 }).format(minutes / 60);
  const dateOf = session => session.scheduledDate ?? session.id;

  // reparte las cuatro horas de estudio entre las actividades del día.
  const routine = [['Speaking', 60, '20 min monólogo/repetición + 30 min conversación + 10 min corrección.'], ['Grammar', 45, '15 min teoría, 15 ejercicios y 15 min producción oral.'], ['Listening', 40, 'Escucha sin texto, vuelve con transcripción y resume.'], ['Vocabulary', 35, 'Aprende 10–15 expresiones en contexto y úsalas.'], ['Writing', 20, 'Redacta y revisa un texto; alterna formatos.'], ['Reading', 20, 'Lee un texto y extrae ideas, argumentos y vocabulario.'], ['Pronunciation', 10, 'Shadowing, contrastes y ritmo.'], ['Repaso', 10, 'Recuperación activa y registro de errores.']];

  // guarda la pantalla activa y la selección actual del usuario.
  let activePage = 'home';
  let activeLevel = 'A1';
  let searchTerm = '';
  let statusFilter = 'all';
  let selectedDay;
  let quizIndex = 0;

  // calcula el avance con los temas y las sesiones que marcó el usuario.
  const countCompleted = ids => ids.filter(id => progress.done[id]).length;
  const countCompletedDays = () => sessions.filter(d => progress.days[d.id]).length;
  const percentage = (a, b) => b ? Math.round(a / b * 100) : 0;
  const renderProgressBar = (a, b) => `<div class="bar" role="progressbar" aria-valuenow="${percentage(a, b)}" aria-valuemin="0" aria-valuemax="100"><div style="width:${percentage(a, b)}%"></div></div>`;

  // reutiliza el encabezado y los botones de navegación entre pantallas.
  const renderIntro = (title, desc, tag = 'Temario académico') => `<div class="intro"><div class="eyebrow">${escapeHtml(tag)}</div><h1>${escapeHtml(title)}</h1><p>${escapeHtml(desc)}</p></div>`;
  const renderNavigationButton = (label, go) => `<button class="btn secondary" data-go="${go}">${label} →</button>`;

  // usa la fecha local para determinar qué sesión corresponde a hoy.
  function getLocalDate() {
    const n = new Date();
    return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
  }

  // si hoy queda fuera del plan, abre la primera sesión pendiente o la última.
  function getRelevantSession() {
    return sessions.find(d => dateOf(d) === getLocalDate()) || sessions.find(d => !progress.days[d.id]) || sessions[sessions.length - 1];
  }

  // muestra las opciones personales solo mientras haya una sesión activa.
  const privatePages = new Set(['dashboard', 'account', 'calendar', 'evaluation', 'learning']);
  const canVisit = page => account ? page !== 'access' : !privatePages.has(page);

  // muestra las secciones y resalta la pantalla activa.
  function renderNavigation() {
    getElement('nav').innerHTML = navigationGroups.map(([name, links]) => `<div class="nav-label">${name}</div>${links.filter(([id]) => canVisit(id)).map(([id, ic, label]) => `<button class="nav-btn ${activePage === id ? 'active' : ''}" data-go="${id}" ${activePage === id ? 'aria-current="page"' : ''}><span>${ic}</span>${label}</button>`).join('')}`).join('');
    const label = activePage === 'access' ? ({ register: 'Crear cuenta', reset: 'Restablecer contraseña' }[authMode] ?? 'Iniciar sesión')
      : navigationGroups.flatMap(x => x[1]).find(x => x[0] === activePage)[2];
    getElement('crumb').textContent = 'Programa / ' + label;
  }

  // construye las tarjetas de resumen.
  function renderStat(label, value, sub = '') {
    return `<div class="card"><div class="stat-label">${label}</div><div class="stat">${value}</div><small>${sub}</small></div>`;
  }

  // escapa los datos antes de insertarlos en las celdas.
  function renderTable(head, rows) {
    return `<div class="table-wrap"><table><thead><tr>${head.map(x => `<th>${escapeHtml(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${escapeHtml(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  // presenta el programa y permite recorrer la biblioteca sin iniciar sesión.
  function renderHome() {
    return `<section class="hero landing-hero">
      <div class="eyebrow">Dreex English Lab</div>
      <h1>Del inglés básico<br>al B2+</h1>
      <p>Una ruta de 59 sesiones para reforzar los fundamentos, conversar con más fluidez y usar el inglés con autonomía.</p>
      <div class="actions">
        ${account ? '<button class="btn" data-go="dashboard">Continuar estudio →</button>' : '<button class="btn" data-auth="register">Crear cuenta local →</button>'}
        <button class="btn secondary" data-go="resources">Explorar la biblioteca</button>
      </div>
    </section>
    <section class="section" aria-labelledby="scope-title">
      <h2 id="scope-title">Qué vas a practicar</h2>
      <div class="grid scope-grid">
        <article class="card"><h3>A1–A2 · Fundamentos</h3><p>Construye frases, cuenta experiencias y resuelve conversaciones cotidianas.</p></article>
        <article class="card"><h3>B1 · Independencia</h3><p>Resume textos y audios, explica tus ideas y escribe con estructura.</p></article>
        <article class="card"><h3>B2–B2+ · Fluidez</h3><p>Argumenta, ajusta el registro y mide tu avance con diagnósticos y simulacros.</p></article>
      </div>
    </section>
    <section class="section" aria-labelledby="home-resources">
      <div class="row wrap"><h2 id="home-resources">Recursos de estudio</h2><button class="btn secondary" data-go="resources">Ver toda la biblioteca →</button></div>
      <div class="grid library-grid">${[course.resources[0], course.resources[3], course.resources[5]].map(renderResourceCard).join('')}</div>
    </section>
    <section class="section" aria-labelledby="home-books">
      <div class="row wrap"><h2 id="home-books">Libros recomendados</h2><button class="btn secondary" data-go="resources" data-anchor="bookList">Ver todos los libros →</button></div>
      <div class="grid library-grid">${course.books.slice(0, 3).map(renderBookCard).join('')}</div>
    </section>`;
  }

  // muestra el acceso local o la configuración personal de la rutina.
  function renderAccount() {
    if (!account) {
      if (authMode === 'reset') return renderPasswordReset();
      const registering = authMode === 'register';
      const serverMode = localAccounts.serverMode;
      const description = serverMode ? 'Inicia sesión con tu correo. Tu plan y tu avance se guardan en este navegador.'
        : 'Tu cuenta, tu plan y tu avance se guardan en este navegador.';
      return `${renderIntro(registering ? 'Crea tu cuenta' : 'Inicia sesión', description, serverMode ? 'Servidor de Dreex' : 'Cuenta local')}
        <div class="card account-card">
          ${!serverMode && !registering ? '<p class="notice">Para entrar como administrador, <a href="http://localhost:8000/">abre Dreex desde el servidor local</a>.</p>' : ''}
          ${passwordResetDone ? '<p class="notice" role="status">Contraseña actualizada. Ya puedes iniciar sesión.</p>' : ''}
          <form id="accountForm" data-mode="${authMode}">
            ${registering ? '<label class="label" for="accountName">Nombre</label><input id="accountName" name="name" type="text" maxlength="80" autocomplete="name" required>' : ''}
            <label class="label" for="accountEmail">Correo electrónico</label>
            <input id="accountEmail" name="email" type="email" maxlength="254" autocomplete="username" required>
            <label class="label" for="accountPassword">Contraseña</label>
            <input id="accountPassword" name="password" type="password" autocomplete="${registering ? 'new-password' : 'current-password'}" ${registering ? 'minlength="8" aria-describedby="passwordHint"' : ''} required>
            ${registering ? '<small id="passwordHint">Usa al menos 8 caracteres.</small>' : ''}
            <p class="form-status" role="status"></p>
            <button class="btn" type="submit">${registering ? 'Crear cuenta' : 'Entrar'}</button>
            <button class="btn secondary" type="button" data-auth="${registering ? 'login' : 'register'}">${registering ? 'Ya tengo cuenta' : 'Crear una cuenta'}</button>
            ${registering ? '' : '<button class="btn secondary" type="button" data-auth="reset">Olvidé mi contraseña</button>'}
          </form>
        </div>`;
    }

    const plan = progress.plan ?? { start: getLocalDate(), minutes: 60, days: [1, 2, 3, 4, 5] };
    return `${renderIntro('Mi cuenta y plan', 'Elige cuándo estudiar y cuánto tiempo dedicarle a cada sesión.', 'Cuenta local')}
      <div class="card account-card">
        <div class="row wrap"><div><h2>${escapeHtml(account.name)}</h2><small>${escapeHtml(account.email)}</small></div><button id="signOut" class="btn secondary">Cerrar sesión</button></div>
        <form id="planForm" class="section">
          <label class="label" for="planStart">Fecha de inicio</label>
          <input id="planStart" type="date" name="start" max="9998-12-31" value="${escapeHtml(plan.start)}" required>
          <label class="label" for="planMinutes">Minutos por sesión</label>
          <input id="planMinutes" type="number" name="minutes" min="30" max="240" value="${plan.minutes}" required>
          <fieldset><legend>Días de estudio</legend>
            <div class="plan-days">${[1, 2, 3, 4, 5, 6, 0].map(day => `<label><input type="checkbox" name="day" value="${day}" ${plan.days.includes(day) ? 'checked' : ''}> ${studyPlan.weekdays[day]}</label>`).join('')}</div>
          </fieldset>
          <p class="form-status" role="status"></p>
          <button class="btn" type="submit">Guardar plan</button>
          <button class="btn secondary" type="button" data-go="calendar">Ver calendario</button>
        </form>
        <section class="section" aria-labelledby="recoveryHeading">
          <h2 id="recoveryHeading">Recuperación de contraseña</h2>
          <p>Guarda un código en un lugar seguro. Cada código se usa una sola vez y generar uno nuevo reemplaza al anterior.</p>
          <button class="btn secondary" id="createRecoveryCode" type="button">Generar código de recuperación</button>
          <p id="recoveryStatus" class="form-status" role="status"></p>
        </section>
      </div>`;
  }

  // pide el código guardado y confirma la contraseña antes de reemplazarla.
  function renderPasswordReset() {
    return `${renderIntro('Restablecer contraseña', 'Usa el código generado en Mi cuenta desde este navegador.', 'Cuenta local')}
      <div class="card account-card">
        <form id="resetPasswordForm">
          <label class="label" for="resetEmail">Correo electrónico</label>
          <input id="resetEmail" name="email" type="email" autocomplete="username" maxlength="254" required>
          <label class="label" for="resetCode">Código de recuperación</label>
          <input id="resetCode" name="code" type="text" autocomplete="off" spellcheck="false" autocapitalize="off" maxlength="64" required>
          <label class="label" for="resetPassword">Nueva contraseña</label>
          <input id="resetPassword" name="password" type="password" autocomplete="new-password" minlength="8" required>
          <label class="label" for="resetConfirmation">Confirma la nueva contraseña</label>
          <input id="resetConfirmation" name="confirmation" type="password" autocomplete="new-password" minlength="8" required>
          <p class="form-status" role="status"></p>
          <button class="btn" type="submit">Restablecer contraseña</button>
          <button class="btn secondary" type="button" data-auth="login">Volver a iniciar sesión</button>
        </form>
      </div>`;
  }

  async function showRecoveryCode(button) {
    if (!account || button.disabled) return;
    const status = getElement('recoveryStatus');
    button.disabled = true;
    try {
      const code = await localAccounts.createRecoveryCode();
      status.textContent = code;
      button.textContent = 'Generar otro código';
    } catch (error) {
      status.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  }

  async function submitPasswordReset(form) {
    if (account) return;
    const fields = new FormData(form);
    const button = form.querySelector('[type="submit"]');
    const status = form.querySelector('.form-status');
    if (button.disabled) return;
    if (fields.get('password') !== fields.get('confirmation')) {
      status.textContent = 'Las contraseñas no coinciden.';
      return;
    }
    button.disabled = true;
    status.textContent = 'Comprobando el código…';
    try {
      await localAccounts.resetPassword(fields.get('email'), fields.get('code'), fields.get('password'));
      if (!account && activePage === 'access' && authMode === 'reset') {
        authMode = 'login';
        passwordResetDone = true;
        navigateTo('access');
      }
    } catch (error) {
      status.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  }

  function switchAccount(nextAccount) {
    catalogRequest++;
    pedagogyLibrary.units = baselineAcademy.units;
    pedagogyLibrary.graph = baselineAcademy.graph;
    pedagogyLibrary.archive = [];
    account = nextAccount;
    passwordResetDone = false;
    authMode = 'login';
    loadProgress();
    sessions = studyPlan.schedule(baseSessions, progress.plan);
    selectedDay = getRelevantSession().id;
    activeLevel = 'A1';
    quizIndex = 0;
    currentLearningUnit = '';
    currentLearningPhase = '';
    learnerReviews = [];
    reviewsOwner = '';
  }

  async function submitAccount(form) {
    const fields = new FormData(form);
    const button = form.querySelector('[type="submit"]');
    const status = form.querySelector('.form-status');
    if (button.disabled) return;
    button.disabled = true;
    status.textContent = 'Comprobando la cuenta…';
    try {
      const registering = form.dataset.mode === 'register';
      const nextAccount = await localAccounts.signIn(fields.get('email'), fields.get('password'), registering ? fields.get('name') : undefined);
      switchAccount(nextAccount);
      navigateTo(registering || !progress.plan ? 'account' : 'dashboard');
    } catch (error) {
      status.textContent = error.message || 'No pudimos abrir la cuenta local.';
    } finally {
      button.disabled = false;
    }
  }

  function submitPlan(form) {
    if (!account) return;
    const fields = new FormData(form);
    const status = form.querySelector('.form-status');
    const plan = studyPlan.normalize({
      start: fields.get('start'),
      minutes: fields.get('minutes'),
      days: fields.getAll('day').map(Number)
    });
    if (!plan) {
      status.textContent = 'Elige una fecha válida, al menos un día y entre 30 y 240 minutos por sesión.';
      return;
    }
    progress.plan = plan;
    sessions = studyPlan.schedule(baseSessions, plan);
    selectedDay = getRelevantSession().id;
    saveProgress();
    status.textContent = storageOK ? 'Plan guardado. Tu calendario ya refleja los cambios.' : 'El plan se aplicó a esta sesión. El navegador no pudo guardarlo.';
  }

  // asigna a cada ficha una imagen local relacionada con su uso.
  const resourceArt = { Diagnóstico: 'exam', Gramática: 'reference', Vocabulario: 'cards',
    Repaso: 'cards', Listening: 'audio', Reading: 'news', Writing: 'writing',
    Speaking: 'speaking', Evaluación: 'exam', Referencia: 'reference' };
  const bookArt = ['reference', 'cards', 'book', 'writing', 'audio', 'book', 'exam'];
  const libraryArt = art => `<div class="library-art art-${art}" aria-hidden="true"></div>`;

  function renderResourceCard([category, name, description, url]) {
    return `<article class="card resource library-card">
      ${libraryArt(resourceArt[category] ?? 'reference')}
      <div class="library-copy"><span class="pill">${escapeHtml(category)}</span>
        <h3>${escapeHtml(name)}</h3><p>${escapeHtml(description)}</p>
        <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="btn secondary">Abrir recurso ↗</a>
      </div>
    </article>`;
  }

  function renderBookCard([name, author, usage], index) {
    return `<article class="card resource library-card">
      ${libraryArt(bookArt[index] ?? 'book')}
      <div class="library-copy"><span class="pill">${escapeHtml(usage)}</span>
        <h3>${escapeHtml(name)}</h3><p>${escapeHtml(author)}</p>
      </div>
    </article>`;
  }

  // muestra el avance general y la actividad recomendada.
  function renderDashboard() {
    const day = getRelevantSession(),
      c = countCompleted(allIds),
      g = allIds.filter(x => x.startsWith('grammar-'));
    return `<div class="hero">
      <div class="eyebrow">Mi progreso</div>
      <h1>${account ? escapeHtml(account.name) + ', tu ruta de estudio' : 'Tu ruta de estudio'}</h1>
      <p>Una ruta de 59 sesiones para cerrar lagunas de A1 a B2, ganar fluidez y construir una base para C1.</p>
      <div class="actions"><button class="btn" data-day="${day.id}">Continuar estudio →</button><button class="btn secondary" data-go="evaluation">Hacer diagnóstico</button>
      </div>
      </div>${!storageOK ? '<div class="notice">El navegador no pudo guardar tu avance en esta sesión.</div>' : ''}<div class="grid">${renderStat('Tiempo planificado', formatHours(sessions.length * sessionMinutes()) + ' h', `${sessionMinutes()} min por sesión`)}${renderStat('Días completados', countCompletedDays() + '/59', `${formatHours(countCompletedDays() * sessionMinutes())} h planificadas completadas`)}${renderStat('Gramática', countCompleted(g) + '/118', 'Temas marcados como dominados')}${renderStat('Inventario total', percentage(c, totalTopics) + '%', `${c} de ${totalTopics} elementos`)}</div>
      <div class="section grid two">
      <div class="card">
      <div class="eyebrow">Tu próxima sesión</div>
      <h2>${escapeHtml(day.label)} · ${escapeHtml(course.weeks[day.wi][1])}</h2>
      <p>${escapeHtml(day.task)}</p>
      <p class="muted">${escapeHtml(course.weeks[day.wi][2])}</p><button class="btn" data-day="${day.id}">Ver sesión</button>
      </div>
      <div class="card">
      <h2>Progreso de cobertura</h2>
      <p class="muted">Autoevaluación; no equivale a un nivel certificado.</p>${Object.keys(studySections).map(k => {
      const ids = allIds.filter(x => x.startsWith(k + '-') || k === 'vocab' && x.startsWith('wordform-') || k === 'idioms' && x.startsWith('functions-') || k === 'writing' && x.startsWith('connectors-'));
      return `<div class="row"><small>${escapeHtml(studySections[k][0])}</small><small>${countCompleted(ids)}/${ids.length}</small></div>${renderProgressBar(countCompleted(ids), ids.length)}`;
    }).join('')}</div>
      </div>
      <div class="section card">
      <h2>Rutina por sesión</h2>${renderTable(['Bloque', 'Min', 'Actividad'], studyPlan.routineFor(routine, progress.plan))}</div>
      <div class="section card">
      <h2>Ruta académica</h2>${renderTable(['Módulo', 'Objetivo'], [['A1.1 / A1.2', 'Fundamentos y comunicación básica'], ['A2.1 / A2.2', 'Tiempos y autonomía cotidiana'], ['B1.1 / B1.2', 'Gramática intermedia y conversación'], ['B2.1 / B2.2', 'Estructuras complejas y fluidez'], ['B2+', 'Consolidación y transición a C1']])}<p class="notice">Avanza rápido por los temas que ya dominas. Un B2 no exige perfección ni un inventario universal de palabras; la meta es utilizar el idioma con independencia y precisión suficiente.</p>
      </div>`;
  }

  // presenta el tema y recupera el estado de su casilla.
  function renderItem(id, entry, i) {
    const a = Array.isArray(entry) ? entry : [entry];
    return `<label class="item ${progress.done[id] ? 'done' : ''}"><input type="checkbox" data-check="${id}" ${progress.done[id] ? 'checked' : ''}><div><b>${escapeHtml(a[0])}</b>${a[1] ? `<div class="example">${escapeHtml(a[1])}</div>` : ''}${a[2] ? `<div class="detail">${escapeHtml(a.slice(2).join(' · '))}</div>` : ''}</div><span class="item-id">${String(i + 1).padStart(2, '0')}</span></label>`;
  }

  // busca por texto y filtra por estado sin cambiar el orden del temario.
  function renderItems(k, arr, prefix = k) {
    const matched = arr.map((e, i) => ({
      e,
      i,
      id: `${prefix}-${i}`
    })).filter(x => {
      const searchable = Array.isArray(x.e) ? (account ? x.e.join(' ') : x.e[0]) : x.e;
      const text = searchable.toLowerCase();
      return text.includes(searchTerm.toLowerCase()) && (statusFilter === 'all' || (statusFilter === 'done' ? progress.done[x.id] : !progress.done[x.id]));
    });
    if (!account) {
      return matched.length ? `<ul class="items">${matched.map(({ e }) =>
        `<li class="card">${escapeHtml(Array.isArray(e) ? e[0] : e)}</li>`).join('')}</ul>` : '<div class="empty">No hay resultados.</div>';
    }
    return `<div class="row"><small>${countCompleted(arr.map((_, i) => `${prefix}-${i}`))}/${arr.length} dominados</small><small>${matched.length} visibles</small></div>${renderProgressBar(countCompleted(arr.map((_, i) => `${prefix}-${i}`)), arr.length)}<div class="items">${matched.map(x => renderItem(x.id, x.e, x.i)).join('') || '<div class="empty">No hay resultados.</div>'}</div>`;
  }

  // mantiene visibles los controles de búsqueda del módulo.
  function renderToolbar() {
    return `<div class="toolbar"><input id="search" type="search" placeholder="Buscar en este módulo…" value="${escapeHtml(searchTerm)}" aria-label="Buscar temas">${account ? `<select id="filter" aria-label="Filtrar por avance"><option value="all" ${statusFilter === 'all' ? 'selected' : ''}>Todos</option><option value="pending" ${statusFilter === 'pending' ? 'selected' : ''}>Pendientes</option><option value="done" ${statusFilter === 'done' ? 'selected' : ''}>Dominados</option></select>` : ''}
      </div>`;
  }

  // presenta la teoría y deja las respuestas ocultas hasta que se quieran consultar.
  function renderLesson(key) {
    const lesson = studyLessons[key];
    return `<section class="section card lesson" aria-labelledby="lesson-${key}">
      <h2 id="lesson-${key}">${escapeHtml(lesson.title)}</h2>
      <h3>Teoría</h3>
      <p>${escapeHtml(lesson.theory)}</p>
      <p class="lesson-example"><b>Ejemplo</b> <span lang="en">${escapeHtml(lesson.example)}</span></p>
      ${lesson.passage ? `<blockquote lang="en">${escapeHtml(lesson.passage)}</blockquote>` : ''}
      ${lesson.transcript ? `<div class="lesson-audio">
        <button class="btn secondary" type="button" id="playLesson">Escuchar el anuncio con voz sintética</button>
        <p id="lessonAudioStatus" role="status"></p>
        <details><summary>Leer transcripción</summary><p lang="en">${escapeHtml(lesson.transcript)}</p></details>
      </div>` : ''}
      <h3>Actividades</h3>
      <ol class="lesson-tasks">
        ${lesson.tasks.map(([prompt, answer]) => `<li><p>${escapeHtml(prompt)}</p>
          <details><summary>Ver respuesta orientativa</summary><p>${escapeHtml(answer)}</p></details>
        </li>`).join('')}
      </ol>
    </section>`;
  }

  // usa una voz inglesa instalada en el dispositivo para el ejercicio de escucha.
  function playListeningLesson(transcript = studyLessons.listening.transcript, statusId = 'lessonAudioStatus', onComplete, rate = 0.9) {
    const status = getElement(statusId);
    const speech = window.speechSynthesis;
    const voice = speech?.getVoices().find(item => item.localService && /^en\b/i.test(item.lang));
    if (!voice || !window.SpeechSynthesisUtterance) {
      status.textContent = 'No hay una voz local en inglés disponible. Puedes abrir la transcripción para seguir la actividad.';
      return;
    }
    speech.cancel();
    const announcement = new window.SpeechSynthesisUtterance(transcript);
    announcement.voice = voice;
    announcement.lang = voice.lang;
    announcement.rate = rate;
    announcement.onstart = () => { status.textContent = 'Reproduciendo el anuncio…'; };
    announcement.onend = () => { status.textContent = 'Terminó el anuncio.'; onComplete?.(); };
    announcement.onerror = event => {
      if (!['canceled', 'interrupted'].includes(event.error)) {
        status.textContent = 'No se pudo reproducir el anuncio. Puedes leer la transcripción.';
      }
    };
    speech.speak(announcement);
  }

  // reúne las indicaciones de estudio por módulo.
  const guidance = {
    grammar: 'Por cada tema: explica la regla, crea tres ejemplos originales, transforma uno a pregunta y negación si corresponde, y úsalo en una conversación. Marca solo si puedes utilizarlo sin ayuda.',
    vocab: 'Por campo: selecciona vocabulario de Oxford, registra palabras en contexto, sinónimos y collocations. Produce un texto y un monólogo. La lista contiene campos de estudio, no 4,000–6,000 palabras individuales.',
    phrasal: 'Aprende significado, separabilidad y contexto. Turn the computer off / turn it off; look after the children / look after them. Escribe dos ejemplos por verbo.',
    collocations: 'Escribe oraciones personales y emplea las combinaciones en una conversación. Evita memorizar traducciones literales.',
    idioms: 'Practica las expresiones en contexto y usa un registro apropiado; no fuerces los modismos.',
    pronunciation: 'Escucha ejemplos en Cambridge Dictionary, graba tu voz y compara. Practica inteligibilidad, no eliminación del acento.',
    listening: 'Elige un audio B2. Escúchalo sin subtítulos, toma notas, comprueba con transcripción y resume oralmente. Registra tus errores de comprensión.',
    speaking: 'Graba un monólogo, conversa con un interlocutor y revisa errores. Practica entrevistas, negociación B2B, ciberseguridad y temas cotidianos.',
    reading: 'Lee sin traductor primero, identifica tesis e intención, responde preguntas y escribe un resumen. Comprueba las inferencias con el texto.',
    writing: 'Escribe 140–190 palabras para practicar Cambridge B2 First; revisa contenido, logro comunicativo, organización y lenguaje.'
  };

  // muestra el piloto y restaura el último intento de este perfil.
  function renderAcademyUnit(unit) {
    const attempt = progress.academyAttempts[unit.id];
    const previous = attempt?.revision === unit.revision
      ? academyAssessment.grade(unit, unit.questions.map(question => attempt.choices?.[question.id]))
      : null;
    return `<section class="card lesson academy-unit" aria-labelledby="${unit.id}">
      <div class="eyebrow">Unidad interactiva · ${unit.level}</div>
      <h2 id="${unit.id}">${escapeHtml(unit.title)}</h2>
      <p>${escapeHtml(unit.objective)}</p>
      ${unit.explanations.map(({ title, text, example }) => `
        <h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p>
        <p class="lesson-example" lang="en">${escapeHtml(example)}</p>`).join('')}
      <h3>Lee el diálogo</h3>
      <blockquote lang="en">${escapeHtml(unit.context)}</blockquote>
      <h3>Comprueba lo aprendido</h3>
      <form class="academy-form" data-unit="${unit.id}">
        ${unit.questions.map((question, index) => `
          <fieldset><legend>${index + 1}. ${escapeHtml(question.prompt)}</legend>
            ${question.choices.map((choice, option) => `
              <label><input type="radio" name="${question.id}" value="${option}" required
                ${previous?.choices[index] === String(option) ? 'checked' : ''}>
                <span>${escapeHtml(choice)}</span></label>`).join('')}
          </fieldset>`).join('')}
        <button class="btn" type="submit">Comprobar respuestas</button>
        <div class="academy-result" role="status">${previous ? renderAcademyResult(previous) : ''}</div>
      </form>
      <h3>Aplica lo aprendido</h3>
      <p>${escapeHtml(unit.transfer)}</p>
      <details><summary>Ver una respuesta posible</summary><p lang="en">${escapeHtml(unit.model)}</p></details>
    </section>`;
  }

  function renderAcademyResult(result) {
    return `<p><b>${result.score} de ${result.results.length} respuestas correctas</b></p>
      <ol>${result.results.map(({ question, correct }) => `
        <li><b>${correct ? 'Correcta' : 'Para revisar'}</b>
          · ${escapeHtml(question.choices[question.answer])}. ${escapeHtml(question.feedback)}</li>`).join('')}</ol>`;
  }

  function submitAcademyUnit(form) {
    if (!account) return;
    const unit = academyCatalog.find(item => item.id === form.dataset.unit);
    if (!unit) return;
    const fields = new FormData(form);
    const target = form.querySelector('.academy-result');
    const result = academyAssessment.grade(unit, unit.questions.map(question => fields.get(question.id)));
    if (!result) {
      target.textContent = 'Responde todas las preguntas antes de comprobar.';
      return;
    }
    progress.academyAttempts[unit.id] = {
      revision: unit.revision,
      choices: Object.fromEntries(unit.questions.map((question, index) => [question.id, result.choices[index]]))
    };
    saveProgress();
    target.innerHTML = renderAcademyResult(result);
    if (!storageOK) target.insertAdjacentHTML('beforeend', '<p>El navegador no pudo guardar el intento.</p>');
  }

  // muestra el módulo seleccionado y sus controles.
  function renderStudy() {
    const [title, desc] = studySections[activePage];
    let content;
    if (activePage === 'grammar') {
      content = `<div class="tabs" style="margin-bottom:14px">${Object.keys(course.grammar).map(l => `<button class="tab ${l === activeLevel ? 'active' : ''}" data-level="${l}">${l}${account ? ` · ${countCompleted(course.grammar[l].map((_, i) => `grammar-${l}-${i}`))}/${course.grammar[l].length}` : ''}</button>`).join('')}</div>${account ? academyCatalog.filter(unit => unit.level === activeLevel).map(renderAcademyUnit).join('') + renderLesson(activeLevel) : ''}${renderToolbar()}<div id="results">${renderItems('grammar', course.grammar[activeLevel], `grammar-${activeLevel}`)}</div>`;
    } else {
      const complementary = { vocab: 'wordform', idioms: 'functions', writing: 'connectors' }[activePage];
      content = `${account ? renderLesson(activePage) : ''}${renderToolbar()}<div id="results">${renderSectionItems()}</div>${account && complementary ? renderLesson(complementary) : ''}`;
    }
    const accessNotice = account ? `<div class="notice">${guidance[activePage]}</div>` :
      '<div class="notice"><p>Inicia sesión para acceder a la teoría y las actividades.</p><button class="btn" data-auth="login">Iniciar sesión</button></div>';
    const activePractice = account ? `<div class="section card"><h2>Práctica activa</h2>
      <p>${escapeHtml(practice[activePage])}</p>${renderNavigationButton('Recursos recomendados', 'resources')}</div>` : '';
    return `${renderIntro(title, desc)}${accessNotice}${content}${activePractice}`;
  }

  // sugiere una práctica breve para cada módulo.
  const practice = {
    grammar: 'Escribe y di en voz alta ejemplos de cinco temas pendientes. Vuelve a probarlos mañana y dentro de siete días.',
    vocab: 'Elige un campo y escribe 10 expresiones útiles. Explica un problema relacionado con el tema en 2 minutos.',
    phrasal: 'Cuenta una historia utilizando bring up, figure out, end up, put off y work out. Comprueba su significado en contexto.',
    collocations: 'Describe una reunión de trabajo usando make a decision, meet a deadline, raise concerns y reach an agreement.',
    idioms: 'Debate si estudiar en casa es mejor que asistir a clases; usa al menos cinco expresiones funcionales.',
    pronunciation: 'Lee y graba: “I think we should leave the ship before three.” Compara con audios de palabras individuales y repite.',
    listening: 'Escoge un audio B2 del British Council, responde su actividad y graba un resumen de 90 segundos.',
    speaking: 'Topic: Should companies invest more in cybersecurity? Da tu postura, dos razones, un ejemplo y responde una objeción.',
    reading: 'Lee un artículo de BBC News, identifica la tesis, tres hechos, una opinión y cinco expresiones.',
    writing: 'Write an essay: Is remote work beneficial for employees and employers? Discuss both sides and give your opinion (140–190 words).'
  };

  // añade los contenidos complementarios del módulo cuando corresponda.
  function renderSectionItems() {
    let out = renderItems(activePage, course[activePage]);
    if (activePage === 'vocab') out += `<div class="section"><h2>Word formation</h2>${account ? '<p class="muted">Prefijos: un-, dis-, mis-, re-, over-, under-, inter-. Sufijos: -tion, -ment, -ness, -ity, -able, -ful, -less, -ly.</p>' : ''}${renderItems('wordform', course.wordform.map(x => [x[0], x.slice(1).join(' · ')]))}</div>`;
    if (activePage === 'idioms') out += `<div class="section"><h2>Funciones comunicativas</h2>${renderItems('functions', course.functions)}</div>`;
    if (activePage === 'writing') out += `<div class="section"><h2>Conectores</h2>${renderItems('connectors', course.connectors)}</div>`;
    if (account && activePage === 'pronunciation') out += `<div class="section card"><h2>Contrastes fonéticos</h2>${renderTable(['Palabra 1', 'Palabra 2', 'Contraste'], [['Ship', 'Sheep', '/ɪ/ — /iː/'], ['Live', 'Leave', '/ɪ/ — /iː/ (live, verbo)'], ['Full', 'Fool', '/ʊ/ — /uː/'], ['Bad', 'Bed', '/æ/ — /e/'], ['Think', 'Sink', '/θ/ — /s/'], ['Three', 'Tree', '/θ/ — /t/'], ['Vote', 'Boat', '/v/ — /b/'], ['Rice', 'Rise', '/s/ — /z/'], ['Cheap', 'Jeep', '/tʃ/ — /dʒ/'], ['Hat', 'Hot', '/æ/ — /ɒ/ (británico)']])}</div>`;
    return out;
  }

  // muestra la sesión elegida, las notas y el resto de las semanas.
  function renderCalendar() {
    const d = sessions.find(x => x.id === selectedDay) || getRelevantSession();
    const isToday = getLocalDate();
    return `${renderIntro('Calendario diario', `59 sesiones de ${sessionMinutes()} minutos. Las evaluaciones pueden sustituir los bloques habituales.`, 'Plan de estudio')}<div class="grid">${renderStat('Días realizados', countCompletedDays() + '/59')}${renderStat('Horas planificadas completadas', formatHours(countCompletedDays() * sessionMinutes()) + ' / ' + formatHours(sessions.length * sessionMinutes()))}${renderStat('Pendientes', 59 - countCompletedDays())}</div>
      ${renderLearningCalendar()}
      <div class="section card" id="daypanel">
      <div class="row wrap">
      <div>
      <div class="eyebrow">Sesión ${sessions.indexOf(d) + 1} / 59</div>
      <h2>${escapeHtml(d.label)} · ${escapeHtml(course.weeks[d.wi][1])}</h2>
      </div><button class="btn secondary" data-day="${getRelevantSession().id}">Ir a sesión sugerida</button>
      </div>
      <p><b>Objetivo:</b> ${escapeHtml(d.task)}</p>
      <p class="muted">${escapeHtml(course.weeks[d.wi][2])}</p>${renderTable(['Bloque', 'Min', 'Tarea'], studyPlan.routineFor(routine, progress.plan))}<label class="label" for="dayNote">Evidencias, observaciones y resultados</label><textarea id="dayNote" placeholder="Ej.: audio escuchado, texto escrito, errores, puntuación…">${escapeHtml(progress.notes[d.id] || '')}</textarea>
      <div class="row wrap" style="margin-top:12px"><label><input type="checkbox" data-daycheck="${d.id}" ${progress.days[d.id] ? 'checked' : ''}> Sesión completada</label><button class="btn secondary" data-day="${sessions[Math.min(sessions.indexOf(d) + 1, 58)].id}">Siguiente sesión →</button>
      </div>
      </div>
      <div class="section">${course.weeks.map((w, wi) => {
      const dd = sessions.filter(x => x.wi === wi);
      return `<details class="card week" style="padding:0" ${wi === d.wi ? 'open' : ''}>
        <summary>
        <div>
        <div class="eyebrow" style="margin:0">${escapeHtml(progress.plan ? `${dd[0].label} – ${dd.at(-1).label}` : w[0])}</div><b>${escapeHtml(w[1])}</b><br><small>${escapeHtml(w[2])}</small>
        </div><span class="pill">${dd.filter(x => progress.days[x.id]).length}/${dd.length} días</span>
        </summary>
        <div class="week-body">${dd.map(x => `<div class="day ${dateOf(x) === isToday ? 'today' : ''}"><input aria-label="Completar ${escapeHtml(x.label)}" type="checkbox" data-daycheck="${x.id}" ${progress.days[x.id] ? 'checked' : ''}><div><b>${escapeHtml(x.label)}${dateOf(x) === isToday ? ' · Hoy' : ''}</b><div class="day-task">${escapeHtml(x.task)}</div></div><button class="btn secondary" data-day="${x.id}">Estudiar</button></div>`).join('')}</div>
        </details>`;
    }).join('')}</div>`;
  }

  // reúne el cuestionario, el diagnóstico y el historial de puntuaciones.
  function renderEvaluation() {
    const answered = Object.keys(progress.quiz).filter(x => Number(x) >= 0 && Number(x) < course.quiz.length),
      correct = answered.filter(i => progress.quiz[i] === course.quiz[i][3]).length,
      q = course.quiz[quizIndex],
      selected = progress.quiz[quizIndex];
    return `${renderIntro('Evaluación y diagnóstico', 'Mide tu punto de partida y comprueba el progreso con evidencias de las cuatro habilidades.', 'Control de calidad')}<div class="grid two">
      <div class="card">
      <h2>Diagnóstico de entrada</h2>
      <p class="muted">Completa las tareas sin traductor. Registra la evidencia; el HTML no puede evaluar el audio ni los textos automáticamente.</p>${[['Speaking', 'Graba una presentación de 5 min y un argumento de 3 min.'], ['Listening', 'Realiza una actividad B2 sin transcripción.'], ['Reading', 'Lee un artículo y responde preguntas de comprensión.'], ['Writing', 'Redacta un ensayo de 140–190 palabras.'], ['Use of English', 'Haz una muestra de Cambridge B2 First.']].map(([k, v]) => `<label class="label" for="diag-${k.replaceAll(' ', '-')}">${k} · ${v}</label><textarea style="min-height:65px" data-diag="${k}" id="diag-${k.replaceAll(' ', '-')}" placeholder="Resultado, evidencia o enlace">${escapeHtml(progress.diagnostic[k] || '')}</textarea>`).join('')}</div>
      <div class="card">
      <div class="row">
      <h2>Mini diagnóstico</h2><span class="pill">${q[0]}</span>
      </div><small>${quizIndex + 1} / ${course.quiz.length} · ${answered.length} respondidas · ${correct} correctas</small>${renderProgressBar(answered.length, course.quiz.length)}<h3>${escapeHtml(q[1])}</h3>${q[2].map((o, i) => `<button class="quiz-option ${selected !== undefined && i === q[3] ? 'correct' : selected === i ? 'wrong' : ''}" data-answer="${i}" ${selected !== undefined ? 'disabled' : ''}>${escapeHtml(o)}</button>`).join('')}${selected !== undefined ? `<div class="notice">${escapeHtml(q[4])}</div>` : ''}<div class="row wrap"><button class="btn secondary" data-quiz="${Math.max(quizIndex - 1, 0)}" ${quizIndex === 0 ? 'disabled' : ''}>Anterior</button><button class="btn" data-quiz="${Math.min(quizIndex + 1, course.quiz.length - 1)}" ${quizIndex === course.quiz.length - 1 ? 'disabled' : ''}>Siguiente</button><button class="btn secondary" id="resetQuiz">Reiniciar</button>
      </div>
      <p class="muted" style="margin-top:12px">12 preguntas originales de muestra. No cubren todo el temario ni equivalen a un examen certificado.</p>
      </div>
      </div>
      <div class="section grid two">
      <div class="card">
      <h2>Grados internos de dominio</h2>${renderTable(['Grado', 'Evidencia'], [['1', 'No conozco el tema'], ['2', 'Comprendo la teoría'], ['3', 'Resuelvo ejercicios'], ['4', 'Lo utilizo sin consultar material'], ['5', 'Lo utilizo espontáneamente']])}<p class="notice">Marca los temas cuando logres grado 4 o 5 y puedas repetirlo días después.</p>
      </div>
      <div class="card">
      <h2>Cambridge English Scale</h2>${renderTable(['Puntuación', 'Nivel'], [['140–159', 'B1'], ['160–172', 'B2 · Grade C'], ['173–179', 'B2 · Grade B (meta interna)'], ['180–190', 'C1 · Grade A']])}<p class="muted">Objetivo: 173–179 o más, procurando que ninguna habilidad quede debajo de B2. No es una equivalencia oficial de B2+.</p><a class="btn" href="${course.resources[13][3]}" target="_blank" rel="noopener noreferrer">Simulacros oficiales ↗</a>
      </div>
      </div>
      <div class="section card">
      <h2>Registro de evaluación semanal</h2>
      <p class="muted">Introduce una puntuación propia de 1 a 5 para cada competencia; no es una puntuación Cambridge.</p>
      <form id="scoreForm">
      <div class="grid">
      <div><label class="label" for="scoreDate">Fecha / semana</label><input type="text" id="scoreDate" required value="${escapeHtml(getLocalDate())}">
      </div>${['Fluidez', 'Vocabulario', 'Gramática', 'Pronunciación', 'Coherencia', 'Listening', 'Reading', 'Writing'].map((k, i) => `<div><label class="label" for="score${i}">${k}</label><input type="number" id="score${i}" min="1" max="5" step="1" required placeholder="1–5"></div>`).join('')}</div><label class="label" for="scoreNote">Observaciones</label><textarea id="scoreNote" placeholder="Evidencias, errores y metas de mejora"></textarea><button class="btn" type="submit">Guardar evaluación</button>
      </form>
      <div class="section">${progress.scores.length ? renderTable(['Fecha', 'Media /5', 'Detalle', 'Observaciones'], progress.scores.map(s => [s.date, (s.values.reduce((a, b) => a + b, 0) / 8).toFixed(2), s.values.map((v, i) => ['Flu', 'Voc', 'Gram', 'Pron', 'Coh', 'List', 'Read', 'Writ'][i] + ': ' + v).join(' · '), s.note])) : '<p class="muted">Aún no hay evaluaciones guardadas.</p>'}</div>
      </div>`;
  }

  // presenta el material de consulta y el texto que se puede copiar.
  function renderResources() {
    return `${renderIntro('Recursos y biblioteca', 'Consulta materiales para cada habilidad y elige un libro de apoyo. Los enlaces externos requieren conexión.', 'Material de estudio')}
      <section aria-labelledby="resourceList">
        <h2 id="resourceList">Recursos en línea</h2>
        <div class="grid library-grid">${course.resources.map(renderResourceCard).join('')}</div>
      </section>
      <section class="section" aria-labelledby="bookList">
        <h2 id="bookList">Biblioteca recomendada</h2>
        <div class="grid library-grid">${course.books.map(renderBookCard).join('')}</div>
      </section>
      ${account ? `<div class="section card">
      <h2>Prompt para tutor de conversación</h2><textarea id="prompt" readonly>Act as my English speaking coach. My current level is B2 and my goal is a solid B2+. Conduct a 30-minute conversation entirely in English about a challenging topic. Ask follow-up questions, challenge my opinions, and encourage natural vocabulary and accurate grammar. Do not interrupt every mistake. After each round, give me corrections, natural alternatives and feedback on fluency, grammar, vocabulary and coherence. Assess pronunciation only if you can actually hear my speech. Adapt the difficulty to my progress.</textarea><button class="btn secondary" id="copyPrompt">Copiar prompt</button>
      </div>` : ''}`;
  }

  // muestra el formulario y el historial de errores para repasar.
  function renderErrorLog() {
    return `${renderIntro('Registro de errores', 'Convierte cada error en una oportunidad de recuperación activa. Repasa al día siguiente y una semana después.', 'Cuaderno de trabajo')}<div class="card">
      <form id="errorForm"><label class="label" for="wrong">Error original</label><input type="text" id="wrong" required style="width:100%" placeholder="I have seen him yesterday."><label class="label" for="right">Corrección</label><input type="text" id="right" required style="width:100%" placeholder="I saw him yesterday."><label class="label" for="reason">Regla y ejemplo nuevo</label><textarea id="reason" required placeholder="Past simple con periodos pasados terminados."></textarea><button class="btn" type="submit">Guardar error</button>
      </form>
      </div>
      <div class="section card">
      <div class="row">
      <h2>Tu cuaderno</h2><span class="pill">${progress.errors.length} errores</span>
      </div>${progress.errors.length ? progress.errors.map((e, i) => `<div class="error-row"><div class="row"><small>${escapeHtml(e.date)}</small><button class="btn secondary" data-delete="${i}">Eliminar</button></div><p style="color:#b64c4c;margin:4px 0">${escapeHtml(e.wrong)}</p><p style="color:var(--green);margin:4px 0"><b>${escapeHtml(e.right)}</b></p><small>${escapeHtml(e.reason)}</small><div><label><input type="checkbox" data-reviewed="${i}" ${e.reviewed ? 'checked' : ''}> Repasado</label></div></div>`).join('') : '<div class="empty">Todavía no has registrado errores.</div>'}</div>`;
  }

  // conecta la academia con la sesión y conserva las evidencias fuera del progreso histórico.
  const baselineAcademy = { units:pedagogyLibrary.units, graph:pedagogyLibrary.graph };
  const learningErrors = pedagogyValidation.validate(pedagogyLibrary);
  let catalogRequest = 0;
  let curriculumRequest;
  const curriculumUrl = './docs/knowledge-graph-alpha.json';

  async function refreshLearningCatalog() {
    if (!account || !localAccounts.serverMode) return;
    const email = account.email;
    const request = ++catalogRequest;
    try {
      curriculumRequest ??= fetch(curriculumUrl).then(response => response.ok ? response.json() : null)
        .catch(() => null);
      const [response, curriculum] = await Promise.all([fetch('/api/learning/catalog'), curriculumRequest]);
      if (!response.ok || request !== catalogRequest || account?.email !== email) return;
      const { active, archive, graph } = await response.json();
      if (request !== catalogRequest || account?.email !== email || ![active, archive, graph].every(Array.isArray)) return;
      const units = [...new Map([...baselineAcademy.units, ...active].map(unit => [unit.id, unit])).values()];
      const nodes = [...new Map([...baselineAcademy.graph, ...graph].map(node => [node.id, node])).values()];
      const candidate = { ...pedagogyLibrary, units, graph:nodes };
      if (pedagogyValidation.validate(candidate).length) return;
      pedagogyLibrary.units = units;
      pedagogyLibrary.graph = nodes;
      pedagogyLibrary.archive = [...baselineAcademy.units, ...archive];
      if (curriculum?.schemaVersion === 1 && Array.isArray(curriculum.nodes) &&
          !pedagogyEngine.curriculumIssues(curriculum).length) pedagogyLibrary.curriculum = curriculum;
      if (activePage === 'learning' && !currentLearningPhase) preserveScroll(renderPage);
    } catch {
      // conserva el catálogo previo si la red o la validación fallan.
    }
  }
  let currentLearningUnit = '';
  let currentLearningPhase = '';
  let learningAudio = null;
  let learnerReviews = [];
  let reviewsOwner = '';

  function learningProfile() {
    try {
      const email = account.email;
      return { ...pedagogyStorage.load(localStorage, email), reviewAvailable: localAccounts.serverMode,
        reviews: reviewsOwner === email ? learnerReviews : [] };
    } catch {
      return null;
    }
  }

  function renderLearning() {
    const intro = renderIntro('Academia piloto', 'Practica con unidades originales y revisa las evidencias detrás de tu avance.', 'English Lab');
    const profile = learningProfile();
    if (learningErrors.length || !profile) return intro + '<p class="notice" role="status">La academia no está disponible en este momento. El progreso anterior se conserva.</p>';
    const unit = pedagogyLibrary.units.find(item => item.id === currentLearningUnit);
    return intro + (unit
      ? pedagogyView.unit(pedagogyLibrary, profile, unit, currentLearningPhase, getLocalDate(), escapeHtml)
      : pedagogyView.overview(pedagogyLibrary, profile, getLocalDate(), sessionMinutes(), escapeHtml));
  }

  function renderLearningCalendar() {
    const profile = learningProfile();
    return profile && !learningErrors.length
      ? pedagogyView.calendar(pedagogyLibrary, profile, getLocalDate(), escapeHtml) : '';
  }

  function openLearningUnit(id, phase = '') {
    if (!account || learningErrors.length || (id && !pedagogyLibrary.units.some(item => item.id === id))) return;
    window.speechSynthesis?.cancel();
    currentLearningUnit = id;
    currentLearningPhase = phase;
    learningAudio = null;
    navigateTo('learning');
    if (localAccounts.serverMode) {
      void refreshLearnerReviews();
      if (!phase) void refreshLearningCatalog();
    }
  }

  async function refreshLearnerReviews() {
    const email = account?.email;
    if (!email) return;
    try {
      const response = await fetch('/api/learning/reviews');
      if (!response.ok || account?.email !== email) return;
      const { reviews } = await response.json();
      if (account?.email !== email) return;
      const changed = JSON.stringify(reviews) !== JSON.stringify(learnerReviews);
      learnerReviews = reviews;
      reviewsOwner = email;
      if (changed && activePage === 'learning' && !currentLearningPhase) preserveScroll(renderPage);
    } catch {
      // mantiene la última vista si el servidor no está disponible.
    }
  }

  async function requestReview(unit, item, answer, audio) {
    const response = await fetch('/api/learning/reviews', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ unit: unit.id, revision: unit.revision, item: item.id, answer, audio })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error);
    return result.id;
  }

  function readSpeakingAudio(file) {
    const formats = { wav: 'audio/wav', webm: 'audio/webm', m4a: 'audio/mp4', mp4: 'audio/mp4', ogg: 'audio/ogg' };
    const type = formats[file?.name?.split('.').at(-1)?.toLowerCase()];
    if (!type || !file?.size || file.size > 1024 * 1024) throw new Error('Adjunta un audio WAV, WebM, M4A u Ogg de máximo 1 MB.');
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve({ type, data: reader.result.split(',')[1] });
      reader.onerror = () => reject(new Error('No se pudo leer la grabación.'));
      reader.readAsDataURL(file);
    });
  }

  async function submitProduction(form) {
    const email = account.email;
    const unit = pedagogyLibrary.units.find(item => item.id === currentLearningUnit);
    const profile = learningProfile();
    const status = form.querySelector('.form-status');
    const button = form.querySelector('[type="submit"]');
    const phase = form.dataset.pedagogyPhase;
    if (!unit || !profile || button.disabled || unit.id !== form.dataset.pedagogyUnit ||
        !pedagogyEngine.productionPhases.includes(phase) ||
        !pedagogyEngine.eligibility(pedagogyLibrary, profile, unit, phase, getLocalDate())) return;
    const item = unit.banks[phase][0];
    const fields = new FormData(form);
    button.disabled = true;
    status.textContent = 'Enviando entrega…';
    try {
      const audio = item.type === 'speaking' ? await readSpeakingAudio(fields.get(item.id)) : undefined;
      const answer = audio ? 'Grabación enviada a revisión.' : fields.get(item.id);
      const eventInput = { phase, day: getLocalDate(), answers: { [item.id]: answer } };
      if (!pedagogyEngine.record(pedagogyLibrary, profile, unit, eventInput)) throw new Error('Completa la entrega antes de enviarla.');
      if (account?.email !== email) return;
      const id = await requestReview(unit, item, answer, audio);
      const latest = { ...pedagogyStorage.load(localStorage, email), reviews: profile.reviews };
      const updated = pedagogyEngine.record(pedagogyLibrary, latest, unit, { ...eventInput, day: getLocalDate() });
      if (!updated) throw new Error('El servidor recibió tu entrega. Vuelve a abrir la unidad para consultar su estado.');
      updated.events.at(-1).reviewId = id;
      pedagogyStorage.save(localStorage, email, updated);
      if (account?.email === email && activePage === 'learning' && currentLearningUnit === unit.id) {
        currentLearningPhase = '';
        preserveScroll(renderPage);
        getElement('learningEvidence')?.focus?.();
      }
    } catch (error) {
      status.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  }

  async function sendLocalReview(button) {
    const email = account?.email;
    if (!email || !localAccounts.serverMode || button.disabled) return;
    const profile = learningProfile();
    const index = Number(button.dataset.sendReview);
    const event = profile?.events[index];
    const unit = pedagogyLibrary.units.find(item => item.id === event?.unitId && item.revision === event.revision);
    const row = event?.results?.[0];
    const item = unit?.banks[event?.phase]?.find(candidate => candidate.id === row?.itemId);
    if (!item || event.reviewId || item.type === 'speaking') return;
    button.disabled = true;
    try {
      const id = await requestReview(unit, item, row.answer);
      const latest = pedagogyStorage.load(localStorage, email);
      const saved = latest.events[index];
      if (saved?.unitId === event.unitId && pedagogyEngine.productionPhases.includes(saved.phase) && !saved.reviewId) {
        saved.reviewId = id;
        pedagogyStorage.save(localStorage, email, latest);
      }
      if (account?.email === email && activePage === 'learning') preserveScroll(renderPage);
    } catch (error) {
      const status = document.createElement('p');
      status.setAttribute('role', 'status');
      status.textContent = error.message;
      button.after(status);
    } finally {
      button.disabled = false;
    }
  }

  function submitLearning(form) {
    if (!account || activePage !== 'learning' || learningErrors.length) return;
    if (localAccounts.serverMode && pedagogyEngine.productionPhases.includes(form.dataset.pedagogyPhase)) {
      void submitProduction(form);
      return;
    }
    const profile = learningProfile();
    const status = form.querySelector('.form-status');
    if (!profile) {
      if (status) status.textContent = 'No se pudo abrir el historial local.';
      return;
    }
    const fields = new FormData(form);
    let updated;
    if (form.id === 'pedagogyGoal') {
      const goal = fields.get('goal');
      if (['', 'A1', 'A2', 'B1', 'B2'].includes(goal)) updated = { ...profile, goal };
    } else {
      const phase = form.dataset.pedagogyPhase;
      const unit = pedagogyLibrary.units.find(item => item.id === form.dataset.pedagogyUnit);
      if (!unit || currentLearningUnit !== unit.id || currentLearningPhase !== phase) return;
      const items = pedagogyEngine.itemsFor(profile, unit, phase, getLocalDate());
      const answers = Object.fromEntries(items.map(item => {
        let answer;
        if (item.type === 'multiple') answer = fields.getAll(item.id);
        else if (item.type === 'order' || item.type === 'match') {
          const slots = item.type === 'order' ? item.options : item.pairs;
          answer = slots.map((_, index) => fields.get(item.id + '-' + index));
        } else answer = fields.get(item.id);
        return [item.id, answer];
      }));
      updated = pedagogyEngine.record(pedagogyLibrary, profile, unit, {
        phase, day: getLocalDate(), answers, form: form.dataset.pedagogyForm,
        audio: getElement('pilotTranscript')?.open || learningAudio === 'transcript' ? 'transcript' : learningAudio, hints: items.filter(item => fields.get('hint-' + item.id) === 'yes').map(item => item.id)
      });
    }
    if (!updated) {
      if (status) status.textContent = 'Completa todas las respuestas con opciones válidas o vuelve a abrir esta actividad.';
      return;
    }
    try {
      pedagogyStorage.save(localStorage, account.email, updated);
    } catch {
      if (status) status.textContent = 'No se pudo guardar. Tus respuestas siguen en el formulario.';
      return;
    }
    currentLearningPhase = '';
    preserveScroll(renderPage);
    getElement('learningEvidence')?.focus?.();
  }

  // asocia cada pantalla principal con su función de renderizado.
  const views = {
    home: renderHome,
    dashboard: renderDashboard,
    account: renderAccount,
    access: renderAccount,
    calendar: renderCalendar,
    evaluation: renderEvaluation,
    learning: renderLearning,
    resources: renderResources,
    errors: renderErrorLog
  };
  function renderPage() {
    renderNavigation();
    const accountLink = getElement('accountLink');
    accountLink.textContent = account ? 'Mi cuenta y plan' : 'Iniciar sesión';
    accountLink.dataset.go = account ? 'account' : 'access';
    getElement('adminLink').hidden = account?.role !== 'admin';
    const reviewerLink = getElement('reviewerStudioLink');
    if (reviewerLink) reviewerLink.hidden = account?.role !== 'reviewer';
    const renderView = Object.hasOwn(views, activePage) ? views[activePage] : renderStudy;
    getElement('app').innerHTML = renderView();
    applyTheme();
  }

  // sincroniza el tema, el estado del botón y la luz de la lámpara.
  function applyTheme() {
    const dark = progress.theme === 'dark';
    document.body.classList.toggle('dark', dark);
    getElement('theme').setAttribute('aria-pressed', String(dark));
  }

  // restablece los filtros al cambiar de pantalla.
  function navigateTo(p, scroll = true) {
    if (!canVisit(p) || (p !== 'access' && !navigationGroups.flatMap(x => x[1]).some(x => x[0] === p))) return;
    if (['listening', 'learning'].includes(activePage) && p !== activePage) window.speechSynthesis?.cancel();
    activePage = p;
    searchTerm = '';
    statusFilter = 'all';
    getElement('sidebar').classList.remove('open');
    getElement('menu').setAttribute('aria-expanded', 'false');
    renderPage();
    if (scroll) window.scrollTo(0, 0);
  }

  // actualiza solo los resultados para mantener el foco en la búsqueda.
  function refreshResults() {
    if (activePage === 'grammar') getElement('results').innerHTML = renderItems('grammar', course.grammar[activeLevel], `grammar-${activeLevel}`);else getElement('results').innerHTML = renderSectionItems();
  }

  // mantiene la posición de lectura al volver a dibujar la pantalla.
  function preserveScroll(fn) {
    const y = window.scrollY;
    fn();
    window.scrollTo(0, y);
  }

  // espera a que el servidor cierre la sesión antes de actualizar la pantalla.
  function finishSignOut() {
    switchAccount(null);
    navigateTo('home');
  }

  function signOut() {
    const pending = localAccounts.signOut();
    if (pending) {
      pending.then(finishSignOut).catch(() => alert('No se pudo cerrar la sesión. Inténtalo de nuevo.'));
    } else finishSignOut();
  }

  // atiende los botones incluso cuando una pantalla se vuelve a dibujar.
  function handleClick(e) {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.auth) {
      passwordResetDone = false;
      authMode = d.auth;
      navigateTo('access');
    } else if (b.id === 'createRecoveryCode') {
      void showRecoveryCode(b);
    } else if (b.id === 'signOut') {
      signOut();
    } else if (d.sendReview !== undefined) {
      void sendLocalReview(b);
    } else if (d.learningUnit !== undefined) {
      openLearningUnit(d.learningUnit, d.learningPhase);
    } else if (d.learningHint && account) {
      const fieldset = b.closest('fieldset');
      fieldset.querySelector('input[type="hidden"]').value = 'yes';
      fieldset.querySelector('.learning-hint').hidden = false;
      b.disabled = true;
    } else if (d.learningAudio && account && activePage === 'learning') {
      const unit = pedagogyLibrary.units.find(item => item.id === d.learningAudio && item.id === currentLearningUnit);
      if (unit) playListeningLesson(unit.stimuli?.[currentLearningPhase]?.listening ?? unit.listening, 'pilotAudioStatus', () => {
        if (learningAudio !== 'transcript') learningAudio = 'heard';
      }, Number(getElement('pilotAudioRate')?.value) || 0.9);
    } else if (d.go) {
      if (d.go === 'learning') {
        openLearningUnit('');
        return;
      }
      navigateTo(d.go);
      if (d.anchor) getElement(d.anchor)?.scrollIntoView({ block: 'start' });
    } else if (d.level) {
      activeLevel = d.level;
      searchTerm = '';
      statusFilter = 'all';
      renderPage();
    } else if (d.day && canVisit('calendar')) {
      selectedDay = d.day;
      navigateTo('calendar', false);
      getElement('daypanel').scrollIntoView({
        block: 'start',
        behavior: 'smooth'
      });
    } else if (d.quiz !== undefined) {
      quizIndex = Number(d.quiz);
      preserveScroll(renderPage);
    } else if (d.answer !== undefined) {
      if (progress.quiz[quizIndex] === undefined) {
        progress.quiz[quizIndex] = Number(d.answer);
        saveProgress();
        preserveScroll(renderPage);
      }
    } else if (d.delete !== undefined) {
      if (confirm('¿Eliminar este error?')) {
        progress.errors.splice(Number(d.delete), 1);
        saveProgress();
        preserveScroll(renderPage);
      }
    } else if (b.id === 'resetQuiz') {
      if (confirm('¿Reiniciar las respuestas del mini diagnóstico?')) {
        progress.quiz = {};
        quizIndex = 0;
        saveProgress();
        preserveScroll(renderPage);
      }
    } else if (b.id === 'theme') {
      progress.theme = progress.theme === 'dark' ? 'light' : 'dark';
      saveProgress();
      applyTheme();
    } else if (b.id === 'menu') {
      const expanded = getElement('sidebar').classList.toggle('open');
      getElement('menu').setAttribute('aria-expanded', String(Boolean(expanded)));
    } else if (b.id === 'playLesson' && account) {
      playListeningLesson();
    } else if (b.id === 'copyPrompt' && account) {
      const t = getElement('prompt');
      t.select();
      try {
        navigator.clipboard.writeText(t.value).then(() => b.textContent = 'Copiado').catch(() => {
          document.execCommand('copy');
          b.textContent = 'Copiado';
        });
      } catch (err) {
        document.execCommand('copy');
        b.textContent = 'Copiado';
      }
    }
  }

  // actualiza la búsqueda y guarda las notas a medida que se escriben.
  function handleInput(e) {
    const t = e.target;
    if (t.id === 'search') {
      searchTerm = t.value;
      refreshResults();
    } else if (t.id === 'dayNote') {
      progress.notes[selectedDay] = t.value;
      saveProgress();
    } else if (t.dataset.diag !== undefined) {
      progress.diagnostic[t.dataset.diag] = t.value;
      saveProgress();
    }
  }

  // guarda las casillas y aplica el filtro de avance.
  function handleChange(e) {
    if (e.target.id === 'pilotAudioRate') {
      const recorded = getElement('pilotRecording');
      if (recorded) recorded.playbackRate = Number(e.target.value);
      return;
    }
    const t = e.target,
      d = t.dataset;
    if (d.check !== undefined && account) {
      progress.done[d.check] = t.checked;
      saveProgress();
      preserveScroll(renderPage);
    } else if (d.daycheck !== undefined) {
      progress.days[d.daycheck] = t.checked;
      saveProgress();
      const open = [...document.querySelectorAll('.week')].map(x => x.open);
      preserveScroll(() => {
        renderPage();
        document.querySelectorAll('.week').forEach((x, i) => x.open = open[i]);
      });
    } else if (d.reviewed !== undefined) {
      progress.errors[Number(d.reviewed)].reviewed = t.checked;
      saveProgress();
    } else if (t.id === 'filter' && account) {
      statusFilter = t.value;
      refreshResults();
    }
  }

  // registra los errores y las puntuaciones desde sus formularios.
  function handleSubmit(e) {
    e.preventDefault();
    if (e.target.dataset.pedagogyPhase || e.target.id === 'pedagogyGoal') {
      submitLearning(e.target);
    } else if (e.target.dataset.unit) {
      submitAcademyUnit(e.target);
    } else if (e.target.id === 'accountForm') {
      void submitAccount(e.target);
    } else if (e.target.id === 'resetPasswordForm') {
      void submitPasswordReset(e.target);
    } else if (e.target.id === 'planForm') {
      submitPlan(e.target);
    } else if (e.target.id === 'errorForm') {
      progress.errors.unshift({
        date: getLocalDate(),
        wrong: getElement('wrong').value.trim(),
        right: getElement('right').value.trim(),
        reason: getElement('reason').value.trim(),
        reviewed: false
      });
      saveProgress();
      preserveScroll(renderPage);
    } else if (e.target.id === 'scoreForm') {
      progress.scores.unshift({
        date: getElement('scoreDate').value,
        values: Array.from({
          length: 8
        }, (_, i) => Number(getElement('score' + i).value)),
        note: getElement('scoreNote').value
      });
      saveProgress();
      preserveScroll(renderPage);
    }
  }

  // conecta los controles y abre la sesión al cargar la página.
  document.addEventListener('keydown', event => {
    const sidebar = getElement('sidebar');
    if (event.key !== 'Escape' || !sidebar.classList.contains('open')) return;
    sidebar.classList.remove('open');
    const menu = getElement('menu');
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  });
  document.addEventListener('click', handleClick);
  document.addEventListener('input', handleInput);
  document.addEventListener('change', handleChange);
  document.addEventListener('submit', handleSubmit);
  document.addEventListener('ended', event => {
    if (activePage === 'learning' && event.target.id === 'pilotRecording' && learningAudio !== 'transcript') learningAudio = 'heard';
  }, true);
  document.addEventListener('toggle', event => {
    if (activePage === 'learning' && event.target.id === 'pilotTranscript' && event.target.open) learningAudio = 'transcript';
  }, true);
  selectedDay = getRelevantSession().id;
  renderPage();
  if (localAccounts.serverMode) {
    const refresh = async () => {
      try {
        const next = await localAccounts.refresh();
        if (next?.email === account?.email && next?.role === account?.role) return;
        switchAccount(next);
        navigateTo(next ? 'dashboard' : 'home');
      } catch {
        // conserva la vista si el servidor no está disponible temporalmente.
      }
    };
    void refresh();
    window.addEventListener('focus', refresh);
  }
})();
