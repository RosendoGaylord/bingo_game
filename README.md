# Bingo Game v7.0.2 (`bingo-train-booker`) — Source Recovery

Recovery branch (`recovery/source-reconstruction`) for **`Bingo-Setup-7.0.2.exe`** preserved in release [`v7.0.2`](https://github.com/RosendoGaylord/bingo_game/releases/tag/v7.0.2).

> **Important Honesty Note**: The original Electron main process (`electron/main.jsc`, `12.97 MB`) is compiled **Bytenode V8 bytecode**. Exact reconstruction of the original uncompiled `main.js` source code is **not** technically possible from V8 bytecode alone. All **23** obfuscated JS files (`electron/preload.js` + 22 `dist-renderer/assets/*.js` bundles, protected with `javascript-obfuscator` RC4 string-array rotation) have been deobfuscated to readable JS/JSX under `recovery/deobfuscated/` (`0` secret hits). See [RECOVERY_REPORT.md](RECOVERY_REPORT.md) and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the exact component-by-component breakdown.

## Technology Identified
- **Installer**: NSIS-3 Unicode (`electron-builder`), `Bingo-Setup-7.0.2.exe` (`358,257,345` B, SHA-256 `f87a2b3dd39e40947bb13d75009161db01acc67ccef7286090c1cb03bf353ad7`)
- **Runtime**: Electron (`Bingo.exe`, `180.9 MB`) + React 19 + Vite + Bytenode (`1.5.7`)
- **Companion Runtime**: `.NET 8.0.34` (`Cleaner.deps.json` — `Newtonsoft.Json 13.0.4`, `System.Security.Permissions 10.0.8`)
- **Native DLLs (included in Git)**: `assets/tls/tls-client-windows-{32,64,64-1.16.0}.dll` (~74 MB)
- **CAPTCHA Models (included in Git)**: `captcha/models/eng.traineddata` (`15.4 MB`), `recognition.{cfg,names,weights}` (`13.9 MB`)
- **Cleaner Bundle (included in Git)**: `assets/cleaner/` (`.NET 8.0.34` Cleaner, `200` files, `~267 MB`)

## Repository Layout
- `package.json` — Original application manifest (`bingo-train-booker` v7.0.2)
- `electron/` — 6 directly recovered un-obfuscated JS files + 6 plain HTML files (`templates/ticket-template.html` included)
- `dist-renderer/` — 15 HTML entrypoints, CSS stylesheets, fonts, and image assets
- `assets/` — Fonts (with OFL licenses), logo, guide image, SVG QR, `railone-icon.webp`, `tls/*.dll`, and `cleaner/` (`.NET 8.0.34`)
- `captcha/models/` — Tesseract `eng.traineddata` and Darknet `recognition.{cfg,names,weights}`
- `data/` — `stations.json` (`2.92 MB`), `trains.json` (`103 KB`)
- `src/` — Clean reconstructed modules (`19` of `22` renderer bundles) + `src/dev/mockApi.js` (offline mock IPC)
- `dev/` & `vite.config.js` — Isolated Vite + React 19 offline renderer dev harness (leaves original root `package.json` untouched)
- `docs/` — `COMPLETE_INVENTORY.md`, `ARCHITECTURE.md`, `IPC_CONTRACT.md`, `MAIN_JSC_ANALYSIS.md`, and `LARGE_BUNDLES_MAP.md`
- `recovery/metadata/` — `app-update.yml`, `Cleaner.deps.json`, `Cleaner.runtimeconfig.json`
- `recovery/obfuscated/` — Original obfuscated `electron/preload.js` and `dist-renderer/assets/*.js` preserved for reference
- `recovery/deobfuscated/` — Deobfuscated readable JS/JSX outputs (`23/23` files: `preload.js` + 22 renderer bundles)
- `recovery/inventory/ALL_FILES_SHA256.txt` — Complete SHA-256 manifest for all 106 extracted files + original installer
- `tests/verify_recovery.mjs` — Automated Node.js verification checks
- `SHA256SUMS` — SHA-256 checksums for all committed recovery files

## Verification & Offline Renderer Preview
```bash
node tests/verify_recovery.mjs

# Optional: offline UI preview with synthetic mock IPC (no live backend required)
cd dev && npm install && npm run dev
```
