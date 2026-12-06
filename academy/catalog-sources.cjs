const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const root = join(__dirname, '..');
const page = readFileSync(join(root, 'index.html'), 'utf8');
const indexScripts = [...page.matchAll(/<script src="\.\/([a-z0-9/.-]+\.js)" defer><\/script>/g)]
  .map(match => match[1]);
const unitScripts = indexScripts.filter(path => /^academy\/content\/en\/[ab][12]\/[ab][12]-[12]\/[a-z-]+\.js$/.test(path));
const pedagogyScripts = indexScripts.filter(path => path.startsWith('academy/pedagogy/') || unitScripts.includes(path));
const sourcePaths = pedagogyScripts.slice(0, pedagogyScripts.indexOf('academy/pedagogy/validation.js') + 1);

function catalogSource() {
  return sourcePaths.map(path => readFileSync(join(root, path), 'utf8')).join('\n');
}

module.exports = { catalogSource, indexScripts, sourcePaths, unitScripts };
