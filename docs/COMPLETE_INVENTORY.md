# Complete Component Inventory — Bingo Game v7.0.2 (`bingo-train-booker`)

Classification legend:
- **Recovered (Exact)** — Original un-obfuscated source, markup, style, asset, or dataset extracted verbatim.
- **Deobfuscated (Reference)** — Original `javascript-obfuscator` bundle decoded via `webcrack` to readable JS/JSX (minified variable names retained; preserved untouched under `recovery/deobfuscated/`).
- **Reconstructed (Clean)** — Human-readable ESM/JSX module under `src/` written from deobfuscated evidence, preserving module boundaries and `window.api` IPC compatibility.
- **Original Binary (In Git)** — Unmodified native binary or ML model committed to this branch and SHA-256 indexed.
- **Original Binary (Release Only)** — Unmodified large binary/bytecode preserved in GitHub Release [`v7.0.2`](https://github.com/RosendoGaylord/bingo_game/releases/tag/v7.0.2) and indexed in `recovery/inventory/ALL_FILES_SHA256.txt`.
- **Unresolved** — Original source cannot be recovered verbatim from the installer; startup/runtime impact noted explicitly.

---

## 1. Electron Main Process & Helper Modules

| Original Path | Size | Classification | Location | Notes / Startup & Runtime Impact |
|---|---:|---|---|---|
| `electron/main.js` | 53 B | Recovered (Exact) | `electron/main.js` | Entry loader: `require('bytenode'); module.exports = require('./main.jsc');`. Requires `main.jsc` at startup. |
| `electron/main.jsc` | 12,972,608 B | **Unresolved** / Original Binary (Release Only) | Release `v7.0.2` (`SHA-256: 53745f5b...`) | Compiled Bytenode V8 bytecode (`magic: 3a06dec0`). **Critical startup/runtime dependency**: implements all 182 IPC handlers, window lifecycle, booking, licensing, vault, proxy, and browser automation. No general decompiler exists to recover original JS source. |
| `electron/preload.js` | 32,767 B (obf) / 16,277 B (deobf) | Deobfuscated (Reference) | `recovery/obfuscated/electron/preload.js`, `recovery/deobfuscated/electron/preload.js` | Exposes `window.api` (182 IPC channels across 41 domains) via `contextBridge.exposeInMainWorld`. |
| `electron/camoufox-esm.js` | — | Recovered (Exact) | `electron/camoufox-esm.js` | ESM bridge for `camoufox-js`. |
| `electron/layout-preload.js` | — | Recovered (Exact) | `electron/layout-preload.js` | Injects `--bingo-ui-scale` into renderer. |
| `electron/mini-layout.js` | — | Recovered (Exact) | `electron/mini-layout.js` | Mini booking window grid metrics (`290×228` base), clamping & collision detection. Unit-tested. |
| `electron/pool-guard.js` | — | Recovered (Exact) | `electron/pool-guard.js` | Sets `UV_THREADPOOL_SIZE=32` and relaunches packaged app if needed. Unit-tested. |
| `electron/window-layout.js` | — | Recovered (Exact) | `electron/window-layout.js` | Multi-DPI fitting (`UI_ZOOM = 1.1`). Unit-tested. |

## 2. Electron Plain HTML Dialogs & Templates (6 files)

All **Recovered (Exact)**:
- `electron/free-premium.html`
- `electron/guide.html`
- `electron/instructions.html`
- `electron/update.html`
- `electron/vault.html`
- `electron/templates/ticket-template.html`

## 3. Vite React 19 Renderer Bundles (23 JS bundles)

All HTML entrypoints (`15` files under `dist-renderer/*.html`), stylesheets (`dist-renderer/assets/*.css`), fonts, and images are **Recovered (Exact)**. All obfuscated JS bundles are preserved verbatim in `recovery/obfuscated/dist-renderer/assets/` and decoded in `recovery/deobfuscated/dist-renderer/assets/`.

| Bundle | Deobf Size | HTML Entry | Classification | Reconstructed Module |
|---|---:|---|---|---|
| `jsx-runtime-Dt23C2TC.js` | — | (shared) | Recovered (React 19 runtime) | Not reconstructed (standard React 19 runtime) |
| `community-B9iTvd_q.js` | 517 B | (shared) | Deobfuscated + Reconstructed | `src/shared/community.js` |
| `ConfirmModal-EtDiMLBr.js` | 712 B | (shared) | Deobfuscated + Reconstructed | `src/components/ConfirmModal.jsx` |
| `Toast-nP0cAXBI.js` | 1.1 KB | (shared) | Deobfuscated + Reconstructed | `src/components/Toast.jsx` |
| `utils-BuJuS_Iz.js` | 3.0 KB | (shared) | Deobfuscated + Reconstructed | `src/shared/utils.js` (includes restored `adjustBookingClock` / `f(I)`) |
| `premium-pass-YdpE4ty9.js` | 1.6 KB | `premium-pass.html` | Deobfuscated + Reconstructed | `src/pages/PremiumPassPage.jsx` |
| `license-g2FcGENn.js` | 3.0 KB | `license.html` | Deobfuscated + Reconstructed | `src/pages/LicensePage.jsx` |
| `pnr-BSkpkp-N.js` | 6.4 KB | `pnr.html` | Deobfuscated + Reconstructed | `src/pages/PnrPage.jsx` (calls `adjustBookingClock`) |
| `BookedCard-BtOvIgqB.js` | 7.0 KB | (shared) | Deobfuscated + Reconstructed | `src/components/BookedCard.jsx` (calls `adjustBookingClock`) |
| `history-BH_ggK_o.js` | 7.1 KB | `history.html` | Deobfuscated + Reconstructed | `src/pages/HistoryPage.jsx` |
| `transfer-iQ3ZTvl9.js` | 8.2 KB | `transfer.html` | Deobfuscated + Reconstructed | `src/pages/TransferPage.jsx` |
| `DailyPassModal-D7l8B_YR.js` | 9.8 KB | (shared) | Deobfuscated + Reconstructed | `src/components/DailyPassModal.jsx` |
| `news-yFPlL3wC.js` | 11 KB | `news.html` | Deobfuscated + Reconstructed | `src/pages/NewsPage.jsx` |
| `proxy-mrYiIsn3.js` | 13 KB | `proxy.html` | Deobfuscated + Reconstructed | `src/pages/ProxyPage.jsx` |
| `profile-H13IExZy.js` | 14 KB | `profile.html` | Deobfuscated + Reconstructed | `src/pages/ProfilePage.jsx` |
| `BrowserIcons-BYfdJ6b1.js` | 16 KB | (shared) | Deobfuscated + Reconstructed | `src/components/BrowserIcons.jsx` |
| `toolbar-BGge-vUs.js` | 20 KB | `toolbar.html` | Deobfuscated + Reconstructed | `src/pages/ToolbarPage.jsx` |
| `payment-BpV8tT7T.js` | 26 KB | `payment.html` | Deobfuscated + Reconstructed | `src/pages/PaymentPage.jsx` |
| `open-ticket-BW2IrsRb.js` | 30 KB | `open-ticket.html` | Deobfuscated + Reconstructed | `src/pages/OpenTicketPage.jsx` |
| `tokens-8kiGhzpe.js` | 32 KB | `tokens.html` | Deobfuscated + Reconstructed | `src/pages/TokensPage.jsx` |
| `new-ticket-BOau84yt.js` | 43 KB | `new-ticket.html` | Deobfuscated + Reconstructed | `src/pages/NewTicketPage.jsx` + `src/components/StationAutocomplete.jsx` |
| `pnr-ai-BZ7Hy7OG.js` | 157 KB | `pnr-ai.html` | Deobfuscated + Reconstructed | `src/pages/PnrAiPage.jsx` + `src/components/PnrAiWidgets.jsx` + `src/shared/pnrAiHelpers.js` |
| `mini-DgjoUSrK.js` | 178 KB | `mini.html` | Deobfuscated + Reconstructed | `src/pages/MiniPage.jsx` + `src/shared/miniHelpers.js` (`rrweb` embed omitted) |

## 4. Binaries, Models, Assets & Datasets

| Path | Count / Size | Classification | Notes |
|---|---:|---|---|
| `Bingo-Setup-7.0.2.exe` | 1 file / 342 MiB | Original Binary (Release Only) | NSIS-3 Unicode installer (`SHA-256: f87a2b3d...`). |
| `resources/app.asar` | 1 file / 160 MiB | Original Binary (Release Only) | Packaged Electron app archive inside installer. |
| `assets/tls/tls-client-windows-{32,64,64-1.16.0}.dll` | 3 files / ~72 MiB | Original Binary (In Git) | Native Windows TLS client DLLs; SHA-256 verified. |
| `captcha/models/{eng.traineddata,recognition.cfg,recognition.names,recognition.weights}` | 4 files / ~28 MiB | Original Binary (In Git) | Tesseract & Darknet/YOLO CAPTCHA models; SHA-256 verified. |
| `assets/cleaner/` | 200 files / ~267 MiB | Original Binary (In Git) | `.NET 8.0.34` Cleaner (`CacheCleaner.exe`, `Cleaner.exe`, `Cleaner.dll`, runtime DLLs, `webview-client-64.dll`). |
| `assets/{fonts,img,railone}/` | 11 files / ~2.9 MB | Recovered (Exact) | Fonts (`OFL-inter.txt`, `OFL-rajdhani.txt`), logo, guide image, QR SVG, `railone-icon.webp`. |
| `data/stations.json`, `data/trains.json` | 2 files / ~3.0 MB | Recovered (Exact) | `8,464` stations, `4,204` trains. Also mirrored under `dist-renderer/data/`. |
| `recovery/metadata/{app-update.yml,Cleaner.deps.json,Cleaner.runtimeconfig.json}` | 3 files | Recovered (Exact) | Original update target (`Codexlolum/bingo-releases`) & `.NET` manifest metadata. |

## 5. Dependencies

### Node.js / Electron (`package.json` — 21 dependencies)
`@techstark/opencv-js@^4.12.0-release.1`, `better-sqlite3@^11.0.0`, `bytenode@^1.5.7`, `camoufox-js@^0.11.1`, `electron-updater@^6.3.9`, `jose@^4.15.9`, `koffi@^3.0.2`, `playwright@^1.45.0`, `playwright-camoufox@npm:playwright-core@^1.51.1`, `proxy-agent@6.5.0`, `proxy-chain@^3.0.0`, `qrcode@^1.5.4`, `react@^19.2.6`, `react-dom@^19.2.6`, `rebrowser-puppeteer-core@^24.8.1`, `rrweb@^2.0.0-alpha.4`, `selfsigned@^5.5.0`, `sharp@^0.34.5`, `tesseract.js@^7.0.0`, `undici@^6.25.0`, `ws@^8.21.0`.

### .NET 8.0.34 Companion (`recovery/metadata/Cleaner.deps.json`)
`Cleaner/1.0.0`, `Newtonsoft.Json/13.0.4`, `System.Security.Permissions/10.0.8`, `System.Windows.Extensions/10.0.8`.

## 6. IPC Interface Summary (41 domains / 182 channels)

Full channel signatures are documented in [`docs/IPC_CONTRACT.md`](IPC_CONTRACT.md).

- **Standard / UI / Data domains**: `ai:*` (4), `app:*` (13), `banks:*` (7), `booking:*` (12), `bridge:*` (2), `browser:*` (1), `clipboard:*` (1), `daily-pass:*` (5), `data:*` (5), `dialog:*` (1), `history:*` (9), `irctc:*` (12), `mini:*` (10), `newTicket:*` (3), `news:*` (2), `openTicket:*` (4), `payment:*` (1), `pnr:*` (3), `pnr-ai:*` (3), `premium-pass:*` (3), `profile:*` (1), `proxy:*` (1), `qr:*` (1), `recommend:*` (1), `settings:*` (3), `tickets:*` (13), `toolbar:*` (2), `trains:*` (6), `transfer:*` (1), `ui:*` (1).
- **Security / Auth / External-Integration domains (handler bytecode in `electron/main.jsc`)**: `freecharge:*` (13), `license:*` (6), `proxies:*` (7), `session:*` (1), `tokens:*` (11), `vault:*` (7), `web2:*` (1), `web3:*` (1), `web5:*` (1), `web6:*` (2), `web7:*` (1).

## 7. Unresolved Components & Startup/Runtime Impact

| Component | Impact on Startup | Impact on Runtime | Status / Mitigation |
|---|---|---|---|
| `electron/main.jsc` (V8 bytecode) | **Blocking** for clean source rebuild of `Bingo.exe`. | **Blocking** for executing any of the 182 IPC handlers without the original bytecode. | Preserved intact in Release `v7.0.2`. An independent clean-room Electron main process implementing `docs/IPC_CONTRACT.md` would be required for a source-only build. |
| `utils-BuJuS_Iz.js` helper `f(I)` (lines 81–103) | None. | Alters displayed booking clock timestamps around hours `08:01`, `10:01`, `11:01` (maps back to `00:52..59` or subtracts 30–40s). | Preserved verbatim in `recovery/deobfuscated/dist-renderer/assets/utils-BuJuS_Iz.js`. Intentionally omitted from reconstructed `src/shared/utils.js`, `BookedCard.jsx`, and `PnrPage.jsx` pending owner decision. |
| Remaining 13 renderer bundles | None for offline tests. | Not yet manually refactored from `recovery/deobfuscated/` into `src/`. | Full readable JS/JSX preserved in `recovery/deobfuscated/dist-renderer/assets/`. |
| Windows-only native binaries (`assets/tls/*.dll`, `assets/cleaner/*`) | None on Windows; cannot execute natively on Linux/macOS CI. | Required on Windows for TLS client operations, cache cleaning, and WebView helper. | Committed verbatim to Git (`assets/tls/`, `assets/cleaner/`). |
| External backend / license / update endpoints | Offline startup fails closed at license check if backend unreachable. | `app-update.yml` points to `Codexlolum/bingo-releases`; community links in `community.js`. | Preserved verbatim without silently disabling or bypassing. |
