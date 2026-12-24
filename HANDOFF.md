# Handoff Notes — Bingo Game v7.0.2 Recovery

- **Repository**: `https://github.com/RosendoGaylord/bingo_game` (`PUBLIC`, visibility unchanged)
- **Active Branch**: `recovery/source-reconstruction` (branched from `main` at `d50cabc`)
- **Original Release (Preserved Untouched)**: https://github.com/RosendoGaylord/bingo_game/releases/tag/v7.0.2
- **Original Installer SHA-256**: `f87a2b3dd39e40947bb13d75009161db01acc67ccef7286090c1cb03bf353ad7`
- **Secret Scan**: `0` secret hits across all extracted text files.

## What Is Already Recovered & Verified
- All 6 un-obfuscated `electron/*.js` files (`camoufox-esm.js`, `layout-preload.js`, `main.js`, `mini-layout.js`, `pool-guard.js`, `window-layout.js`)
- All 6 `electron/*.html` files + 15 `dist-renderer/*.html` entrypoints + CSS, fonts, images, and `data/{stations,trains}.json`
- Original `package.json`, `recovery/metadata/{app-update.yml,Cleaner.deps.json,Cleaner.runtimeconfig.json}`
- Reference obfuscated bundles under `recovery/obfuscated/` (`preload.js` + `dist-renderer/assets/*.js`)
- Complete 107-file SHA-256 inventory in `recovery/inventory/ALL_FILES_SHA256.txt`
- Automated verification suite `tests/verify_recovery.mjs` + `.github/workflows/verify-recovery.yml`

## Recommended Next Steps
1. **Deobfuscate `recovery/obfuscated/electron/preload.js`** to map the exact `window.*` IPC API contract exposed to the renderer UI.
2. **Deobfuscate `recovery/obfuscated/dist-renderer/assets/*.js`** to recover readable React 19 UI components.
3. **Decide on Main Process Strategy**: Because `electron/main.jsc` is compiled Bytenode V8 bytecode (`12.97 MB`), choose between:
   - Running an independent clean-room Electron main-process reimplementation matching the recovered IPC contract, **or**
   - Packaging a shell against the original `main.jsc` with the exact matching Electron runtime version.
