// guarda las cuentas en el navegador y vincula la sesión a la pestaña.
const localAccounts = (() => {
  const serverMode = document.querySelector?.('meta[name="dreex-auth"]')?.content === 'server';
  let serverUser = null;

  async function request(path, body) {
    const response = await fetch('/api/' + path, body === undefined ? {} : {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const result = await response.json();
    if (!response.ok) throw Object.assign(new Error(result.error), { status: response.status });
    return result;
  }

  async function refresh() {
    if (serverMode) serverUser = (await request('session')).user;
    return current();
  }

  async function signInOnServer(email, password, name) {
    const existing = read(email);
    if (name !== undefined) {
      if (existing) throw new Error('Ya existe una cuenta local con ese correo. Inicia sesión con tu contraseña anterior.');
      serverUser = (await request('register', { email, password, name })).user;
    } else {
      try {
        serverUser = (await request('login', { email, password })).user;
      } catch (error) {
        if (error.status !== 404 || !existing || await derive(password, existing.salt) !== existing.verifier) throw error;
        serverUser = (await request('register', { email, password, name: existing.name, recovery: existing.recovery })).user;
      }
    }
    return serverUser;
  }

  const prefix = 'dreex-account:';
  const sessionKey = 'dreex-active-account';
  const iterations = 600000;
  const hex = bytes => Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
  const bytes = value => Uint8Array.from(value.match(/../g), pair => parseInt(pair, 16));
  const read = email => JSON.parse(localStorage.getItem(prefix + email) || 'null');
  const write = (email, account) => localStorage.setItem(prefix + email, JSON.stringify(account));
  const recoveryDigest = async code => hex(new Uint8Array(
    await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code))
  ));

  // usa una sal por cuenta y deriva el verificador sin guardar la contraseña.
  async function derive(password, salt) {
    if (!globalThis.crypto?.subtle) {
      throw new Error('Abre Dreex English Lab desde localhost para usar las cuentas.');
    }
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
    const verifier = await crypto.subtle.deriveBits({
      name: 'PBKDF2', hash: 'SHA-256', salt: bytes(salt), iterations
    }, key, 256);
    return hex(new Uint8Array(verifier));
  }

  function current() {
    if (serverMode) return serverUser;
    try {
      const saved = sessionStorage.getItem(sessionKey);
      if (!saved) return null;
      const session = saved.startsWith('{') ? JSON.parse(saved) : { email: saved, version: 0 };
      const account = read(session.email);
      return account && (account.version ?? 0) === session.version
        ? { email: session.email, name: account.name }
        : null;
    } catch {
      return null;
    }
  }

  async function signIn(rawEmail, password, name) {
    const email = rawEmail.trim().toLowerCase();
    const creating = name !== undefined;
    if (!email || !password) throw new Error('Escribe tu correo y tu contraseña.');
    if (serverMode) return signInOnServer(email, password, name);
    let account;
    if (creating) {
      if (!name.trim() || password.length < 8) {
        throw new Error('Escribe tu nombre y una contraseña de al menos 8 caracteres.');
      }
      if (read(email)) throw new Error('Ya existe una cuenta local con ese correo.');
      const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
      const verifier = await derive(password, salt);
      if (read(email)) throw new Error('Ya existe una cuenta local con ese correo.');
      account = { name: name.trim(), salt, verifier };
      write(email, account);
    } else {
      account = read(email);
      if (!account || await derive(password, account.salt) !== account.verifier || read(email)?.verifier !== account.verifier) {
        throw new Error('El correo o la contraseña no coinciden.');
      }
    }
    sessionStorage.setItem(sessionKey, JSON.stringify({ email, version: account.version ?? 0 }));
    return current();
  }

  function signOut() {
    if (serverMode) return request('logout', {}).then(() => { serverUser = null; });
    sessionStorage.removeItem(sessionKey);
  }

  // guarda solo la huella del código y reemplaza cualquier código anterior.
  async function createRecoveryCode() {
    if (serverMode) return (await request('recovery', {})).code;
    const session = current();
    if (!session) throw new Error('Inicia sesión para generar un código.');
    const verifier = read(session.email).verifier;
    const code = hex(crypto.getRandomValues(new Uint8Array(16)));
    const recovery = await recoveryDigest(code);
    const account = read(session.email);
    if (current()?.email !== session.email || account?.verifier !== verifier) {
      throw new Error('La sesión cambió. Vuelve a iniciar sesión.');
    }
    write(session.email, { ...account, recovery });
    return code.match(/.{4}/g).join('-');
  }

  // consume el código al guardar la contraseña nueva y revoca la versión de sesión anterior.
  async function resetPassword(rawEmail, rawCode, password) {
    if (serverMode) {
      try {
        await request('reset', { email: rawEmail, code: rawCode, password });
        return;
      } catch (error) {
        if (error.status !== 404 || !read(rawEmail.trim().toLowerCase())) throw error;
      }
    }
    await resetLocalPassword(rawEmail, rawCode, password);
  }

  async function resetLocalPassword(rawEmail, rawCode, password) {
    const email = rawEmail.trim().toLowerCase();
    const code = rawCode.toLowerCase().replace(/[\s-]/g, '');
    const account = read(email);
    const invalid = 'El correo o el código de recuperación no coinciden.';
    if (!account?.recovery || !/^[a-f0-9]{32}$/.test(code) || await recoveryDigest(code) !== account.recovery) {
      throw new Error(invalid);
    }
    if (password.length < 8) throw new Error('Usa al menos 8 caracteres para la contraseña nueva.');
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    const verifier = await derive(password, salt);
    const latest = read(email);
    if (latest?.recovery !== account.recovery) throw new Error(invalid);
    const { recovery, ...profile } = latest;
    write(email, { ...profile, salt, verifier, version: (latest.version ?? 0) + 1 });
  }

  return { current, refresh, serverMode, signIn, signOut, createRecoveryCode, resetPassword };
})();
