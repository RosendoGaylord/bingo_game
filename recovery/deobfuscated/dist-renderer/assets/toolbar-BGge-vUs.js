import { n as I, r as b, t as U } from "./jsx-runtime-Dt23C2TC.js";
import { c as Y, n as M, o as P } from "./BrowserIcons-BYfdJ6b1.js";
import { a as H } from "./utils-BuJuS_Iz.js";
var s = b();
var c = I();
var l = U();
var u = [{
  clean: "edge",
  method: "web2",
  name: "Edge"
}, {
  clean: "brave",
  method: "web3",
  name: "Brave"
}, {
  clean: "opera",
  method: "web5",
  name: "Opera"
}, {
  clean: "comet",
  method: "web6",
  name: "Comet"
}, {
  clean: "operagx",
  method: "web7",
  name: "Opera GX"
}, {
  clean: "chrome",
  method: "web",
  name: "Chrome"
}];
function d(L) {
  let B = E => !Array.isArray(L) || L.includes(E);
  return [{
    key: "fast-mode",
    label: "Fast Mode",
    icon: "bolt",
    toggle: !0
  }, {
    key: "proxy",
    label: "Proxy",
    icon: "lan"
  }, {
    key: "transfer",
    label: "Export / Import Data",
    icon: "swap_vert"
  }, {
    key: "cleanup",
    label: "Cleanup",
    icon: "cleaning_services",
    submenu: [...u.filter(E => B(E.method)).flatMap(E => [{
      key: "clean-" + E.clean + "-cache",
      label: "Clean " + E.name + " Cache",
      clean: E.clean,
      mode: "cache"
    }, {
      key: "clean-" + E.clean + "-profile",
      label: "Clean " + E.name + " Profile",
      clean: E.clean,
      mode: "profile"
    }]), {
      key: "clear-cache",
      label: "Clear Cache",
      clearCache: !0
    }]
  }];
}
var f = [{
  key: "new-ticket",
  label: "Book",
  icon: "add",
  tone: "primary"
}, {
  key: "open-ticket",
  label: "Tickets",
  icon: "confirmation_number",
  tone: "cyan"
}, {
  key: "tokens",
  label: "Tokens",
  icon: "vpn_key",
  tone: "cyan",
  menu: "tokens"
}, {
  key: "options",
  label: "Settings",
  icon: "tune",
  tone: "slate",
  menu: "settings"
}, {
  key: "browser-profile",
  label: "Profile",
  icon: "badge",
  tone: "magenta"
}, {
  key: "payment",
  label: "Payment",
  icon: "credit_card",
  tone: "cyan"
}];
var p = !1;
var m = [{
  key: "tokens-web",
  label: "Web",
  brand: "chrome",
  method: "web"
}, {
  key: "tokens-app",
  label: "App",
  brand: "app",
  method: "app",
  releaseHide: !0
}];
function h(L) {
  let B = E => !Array.isArray(L) || L.includes(E);
  return m.filter(E => B(E.method) && (!E.releaseHide || !p));
}
function g() {
  let [L, B] = (0, s.useState)(() => _());
  (0, s.useEffect)(() => {
    let E = setInterval(() => B(_()), 1000);
    return () => clearInterval(E);
  }, []);
  return L;
}
function _() {
  let L = new Date();
  return [L.getHours(), L.getMinutes(), L.getSeconds()].map(B => String(B).padStart(2, "0")).join(":");
}
function _Component2() {
  let Q = g();
  let [G, X] = (0, s.useState)({
    licensePlan: "-",
    daysLeft: null,
    appVersion: "-"
  });
  let [q, J] = (0, s.useState)(null);
  let [K, Z] = (0, s.useState)(null);
  let W = (0, s.useRef)(null);
  let i0 = (0, s.useRef)(null);
  let [i1, i2] = (0, s.useState)(null);
  let [i3, i4] = (0, s.useState)(!1);
  let [i5, i6] = (0, s.useState)(!1);
  let [i7, i8] = (0, s.useState)(!1);
  let [i9, ii] = (0, s.useState)(0);
  (0, s.useEffect)(() => {
    let iB = () => window.api.getAppInfo().then(X).catch(() => {});
    iB();
    let iE = setInterval(iB, 60000);
    return () => clearInterval(iE);
  }, []);
  (0, s.useEffect)(() => {
    let iB = iE => {
      i2(Array.isArray(iE && iE.methods) ? iE.methods : null);
      i4(!!iE && !!iE.fast_mode);
      i6(!!iE && !!iE.ai_enabled);
    };
    window.api.settings.get().then(iB).catch(() => {});
    return window.api.settings.onChanged(iB);
  }, []);
  let ij = async () => {
    let iB = !i3;
    i4(iB);
    try {
      let iE = await window.api.settings.setFastMode(iB);
      if (iE && typeof iE.fastMode == "boolean") {
        i4(iE.fastMode);
      }
    } catch {
      i4(!iB);
    }
  };
  (0, s.useEffect)(() => {
    let iB = !0;
    let iE = async () => {
      let iQ;
      try {
        iQ = await window.api.dailyPass.status();
      } catch {
        iQ = null;
      }
      if (iB) {
        if (iQ && iQ.paid) {
          i8(true);
          ii(Number(iQ.data && iQ.data.validUntilUnix) || 0);
        } else {
          i8(false);
          ii(0);
        }
      }
    };
    iE();
    let io = setInterval(iE, 60000);
    let ic = window.api.dailyPass.onChanged ? window.api.dailyPass.onChanged(iE) : null;
    return () => {
      iB = !1;
      clearInterval(io);
      if (ic) {
        ic();
      }
    };
  }, []);
  (0, s.useRef)(0);
  let iz = (0, s.useRef)(null);
  let [iI, ib] = (0, s.useState)(0);
  (0, s.useEffect)(() => () => {
    if (iz.current) {
      clearInterval(iz.current);
    }
  }, []);
  let id = async () => {
    if (!i7) {
      try {
        window.api.premiumPass.open();
      } catch {}
      return;
    }
    let iB = H(i9);
    await window.api.showDialog({
      type: "info",
      message: "Premium active",
      detail: "Your Premium pass is active" + (iB ? " until " + iB : "") + ".\n\nApp Premium and Ghost are unlocked.",
      buttons: ["OK"]
    });
  };
  let iU = d(i1);
  let iY = h(i1);
  (0, s.useEffect)(() => {
    if (q !== "settings") {
      Z(null);
    }
  }, [q]);
  let iM = iY.length > 1;
  (0, s.useEffect)(() => {
    let iB = null;
    let iE = ic => {
      if (ic !== iB) {
        iB = ic;
        window.api.toolbarSetIgnoreMouse(ic);
      }
    };
    if (q) {
      iE(!1);
      return;
    }
    iE(!0);
    let io = ic => {
      let iQ = document.elementFromPoint(ic.clientX, ic.clientY);
      iE(!iQ || !iQ.closest || !iQ.closest(".toolbar, .tb-menu, .tb-popover"));
    };
    window.addEventListener("mousemove", io);
    return () => window.removeEventListener("mousemove", io);
  }, [q]);
  (0, s.useEffect)(() => {
    if (!q) {
      return;
    }
    let iB = io => {
      if (!io.target.closest(".tb-menu") && !io.target.closest(".tb-popover") && !io.target.closest("[data-menu-anchor]")) {
        J(null);
      }
    };
    let iE = io => {
      if (io.key === "Escape") {
        J(null);
      }
    };
    document.addEventListener("click", iB);
    document.addEventListener("keydown", iE);
    return () => {
      document.removeEventListener("click", iB);
      document.removeEventListener("keydown", iE);
    };
  }, [q]);
  let iP = async () => {
    if ((await window.api.showDialog({
      type: "question",
      message: "Quit Bingo?",
      buttons: ["Quit", "Cancel"],
      defaultId: 1,
      cancelId: 1
    })) === 0) {
      window.api.quit();
    }
  };
  let [ih, iH] = (0, s.useState)(!1);
  let is = async () => {
    if (ih || (J(null), (await window.api.showDialog({
      type: "warning",
      message: "Reset license key?",
      detail: "This unlinks your license from THIS device so you can activate it on another VPS/PC.\n\n• Limited to 1 reset per day.\n• Bingo will CLOSE after a successful reset — reopen it on the new device and enter your key.\n\nContinue?",
      buttons: ["Reset & Close", "Cancel"],
      defaultId: 1,
      cancelId: 1
    })) !== 0)) {
      return;
    }
    iH(!0);
    let iB;
    try {
      iB = await window.api.resetKey();
    } catch (iE) {
      iB = {
        success: !1,
        message: iE?.message || "Reset failed."
      };
    }
    iH(!1);
    if (iB?.success) {
      await window.api.showDialog({
        type: "info",
        message: "Key reset successfully",
        detail: (iB.message || "MAC address reset.") + "\n\nBingo will now close. Reopen it on the new device and enter your key.",
        buttons: ["OK"]
      });
      window.api.quit();
    } else {
      let io = iB?.blocked_until ? "\n\nTry again after " + iB.blocked_until + "." : "";
      await window.api.showDialog({
        type: "error",
        message: "Could not reset key",
        detail: (iB?.message || "Reset failed.") + io,
        buttons: ["OK"]
      });
    }
  };
  let iL = iB => {
    if (iB.menu === "tokens" && !iM) {
      J(null);
      window.api.toolbarAction(iY[0] && iY[0].key || "tokens");
      return;
    }
    if (iB.menu) {
      J(iE => iE === iB.menu ? null : iB.menu);
    } else {
      J(null);
      window.api.toolbarAction(iB.key);
    }
  };
  let il = async iB => {
    J(null);
    if (iB.clean) {
      let iE = iB.clean === "chrome" ? "Chrome (Web)" : iB.clean === "edge" ? "Edge (Web 2)" : iB.clean === "opera" ? "Opera (Web 5)" : iB.clean === "comet" ? "Comet (Web 6)" : "Brave (Web 3)";
      let io = iB.clean === "brave" ? " Any open Brave booking windows will close (Web 3 restarts automatically)." : iB.clean === "opera" ? " Any open Opera booking windows will close (Web 5 restarts automatically)." : iB.clean === "comet" ? " Any open Comet booking windows will close (Web 6 re-launches on the next booking). Google Chrome is NOT affected." : iB.clean === "edge" ? " This CLOSES all open Edge windows." : "";
      let ic = iB.mode === "profile";
      let iQ = iB.clean === "edge";
      let ie = ic ? "This deletes the whole " + iE + " " + (iQ ? "User Data (ALL Edge profiles — bookmarks, passwords, logins)" : "booking profile — your saved login is removed") + ", so the next booking starts cold (fresh login + warmup). Only do this if clearing the cache didn't help." + io : iQ ? "This clears ALL Edge browsing data — cache, history AND cookies/site storage. Use this to fix the \"client IP / 510\" block (it wipes the poisoned Akamai _abck). You'll be logged out of sites in Edge." + io : "This clears cached data and history to fix stale pages and free space. Your saved login is kept — safe to use if a page looks stale." + io;
      if ((await window.api.showDialog({
        type: ic ? "warning" : "question",
        message: ic ? "Clean " + iE + " profile?" : "Clean " + iE + " cache?",
        detail: ie,
        buttons: [ic ? "Delete profile" : "Clear cache", "Cancel"],
        defaultId: 1,
        cancelId: 1
      })) !== 0) {
        return;
      }
      let iD = "info";
      let iw;
      try {
        let iG = await window.api.cleanBrowserProfiles(iB.clean, iB.mode);
        if (iG && iG.ok) {
          iw = ic ? iE + " profile reset" + (typeof iG.removed == "number" ? " (" + iG.removed + " removed)" : "") + ". The next booking logs in fresh." : iE + " cache cleared" + (typeof iG.removed == "number" ? " (" + iG.removed + " items)" : "") + ". " + (iQ ? "Cookies/site data wiped — the client-IP block should be gone." : "Your login is intact.");
        } else {
          iD = "error";
          iw = "Could not finish: " + (iG?.error || "unknown error");
        }
      } catch (ik) {
        iD = "error";
        iw = "Clean failed: " + (ik?.message || ik);
      }
      await window.api.showDialog({
        type: iD,
        message: iD === "info" ? "Done" : "Problem",
        detail: iw,
        buttons: ["OK"]
      });
      return;
    }
    if (iB.clearCache) {
      if ((await window.api.showDialog({
        type: "question",
        message: "Clear cache?",
        detail: "Clears temporary data to free up space.",
        buttons: ["Clear cache", "Cancel"],
        defaultId: 1,
        cancelId: 1
      })) !== 0) {
        return;
      }
      let iX = "info";
      let iv;
      try {
        let iT = await window.api.clearCache();
        let iV = iT && iT.bytes ? (iT.bytes / 1048576).toFixed(1) : "0.0";
        iv = "Cleared " + (iT?.files || 0) + " file" + (iT?.files === 1 ? "" : "s") + " — " + iV + " MB freed.";
      } catch (ia) {
        iX = "error";
        iv = "Clear failed: " + (ia?.message || ia);
      }
      await window.api.showDialog({
        type: iX,
        message: iX === "info" ? "Done" : "Problem",
        detail: iv,
        buttons: ["OK"]
      });
      return;
    }
    window.api.toolbarAction(iB.key);
  };
  return <l.Fragment><div className="toolbar drag-region"><button ref={W} className="tb-brand no-drag" data-menu-anchor="brand" aria-haspopup="true" aria-expanded={q === "brand" ? "true" : "false"} onClick={() => J(iB => iB === "brand" ? null : "brand")}><img src="./assets/img/logo.png" alt="Bingo" /><span className="tb-brand-name">BINGO</span>{G.isDemo === !0 && <span className="tb-tier tb-tier-demo">DEMO</span>}<span className="material-icons tb-brand-caret">expand_more</span></button><button className={"tb-premium no-drag " + (i7 ? "is-active" : "is-locked")} onClick={id} title={i7 ? "Premium active" + (i9 ? " · until " + H(i9) : "") : "Premium locked - tap to buy (or activate via your admin)"}><span className="material-icons">{i7 ? "workspace_premium" : "lock"}</span><span>{i7 ? "Premium" : iI > 0 ? "Re-check " + iI + "s" : "Premium"}</span></button>{i5 && <button className="tb-ai no-drag" title="PNR AI" aria-label="Open PNR AI" onClick={() => window.api.pnrAi.open()}><span className="material-icons">smart_toy</span></button>}<div className="tb-actions no-drag">{f.map(iB => {
          let iE = !!iB.menu && (iB.menu !== "tokens" || !!iM);
          let io = iE && q === iB.menu;
          return <div className="tb-btn-wrap" key={iB.key}><button ref={iB.key === "options" ? i0 : null} className="tb-btn" data-tone={iB.tone} data-menu-anchor={iE ? iB.menu : ""} aria-haspopup={iE ? "true" : undefined} aria-expanded={iE ? io ? "true" : "false" : undefined} onClick={() => iL(iB)}><span className="material-icons">{iB.icon}</span><span>{iB.label}</span>{iE && <span className="material-icons tb-btn-caret">expand_less</span>}</button>{iB.menu === "settings" && io && <div className="tb-menu tb-menu-up" role="menu">{iU.map(ic => ic.submenu ? <div className="tb-submenu-group" onMouseEnter={() => Z(ic.key)} onMouseLeave={() => Z(null)} key={ic.key}><button className="tb-menu-item" role="menuitem" aria-expanded={K === ic.key}><span className="material-icons">{ic.icon}</span>{ic.label}<span className="material-icons tb-submenu-caret">chevron_right</span></button>{K === ic.key && <div className="tb-menu tb-submenu-flyout" role="menu">{ic.submenu.map(iQ => <button className="tb-menu-item" role="menuitem" onClick={() => il(iQ)} key={iQ.key}>{iQ.icon && <span className="material-icons">{iQ.icon}</span>}{iQ.label}</button>)}</div>}</div> : ic.toggle ? <button className={"tb-menu-item tb-menu-toggle" + (i3 ? " is-on" : "")} role="menuitemcheckbox" aria-checked={i3 ? "true" : "false"} title={i3 ? "Fast Mode is ON - shown in every Mini" : "Show Fast Mode in the Mini windows"} onClick={ij} key={ic.key}><span className="material-icons">{ic.icon}</span>{ic.label}<span className="tb-switch" aria-hidden="true"><span className="tb-switch-knob" /></span></button> : <button className="tb-menu-item" role="menuitem" onClick={() => il(ic)} key={ic.key}><span className="material-icons">{ic.icon}</span>{ic.label}</button>)}</div>}{iB.menu === "tokens" && io && <div className="tb-menu tb-menu-up" role="menu">{iY.map(ic => <button className="tb-menu-item" role="menuitem" onClick={() => il(ic)} key={ic.key}><span className="tb-menu-brand">{ic.brand === "edge" ? <P size={16} /> : ic.brand === "app" ? <Y size={16} /> : <M size={16} />}</span>{ic.label}</button>)}</div>}</div>;
        })}</div><div className="tb-right no-drag"><span className="tb-clock">{Q}</span><button className="tb-close" title="Quit Bingo" onClick={iP}><span className="material-icons">close</span></button></div></div>{q === "brand" && <div className="tb-popover" role="dialog" aria-label="About Bingo"><div className="tb-popover-head"><img src="./assets/img/logo.png" alt="Bingo" className="tb-popover-logo" /><div><div className="tb-popover-brand">BINGO</div><div className="tb-popover-tagline">Smart booking, premium speed</div></div></div><div className="tb-popover-body"><_Component icon="vpn_key" label="License" value={G.licensePlan || "Unlicensed"} /><_Component icon="hourglass_bottom" label="Days remaining" value={G.daysLeft == null ? "-" : G.daysLeft + " days"} />{G.isDemo == null ? <_Component icon="tag" label="Version" value={G.appVersion || "-"} /> : <div className={"tb-popover-row tb-version-row " + (G.isDemo ? "is-demo" : "is-pro")}><span className="tb-popover-label">{G.isDemo ? <span className="material-icons">science</span> : <svg className="tb-crown" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.5l4.6 3.7L12 4l4.4 7.2L21 7.5l-1.9 10.3H4.9L3 7.5z" /><rect x="4.9" y="19" width="14.2" height="2.2" rx="0.6" /></svg>}<span className="tb-version-label">{G.isDemo ? "Demo Version" : "Premium Version"}</span></span><span className="tb-popover-value">{G.appVersion || "-"}</span></div>}<button type="button" className="tb-training no-drag" onClick={() => window.api.openExternal("https://t.me/Bingotatkal")} title="BINGO TRAINING CENTER - learn how to use Bingo (Telegram)"><span className="material-icons tb-training-icon">school</span><span className="tb-training-text"><span className="tb-training-title">BINGO TRAINING CENTER</span><span className="tb-training-sub">Learn how to use Bingo</span></span><span className="tb-training-join" aria-hidden="true"><span className="material-icons">arrow_forward</span></span></button><div className="tb-popover-socials"><span className="tb-popover-socials-label"><span className="material-icons">support_agent</span>Support</span><button type="button" className="tb-popover-social-icon tb-popover-social-icon-youtube" onClick={() => window.api.openExternal("https://bingots.unaux.com")} title="Video Tutorials" aria-label="Video Tutorials"><svg width="20" height="20" viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="6" width="30" height="20" rx="6" fill="#FF0000" /><path fill="#ffffff" d="M13 11.5l9 4.5-9 4.5z" /></svg></button><button type="button" className="tb-popover-social-icon" onClick={() => window.api.openExternal("https://whatsapp.com/channel/0029Vb7prg9DDmFaZCMQUS0z")} title="WhatsApp Channel" aria-label="WhatsApp Channel"><svg width="20" height="20" viewBox="0 0 32 32" aria-hidden="true"><path fill="#25D366" d="M16 .395a15.6 15.6 0 0 0-13.62 23.21l-2.06 7.52 7.7-2.02A15.59 15.59 0 1 0 16 .395z" /><path fill="#ffffff" d="M22.94 19.45c-.39-.2-2.27-1.12-2.63-1.24-.35-.13-.61-.2-.87.2-.26.39-1 1.24-1.22 1.5-.22.26-.45.29-.84.1-2.3-1.15-3.81-2.06-5.33-4.65-.4-.7.4-.65 1.16-2.16.13-.26.07-.49-.03-.68-.1-.2-.87-2.09-1.19-2.86-.31-.75-.63-.65-.87-.66-.22-.01-.49-.01-.74-.01-.26 0-.68.1-1.04.49-.36.39-1.36 1.33-1.36 3.25 0 1.92 1.39 3.77 1.59 4.03.2.26 2.74 4.18 6.64 5.86 2.48 1.07 3.45 1.16 4.69.97.76-.11 2.27-.93 2.59-1.83.32-.9.32-1.67.22-1.83-.1-.16-.36-.26-.75-.45z" /></svg></button><button type="button" className="tb-popover-social-icon" onClick={() => window.api.openExternal("https://t.me/Bingo_Original_Official")} title="Telegram Channel" aria-label="Telegram Channel"><svg width="20" height="20" viewBox="0 0 32 32" aria-hidden="true"><path fill="#229ED9" d="M16 0a16 16 0 1 0 0 32A16 16 0 0 0 16 0z" /><path fill="#ffffff" d="M7.2 15.6c4.7-2 7.8-3.4 9.4-4.1 4.5-1.85 5.4-2.18 6-2.19.14 0 .43.03.63.18.16.13.21.3.23.43.02.13.05.4.03.62-.24 2.5-1.27 8.6-1.8 11.42-.22 1.19-.66 1.59-1.08 1.63-.92.08-1.62-.6-2.5-1.18-1.4-.92-2.2-1.5-3.55-2.4-1.57-1.04-.55-1.61.34-2.55.23-.24 4.27-3.92 4.34-4.25.01-.04.02-.2-.07-.28-.1-.08-.23-.05-.33-.03-.14.03-2.36 1.5-6.65 4.4-.63.43-1.2.64-1.71.63-.56-.01-1.65-.32-2.45-.58-.99-.32-1.77-.49-1.7-1.04.04-.28.43-.57 1.17-.85z" /></svg></button></div><button type="button" className="tb-popover-reset no-drag" onClick={is} disabled={ih} title="Unlink this device to use your key on another VPS (1/day)"><span className="material-icons">lock_reset</span>{ih ? "Resetting…" : "Reset key"}</button></div></div>}</l.Fragment>;
}
function _Component({
  icon: L,
  label: B,
  value: E
}) {
  return <div className="tb-popover-row"><span className="tb-popover-label"><span className="material-icons">{L}</span>{B}</span><span className="tb-popover-value">{E}</span></div>;
}
(0, c.createRoot)(document.getElementById("root")).render(<_Component2 />);