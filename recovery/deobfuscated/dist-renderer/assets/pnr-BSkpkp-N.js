import { n as I, r as b, t as U } from "./jsx-runtime-Dt23C2TC.js";
import { d as Y, o as M, t as P } from "./utils-BuJuS_Iz.js";
var o = b();
var s = I();
var c = U();
function l(h) {
  if (h === "web2") {
    return "WEB 2 DIRECT LOGIN";
  } else if (h === "web3") {
    return "WEB 3 DIRECT LOGIN";
  } else if (h === "web4" || h === "cf") {
    return "WEB 4 DIRECT LOGIN";
  } else if (h === "web5") {
    return "WEB 5 DIRECT LOGIN";
  } else if (h === "nb") {
    return "NB";
  } else if (h === "web7") {
    return "WEB 7 DIRECT LOGIN";
  } else if (h === "web6") {
    return "WEB 6 DIRECT LOGIN";
  } else if (h === "app") {
    return "App";
  } else {
    return "WEB 1 DIRECT LOGIN";
  }
}
function u(h) {
  let H = String(h || "");
  if (H) {
    if (H.length <= 4) {
      return H;
    } else {
      return "•".repeat(H.length - 4) + H.slice(-4);
    }
  } else {
    return "";
  }
}
function d(h = new Date()) {
  return h.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !0
  });
}
function f(h) {
  if (!h) {
    return "";
  }
  let [H, L, B] = String(h).split("-");
  if (!H || !L || !B) {
    return h;
  } else {
    return B + "-" + L + "-" + H;
  }
}
function _Component() {
  let [Q, G] = (0, o.useState)(null);
  let [X] = (0, o.useState)(() => new Date());
  (0, o.useEffect)(() => {
    window.api.pnr.getData().then(G).catch(() => G({}));
  }, []);
  if (!Q) {
    return <div className="pnr-shell"><div className="pnr-loading">Loading…</div></div>;
  }
  let {
    ticket: q,
    pnr: J,
    booking: K,
    amount: Z,
    method: W,
    ipMode: i0,
    dMode: i1,
    aMode: i2,
    paymentMethod: i3,
    qrCode: i4,
    slot: i5,
    paired: i6,
    appVersion: i7,
    browser: i8,
    direct: i9,
    slotIp: ii
  } = Q;
  let ij = d(P(X));
  let iz = (q?.passengers || []).filter(iE => iE && iE.name).length || 1;
  let iI = W === "web2" ? "pnr-theme-web2" : W === "web" ? "pnr-theme-web" : W === "web4" || W === "cf" ? "pnr-theme-web4" : W === "web5" ? "pnr-theme-web5" : W === "web7" ? "pnr-theme-web7" : W === "web6" ? i8 === "chrome" ? "pnr-theme-web" : i8 === "chromium" ? "pnr-theme-web6-chromium" : i8 === "vivaldi" ? "pnr-theme-web6-vivaldi" : "pnr-theme-web6" : W === "app" ? i9 ? "pnr-theme-appdirect" : "pnr-theme-app" : "";
  let ib = q?.train_number || "—";
  let id = iE => iE && !/not\s*available/i.test(iE) ? iE : "";
  let iU = id(K?.trainName) || id(q?.train_name);
  let iY = q?.from_code || "—";
  let iM = q?.to_code || "—";
  let iP = q?.travel_class || "—";
  let ih = f(q?.journey_date);
  let iH = f(new Date().toISOString().slice(0, 10));
  let is = u(J);
  let iL = is.slice(-4);
  let il = is.slice(0, -4);
  let iB = Y("BINGO ORIGINAL");
  return <div className={("pnr-shell " + iI).trim()} style={{
    "--wm-mask": iB
  }}><header className="pnr-header drag-region"><div className="pnr-brand"><img src="./assets/img/logo.png" alt="Bingo" className="pnr-logo" /><div className="pnr-brand-text"><div className="pnr-brand-title">BINGO</div><div className="pnr-brand-subtitle">{W === "app" ? "App" : "Web"} Success by <span className="pnr-brand-accent">Bingo</span></div></div></div><div className="pnr-success-pill"><span className="material-icons">check_circle</span>SUCCESS</div><button className="pnr-close no-drag" title="Close" onClick={() => window.api.pnr.close()}><span className="material-icons">close</span></button><div className="pnr-header-wave" /></header><div className="pnr-name-row"><span className="pnr-name-dots">·.·</span><h1 className="pnr-ticket-name">{W === "app" && i9 ? "Direct App" : l(W)} · P {iz}{i6 && <span className="pnr-pair-mark"> | PA{i5}</span>}</h1><span className="pnr-name-dots">·.·</span></div><div className="pnr-info"><span className="pnr-info-cell">{iY}</span><span className="pnr-info-arrow">→</span><span className="pnr-info-cell pnr-info-accent">{iM}</span><span className="pnr-info-sep" /><span className="pnr-info-cell">{ib}</span><span className="pnr-info-sep" /><span className="pnr-info-cell">{iP}</span><span className="pnr-info-sep" /><span className="pnr-info-cell">{ih}</span></div><div className="pnr-booked-row"><span className="pnr-spark">·.·</span><div className="pnr-booked-pill"><span className="material-icons">confirmation_number</span>BOOKED</div>{ii && <div className="pnr-booked-pill pnr-booked-pill-slotip" onClick={() => window.api.openExternal("https://proxy-india.com/")} title="proxy-india.com"><span className="material-icons">router</span>SLOT IP</div>}<span className="pnr-spark">·.·</span></div><div className="pnr-ticket"><div className="pnr-ticket-label"><span className="pnr-ticket-line" /><span className="pnr-ticket-dot" /><span className="pnr-ticket-label-text">PNR</span><span className="pnr-ticket-dot" /><span className="pnr-ticket-line" /></div><div className="pnr-ticket-value">{il && <span className="pnr-bullets">{il}</span>}<span className="pnr-digits">{iL}</span></div></div>{iU && <div className="pnr-train-row"><span className="pnr-train-line" /><span className="pnr-train-dot" /><span className="material-icons pnr-train-icon">train</span><span className="pnr-train-name">{iU}</span><span className="pnr-train-dot" /><span className="pnr-train-line" /></div>}{W !== "app" && <div className="pnr-notoken-row"><span className="pnr-notoken"><span className="material-icons">bolt</span><b>Direct Booking</b> · <b>No Token Needed</b></span></div>}<div className="pnr-version-stamp">v7.0.2</div><footer className="pnr-footer"><div className="pnr-pay-cell"><div className="pnr-pay-icon"><span className="material-icons">smartphone</span></div><div><div className="pnr-pay-title">{[i0 && "IP", i1 && "D", i2 && "A", M(i3 || "PhonePe QR")].filter(Boolean).join(" | ")}</div><div className="pnr-pay-sub">Scan & Pay</div></div></div><div className="pnr-qr-cell">{i4 ? <img src={"data:image/png;base64," + i4} alt="QR" className="pnr-qr-img" /> : <div className="pnr-qr-placeholder" />}<div className="pnr-qr-text"><div className="pnr-qr-title">Scan to pay</div><div className="pnr-qr-sub">using PhonePe</div></div></div><div className="pnr-time-cell"><div className="pnr-pay-icon pnr-pay-icon-time"><span className="material-icons">schedule</span></div><div><div className="pnr-time-value">{ij}</div><div className="pnr-time-sub">{iH}</div></div></div>{Z != null && <div className="pnr-amount-stamp">₹{Z}</div>}</footer></div>;
}
(0, s.createRoot)(document.getElementById("root")).render(<_Component />);