import { acceptsEmail, accountStore, normalizeEmail } from './accounts.mjs';

const email = normalizeEmail(process.argv[2]);
if (!acceptsEmail(email)) throw Error('Indica el correo de una cuenta de estudiante activa.');
const reviewer = accountStore().change(email, account => account.role === 'student' && !account.disabled
  ? { ...account, role: 'reviewer', version: account.version + 1 } : null);
if (!reviewer) throw Error('No se encontró una cuenta de estudiante activa para revisión.');
console.log('Se habilitó la revisión editorial para ' + reviewer.email);
