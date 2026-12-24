const {
  contextBridge,
  ipcRenderer
} = require("electron");
let appScale = Number(process.argv.find(z => z.startsWith("--bingo-ui-scale="))?.split("=")[1] || 1);
const applyAppScale = () => document.documentElement?.style.setProperty("--ui-scale", String(Math.max(0.25, Math.min(1, appScale))));
if (document.documentElement) {
  applyAppScale();
} else {
  const observer = new MutationObserver(() => {
    if (document.documentElement) {
      applyAppScale();
      observer.disconnect();
    }
  });
  observer.observe(document, {
    childList: true,
    subtree: true
  });
}
ipcRenderer.on("ui:layout", (z, I) => {
  appScale = Number(I.scale) || 1;
  applyAppScale();
});
const miniScaleArgument = process.argv.find(z => z.startsWith("--bingo-mini-scale="));
if (miniScaleArgument) {
  let miniScale = Number(miniScaleArgument.split("=")[1]);
  const applyMiniScale = () => {
    if (document.documentElement && Number.isFinite(miniScale)) {
      document.documentElement.style.setProperty("--mini-ui-scale", String(Math.max(0.25, Math.min(1, miniScale))));
    }
  };
  if (document.documentElement) {
    applyMiniScale();
  } else {
    const observer = new MutationObserver(() => {
      if (document.documentElement) {
        applyMiniScale();
        observer.disconnect();
      }
    });
    observer.observe(document, {
      childList: true,
      subtree: true
    });
  }
  ipcRenderer.on("mini:layout", (z, I) => {
    miniScale = Number(I.scale);
    applyMiniScale();
  });
}
contextBridge.exposeInMainWorld("api", {
  quit: () => ipcRenderer.send("app:quit"),
  clearCache: () => ipcRenderer.invoke("app:clearCache"),
  openExternal: z => ipcRenderer.invoke("app:openExternal", z),
  beep: () => ipcRenderer.send("app:beep"),
  qrDataUrl: (z, I) => ipcRenderer.invoke("qr:data-url", {
    text: z,
    opts: I
  }),
  copyImage: z => ipcRenderer.invoke("clipboard:write-image", z),
  validateLicense: z => ipcRenderer.invoke("license:validate", z),
  resetKey: () => ipcRenderer.invoke("license:resetKey"),
  licenseAccepted: () => ipcRenderer.send("license:accepted"),
  getRememberedLicense: () => ipcRenderer.invoke("license:getRemembered"),
  setRememberedLicense: (z, I) => ipcRenderer.invoke("license:setRemembered", z, I),
  vaultStatus: () => ipcRenderer.invoke("vault:status"),
  vaultSet: z => ipcRenderer.invoke("vault:set", z),
  vaultUnlock: z => ipcRenderer.invoke("vault:unlock", z),
  vaultReset: () => ipcRenderer.invoke("vault:reset"),
  vaultProceed: () => ipcRenderer.send("vault:proceed"),
  vaultBack: () => ipcRenderer.send("vault:back"),
  vaultResize: z => ipcRenderer.send("vault:resize", z),
  licenseResize: z => ipcRenderer.send("license:resize", z),
  getNews: () => ipcRenderer.invoke("news:get"),
  newsAcknowledged: () => ipcRenderer.send("news:acknowledged"),
  dailyPass: {
    status: () => ipcRenderer.invoke("daily-pass:status"),
    fullStatus: () => ipcRenderer.invoke("daily-pass:full-status"),
    order: z => ipcRenderer.invoke("daily-pass:order", z),
    orderStatus: z => ipcRenderer.invoke("daily-pass:order-status", z),
    notifyChanged: () => ipcRenderer.send("daily-pass:changed"),
    onChanged: z => {
      const I = () => z();
      ipcRenderer.on("daily-pass:changed", I);
      return () => ipcRenderer.removeListener("daily-pass:changed", I);
    }
  },
  premiumPass: {
    open: () => ipcRenderer.send("premium-pass:open"),
    close: () => ipcRenderer.send("premium-pass:close"),
    resize: z => ipcRenderer.send("premium-pass:resize", z)
  },
  pnrAi: {
    open: () => ipcRenderer.send("pnr-ai:open"),
    close: () => ipcRenderer.send("pnr-ai:close"),
    credits: () => ipcRenderer.invoke("ai:credits"),
    chat: z => ipcRenderer.invoke("ai:chat", z),
    parse: z => ipcRenderer.invoke("ai:parse", z),
    agent: z => ipcRenderer.invoke("ai:agent", z),
    openTicketPdf: z => ipcRenderer.invoke("pnr-ai:open-ticket-pdf", z || {})
  },
  getAppInfo: () => ipcRenderer.invoke("app:info"),
  cleanBrowserProfiles: (z, I) => ipcRenderer.invoke("browser:cleanProfiles", z, I),
  showDialog: z => ipcRenderer.invoke("dialog:message", z),
  toolbarAction: z => ipcRenderer.send("toolbar:action", z),
  toolbarSetIgnoreMouse: z => ipcRenderer.send("toolbar:setIgnoreMouse", z),
  tickets: {
    list: () => ipcRenderer.invoke("tickets:list"),
    get: z => ipcRenderer.invoke("tickets:get", z),
    create: z => ipcRenderer.invoke("tickets:create", z),
    duplicate: z => ipcRenderer.invoke("tickets:duplicate", z),
    update: (z, I, b) => ipcRenderer.invoke("tickets:update", {
      id: z,
      data: I,
      notify: !!b
    }),
    remove: (z, I) => ipcRenderer.invoke("tickets:remove", z, !!I),
    removeAll: () => ipcRenderer.invoke("tickets:removeAll"),
    removeOutdated: () => ipcRenderer.invoke("tickets:removeOutdated"),
    exportCode: z => ipcRenderer.invoke("tickets:exportCode", {
      ids: z
    }),
    importCode: z => ipcRenderer.invoke("tickets:importCode", {
      code: z
    }),
    open: z => ipcRenderer.send("tickets:open", z),
    openAll: () => ipcRenderer.send("tickets:openAll"),
    methodsUsedToday: () => ipcRenderer.invoke("recommend:usage-today"),
    onChanged: z => {
      const I = () => z();
      ipcRenderer.on("tickets:changed", I);
      return () => ipcRenderer.removeListener("tickets:changed", I);
    }
  },
  irctc: {
    list: () => ipcRenderer.invoke("irctc:list"),
    listActive: () => ipcRenderer.invoke("irctc:listActive"),
    get: z => ipcRenderer.invoke("irctc:get", z),
    create: z => ipcRenderer.invoke("irctc:create", z),
    update: (z, I) => ipcRenderer.invoke("irctc:update", {
      id: z,
      data: I
    }),
    remove: z => ipcRenderer.invoke("irctc:remove", z),
    removeMany: z => ipcRenderer.invoke("irctc:removeMany", z),
    removeInactive: () => ipcRenderer.invoke("irctc:removeInactive"),
    verify: z => ipcRenderer.invoke("irctc:verify", z),
    verifyAndAdd: z => ipcRenderer.invoke("irctc:verifyAndAdd", z),
    bulkImport: z => ipcRenderer.invoke("irctc:bulkImport", z),
    onChanged: z => {
      const I = () => z();
      ipcRenderer.on("irctc:changed", I);
      return () => ipcRenderer.removeListener("irctc:changed", I);
    }
  },
  trains: {
    list: (z, I) => ipcRenderer.invoke("trains:list", {
      from: z,
      to: I
    }),
    route: z => ipcRenderer.invoke("trains:route", z),
    byNumber: z => ipcRenderer.invoke("trains:by-number", z),
    availability: z => ipcRenderer.invoke("trains:availability", z),
    runDays: z => ipcRenderer.invoke("trains:run-days", z),
    catalogSearch: z => ipcRenderer.invoke("trains:catalog-search", z)
  },
  transfer: {
    closeMe: () => ipcRenderer.send("transfer:close")
  },
  data: {
    exportCounts: () => ipcRenderer.invoke("data:exportCounts"),
    export: z => ipcRenderer.invoke("data:export", {
      password: z
    }),
    pickImportFile: () => ipcRenderer.invoke("data:pickImportFile"),
    importPreview: (z, I) => ipcRenderer.invoke("data:importPreview", {
      filePath: z,
      password: I
    }),
    import: (z, I, b) => ipcRenderer.invoke("data:import", {
      filePath: z,
      password: I,
      mode: b
    })
  },
  banks: {
    list: () => ipcRenderer.invoke("banks:list"),
    listActive: () => ipcRenderer.invoke("banks:listActive"),
    get: z => ipcRenderer.invoke("banks:get", z),
    create: z => ipcRenderer.invoke("banks:create", z),
    update: (z, I) => ipcRenderer.invoke("banks:update", {
      id: z,
      data: I
    }),
    remove: z => ipcRenderer.invoke("banks:remove", z),
    onChanged: z => {
      const I = () => z();
      ipcRenderer.on("banks:changed", I);
      return () => ipcRenderer.removeListener("banks:changed", I);
    }
  },
  freecharge: {
    banks: () => ipcRenderer.invoke("freecharge:banks"),
    list: () => ipcRenderer.invoke("freecharge:list"),
    remove: z => ipcRenderer.invoke("freecharge:remove", z),
    sendLoginOtp: z => ipcRenderer.invoke("freecharge:sendLoginOtp", {
      mobile: z
    }),
    verifyLoginOtp: (z, I) => ipcRenderer.invoke("freecharge:verifyLoginOtp", {
      sessionId: z,
      otp: I
    }),
    verifyDeviceOtp: (z, I) => ipcRenderer.invoke("freecharge:verifyDeviceOtp", {
      sessionId: z,
      otp: I
    }),
    finishRegistration: z => ipcRenderer.invoke("freecharge:finishRegistration", {
      sessionId: z
    }),
    linkBank: (z, I) => ipcRenderer.invoke("freecharge:linkBank", {
      sessionId: z,
      bankId: I
    }),
    selectAccount: (z, I) => ipcRenderer.invoke("freecharge:selectAccount", {
      sessionId: z,
      accRefNumber: I
    }),
    checkBalance: (z, I) => ipcRenderer.invoke("freecharge:checkBalance", {
      sessionId: z,
      pin: I
    }),
    savedBalance: (z, I) => ipcRenderer.invoke("freecharge:savedBalance", {
      mobile: z,
      pin: I
    }),
    cancel: z => ipcRenderer.invoke("freecharge:cancel", {
      sessionId: z
    }),
    onChanged: z => {
      const I = () => z();
      ipcRenderer.on("freecharge:changed", I);
      return () => ipcRenderer.removeListener("freecharge:changed", I);
    }
  },
  settings: {
    get: () => ipcRenderer.invoke("settings:get"),
    setFastMode: z => ipcRenderer.invoke("settings:setFastMode", z === true),
    onChanged: z => {
      const I = (b, d) => z(d);
      ipcRenderer.on("settings:changed", I);
      return () => ipcRenderer.removeListener("settings:changed", I);
    }
  },
  profile: {
    closeMe: () => ipcRenderer.send("profile:close")
  },
  sessionRecording: {
    upload: z => ipcRenderer.invoke("session:recording", z)
  },
  payment: {
    closeMe: () => ipcRenderer.send("payment:close")
  },
  proxies: {
    list: () => ipcRenderer.invoke("proxies:list"),
    active: () => ipcRenderer.invoke("proxies:active"),
    create: z => ipcRenderer.invoke("proxies:create", z),
    remove: z => ipcRenderer.invoke("proxies:remove", z),
    update: (z, I) => ipcRenderer.invoke("proxies:update", {
      id: z,
      ...I
    }),
    test: z => ipcRenderer.invoke("proxies:test", z),
    onChanged: z => {
      const I = () => z();
      ipcRenderer.on("proxies:changed", I);
      return () => ipcRenderer.removeListener("proxies:changed", I);
    }
  },
  proxy: {
    closeMe: () => ipcRenderer.send("proxy:close")
  },
  tokens: {
    status: () => ipcRenderer.invoke("tokens:status"),
    checkExtension: () => ipcRenderer.invoke("tokens:check-extension"),
    launchChrome: z => ipcRenderer.invoke("tokens:launch-chrome", z || {}),
    clear: () => ipcRenderer.invoke("tokens:clear"),
    downloadExtension: () => ipcRenderer.invoke("tokens:download-extension"),
    closeMe: () => ipcRenderer.send("tokens:close"),
    openWindow: z => ipcRenderer.send("tokens:open", z),
    onSaved: z => {
      const I = () => z();
      ipcRenderer.on("tokens:saved", I);
      return () => ipcRenderer.removeListener("tokens:saved", I);
    },
    onRefresh: z => {
      const I = () => z();
      ipcRenderer.on("tokens:refresh", I);
      return () => ipcRenderer.removeListener("tokens:refresh", I);
    },
    onSetTab: z => {
      const I = (b, d) => z(d);
      ipcRenderer.on("tokens:set-tab", I);
      return () => ipcRenderer.removeListener("tokens:set-tab", I);
    },
    onNotice: z => {
      const I = (b, d) => z(d);
      ipcRenderer.on("tokens:notice", I);
      return () => ipcRenderer.removeListener("tokens:notice", I);
    }
  },
  newTicket: {
    getEditTarget: () => ipcRenderer.invoke("newTicket:getEditTarget"),
    closeMe: () => ipcRenderer.send("newTicket:close"),
    saved: () => ipcRenderer.send("newTicket:saved")
  },
  openTicket: {
    closeMe: () => ipcRenderer.send("openTicket:close"),
    edit: z => ipcRenderer.send("openTicket:edit", z),
    openHistory: () => ipcRenderer.send("openTicket:openHistory"),
    checkAvailability: z => ipcRenderer.invoke("openTicket:checkAvailability", z || {}),
    onTicketsChanged: z => {
      const I = () => z();
      ipcRenderer.on("tickets:changed", I);
      return () => ipcRenderer.removeListener("tickets:changed", I);
    }
  },
  history: {
    list: z => ipcRenderer.invoke("history:list", z),
    get: z => ipcRenderer.invoke("history:get", z),
    remove: z => ipcRenderer.invoke("history:remove", z),
    removeAll: () => ipcRenderer.invoke("history:removeAll"),
    closeMe: () => ipcRenderer.send("history:close"),
    open: z => ipcRenderer.send("history:open", z || null),
    getPendingFilter: () => ipcRenderer.invoke("history:getPendingFilter"),
    countsByIrctcId: () => ipcRenderer.invoke("history:countsByIrctcId"),
    onApplyFilter: z => {
      const I = (b, d) => z(d);
      ipcRenderer.on("history:apply-filter", I);
      return () => ipcRenderer.removeListener("history:apply-filter", I);
    }
  },
  mini: {
    getTicket: () => ipcRenderer.invoke("mini:getTicket"),
    closeMe: () => ipcRenderer.send("mini:close"),
    pair: () => ipcRenderer.invoke("mini:pair"),
    setHeight: z => ipcRenderer.send("mini:setHeight", z),
    setIrctc: (z, I, b) => ipcRenderer.invoke("mini:set-irctc", {
      ticketId: z,
      slot: I,
      irctcId: b
    }),
    onSibling: z => {
      const I = (b, d) => z(d);
      ipcRenderer.on("mini:sibling", I);
      return () => ipcRenderer.removeListener("mini:sibling", I);
    },
    onAccountsInUse: z => {
      const I = (b, d) => z(d);
      ipcRenderer.on("mini:accounts-in-use", I);
      return () => ipcRenderer.removeListener("mini:accounts-in-use", I);
    },
    onPreviewBooked: z => {
      const I = () => z();
      ipcRenderer.on("mini:preview-booked", I);
      return () => ipcRenderer.removeListener("mini:preview-booked", I);
    },
    onPreviewGateway: z => {
      const I = (b, d) => z(d || {});
      ipcRenderer.on("mini:preview-gateway", I);
      return () => ipcRenderer.removeListener("mini:preview-gateway", I);
    }
  },
  pnr: {
    getData: () => ipcRenderer.invoke("pnr:get-data"),
    close: () => ipcRenderer.send("pnr:close"),
    preview: () => ipcRenderer.invoke("pnr:preview")
  },
  web3: {
    profileExists: z => ipcRenderer.invoke("web3:profile-exists", z || {})
  },
  web5: {
    profileExists: z => ipcRenderer.invoke("web5:profile-exists", z || {})
  },
  web7: {
    profileExists: z => ipcRenderer.invoke("web7:profile-exists", z || {})
  },
  web6: {
    browserInfo: () => ipcRenderer.invoke("web6:browser-info"),
    download: z => ipcRenderer.invoke("web6:download", z)
  },
  app: {
    tokenStatus: () => ipcRenderer.invoke("app:tokenStatus"),
    checkTokens: () => ipcRenderer.invoke("app:checkTokens"),
    clearTokens: z => ipcRenderer.invoke("app:clearTokens", z),
    start: z => ipcRenderer.invoke("app:start", z || {}),
    pairInfo: z => ipcRenderer.invoke("app:pairInfo", z || {}),
    pairStatus: () => ipcRenderer.invoke("app:pairStatus"),
    unpair: z => ipcRenderer.invoke("app:unpair", z),
    onPairEvent: z => {
      const I = (b, d) => z(d);
      ipcRenderer.on("app:pair-event", I);
      return () => ipcRenderer.removeListener("app:pair-event", I);
    }
  },
  booking: {
    start: z => ipcRenderer.invoke("booking:start", z),
    stop: z => ipcRenderer.invoke("booking:stop", z),
    status: z => ipcRenderer.invoke("booking:status", z),
    confirmFare: z => ipcRenderer.invoke("booking:confirm-fare", z),
    chooseGateway: z => ipcRenderer.invoke("booking:choose-gateway", z),
    confirmDate: z => ipcRenderer.invoke("booking:confirm-date", z),
    submitCaptcha: z => ipcRenderer.invoke("booking:submit-captcha", z),
    manualLoginDone: z => ipcRenderer.invoke("booking:manual-login-done", z),
    resendOtp: z => ipcRenderer.invoke("booking:resend-otp", z),
    cancelQr: z => ipcRenderer.invoke("booking:cancel-qr", z),
    confirmPairQr: z => ipcRenderer.invoke("booking:confirm-pair-qr", z),
    web2WarmupStatus: () => ipcRenderer.invoke("web2:warmupStatus"),
    onEvent: z => {
      const I = (b, d) => z(d);
      ipcRenderer.on("booking:event", I);
      return () => ipcRenderer.removeListener("booking:event", I);
    }
  },
  bridge: {
    state: () => ipcRenderer.invoke("bridge:state"),
    onEvent: z => {
      const I = (b, d) => z(d);
      ipcRenderer.on("bridge:event", I);
      return () => ipcRenderer.removeListener("bridge:event", I);
    }
  }
});