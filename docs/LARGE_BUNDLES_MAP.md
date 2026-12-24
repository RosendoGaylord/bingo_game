# Large Deobfuscated Renderer Bundles — Complete Inventory & Dependency Analysis

All 4 bundles below are preserved verbatim (both original obfuscated under `recovery/obfuscated/dist-renderer/assets/` and cleanly deobfuscated via `webcrack` under `recovery/deobfuscated/dist-renderer/assets/`).

## Summary Table

| Bundle | Lines | Bytes | HTML Entry | Module Imports | `window.api` Calls | Functions | Status |
|---|---:|---:|---|---|---:|---:|---|
| `tokens-8kiGhzpe.js` | 573 | 32,140 | `tokens.html` | `jsx-runtime`, `utils`, `ConfirmModal`, `Toast` | 30 | 2 | **Reconstructed** → `src/pages/TokensPage.jsx` |
| `new-ticket-BOau84yt.js` | 1,097 | 43,011 | `new-ticket.html` | `jsx-runtime`, `utils`, `ConfirmModal`, `Toast` | 16 | 17 | **Reconstructed** → `src/pages/NewTicketPage.jsx` + `src/components/StationAutocomplete.jsx` |
| `pnr-ai-BZ7Hy7OG.js` | 4,953 | 159,879 | `pnr-ai.html` | `jsx-runtime`, `community`, `BookedCard`, `DailyPassModal` | 63 | 40 | **Reconstructed** → `src/pages/PnrAiPage.jsx` + `src/components/PnrAiWidgets.jsx` + `src/shared/pnrAiHelpers.js` |
| `mini-DgjoUSrK.js` | 5,905 | 181,567 | `mini.html` | `jsx-runtime`, `BrowserIcons`, `utils`, `Toast`, `BookedCard` | 42 | 115 | **Reconstructed** → `src/pages/MiniPage.jsx` + `src/shared/miniHelpers.js` |

## Exact `window.api` Dependencies

### 1. `tokens-8kiGhzpe.js` (30 calls — Reconstructed)
- `app`: `checkTokens`, `clearTokens`, `onPairEvent`, `pairInfo`, `pairStatus`, `tokenStatus`, `unpair`
- `booking`: `onEvent`, `start`, `web2WarmupStatus`
- `bridge`: `onEvent`
- `dailyPass`: `onChanged`, `status`
- `proxies`: `active`
- `settings`: `get`, `onChanged`
- `tokens`: `checkExtension`, `clear`, `closeMe`, `downloadExtension`, `launchChrome`, `onNotice`, `onRefresh`, `onSaved`, `onSetTab`, `status`
- Top-level: `beep`, `copyImage`, `openExternal`, `qrDataUrl`

### 2. `new-ticket-BOau84yt.js` (16 calls — Reference Preserved)
- `banks`: `listActive`, `onChanged`
- `irctc`: `listActive`, `onChanged`
- `newTicket`: `closeMe`, `getEditTarget`, `saved`
- `proxies`: `active`, `onChanged`
- `tickets`: `create`, `get`, `open`, `update`
- `trains`: `availability`, `catalogSearch`, `list`

### 3. `pnr-ai-BZ7Hy7OG.js` (63 calls — Reference Preserved)
- `app`: `checkTokens`, `pairStatus`, `start`, `tokenStatus`
- `banks`: `create`, `get`, `list`, `listActive`, `remove`, `update`
- `booking`: `chooseGateway`, `confirmDate`, `confirmFare`, `confirmPairQr`, `onEvent`, `stop`, `submitCaptcha`
- `dailyPass`: `notifyChanged`, `status`
- `history`: `get`, `list`, `open`, `remove`
- `irctc`: `create`, `get`, `list`, `listActive`, `remove`, `update`
- `pnrAi`: `agent`, `chat`, `close`, `credits`, `interpret`, `openTicketPdf`, `parse`
- `proxies`: `active`, `create`, `list`, `remove`, `test`, `update`
- `settings`: `get`
- `tickets`: `create`, `duplicate`, `get`, `list`, `open`, `remove`, `removeOutdated`, `update`
- `trains`: `availability`, `byNumber`, `catalogSearch`, `list`, `route`, `runDays`
- Top-level: `cleanBrowserProfiles`, `clearCache`, `getAppInfo`, `getNews`, `openExternal`, `toolbarAction`

### 4. `mini-DgjoUSrK.js` (42 calls — Reference Preserved)
- `app`: `start`
- `banks`: `listActive`, `onChanged`
- `booking`: `cancelQr`, `chooseGateway`, `confirmDate`, `confirmFare`, `confirmPairQr`, `manualLoginDone`, `onEvent`, `resendOtp`, `start`, `stop`, `submitCaptcha`
- `bridge`: `onEvent`, `state`
- `dailyPass`: `onChanged`, `status`
- `irctc`: `listActive`, `onChanged`
- `mini`: `closeMe`, `getTicket`, `onAccountsInUse`, `onPreviewBooked`, `onPreviewGateway`, `onSibling`, `pair`, `setIrctc`
- `proxies`: `active`, `onChanged`
- `tickets`: `onChanged`, `update`
- `tokens`: `openWindow`, `status`
- `trains`: `availability`
- `web3`: `profileExists`
- `web5`: `profileExists`
- `web6`: (object ref), `download`
- `web7`: `profileExists`
- Top-level: `settings` (object ref), `showDialog`

## Reconstruction Rationale
- All 4 large bundles (`tokens`, `new-ticket`, `pnr-ai`, `mini`) have now been decomposed and reconstructed into `src/` (bringing reconstructed renderer coverage to **22 of 22** non-runtime renderer bundles, `26` clean `src/` modules).
- Note: `mini-DgjoUSrK.js` lines 1–3775 contained the bundled `rrweb` session-recording library (`isRecordingEnabled()` returns `false`); the `window.api.sessionRecording?.upload?.(...)` hook is preserved in `src/shared/miniHelpers.js` without bundling `rrweb` into the offline harness.
