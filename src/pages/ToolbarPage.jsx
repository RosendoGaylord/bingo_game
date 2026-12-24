/**
 * Reconstructed floating Toolbar page for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/toolbar-BGge-vUs.js
 */

import React, { useEffect, useRef, useState } from 'react';
import { ChromeOutlineIcon, EdgeOutlineIcon, IrctcAppIcon } from '../components/BrowserIcons.jsx';
import { formatIstTimestamp } from '../shared/utils.js';

const CLEANUP_BROWSERS = [
  { clean: 'edge', method: 'web2', name: 'Edge' },
  { clean: 'brave', method: 'web3', name: 'Brave' },
  { clean: 'opera', method: 'web5', name: 'Opera' },
  { clean: 'comet', method: 'web6', name: 'Comet' },
  { clean: 'operagx', method: 'web7', name: 'Opera GX' },
  { clean: 'chrome', method: 'web', name: 'Chrome' },
];

const TOOLBAR_BUTTONS = [
  { key: 'new-ticket', label: 'Book', icon: 'add', tone: 'primary' },
  { key: 'open-ticket', label: 'Tickets', icon: 'confirmation_number', tone: 'cyan' },
  { key: 'tokens', label: 'Tokens', icon: 'vpn_key', tone: 'cyan', menu: 'tokens' },
  { key: 'options', label: 'Settings', icon: 'tune', tone: 'slate', menu: 'settings' },
  { key: 'browser-profile', label: 'Profile', icon: 'badge', tone: 'magenta' },
  { key: 'payment', label: 'Payment', icon: 'credit_card', tone: 'cyan' },
];

const RELEASE_HIDE_APP_TOKENS = false;
const TOKEN_MENU_ITEMS = [
  { key: 'tokens-web', label: 'Web', brand: 'chrome', method: 'web' },
  { key: 'tokens-app', label: 'App', brand: 'app', method: 'app', releaseHide: true },
];

function buildSettingsMenu(methods) {
  const allowed = (m) => !Array.isArray(methods) || methods.includes(m);
  return [
    { key: 'fast-mode', label: 'Fast Mode', icon: 'bolt', toggle: true },
    { key: 'proxy', label: 'Proxy', icon: 'lan' },
    { key: 'transfer', label: 'Export / Import Data', icon: 'swap_vert' },
    {
      key: 'cleanup',
      label: 'Cleanup',
      icon: 'cleaning_services',
      submenu: [
        ...CLEANUP_BROWSERS.filter((b) => allowed(b.method)).flatMap((b) => [
          { key: `clean-${b.clean}-cache`, label: `Clean ${b.name} Cache`, clean: b.clean, mode: 'cache' },
          { key: `clean-${b.clean}-profile`, label: `Clean ${b.name} Profile`, clean: b.clean, mode: 'profile' },
        ]),
        { key: 'clear-cache', label: 'Clear Cache', clearCache: true },
      ],
    },
  ];
}

function buildTokenMenu(methods) {
  const allowed = (m) => !Array.isArray(methods) || methods.includes(m);
  return TOKEN_MENU_ITEMS.filter((item) => allowed(item.method) && (!item.releaseHide || !RELEASE_HIDE_APP_TOKENS));
}

function formatClockNow() {
  const d = new Date();
  return [d.getHours(), d.getMinutes(), d.getSeconds()].map((n) => String(n).padStart(2, '0')).join(':');
}

function useClock() {
  const [time, setTime] = useState(formatClockNow);
  useEffect(() => {
    const id = setInterval(() => setTime(formatClockNow()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function PopoverRow({ icon, label, value }) {
  return (
    <div className="tb-popover-row">
      <span className="tb-popover-label">
        <span className="material-icons">{icon}</span>
        {label}
      </span>
      <span className="tb-popover-value">{value}</span>
    </div>
  );
}

export default function ToolbarPage() {
  const clock = useClock();
  const [appInfo, setAppInfo] = useState({ licensePlan: '-', daysLeft: null, appVersion: '-' });
  const [openMenu, setOpenMenu] = useState(null);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [methods, setMethods] = useState(null);
  const [fastMode, setFastMode] = useState(false);
  const [aiEnabled, setAiEnabled] = useState(false);
  const [premiumActive, setPremiumActive] = useState(false);
  const [premiumUntil, setPremiumUntil] = useState(0);
  const [resetting, setResetting] = useState(false);
  const brandBtnRef = useRef(null);
  const optionsBtnRef = useRef(null);

  useEffect(() => {
    const loadInfo = () => window.api.getAppInfo().then(setAppInfo).catch(() => {});
    loadInfo();
    const id = setInterval(loadInfo, 60000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const apply = (settings) => {
      setMethods(Array.isArray(settings?.methods) ? settings.methods : null);
      setFastMode(Boolean(settings?.fast_mode));
      setAiEnabled(Boolean(settings?.ai_enabled));
    };
    window.api.settings.get().then(apply).catch(() => {});
    return window.api.settings.onChanged(apply);
  }, []);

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

  const settingsMenu = buildSettingsMenu(methods);
  const tokenMenu = buildTokenMenu(methods);
  const hasMultipleTokens = tokenMenu.length > 1;

  useEffect(() => {
    if (openMenu !== 'settings') setOpenSubmenu(null);
  }, [openMenu]);

  useEffect(() => {
    let lastIgnore = null;
    const setIgnore = (flag) => {
      if (flag !== lastIgnore) {
        lastIgnore = flag;
        window.api.toolbarSetIgnoreMouse(flag);
      }
    };
    if (openMenu) {
      setIgnore(false);
      return;
    }
    setIgnore(true);
    const onMove = (e) => {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      setIgnore(!el || !el.closest || !el.closest('.toolbar, .tb-menu, .tb-popover'));
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [openMenu]);

  useEffect(() => {
    if (!openMenu) return;
    const onClick = (e) => {
      if (!e.target.closest('.tb-menu') && !e.target.closest('.tb-popover') && !e.target.closest('[data-menu-anchor]')) {
        setOpenMenu(null);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [openMenu]);

  const toggleFastMode = async () => {
    const next = !fastMode;
    setFastMode(next);
    try {
      const res = await window.api.settings.setFastMode(next);
      if (res && typeof res.fastMode === 'boolean') setFastMode(res.fastMode);
    } catch {
      setFastMode(!next);
    }
  };

  const handlePremiumClick = async () => {
    if (!premiumActive) {
      try {
        window.api.premiumPass.open();
      } catch {}
      return;
    }
    const until = formatIstTimestamp(premiumUntil);
    await window.api.showDialog({
      type: 'info',
      message: 'Premium active',
      detail: `Your Premium pass is active${until ? ` until ${until}` : ''}.\n\nApp Premium and Ghost are unlocked.`,
      buttons: ['OK'],
    });
  };

  const handleQuit = async () => {
    const res = await window.api.showDialog({
      type: 'question',
      message: 'Quit Bingo?',
      buttons: ['Quit', 'Cancel'],
      defaultId: 1,
      cancelId: 1,
    });
    if (res === 0) window.api.quit();
  };

  const handleResetKey = async () => {
    if (resetting) return;
    setOpenMenu(null);
    const confirm = await window.api.showDialog({
      type: 'warning',
      message: 'Reset license key?',
      detail:
        'This unlinks your license from THIS device so you can activate it on another VPS/PC.\n\n' +
        '• Limited to 1 reset per day.\n' +
        '• Bingo will CLOSE after a successful reset — reopen it on the new device and enter your key.\n\nContinue?',
      buttons: ['Reset & Close', 'Cancel'],
      defaultId: 1,
      cancelId: 1,
    });
    if (confirm !== 0) return;
    setResetting(true);
    let res;
    try {
      res = await window.api.resetKey();
    } catch (err) {
      res = { success: false, message: err?.message || 'Reset failed.' };
    }
    setResetting(false);
    if (res?.success) {
      await window.api.showDialog({
        type: 'info',
        message: 'Key reset successfully',
        detail: `${res.message || 'MAC address reset.'}\n\nBingo will now close. Reopen it on the new device and enter your key.`,
        buttons: ['OK'],
      });
      window.api.quit();
    } else {
      const retry = res?.blocked_until ? `\n\nTry again after ${res.blocked_until}.` : '';
      await window.api.showDialog({
        type: 'error',
        message: 'Could not reset key',
        detail: `${res?.message || 'Reset failed.'}${retry}`,
        buttons: ['OK'],
      });
    }
  };

  const handleToolbarClick = (btn) => {
    if (btn.menu === 'tokens' && !hasMultipleTokens) {
      setOpenMenu(null);
      window.api.toolbarAction(tokenMenu[0]?.key || 'tokens');
      return;
    }
    if (btn.menu) {
      setOpenMenu((prev) => (prev === btn.menu ? null : btn.menu));
    } else {
      setOpenMenu(null);
      window.api.toolbarAction(btn.key);
    }
  };

  const handleMenuAction = async (item) => {
    setOpenMenu(null);
    if (item.clean) {
      const label =
        item.clean === 'chrome' ? 'Chrome (Web)'
        : item.clean === 'edge' ? 'Edge (Web 2)'
        : item.clean === 'opera' ? 'Opera (Web 5)'
        : item.clean === 'comet' ? 'Comet (Web 6)'
        : 'Brave (Web 3)';
      const extra =
        item.clean === 'brave' ? ' Any open Brave booking windows will close (Web 3 restarts automatically).'
        : item.clean === 'opera' ? ' Any open Opera booking windows will close (Web 5 restarts automatically).'
        : item.clean === 'comet' ? ' Any open Comet booking windows will close (Web 6 re-launches on the next booking). Google Chrome is NOT affected.'
        : item.clean === 'edge' ? ' This CLOSES all open Edge windows.'
        : '';
      const isProfile = item.mode === 'profile';
      const isEdge = item.clean === 'edge';
      const detail = isProfile
        ? `This deletes the whole ${label} ${isEdge ? 'User Data (ALL Edge profiles — bookmarks, passwords, logins)' : 'booking profile — your saved login is removed'}, so the next booking starts cold (fresh login + warmup). Only do this if clearing the cache didn't help.${extra}`
        : isEdge
          ? `This clears ALL Edge browsing data — cache, history AND cookies/site storage. Use this to fix the "client IP / 510" block (it wipes the poisoned Akamai _abck). You'll be logged out of sites in Edge.${extra}`
          : `This clears cached data and history to fix stale pages and free space. Your saved login is kept — safe to use if a page looks stale.${extra}`;
      const confirm = await window.api.showDialog({
        type: isProfile ? 'warning' : 'question',
        message: isProfile ? `Clean ${label} profile?` : `Clean ${label} cache?`,
        detail,
        buttons: [isProfile ? 'Delete profile' : 'Clear cache', 'Cancel'],
        defaultId: 1,
        cancelId: 1,
      });
      if (confirm !== 0) return;
      let type = 'info';
      let msg;
      try {
        const res = await window.api.cleanBrowserProfiles(item.clean, item.mode);
        if (res?.ok) {
          msg = isProfile
            ? `${label} profile reset${typeof res.removed === 'number' ? ` (${res.removed} removed)` : ''}. The next booking logs in fresh.`
            : `${label} cache cleared${typeof res.removed === 'number' ? ` (${res.removed} items)` : ''}. ${isEdge ? 'Cookies/site data wiped — the client-IP block should be gone.' : 'Your login is intact.'}`;
        } else {
          type = 'error';
          msg = `Could not finish: ${res?.error || 'unknown error'}`;
        }
      } catch (err) {
        type = 'error';
        msg = `Clean failed: ${err?.message || err}`;
      }
      await window.api.showDialog({ type, message: type === 'info' ? 'Done' : 'Problem', detail: msg, buttons: ['OK'] });
      return;
    }

    if (item.clearCache) {
      const confirm = await window.api.showDialog({
        type: 'question',
        message: 'Clear cache?',
        detail: 'Clears temporary data to free up space.',
        buttons: ['Clear cache', 'Cancel'],
        defaultId: 1,
        cancelId: 1,
      });
      if (confirm !== 0) return;
      let type = 'info';
      let msg;
      try {
        const res = await window.api.clearCache();
        const mb = res?.bytes ? (res.bytes / 1048576).toFixed(1) : '0.0';
        msg = `Cleared ${res?.files || 0} file${res?.files === 1 ? '' : 's'} — ${mb} MB freed.`;
      } catch (err) {
        type = 'error';
        msg = `Clear failed: ${err?.message || err}`;
      }
      await window.api.showDialog({ type, message: type === 'info' ? 'Done' : 'Problem', detail: msg, buttons: ['OK'] });
      return;
    }

    window.api.toolbarAction(item.key);
  };

  return (
    <>
      <div className="toolbar drag-region">
        <button
          ref={brandBtnRef}
          className="tb-brand no-drag"
          data-menu-anchor="brand"
          aria-haspopup="true"
          aria-expanded={openMenu === 'brand' ? 'true' : 'false'}
          onClick={() => setOpenMenu((m) => (m === 'brand' ? null : 'brand'))}
        >
          <img src="./assets/img/logo.png" alt="Bingo" />
          <span className="tb-brand-name">BINGO</span>
          {appInfo.isDemo === true && <span className="tb-tier tb-tier-demo">DEMO</span>}
          <span className="material-icons tb-brand-caret">expand_more</span>
        </button>
        <button
          className={`tb-premium no-drag ${premiumActive ? 'is-active' : 'is-locked'}`}
          onClick={handlePremiumClick}
          title={
            premiumActive
              ? `Premium active${premiumUntil ? ` · until ${formatIstTimestamp(premiumUntil)}` : ''}`
              : 'Premium locked - tap to buy (or activate via your admin)'
          }
        >
          <span className="material-icons">{premiumActive ? 'workspace_premium' : 'lock'}</span>
          <span>Premium</span>
        </button>
        {aiEnabled && (
          <button
            className="tb-ai no-drag"
            title="PNR AI"
            aria-label="Open PNR AI"
            onClick={() => window.api.pnrAi.open()}
          >
            <span className="material-icons">smart_toy</span>
          </button>
        )}
        <div className="tb-actions no-drag">
          {TOOLBAR_BUTTONS.map((btn) => {
            const hasMenu = Boolean(btn.menu) && (btn.menu !== 'tokens' || hasMultipleTokens);
            const isOpen = hasMenu && openMenu === btn.menu;
            return (
              <div className="tb-btn-wrap" key={btn.key}>
                <button
                  ref={btn.key === 'options' ? optionsBtnRef : null}
                  className="tb-btn"
                  data-tone={btn.tone}
                  data-menu-anchor={hasMenu ? btn.menu : ''}
                  aria-haspopup={hasMenu ? 'true' : undefined}
                  aria-expanded={hasMenu ? (isOpen ? 'true' : 'false') : undefined}
                  onClick={() => handleToolbarClick(btn)}
                >
                  <span className="material-icons">{btn.icon}</span>
                  <span>{btn.label}</span>
                  {hasMenu && <span className="material-icons tb-btn-caret">expand_less</span>}
                </button>
                {btn.menu === 'settings' && isOpen && (
                  <div className="tb-menu tb-menu-up" role="menu">
                    {settingsMenu.map((item) =>
                      item.submenu ? (
                        <div
                          className="tb-submenu-group"
                          key={item.key}
                          onMouseEnter={() => setOpenSubmenu(item.key)}
                          onMouseLeave={() => setOpenSubmenu(null)}
                        >
                          <button className="tb-menu-item" role="menuitem" aria-expanded={openSubmenu === item.key}>
                            <span className="material-icons">{item.icon}</span>
                            {item.label}
                            <span className="material-icons tb-submenu-caret">chevron_right</span>
                          </button>
                          {openSubmenu === item.key && (
                            <div className="tb-menu tb-submenu-flyout" role="menu">
                              {item.submenu.map((sub) => (
                                <button
                                  className="tb-menu-item"
                                  role="menuitem"
                                  key={sub.key}
                                  onClick={() => handleMenuAction(sub)}
                                >
                                  {sub.icon && <span className="material-icons">{sub.icon}</span>}
                                  {sub.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : item.toggle ? (
                        <button
                          key={item.key}
                          className={`tb-menu-item tb-menu-toggle${fastMode ? ' is-on' : ''}`}
                          role="menuitemcheckbox"
                          aria-checked={fastMode ? 'true' : 'false'}
                          title={fastMode ? 'Fast Mode is ON - shown in every Mini' : 'Show Fast Mode in the Mini windows'}
                          onClick={toggleFastMode}
                        >
                          <span className="material-icons">{item.icon}</span>
                          {item.label}
                          <span className="tb-switch" aria-hidden="true">
                            <span className="tb-switch-knob" />
                          </span>
                        </button>
                      ) : (
                        <button
                          className="tb-menu-item"
                          role="menuitem"
                          key={item.key}
                          onClick={() => handleMenuAction(item)}
                        >
                          <span className="material-icons">{item.icon}</span>
                          {item.label}
                        </button>
                      ),
                    )}
                  </div>
                )}
                {btn.menu === 'tokens' && isOpen && (
                  <div className="tb-menu tb-menu-up" role="menu">
                    {tokenMenu.map((item) => (
                      <button
                        className="tb-menu-item"
                        role="menuitem"
                        key={item.key}
                        onClick={() => handleMenuAction(item)}
                      >
                        <span className="tb-menu-brand">
                          {item.brand === 'edge' ? <EdgeOutlineIcon size={16} /> : item.brand === 'app' ? <IrctcAppIcon size={16} /> : <ChromeOutlineIcon size={16} />}
                        </span>
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="tb-right no-drag">
          <span className="tb-clock">{clock}</span>
          <button className="tb-close" title="Quit Bingo" onClick={handleQuit}>
            <span className="material-icons">close</span>
          </button>
        </div>
      </div>
      {openMenu === 'brand' && (
        <div className="tb-popover" role="dialog" aria-label="About Bingo">
          <div className="tb-popover-head">
            <img src="./assets/img/logo.png" alt="Bingo" className="tb-popover-logo" />
            <div>
              <div className="tb-popover-brand">BINGO</div>
              <div className="tb-popover-tagline">Smart booking, premium speed</div>
            </div>
          </div>
          <div className="tb-popover-body">
            <PopoverRow icon="vpn_key" label="License" value={appInfo.licensePlan || 'Unlicensed'} />
            <PopoverRow
              icon="hourglass_bottom"
              label="Days remaining"
              value={appInfo.daysLeft == null ? '-' : `${appInfo.daysLeft} days`}
            />
            {appInfo.isDemo == null ? (
              <PopoverRow icon="tag" label="Version" value={appInfo.appVersion || '-'} />
            ) : (
              <div className={`tb-popover-row tb-version-row ${appInfo.isDemo ? 'is-demo' : 'is-pro'}`}>
                <span className="tb-popover-label">
                  {appInfo.isDemo ? (
                    <span className="material-icons">science</span>
                  ) : (
                    <svg className="tb-crown" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3 7.5l4.6 3.7L12 4l4.4 7.2L21 7.5l-1.9 10.3H4.9L3 7.5z" />
                      <rect x="4.9" y="19" width="14.2" height="2.2" rx="0.6" />
                    </svg>
                  )}
                  <span className="tb-version-label">
                    {appInfo.isDemo ? 'Demo Version' : 'Premium Version'}
                  </span>
                </span>
                <span className="tb-popover-value">{appInfo.appVersion || '-'}</span>
              </div>
            )}
            <button
              type="button"
              className="tb-training no-drag"
              onClick={() => window.api.openExternal('https://t.me/Bingotatkal')}
              title="BINGO TRAINING CENTER - learn how to use Bingo (Telegram)"
            >
              <span className="material-icons tb-training-icon">school</span>
              <span className="tb-training-text">
                <span className="tb-training-title">BINGO TRAINING CENTER</span>
                <span className="tb-training-sub">Learn how to use Bingo</span>
              </span>
              <span className="tb-training-join" aria-hidden="true">
                <span className="material-icons">arrow_forward</span>
              </span>
            </button>
            <button
              type="button"
              className="tb-popover-reset no-drag"
              onClick={handleResetKey}
              disabled={resetting}
              title="Unlink this device to use your key on another VPS (1/day)"
            >
              <span className="material-icons">lock_reset</span>
              {resetting ? 'Resetting…' : 'Reset key'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
