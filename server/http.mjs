import catalogSources from '../academy/catalog-sources.cjs';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { accountStore, acceptsEmail, acceptsPassword, normalizeEmail, passwordFields, publicUser, recoveryHash, safeEqual, token, validatePassword } from './accounts.mjs';
import { codespaceOrigin, requestOrigin } from './origin.mjs';
import { studioStore } from './studio.mjs';
import { reviewStore } from './reviews.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const allowedFiles = /^(?:index\.html|admin\.html|admin\.js|studio\.html|studio\.js|docs\/knowledge-graph-alpha\.json|styles\.css|app\.js|local-accounts\.js|course-data\.js|lessons\.js|study-plan\.js|assets\/library\.jpg|legacy\/index\.html|academy\/(?:pedagogy\/)?[a-z-]+\.js)$/;
const allowedUnits = new Set(catalogSources.unitScripts);
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.jpg': 'image/jpeg', '.json': 'application/json; charset=utf-8' };
const cookie = (value, age, secure) => `dreex_session=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${age}${secure ? '; Secure' : ''}`;
const lifetime = 8 * 60 * 60;
const fail = (status, message) => Object.assign(new Error(message), { status });
const incorrectLogin = 'El correo o la contraseña no coinciden.';

async function readJson(request, limit = 8192) {
  if (!/^application\/json(?:;|$)/i.test(request.headers['content-type'] ?? '')) throw fail(415, 'Envía datos JSON.');
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > limit) throw fail(413, 'Los datos superan el límite permitido.');
    chunks.push(chunk);
  }
  try {
    const parsed = JSON.parse(Buffer.concat(chunks));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw Error();
    return parsed;
  } catch {
    throw fail(400, 'Datos inválidos.');
  }
}

export function createDreexServer({ directory, publicOrigin = codespaceOrigin() } = {}) {
  const store = accountStore(directory);
  const studio = studioStore(directory);
  const reviews = reviewStore(directory, () => studio.catalog().archive);
  const sessions = new Map();
  const attempts = new Map();
  const mutations = new Map();
  function limit(key, count, windowMs) {
    const now = Date.now();
    for (const [entry, state] of mutations) if (state.until <= now) mutations.delete(entry);
    const state = mutations.get(key) ?? { count: 0, until: now + windowMs };
    if (state.count >= count) throw fail(429, 'Demasiados intentos. Espera antes de repetir la operación.');
    state.count++;
    mutations.set(key, state);
  }
  const sessionId = request => /(?:^|;\s*)dreex_session=([0-9a-f]{64})(?:;|$)/.exec(request.headers.cookie ?? '')?.[1];
  const current = request => {
    const id = sessionId(request);
    const session = sessions.get(id);
    if (!session) return null;
    const user = store.find(session.email);
    if (!user || user.disabled || user.version !== session.version || session.until <= Date.now()) {
      sessions.delete(id);
      return null;
    }
    return user;
  };

  function authenticateResponse(request, response, user) {
    for (const [id, session] of sessions) if (session.until <= Date.now() || id === sessionId(request)) sessions.delete(id);
    const id = token(32);
    sessions.set(id, { email: user.email, version: user.version, until: Date.now() + lifetime * 1000 });
    response.setHeader('Set-Cookie', cookie(id, lifetime, requestOrigin(request.headers, publicOrigin)?.startsWith('https:')));
    return publicUser(user);
  }

  const studioRole = user => ['admin', 'reviewer'].includes(user?.role);

  async function route(request, response, path) {
    const method = request.method;
    const user = current(request);
    if (path === '/api/session' && method === 'GET') return { user: user ? publicUser(user) : null };
    if (method !== 'GET' && request.headers.origin !== requestOrigin(request.headers, publicOrigin)) {
      throw fail(403, 'Origen no autorizado.');
    }

    if (path === '/api/logout' && method === 'POST') {
      sessions.delete(sessionId(request));
      response.setHeader('Set-Cookie', cookie('', 0, requestOrigin(request.headers, publicOrigin)?.startsWith('https:')));
      return {};
    }
    if (path === '/api/register' && method === 'POST') {
      limit('register:' + request.socket.remoteAddress, 15, 60_000);
      const payload = await readJson(request);
      const email = normalizeEmail(payload.email);
      const name = typeof payload.name === 'string' ? payload.name.trim() : '';
      if (!acceptsEmail(email) || !name || name.length > 80 || !acceptsPassword(payload.password)) {
        throw fail(400, 'Escribe tu nombre, un correo válido y una contraseña de al menos 8 caracteres.');
      }
      const recovery = typeof payload.recovery === 'string' && /^[0-9a-f]{64}$/.test(payload.recovery) ? payload.recovery : undefined;
      const created = store.create({ email, name, ...await passwordFields(payload.password), recovery,
        role: 'student', disabled: false, version: 0 });
      if (!created) throw fail(409, 'Ya existe una cuenta con ese correo.');
      return { user: authenticateResponse(request, response, created) };
    }
    if (path === '/api/login' && method === 'POST') {
      const { email: rawEmail, password } = await readJson(request);
      const email = normalizeEmail(rawEmail);
      if (!acceptsEmail(email) || !acceptsPassword(password)) throw fail(401, incorrectLogin);
      const now = Date.now();
      for (const [key, attempt] of attempts) if (attempt.until <= now) attempts.delete(key);
      const incoming = store.find(email);
      const limitKey = incoming ? email : 'unknown';
      const attempt = attempts.get(limitKey) ?? { count: 0, until: now + 60_000 };
      if (attempt.count >= 10) throw fail(429, 'Demasiados intentos. Espera un minuto.');
      attempt.count += 1;
      attempts.set(limitKey, attempt);
      const valid = await validatePassword(incoming, password);
      const latest = store.find(email);
      if (!incoming) throw fail(404, incorrectLogin);
      if (!valid || latest?.version !== incoming.version || latest.disabled) throw fail(401, incorrectLogin);
      attempts.delete(limitKey);
      return { user: authenticateResponse(request, response, latest) };
    }
    if (path === '/api/recovery' && method === 'POST') {
      if (!user) throw fail(401, 'Inicia sesión para generar un código.');
      const code = token(16);
      const updated = store.change(user.email, account => account.disabled || account.version !== user.version
        ? null : { ...account, recovery: recoveryHash(code) });
      if (!updated) throw fail(401, 'La sesión cambió. Vuelve a iniciar sesión.');
      return { code: code.match(/.{4}/g).join('-') };
    }
    if (path === '/api/reset' && method === 'POST') {
      limit('reset:' + request.socket.remoteAddress, 15, 60_000);
      const payload = await readJson(request);
      const email = normalizeEmail(payload.email);
      const code = typeof payload.code === 'string' ? payload.code.toLowerCase().replace(/[\s-]/g, '') : '';
      const account = store.find(email);
      const invalid = 'El correo o el código de recuperación no coinciden.';
      if (!account) throw fail(404, invalid);
      if (!/^[0-9a-f]{32}$/.test(code) || !safeEqual(account.recovery, recoveryHash(code))) throw fail(400, invalid);
      if (!acceptsPassword(payload.password)) throw fail(400, 'Usa una contraseña de al menos 8 caracteres.');
      const credentials = await passwordFields(payload.password);
      const updated = store.change(email, latest => {
        if (latest.recovery !== account.recovery) return null;
        const { recovery, ...remaining } = latest;
        return { ...remaining, ...credentials, version: latest.version + 1 };
      });
      if (!updated) throw fail(400, invalid);
      return {};
    }
    if (path === '/api/learning/reviews') {
      if (!user) throw fail(401, 'Inicia sesión para consultar entregas.');
      if (method === 'GET') return { reviews: reviews.own(user.email) };
      if (method === 'POST') {
        limit('submit:' + user.email, 12, 60_000);
        const payload = await readJson(request, 1_410_000);
        if (current(request)?.email !== user.email) throw fail(401, 'La sesión terminó.');
        return reviews.submit(user, payload);
      }
    }
    if (path === '/api/learning/catalog' && method === 'GET') {
      if (!user) throw fail(401, 'Inicia sesión para consultar el catálogo.');
      return studio.catalog();
    }
    if (path.startsWith('/api/admin/studio')) {
      if (!studioRole(user)) throw fail(user ? 403 : 401, 'Se requiere una sesión administradora.');
      if (path === '/api/admin/studio' && method === 'GET') {
        const unit = new URL(request.url, 'http://localhost').searchParams.get('unit');
        return { ...(unit ? studio.read(unit) : studio.list()), role:user.role };
      }
      if (method === 'POST') {
        const payload = await readJson(request, path.endsWith('/audio') ? 1_410_000 : 240_000);
        const editor = current(request);
        if (!studioRole(editor)) throw fail(401, 'La sesión editorial terminó.');
        if (path === '/api/admin/studio') return { version: studio.save(editor, payload) };
        if (path === '/api/admin/studio/audio' && editor.role === 'admin') return studio.upload(payload);
        throw fail(403, 'No tienes permiso para cargar audio.');
      }
    }
    if (path === '/api/admin/reviews') {
      if (user?.role !== 'admin') throw fail(user ? 403 : 401, 'Se requiere una sesión administradora.');
      if (method === 'GET') return { reviews: reviews.queue(user.email) };
      if (method === 'PATCH') {
        const payload = await readJson(request);
        if (current(request)?.role !== 'admin') throw fail(401, 'La sesión administradora terminó.');
        return { review: reviews.review(user, payload) };
      }
    }
    if (path === '/api/admin/users') {
      if (user?.role !== 'admin') throw fail(user ? 403 : 401, 'Se requiere una sesión administradora.');
      if (method === 'GET') return { users: store.list().map(publicUser) };
      if (method === 'PATCH') {
        const { email: rawEmail, disabled } = await readJson(request);
        if (current(request)?.role !== 'admin') throw fail(401, 'La sesión administradora terminó.');
        const email = normalizeEmail(rawEmail);
        if (typeof disabled !== 'boolean') throw fail(400, 'Estado de cuenta inválido.');
        const updated = store.change(email, target => target.role === 'student'
          ? { ...target, disabled, version: target.version + Number(target.disabled !== disabled) } : null);
        if (!updated) throw fail(403, 'Solo puedes cambiar el estado de cuentas de estudiantes.');
        return { user: publicUser(updated) };
      }
    }
    throw fail(404, 'Ruta no disponible.');
  }

  function json(response, status, data) {
    response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    response.end(JSON.stringify(data));
  }

  return createServer({ requestTimeout: 30_000, headersTimeout: 15_000 }, async (request, response) => {
    try {
      if (!requestOrigin(request.headers, publicOrigin)) throw fail(403, 'Host no autorizado.');
      response.setHeader('X-Content-Type-Options', 'nosniff');
      response.setHeader('Content-Security-Policy', "default-src 'self'; img-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; form-action 'self'; base-uri 'none'");
      const pathname = new URL(request.url, 'http://localhost').pathname;
      const studioAudio = /^\/api\/admin\/studio\/audio\/([0-9a-f]{32})$/.exec(pathname);
      if (studioAudio && request.method === 'GET') {
        if (!studioRole(current(request))) throw fail(403, 'Se requiere una sesión editorial.');
        const audio = studio.audio(studioAudio[1]);
        if (!audio) throw fail(404, 'Audio no disponible.');
        response.writeHead(200, { 'Content-Type': audio.type, 'Cache-Control': 'no-store' });
        response.end(Buffer.from(audio.data, 'base64'));
        return;
      }
      const catalogAudio = /^\/api\/learning\/catalog\/audio\/([0-9a-f]{32})$/.exec(pathname);
      if (catalogAudio && request.method === 'GET') {
        if (!current(request)) throw fail(401, 'Inicia sesión para escuchar el catálogo.');
        const audio = studio.publishedAudio(catalogAudio[1]);
        if (!audio) throw fail(404, 'Audio no disponible.');
        response.writeHead(200, { 'Content-Type': audio.type, 'Cache-Control': 'private, no-store' });
        response.end(Buffer.from(audio.data, 'base64'));
        return;
      }
      const audioMatch = /^\/api\/learning\/audio\/([0-9a-f]{32})$/.exec(pathname);
      if (audioMatch && request.method === 'GET') {
        const user = current(request);
        if (!user) throw fail(401, 'Inicia sesión para escuchar la entrega.');
        const audio = reviews.audio(audioMatch[1], user);
        if (!audio) throw fail(404, 'Audio no disponible.');
        response.writeHead(200, { 'Content-Type': audio.type, 'Cache-Control': 'no-store' });
        response.end(Buffer.from(audio.data, 'base64'));
        return;
      }
      if (pathname.startsWith('/api/')) {
        json(response, 200, await route(request, response, pathname));
      } else {
        const path = pathname === '/' ? 'index.html' : pathname.slice(1);
        if (path === 'admin.html' || path === 'studio.html') {
          const user = current(request);
          if (path === 'studio.html' ? !studioRole(user) : user?.role !== 'admin') {
            response.writeHead(303, { Location: '/', 'Cache-Control': 'no-store' });
            response.end();
            return;
          }
        }
        if (!['GET', 'HEAD'].includes(request.method) || !(allowedFiles.test(path) || allowedUnits.has(path))) throw fail(404, 'Archivo no disponible.');
        let content = await readFile(resolve(root, path));
        if (path === 'index.html') {
          content = content.toString('utf8').replace('<head>', '<head><meta name="dreex-auth" content="server">');
        }
        response.writeHead(200, { 'Content-Type': mime[extname(path)], 'Cache-Control': 'no-store' });
        response.end(request.method === 'HEAD' ? undefined : content);
      }
    } catch (error) {
      const status = error.status ?? (error.code === 'ENOENT' ? 404 : 500);
      if (!response.headersSent) json(response, status, { error: status === 500 ? 'No se pudo completar la operación.' : error.message });
    }
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT ?? 8000);
  const publicOrigin = codespaceOrigin();
  // en Codespaces el reenvío privado termina TLS; la app sigue validando host y origen.
  createDreexServer({ publicOrigin }).listen(port, publicOrigin ? '0.0.0.0' : '127.0.0.1',
    () => console.log('Dreex disponible en ' + (publicOrigin ?? `http://localhost:${port}`)));
}
