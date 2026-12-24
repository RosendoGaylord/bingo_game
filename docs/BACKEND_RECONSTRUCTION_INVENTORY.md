# Backend Reconstruction Inventory & Windows Packaging Assessment — Bingo Game v7.0.2

This document separates **recovered/verified backend surface information** from **unresolved compiled logic** inside `electron/main.jsc` (`12,972,608` bytes, Bytenode V8 cached bytecode, magic `3a06dec0`), and assesses prerequisites for a future Windows build.

---

## 1. Recovered Backend Surface vs. Unresolved Logic

| Layer / Domain | Recovered Information (Exact / Contract) | Unresolved Logic (`electron/main.jsc`) | Feasibility / Notes |
|---|---|---|---|
| **Startup & Process Guards** | `electron/main.js` (loader), `electron/pool-guard.js` (`UV_THREADPOOL_SIZE=32`), `electron/window-layout.js`, `electron/mini-layout.js`, `electron/layout-preload.js`, `electron/camoufox-esm.js` | Main Electron `app.whenReady()` lifecycle, tray/window creation, single-instance lock, auto-updater (`electron-updater` + `app-update.yml`) | **Helpers recovered (exact)**; main entrypoint requires clean-room reimplementation |
| **IPC Contract (`window.api`)** | **182 channels across 41 domains** mapped from `recovery/deobfuscated/electron/preload.js` (`docs/IPC_CONTRACT.md`) | All `ipcMain.handle` / `ipcMain.on` handler implementations | **Contract 100% recovered**; handlers require clean-room implementation |
| **Local Data & Persistence** | `better-sqlite3@^11.0.0` declared in `package.json`; entity schemas inferred from UI payloads (`tickets`, `irctc`, `banks`, `proxies`, `history`, `settings`, `data:export`/`import`) | Exact SQLite table DDLs, migrations, encryption/vault key derivation (`vault:*`) | **UI schemas recovered**; SQLite DDL & vault crypto unresolved |
| **Station & Train Catalogs** | `data/stations.json` (`8,464` stations), `data/trains.json` (`4,204` trains) | Live IRCTC / eRail train-list & availability scraping (`trains:list`, `trains:availability`, `trains:route`, `trains:runDays`) | **Static datasets recovered (exact)**; live HTTP/TLS fetchers unresolved |
| **Booking Engine & Gateways** | `booking:*` (12 channels), `mini:*` (10 channels), `bridge:*` (2 channels), `web`/`web2..web7`/`nb`/`app`/`direct_app`/`app_backend`/`app_android`/`disha` modes | Playwright / Camoufox / `rebrowser-puppeteer-core` / `tls-client` booking state machines, gateway automation (`iPay`, `Paytm`, `Razorpay`, `PhonePe`, `Freecharge`, `eWallet`) | **UI & IPC surface recovered**; automation state machines unresolved |
| **Security, Licensing & Tokens** | `license:*` (6), `tokens:*` (11), `freecharge:*` (13), `vault:*` (7), `session:*` (1) channel names | Server endpoints, Ed25519/JWT (`jose`) license verification, token generation/pairing protocol | **Unresolved**; never bypassed or mocked in production code |
| **CAPTCHA & Anti-Bot** | `captcha/models/{eng.traineddata,recognition.cfg,recognition.names,recognition.weights}` (`tesseract.js`, `@techstark/opencv-js`, `sharp`), `assets/tls/tls-client-windows-*.dll` (`koffi`), `assets/cleaner/` (`.NET 8.0.34`) | Exact model invocation pipeline, DLL FFI structs, and Cleaner CLI arguments | **Binaries/models preserved intact**; FFI/CLI glue unresolved |
| **PNR AI Assistant** | `pnrAi:*` (`agent`, `chat`, `credits`, `interpret`, `openTicketPdf`, `parse`) + full frontend chat/wizard (`src/pages/PnrAiPage.jsx`) | Remote AI proxy endpoint, prompt templates, and PDF generator (`electron/templates/ticket-template.html`) | **Frontend & template recovered**; AI proxy/PDF backend unresolved |

---

## 2. Windows Packaging Prerequisites Assessment

### Currently Ready in Repository
1. **Frontend Renderer (`22/22` non-runtime bundles reconstructed)**: All 15 HTML pages, CSS stylesheets, fonts (`Inter`, `Rajdhani`, `Material Icons`), images, and `src/` ESM/JSX modules compile cleanly with Vite (`dev/`).
2. **Electron Layout Helpers**: `electron/{main,camoufox-esm,layout-preload,mini-layout,pool-guard,window-layout}.js` and `electron/*.html` are intact.
3. **Preserved Native Assets**: `assets/tls/*.dll` (3 DLLs), `assets/cleaner/` (`.NET 8.0.34`, 200 files), `captcha/models/` (4 files), `data/{stations,trains}.json`.
4. **Declared Dependencies**: `package.json` lists all 21 runtime npm packages.

### Missing / Blocked for a Complete Source-Built Windows `Bingo.exe`
1. **Unresolved `electron/main.jsc` Logic (`104` security/external IPC channels)**: While `src/main/{index,ipc,windows,storage,data}.js` now implements ordinary local backend services and registers all `182` IPC channels (`docs/IPC_BACKEND_MATRIX.md`), the security/external domains (`license:*`, `vault:*`, `booking:*`, `freecharge:*`, `tokens:*`, `ai:*`, `daily-pass:*`, `browser:cleanProfiles`) remain unresolved in `main.jsc` and fail closed with `NOT_RECOVERED`.
2. **Windows Native Build Tooling**: `build/shell-package.json`, `build/electron-builder.reconstructed.yml`, and `.github/workflows/windows-shell-build.yml` package the **incomplete Electron shell** (`Bingo Game (Incomplete Shell)`) without modifying root `package.json`. Full native parity still requires rebuilding `better-sqlite3`, `sharp`, and `koffi` for the target Electron ABI on Windows.
3. **Backend / License / AI Infrastructure**: Replacement server endpoints for `license:*`, `pnrAi:*`, `daily-pass:*`, and `app-update.yml`.

> **Important**: Because `electron/main.jsc` is uncompiled V8 bytecode, this repository does **not** claim complete backend recovery. The CI shell build is explicitly labeled as an **incomplete shell (unresolved `main.jsc` backend)**.

