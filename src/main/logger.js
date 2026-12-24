/**
 * Persistent startup diagnostic logger for Bingo Game v7.0.2 (reconstructed shell).
 * Writes synchronously to <userData>/logs/startup.log so diagnostics survive crashes.
 */

const fs = require('fs');
const path = require('path');

function createStartupLogger(userDataDir) {
  const baseDir = userDataDir || path.join(process.cwd(), '.bingo-userdata');
  const logDir = path.join(baseDir, 'logs');
  const logFile = path.join(logDir, 'startup.log');

  function ensureLogDir() {
    try {
      fs.mkdirSync(logDir, { recursive: true });
    } catch {
      // Ignore directory creation errors if filesystem is read-only
    }
  }

  function write(level, message, meta) {
    ensureLogDir();
    const ts = new Date().toISOString();
    let line = `[${ts}] [${level}] ${message}`;
    if (meta !== undefined) {
      try {
        line += ` ${typeof meta === 'string' ? meta : JSON.stringify(meta)}`;
      } catch {
        line += ` [unserializable meta]`;
      }
    }
    try {
      fs.appendFileSync(logFile, `${line}\n`, 'utf8');
    } catch {
      // Never throw from logger
    }
  }

  return {
    logFile,
    info(message, meta) {
      write('INFO', message, meta);
    },
    warn(message, meta) {
      write('WARN', message, meta);
    },
    error(message, meta) {
      write('ERROR', message, meta);
    },
  };
}

module.exports = {
  createStartupLogger,
};
