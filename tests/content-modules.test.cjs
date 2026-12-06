const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readdirSync, readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');
const { sourcePaths, unitScripts } = require('../academy/catalog-sources.cjs');

test('cada módulo indexado registra una unidad en la ruta de su subnivel', () => {
  const directory = 'academy/content';
  const files = readdirSync(directory, { recursive: true }).filter(path => path.endsWith('.js'))
    .map(path => join(directory, path));
  assert.deepEqual([...unitScripts].sort(), files.sort());
  const context = vm.createContext({});
  for (const path of sourcePaths) {
    const isUnit = unitScripts.includes(path);
    const before = isUnit ? vm.runInContext('alphaContent.length', context) : 0;
    vm.runInContext(readFileSync(path, 'utf8'), context, { filename: path });
    if (isUnit) {
      assert.equal(vm.runInContext('alphaContent.length', context), before + 1, path);
      const level = vm.runInContext('alphaContent.at(-1).level', context).toLowerCase();
      assert.ok(path.includes('/' + level.split('.')[0] + '/' + level.replace('.', '-') + '/'), path);
    }
  }
});
