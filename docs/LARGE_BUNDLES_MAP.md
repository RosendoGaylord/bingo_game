# Large Deobfuscated Renderer Bundles — Component Map & Reconstruction Status

The following 4 Vite React 19 bundles are already cleanly deobfuscated to readable JS/JSX under `recovery/deobfuscated/dist-renderer/assets/` (original obfuscated versions remain in `recovery/obfuscated/dist-renderer/assets/`). Because of their size and tight coupling with `window.api` IPC handlers implemented in `electron/main.jsc`, they are preserved verbatim as readable reference source until dedicated incremental split passes can verify each sub-component safely.

| Bundle | Deobf Lines | Deobf Size | HTML Entry | Primary Responsibilities | Recovery Status |
|---|---:|---:|---|---|---|
| `tokens-8kiGhzpe.js` | 572 | 32 KB | `tokens.html` | Live phone pairing QR (`app.pair*`), Server token status/check (`app.checkTokens`), App Premium tab, legacy Web/Web2 extension capture (`tokens.*`), APK links. | **Deobfuscated (Reference)** — full readable JSX preserved |
| `new-ticket-BOau84yt.js` | 1,096 | 43 KB | `new-ticket.html` | Journey/route editor, station & train autocomplete (`data/stations.json`, `data/trains.json`), passenger list, class/quota selectors, payment & IRCTC account binding (`tickets.*`). | **Deobfuscated (Reference)** — full readable JSX preserved |
| `pnr-ai-BZ7Hy7OG.js` | 4,952 | 157 KB | `pnr-ai.html` | Multi-component AI chat/booking assistant UI (`pnr-ai.*`, `ai.*`, `BookedCard`), message parsing & live status display. | **Deobfuscated (Reference)** — full readable JSX preserved |
| `mini-DgjoUSrK.js` | 5,904 | 178 KB | `mini.html` | Compact per-ticket booking window (`290×228` base via `mini-layout.js`), method/browser/proxy selectors, live booking status & CAPTCHA prompt display, `BookedCard` success view, `booking.*` / `mini.*` / `web2–web7.*` IPC integration. | **Deobfuscated (Reference)** — full readable JSX preserved |

## Why These Remain Reference Bundles in This Pass

1. **Zero silent loss**: Every line of deobfuscated logic, string literal, IPC call, and JSX markup is intact and readable under `recovery/deobfuscated/dist-renderer/assets/`.
2. **Avoid unverified mass rewrites**: Manually rewriting 12,500+ lines of minified state hooks in a single pass risks introducing subtle behavioral regressions with no live `electron/main.jsc` runtime to execute UI integration tests against.
3. **Recommended next incremental passes**:
   - Pass A: Split `tokens-8kiGhzpe.js` (572 lines) into `src/pages/TokensPage.jsx` + tab sub-components.
   - Pass B: Split `new-ticket-BOau84yt.js` (1,096 lines) into `src/pages/NewTicketPage.jsx` + `StationAutocomplete.jsx` / `PassengerEditor.jsx`.
   - Pass C: Split `pnr-ai-BZ7Hy7OG.js` and `mini-DgjoUSrK.js` component-by-component using the `docs/IPC_CONTRACT.md` surface.
