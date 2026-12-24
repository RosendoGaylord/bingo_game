/**
 * OFFLINE MOCK IPC (`window.api`) for reconstructed Bingo Game v7.0.2 renderer UI.
 *
 * IMPORTANT:
 * - Strictly for offline UI development and inspection.
 * - Uses synthetic placeholder data ONLY — zero live network calls, zero real credentials.
 * - Clearly distinct from electron/preload.js + electron/main.jsc.
 */

const noopUnsub = () => () => {};

const SAMPLE_TICKETS = [
  {
    id: 1,
    name: 'Sample Rajdhani (MOCK)',
    from_code: 'NDLS',
    to_code: 'BCT',
    train_number: '12952',
    journey_date: '2026-12-30',
    quota: 'TQ',
    travel_class: '3A',
    passengers: [{ name: 'SAMPLE PAX', age: 30, gender: 'M' }],
  },
];

const SAMPLE_IRCTC = [
  { id: 1, username: 'mock_user_01', password: '', is_active: 1, verified_status: 'verified' },
];

const SAMPLE_BANKS = [
  { id: 1, kind: 'upi', gateway: 'PHONEPEQR', upi_id: 'sample@upi', label: 'PHONEPEQR · sample@upi', user_hidden: 0 },
];

const SAMPLE_PROXIES = [
  { id: 1, label: 'Mock-IN-1', host: '127.0.0.1', port: 8080, username: null, password: null },
];

const SAMPLE_HISTORY = [
  {
    id: 1,
    pnr_masked: '******1234',
    ticket_name: 'Sample Rajdhani (MOCK)',
    irctc_id: 1,
    irctc_username: 'mock_user_01',
    train_number: '12952',
    train_name: 'MUMBAI RAJDHANI',
    from_code: 'NDLS',
    to_code: 'BCT',
    travel_class: '3A',
    journey_date: '2026-12-30',
    gateway: 'PHONEPEQR',
    amount: 2150,
    booked_at: '2026-12-24 04:31:00Z',
  },
];

export function createMockApi() {
  return {
    __isMock: true,
    getAppInfo: async () => ({
      licensePlan: 'OFFLINE-MOCK',
      daysLeft: 99,
      appVersion: '7.0.2',
      isDemo: false,
    }),
    getNews: async () => ({
      success: true,
      news: 'MOCK MODE\nOffline renderer preview using synthetic IPC data.\nNo live services are contacted.',
    }),
    newsAcknowledged: async () => {},
    getRememberedLicense: async () => '',
    setRememberedLicense: async () => {},
    validateLicense: async () => ({ valid: false, error: 'Offline mock mode — real validation requires main.jsc.' }),
    licenseAccepted: async () => {},
    licenseResize: () => {},
    resetKey: async () => ({ success: false, message: 'Offline mock mode.' }),
    openExternal: (url) => console.info('[mockApi.openExternal]', url),
    showDialog: async () => 1,
    beep: () => {},
    copyImage: async () => ({ ok: false, error: 'Mock clipboard disabled' }),
    qrDataUrl: async () => '',
    quit: () => console.info('[mockApi.quit]'),
    toolbarAction: (action) => console.info('[mockApi.toolbarAction]', action),
    toolbarSetIgnoreMouse: () => {},
    cleanBrowserProfiles: async () => ({ ok: false, error: 'Offline mock mode.' }),
    clearCache: async () => ({ files: 0, bytes: 0 }),
    settings: {
      get: async () => ({
        methods: ['web', 'web2', 'web3', 'web5', 'web6', 'web7', 'app', 'direct_app', 'railone'],
        fast_mode: false,
        ai_enabled: true,
        is_demo: false,
      }),
      onChanged: noopUnsub,
      setFastMode: async (val) => ({ fastMode: Boolean(val) }),
    },
    dailyPass: {
      status: async () => ({ paid: false, data: { available: false } }),
      fullStatus: async () => ({ paid: false, data: { available: false, plans: [] } }),
      order: async () => ({ error: 'mock-offline' }),
      orderStatus: async () => ({ paid: false, data: { status: 'expired' } }),
      notifyChanged: () => {},
      onChanged: noopUnsub,
    },
    premiumPass: {
      open: () => console.info('[mockApi.premiumPass.open]'),
      close: () => console.info('[mockApi.premiumPass.close]'),
      resize: () => {},
    },
    tickets: {
      list: async () => SAMPLE_TICKETS,
      get: async (id) => SAMPLE_TICKETS.find((t) => t.id === id) || null,
      create: async () => ({ ok: true }),
      update: async () => ({ ok: true }),
      remove: async () => ({ ok: true }),
      removeAll: async () => ({ ok: true }),
      removeOutdated: async () => 0,
      duplicate: async (id) => ({ ...(SAMPLE_TICKETS.find((t) => t.id === id) || {}), name: 'Copy (MOCK)' }),
      open: (id) => console.info('[mockApi.tickets.open]', id),
      openAll: () => console.info('[mockApi.tickets.openAll]'),
      exportCode: async () => ({ ok: false, error: 'Offline mock mode.' }),
      importCode: async () => ({ ok: false, error: 'Offline mock mode.' }),
      methodsUsedToday: async () => [],
      onChanged: noopUnsub,
    },
    openTicket: {
      onTicketsChanged: noopUnsub,
      checkAvailability: async () => ({ label: 'AVAILABLE 0042 (MOCK)' }),
      edit: (id) => console.info('[mockApi.openTicket.edit]', id),
      openHistory: () => console.info('[mockApi.openTicket.openHistory]'),
      closeMe: () => console.info('[mockApi.openTicket.closeMe]'),
    },
    history: {
      list: async () => SAMPLE_HISTORY,
      countsByIrctcId: async () => ({ 1: SAMPLE_HISTORY.length }),
      getPendingFilter: async () => null,
      onApplyFilter: noopUnsub,
      open: (filter) => console.info('[mockApi.history.open]', filter),
      remove: async () => ({ ok: true }),
      removeAll: async () => ({ ok: true }),
      closeMe: () => console.info('[mockApi.history.closeMe]'),
    },
    irctc: {
      list: async () => SAMPLE_IRCTC,
      listActive: async () => SAMPLE_IRCTC.filter((a) => a.is_active),
      onChanged: noopUnsub,
      create: async () => ({ ok: true }),
      update: async () => ({ ok: true }),
      remove: async () => ({ ok: true }),
      removeMany: async (ids) => ids.length,
      removeInactive: async () => 0,
      verify: async () => ({ ok: false, error: 'Offline mock mode.' }),
      verifyAndAdd: async () => ({ ok: false, error: 'Offline mock mode.' }),
      bulkImport: async () => ({ added: 0, skipped: 0 }),
    },
    banks: {
      list: async () => SAMPLE_BANKS,
      listActive: async () => SAMPLE_BANKS.filter((b) => !b.user_hidden),
      onChanged: noopUnsub,
      create: async () => ({ ok: true }),
      update: async () => ({ ok: true }),
      remove: async () => ({ ok: true }),
    },
    freecharge: {
      list: async () => [],
      banks: async () => [],
      onChanged: noopUnsub,
      cancel: () => {},
      sendLoginOtp: async () => ({ ok: false, error: 'Offline mock mode.' }),
      verifyLoginOtp: async () => ({ ok: false, error: 'Offline mock mode.' }),
      verifyDeviceOtp: async () => ({ ok: false, error: 'Offline mock mode.' }),
      finishRegistration: async () => ({ ok: false, error: 'Offline mock mode.' }),
      linkBank: async () => ({ ok: false, error: 'Offline mock mode.' }),
      selectAccount: async () => ({ ok: false, error: 'Offline mock mode.' }),
      checkBalance: async () => ({ ok: false, error: 'Offline mock mode.' }),
      remove: async () => ({ ok: true }),
      savedBalance: async () => ({ ok: false, error: 'Offline mock mode.' }),
    },
    proxies: {
      list: async () => SAMPLE_PROXIES,
      active: async () => SAMPLE_PROXIES,
      onChanged: noopUnsub,
      test: async () => ({ ok: false, error: 'Offline mock mode.' }),
      create: async () => ({ ok: true }),
      update: async () => ({ ok: true }),
      remove: async () => ({ ok: true }),
    },
    data: {
      exportCounts: async () => ({
        ok: true,
        counts: {
          tickets: SAMPLE_TICKETS.length,
          irctc_ids: SAMPLE_IRCTC.length,
          banks: SAMPLE_BANKS.length,
          proxies: SAMPLE_PROXIES.length,
        },
      }),
      export: async () => ({ canceled: true }),
      pickImportFile: async () => ({ ok: false }),
      importPreview: async () => ({ ok: false, error: 'Offline mock mode.' }),
      import: async () => ({ ok: false, error: 'Offline mock mode.' }),
    },
    pnr: {
      getData: async () => ({
        ticket: SAMPLE_TICKETS[0],
        pnr: '0000001234',
        booking: { trainName: 'MUMBAI RAJDHANI (MOCK)' },
        amount: 2150,
        method: 'web',
        paymentMethod: 'PhonePe QR',
      }),
      close: () => console.info('[mockApi.pnr.close]'),
    },
    pnrAi: {
      open: () => console.info('[mockApi.pnrAi.open]'),
      close: () => console.info('[mockApi.pnrAi.close]'),
      credits: async () => ({ enabled: true, is_premium: false, remaining: 5 }),
      chat: async () => ({ ok: true, reply: 'Offline mock PNR AI — live AI requires main.jsc backend.', remaining: 5 }),
      parse: async () => ({ ok: false, error: 'Offline mock mode — parser requires main.jsc.' }),
      agent: async () => ({ ok: false, error: 'Offline mock mode.' }),
      interpret: async () => ({ ok: false, error: 'Offline mock mode.' }),
      openTicketPdf: async () => ({ ok: false, error: 'Offline mock mode.' }),
    },
    mini: {
      getTicket: async () => ({ ticket: SAMPLE_TICKETS[0], slot: 1 }),
      closeMe: () => console.info('[mockApi.mini.closeMe]'),
      setIrctc: async () => ({ ok: true }),
      pair: async () => ({ ok: false, error: 'Offline mock mode.' }),
      onAccountsInUse: noopUnsub,
      onPreviewBooked: noopUnsub,
      onPreviewGateway: noopUnsub,
      onSibling: noopUnsub,
    },
    tokens: {
      status: async () => ({ exists: false, tokenCount: 0, ageMs: 0 }),
      checkExtension: async () => ({ checked: true, present: false }),
      launchChrome: async () => ({ ok: false, error: 'Offline mock mode.' }),
      clear: async () => {},
      downloadExtension: async () => ({ canceled: true }),
      openWindow: (tab) => console.info('[mockApi.tokens.openWindow]', tab),
      closeMe: () => console.info('[mockApi.tokens.closeMe]'),
      onNotice: noopUnsub,
      onRefresh: noopUnsub,
      onSaved: noopUnsub,
      onSetTab: noopUnsub,
    },
    app: {
      start: async () => ({ ok: false, error: 'Offline mock mode.' }),
      pairStatus: async () => ({ ok: true, devices: [] }),
      pairInfo: async () => ({ ok: false }),
      onPairEvent: noopUnsub,
      unpair: async () => {},
      tokenStatus: async () => ({ cached: false, freshRemaining: 0, bySource: {} }),
      checkTokens: async () => ({ ok: false, error: 'Offline mock mode.' }),
      clearTokens: async () => {},
    },
    booking: {
      onEvent: noopUnsub,
      start: async () => ({ ok: false, error: 'Offline mock mode.' }),
      stop: async () => ({ ok: true }),
      cancelQr: () => {},
      chooseGateway: () => {},
      confirmDate: () => {},
      confirmFare: () => {},
      confirmPairQr: () => {},
      manualLoginDone: () => {},
      resendOtp: () => {},
      submitCaptcha: () => {},
      web2WarmupStatus: async () => ({ done: false }),
    },
    bridge: {
      state: async () => ({ connected: false }),
      onEvent: noopUnsub,
    },
    web3: { profileExists: async () => false },
    web5: { profileExists: async () => false },
    web6: { profileExists: async () => false, download: async () => ({ ok: false }) },
    web7: { profileExists: async () => false },
    newTicket: {
      getEditTarget: async () => null,
      saved: () => console.info('[mockApi.newTicket.saved]'),
      closeMe: () => console.info('[mockApi.newTicket.closeMe]'),
    },
    trains: {
      list: async () => [
        {
          number: '12952',
          name: 'MUMBAI RAJDHANI (MOCK)',
          fromCode: 'NDLS',
          toCode: 'MMCT',
          dep: '16:55',
          arr: '08:35',
          duration: '15:40',
          daysOfRun: '1111111',
          classes: ['1A', '2A', '3A'],
        },
      ],
      byNumber: async () => null,
      route: async () => [],
      runDays: async () => '1111111',
      catalogSearch: async (q) =>
        String(q || '').trim().length >= 2
          ? [{ number: '12952', name: 'MUMBAI RAJDHANI (MOCK)', label: 'MUMBAI RAJDHANI (MOCK) (12952)' }]
          : [],
      availability: async () => ({
        ok: true,
        byClass: { '3A': 'AVAILABLE 0042 (MOCK)' },
        fareByClass: { '3A': 2150 },
      }),
    },
    payment: { closeMe: () => {} },
    profile: { closeMe: () => {} },
    proxy: { closeMe: () => {} },
    transfer: { closeMe: () => {} },
  };
}

export function installMockApi() {
  if (typeof window !== 'undefined' && !window.api) {
    window.api = createMockApi();
  }
  return window?.api;
}
