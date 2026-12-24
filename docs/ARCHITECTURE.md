# Architecture & Build Feasibility — Bingo Game v7.0.2 (`bingo-train-booker`)

## 1. High-Level Process Architecture

```text
Bingo.exe (Electron main runtime, 180.9 MB)
├── electron/main.js             (clean loader: require('bytenode'); require('./main.jsc'))
├── electron/main.jsc            (12.97 MB Bytenode V8 bytecode — NOT decompilable to JS)
├── electron/window-layout.js    (clean: multi-DPI display fitting & UI_ZOOM=1.1)
├── electron/mini-layout.js      (clean: Mini booking tile grid metrics & collision)
├── electron/pool-guard.js       (clean: UV_THREADPOOL_SIZE=32 guard)
├── electron/camoufox-esm.js     (clean: ESM bridge for camoufox-js)
├── electron/layout-preload.js   (clean: --bingo-ui-scale injector)
├── electron/preload.js          (deobfuscated -> 182 IPC channels on window.api)
├── electron/*.html              (6 plain HTML dialogs/templates)
└── dist-renderer/               (15 HTML pages + CSS + fonts + images + 22 deobfuscated React 19 JS modules)
```

## 2. Recovered UI Modules & Pages

| Page / Module | HTML Entry | Deobfuscated Bundle | Role |
|---|---|---|---|
| Toolbar | `toolbar.html` | `toolbar-BGge-vUs.js` (`19.8 KB`) | Floating toolbar launcher |
| New Ticket | `new-ticket.html` | `new-ticket-BOau84yt.js` (`43.0 KB`) | Journey/passenger ticket editor |
| Open Tickets | `open-ticket.html` | `open-ticket-BW2IrsRb.js` (`30.0 KB`) | Ticket list & availability checks |
| Mini Booking | `mini.html` | `mini-DgjoUSrK.js` (`181.6 KB`) | Compact booking window (`290×228` base) |
| Payment | `payment.html` | `payment-BpV8tT7T.js` (`25.8 KB`) | Bank / wallet / Freecharge config |
| History | `history.html` | `history-BH_ggK_o.js` (`7.2 KB`) | Booking history viewer |
| PNR / Booked | `pnr.html` | `pnr-BSkpkp-N.js` (`6.5 KB`) | Booked ticket card view |
| PNR AI | `pnr-ai.html` | `pnr-ai-BZ7Hy7OG.js` (`159.9 KB`) | AI chat / parsing assistant |
| Profile / IRCTC | `profile.html` | `profile-H13IExZy.js` (`13.6 KB`) | Account profile management |
| Proxy | `proxy.html` | `proxy-mrYiIsn3.js` (`12.4 KB`) | Proxy configuration UI |
| Tokens | `tokens.html` | `tokens-8kiGhzpe.js` (`32.1 KB`) | Browser token extension UI |
| License | `license.html` | `license-g2FcGENn.js` (`3.1 KB`) | License key entry UI |
| News | `news.html` | `news-yFPlL3wC.js` (`10.3 KB`) | Announcements view |
| Premium Pass | `premium-pass.html` | `premium-pass-YdpE4ty9.js` (`1.6 KB`) | Daily pass modal/view |
| Transfer | `transfer.html` | `transfer-iQ3ZTvl9.js` (`8.3 KB`) | Export / Import config & data |
| Shared Components | — | `BookedCard`, `BrowserIcons`, `ConfirmModal`, `DailyPassModal`, `Toast`, `community`, `utils` | Reusable React 19 UI & helpers |

## 3. Security, Auth, CAPTCHA, Anti-Bot & Native Components (Documented Separately)

These components are **NOT** reconstructed as clean-room replacements without original source, and nothing has been silently removed or disabled:
- **Main Process (`electron/main.jsc`, `12.97 MB`)**: Compiled Bytenode V8 bytecode. Holds IPC handlers for booking execution, licensing, vault encryption, browser automation, and Freecharge/bank integrations.
- **Authentication & Vault**: `license:*`, `vault:*`, `tokens:*`, `freecharge:*` IPC channels; `electron/vault.html` preserved.
- **CAPTCHA Models**: Tesseract (`captcha/models/eng.traineddata`, `15.4 MB`) and Darknet/YOLO recognition weights (`captcha/models/recognition.{cfg,names,weights}`, `13.9 MB`) — **included in Git** and hash-verified against `recovery/inventory/ALL_FILES_SHA256.txt`.
- **Anti-Bot / TLS / Browser Engines**: Native Windows DLLs `assets/tls/tls-client-windows-{32,64,64-1.16.0}.dll` (~74 MB) and `.NET 8.0.34 Cleaner` (`assets/cleaner/`, `200` files, ~267 MB) — **included in Git**; npm packages `camoufox-js`, `playwright-camoufox`, `rebrowser-puppeteer-core`, `koffi` declared in `package.json`.

## 4. Build Feasibility & Electron Windows Packaging Readiness
- **Clean-room Renderer / Shared Modules**: Complete (**22 of 22** non-runtime renderer bundles reconstructed into `26` clean `src/` modules). Compiles cleanly via `dev/vite.config.js` (`54` modules, `597.75 kB`, `0` errors) and renders all **15/15** preview pages cleanly in headless Chrome (`0` HTTP errors, `0` console/page errors).
- **Exact Byte-for-Byte Source Rebuild of `Bingo.exe`**: **Not feasible** from this installer alone because `electron/main.jsc` (`12.97 MB`, magic `3a06dec0`) is version-locked Bytenode V8 bytecode with no general decompiler back to original JS source. See [`docs/BACKEND_RECONSTRUCTION_INVENTORY.md`](BACKEND_RECONSTRUCTION_INVENTORY.md).
- **Windows Packaging Readiness (`electron-builder` / NSIS)**:
  - **Ready**: All frontend assets (`dist-renderer/`, `assets/`, `data/`), un-obfuscated Electron window/layout helpers (`electron/*.js`), `.NET 8.0.34 Cleaner` (`assets/cleaner/`), native TLS DLLs (`assets/tls/*.dll`), CAPTCHA models (`captcha/models/*`), and `package.json` (`21` dependencies) are preserved and SHA-256 verified.
  - **Blocked / Missing for Full Source-Only Windows EXE**: Uncompiled main-process JS implementing the `182` IPC handlers (`docs/IPC_CONTRACT.md`), `electron` + `electron-builder` devDependencies, and Windows native rebuild environment for `better-sqlite3`, `koffi`, `sharp`, and `bytenode`.
- **Verification**: `tests/verify_recovery.mjs` validates the recovered un-obfuscated Electron layout modules, reconstructed `src/` IPC parity against `preload.js`, `src/shared/utils.js`, datasets (`8,464` stations, `4,204` trains), HTML/font assets, and `SHA256SUMS`.
