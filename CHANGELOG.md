# Changelog — Bingo Game (`bingo-train-booker`)

## `7.0.2` — Incomplete Electron Shell Backend, 182-Channel IPC Matrix & Windows CI Shell Build (`recovery/source-reconstruction`, 2026-12-24)
- Classified all **182 IPC channels across 41 domains** in `docs/IPC_BACKEND_MATRIX.md` and documented Electron/Bytenode (`^1.5.7`, magic `3a06dec0`) + Windows native dependency compatibility (`better-sqlite3`, `sharp`, `koffi`, `bytenode`) in `docs/MAIN_JSC_ANALYSIS.md`.
- Implemented clean-room Electron main-process shell under `src/main/` (`data.js`, `storage.js`, `windows.js`, `ipc.js`, `index.js`) preserving original `electron/*.js` untouched, wiring ordinary local services, and failing closed (`NOT_RECOVERED`) on all unresolved `main.jsc` security/external domains.
- Added isolated backend unit tests and offline Electron integration tests in `tests/verify_backend.mjs` (**3/3** passing).
- Added `build/shell-package.json`, `build/electron-builder.reconstructed.yml`, and `.github/workflows/windows-shell-build.yml` to build the **incomplete application shell** (`Bingo Game (Incomplete Shell)`) on Windows x64 without altering root `package.json`.

## `7.0.2` — `PnrAiPage` & `MiniPage` Reconstruction (22/22 Bundles), 15/15 Browser Check & Backend Inventory (`recovery/source-reconstruction`, 2026-12-24)
- Decomposed and reconstructed both remaining large bundles (`pnr-ai-BZ7Hy7OG.js` and `mini-DgjoUSrK.js`) into `src/shared/pnrAiHelpers.js`, `src/components/PnrAiWidgets.jsx`, `src/pages/PnrAiPage.jsx`, `src/shared/miniHelpers.js`, and `src/pages/MiniPage.jsx` (**22 of 22** non-runtime renderer bundles reconstructed; **26** clean `src/` modules total).
- Integrated `PnrAiPage` and `MiniPage` into `dev/` (`dev/index.html`, `dev/main.jsx`, `src/dev/mockApi.js`), verified Vite production build (`54 modules transformed`, `597.75 kB` / `177.66 kB` gzip, `0` errors), and verified all **15/15** pages in headless Google Chrome (`0` HTTP >=400 errors, `0` console errors, `0` page exceptions, `0` broken images).
- Added `docs/BACKEND_RECONSTRUCTION_INVENTORY.md` distinguishing recovered backend contracts/assets/helpers from unresolved logic inside `electron/main.jsc` and detailing Windows packaging prerequisites.

## `7.0.2` — `NewTicketPage` Reconstruction, 13/13 Headless Browser Verification & Packaging Readiness (`recovery/source-reconstruction`, 2026-12-24)
- Reconstructed `new-ticket-BOau84yt.js` (`1,097` lines) into `src/pages/NewTicketPage.jsx` (**20 of 22** renderer bundles reconstructed; **21** clean `src/` modules total), wired `new-ticket-VZc4USsh.css` into `dev/index.html`, and added `newTicket`/`trains` synthetic mock IPC endpoints to `src/dev/mockApi.js`.
- Verified Vite production build (`48 modules transformed`, `427.30 kB` / `126.96 kB gzip`, `0` errors) and verified all **13/13** reconstructed pages in headless Google Chrome (`vite preview` + CDP) with **0 HTTP >=400 errors** (including `rajdhani-600.woff2` returning `200 OK`), **0 console errors**, **0 page exceptions**, and **0 broken images**.
- Expanded `tests/verify_recovery.mjs` (`143` distinct `window.api` references verified against `preload.js`) and documented Electron Windows packaging readiness in `docs/ARCHITECTURE.md`.

## `7.0.2` — Verified Vite Production Build, 12/12 Offline UI Check & CI Integration (`recovery/source-reconstruction`, 2026-12-24)
- Moved Vite config to `dev/vite.config.js`, linked recovered CSS stylesheets and logo favicon in `dev/index.html`, and switched `dev/main.jsx` to a flex-column viewport shell (fixes bottom footer clipping and nested `<main>`).
- Verified clean Vite production build (`dev/package-lock.json` committed): `46 modules transformed`, `392.40 kB` (`gzip: 116.78 kB`), `0` warnings/errors.
- Added automated `cd dev && npm ci && npm run build` step to `.github/workflows/verify-recovery.yml`.
- Verified **12/12** reconstructed pages render with zero crashes or broken `<img>` tags in headless browser preview (synthetic mock IPC).
- Extracted reusable `src/components/StationAutocomplete.jsx` from `new-ticket-BOau84yt.js` (**20** clean `src/` modules total).

## `7.0.2` — Large Bundle Analysis, `TokensPage` & Offline Vite Dev Harness (`recovery/source-reconstruction`, 2026-12-24)
- Completed programmatic import, function, and `window.api` dependency analysis of all 4 large bundles in `docs/LARGE_BUNDLES_MAP.md`.
- Reconstructed `tokens-8kiGhzpe.js` (`573` lines, `30` IPC calls) into `src/pages/TokensPage.jsx` (**19 of 22** renderer bundles now reconstructed).
- Added isolated offline Vite + React 19 renderer dev harness (`vite.config.js`, `dev/package.json`, `dev/index.html`, `dev/main.jsx`) and clearly labeled synthetic mock IPC layer (`src/dev/mockApi.js`). Original root `package.json` left untouched.
- Expanded `tests/verify_recovery.mjs` with mock IPC shape checks and static `window.api` parity validation against `recovery/deobfuscated/electron/preload.js`.
- Updated `HANDOFF.md`, `README.md`, `docs/COMPLETE_INVENTORY.md`, and `SHA256SUMS`.

## `7.0.2` — Recovery First Completion: 18 Reconstructed Modules, `f(I)` Restored & `main.jsc` Analysis (`recovery/source-reconstruction`, 2026-12-24)
- Restored original clock-offset helper `f(I)` verbatim as `adjustBookingClock` in `src/shared/utils.js` (unit-tested) and restored its call sites in `src/components/BookedCard.jsx` and `src/pages/PnrPage.jsx`.
- Reconstructed 9 more renderer modules into `src/` (now **18 of 22** deobfuscated renderer bundles reconstructed): `BrowserIcons`, `DailyPassModal`, `NewsPage`, `OpenTicketPage`, `PaymentPage`, `ProfilePage`, `ProxyPage`, `ToolbarPage`, `TransferPage`.
- Added `docs/MAIN_JSC_ANALYSIS.md` documenting Bytenode V8 bytecode limitations and reconstruction options.
- Added `docs/LARGE_BUNDLES_MAP.md` cataloging the 4 remaining large deobfuscated reference bundles (`tokens`, `new-ticket`, `pnr-ai`, `mini`).
- Expanded `tests/verify_recovery.mjs` and regenerated `SHA256SUMS`.

## `7.0.2` — Complete Inventory & Additional Reconstructed Modules (`recovery/source-reconstruction`, 2026-12-24)
- Added `docs/COMPLETE_INVENTORY.md` cataloging every original module, binary, asset, npm/`.NET` dependency, IPC domain (41 domains / 182 channels), and unresolved startup/runtime impact.
- Reconstructed 6 additional modules under `src/` from `recovery/deobfuscated/`: `src/shared/community.js`, `src/components/BookedCard.jsx`, `src/pages/HistoryPage.jsx`, `src/pages/LicensePage.jsx`, `src/pages/PnrPage.jsx`, `src/pages/PremiumPassPage.jsx`.
- Preserved `utils-BuJuS_Iz.js` clock-offset helper `f(I)` untouched in `recovery/deobfuscated/` and documented its omission from `src/` explicitly in `docs/COMPLETE_INVENTORY.md` and `KNOWN_ISSUES.md`.
- Expanded `tests/verify_recovery.mjs` and regenerated `SHA256SUMS`.

## `7.0.2` — Add Binary Assets: TLS DLLs, CAPTCHA Models & `.NET 8.0.34 Cleaner` (`recovery/source-reconstruction`, 2026-12-24)
- Added `assets/tls/tls-client-windows-{32,64,64-1.16.0}.dll` (3 files, ~74 MB), verified against `recovery/inventory/ALL_FILES_SHA256.txt`.
- Added `captcha/models/{eng.traineddata,recognition.cfg,recognition.names,recognition.weights}` (4 files, ~29 MB), verified against `ALL_FILES_SHA256.txt`.
- Added `assets/cleaner/` (`.NET 8.0.34 Cleaner`, 200 files, ~267 MB).
- Confirmed `license:*`, `vault:*`, `tokens:*`, `freecharge:*` IPC channels remain intact in `recovery/deobfuscated/electron/preload.js`, `recovery/obfuscated/electron/preload.js`, and `docs/IPC_CONTRACT.md`.
- Updated `.gitignore`, `tests/verify_recovery.mjs`, `SHA256SUMS`, and recovery documentation.

## `7.0.2` — Deobfuscation, IPC Contract & Reconstructed Modules (`recovery/source-reconstruction`, 2026-12-24)
- Deobfuscated all **23/23** obfuscated JS files (`electron/preload.js` + 22 `dist-renderer/assets/*.js` bundles) into `recovery/deobfuscated/` via `webcrack` (`0` secret hits).
- Added `docs/IPC_CONTRACT.md` mapping all **`182` IPC channels across `41` domains** exposed on `window.api`.
- Added `docs/ARCHITECTURE.md` documenting process architecture, UI module mapping, security/auth/CAPTCHA/anti-bot/native limitations, and build feasibility.
- Added reconstructed clean modules: `src/shared/utils.js` (unit-tested; helper `f(I)` omitted and documented), `src/components/ConfirmModal.jsx`, and `src/components/Toast.jsx`.
- Expanded `tests/verify_recovery.mjs` and regenerated `SHA256SUMS`.

## `7.0.2` — Initial Recovery Checkpoint (`recovery/source-reconstruction`, 2026-12-24)
- Verified and safely extracted `Bingo-Setup-7.0.2.exe` (`NSIS-3`, `electron-builder`, `app.asar`) without executing it.
- Identified full tech stack: Electron + React 19 + Vite + Bytenode (`electron/main.jsc`) + `javascript-obfuscator` + `.NET 8.0.34 Cleaner` + native TLS DLLs + Tesseract/Darknet CAPTCHA models.
- Recovered all clean un-obfuscated JS files, HTML pages, CSS, fonts, images, JSON datasets (`stations.json`, `trains.json`), and metadata.
- Preserved obfuscated `preload.js` and `dist-renderer/assets/*.js` under `recovery/obfuscated/` for future analysis.
- Added 107-entry SHA-256 inventory, `tests/verify_recovery.mjs`, `.github/workflows/verify-recovery.yml`, and full recovery documentation.
