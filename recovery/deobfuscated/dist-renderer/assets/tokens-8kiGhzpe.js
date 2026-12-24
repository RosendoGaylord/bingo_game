import { n as I, r as b, t as U } from "./jsx-runtime-Dt23C2TC.js";
import { a as Y } from "./utils-BuJuS_Iz.js";
import { t as M } from "./ConfirmModal-EtDiMLBr.js";
import { t as P } from "./Toast-nP0cAXBI.js";
var o = b();
var s = I();
var c = U();
var l = "https://whatsapp.com/channel/0029Vb7prg9DDmFaZCMQUS0z";
var u = "https://t.me/Bingo_Original_Official";
var ee = <div style={{
  textAlign: "left",
  lineHeight: 1.5
}}><div style={{
    fontWeight: 800,
    fontSize: "1.2rem",
    marginBottom: "0.66666667rem"
  }}>Token banane se pehle dhyaan dein 🙏</div><div>Jo route aap <b>Tatkal time</b> par book karna chahte hain, browser khulne par <b>wahi route</b> search karein:</div><ul style={{
    margin: "0.53333333rem 0 0",
    paddingLeft: "1.2rem"
  }}><li>Same route (From → To)</li><li>Same date & same class</li><li>Quota: <b>General</b></li><li><b>Same passenger details</b> fill karein</li></ul></div>;
var d = "https://gofile.io/d/QNoMi5";
var f = "https://gofile.io/d/ylRJ4QQQ";
var te = [{
  key: "live",
  label: "Live Tokens",
  method: "direct_app"
}, {
  key: "server",
  label: "Server Tokens",
  method: "app"
}, {
  key: "notoken",
  label: "App Premium",
  method: "app_premium"
}, {
  key: "web",
  label: "Web"
}, {
  key: "web2",
  label: "Web 2"
}].filter(h => h.key === "live" || h.key === "server" || h.key === "notoken");
var ne = {
  app: "live"
};
function p(h) {
  if (h == null) {
    return "";
  }
  let H = Math.floor(h / 60000);
  if (H < 1) {
    return "less than a min";
  }
  if (H < 60) {
    return H + " min" + (H === 1 ? "" : "s");
  }
  let L = Math.floor(H / 60);
  if (L < 24) {
    return L + " hour" + (L === 1 ? "" : "s");
  }
  let B = Math.floor(L / 24);
  return B + " day" + (B === 1 ? "" : "s");
}
function _Component() {
  let [i0, i1] = (0, o.useState)("live");
  let [i2, i3] = (0, o.useState)(null);
  let i4 = (0, o.useMemo)(() => te.filter(jI => !Array.isArray(i2) || i2.includes(jI.method)), [i2]);
  let i5 = i4.some(jI => jI.key === i0) ? i0 : i4[0]?.key || "";
  (0, o.useEffect)(() => {
    if (i0 !== i5) {
      i1(i5);
    }
  }, [i0, i5]);
  let [i6, i7] = (0, o.useState)(!1);
  let [i8, i9] = (0, o.useState)(0);
  (0, o.useEffect)(() => {
    let jI = !0;
    let jb = async () => {
      let jY;
      try {
        jY = await window.api.dailyPass.status();
      } catch {
        jY = null;
      }
      if (jI) {
        if (jY && jY.paid) {
          i7(true);
          i9(Number(jY.data && jY.data.validUntilUnix) || 0);
        } else {
          i7(false);
          i9(0);
        }
      }
    };
    jb();
    let jd = setInterval(jb, 60000);
    let jU = window.api.dailyPass.onChanged ? window.api.dailyPass.onChanged(jb) : null;
    return () => {
      jI = !1;
      clearInterval(jd);
      if (jU) {
        jU();
      }
    };
  }, []);
  let [ii, ij] = (0, o.useState)(null);
  let [iz, iI] = (0, o.useState)(null);
  (0, o.useEffect)(() => {
    let jI = !0;
    window.api.qrDataUrl(d, {
      width: 256
    }).then(jb => {
      if (jI && jb) {
        ij(jb);
      }
    }).catch(() => {});
    window.api.qrDataUrl(f, {
      width: 256
    }).then(jb => {
      if (jI && jb) {
        iI(jb);
      }
    }).catch(() => {});
    return () => {
      jI = !1;
    };
  }, []);
  let [ib, id] = (0, o.useState)({
    checked: !1,
    present: !1
  });
  let [iU, iY] = (0, o.useState)(null);
  let [iM, iP] = (0, o.useState)(!1);
  let [ih, iH] = (0, o.useState)("");
  let [is, iL] = (0, o.useState)([]);
  let [il, iB] = (0, o.useState)("");
  let [iE, io] = (0, o.useState)(null);
  let [ic, iQ] = (0, o.useState)(!1);
  let [iD, iw] = (0, o.useState)("");
  let [iG, ik] = (0, o.useState)(null);
  let [iX, iv] = (0, o.useState)(!1);
  let [iT, iV] = (0, o.useState)("");
  let [ia, iq] = (0, o.useState)("info");
  let [iC, iJ] = (0, o.useState)(null);
  let [iF, iN] = (0, o.useState)(null);
  let [iR, ig] = (0, o.useState)(null);
  let [iK, iy] = (0, o.useState)(!1);
  let [ix, it] = (0, o.useState)("");
  let [iZ, ir] = (0, o.useState)("");
  (0, o.useEffect)(() => window.api.tokens.onNotice?.(jI => {
    ir(jI || "");
    if (jI) {
      i1("live");
    }
  }), []);
  let iA = P();
  let iO = M();
  (0, o.useEffect)(() => {
    let jI = jb => {
      it(jb && jb.app_token_news || "");
      i3(Array.isArray(jb && jb.methods) ? jb.methods : null);
    };
    window.api.settings.get().then(jI).catch(() => {});
    return window.api.settings.onChanged(jI);
  }, []);
  async function im() {
    iY(await window.api.tokens.status());
  }
  async function iW() {
    try {
      io(await window.api.booking.web2WarmupStatus());
    } catch {
      io({
        done: !1
      });
    }
  }
  async function iu() {
    try {
      ik(await window.api.app.tokenStatus());
    } catch {
      ik({
        cached: !1
      });
    }
  }
  async function iS() {
    try {
      let jI = await window.api.app.pairStatus();
      iJ(jI?.ok ? jI : null);
    } catch {
      iJ(null);
    }
  }
  async function ip(jI) {
    try {
      let jb = await window.api.app.pairInfo({
        force: !!jI
      });
      if (jb?.ok) {
        iN(jb.payload);
      }
    } catch {}
  }
  async function j0() {
    let jI = await window.api.tokens.checkExtension();
    id({
      checked: !0,
      present: !!jI.present,
      error: jI.error,
      scanned: jI.scanned || [],
      diagnostics: jI.diagnostics || [],
      browser: jI.browser,
      profile: jI.profile,
      name: jI.name,
      source: jI.source,
      extensionId: jI.extensionId
    });
  }
  async function j1() {
    try {
      iL((await window.api.proxies.active()) || []);
    } catch {
      iL([]);
    }
  }
  (0, o.useEffect)(() => {
    j0();
    im();
    iW();
    iu();
    iS();
    j1();
    let jI = setInterval(() => {
      im();
      iW();
      iu();
      iS();
    }, 30000);
    let jb = () => {
      j0();
      im();
      iW();
      iu();
      iS();
      j1();
    };
    window.addEventListener("focus", jb);
    let jd = window.api.tokens.onRefresh(() => {
      j0();
      im();
      iW();
      iu();
      iS();
    });
    let jU = window.api.tokens.onSetTab(jY => {
      let jM = ne[jY] || jY;
      if (jM && te.some(jP => jP.key === jM)) {
        i1(jM);
      }
    });
    return () => {
      clearInterval(jI);
      window.removeEventListener("focus", jb);
      jd?.();
      jU?.();
    };
  }, []);
  (0, o.useEffect)(() => {
    let jI = window.api.booking.onEvent(jb => {
      let jd = jb || {};
      if (jd.type === "web2-warmup-saved") {
        iw("Tokens generated and saved.");
        iQ(false);
        iW();
        iA.show("Web 2 tokens generated.", "success");
      } else if (jd.type === "web2-warmup-invalidated") {
        iw("Tokens cleared (IP blocked). Generate again.");
        iQ(false);
        iW();
      } else if (jd.type === "error" && ic) {
        iw(jd.msg || "Token generation failed.");
        iQ(false);
      } else if (jd.type === "aborted" && ic) {
        iw(jd.msg || "Token generation stopped.");
        iQ(false);
      } else if (ic && jd.msg) {
        iw(jd.msg);
      }
    });
    return () => jI?.();
  }, [ic]);
  (0, o.useEffect)(() => {
    let jI = window.api.bridge.onEvent(jb => {
      if (jb.type === "connected") {
        iH("Extension connected. Sign in & navigate to Payments...");
      }
      if (jb.type === "disconnected") {
        iH("Extension disconnected.");
      }
    });
    return () => jI?.();
  }, []);
  (0, o.useEffect)(() => {
    let jI = window.api.tokens.onSaved(() => {
      iH("Tokens captured");
      im();
      iP(!1);
      iA.show("Tokens saved.", "success");
    });
    return () => jI?.();
  }, []);
  (0, o.useEffect)(() => {
    if (!iF) {
      ig(null);
      return;
    }
    let jI = !0;
    window.api.qrDataUrl(JSON.stringify(iF), {
      width: 256
    }).then(jb => {
      if (jI && jb) {
        ig(jb);
      }
    }).catch(() => {});
    return () => {
      jI = !1;
    };
  }, [iF]);
  (0, o.useEffect)(() => {
    if (iC && (iK || (iC.devices || []).length === 0) && !iF) {
      ip(false);
    }
  }, [iC, iK]);
  (0, o.useEffect)(() => {
    let jI = window.api.app.onPairEvent?.(jb => {
      if (jb) {
        if (jb.type === "paired") {
          iA.show("Phone paired: " + (jb.label || "device"), "success");
          iN(null);
          iy(false);
        } else if (jb.type === "connected") {
          iA.show((jb.label || "Phone") + " connected.", "success");
          ir("");
        } else if (jb.type === "token") {
          iu();
        }
        iS();
      }
    });
    return () => jI?.();
  }, []);
  async function j2(jI, jb) {
    if (!jI) {
      return;
    }
    let jd = () => iA.show(jb + " QR copied - paste it anywhere with Ctrl+V.", "success");
    let jU = "";
    try {
      if (typeof window.api.copyImage == "function") {
        let jY = await window.api.copyImage(jI);
        if (jY?.ok) {
          return jd();
        }
        jU = jY?.error || "main clipboard failed";
      } else {
        jU = "restart Bingo to enable copy";
      }
    } catch (jM) {
      jU = jM?.message || String(jM);
    }
    try {
      window.focus();
      let jP = await (await fetch(jI)).blob();
      await navigator.clipboard.write([new ClipboardItem({
        [jP.type || "image/png"]: jP
      })]);
      return jd();
    } catch (jh) {
      jU = jU || jh?.message || String(jh);
    }
    iA.show("Could not copy the QR image (" + jU + ").", "error");
  }
  async function j3(jI, jb) {
    if (await iO.ask("Unpair " + (jb || "this phone") + "? It will need to scan a new QR to reconnect.", "Unpair")) {
      try {
        await window.api.app.unpair(jI);
      } catch {}
      await iS();
      iA.show("Device unpaired.", "info");
    }
  }
  async function j4() {
    try {
      window.api.beep?.();
    } catch {}
    if (!(await iO.ask(ee, "OK"))) {
      return;
    }
    iP(!0);
    iH("Checking Chrome extension...");
    let jI = await window.api.tokens.checkExtension();
    id({
      checked: !0,
      present: !!jI.present,
      error: jI.error
    });
    if (!jI.present) {
      iP(!1);
      iH("Bingoo IP Block Fixer not found in Chrome. Install it and click again.");
      return;
    }
    iH(il ? "Setting up proxy tunnel..." : "Opening Chrome at IRCTC...");
    let jb = await window.api.tokens.launchChrome({
      proxyId: il ? Number(il) : null
    });
    if (!jb.ok) {
      iP(!1);
      iH("Failed to launch Chrome: " + (jb.error || "unknown"));
      return;
    }
    iH(il ? "Chrome opened via proxy · sign in and navigate to Payments page to capture tokens" : "Chrome opened · sign in and navigate to Payments page to capture tokens");
  }
  async function j5() {
    await window.api.tokens.clear();
    await im();
    iH("Tokens cleared.");
    iA.show("Tokens cleared.", "info");
  }
  async function j6() {
    try {
      window.api.beep?.();
    } catch {}
    if (!(await iO.ask(ee, "OK"))) {
      return;
    }
    iQ(!0);
    iw(il ? "Opening Edge via proxy..." : "Opening Edge at IRCTC...");
    let jI = await window.api.booking.start({
      method: "web2",
      warmup: !0,
      proxyId: il ? Number(il) : null
    });
    if (jI?.ok === !1) {
      iQ(!1);
      iw("Failed to launch Edge: " + (jI.error || "unknown"));
      return;
    }
    iw("Edge opened · sign in and walk to the Payments page to generate the tokens.");
  }
  async function j7() {
    let jI = await window.api.tokens.downloadExtension();
    if (jI?.ok) {
      iH("Extension ZIP saved. Unzip it, then in Chrome go to Manage Extensions → Developer mode → Load unpacked → pick the folder.");
      iA.show("Saved to " + jI.savedTo, "success");
    } else if (!jI?.canceled) {
      iA.show("Download failed: " + (jI?.error || "unknown"), "error");
    }
  }
  async function j8() {
    iv(!0);
    iV("Checking tokens on the server...");
    try {
      let jI = await window.api.app.checkTokens();
      await iu();
      if (jI?.ok) {
        if ((jI.count || 0) === 0) {
          iV(jI.note || "No tokens found. Generate them on the phone app, then Check again.");
          iq("err");
        } else {
          iV(jI.added > 0 ? "Added " + jI.added + " — " + jI.count + " token" + (jI.count === 1 ? "" : "s") + " ready." : jI.count + " token" + (jI.count === 1 ? "" : "s") + " ready (no new ones on the server).");
          iq("ok");
          iA.show(jI.count + " App token" + (jI.count === 1 ? "" : "s") + " cached.", "success");
        }
      } else {
        iV(jI?.error || "Could not fetch tokens.");
        iq("err");
      }
    } catch (jb) {
      iV(jb?.message || "Check failed.");
      iq("err");
    } finally {
      iv(!1);
    }
  }
  async function j9(jI) {
    try {
      await window.api.app.clearTokens({
        source: jI
      });
    } catch {}
    await iu();
    iV("Server tokens cleared.");
    iq("info");
    iA.show("Server tokens cleared.", "info");
  }
  let ji = () => window.api.tokens.closeMe();
  let jj = iU?.exists ? {
    text: "Saved",
    kind: "ok"
  } : {
    text: "Not generated",
    kind: "idle"
  };
  let jz = iU?.exists ? p(iU.ageMs) : "";
  return <div className="tk-shell"><header className="tk-header drag-region"><div className="tk-title"><span className="material-icons">vpn_key</span>Tokens</div><button className="tk-close no-drag" title="Close" onClick={ji}><span className="material-icons">close</span></button></header><div className="tk-tabs">{i4.map(jI => <button className={"tk-tab " + (i5 === jI.key ? "is-active" : "")} onClick={() => i1(jI.key)} key={jI.key}>{jI.label}{(jI.key === "live" || jI.key === "server") && <span className={"tk-tab-count " + ((iG?.bySource?.[jI.key]?.remaining || 0) > 0 ? "is-on" : "")}>{iG?.bySource?.[jI.key]?.remaining ?? 0}</span>}</button>)}</div>{!i4.length && <div className="tk-body">No token methods are enabled.</div>}{i5 === "notoken" && (() => {
      let jI = i6;
      let jb = jI ? Y(i8) : "";
      return <c.Fragment><div className="tk-body tk-nt-body">{jI ? <div className="tk-nt-card tk-nt-active"><div className="tk-nt-badge"><span className="material-icons">rocket_launch</span></div><div className="tk-nt-title">You're on App Premium Mode</div><div className="tk-nt-sub">Nothing to generate. No phone pairing, no token generation, no daily grind — just open Bingo and book straight through our fastest engine.</div>{jb && <div className="tk-nt-expiry"><span className="material-icons">event_available</span>Premium active until <b>{jb}</b></div>}<ul className="tk-nt-perks"><li><span className="material-icons">bolt</span>Zero token setup</li><li><span className="material-icons">speed</span>Straight to the gate</li><li><span className="material-icons">verified</span>Most powerful path</li></ul></div> : <div className="tk-nt-card tk-nt-locked"><div className="tk-nt-badge tk-nt-badge-lock"><span className="material-icons">lock</span></div><div className="tk-nt-title">Unlock App Premium Mode</div><div className="tk-nt-sub">Stop juggling tokens. No phone pairing, no token generation, no daily grind — book straight through Bingo's most powerful engine, hassle-free.</div><ul className="tk-nt-perks"><li><span className="material-icons">block</span>No token generation</li><li><span className="material-icons">speed</span>Fastest to the gate</li><li><span className="material-icons">workspace_premium</span>Premium-only feature</li></ul><div className="tk-nt-cta-note">Contact support to activate. Once your Premium Pass is on, it unlocks here automatically.</div></div>}</div><div className="tk-actions">{jI ? <button className="btn btn-primary" onClick={() => window.api.tokens.closeMe()}><span className="material-icons">check_circle</span>You're all set</button> : <c.Fragment><button className="btn btn-primary" onClick={() => window.api.openExternal(l)}><span className="material-icons">support_agent</span>Contact Support</button><button className="btn tk-nt-telegram" onClick={() => window.api.openExternal(u)}><span className="material-icons">send</span>Telegram</button></c.Fragment>}</div></c.Fragment>;
    })()}{i5 === "web" && <c.Fragment><div className="tk-body"><div className="tk-card"><div className="tk-card-head"><span className="material-icons">extension</span><div className="tk-card-titles"><div className="tk-card-title">Bingoo IP Block Fixer</div><div className="tk-card-sub">{ib.present ? "Found in " + (ib.browser || "chrome") + " (" + (ib.profile || "Default") + ")" + (ib.source ? " · via " + ib.source : "") + (ib.extensionId ? " · " + ib.extensionId.slice(0, 8) : "") : "Chrome extension required to capture tokens"}</div></div><span className={"tk-pill " + (ib.present ? "is-ok" : ib.checked ? "is-err" : "is-idle")}>{ib.checked ? ib.present ? "Installed" : "Not found" : "Checking..."}</span></div>{ib.checked && !ib.present && <div className="tk-card-note"><div>Don't have the extension yet? Download it from here, unzip, and in Chrome go to <b>Manage Extensions → Developer mode → Load unpacked</b> → pick the folder.</div><div style={{
              marginTop: "0.53333333rem"
            }}>Already installed? <b>Close Chrome</b>, then click Tokens again.</div></div>}</div><div className="tk-card"><div className="tk-card-head"><span className="material-icons">verified_user</span><div className="tk-card-titles"><div className="tk-card-title">Current tokens</div><div className="tk-card-sub">{iU?.exists ? (iU.tokenCount || 1) + " set" + ((iU.tokenCount || 1) === 1 ? "" : "s") + " saved (max 5) · newest " + jz + " ago" : "No tokens generated yet"}</div></div><span className={"tk-pill is-" + jj.kind}>{jj.text}</span></div></div><div className="tk-instructions"><ol><li>Make sure <b>Bingoo IP Block Fixer</b> is installed in Chrome and turned on.</li><li><b>Close Chrome</b> after installing or removing the extension.</li><li>Click <b>Generate Tokens</b>. Real Chrome will open at the IRCTC homepage.</li><li>Sign in and walk all the way through a booking <b>to the Payments page</b>.</li><li>The extension will push tokens to Bingo automatically; this window will refresh.</li><li>Each <b>Generate</b> adds a new set (up to 5 kept, oldest dropped). Repeat Generate to stockpile backups before tatkal.</li><li><b>Clear</b> removes all saved sets.</li></ol></div><div className="tk-proxy-row"><label className="tk-proxy-label" htmlFor="tk-proxy-select"><span className="material-icons">lan</span>Capture through proxy</label><select id="tk-proxy-select" className="bingo-input tk-proxy-select" value={il} onChange={jI => iB(jI.target.value)} disabled={iM}><option value="">No proxy (direct connection)</option>{is.map(jI => <option value={jI.id} key={jI.id}>{jI.host}:{jI.port}{jI.protocol ? " (" + String(jI.protocol).toUpperCase() + ")" : ""}{jI.label ? " — " + jI.label : ""}</option>)}</select></div>{ih && <div className="tk-stage"><span className="material-icons">info</span>{ih}</div>}</div><div className="tk-actions"><button className="btn btn-primary" disabled={iM} onClick={j4}><span className="material-icons">sync</span>{iM ? "Working..." : "Generate Tokens"}</button><button className="btn" disabled={iM || !iU?.exists} onClick={j5}><span className="material-icons">delete</span>Clear</button><button className="btn btn-secondary tk-actions-right" onClick={j7}><span className="material-icons">download</span>Download extension</button></div></c.Fragment>}{i5 === "web2" && (() => {
      let jI = !!iE?.done;
      let jb = jI && iE?.warmedAt ? p(Math.max(0, Date.now() - iE.warmedAt)) : "";
      return <c.Fragment><div className="tk-body"><div className="tk-card"><div className="tk-card-head"><span className="material-icons">verified_user</span><div className="tk-card-titles"><div className="tk-card-title">Current tokens</div><div className="tk-card-sub">{jI ? "Saved" + (jb ? " · generated " + jb + " ago" : "") : "No tokens generated yet — Web 2 booking needs them during tatkal"}</div></div><span className={"tk-pill is-" + (jI ? "ok" : "idle")}>{jI ? "Saved" : "Not generated"}</span></div></div><div className="tk-instructions"><ol><li>Click <b>Generate Tokens</b>. Microsoft Edge opens at the IRCTC homepage.</li><li>Sign in and walk all the way through a booking <b>to the Payments page</b>.</li><li>Bingo captures the tokens automatically; this window will refresh.</li><li>Re-generate before tatkal, and again if a previous booking failed.</li></ol></div><div className="tk-proxy-row"><label className="tk-proxy-label" htmlFor="tk-proxy-select-w2"><span className="material-icons">lan</span>Run through proxy</label><select id="tk-proxy-select-w2" className="bingo-input tk-proxy-select" value={il} onChange={jd => iB(jd.target.value)} disabled={ic}><option value="">No proxy (direct connection)</option>{is.map(jd => <option value={jd.id} key={jd.id}>{jd.host}:{jd.port}{jd.protocol ? " (" + String(jd.protocol).toUpperCase() + ")" : ""}{jd.label ? " — " + jd.label : ""}</option>)}</select></div>{iD && <div className="tk-stage"><span className="material-icons">info</span>{iD}</div>}</div><div className="tk-actions"><button className="btn btn-primary" disabled={ic} onClick={j6}><span className="material-icons">sync</span>{ic ? "Working..." : jI ? "Re-generate Tokens" : "Generate Tokens"}</button></div></c.Fragment>;
    })()}{(i5 === "live" || i5 === "server") && (() => {
      let jI = iG?.ttlMs ? Math.round(iG.ttlMs / 3600000) : 6;
      let jb = iG?.bySource?.[i5] || {
        remaining: 0
      };
      let jd = (jb.remaining || 0) > 0;
      let jU = !jd && (jb.expired || 0) > 0;
      let jY = !!iC?.devices?.some(jL => jL.connected);
      let jM = ix && <div className="tk-news" role="status"><span className="material-icons tk-news-icon">campaign</span><span className="tk-news-text">{ix}</span></div>;
      let jP = i5 === "live" ? f : d;
      let jh = <button className="btn tk-apk-btn tk-actions-right" onClick={() => window.api.openExternal(jP)}><span className="material-icons tk-apk-btn-icon">download</span>Download APK</button>;
      if (i5 === "live") {
        return <c.Fragment><div className="tk-body">{iZ && !jY && <div className="tk-notice" role="alert"><span className="material-icons">phonelink_off</span><span className="tk-notice-text">{iZ}</span><button className="tk-notice-x no-drag" title="Dismiss" onClick={() => ir("")}><span className="material-icons">close</span></button></div>}{jM}<div className="tk-steps"><div className="tk-step tk-step-download"><div className="tk-step-head"><span className="tk-step-num">1</span><div><div className="tk-step-title">Download the app</div><div className="tk-step-sub">Install the Live Token app</div></div></div><div className="tk-step-qr"><span className="tk-step-tag"><span className="material-icons">download</span>DOWNLOAD</span>{iz ? <img src={iz} alt="Scan with your phone camera to download the Live Token app" /> : <div className="tk-pair-qr-empty">Generating QR…</div>}</div><div className="tk-step-how"><span className="material-icons">photo_camera</span><span>Scan with your phone's <b>camera</b></span></div><button className="tk-step-copy no-drag" disabled={!iz} onClick={() => j2(iz, "Download")}><span className="material-icons">content_copy</span>Copy QR</button><div className="tk-step-link"><a className="tk-apk-link" href={f} onClick={jL => {
                    jL.preventDefault();
                    window.api.openExternal(f);
                  }} title="Open the download link">{f.replace(/^https?:\/\//, "")}</a><button className="tk-apk-copy no-drag" title="Copy download link" onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(f);
                      iA.show("Download link copied.", "success");
                    } catch {
                      iA.show("Copy failed — select the link and copy manually.", "error");
                    }
                  }}><span className="material-icons">content_copy</span></button></div></div><div className="tk-step-arrow" aria-hidden="true"><span className="material-icons">arrow_forward</span></div><div className={"tk-step tk-step-connect" + (jY ? " is-live" : "")}><div className="tk-step-head"><span className="tk-step-num">2</span><div><div className="tk-step-title">Connect to Bingo</div><div className="tk-step-sub">{jY ? "Phone connected" : iC?.devices?.length > 0 ? "Phone offline - open the Live Token app" : "Not connected yet - pair your phone (once)"}</div></div></div>{iC?.devices?.length > 0 && !iK ? <c.Fragment><div className="tk-connected-box"><span className="tk-step-tag"><span className="material-icons">{jY ? "link" : "link_off"}</span>{jY ? "CONNECTED" : "OFFLINE"}</span><span className="material-icons tk-connected-icon">{jY ? "phonelink_ring" : "phonelink_off"}</span>{iC.devices.map(jL => <div className="tk-connected-device" key={jL.deviceId}><span className={"tk-connected-dot" + (jL.connected ? " is-on" : "")} /><span className="tk-connected-name">{jL.label || "Phone"}</span><span className="tk-connected-state">{jL.connected ? "connected" : jL.lastSeenAt ? "seen " + p(Date.now() - jL.lastSeenAt) + " ago" : "never connected"}</span><button className="tk-connected-unpair no-drag" onClick={() => j3(jL.deviceId, jL.label)}>Unpair</button></div>)}</div><div className="tk-step-how"><span className="material-icons">{jY ? "bolt" : "smartphone"}</span><span>{jY ? <c.Fragment>Live tokens stream <b>automatically</b></c.Fragment> : <c.Fragment>Open the <b>Live Token app</b> on your phone</c.Fragment>}</span></div><button className="tk-step-copy no-drag" onClick={() => {
                    iy(!0);
                    ip(!1);
                  }}><span className="material-icons">qr_code_2</span>Pair another phone</button></c.Fragment> : <c.Fragment><div className="tk-step-qr"><span className="tk-step-tag"><span className="material-icons">link</span>CONNECT</span>{iR ? <img src={iR} alt="Scan from inside the Live Token app to connect" /> : <div className="tk-pair-qr-empty">Generating QR…</div>}</div><div className="tk-step-how"><span className="material-icons">qr_code_scanner</span><span>Scan from <b>inside the Live Token app</b></span></div><button className="tk-step-copy no-drag" disabled={!iR} onClick={() => j2(iR, "Connect")}><span className="material-icons">content_copy</span>Copy QR</button><div className="tk-step-foot">{iF?.expiresAt && <span>Valid {Math.max(0, Math.round((iF.expiresAt - Date.now()) / 60000))} min</span>}<button className="tk-pair-refresh no-drag" onClick={() => ip(!0)}><span className="material-icons">refresh</span>New QR</button>{iC?.devices?.length > 0 && <button className="tk-pair-cancel no-drag" onClick={() => iy(!1)}>Cancel</button>}</div></c.Fragment>}</div></div><div className="tk-instructions"><ol><li>Keep the app <b>open and connected</b> before the gate — the Connect box turns green when it is.</li><li>No manual step needed — tokens arrive from your phone automatically during booking.</li><li>Live tokens stay valid for about <b>{jI} hours</b>.</li></ol></div></div><div className="tk-actions">{jh}</div></c.Fragment>;
      }
      let jH = jb.ageMins == null ? "" : p(jb.ageMins * 60000);
      let js = jd ? {
        text: "Ready",
        kind: "ok"
      } : jU ? {
        text: "Expired",
        kind: "err"
      } : {
        text: "Not fetched",
        kind: "idle"
      };
      return <c.Fragment><div className="tk-body">{jM}<div className="tk-card"><div className="tk-card-head"><span className={"tk-token-count " + (jd ? "is-on" : "is-off")} title="Server tokens available">{jb.remaining ?? 0}</span><div className="tk-card-titles"><div className="tk-card-title">Server tokens available</div><div className="tk-card-sub">{jd ? "oldest fetched " + jH + " ago · valid " + jI + "h" : jU ? "Expired — fetch again" : "None yet — generate in the app, then click Check Tokens"}</div></div><span className={"tk-pill is-" + js.kind}>{js.text}</span></div></div><div className="tk-steps"><div className="tk-step tk-step-download"><div className="tk-step-head"><span className="tk-step-num">1</span><div><div className="tk-step-title">Download the app</div><div className="tk-step-sub">Install the IRCTC token app</div></div></div><div className="tk-step-qr"><span className="tk-step-tag"><span className="material-icons">download</span>DOWNLOAD</span>{ii ? <img src={ii} alt="Scan with your phone camera to download the IRCTC token app" /> : <div className="tk-pair-qr-empty">Generating QR…</div>}</div><div className="tk-step-how"><span className="material-icons">photo_camera</span><span>Scan with your phone's <b>camera</b></span></div><button className="tk-step-copy no-drag" disabled={!ii} onClick={() => j2(ii, "Download")}><span className="material-icons">content_copy</span>Copy QR</button><div className="tk-step-link"><a className="tk-apk-link" href={d} onClick={jL => {
                  jL.preventDefault();
                  window.api.openExternal(d);
                }} title="Open the download link">{d.replace(/^https?:\/\//, "")}</a><button className="tk-apk-copy no-drag" title="Copy download link" onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(d);
                    iA.show("Download link copied.", "success");
                  } catch {
                    iA.show("Copy failed — select the link and copy manually.", "error");
                  }
                }}><span className="material-icons">content_copy</span></button></div></div><div className="tk-step-arrow" aria-hidden="true"><span className="material-icons">arrow_forward</span></div><div className={"tk-step tk-step-send" + (jd ? " is-ready" : "")}><div className="tk-step-head"><span className="tk-step-num">2</span><div><div className="tk-step-title">Generate & send</div><div className="tk-step-sub">{jd ? jb.remaining + " token" + (jb.remaining === 1 ? "" : "s") + " ready · fetched " + jH + " ago" : jU ? "Tokens expired - generate + Check again" : "No server tokens yet"}</div></div></div><div className="tk-send-box"><span className="tk-step-tag"><span className="material-icons">send</span>SEND TO</span><div className="tk-send-label">Your licence key</div><div className="tk-send-key">{String(iG?.license || "").toUpperCase() || "—"}</div><button className="tk-step-copy no-drag" disabled={!iG?.license} onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(String(iG?.license || "").toUpperCase());
                    iA.show("Licence key copied.", "success");
                  } catch {
                    iA.show("Copy failed — select the key and copy manually.", "error");
                  }
                }}><span className="material-icons">content_copy</span>Copy licence</button></div><ol className="tk-send-steps"><li>Open the app and <b>generate tokens</b></li><li>Send them to <b>this licence key</b></li><li>Click <b>Check Tokens</b> below</li></ol></div></div><div className="tk-instructions"><ol><li><b>Change your network / IP for every token</b> you generate.</li><li>Max <b>8 tokens per IRCTC ID per day</b> — beyond that the app won't generate more that day. Use several IDs to stockpile.</li><li>Tokens stay valid for about <b>{jI} hours</b> from when they were fetched, then generate + Check again.</li></ol></div></div>{(iX || iT) && <div className={"tk-app-status " + (iX ? "is-busy" : "is-" + ia)}><span className="material-icons">{iX ? "sync" : ia === "ok" ? "check_circle" : ia === "err" ? "error" : "info"}</span><span className="tk-app-status-text">{iT || "Checking tokens…"}</span></div>}<div className="tk-actions"><button className="btn btn-primary" disabled={iX} onClick={j8}><span className="material-icons">sync</span>{iX ? "Checking..." : "Check Tokens"}</button><button className="btn" disabled={iX || !jd && !jU} onClick={() => j9("server")}><span className="material-icons">delete</span>Clear</button>{jh}</div></c.Fragment>;
    })()}{iA.element}{iO.element}</div>;
}
(0, s.createRoot)(document.getElementById("root")).render(<_Component />);