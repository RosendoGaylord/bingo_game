# `electron/main.jsc` Technical Analysis & Reconstruction Feasibility

## 1. Verified Binary Metadata

| Field | Value |
|---|---|
| Original path inside `app.asar` | `electron/main.jsc` |
| Loader stub | `electron/main.js` (`53` B): `require('bytenode'); module.exports = require('./main.jsc');` |
| File size | `12,972,608` bytes (`~12.37 MiB`) |
| SHA-256 | `53745f5b1d004437024dbc43a91f220cef0cd07359c6f84bdf010f189a739895` |
| Format | **Bytenode (`^1.5.7`) V8 cached bytecode** (`magic: 3a06dec0`) |
| Storage location | Preserved unmodified in GitHub Release [`v7.0.2`](https://github.com/RosendoGaylord/bingo_game/releases/tag/v7.0.2) (excluded from Git per `.gitignore`) |

## 2. Why Exact Source Decompilation Is Not Feasible

Bytenode compiles JavaScript via V8's `vm.Script.createCachedData()` directly into **V8 Ignition bytecode** serialized inside a version-specific snapshot:

1. **No AST or original syntax**: Variable names, comments, formatting, module boundaries, and high-level control-flow constructs (`async/await` desugaring, destructuring, class sugar) are lowered to register-based Ignition bytecode instructions.
2. **Version-locked header**: The leading magic/version hash (`3a06dec0`) ties `main.jsc` strictly to the exact Chromium/Node/V8 build embedded inside the `Bingo.exe` Electron binary from `v7.0.2`.
3. **No general-purpose decompiler**: Unlike .NET IL, Java bytecode, or Python `.pyc` (`uncompyle6`/`decompyle3`), there is no reliable general decompiler that recovers clean, maintainable JavaScript source from a `12.97 MB` V8 cached-data blob.
4. **Obfuscation layering**: Even prior to Bytenode compilation, the renderer and preload bundles were processed with `javascript-obfuscator` (RC4 string-array rotation). If `main.js` received the same pre-pass, any recovered instruction stream would also contain string-array rotation scaffolding.

## 3. What *Is* Recovered & Known About `main.jsc`

Even without decompiling `main.jsc`, the entire **external surface contract** is completely recovered from the un-obfuscated helpers and deobfuscated `preload.js`:

- **IPC Surface (`182` channels / `41` domains)**: Complete list documented in [`IPC_CONTRACT.md`](IPC_CONTRACT.md), extracted directly from `recovery/deobfuscated/electron/preload.js`.
- **Companion Electron helpers (exact JS)**: `electron/main.js`, `electron/camoufox-esm.js`, `electron/layout-preload.js`, `electron/mini-layout.js`, `electron/pool-guard.js`, `electron/window-layout.js`.
- **Native dependencies invoked by main**:
  - `better-sqlite3` (local SQLite store for tickets, IRCTC accounts, banks, proxies, history)
  - `assets/tls/tls-client-windows-{32,64,64-1.16.0}.dll` via `koffi`
  - `assets/cleaner/{Cleaner.exe,Cleaner.dll,CacheCleaner.exe}` (`.NET 8.0.34`)
  - `captcha/models/{eng.traineddata,recognition.cfg,recognition.names,recognition.weights}` via `tesseract.js` / `@techstark/opencv-js`
  - `camoufox-js`, `playwright`, `playwright-camoufox`, `rebrowser-puppeteer-core`, `proxy-agent`, `proxy-chain`, `ws`, `undici`
  - `electron-updater` configured via `recovery/metadata/app-update.yml` (`Codexlolum/bingo-releases`)
  - `jose`, `selfsigned`, `qrcode`, `sharp`, `rrweb`

## 4. Practical Reconstruction Options

| Option | Feasibility | Exact Parity? | Trade-offs |
|---|---|---|---|
| **A. Preserve `main.jsc` inside original `v7.0.2` binary** | Immediate | Yes (binary) | Cannot edit main-process behavior or rebuild from source alone. |
| **B. Clean-room Electron main-process reimplementation** | Feasible (major engineering effort) | Behavioral only, not byte-for-byte | Reimplements the 182 IPC handlers documented in `IPC_CONTRACT.md` using the recovered `package.json` dependencies, `assets/`, `captcha/models/`, and `src/` UI. Required for any future source-only `Bingo.exe` build. |
| **C. Partial static bytecode inspection (strings/symbols)** | Limited research utility | No | Could reveal additional string constants or endpoint paths, but cannot produce buildable original JS source. |

## 5. Honest Status

- **Exact `main.js` recovery**: **Blocked** (technical limitation of V8 cached bytecode).
- **No fabricated stub**: No fake `electron/main.js` implementation claiming parity with `v7.0.2` has been substituted.
- **Original binary preserved**: `electron/main.jsc` remains intact in Release `v7.0.2` and indexed in `recovery/inventory/ALL_FILES_SHA256.txt`.
