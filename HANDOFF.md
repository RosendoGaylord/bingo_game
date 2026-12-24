# Handoff Notes — Bingo Game v7.0.2 Recovery

- **Repository**: `https://github.com/RosendoGaylord/bingo_game` (`PUBLIC`, visibility unchanged)
- **Active Branch**: `recovery/source-reconstruction` (branched from `main` at `d50cabc`)
- **Original Release (Preserved Untouched)**: https://github.com/RosendoGaylord/bingo_game/releases/tag/v7.0.2
- **Original Installer SHA-256**: `f87a2b3dd39e40947bb13d75009161db01acc67ccef7286090c1cb03bf353ad7`
- **Secret Scan**: `0` secret hits across all extracted text files and 23 deobfuscated JS files.

## What Is Already Recovered & Verified
- **Base & Deobfuscation**:
  - All 6 un-obfuscated `electron/*.js` files (`camoufox-esm.js`, `layout-preload.js`, `main.js`, `mini-layout.js`, `pool-guard.js`, `window-layout.js`), 6 `electron/*.html` files, 15 `dist-renderer/*.html` entrypoints, CSS, fonts, images, and `data/{stations,trains}.json` (`8,464` stations, `4,204` trains).
  - **23/23** obfuscated JS files deobfuscated cleanly via `webcrack` into `recovery/deobfuscated/` (`electron/preload.js` + 22 `dist-renderer/assets/*.js`; `jsx-runtime-Dt23C2TC.js` is standard React 19 runtime).
  - **Binary Assets (In Git)**: `assets/tls/*.dll` (3 DLLs, ~72 MiB), `captcha/models/*` (4 files, ~28 MiB), `assets/cleaner/` (`.NET 8.0.34 Cleaner`, 200 files, ~267 MiB).
- **Documentation & Analysis**:
  - `docs/IPC_CONTRACT.md` (`182` IPC channels across `41` domains), `docs/ARCHITECTURE.md` (including Electron Windows packaging readiness), `docs/COMPLETE_INVENTORY.md`, `docs/MAIN_JSC_ANALYSIS.md` (`electron/main.jsc`, `12.97 MB`, Bytenode V8 bytecode magic `3a06dec0`), `docs/LARGE_BUNDLES_MAP.md`, and `docs/BACKEND_RECONSTRUCTION_INVENTORY.md`.
- **Reconstructed `src/` Modules (`26` files — `22` of `22` non-runtime renderer bundles reconstructed)**:
  - `src/shared/{utils,community,pnrAiHelpers,miniHelpers}.js` (including original clock-offset helper `f(I)` restored as `adjustBookingClock`),
  - `src/components/{BookedCard,BrowserIcons,ConfirmModal,DailyPassModal,PnrAiWidgets,StationAutocomplete,Toast}.jsx`,
  - `src/pages/{HistoryPage,LicensePage,MiniPage,NewTicketPage,NewsPage,OpenTicketPage,PaymentPage,PnrAiPage,PnrPage,PremiumPassPage,ProfilePage,ProxyPage,TokensPage,ToolbarPage,TransferPage}.jsx`.
- **Offline Vite + React 19 Renderer Dev Harness & Browser Verification**:
  - `dev/{vite.config.js,package.json,package-lock.json,index.html,main.jsx}` + `src/dev/mockApi.js` (synthetic mock IPC only; original root `package.json` untouched).
  - `cd dev && npm ci && npm run build`: **54 modules transformed**, `597.75 kB` (`177.66 kB` gzip), `0` errors.
  - Headless Google Chrome (`vite preview` + CDP) verified **15/15** pages render with **0 HTTP >=400 errors** (including `rajdhani-600.woff2` returning `200 OK`), **0 console errors**, **0 page exceptions**, and **0 broken images**.
  - Automated verification (`tests/verify_recovery.mjs`): **13/13 checks passing**, verifying all `window.api` references against `recovery/deobfuscated/electron/preload.js` and `SHA256SUMS`.

## Remaining Blockers (Backend & Packaging)
1. **`electron/main.jsc` (`12,972,608` B, V8 bytecode `3a06dec0`)**: Exact source decompilation is not technically feasible. Full source-only Windows `Bingo.exe` packaging requires a clean-room Electron main-process reimplementation of the 182 IPC handlers documented in `docs/IPC_CONTRACT.md` and `docs/BACKEND_RECONSTRUCTION_INVENTORY.md`.
2. **Windows Native Build Tooling & Infrastructure**: Packaging requires adding `electron` + `electron-builder` devDependencies, rebuilding Windows native modules (`better-sqlite3`, `sharp`, `koffi`, `bytenode`), and provisioning replacement backend endpoints for `license:*`, `pnrAi:*`, `daily-pass:*`, and `app-update.yml`.
