# Recovery Report — Bingo Game v7.0.2 (`bingo-train-booker`)

## 1. Original Installer Preservation
- **Source Release**: https://github.com/RosendoGaylord/bingo_game/releases/tag/v7.0.2
- **Filename**: `Bingo-Setup-7.0.2.exe`
- **Size**: `358,257,345` bytes (`342 MiB`)
- **SHA-256**: `f87a2b3dd39e40947bb13d75009161db01acc67ccef7286090c1cb03bf353ad7` (matches GitHub Release digest exactly)
- **Format**: PE32 GUI Intel 80386, **NSIS-3 Unicode** (`electron-builder`) containing `$PLUGINSDIR/app-64.7z` (`357,603,476` B)
- **Safety**: Extracted strictly via `7z` on Linux. The EXE was **never executed**.

## 2. Detected Technology & Metadata
- **Package Name**: `bingo-train-booker`
- **Version**: `7.0.2`
- **Description**: `Bingo: toolbar-style IRCTC booking assistant`
- **Entry Point**: `electron/main.js` → `require('bytenode'); module.exports = require('./main.jsc');`
- **`resources/app-update.yml`**:
  - `owner: Codexlolum`
  - `repo: bingo-releases`
  - `provider: github`
  - `updaterCacheDirName: bingo-train-booker-updater`
- **Main Dependencies** (`package.json`): `@techstark/opencv-js`, `better-sqlite3`, `bytenode`, `camoufox-js`, `electron-updater`, `jose`, `koffi`, `playwright`, `playwright-camoufox` (`playwright-core`), `proxy-agent`, `proxy-chain`, `qrcode`, `react@^19.2.6`, `react-dom@^19.2.6`, `rebrowser-puppeteer-core`, `rrweb`, `selfsigned`, `sharp`, `tesseract.js`, `undici`, `ws`.
- **Companion Binary**: Bundled `.NET 8.0.34` `Cleaner` (`Cleaner.deps.json` references `Newtonsoft.Json 13.0.4`, `System.Security.Permissions 10.0.8`).

## 3. Component-by-Component Recovery Classification

| Component | Status | Count / Size | Notes |
|---|---|---:|---|
| `package.json`, `app-update.yml`, `Cleaner.*.json` | **Recovered (Exact)** | 4 files | Clean JSON/YAML metadata |
| `electron/{camoufox-esm,layout-preload,main,mini-layout,pool-guard,window-layout}.js` | **Recovered (Exact)** | 6 files (`8,694` B) | Un-obfuscated original JS; unit-tested |
| `electron/*.html` + `templates/ticket-template.html` | **Recovered (Exact)** | 6 files (`137 KB`) | Plain HTML UI/dialog/template pages |
| `dist-renderer/*.html`, `*.css`, fonts, images | **Recovered (Exact)** | 42+ files | Static frontend markup, styling, and media |
| `assets/fonts/*`, `assets/img/*`, `assets/railone/*` | **Recovered (Exact)** | 11 files (`~2.9 MB`) | Includes `OFL-inter.txt` & `OFL-rajdhani.txt` |
| `data/stations.json`, `data/trains.json` | **Recovered (Exact)** | 2 files (`~3.0 MB`) | Valid JSON datasets |
| `electron/preload.js` | **Deobfuscated (Readable JS)** | `32,767 -> 16,277` B | Deobfuscated cleanly via `webcrack` into `recovery/deobfuscated/electron/preload.js`; `182` IPC channels mapped in `docs/IPC_CONTRACT.md` |
| `dist-renderer/assets/*.js` | **Deobfuscated (Readable JS/JSX)** | 22 of 23 bundles | Deobfuscated cleanly via `webcrack` into `recovery/deobfuscated/dist-renderer/assets/`; `jsx-runtime-Dt23C2TC.js` skipped (React 19 runtime) |
| `src/shared/*`, `src/components/*`, `src/pages/*` | **Reconstructed (Clean ESM/JSX)** | 26 files | **22 of 22** non-runtime renderer bundles reconstructed (`window.api` parity verified against `preload.js`); `utils.js` & `f(I)` clock-offset helper unit-tested; **15/15** pages verified in headless Chrome |
| `src/main/{index,ipc,windows,storage,data}.js` | **Reconstructed (Incomplete Shell)** | 5 files | Local catalog, atomic JSON storage, window manager, and all `182` IPC channels (`78` local implemented; `104` unresolved `main.jsc` channels fail closed with `NOT_RECOVERED`) |
| `build/{shell-package.json,electron-builder.reconstructed.yml}` | **Shell Packaging Config** | 2 files | Windows x64 `electron-builder` config for `Bingo Game (Incomplete Shell)` (`.github/workflows/windows-shell-build.yml`) |
| `docs/ARCHITECTURE.md`, `docs/IPC_CONTRACT.md`, `docs/IPC_BACKEND_MATRIX.md`, `docs/BACKEND_RECONSTRUCTION_INVENTORY.md` | **Documented** | 6 files | Process architecture, page/bundle table, packaging readiness, backend inventory, `182`-channel IPC matrix |
| `electron/main.jsc` | **Unrecoverable to Source** | `12,972,608` B | Compiled Bytenode V8 bytecode (`magic: 3a06dec0`); excluded from Git; hash recorded in `recovery/inventory/ALL_FILES_SHA256.txt` |
| `assets/tls/tls-client-windows-*.dll` | **Binary Included in Git** | 3 DLLs (`~74 MB`) | Native Windows DLLs; verified against `recovery/inventory/ALL_FILES_SHA256.txt` |
| `captcha/models/*` | **Models Included in Git** | 4 files (`~29 MB`) | `eng.traineddata`, `recognition.{cfg,names,weights}`; verified against `ALL_FILES_SHA256.txt` |
| `assets/cleaner/*` (`.NET 8.0.34 Cleaner`) | **Binary Included in Git** | 200 files (`~267 MB`) | Includes `CacheCleaner.exe`, `Cleaner.exe`, `Cleaner.dll`, and `.NET 8.0.34` runtime DLLs |

## 4. Secret / Credential Scan
- Scanned all extracted text files (`js`, `mjs`, `cjs`, `json`, `html`, `css`, `yml`, `txt`, `svg`, `cfg`, `names`) and all 23 deobfuscated JS files for OpenAI, Anthropic, Google, GitHub, AWS keys, and PEM private keys.
- **Result**: **`0` secret hits**.
