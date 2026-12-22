'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

/**
 * Loads the canonical DEFAULT_DATA directly from js/data.js so backend seed
 * and frontend defaults stay 100% synchronized with zero duplication.
 */
function loadCanonicalSeed() {
  const dataFile = path.resolve(__dirname, '..', 'js', 'data.js');
  const source = fs.readFileSync(dataFile, 'utf8');
  const sandbox = {
    window: {},
    localStorage: { getItem: () => null, setItem: () => {} },
    console,
  };
  vm.createContext(sandbox);
  vm.runInContext(source + '\n;window.__DEFAULT_DATA = DEFAULT_DATA;', sandbox);
  return sandbox.window.__DEFAULT_DATA;
}

module.exports = { loadCanonicalSeed };
