import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { acceptsEmail, accountStore, dataDirectory, normalizeEmail, passwordFields, token } from './accounts.mjs';

const email = normalizeEmail(process.argv[2]);
if (!acceptsEmail(email)) throw new Error('Uso: node server/create-admin.mjs correo@ejemplo.com');
const store = accountStore();
if (store.list().some(user => user.role === 'admin')) throw new Error('Ya existe una cuenta administradora.');
if (store.find(email)) throw new Error('Ya existe una cuenta con ese correo.');
const password = token(18);
const credentials = await passwordFields(password);
const path = join(dataDirectory, 'admin-inicial.txt');
writeFileSync(path, `Correo: ${email}\nContraseña: ${password}\n`, { mode: 0o600, flag: 'wx' });
if (!store.create({ email, name: 'Mario', role: 'admin', disabled: false, version: 0, ...credentials })) {
  throw new Error('No se pudo crear la cuenta administradora.');
}
console.log('Cuenta administradora creada. Credenciales guardadas en ' + path);
