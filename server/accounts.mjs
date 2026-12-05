import { createHash, pbkdf2, randomBytes, timingSafeEqual } from 'node:crypto';
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';

const derive = promisify(pbkdf2);
export const dataDirectory = process.env.DREEX_DATA_DIR ?? join(
  homedir(), process.platform === 'darwin' ? 'Library/Application Support/Dreex' : '.local/share/dreex'
);
export const normalizeEmail = value => typeof value === 'string' ? value.trim().toLowerCase() : '';
export const acceptsEmail = email => email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
export const acceptsPassword = password => typeof password === 'string' && password.length >= 8 && password.length <= 1024;
export const publicUser = ({ email, name, role, disabled }) => ({ email, name, role, disabled });
export const recoveryHash = code => createHash('sha256').update(code).digest('hex');
export function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}
export const token = count => randomBytes(count).toString('hex');
const hash = (password, salt) => derive(password, Buffer.from(salt, 'hex'), 600000, 32, 'sha256')
  .then(value => value.toString('hex'));

export async function passwordFields(password) {
  const salt = token(16);
  return { salt, verifier: await hash(password, salt) };
}

export async function validatePassword(account, password) {
  const verifier = await hash(password, account?.salt ?? '00000000000000000000000000000000');
  return safeEqual(verifier, account?.verifier);
}

// lee los datos en cada operación y sustituye el archivo de forma atómica.
export function accountStore(directory = dataDirectory) {
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const path = join(directory, 'accounts.json');
  function list() {
    try {
      const accounts = JSON.parse(readFileSync(path, 'utf8'));
      if (!Array.isArray(accounts)) throw new Error('Registro de cuentas inválido.');
      return accounts;
    } catch (error) {
      if (error.code === 'ENOENT') return [];
      throw error;
    }
  }
  function update(change) {
    const accounts = list();
    const result = change(accounts);
    if (!result) return null;
    const pending = path + '.' + token(8);
    writeFileSync(pending, JSON.stringify(accounts, null, 2), { mode: 0o600, flag: 'wx' });
    renameSync(pending, path);
    return result;
  }
  const find = email => list().find(user => user.email === email);
  const create = user => update(accounts => {
    if (accounts.some(account => account.email === user.email)) return null;
    accounts.push(user);
    return user;
  });
  const change = (email, apply) => update(accounts => {
    const index = accounts.findIndex(user => user.email === email);
    if (index < 0) return null;
    const updated = apply(accounts[index]);
    if (!updated) return null;
    accounts[index] = updated;
    return updated;
  });
  return { list, find, create, change };
}
