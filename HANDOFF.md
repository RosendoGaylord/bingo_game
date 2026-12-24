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
  - **`src/shared/utils.js`**: Clean reconstructed ESM helper module (unit-tested; clock-offset helper `f(I)` intentionally omitted and documented in `KNOWN_ISSUES.md`)
  - **`src/components/ConfirmModal.jsx`** & **`src/components/Toast.jsx`**: Clean reconstructed React components
  - Automated verification suite `tests/verify_recovery.mjs` + `.github/workflows/verify-recovery.yml` + `SHA256SUMS`

## Pending Push Note
- `RosendoGaylord/bingo_game` has been attached to the current project, **but** the running VM's scoped GitHub token predates that attachment (`git push` returns HTTP `403`). Start a fresh conversation inside this project (or reconnect GitHub) so the new VM token includes `RosendoGaylord/bingo_game`, then push `recovery/source-reconstruction` (preserving commit `0e2bbfb`) and run `.github/workflows/verify-recovery.yml`.

## Recommended Next Steps
1. **Push `recovery/source-reconstruction`** from a session whose scoped GitHub token includes `RosendoGaylord/bingo_game`, and verify `.github/workflows/verify-recovery.yml` runs green.
2. **Continue clean-room component reconstruction** under `src/` from `recovery/deobfuscated/dist-renderer/assets/*.js` (starting with ordinary UI/local-data components such as `BookedCard`, `BrowserIcons`, `history`, `news`, `transfer`).
3. **Decide on Main Process Strategy**: Because `electron/main.jsc` is compiled Bytenode V8 bytecode (`12.97 MB`), exact byte-for-byte source rebuild of `Bingo.exe` is not feasible from this installer alone. Choose between an independent clean-room Electron main-process reimplementation matching `docs/IPC_CONTRACT.md`, or keeping `v7.0.2` as the binary baseline.
