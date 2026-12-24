# Changelog — Bingo Game (`bingo-train-booker`)

## `7.0.2` — Initial Recovery Checkpoint (`recovery/source-reconstruction`, 2026-12-24)
- Verified and safely extracted `Bingo-Setup-7.0.2.exe` (`NSIS-3`, `electron-builder`, `app.asar`) without executing it.
- Identified full tech stack: Electron + React 19 + Vite + Bytenode (`electron/main.jsc`) + `javascript-obfuscator` + `.NET 8.0.34 Cleaner` + native TLS DLLs + Tesseract/Darknet CAPTCHA models.
- Recovered all clean un-obfuscated JS files, HTML pages, CSS, fonts, images, JSON datasets (`stations.json`, `trains.json`), and metadata.
- Preserved obfuscated `preload.js` and `dist-renderer/assets/*.js` under `recovery/obfuscated/` for future analysis.
- Added 107-entry SHA-256 inventory, `tests/verify_recovery.mjs`, `.github/workflows/verify-recovery.yml`, and full recovery documentation.
