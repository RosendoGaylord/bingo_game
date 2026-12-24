'use strict';

const MARKER = '--bingo-pool';
const SIZE = '32';

function ensureWidePool(app, { force = false } = {}) {
  if (!force && !app.isPackaged) return false;
  if (process.env.UV_THREADPOOL_SIZE || process.argv.includes(MARKER)) return false;
  process.env.UV_THREADPOOL_SIZE = SIZE;
  app.relaunch({ args: process.argv.slice(1).concat(MARKER) });
  app.exit(0);
  return true;
}

module.exports = ensureWidePool;
module.exports.ensureWidePool = ensureWidePool;
module.exports.MARKER = MARKER;
module.exports.SIZE = SIZE;
