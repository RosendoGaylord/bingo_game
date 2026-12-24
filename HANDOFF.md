# Handoff Notes — Bingo Game v7.0.2 Recovery

- **Repository**: `https://github.com/RosendoGaylord/bingo_game` (`PUBLIC`, visibility unchanged)
- **Active Branch**: `recovery/source-reconstruction` (branched from `main` at `d50cabc`)
- **Original Release (Preserved Untouched)**: https://github.com/RosendoGaylord/bingo_game/releases/tag/v7.0.2
- **Original Installer SHA-256**: `f87a2b3dd39e40947bb13d75009161db01acc67ccef7286090c1cb03bf353ad7`
- **Secret Scan**: `0` secret hits across all extracted text files.

## What Is Already Recovered & Verified
- **Base checkpoint `0e2bbfb`** (preserved locally on `recovery/source-reconstruction`):
  - All 6 un-obfuscated `electron/*.js` files (`camoufox-esm.js`, `layout-preload.js`, `main.js`, `mini-layout.js`, `pool-guard.js`, `window-layout.js`)
  - All 6 `electron/*.html` files + 15 `dist-renderer/*.html` entrypoints + CSS, fonts, images, and `data/{stations,trains}.json` (`8,464` stations, `4,204` trains)
  - Original `package.json`, `recovery/metadata/{app-update.yml,Cleaner.deps.json,Cleaner.runtimeconfig.json}`
  - Reference obfuscated bundles under `recovery/obfuscated/` (`preload.js` + `dist-renderer/assets/*.js`)
  - Complete 107-file SHA-256 inventory in `recovery/inventory/ALL_FILES_SHA256.txt`
- **Deobfuscation, Architecture & Reconstructed Modules**:
  - **23/23** obfuscated JS files deobfuscated cleanly via `webcrack` into `recovery/deobfuscated/` (`electron/preload.js` + 22 `dist-renderer/assets/*.js`, JSX intact, `0` secret hits; `jsx-runtime-Dt23C2TC.js` skipped as standard React 19 runtime)
  - **`docs/IPC_CONTRACT.md`**: Mapped all **`182` IPC channels across `41` domains** exposed on `window.api` from deobfuscated `electron/preload.js`
  - **`docs/ARCHITECTURE.md`**: Process architecture, UI page/bundle mapping, security/auth/CAPTCHA/anti-bot/native limitations, and build feasibility assessment
  - **`docs/COMPLETE_INVENTORY.md`**: Full inventory of every original module, binary, asset, dependency, IPC domain, and unresolved startup/runtime impact
  - **`docs/MAIN_JSC_ANALYSIS.md`**: Technical analysis of `electron/main.jsc` (Bytenode V8 cached bytecode, magic `3a06dec0`) and reconstruction options
  - **`docs/LARGE_BUNDLES_MAP.md`**: Complete programmatic imports, function counts, and `window.api` dependency inventory for the 4 large bundles (`tokens` reconstructed; `StationAutocomplete` extracted from `new-ticket`; `new-ticket`, `pnr-ai`, `mini` retained as readable references)
  - **Reconstructed `src/` modules (`20` files)**: `src/shared/{utils,community}.js` (original clock-offset helper `f(I)` restored as `adjustBookingClock`), `src/components/{BookedCard,BrowserIcons,ConfirmModal,DailyPassModal,StationAutocomplete,Toast}.jsx`, `src/pages/{HistoryPage,LicensePage,NewsPage,OpenTicketPage,PaymentPage,PnrPage,PremiumPassPage,ProfilePage,ProxyPage,TokensPage,ToolbarPage,TransferPage}.jsx`
  - **Offline Vite + React 19 Renderer Dev Harness (Build-Verified)**: `dev/{vite.config.js,package.json,package-lock.json,index.html,main.jsx}` and `src/dev/mockApi.js` (synthetic mock IPC only — original root `package.json` untouched). `cd dev && npm ci && npm run build` passes cleanly (`46 modules`, `392.40 kB` / `116.78 kB gzip`, `0` warnings/errors) and runs in `.github/workflows/verify-recovery.yml`.
  - **Offline UI Preview Check**: Verified all **12/12** reconstructed pages render with zero crashes or broken `<img>` tags in `vite preview` (mock IPC). Noted minor preview-only issues: `rajdhani-600.woff2` HTTP `403` on License tab in preview server, bottom clipping fixed via flex-column shell in `dev/main.jsx`, favicon added in `dev/index.html`.
  - **Included binary assets**: `assets/tls/*.dll` (3 files, ~72 MiB), `captcha/models/*` (4 files, ~28 MiB), `assets/cleaner/` (`.NET 8.0.34 Cleaner`, 200 files, ~267 MiB)
  - Automated verification suite `tests/verify_recovery.mjs` (includes preload IPC parity check) + `.github/workflows/verify-recovery.yml` + `SHA256SUMS`

## Push Status
- `RosendoGaylord/bingo_game` is attached to the project (`PUBLIC`, visibility unchanged, release `v7.0.2` untouched).
- Branch `recovery/source-reconstruction` is pushed to `origin` (preserving base commit `0e2bbfb` and deobfuscation commit `dfeb922`).

## Recommended Next Steps
1. **Confirm `.github/workflows/verify-recovery.yml`** passes green on `recovery/source-reconstruction`.
2. **Continue clean-room component reconstruction** under `src/` from `recovery/deobfuscated/dist-renderer/assets/*.js` (starting with ordinary UI/local-data components such as `BookedCard`, `BrowserIcons`, `history`, `news`, `transfer`).
3. **Decide on Main Process Strategy**: Because `electron/main.jsc` is compiled Bytenode V8 bytecode (`12.97 MB`), exact byte-for-byte source rebuild of `Bingo.exe` is not feasible from this installer alone. Choose between an independent clean-room Electron main-process reimplementation matching `docs/IPC_CONTRACT.md`, or keeping `v7.0.2` as the binary baseline.
