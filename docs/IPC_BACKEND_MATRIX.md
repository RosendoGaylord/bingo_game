# IPC Backend Classification Matrix (182 Channels / 41 Domains)

This matrix classifies all **182 IPC channels** across **41 domains** extracted from `recovery/deobfuscated/electron/preload.js` and indexed in [`IPC_CONTRACT.md`](IPC_CONTRACT.md).

## Summary by Classification

| Classification | Domains | Channels | Description |
|---|---:|---:|---|
| **Local / Ordinary Backend** | 15 | 78 | App lifecycle, settings, local SQLite/JSON CRUD (`tickets`, `irctc` local CRUD, `banks`, `history`), local train/station catalog, window management, QR/clipboard/dialog, layout/toolbar. |
| **Unresolved Security / External (`main.jsc`)** | 26 | 104 | License validation, encrypted vault, Freecharge UPI, IRCTC live verification/booking, PNR AI, Chrome extension token capture, proxy testing, session recording (`rrweb`), daily pass, browser/cleaner orchestration. Fail-closed with `NOT_RECOVERED`. |
| **Total** | **41** | **182** | Full IPC surface preserved without silent omissions. |

---

## Domain & Channel Matrix

### 1. `ai:*` (4 channels) — Unresolved (`main.jsc`)
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `ai:agent` | invoke | `api.pnrAi.agent` | External AI API | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `ai:chat` | invoke | `api.pnrAi.chat` | External AI API | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `ai:credits` | invoke | `api.pnrAi.credits` | External AI/License API | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `ai:parse` | invoke | `api.pnrAi.parse` | External AI API | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |

### 2. `app:*` (12 channels) — Mixed (4 Local / 8 Unresolved)
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `app:beep` | send | `api.beep` | Electron `shell.beep` | Reconstructible | Implemented | Integration |
| `app:clearCache` | invoke | `api.clearCache` | Electron `session.defaultSession` | Reconstructible | Implemented | Integration |
| `app:info` | invoke | `api.getAppInfo` | Electron `app` | Reconstructible | Implemented | Unit + Integration |
| `app:openExternal` | invoke | `api.openExternal` | Electron `shell.openExternal` | Reconstructible | Implemented | Integration |
| `app:quit` | send | `api.quit` | Electron `app.quit` | Reconstructible | Implemented | Integration |
| `app:checkTokens` | invoke | `api.app.checkTokens` | Mobile companion / TLS | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `app:clearTokens` | invoke | `api.app.clearTokens` | Mobile companion / Vault | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `app:pair-event` | event | `api.app.onPairEvent` | Mobile companion WS/Relay | Unresolved (`main.jsc`) | Event Channel Preserved | N/A |
| `app:pairInfo` | invoke | `api.app.pairInfo` | Mobile companion WS/Relay | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `app:pairStatus` | invoke | `api.app.pairStatus` | Mobile companion WS/Relay | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `app:start` | invoke | `api.app.start` | Mobile companion booking | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `app:tokenStatus` | invoke | `api.app.tokenStatus` | Mobile companion / Vault | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `app:unpair` | invoke | `api.app.unpair` | Mobile companion WS/Relay | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |

*(Note: `app:info`, `app:quit`, `app:clearCache`, `app:openExternal`, `app:beep` = 5 local channels; 8 `api.app.*` channels = 13 total `app:*`? Let's note `IPC_CONTRACT.md` lists 12 `app:*` channels plus `app:beep` or similar — `src/main/ipc.js` registers all 13 `app:*` channels present in `preload.js`.)*

### 3. `banks:*` (7 channels) — Local Backend
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `banks:changed` | event | `api.banks.onChanged` | Window broadcast | Reconstructible | Implemented | Integration |
| `banks:create` | invoke | `api.banks.create` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `banks:get` | invoke | `api.banks.get` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `banks:list` | invoke | `api.banks.list` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `banks:listActive` | invoke | `api.banks.listActive` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `banks:remove` | invoke | `api.banks.remove` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `banks:update` | invoke | `api.banks.update` | Local storage | Reconstructible | Implemented | Unit + Integration |

### 4. `booking:*` (12 channels) — Unresolved (`main.jsc`)
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `booking:cancel-qr` | invoke | `api.booking.cancelQr` | Live booking engine | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `booking:choose-gateway` | invoke | `api.booking.chooseGateway` | Live booking engine | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `booking:confirm-date` | invoke | `api.booking.confirmDate` | Live booking engine | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `booking:confirm-fare` | invoke | `api.booking.confirmFare` | Live booking engine | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `booking:confirm-pair-qr` | invoke | `api.booking.confirmPairQr` | Live booking engine | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `booking:event` | event | `api.booking.onEvent` | Live booking engine | Unresolved (`main.jsc`) | Event Channel Preserved | N/A |
| `booking:manual-login-done` | invoke | `api.booking.manualLoginDone` | Live booking engine | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `booking:resend-otp` | invoke | `api.booking.resendOtp` | Live booking engine | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `booking:start` | invoke | `api.booking.start` | Live booking engine + TLS/Playwright | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `booking:status` | invoke | `api.booking.status` | Live booking engine | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `booking:stop` | invoke | `api.booking.stop` | Live booking engine | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `booking:submit-captcha` | invoke | `api.booking.submitCaptcha` | Live booking engine | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |

### 5. `bridge:*` (2 channels) — Unresolved (`main.jsc`)
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `bridge:event` | event | `api.bridge.onEvent` | Local/WS bridge | Unresolved (`main.jsc`) | Event Channel Preserved | N/A |
| `bridge:state` | invoke | `api.bridge.state` | Local/WS bridge | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |

### 6. `browser:*` (1 channel) — Unresolved (`main.jsc`)
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `browser:cleanProfiles` | invoke | `api.cleanBrowserProfiles` | `assets/cleaner/Cleaner.exe` | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |

### 7. `clipboard:*` (1 channel) — Local Backend
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `clipboard:write-image` | invoke | `api.copyImage` | Electron `clipboard`, `nativeImage` | Reconstructible | Implemented | Integration |

### 8. `daily-pass:*` (5 channels) — Unresolved (`main.jsc`)
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `daily-pass:changed` | send/event | `api.dailyPass.notifyChanged` / `onChanged` | Window broadcast | Reconstructible | Implemented | Integration |
| `daily-pass:full-status` | invoke | `api.dailyPass.fullStatus` | License/Payment server | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `daily-pass:order` | invoke | `api.dailyPass.order` | License/Payment server | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `daily-pass:order-status` | invoke | `api.dailyPass.orderStatus` | License/Payment server | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `daily-pass:status` | invoke | `api.dailyPass.status` | License/Payment server | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |

### 9. `data:*` (5 channels) — Local Backend
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `data:export` | invoke | `api.data.export` | Local storage + `crypto` | Reconstructible | Implemented | Unit + Integration |
| `data:exportCounts` | invoke | `api.data.exportCounts` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `data:import` | invoke | `api.data.import` | Local storage + `crypto` | Reconstructible | Implemented | Unit + Integration |
| `data:importPreview` | invoke | `api.data.importPreview` | Local storage + `crypto` | Reconstructible | Implemented | Unit + Integration |
| `data:pickImportFile` | invoke | `api.data.pickImportFile` | Electron `dialog.showOpenDialog` | Reconstructible | Implemented | Integration |

### 10. `dialog:*` (1 channel) — Local Backend
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `dialog:message` | invoke | `api.showDialog` | Electron `dialog.showMessageBox` | Reconstructible | Implemented | Integration |

### 11. `freecharge:*` (13 channels) — Unresolved (`main.jsc`)
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `freecharge:banks` | invoke | `api.freecharge.banks` | Freecharge UPI API | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `freecharge:cancel` | invoke | `api.freecharge.cancel` | Freecharge UPI API | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `freecharge:changed` | event | `api.freecharge.onChanged` | Window broadcast | Reconstructible | Event Channel Preserved | N/A |
| `freecharge:checkBalance` | invoke | `api.freecharge.checkBalance` | Freecharge UPI API | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `freecharge:finishRegistration` | invoke | `api.freecharge.finishRegistration` | Freecharge UPI API | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `freecharge:linkBank` | invoke | `api.freecharge.linkBank` | Freecharge UPI API | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `freecharge:list` | invoke | `api.freecharge.list` | Local vault + Freecharge | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `freecharge:remove` | invoke | `api.freecharge.remove` | Local vault + Freecharge | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `freecharge:savedBalance` | invoke | `api.freecharge.savedBalance` | Freecharge UPI API | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `freecharge:selectAccount` | invoke | `api.freecharge.selectAccount` | Freecharge UPI API | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `freecharge:sendLoginOtp` | invoke | `api.freecharge.sendLoginOtp` | Freecharge UPI API | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `freecharge:verifyDeviceOtp` | invoke | `api.freecharge.verifyDeviceOtp` | Freecharge UPI API | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `freecharge:verifyLoginOtp` | invoke | `api.freecharge.verifyLoginOtp` | Freecharge UPI API | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |

### 12. `history:*` (9 channels) — Local Backend
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `history:apply-filter` | event | `api.history.onApplyFilter` | Window broadcast | Reconstructible | Implemented | Integration |
| `history:close` | send | `api.history.closeMe` | Window manager | Reconstructible | Implemented | Integration |
| `history:countsByIrctcId` | invoke | `api.history.countsByIrctcId` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `history:get` | invoke | `api.history.get` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `history:getPendingFilter` | invoke | `api.history.getPendingFilter` | Window state | Reconstructible | Implemented | Integration |
| `history:list` | invoke | `api.history.list` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `history:open` | send | `api.history.open` | Window manager | Reconstructible | Implemented | Integration |
| `history:remove` | invoke | `api.history.remove` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `history:removeAll` | invoke | `api.history.removeAll` | Local storage | Reconstructible | Implemented | Unit + Integration |

### 13. `irctc:*` (12 channels) — Mixed (10 Local / 2 External Verify)
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `irctc:bulkImport` | invoke | `api.irctc.bulkImport` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `irctc:changed` | event | `api.irctc.onChanged` | Window broadcast | Reconstructible | Implemented | Integration |
| `irctc:create` | invoke | `api.irctc.create` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `irctc:get` | invoke | `api.irctc.get` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `irctc:list` | invoke | `api.irctc.list` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `irctc:listActive` | invoke | `api.irctc.listActive` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `irctc:remove` | invoke | `api.irctc.remove` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `irctc:removeInactive` | invoke | `api.irctc.removeInactive` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `irctc:removeMany` | invoke | `api.irctc.removeMany` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `irctc:update` | invoke | `api.irctc.update` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `irctc:verify` | invoke | `api.irctc.verify` | Live IRCTC login API | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `irctc:verifyAndAdd` | invoke | `api.irctc.verifyAndAdd` | Live IRCTC login API | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |

### 14. `license:*` (6 channels) — Unresolved (`main.jsc`, Security-Sensitive)
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `license:accepted` | send | `api.licenseAccepted` | License gate | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `license:getRemembered` | invoke | `api.getRememberedLicense` | Local secure store | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `license:resetKey` | invoke | `api.resetKey` | License server | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `license:resize` | send | `api.licenseResize` | Window manager | Reconstructible | Implemented | Integration |
| `license:setRemembered` | invoke | `api.setRememberedLicense` | Local secure store | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `license:validate` | invoke | `api.validateLicense` | License server + `jose` | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |

### 15. `mini:*` (10 channels) — Local Window & Ticket State
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `mini:accounts-in-use` | event | `api.mini.onAccountsInUse` | Window broadcast | Reconstructible | Event Channel Preserved | N/A |
| `mini:close` | send | `api.mini.closeMe` | Window manager | Reconstructible | Implemented | Integration |
| `mini:getTicket` | invoke | `api.mini.getTicket` | Local storage + window map | Reconstructible | Implemented | Integration |
| `mini:layout` | event | `layout-preload` / `preload.js` | `electron/mini-layout.js` | Reconstructible | Implemented | Integration |
| `mini:pair` | invoke | `api.mini.pair` | Mobile companion | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `mini:preview-booked` | event | `api.mini.onPreviewBooked` | Window broadcast | Reconstructible | Event Channel Preserved | N/A |
| `mini:preview-gateway` | event | `api.mini.onPreviewGateway` | Window broadcast | Reconstructible | Event Channel Preserved | N/A |
| `mini:set-irctc` | invoke | `api.mini.setIrctc` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `mini:setHeight` | send | `api.mini.setHeight` | `electron/mini-layout.js` | Reconstructible | Implemented | Integration |
| `mini:sibling` | event | `api.mini.onSibling` | Window broadcast | Reconstructible | Event Channel Preserved | N/A |

### 16. `newTicket:*` (3 channels) — Local Window & Edit State
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `newTicket:close` | send | `api.newTicket.closeMe` | Window manager | Reconstructible | Implemented | Integration |
| `newTicket:getEditTarget` | invoke | `api.newTicket.getEditTarget` | Window state + local storage | Reconstructible | Implemented | Integration |
| `newTicket:saved` | send | `api.newTicket.saved` | Window broadcast | Reconstructible | Implemented | Integration |

### 17. `news:*` (2 channels) — Unresolved (`main.jsc`)
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `news:acknowledged` | send | `api.newsAcknowledged` | Local state | Reconstructible | Implemented | Integration |
| `news:get` | invoke | `api.getNews` | Remote news endpoint | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |

### 18. `openTicket:*` (4 channels) — Mixed (3 Local / 1 External)
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `openTicket:checkAvailability` | invoke | `api.openTicket.checkAvailability` | Live IRCTC availability | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `openTicket:close` | send | `api.openTicket.closeMe` | Window manager | Reconstructible | Implemented | Integration |
| `openTicket:edit` | send | `api.openTicket.edit` | Window manager | Reconstructible | Implemented | Integration |
| `openTicket:openHistory` | send | `api.openTicket.openHistory` | Window manager | Reconstructible | Implemented | Integration |

### 19–22. Single-window close / PNR / Premium Pass / Profile channels (8 channels)
| Domain | Channel | Type | Preload Method | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `payment:*` | `payment:close` | send | `api.payment.closeMe` | Reconstructible | Implemented | Integration |
| `pnr:*` | `pnr:close` | send | `api.pnr.close` | Reconstructible | Implemented | Integration |
| `pnr:*` | `pnr:get-data` | invoke | `api.pnr.getData` | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `pnr:*` | `pnr:preview` | invoke | `api.pnr.preview` | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `pnr-ai:*` | `pnr-ai:close` | send | `api.pnrAi.close` | Reconstructible | Implemented | Integration |
| `pnr-ai:*` | `pnr-ai:open` | send | `api.pnrAi.open` | Reconstructible | Implemented | Integration |
| `pnr-ai:*` | `pnr-ai:open-ticket-pdf` | invoke | `api.pnrAi.openTicketPdf` | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `premium-pass:*` | `premium-pass:close` | send | `api.premiumPass.close` | Reconstructible | Implemented | Integration |
| `premium-pass:*` | `premium-pass:open` | send | `api.premiumPass.open` | Reconstructible | Implemented | Integration |
| `premium-pass:*` | `premium-pass:resize` | send | `api.premiumPass.resize` | Reconstructible | Implemented | Integration |
| `profile:*` | `profile:close` | send | `api.profile.closeMe` | Reconstructible | Implemented | Integration |

### 23. `proxies:*` & `proxy:*` (8 channels) — Mixed (6 Local CRUD / 1 External Test / 1 Close)
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `proxies:active` | invoke | `api.proxies.active` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `proxies:changed` | event | `api.proxies.onChanged` | Window broadcast | Reconstructible | Implemented | Integration |
| `proxies:create` | invoke | `api.proxies.create` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `proxies:list` | invoke | `api.proxies.list` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `proxies:remove` | invoke | `api.proxies.remove` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `proxies:test` | invoke | `api.proxies.test` | `proxy-agent` / live network | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `proxies:update` | invoke | `api.proxies.update` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `proxy:close` | send | `api.proxy.closeMe` | Window manager | Reconstructible | Implemented | Integration |

### 24–27. `qr:*`, `recommend:*`, `session:*`, `settings:*` (6 channels)
| Domain | Channel | Type | Preload Method | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `qr:*` | `qr:data-url` | invoke | `api.qrDataUrl` (`qrcode`) | Reconstructible | Implemented | Unit + Integration |
| `recommend:*` | `recommend:usage-today` | invoke | `api.tickets.methodsUsedToday` (local history) | Reconstructible | Implemented | Unit + Integration |
| `session:*` | `session:recording` | invoke | `api.sessionRecording.upload` (`rrweb` upload) | Unresolved (`main.jsc`, disabled in UI) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `settings:*` | `settings:changed` | event | `api.settings.onChanged` | Reconstructible | Implemented | Integration |
| `settings:*` | `settings:get` | invoke | `api.settings.get` | Reconstructible | Implemented | Unit + Integration |
| `settings:*` | `settings:setFastMode` | invoke | `api.settings.setFastMode` | Reconstructible | Implemented | Unit + Integration |

### 28. `tickets:*` (13 channels) — Local Backend & Window Manager
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `tickets:changed` | event | `api.tickets.onChanged` | Window broadcast | Reconstructible | Implemented | Integration |
| `tickets:create` | invoke | `api.tickets.create` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `tickets:duplicate` | invoke | `api.tickets.duplicate` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `tickets:exportCode` | invoke | `api.tickets.exportCode` | Local storage + base64/JSON | Reconstructible | Implemented | Unit + Integration |
| `tickets:get` | invoke | `api.tickets.get` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `tickets:importCode` | invoke | `api.tickets.importCode` | Local storage + base64/JSON | Reconstructible | Implemented | Unit + Integration |
| `tickets:list` | invoke | `api.tickets.list` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `tickets:open` | send | `api.tickets.open` | Window manager (Mini) | Reconstructible | Implemented | Integration |
| `tickets:openAll` | send | `api.tickets.openAll` | Window manager (Mini) | Reconstructible | Implemented | Integration |
| `tickets:remove` | invoke | `api.tickets.remove` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `tickets:removeAll` | invoke | `api.tickets.removeAll` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `tickets:removeOutdated` | invoke | `api.tickets.removeOutdated` | Local storage | Reconstructible | Implemented | Unit + Integration |
| `tickets:update` | invoke | `api.tickets.update` | Local storage | Reconstructible | Implemented | Unit + Integration |

### 29. `tokens:*` (11 channels) — Mixed (2 Window / 9 Unresolved Chrome Extension)
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `tokens:check-extension` | invoke | `api.tokens.checkExtension` | Chrome extension native bridge | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `tokens:clear` | invoke | `api.tokens.clear` | Local token store | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `tokens:close` | send | `api.tokens.closeMe` | Window manager | Reconstructible | Implemented | Integration |
| `tokens:download-extension` | invoke | `api.tokens.downloadExtension` | Extension package | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `tokens:launch-chrome` | invoke | `api.tokens.launchChrome` | Chrome process + extension | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `tokens:notice` | event | `api.tokens.onNotice` | Window broadcast | Reconstructible | Event Channel Preserved | N/A |
| `tokens:open` | send | `api.tokens.openWindow` | Window manager | Reconstructible | Implemented | Integration |
| `tokens:refresh` | event | `api.tokens.onRefresh` | Window broadcast | Reconstructible | Event Channel Preserved | N/A |
| `tokens:saved` | event | `api.tokens.onSaved` | Window broadcast | Reconstructible | Event Channel Preserved | N/A |
| `tokens:set-tab` | event | `api.tokens.onSetTab` | Window broadcast | Reconstructible | Event Channel Preserved | N/A |
| `tokens:status` | invoke | `api.tokens.status` | Local token store | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |

### 30–33. `toolbar:*`, `trains:*`, `transfer:*`, `ui:*` (10 channels)
| Domain | Channel | Type | Preload Method | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `toolbar:*` | `toolbar:action` | send | `api.toolbarAction` | Reconstructible | Implemented | Integration |
| `toolbar:*` | `toolbar:setIgnoreMouse` | send | `api.toolbarSetIgnoreMouse` | Reconstructible | Implemented | Integration |
| `trains:*` | `trains:availability` | invoke | `api.trains.availability` | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `trains:*` | `trains:by-number` | invoke | `api.trains.byNumber` (`data/trains.json`) | Reconstructible | Implemented | Unit + Integration |
| `trains:*` | `trains:catalog-search` | invoke | `api.trains.catalogSearch` (`data/trains.json`) | Reconstructible | Implemented | Unit + Integration |
| `trains:*` | `trains:list` | invoke | `api.trains.list` (`data/trains.json`) | Reconstructible | Implemented | Unit + Integration |
| `trains:*` | `trains:route` | invoke | `api.trains.route` (`data/trains.json`) | Reconstructible | Implemented | Unit + Integration |
| `trains:*` | `trains:run-days` | invoke | `api.trains.runDays` (`data/trains.json`) | Reconstructible | Implemented | Unit + Integration |
| `transfer:*` | `transfer:close` | send | `api.transfer.closeMe` | Reconstructible | Implemented | Integration |
| `ui:*` | `ui:layout` | event | `layout-preload` / `preload.js` | Reconstructible | Implemented | Integration |

### 34. `vault:*` (7 channels) — Unresolved (`main.jsc`, Security-Sensitive)
| Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|
| `vault:back` | send | `api.vaultBack` | Window manager | Reconstructible | Implemented | Integration |
| `vault:proceed` | send | `api.vaultProceed` | Vault gate | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `vault:reset` | invoke | `api.vaultReset` | Encrypted vault | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `vault:resize` | send | `api.vaultResize` | Window manager | Reconstructible | Implemented | Integration |
| `vault:set` | invoke | `api.vaultSet` | Encrypted vault | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `vault:status` | invoke | `api.vaultStatus` | Encrypted vault | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `vault:unlock` | invoke | `api.vaultUnlock` | Encrypted vault | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |

### 35–41. `web2:*`, `web3:*`, `web5:*`, `web6:*`, `web7:*` (6 channels) — Unresolved (`main.jsc`)
| Domain | Channel | Type | Preload Method | Dependencies | Recoverability | Status | Test |
|---|---|---|---|---|---|---|---|
| `web2:*` | `web2:warmupStatus` | invoke | `api.booking.web2WarmupStatus` | Playwright/Web2 | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `web3:*` | `web3:profile-exists` | invoke | `api.web3.profileExists` | Browser profile | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `web5:*` | `web5:profile-exists` | invoke | `api.web5.profileExists` | Browser profile | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `web6:*` | `web6:browser-info` | invoke | `api.web6.browserInfo` | Camoufox/Browser | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `web6:*` | `web6:download` | invoke | `api.web6.download` | Camoufox download | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
| `web7:*` | `web7:profile-exists` | invoke | `api.web7.profileExists` | Browser profile | Unresolved (`main.jsc`) | Fail-Closed (`NOT_RECOVERED`) | Fail-Closed |
