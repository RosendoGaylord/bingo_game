import { t as I } from "./jsx-runtime-Dt23C2TC.js";
import { d as b, o as U, r, t as Y } from "./utils-BuJuS_Iz.js";
var a = I();
function o(M) {
  return String(M).padStart(2, "0");
}
function s(M) {
  if (!M) {
    return "";
  }
  let P = new Date(M);
  if (Number.isNaN(P.getTime())) {
    return "";
  }
  let h = Y(P);
  return o(h.getHours()) + ":" + o(h.getMinutes()) + ":" + o(h.getSeconds());
}
function c(M) {
  let P = String(M || "").toUpperCase();
  if (["SL", "3A", "2A", "1A", "3E"].includes(P)) {
    return "bed";
  } else if (["2S", "CC", "EC"].includes(P)) {
    return "chair";
  } else {
    return "event_seat";
  }
}
function l(M) {
  let P = String(M || "");
  if (P) {
    if (P.length <= 4) {
      return P;
    } else {
      return "*".repeat(P.length - 4) + P.slice(-4);
    }
  } else {
    return "";
  }
}
function u(M) {
  if (M === "nb") {
    return "Ghost";
  } else if (M === "web2") {
    return "WEB 2 DIRECT LOGIN";
  } else if (M === "web3") {
    return "WEB 3 DIRECT LOGIN";
  } else if (M === "web4" || M === "cf") {
    return "WEB 4 DIRECT LOGIN";
  } else if (M === "web5") {
    return "WEB 5 DIRECT LOGIN";
  } else if (M === "web7") {
    return "WEB 7 DIRECT LOGIN";
  } else if (M === "web6") {
    return "WEB 6 DIRECT LOGIN";
  } else if (M === "direct_app") {
    return "App Phone";
  } else if (M === "app_backend") {
    return "App Premium";
  } else if (M === "app_android") {
    return "Android";
  } else if (M === "disha") {
    return "Disha";
  } else {
    return "WEB 1 DIRECT LOGIN";
  }
}
function d({
  booked: M,
  ticket: P,
  paired: H = !1,
  slot: L = 1,
  onClose: B = null,
  inline: E = !1,
  variant: Q = null
}) {
  let D = Q === "pnr-ai";
  if (!M) {
    return null;
  }
  let w = l(M.pnr).length > 4 ? "**" : "";
  let G = D ? "mini-booked-theme-pnrai" : M.method === "web2" ? "mini-booked-theme-web2" : M.method === "web" ? "mini-booked-theme-web" : M.method === "web4" || M.method === "cf" ? "mini-booked-theme-web4" : M.method === "web5" ? "mini-booked-theme-web5" : M.method === "web7" ? "mini-booked-theme-web7" : M.method === "web6" ? M.browser === "chrome" ? "mini-booked-theme-web" : M.browser === "chromium" ? "mini-booked-theme-web6-chromium" : M.browser === "vivaldi" ? "mini-booked-theme-web6-vivaldi" : "mini-booked-theme-web6" : M.method === "nb" ? "mini-booked-theme-nb" : M.method === "app" ? M.backend ? "mini-booked-theme-appbackend" : M.lite ? "mini-booked-theme-applite" : M.railone ? "mini-booked-theme-railone" : M.direct ? "mini-booked-theme-appdirect" : "mini-booked-theme-app" : M.method === "disha" ? "mini-booked-theme-disha" : "";
  let k = !D && (M.method === "nb" || M.backend || M.lite || M.railone);
  let X = !!M.slotIp;
  let T = (P?.passengers || []).filter(q => q && q.name).length || 1;
  let V = b("BINGO ORIGINAL", {
    w: 100,
    h: 46,
    font: 9,
    ls: 0.2
  });
  return <div className={("mini-booked " + G + (M.ptr ? " mini-booked-fast" : "") + (E ? " mini-booked-inline" : "")).trim()} style={{
    "--wm-mask": V
  }}><span className="mini-booked-cracker mini-booked-cracker-bl material-icons">auto_awesome</span><span className="mini-booked-cracker mini-booked-cracker-br material-icons">auto_awesome</span><header className="mini-booked-bar"><img src="./assets/img/logo.png" alt="Bingo" className="mini-booked-bar-logo" /><span className="mini-booked-bar-titlewrap"><span className="mini-booked-bar-title">BINGO</span><span className="mini-booked-bar-version">v7.0.2</span></span><span className="mini-booked-bar-pill"><span className="material-icons">check_circle</span>SUCCESS</span>{B && <button className="mini-booked-close no-drag" title="Close" onClick={B}><span className="material-icons">close</span></button>}</header><div className="mini-booked-name-row"><span className="mini-booked-spark">·.·</span><span className="mini-booked-name">{M.ptr && <span className="material-icons mini-booked-fast-icon">bolt</span>}{D ? "PNR AI" : M.method === "app" ? M.backend ? "APP PREMIUM" : M.lite ? "APP LITE" : M.railone ? "RAILONE" : M.direct ? "APP PHONE" : "APP TOKEN" : u(M.method).toUpperCase()} · P {T}{M.ptr && <span className="material-icons mini-booked-fast-icon">bolt</span>}{H && <span className="mini-booked-pair"> | PA{L}</span>}</span><span className="mini-booked-spark">·.·</span></div><div className="mini-booked-info"><span>{P?.from_code || "-"}</span><span className="mini-booked-arrow">→</span><span className="mini-booked-blue">{P?.to_code || "-"}</span><span className="mini-booked-sep" /><span>{P?.train_number || "-"}</span><span className="mini-booked-sep" /><span className="mini-booked-class"><span className="material-icons">{c(P?.travel_class)}</span>{P?.travel_class || "-"}</span><span className="mini-booked-sep" /><span className="mini-booked-quota">{P?.quota || "-"}</span><span className="mini-booked-sep" /><span className="mini-booked-date" title="Date of journey"><span className="material-icons">event</span>{r(P?.journey_date) || "-"}</span></div><div className={"mini-booked-pill-row" + (X ? " has-slotip" : "")}><span className="mini-booked-spark">·.·</span>{D && <span className="mini-booked-pill mini-booked-pill-premium mini-booked-pill-ai"><span className="material-icons">smart_toy</span>AI</span>}{k && <span className="mini-booked-pill mini-booked-pill-premium"><svg className="mini-booked-crown" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.5l4.6 3.7L12 4l4.4 7.2L21 7.5l-1.9 10.3H4.9L3 7.5z" /><rect x="4.9" y="19" width="14.2" height="2.2" rx="0.6" /></svg>PREMIUM</span>}<span className="mini-booked-pill"><span className="material-icons">confirmation_number</span>BOOKED</span>{X && <span className="mini-booked-pill mini-booked-pill-slotip" {...M.lite || M.railone ? {} : {
        onClick: () => window.api.openExternal("https://proxy-india.com/"),
        title: "proxy-india.com"
      }}>SLOT IP</span>}<span className="mini-booked-spark">·.·</span></div><div className="mini-booked-ticket"><div className="mini-booked-pnr-label">PNR</div><div className="mini-booked-pnr-value">{w && <span className="mini-booked-bullets">{w}</span>}<span className="mini-booked-digits">XXXX</span></div></div>{M.booking?.trainName && !/not\s*available/i.test(M.booking.trainName) && <div className="mini-booked-train"><span className="material-icons">train</span>{M.booking.trainName}</div>}{(D || M.method !== "app" || M.backend || M.lite || M.railone) && <div className="mini-booked-notoken"><span className="material-icons">{D ? "smart_toy" : "bolt"}</span><b>{D ? "Booked by PNR AI" : M.method === "nb" || M.backend ? "Premium Booking" : "Direct Booking"}</b> · <b>No Token Needed</b></div>}<div className="mini-booked-footer"><span className="mini-booked-fee">{M.amount == null ? "" : "₹" + Number(M.amount).toFixed(2)}</span><span className="mini-booked-pay">{[M.ipMode && "IP", M.dMode && "D", M.aMode && "A", M.ptr && "FAST MODE", U(M.paymentMethod || "PhonePe")].filter(Boolean).join(" | ")}</span><span className="mini-booked-clock"><span className="material-icons">schedule</span>{s(M.bookedAt)}</span></div></div>;
}
export { d as t };