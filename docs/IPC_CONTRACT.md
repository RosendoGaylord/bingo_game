# IPC Contract — Bingo Game v7.0.2 (`window.api`)

Extracted directly from deobfuscated `recovery/deobfuscated/electron/preload.js` (`182` total IPC channels exposed via `contextBridge.exposeInMainWorld('api', ...)`).

> **Note**: The main-process handlers live inside compiled Bytenode V8 bytecode (`electron/main.jsc`, `12.97 MB`), so channel **names** are confirmed exactly, while server/native implementations for security-sensitive domains remain unrecovered.

## `ai:*` (4 channels)
- `ai:agent`
- `ai:chat`
- `ai:credits`
- `ai:parse`

## `app:*` (13 channels)
- `app:beep`
- `app:checkTokens`
- `app:clearCache`
- `app:clearTokens`
- `app:info`
- `app:openExternal`
- `app:pair-event`
- `app:pairInfo`
- `app:pairStatus`
- `app:quit`
- `app:start`
- `app:tokenStatus`
- `app:unpair`

## `banks:*` (7 channels)
- `banks:changed`
- `banks:create`
- `banks:get`
- `banks:list`
- `banks:listActive`
- `banks:remove`
- `banks:update`

## `booking:*` (12 channels)
- `booking:cancel-qr`
- `booking:choose-gateway`
- `booking:confirm-date`
- `booking:confirm-fare`
- `booking:confirm-pair-qr`
- `booking:event`
- `booking:manual-login-done`
- `booking:resend-otp`
- `booking:start`
- `booking:status`
- `booking:stop`
- `booking:submit-captcha`

## `bridge:*` (2 channels)
- `bridge:event`
- `bridge:state`

## `browser:*` (1 channels)
- `browser:cleanProfiles`

## `clipboard:*` (1 channels)
- `clipboard:write-image`

## `daily-pass:*` (5 channels)
- `daily-pass:changed`
- `daily-pass:full-status`
- `daily-pass:order`
- `daily-pass:order-status`
- `daily-pass:status`

## `data:*` (5 channels)
- `data:export`
- `data:exportCounts`
- `data:import`
- `data:importPreview`
- `data:pickImportFile`

## `dialog:*` (1 channels)
- `dialog:message`

## `freecharge:*` (13 channels) *(security/auth/external-integration domain — handler in `main.jsc`)*
- `freecharge:banks`
- `freecharge:cancel`
- `freecharge:changed`
- `freecharge:checkBalance`
- `freecharge:finishRegistration`
- `freecharge:linkBank`
- `freecharge:list`
- `freecharge:remove`
- `freecharge:savedBalance`
- `freecharge:selectAccount`
- `freecharge:sendLoginOtp`
- `freecharge:verifyDeviceOtp`
- `freecharge:verifyLoginOtp`

## `history:*` (9 channels)
- `history:apply-filter`
- `history:close`
- `history:countsByIrctcId`
- `history:get`
- `history:getPendingFilter`
- `history:list`
- `history:open`
- `history:remove`
- `history:removeAll`

## `irctc:*` (12 channels)
- `irctc:bulkImport`
- `irctc:changed`
- `irctc:create`
- `irctc:get`
- `irctc:list`
- `irctc:listActive`
- `irctc:remove`
- `irctc:removeInactive`
- `irctc:removeMany`
- `irctc:update`
- `irctc:verify`
- `irctc:verifyAndAdd`

## `license:*` (6 channels) *(security/auth/external-integration domain — handler in `main.jsc`)*
- `license:accepted`
- `license:getRemembered`
- `license:resetKey`
- `license:resize`
- `license:setRemembered`
- `license:validate`

## `mini:*` (10 channels)
- `mini:accounts-in-use`
- `mini:close`
- `mini:getTicket`
- `mini:layout`
- `mini:pair`
- `mini:preview-booked`
- `mini:preview-gateway`
- `mini:set-irctc`
- `mini:setHeight`
- `mini:sibling`

## `newTicket:*` (3 channels)
- `newTicket:close`
- `newTicket:getEditTarget`
- `newTicket:saved`

## `news:*` (2 channels)
- `news:acknowledged`
- `news:get`

## `openTicket:*` (4 channels)
- `openTicket:checkAvailability`
- `openTicket:close`
- `openTicket:edit`
- `openTicket:openHistory`

## `payment:*` (1 channels)
- `payment:close`

## `pnr:*` (3 channels)
- `pnr:close`
- `pnr:get-data`
- `pnr:preview`

## `pnr-ai:*` (3 channels)
- `pnr-ai:close`
- `pnr-ai:open`
- `pnr-ai:open-ticket-pdf`

## `premium-pass:*` (3 channels)
- `premium-pass:close`
- `premium-pass:open`
- `premium-pass:resize`

## `profile:*` (1 channels)
- `profile:close`

## `proxies:*` (7 channels) *(security/auth/external-integration domain — handler in `main.jsc`)*
- `proxies:active`
- `proxies:changed`
- `proxies:create`
- `proxies:list`
- `proxies:remove`
- `proxies:test`
- `proxies:update`

## `proxy:*` (1 channels)
- `proxy:close`

## `qr:*` (1 channels)
- `qr:data-url`

## `recommend:*` (1 channels)
- `recommend:usage-today`

## `session:*` (1 channels) *(security/auth/external-integration domain — handler in `main.jsc`)*
- `session:recording`

## `settings:*` (3 channels)
- `settings:changed`
- `settings:get`
- `settings:setFastMode`

## `tickets:*` (13 channels)
- `tickets:changed`
- `tickets:create`
- `tickets:duplicate`
- `tickets:exportCode`
- `tickets:get`
- `tickets:importCode`
- `tickets:list`
- `tickets:open`
- `tickets:openAll`
- `tickets:remove`
- `tickets:removeAll`
- `tickets:removeOutdated`
- `tickets:update`

## `tokens:*` (11 channels) *(security/auth/external-integration domain — handler in `main.jsc`)*
- `tokens:check-extension`
- `tokens:clear`
- `tokens:close`
- `tokens:download-extension`
- `tokens:launch-chrome`
- `tokens:notice`
- `tokens:open`
- `tokens:refresh`
- `tokens:saved`
- `tokens:set-tab`
- `tokens:status`

## `toolbar:*` (2 channels)
- `toolbar:action`
- `toolbar:setIgnoreMouse`

## `trains:*` (6 channels)
- `trains:availability`
- `trains:by-number`
- `trains:catalog-search`
- `trains:list`
- `trains:route`
- `trains:run-days`

## `transfer:*` (1 channels)
- `transfer:close`

## `ui:*` (1 channels)
- `ui:layout`

## `vault:*` (7 channels) *(security/auth/external-integration domain — handler in `main.jsc`)*
- `vault:back`
- `vault:proceed`
- `vault:reset`
- `vault:resize`
- `vault:set`
- `vault:status`
- `vault:unlock`

## `web2:*` (1 channels) *(security/auth/external-integration domain — handler in `main.jsc`)*
- `web2:warmupStatus`

## `web3:*` (1 channels) *(security/auth/external-integration domain — handler in `main.jsc`)*
- `web3:profile-exists`

## `web5:*` (1 channels) *(security/auth/external-integration domain — handler in `main.jsc`)*
- `web5:profile-exists`

## `web6:*` (2 channels) *(security/auth/external-integration domain — handler in `main.jsc`)*
- `web6:browser-info`
- `web6:download`

## `web7:*` (1 channels) *(security/auth/external-integration domain — handler in `main.jsc`)*
- `web7:profile-exists`
