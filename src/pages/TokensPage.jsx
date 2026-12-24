/**
 * Reconstructed Tokens & Phone Pairing page for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/tokens-8kiGhzpe.js
 */

import React, { useEffect, useMemo, useState } from 'react';
import { formatIstTimestamp } from '../shared/utils.js';
import { useConfirmModal } from '../components/ConfirmModal.jsx';
import { useToast } from '../components/Toast.jsx';

const SUPPORT_WHATSAPP_URL = 'https://whatsapp.com/channel/0029Vb7prg9DDmFaZCMQUS0z';
const SUPPORT_TELEGRAM_URL = 'https://t.me/Bingo_Original_Official';
const SERVER_APK_URL = 'https://gofile.io/d/QNoMi5';
const LIVE_APK_URL = 'https://gofile.io/d/ylRJ4QQQ';

const ALL_TABS = [
  { key: 'live', label: 'Live Tokens', method: 'direct_app' },
  { key: 'server', label: 'Server Tokens', method: 'app' },
  { key: 'notoken', label: 'App Premium', method: 'app_premium' },
  { key: 'web', label: 'Web' },
  { key: 'web2', label: 'Web 2' },
].filter((t) => t.key === 'live' || t.key === 'server' || t.key === 'notoken');

const TAB_ALIASES = { app: 'live' };

const WARMUP_NOTICE = (
  <div style={{ textAlign: 'left', lineHeight: 1.5 }}>
    <div style={{ fontWeight: 800, fontSize: '1.2rem', marginBottom: '0.66666667rem' }}>
      Token banane se pehle dhyaan dein 🙏
    </div>
    <div>
      Jo route aap <b>Tatkal time</b> par book karna chahte hain, browser khulne par <b>wahi route</b> search karein:
    </div>
    <ul style={{ margin: '0.53333333rem 0 0', paddingLeft: '1.2rem' }}>
      <li>Same route (From → To)</li>
      <li>Same date &amp; same class</li>
      <li>Quota: <b>General</b></li>
      <li><b>Same passenger details</b> fill karein</li>
    </ul>
  </div>
);

export function formatRelativeAge(ms) {
  if (ms == null) return '';
  const mins = Math.floor(ms / 60000);
  if (mins < 1) return 'less than a min';
  if (mins < 60) return `${mins} min${mins === 1 ? '' : 's'}`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'}`;
  const days = Math.floor(hours / 24);
  return `${days} day${days === 1 ? '' : 's'}`;
}

export default function TokensPage() {
  const [selectedTab, setSelectedTab] = useState('live');
  const [methods, setMethods] = useState(null);
  const visibleTabs = useMemo(
    () => ALL_TABS.filter((t) => !Array.isArray(methods) || methods.includes(t.method)),
    [methods],
  );
  const activeTab = visibleTabs.some((t) => t.key === selectedTab)
    ? selectedTab
    : visibleTabs[0]?.key || '';

  useEffect(() => {
    if (selectedTab !== activeTab) setSelectedTab(activeTab);
  }, [selectedTab, activeTab]);

  const [premiumActive, setPremiumActive] = useState(false);
  const [premiumUntil, setPremiumUntil] = useState(0);
  const [serverApkQr, setServerApkQr] = useState(null);
  const [liveApkQr, setLiveApkQr] = useState(null);
  const [extState, setExtState] = useState({ checked: false, present: false });
  const [webStatus, setWebStatus] = useState(null);
  const [webBusy, setWebBusy] = useState(false);
  const [webStage, setWebStage] = useState('');
  const [proxies, setProxies] = useState([]);
  const [proxyId, setProxyId] = useState('');
  const [web2Status, setWeb2Status] = useState(null);
  const [web2Busy, setWeb2Busy] = useState(false);
  const [web2Stage, setWeb2Stage] = useState('');
  const [appTokenStatus, setAppTokenStatus] = useState(null);
  const [checkingServer, setCheckingServer] = useState(false);
  const [serverMsg, setServerMsg] = useState('');
  const [serverTone, setServerTone] = useState('info');
  const [pairStatus, setPairStatus] = useState(null);
  const [pairInfo, setPairInfo] = useState(null);
  const [pairQr, setPairQr] = useState(null);
  const [pairingNew, setPairingNew] = useState(false);
  const [tokenNews, setTokenNews] = useState('');
  const [notice, setNotice] = useState('');
  const toast = useToast();
  const confirmModal = useConfirmModal();

  useEffect(() => {
    let alive = true;
    const checkPass = async () => {
      let res = null;
      try {
        res = await window.api.dailyPass.status();
      } catch {}
      if (!alive) return;
      if (res?.paid) {
        setPremiumActive(true);
        setPremiumUntil(Number(res.data?.validUntilUnix) || 0);
      } else {
        setPremiumActive(false);
        setPremiumUntil(0);
      }
    };
    checkPass();
    const id = setInterval(checkPass, 60000);
    const unsub = window.api.dailyPass.onChanged ? window.api.dailyPass.onChanged(checkPass) : null;
    return () => {
      alive = false;
      clearInterval(id);
      unsub?.();
    };
  }, []);

  useEffect(() => {
    let alive = true;
    window.api.qrDataUrl(SERVER_APK_URL, { width: 256 }).then((url) => alive && url && setServerApkQr(url)).catch(() => {});
    window.api.qrDataUrl(LIVE_APK_URL, { width: 256 }).then((url) => alive && url && setLiveApkQr(url)).catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  useEffect(
    () =>
      window.api.tokens.onNotice?.((msg) => {
        setNotice(msg || '');
        if (msg) setSelectedTab('live');
      }),
    [],
  );

  useEffect(() => {
    const apply = (s) => {
      setTokenNews(s?.app_token_news || '');
      setMethods(Array.isArray(s?.methods) ? s.methods : null);
    };
    window.api.settings.get().then(apply).catch(() => {});
    return window.api.settings.onChanged(apply);
  }, []);

  const loadWebStatus = async () => setWebStatus(await window.api.tokens.status());
  const loadWeb2Status = async () => {
    try {
      setWeb2Status(await window.api.booking.web2WarmupStatus());
    } catch {
      setWeb2Status({ done: false });
    }
  };
  const loadAppTokenStatus = async () => {
    try {
      setAppTokenStatus(await window.api.app.tokenStatus());
    } catch {
      setAppTokenStatus({ cached: false });
    }
  };
  const loadPairStatus = async () => {
    try {
      const res = await window.api.app.pairStatus();
      setPairStatus(res?.ok ? res : null);
    } catch {
      setPairStatus(null);
    }
  };
  const loadPairInfo = async (force) => {
    try {
      const res = await window.api.app.pairInfo({ force: !!force });
      if (res?.ok) setPairInfo(res.payload);
    } catch {}
  };
  const checkExtension = async () => {
    const res = await window.api.tokens.checkExtension();
    setExtState({
      checked: true,
      present: !!res.present,
      error: res.error,
      scanned: res.scanned || [],
      diagnostics: res.diagnostics || [],
      browser: res.browser,
      profile: res.profile,
      name: res.name,
      source: res.source,
      extensionId: res.extensionId,
    });
  };
  const loadProxies = async () => {
    try {
      setProxies((await window.api.proxies.active()) || []);
    } catch {
      setProxies([]);
    }
  };

  useEffect(() => {
    checkExtension();
    loadWebStatus();
    loadWeb2Status();
    loadAppTokenStatus();
    loadPairStatus();
    loadProxies();
    const id = setInterval(() => {
      loadWebStatus();
      loadWeb2Status();
      loadAppTokenStatus();
      loadPairStatus();
    }, 30000);
    const onFocus = () => {
      checkExtension();
      loadWebStatus();
      loadWeb2Status();
      loadAppTokenStatus();
      loadPairStatus();
      loadProxies();
    };
    window.addEventListener('focus', onFocus);
    const unsubRefresh = window.api.tokens.onRefresh(() => {
      checkExtension();
      loadWebStatus();
      loadWeb2Status();
      loadAppTokenStatus();
      loadPairStatus();
    });
    const unsubTab = window.api.tokens.onSetTab((tab) => {
      const mapped = TAB_ALIASES[tab] || tab;
      if (mapped && ALL_TABS.some((t) => t.key === mapped)) setSelectedTab(mapped);
    });
    return () => {
      clearInterval(id);
      window.removeEventListener('focus', onFocus);
      unsubRefresh?.();
      unsubTab?.();
    };
  }, []);

  useEffect(() => {
    const unsub = window.api.booking.onEvent((evt) => {
      const e = evt || {};
      if (e.type === 'web2-warmup-saved') {
        setWeb2Stage('Tokens generated and saved.');
        setWeb2Busy(false);
        loadWeb2Status();
        toast.show('Web 2 tokens generated.', 'success');
      } else if (e.type === 'web2-warmup-invalidated') {
        setWeb2Stage('Tokens cleared (IP blocked). Generate again.');
        setWeb2Busy(false);
        loadWeb2Status();
      } else if (e.type === 'error' && web2Busy) {
        setWeb2Stage(e.msg || 'Token generation failed.');
        setWeb2Busy(false);
      } else if (e.type === 'aborted' && web2Busy) {
        setWeb2Stage(e.msg || 'Token generation stopped.');
        setWeb2Busy(false);
      } else if (web2Busy && e.msg) {
        setWeb2Stage(e.msg);
      }
    });
    return () => unsub?.();
  }, [web2Busy]);

  useEffect(() => {
    const unsub = window.api.bridge.onEvent((evt) => {
      if (evt.type === 'connected') setWebStage('Extension connected. Sign in & navigate to Payments...');
      if (evt.type === 'disconnected') setWebStage('Extension disconnected.');
    });
    return () => unsub?.();
  }, []);

  useEffect(() => {
    const unsub = window.api.tokens.onSaved(() => {
      setWebStage('Tokens captured');
      loadWebStatus();
      setWebBusy(false);
      toast.show('Tokens saved.', 'success');
    });
    return () => unsub?.();
  }, []);

  useEffect(() => {
    if (!pairInfo) {
      setPairQr(null);
      return;
    }
    let alive = true;
    window.api
      .qrDataUrl(JSON.stringify(pairInfo), { width: 256 })
      .then((url) => alive && url && setPairQr(url))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [pairInfo]);

  useEffect(() => {
    if (pairStatus && (pairingNew || (pairStatus.devices || []).length === 0) && !pairInfo) {
      loadPairInfo(false);
    }
  }, [pairStatus, pairingNew]);

  useEffect(() => {
    const unsub = window.api.app.onPairEvent?.((evt) => {
      if (!evt) return;
      if (evt.type === 'paired') {
        toast.show(`Phone paired: ${evt.label || 'device'}`, 'success');
        setPairInfo(null);
        setPairingNew(false);
      } else if (evt.type === 'connected') {
        toast.show(`${evt.label || 'Phone'} connected.`, 'success');
        setNotice('');
      } else if (evt.type === 'token') {
        loadAppTokenStatus();
      }
      loadPairStatus();
    });
    return () => unsub?.();
  }, []);

  async function copyQrImage(dataUrl, label) {
    if (!dataUrl) return;
    const onOk = () => toast.show(`${label} QR copied - paste it anywhere with Ctrl+V.`, 'success');
    let errMsg = '';
    try {
      if (typeof window.api.copyImage === 'function') {
        const res = await window.api.copyImage(dataUrl);
        if (res?.ok) return onOk();
        errMsg = res?.error || 'main clipboard failed';
      } else {
        errMsg = 'restart Bingo to enable copy';
      }
    } catch (err) {
      errMsg = err?.message || String(err);
    }
    try {
      window.focus();
      const blob = await (await fetch(dataUrl)).blob();
      await navigator.clipboard.write([new ClipboardItem({ [blob.type || 'image/png']: blob })]);
      return onOk();
    } catch (err) {
      errMsg = errMsg || err?.message || String(err);
    }
    toast.show(`Could not copy the QR image (${errMsg}).`, 'error');
  }

  async function handleUnpair(deviceId, label) {
    if (await confirmModal.ask(`Unpair ${label || 'this phone'}? It will need to scan a new QR to reconnect.`, 'Unpair')) {
      try {
        await window.api.app.unpair(deviceId);
      } catch {}
      await loadPairStatus();
      toast.show('Device unpaired.', 'info');
    }
  }

  async function handleLaunchChrome() {
    try {
      window.api.beep?.();
    } catch {}
    if (!(await confirmModal.ask(WARMUP_NOTICE, 'OK'))) return;
    setWebBusy(true);
    setWebStage('Checking Chrome extension...');
    const ext = await window.api.tokens.checkExtension();
    setExtState({ checked: true, present: !!ext.present, error: ext.error });
    if (!ext.present) {
      setWebBusy(false);
      setWebStage('Bingoo IP Block Fixer not found in Chrome. Install it and click again.');
      return;
    }
    setWebStage(proxyId ? 'Setting up proxy tunnel...' : 'Opening Chrome at IRCTC...');
    const res = await window.api.tokens.launchChrome({ proxyId: proxyId ? Number(proxyId) : null });
    if (!res.ok) {
      setWebBusy(false);
      setWebStage(`Failed to launch Chrome: ${res.error || 'unknown'}`);
      return;
    }
    setWebStage(
      proxyId
        ? 'Chrome opened via proxy · sign in and navigate to Payments page to capture tokens'
        : 'Chrome opened · sign in and navigate to Payments page to capture tokens',
    );
  }

  async function handleClearWeb() {
    await window.api.tokens.clear();
    await loadWebStatus();
    setWebStage('Tokens cleared.');
    toast.show('Tokens cleared.', 'info');
  }

  async function handleLaunchWeb2() {
    try {
      window.api.beep?.();
    } catch {}
    if (!(await confirmModal.ask(WARMUP_NOTICE, 'OK'))) return;
    setWeb2Busy(true);
    setWeb2Stage(proxyId ? 'Opening Edge via proxy...' : 'Opening Edge at IRCTC...');
    const res = await window.api.booking.start({
      method: 'web2',
      warmup: true,
      proxyId: proxyId ? Number(proxyId) : null,
    });
    if (res?.ok === false) {
      setWeb2Busy(false);
      setWeb2Stage(`Failed to launch Edge: ${res.error || 'unknown'}`);
      return;
    }
    setWeb2Stage('Edge opened · sign in and walk to the Payments page to generate the tokens.');
  }

  async function handleDownloadExt() {
    const res = await window.api.tokens.downloadExtension();
    if (res?.ok) {
      setWebStage('Extension ZIP saved. Unzip it, then in Chrome go to Manage Extensions → Developer mode → Load unpacked → pick the folder.');
      toast.show(`Saved to ${res.savedTo}`, 'success');
    } else if (!res?.canceled) {
      toast.show(`Download failed: ${res?.error || 'unknown'}`, 'error');
    }
  }

  async function handleCheckServerTokens() {
    setCheckingServer(true);
    setServerMsg('Checking tokens on the server...');
    try {
      const res = await window.api.app.checkTokens();
      await loadAppTokenStatus();
      if (res?.ok) {
        if ((res.count || 0) === 0) {
          setServerMsg(res.note || 'No tokens found. Generate them on the phone app, then Check again.');
          setServerTone('err');
        } else {
          setServerMsg(
            res.added > 0
              ? `Added ${res.added} — ${res.count} token${res.count === 1 ? '' : 's'} ready.`
              : `${res.count} token${res.count === 1 ? '' : 's'} ready (no new ones on the server).`,
          );
          setServerTone('ok');
          toast.show(`${res.count} App token${res.count === 1 ? '' : 's'} cached.`, 'success');
        }
      } else {
        setServerMsg(res?.error || 'Could not fetch tokens.');
        setServerTone('err');
      }
    } catch (err) {
      setServerMsg(err?.message || 'Check failed.');
      setServerTone('err');
    } finally {
      setCheckingServer(false);
    }
  }

  async function handleClearServerTokens(source) {
    try {
      await window.api.app.clearTokens({ source });
    } catch {}
    await loadAppTokenStatus();
    setServerMsg('Server tokens cleared.');
    setServerTone('info');
    toast.show('Server tokens cleared.', 'info');
  }

  const webPill = webStatus?.exists ? { text: 'Saved', kind: 'ok' } : { text: 'Not generated', kind: 'idle' };
  const webAge = webStatus?.exists ? formatRelativeAge(webStatus.ageMs) : '';

  return (
    <div className="tk-shell">
      <header className="tk-header drag-region">
        <div className="tk-title"><span className="material-icons">vpn_key</span>Tokens</div>
        <button className="tk-close no-drag" title="Close" onClick={() => window.api.tokens.closeMe()}>
          <span className="material-icons">close</span>
        </button>
      </header>
      <div className="tk-tabs">
        {visibleTabs.map((t) => (
          <button
            key={t.key}
            className={`tk-tab${activeTab === t.key ? ' is-active' : ''}`}
            onClick={() => setSelectedTab(t.key)}
          >
            {t.label}
            {(t.key === 'live' || t.key === 'server') && (
              <span className={`tk-tab-count${(appTokenStatus?.bySource?.[t.key]?.remaining || 0) > 0 ? ' is-on' : ''}`}>
                {appTokenStatus?.bySource?.[t.key]?.remaining ?? 0}
              </span>
            )}
          </button>
        ))}
      </div>
      {!visibleTabs.length && <div className="tk-body">No token methods are enabled.</div>}

      {activeTab === 'notoken' && (
        <>
          <div className="tk-body tk-nt-body">
            {premiumActive ? (
              <div className="tk-nt-card tk-nt-active">
                <div className="tk-nt-badge"><span className="material-icons">rocket_launch</span></div>
                <div className="tk-nt-title">You're on App Premium Mode</div>
                <div className="tk-nt-sub">
                  Nothing to generate. No phone pairing, no token generation, no daily grind — just open Bingo and book straight through our fastest engine.
                </div>
                {formatIstTimestamp(premiumUntil) && (
                  <div className="tk-nt-expiry">
                    <span className="material-icons">event_available</span>
                    Premium active until <b>{formatIstTimestamp(premiumUntil)}</b>
                  </div>
                )}
                <ul className="tk-nt-perks">
                  <li><span className="material-icons">bolt</span>Zero token setup</li>
                  <li><span className="material-icons">speed</span>Straight to the gate</li>
                  <li><span className="material-icons">verified</span>Most powerful path</li>
                </ul>
              </div>
            ) : (
              <div className="tk-nt-card tk-nt-locked">
                <div className="tk-nt-badge tk-nt-badge-lock"><span className="material-icons">lock</span></div>
                <div className="tk-nt-title">Unlock App Premium Mode</div>
                <div className="tk-nt-sub">
                  Stop juggling tokens. No phone pairing, no token generation, no daily grind — book straight through Bingo's most powerful engine, hassle-free.
                </div>
                <ul className="tk-nt-perks">
                  <li><span className="material-icons">block</span>No token generation</li>
                  <li><span className="material-icons">speed</span>Fastest to the gate</li>
                  <li><span className="material-icons">workspace_premium</span>Premium-only feature</li>
                </ul>
                <div className="tk-nt-cta-note">
                  Contact support to activate. Once your Premium Pass is on, it unlocks here automatically.
                </div>
              </div>
            )}
          </div>
          <div className="tk-actions">
            {premiumActive ? (
              <button className="btn btn-primary" onClick={() => window.api.tokens.closeMe()}>
                <span className="material-icons">check_circle</span>You're all set
              </button>
            ) : (
              <>
                <button className="btn btn-primary" onClick={() => window.api.openExternal(SUPPORT_WHATSAPP_URL)}>
                  <span className="material-icons">support_agent</span>Contact Support
                </button>
                <button className="btn tk-nt-telegram" onClick={() => window.api.openExternal(SUPPORT_TELEGRAM_URL)}>
                  <span className="material-icons">send</span>Telegram
                </button>
              </>
            )}
          </div>
        </>
      )}

      {activeTab === 'web' && (
        <>
          <div className="tk-body">
            <div className="tk-card">
              <div className="tk-card-head">
                <span className="material-icons">extension</span>
                <div className="tk-card-titles">
                  <div className="tk-card-title">Bingoo IP Block Fixer</div>
                  <div className="tk-card-sub">
                    {extState.present
                      ? `Found in ${extState.browser || 'chrome'} (${extState.profile || 'Default'})${extState.source ? ` · via ${extState.source}` : ''}${extState.extensionId ? ` · ${extState.extensionId.slice(0, 8)}` : ''}`
                      : 'Chrome extension required to capture tokens'}
                  </div>
                </div>
                <span className={`tk-pill ${extState.present ? 'is-ok' : extState.checked ? 'is-err' : 'is-idle'}`}>
                  {extState.checked ? (extState.present ? 'Installed' : 'Not found') : 'Checking...'}
                </span>
              </div>
            </div>
            <div className="tk-card">
              <div className="tk-card-head">
                <span className="material-icons">verified_user</span>
                <div className="tk-card-titles">
                  <div className="tk-card-title">Current tokens</div>
                  <div className="tk-card-sub">
                    {webStatus?.exists
                      ? `${webStatus.tokenCount || 1} set${(webStatus.tokenCount || 1) === 1 ? '' : 's'} saved (max 5) · newest ${webAge} ago`
                      : 'No tokens generated yet'}
                  </div>
                </div>
                <span className={`tk-pill is-${webPill.kind}`}>{webPill.text}</span>
              </div>
            </div>
            <div className="tk-proxy-row">
              <label className="tk-proxy-label" htmlFor="tk-proxy-select">
                <span className="material-icons">lan</span>Capture through proxy
              </label>
              <select
                id="tk-proxy-select"
                className="bingo-input tk-proxy-select"
                value={proxyId}
                onChange={(e) => setProxyId(e.target.value)}
                disabled={webBusy}
              >
                <option value="">No proxy (direct connection)</option>
                {proxies.map((p) => (
                  <option value={p.id} key={p.id}>
                    {p.host}:{p.port}
                    {p.protocol ? ` (${String(p.protocol).toUpperCase()})` : ''}
                    {p.label ? ` — ${p.label}` : ''}
                  </option>
                ))}
              </select>
            </div>
            {webStage && <div className="tk-stage"><span className="material-icons">info</span>{webStage}</div>}
          </div>
          <div className="tk-actions">
            <button className="btn btn-primary" disabled={webBusy} onClick={handleLaunchChrome}>
              <span className="material-icons">sync</span>{webBusy ? 'Working...' : 'Generate Tokens'}
            </button>
            <button className="btn" disabled={webBusy || !webStatus?.exists} onClick={handleClearWeb}>
              <span className="material-icons">delete</span>Clear
            </button>
            <button className="btn btn-secondary tk-actions-right" onClick={handleDownloadExt}>
              <span className="material-icons">download</span>Download extension
            </button>
          </div>
        </>
      )}

      {activeTab === 'web2' && (() => {
        const done = !!web2Status?.done;
        const age = done && web2Status?.warmedAt ? formatRelativeAge(Math.max(0, Date.now() - web2Status.warmedAt)) : '';
        return (
          <>
            <div className="tk-body">
              <div className="tk-card">
                <div className="tk-card-head">
                  <span className="material-icons">verified_user</span>
                  <div className="tk-card-titles">
                    <div className="tk-card-title">Current tokens</div>
                    <div className="tk-card-sub">
                      {done
                        ? `Saved${age ? ` · generated ${age} ago` : ''}`
                        : 'No tokens generated yet — Web 2 booking needs them during tatkal'}
                    </div>
                  </div>
                  <span className={`tk-pill is-${done ? 'ok' : 'idle'}`}>{done ? 'Saved' : 'Not generated'}</span>
                </div>
              </div>
              {web2Stage && <div className="tk-stage"><span className="material-icons">info</span>{web2Stage}</div>}
            </div>
            <div className="tk-actions">
              <button className="btn btn-primary" disabled={web2Busy} onClick={handleLaunchWeb2}>
                <span className="material-icons">sync</span>
                {web2Busy ? 'Working...' : done ? 'Re-generate Tokens' : 'Generate Tokens'}
              </button>
            </div>
          </>
        );
      })()}

      {(activeTab === 'live' || activeTab === 'server') && (() => {
        const ttlHours = appTokenStatus?.ttlMs ? Math.round(appTokenStatus.ttlMs / 3600000) : 6;
        const src = appTokenStatus?.bySource?.[activeTab] || { remaining: 0 };
        const hasFresh = (src.remaining || 0) > 0;
        const hasExpired = !hasFresh && (src.expired || 0) > 0;
        const anyConnected = !!pairStatus?.devices?.some((d) => d.connected);
        const apkUrl = activeTab === 'live' ? LIVE_APK_URL : SERVER_APK_URL;
        const apkQr = activeTab === 'live' ? liveApkQr : serverApkQr;

        if (activeTab === 'live') {
          return (
            <>
              <div className="tk-body">
                {notice && !anyConnected && (
                  <div className="tk-notice" role="alert">
                    <span className="material-icons">phonelink_off</span>
                    <span className="tk-notice-text">{notice}</span>
                    <button className="tk-notice-x no-drag" title="Dismiss" onClick={() => setNotice('')}>
                      <span className="material-icons">close</span>
                    </button>
                  </div>
                )}
                {tokenNews && (
                  <div className="tk-news" role="status">
                    <span className="material-icons tk-news-icon">campaign</span>
                    <span className="tk-news-text">{tokenNews}</span>
                  </div>
                )}
                <div className="tk-steps">
                  <div className="tk-step tk-step-download">
                    <div className="tk-step-head">
                      <span className="tk-step-num">1</span>
                      <div><div className="tk-step-title">Download the app</div><div className="tk-step-sub">Install the Live Token app</div></div>
                    </div>
                    <div className="tk-step-qr">
                      {apkQr ? <img src={apkQr} alt="Live Token APK QR" /> : <div className="tk-pair-qr-empty">Generating QR…</div>}
                    </div>
                    <button className="tk-step-copy no-drag" disabled={!apkQr} onClick={() => copyQrImage(apkQr, 'Download')}>
                      <span className="material-icons">content_copy</span>Copy QR
                    </button>
                  </div>
                  <div className="tk-step-arrow" aria-hidden="true"><span className="material-icons">arrow_forward</span></div>
                  <div className={`tk-step tk-step-connect${anyConnected ? ' is-live' : ''}`}>
                    <div className="tk-step-head">
                      <span className="tk-step-num">2</span>
                      <div>
                        <div className="tk-step-title">Connect to Bingo</div>
                        <div className="tk-step-sub">
                          {anyConnected ? 'Phone connected' : pairStatus?.devices?.length > 0 ? 'Phone offline - open the Live Token app' : 'Not connected yet - pair your phone (once)'}
                        </div>
                      </div>
                    </div>
                    {pairStatus?.devices?.length > 0 && !pairingNew ? (
                      <>
                        <div className="tk-connected-box">
                          {pairStatus.devices.map((d) => (
                            <div className="tk-connected-device" key={d.deviceId}>
                              <span className={`tk-connected-dot${d.connected ? ' is-on' : ''}`} />
                              <span className="tk-connected-name">{d.label || 'Phone'}</span>
                              <span className="tk-connected-state">
                                {d.connected ? 'connected' : d.lastSeenAt ? `seen ${formatRelativeAge(Date.now() - d.lastSeenAt)} ago` : 'never connected'}
                              </span>
                              <button className="tk-connected-unpair no-drag" onClick={() => handleUnpair(d.deviceId, d.label)}>
                                Unpair
                              </button>
                            </div>
                          ))}
                        </div>
                        <button className="tk-step-copy no-drag" onClick={() => { setPairingNew(true); loadPairInfo(false); }}>
                          <span className="material-icons">qr_code_2</span>Pair another phone
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="tk-step-qr">
                          {pairQr ? <img src={pairQr} alt="Connect QR" /> : <div className="tk-pair-qr-empty">Generating QR…</div>}
                        </div>
                        <button className="tk-step-copy no-drag" disabled={!pairQr} onClick={() => copyQrImage(pairQr, 'Connect')}>
                          <span className="material-icons">content_copy</span>Copy QR
                        </button>
                        <div className="tk-step-foot">
                          <button className="tk-pair-refresh no-drag" onClick={() => loadPairInfo(true)}>
                            <span className="material-icons">refresh</span>New QR
                          </button>
                          {pairStatus?.devices?.length > 0 && (
                            <button className="tk-pair-cancel no-drag" onClick={() => setPairingNew(false)}>Cancel</button>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <div className="tk-instructions">
                  <ol>
                    <li>Keep the app <b>open and connected</b> before the gate — the Connect box turns green when it is.</li>
                    <li>No manual step needed — tokens arrive from your phone automatically during booking.</li>
                    <li>Live tokens stay valid for about <b>{ttlHours} hours</b>.</li>
                  </ol>
                </div>
              </div>
              <div className="tk-actions">
                <button className="btn tk-apk-btn tk-actions-right" onClick={() => window.api.openExternal(apkUrl)}>
                  <span className="material-icons tk-apk-btn-icon">download</span>Download APK
                </button>
              </div>
            </>
          );
        }

        const ageText = src.ageMins == null ? '' : formatRelativeAge(src.ageMins * 60000);
        const pill = hasFresh ? { text: 'Ready', kind: 'ok' } : hasExpired ? { text: 'Expired', kind: 'err' } : { text: 'Not fetched', kind: 'idle' };

        return (
          <>
            <div className="tk-body">
              {tokenNews && (
                <div className="tk-news" role="status">
                  <span className="material-icons tk-news-icon">campaign</span>
                  <span className="tk-news-text">{tokenNews}</span>
                </div>
              )}
              <div className="tk-card">
                <div className="tk-card-head">
                  <span className={`tk-token-count${hasFresh ? ' is-on' : ' is-off'}`}>{src.remaining ?? 0}</span>
                  <div className="tk-card-titles">
                    <div className="tk-card-title">Server tokens available</div>
                    <div className="tk-card-sub">
                      {hasFresh ? `oldest fetched ${ageText} ago · valid ${ttlHours}h` : hasExpired ? 'Expired — fetch again' : 'None yet — generate in the app, then click Check Tokens'}
                    </div>
                  </div>
                  <span className={`tk-pill is-${pill.kind}`}>{pill.text}</span>
                </div>
              </div>
              <div className="tk-send-box">
                <div className="tk-send-label">Your licence key</div>
                <div className="tk-send-key">{String(appTokenStatus?.license || '').toUpperCase() || '—'}</div>
              </div>
            </div>
            {(checkingServer || serverMsg) && (
              <div className={`tk-app-status ${checkingServer ? 'is-busy' : `is-${serverTone}`}`}>
                <span className="material-icons">
                  {checkingServer ? 'sync' : serverTone === 'ok' ? 'check_circle' : serverTone === 'err' ? 'error' : 'info'}
                </span>
                <span className="tk-app-status-text">{serverMsg || 'Checking tokens…'}</span>
              </div>
            )}
            <div className="tk-actions">
              <button className="btn btn-primary" disabled={checkingServer} onClick={handleCheckServerTokens}>
                <span className="material-icons">sync</span>{checkingServer ? 'Checking...' : 'Check Tokens'}
              </button>
              <button className="btn" disabled={checkingServer || (!hasFresh && !hasExpired)} onClick={() => handleClearServerTokens('server')}>
                <span className="material-icons">delete</span>Clear
              </button>
              <button className="btn tk-apk-btn tk-actions-right" onClick={() => window.api.openExternal(apkUrl)}>
                <span className="material-icons tk-apk-btn-icon">download</span>Download APK
              </button>
            </div>
          </>
        );
      })()}
      {toast.element}
      {confirmModal.element}
    </div>
  );
}
