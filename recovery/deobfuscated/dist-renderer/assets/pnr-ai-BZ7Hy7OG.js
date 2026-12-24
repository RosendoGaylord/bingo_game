import { n as I, r as U, t as Y } from "./jsx-runtime-Dt23C2TC.js";
import { t as M } from "./community-B9iTvd_q.js";
import { t as P } from "./BookedCard-BtOvIgqB.js";
import { t as H } from "./DailyPassModal-D7l8B_YR.js";
var o = U();
var s = I();
var c = Y();
var l = "Hi, I'm PNR AI 👋 - ask me anything about Tatkal timing, quotas, classes or fares. Or just describe a booking (e.g. \"Chhapra to New Delhi tomorrow, SL tatkal, Ravi 34 M\") and I'll fill in the ticket with you.";
var u = ["SL", "3A", "2A", "1A", "3E", "CC", "EC", "2S", "FC"];
var d = [["TQ", "Tatkal"], ["PT", "Premium Tatkal"], ["GN", "General"], ["LD", "Ladies"], ["SS", "Lower / Sr. Citizen"]];
var f = [{
  cmd: "/newform",
  aliases: ["/new"],
  label: "New form - create a ticket",
  run: "new-form"
}, {
  cmd: "/book-saved",
  label: "Book a saved ticket (premium)",
  run: "book-saved"
}, {
  cmd: "/clear",
  label: "Clear the chat",
  run: "clear"
}, {
  cmd: "/help",
  label: "What can PNR AI do?",
  run: "help"
}];
var p = {
  pnr: "2459129736",
  amount: 31.8,
  method: "app",
  backend: !0,
  direct: !1,
  android: !1,
  paymentMethod: "IPAYQR",
  bookedAt: new Date().toISOString(),
  slotIp: !1,
  ptr: !1,
  booking: {
    trainName: "VISWABHARTI PSG"
  },
  ticketName: "bwn_khana_rajan"
};
var ee = {
  from_code: "BWN",
  to_code: "KAN",
  train_number: "53047",
  travel_class: "2S",
  quota: "TQ",
  journey_date: "2026-11-30",
  passengers: [{
    name: "Rajan",
    age: 32,
    gender: "M"
  }]
};
var m = [{
  label: "New form",
  action: "new-form"
}, {
  label: "New ID",
  action: "add-id"
}];
var te = "I can help three ways:\n• Chat - ask about Tatkal timing, quotas, classes, fares or payment.\n• New form - tap New form (or type /newform), then enter your booking details and I'll fill in the ticket and save it.\n• Describe a booking - e.g. \"Chhapra to New Delhi tomorrow, SL tatkal, Ravi 34 M\" and I'll fill it in.\n\nType \"/\" to see commands.";
var h = null;
async function ne() {
  if (h) {
    return h;
  }
  try {
    h = ((await (await fetch("./data/stations.json")).json()) || []).filter(L => L && L.code && L.name).map(L => ({
      code: String(L.code).toUpperCase(),
      name: String(L.name),
      up: String(L.name).toUpperCase()
    }));
  } catch {
    h = [];
  }
  return h;
}
function re(L, B, Q = 6) {
  let G = String(B || "").trim().toUpperCase();
  if (!G) {
    return [];
  }
  let k = [];
  let X = [];
  let V = [];
  let q = [];
  for (let J of L) {
    if (J.code === G || J.up === G) {
      k.push(J);
    } else if (J.code.startsWith(G)) {
      X.push(J);
    } else if (J.up.startsWith(G)) {
      V.push(J);
    } else if ((J.code + " " + J.up).includes(G)) {
      q.push(J);
    }
  }
  return [...k, ...X, ...V, ...q].slice(0, Q);
}
function ie(L, B, Q = 6) {
  let G = String(B || "").toUpperCase().replace(/[^A-Z]/g, "");
  if (G.length < 3) {
    return [];
  }
  let k = [];
  for (let X of L) {
    let V = X.up.replace(/[^A-Z]/g, "");
    if (!V || V[0] !== G[0]) {
      continue;
    }
    let q = 0;
    let J = 0;
    let F = !0;
    for (let R = 0; R < G.length; R++) {
      let K = V.indexOf(G[R], q);
      if (K < 0) {
        F = !1;
        break;
      }
      q = K + 1;
      J = K;
    }
    if (!F) {
      continue;
    }
    let N = X.up.split(/[^A-Z]+/)[0] || "";
    k.push({
      s: X,
      score: J + 1 - G.length + (J < N.length ? 0 : 5) + V.length * 0.02
    });
  }
  return k.sort((Z, A) => Z.score - A.score).slice(0, Q).map(Z => Z.s);
}
async function ae(L) {
  let B = await ne();
  let Q = String(L || "").trim().toUpperCase();
  let G = re(B, L, 6);
  let k = G.find(X => X.code === Q || X.up === Q);
  if (k) {
    return {
      resolved: {
        code: k.code,
        name: k.name
      }
    };
  } else if (G.length === 1) {
    return {
      resolved: {
        code: G[0].code,
        name: G[0].name
      }
    };
  } else if (G.length === 0) {
    return {
      none: true
    };
  } else {
    return {
      candidates: G.map(X => ({
        code: X.code,
        name: X.name
      }))
    };
  }
}
function oe() {
  return g(new Date());
}
function g(L) {
  return L.getFullYear() + "-" + String(L.getMonth() + 1).padStart(2, "0") + "-" + String(L.getDate()).padStart(2, "0");
}
function _(L) {
  let B = new Date();
  B.setDate(B.getDate() + L);
  return g(B);
}
function se(L, B) {
  let Q = /\b(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})\b/.exec(String(B || ""));
  let G = Q ? _e(Q[0]) : null;
  if (G) {
    return {
      ...(L || {}),
      date: G
    };
  } else {
    return L;
  }
}
function ce(L) {
  let B = String(L || "").trim();
  if (!B) {
    return null;
  }
  let Q = [];
  let G = B.replace(/^[a-z0-9]+:\/\//i, "");
  let k = G.lastIndexOf("@");
  if (k > 0) {
    let [F, ...N] = G.slice(0, k).split(":");
    let [R, K] = G.slice(k + 1).split(":");
    return {
      host: (R || "").trim(),
      port: (K || "").trim(),
      username: (F || "").trim(),
      password: N.join(":")
    };
  }
  for (let Z = 0; Z < 3; Z++) {
    let A = G.indexOf(":");
    if (A === -1) {
      Q.push(G);
      G = "";
      break;
    }
    Q.push(G.slice(0, A));
    G = G.slice(A + 1);
  }
  if (G) {
    Q.push(G);
  }
  let [X, V, q = "", J = ""] = Q;
  return {
    host: (X || "").trim(),
    port: (V || "").trim(),
    username: q.trim(),
    password: J
  };
}
var le = ["PHONEPEQR", "RAZORPAYQR", "RAZORPAYUPI", "PAYTMQR", "PAYTMUPI", "IPPAYUPI", "IPAYQR"];
var v = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function ue(L) {
  if (/^[01]{7}$/.test(String(L || ""))) {
    return v.filter((B, Q) => String(L)[Q] === "1");
  } else {
    return null;
  }
}
var de = [["web", "Web 1 (Chrome)"], ["web2", "Web 2 (Edge)"], ["web3", "Web 3 (Brave)"], ["web4", "Web 4 (Firefox)"], ["web5", "Web 5 (Opera)"], ["web6", "Web 6 (Comet)"], ["web7", "Web 7 (Opera GX)"], ["app", "App Token"], ["direct_app", "App Phone"], ["nb", "Ghost (no browser)"], ["app_backend", "App Premium"], ["app_android", "Android"], ["disha", "TLS"]];
var fe = {
  chrome: "Chrome (Web)",
  edge: "Edge (Web 2)",
  brave: "Brave (Web 3)",
  opera: "Opera (Web 5)",
  comet: "Comet (Web 6)"
};
function pe(L, B) {
  let Q = fe[L];
  let G = L === "brave" ? " Any open Brave booking windows will close (Web 3 restarts automatically)." : L === "opera" ? " Any open Opera booking windows will close (Web 5 restarts automatically)." : L === "comet" ? " Any open Comet booking windows will close (Web 6 re-launches on the next booking). Google Chrome is NOT affected." : L === "edge" ? " This CLOSES all open Edge windows." : "";
  let k = L === "edge";
  if (B === "profile") {
    return {
      title: "Clean " + Q + " profile?",
      yes: "Delete profile",
      detail: "This deletes the whole " + Q + " " + (k ? "User Data (ALL Edge profiles - bookmarks, passwords, logins)" : "booking profile - your saved login is removed") + ", so the next booking starts cold (fresh login + warmup). Only do this if clearing the cache didn't help." + G
    };
  } else {
    return {
      title: "Clean " + Q + " cache?",
      yes: "Clear cache",
      detail: (k ? "This clears ALL Edge browsing data - cache, history AND cookies/site storage. Use this to fix the \"client IP / 510\" block (it wipes the poisoned Akamai _abck). You'll be logged out of sites in Edge." : "This clears cached data and history to fix stale pages and free space. Your saved login is kept - safe to use if a page looks stale.") + G
    };
  }
}
var y = ["1A", "2A", "3A", "3E", "CC", "EC"];
function me(L) {
  if (y.includes(String(L || "").toUpperCase())) {
    return "10:00";
  } else {
    return "11:00";
  }
}
function he(L, B) {
  let Q = new Date(L + "T00:00:00");
  Q.setDate(Q.getDate() + B);
  return Q.getFullYear() + "-" + String(Q.getMonth() + 1).padStart(2, "0") + "-" + String(Q.getDate()).padStart(2, "0");
}
function ge(L) {
  let B = String(L || "").toUpperCase();
  return B === "" || B === "TQ" || B === "PT";
}
function b(L) {
  if (ge(L)) {
    return _(1);
  } else {
    return oe();
  }
}
function _e(L) {
  let B = String(L || "").trim();
  let Q;
  if (Q = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(B)) {
    return Q[1] + "-" + String(Q[2]).padStart(2, "0") + "-" + String(Q[3]).padStart(2, "0");
  }
  if (Q = /^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})$/.exec(B)) {
    let [, G, k, X] = Q;
    if (X.length === 2) {
      X = "20" + X;
    }
    return X + "-" + String(k).padStart(2, "0") + "-" + String(G).padStart(2, "0");
  }
  return null;
}
var x = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function S(L) {
  let B = /^(\d{4})-(\d{2})-(\d{2})$/.exec(L || "");
  if (B) {
    return B[3] + " " + x[B[2] - 1] + " " + B[1];
  } else {
    return L;
  }
}
function C(L) {
  let B = /^(\d{4})-(\d{2})-(\d{2})$/.exec(L || "");
  if (B) {
    return B[3] + "-" + x[B[2] - 1];
  } else {
    return L;
  }
}
function ve(L) {
  let B = String(L || "").trim().toUpperCase();
  if (B === "F" || B === "FEMALE") {
    return "F";
  } else if (B === "T" || B === "TG" || B === "O" || B === "TRANS") {
    return "T";
  } else {
    return "M";
  }
}
function w(L) {
  if (L && L.label) {
    return L.label;
  } else {
    return [L && L.gateway, L && L.upi_id].filter(Boolean).join(" · ") || (L && L.kind ? String(L.kind).toUpperCase() : "Bank #" + (L && L.id));
  }
}
function ye(L, B) {
  if (!B) {
    return !1;
  }
  let Q = {
    paytm: "paytm",
    razorpay: "razorpay",
    ipay: "ipay",
    freecharge: "freecharge",
    ewallet: "wallet"
  }[String(B).toLowerCase()] || String(B).toLowerCase();
  return ((L.gateway || "") + " " + (L.kind || "") + " " + (L.label || "") + " " + (L.upi_id || "")).toLowerCase().includes(Q);
}
function be() {
  let L = "6789"[Math.floor(Math.random() * 4)];
  let B = "";
  for (let G = 0; G < 9; G++) {
    B += Math.floor(Math.random() * 10);
  }
  let Q = L + B;
  if (/^(\d)\1{9}$/.test(Q)) {
    Q = L + (L === "9" ? "8" : "9") + B.slice(1);
  }
  return Q;
}
function xe(L) {
  let B = String(L).trim().toLowerCase().replace(/[.!?]+$/, "");
  return /^(book|book\s+(a\s+)?ticket|start\s+(a\s+)?booking|new\s+(booking|ticket|form)|newform|i\s+want\s+to\s+book|make\s+(a\s+)?booking|create\s+(a\s+)?(ticket|booking)|book\s+now)$/.test(B);
}
function Se(L) {
  return /\?/.test(L) || /^\s*(how|what|why|when|where|which|who|can|could|would|is|are|do|does|should|tell me|explain)\b/i.test(L);
}
function Ce(L) {
  if (Se(L)) {
    return !1;
  }
  let B = " " + String(L).toLowerCase() + " ";
  return [/\b\d{5}\b/.test(B), /\b(1a|2a|3a|3e|sl|2s|cc|ec|fc|[123]\s?ac)\b/.test(B), /\b\d{1,2}[-/.]\d{1,2}([-/.]\d{2,4})?\b|tomorrow|tonight|day after/.test(B), /\b\d{1,3}\s*[-/ ]?\s*[mft]\b/.test(B), /\s(to|->|→)\s/.test(B) || /\bfrom\s+[a-z]+.*\bto\b/.test(B), /tatkal|\btrain\b|\bticket\b|\bbook\b|quota/.test(B)].filter(Boolean).length >= 2;
}
function we(L) {
  return Array.isArray(L.pax) && L.pax.length >= 1 && L.pax.every(B => B && B.name && String(B.age).trim());
}
function Te(L) {
  let B = [];
  if (L.from_code || L.to_code) {
    B.push((L.from_code || "?") + "→" + (L.to_code || "?"));
  }
  if (L.travel_class) {
    B.push(L.travel_class);
  }
  if (L.quota) {
    B.push(L.quota);
  }
  if (L.date) {
    B.push(C(L.date));
  }
  if (L.train_number) {
    B.push("#" + L.train_number);
  }
  if (L.pax && L.pax.length) {
    B.push(L.pax.map(Q => String(Q.name || "").split(/\s+/)[0] + " " + (Q.age || "") + (Q.gender || "")).join(", "));
  }
  return B.join(" · ");
}
var Ee = {
  launching: "Booking your ticket...",
  captured: "Logging in...",
  searching: "Finding your train...",
  "fetching-fare": "Checking availability...",
  "fare-result": "Checking availability...",
  "boarding-check": "Checking availability...",
  "submitting-passengers": "Reserving your seat...",
  "submitting-captcha": "Reserving your seat...",
  "addon-result": "Reserving your seat...",
  "payment-init": "Processing payment...",
  "bank-response": "Waiting for your payment..."
};
function T(L) {
  let B = String(L || "").slice(0, 10);
  let Q = /^(\d{4})-(\d{2})-(\d{2})$/.exec(B);
  if (Q) {
    return Q[3] + "-" + Q[2] + "-" + Q[1];
  } else {
    return B;
  }
}
function E(L) {
  let B = [];
  let Q = /\*\*([^*\n]+)\*\*|`([^`\n]+)`/g;
  let G = 0;
  let k;
  let X = 0;
  let V = String(L || "");
  while ((k = Q.exec(V)) !== null) {
    if (k.index > G) {
      B.push(V.slice(G, k.index));
    }
    B.push(k[1] == null ? <code className="ai-code" key={X++}>{k[2]}</code> : <b key={X++}>{k[1]}</b>);
    G = k.index + k[0].length;
  }
  if (G < V.length) {
    B.push(V.slice(G));
  }
  return B;
}
function De({
  text: L,
  variant: B,
  animate: Q,
  listRef: G,
  onDone: k
}) {
  let X = String(L ?? "");
  let [V, q] = (0, o.useState)(Q ? "" : X);
  (0, o.useEffect)(() => {
    if (!Q) {
      q(X);
      if (k) {
        k();
      }
      return;
    }
    let F = 0;
    let N = Math.max(1, Math.ceil(X.length / 50));
    let R = setInterval(() => {
      F = Math.min(X.length, F + N);
      q(X.slice(0, F));
      let K = G && G.current;
      if (K) {
        K.scrollTop = K.scrollHeight;
      }
      if (F >= X.length) {
        clearInterval(R);
        if (k) {
          k();
        }
      }
    }, 16);
    return () => clearInterval(R);
  }, [X, Q]);
  let J = Q && V.length < X.length;
  return <div className={("ai-bubble " + (B === "info" ? "is-info" : "") + " " + (B === "error" ? "is-error" : "") + " " + (J ? "is-typing" : "")).trim()}>{E(V)}{J && <span className="ai-caret" />}</div>;
}
function D(L) {
  let B = String(L || "").toUpperCase();
  if (B) {
    if (/RAC/.test(B)) {
      return "rac";
    } else if (/WL|REGRET|NOT\s*AVAIL|NO\s*ROOM|CHART/.test(B)) {
      return "wl";
    } else if (/AVAIL|AVBL/.test(B)) {
      return "avail";
    } else {
      return "unknown";
    }
  } else {
    return "unknown";
  }
}
function Oe({
  avail: L
}) {
  let B = L || {};
  let Q = B.status || "unknown";
  let G = Q === "avail" ? "Available" : Q === "rac" ? "RAC" : Q === "wl" ? "Waitlist / Regret" : "Checked";
  return <div className={"ai-avail is-" + Q}><div className="ai-avail-top"><span className="material-icons ai-avail-ico">event_seat</span><div className="ai-avail-head"><div className="ai-avail-train">{B.train}{B.name ? " - " + B.name : ""}</div><div className="ai-avail-meta">{B.from} → {B.to} · {B.cls}/{B.quota}{B.date ? " · " + T(B.date) : ""}</div></div></div><div className="ai-avail-row"><span className="ai-avail-word">{G}</span><span className="ai-avail-badge">{B.label}</span>{B.fare != null && <span className="ai-avail-fare">₹{B.fare}</span>}</div></div>;
}
function _Component({
  mode: L,
  username: B,
  mobile: Q,
  onSave: G,
  onCancel: k
}) {
  let [X, V] = (0, o.useState)(B || "");
  let [q, J] = (0, o.useState)("");
  let [F, N] = (0, o.useState)(Q || "");
  let [R, K] = (0, o.useState)(!1);
  let Z = L === "add";
  let A = (!Z || X.trim()) && q.length > 0;
  return <div className="ai-secret">{Z && <input className="ai-secret-in" placeholder="IRCTC username" value={X} onChange={O => V(O.target.value)} autoFocus={!0} />}<div className="ai-secret-pw"><input className="ai-secret-in" type={R ? "text" : "password"} placeholder={Z ? "Password" : "New password"} value={q} onChange={O => J(O.target.value)} autoFocus={!Z} onKeyDown={O => {
        if (O.key === "Enter" && A) {
          G({
            username: X,
            password: q,
            mobile: F
          });
        }
      }} /><button type="button" className="ai-secret-eye" title={R ? "Hide" : "Show"} onClick={() => K(O => !O)}><span className="material-icons">{R ? "visibility_off" : "visibility"}</span></button></div>{Z && <input className="ai-secret-in" placeholder="Mobile (optional)" value={F} onChange={O => N(O.target.value)} />}<div className="ai-secret-note"><span className="material-icons">lock</span>Saved on this PC only - the password is not sent to the AI.</div><div className="ai-secret-btns"><button type="button" className="ai-secret-save" disabled={!A} onClick={() => G({
        username: X,
        password: q,
        mobile: F
      })}>{Z ? "Save IRCTC ID" : "Update password"}</button><button type="button" className="ai-secret-cancel" onClick={k}>Cancel</button></div></div>;
}
function Ae({
  t: L
}) {
  let B = L || {};
  let Q = [["Route", (B.from || "?") + " → " + (B.to || "?")], ["Date", B.date ? T(B.date) : "-"], ["Train", B.train || "-"], ["Class / Quota", (B.class || "-") + " / " + (B.quota || "-")], ["Passengers", (B.passengers || []).map(G => G.name + " " + G.age + (G.gender || "")).join(", ") || "-"], ["IRCTC ID", B.irctc_account || "-"], ["Payment", B.payment || "-"], ["IP", B.ip || "Home IP"]];
  return <div className="ai-tkt"><div className="ai-tkt-head"><span className="material-icons">confirmation_number</span>{B.name || "Ticket"}</div>{Q.map(([G, k]) => <div className="ai-tkt-row" key={G}><span className="ai-tkt-k">{G}</span><span className="ai-tkt-v">{k}</span></div>)}</div>;
}
function je(L) {
  let B = Math.max(0, Math.ceil(Number(L) / 1000));
  return Math.floor(B / 60) + ":" + String(B % 60).padStart(2, "0");
}
function Me(L) {
  let B = String(L || "").trim();
  if (B) {
    B = B.replace(/app[\s-]*premium/gi, "PNR AI").replace(/app[\s-]*backend/gi, "PNR AI").replace(/\bbackend\b/gi, "PNR AI").replace(/\bpremium\b/gi, "PNR AI").replace(/\bserver\b/gi, "service");
    return B;
  } else {
    return "Something went wrong with the booking. Please try again.";
  }
}
function Ne(L, B) {
  if (!Array.isArray(L) || !L.length) {
    return null;
  }
  let Q = String(B || "").trim().toLowerCase();
  if (!Q) {
    return null;
  }
  let G = Q.replace(/\D/g, "");
  let k = V => String(V || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  let X = [];
  for (let V of L) {
    let q = String(V.label || "").toLowerCase();
    let J = V.value;
    let F = q === Q;
    if (!F && typeof J == "string" && J.toLowerCase() === Q) {
      F = true;
    }
    if (!F && J && typeof J == "object" && (J.code && String(J.code).toLowerCase() === Q || J.number && (String(J.number) === G || String(J.number).toLowerCase() === Q) || J.username && String(J.username).toLowerCase() === Q)) {
      F = true;
    }
    if (F) {
      return V;
    }
    if (q.includes(Q) || Q.length >= 2 && k(q).includes(k(Q))) {
      X.push(V);
    }
  }
  if (X.length === 1) {
    return X[0];
  }
  if (G) {
    let N = L.filter(R => R.value && R.value.number && String(R.value.number).startsWith(G));
    if (N.length === 1) {
      return N[0];
    }
  }
  return null;
}
function Pe({
  initial: L,
  onDone: B
}) {
  let [Q, G] = (0, o.useState)(Array.isArray(L) ? L.filter(R => R && R.name && String(R.age).trim()).map(R => ({
    name: String(R.name).trim(),
    age: String(R.age).trim(),
    gender: ve(R.gender)
  })) : []);
  let [k, X] = (0, o.useState)(() => {
    let R = Array.isArray(L) && L.find(K => K && K.name && !String(K.age || "").trim());
    if (R) {
      return String(R.name);
    } else {
      return "";
    }
  });
  let [V, q] = (0, o.useState)("");
  let [J, F] = (0, o.useState)("M");
  let N = () => {
    let R = k.trim();
    let K = String(V).trim();
    if (!!R && !!K) {
      G(Z => [...Z, {
        name: R,
        age: K,
        gender: J
      }]);
      X("");
      q("");
      F("M");
    }
  };
  return <div className="ai-pax">{Q.length > 0 && <div className="ai-pax-list">{Q.map((R, K) => <span className="ai-pax-tag" key={K}>{R.name} · {R.age} · {R.gender}<button onClick={() => G(Z => Z.filter((A, O) => O !== K))} title="Remove">×</button></span>)}</div>}<div className="ai-pax-form"><input className="ai-pax-name" placeholder="Name" value={k} onChange={R => X(R.target.value)} onKeyDown={R => {
        if (R.key === "Enter") {
          N();
        }
      }} /><input className="ai-pax-age" type="number" min="1" max="120" placeholder="Age" value={V} onChange={R => q(R.target.value)} onKeyDown={R => {
        if (R.key === "Enter") {
          N();
        }
      }} /><div className="ai-pax-gender">{["M", "F", "T"].map(R => <button className={J === R ? "on" : ""} onClick={() => F(R)} key={R}>{R}</button>)}</div><button className="ai-pax-add" onClick={N} disabled={!k.trim() || !String(V).trim()}>+ Add</button></div><button className="ai-pax-done" disabled={!Q.length} onClick={() => B(Q)}>Done ({Q.length})</button></div>;
}
function Fe({
  onSet: L,
  min: B
}) {
  let [Q, G] = (0, o.useState)("");
  return <div className="ai-datepick"><input type="date" min={B || oe()} value={Q} onChange={k => G(k.target.value)} /><button disabled={!Q} onClick={() => L(Q)}>Set</button></div>;
}
function Ie() {
  let [i0, i1] = (0, o.useState)([{
    role: "assistant",
    content: l,
    quick: m
  }]);
  let [i2, i3] = (0, o.useState)("");
  let [i4, i5] = (0, o.useState)(!1);
  let [i6, i7] = (0, o.useState)(null);
  let [i8, i9] = (0, o.useState)(!1);
  let [ii, ij] = (0, o.useState)("");
  let [iz, iI] = (0, o.useState)(!1);
  let [ib, id] = (0, o.useState)(!1);
  let [, iU] = (0, o.useState)(0);
  let iY = (0, o.useRef)(0);
  let [iM, iP] = (0, o.useState)(0);
  let [ih, iH] = (0, o.useState)(!1);
  let is = (0, o.useRef)(null);
  let iL = (0, o.useRef)(null);
  let il = (0, o.useRef)(null);
  let iB = (0, o.useRef)({
    active: !1,
    job: null,
    data: {},
    awaitText: null,
    awaitChip: null,
    awaitDetails: !1,
    booking: !1,
    off: null,
    sessionKey: null,
    ticketId: null,
    slot: 1,
    lastBrand: null,
    ticketName: null,
    awaitCaptcha: !1
  });
  (0, o.useEffect)(() => {
    let jZ = !0;
    window.api.pnrAi.credits().then(jr => {
      if (jZ && jr) {
        i7(jr);
        if (jr.enabled === false) {
          ij(jr.error || "AI is currently disabled.");
        }
      }
    }).catch(() => {});
    return () => {
      jZ = !1;
    };
  }, []);
  (0, o.useEffect)(() => {
    let jZ = is.current;
    if (jZ) {
      jZ.scrollTop = jZ.scrollHeight;
    }
  }, [i0, i4]);
  (0, o.useEffect)(() => {
    try {
      if (iL.current) {
        iL.current.focus();
      }
    } catch {}
  }, []);
  (0, o.useEffect)(() => () => {
    try {
      if (iB.current.off) {
        iB.current.off();
      }
    } catch {}
    try {
      if (il.current) {
        clearInterval(il.current);
      }
    } catch {}
  }, []);
  let iE = !!i6 && !!i6.is_premium;
  let io = i6 ? i6.remaining : null;
  let ic = iE || io === null ? "Unlimited" : Math.max(0, Number(io) || 0) + " left today";
  let iQ = jZ => {
    iB.current.recap ||= [];
    iB.current.recap.push(jZ);
  };
  let iD = () => {
    let jZ = iB.current && iB.current.recap || [];
    if (iB.current) {
      iB.current.recap = [];
    }
    if (jZ.length) {
      return jZ.join("\n");
    } else {
      return "";
    }
  };
  let iw = () => {
    let jZ = iD();
    if (jZ) {
      i1(jr => [...jr, {
        role: "assistant",
        content: jZ
      }]);
    }
  };
  let iG = (jZ, jr) => {
    iw();
    i1(jA => [...jA, {
      role: "assistant",
      content: jZ,
      variant: jr
    }]);
  };
  let ik = (jZ, jr, jA, jO) => {
    let jf = iD();
    let jm = jf ? jf + "\n\n" + jZ : jZ;
    i1(jW => [...jW, {
      role: "assistant",
      content: jm,
      step: jr,
      options: jA,
      widget: jO
    }]);
  };
  let iX = jZ => i1(jr => [...jr, {
    role: "user",
    content: jZ
  }]);
  let iv = (jZ, jr) => i1(jA => jA.map((jO, jf) => jf === jZ ? {
    ...jO,
    picked: jr
  } : jO));
  let iT = jZ => {
    if (jZ && jZ.remaining !== undefined) {
      i7(jr => ({
        ...(jr || {}),
        remaining: jZ.remaining
      }));
    }
  };
  let iV = () => {
    try {
      il.current &&= (clearInterval(il.current), null);
    } catch {}
    try {
      if (iB.current.off) {
        iB.current.off();
      }
    } catch {}
    iB.current = {
      active: !1,
      job: null,
      data: {},
      awaitText: null,
      awaitChip: null,
      awaitDetails: !1,
      booking: !1,
      off: null,
      sessionKey: null,
      ticketId: null,
      slot: 1,
      lastBrand: null,
      ticketName: null,
      awaitCaptcha: !1
    };
    iI(!1);
    id(!1);
    iU(jZ => jZ + 1);
  };
  let ia = () => iU(jZ => jZ + 1);
  let iq = (0, o.useRef)({
    active: !1,
    session: [],
    pendingAsk: null,
    saved: !1,
    chosen: {}
  });
  let iC = () => {
    iq.current = {
      active: !1,
      session: [],
      pendingAsk: null,
      saved: !1,
      chosen: {}
    };
    iI(!1);
    iB.current.data = {};
    ia();
  };
  let iJ = jZ => {
    let jr = iB.current.data ||= {};
    if (jZ.from) {
      jr.from_code = String(jZ.from).toUpperCase();
    }
    if (jZ.to) {
      jr.to_code = String(jZ.to).toUpperCase();
    }
    if (jZ.date) {
      jr.date = jZ.date;
    }
    if (jZ.class) {
      jr.travel_class = jZ.class;
    }
    if (jZ.quota) {
      jr.quota = jZ.quota;
    }
    if (jZ.train) {
      jr.train_number = String(jZ.train);
    }
    if (Array.isArray(jZ.passengers)) {
      jr.pax = jZ.passengers;
    }
    ia();
  };
  let iF = (jZ, jr) => {
    iq.current.pendingAsk = {
      id: jZ,
      kind: "ask"
    };
    let jA = jr.input || (Array.isArray(jr.options) && jr.options.length ? "choice" : "text");
    let jO = jA === "choice" && Array.isArray(jr.options) ? jr.options.slice(0, 16).map(jm => ({
      label: String(jm),
      value: String(jm)
    })) : null;
    let jf = jA === "date" ? "agent-date" : null;
    i1(jm => [...jm, {
      role: "assistant",
      content: String(jr.question || "Please continue:"),
      step: "agent",
      options: jO,
      widget: jf
    }]);
  };
  let iN = (jZ, jr, jA, jO, jf) => {
    iq.current.pendingAsk = {
      id: jZ,
      kind: jr,
      items: jA,
      ctx: jf || null
    };
    let jm = String(jO || (jr === "irctc" ? "Which IRCTC account should this ticket use?" : "Which payment method should this ticket use?"));
    i1(jW => [...jW, {
      role: "assistant",
      content: jm,
      step: "agent",
      options: jA.map((ju, jS) => ({
        label: ju.label,
        value: "__choice__:" + jS
      }))
    }]);
  };
  let iR = jZ => {
    let jr = -1;
    for (let jO = jZ.session.length - 1; jO >= 0; jO--) {
      if (jZ.session[jO].role === "assistant") {
        jr = jO;
        break;
      }
      if (jZ.session[jO].role === "user") {
        break;
      }
    }
    if (jr < 0) {
      return;
    }
    let jA = new Set(jZ.session.slice(jr + 1).filter(jf => jf.role === "tool").map(jf => jf.tool_call_id));
    (jZ.session[jr].tool_calls || []).forEach(jf => {
      if (!jA.has(jf.id)) {
        jZ.session.push({
          role: "tool",
          tool_call_id: jf.id,
          content: JSON.stringify({
            status: "interrupted by the user"
          })
        });
      }
    });
  };
  let ig = async jZ => {
    let jr = iq.current;
    if (!jr.active) {
      return;
    }
    let jA = jr.pendingAsk;
    jr.pendingAsk = null;
    if (jA && (jA.kind === "secret" || jA.kind === "premium")) {
      i1(jO => jO.map(jf => jf.step === "agent" && !jf.picked ? {
        ...jf,
        picked: "Skipped"
      } : jf));
      jr.session.push({
        role: "tool",
        tool_call_id: jA.id,
        content: JSON.stringify({
          cancelled: !0,
          note: "the user typed a message instead of filling the form"
        })
      });
      iR(jr);
      jr.typed = {};
      jr.session.push({
        role: "user",
        content: jZ
      });
      await j2();
      return;
    }
    if (jA && jA.kind !== "ask") {
      let jO = /^__choice__:(\d+)$/.exec(jZ);
      let jf = String(jZ).trim().toLowerCase();
      let jm = jO ? jA.items[Number(jO[1])] : jA.items.find(jW => jW.label.toLowerCase() === jf) || (jf.length >= 3 ? jA.items.find(jW => jW.label.toLowerCase().includes(jf)) : null);
      i1(jW => jW.map(ju => ju.step === "agent" && !ju.picked ? {
        ...ju,
        picked: jm ? jm.label : jZ
      } : ju));
      if (jm && jA.kind === "act") {
        let jW;
        if (jm.id === "yes") {
          try {
            jW = await jA.ctx.run();
          } catch (ju) {
            jW = {
              ok: !1,
              error: ju && ju.message || "failed"
            };
          }
        } else {
          jW = {
            cancelled: !0,
            note: "the user said no - nothing was changed"
          };
        }
        jr.session.push({
          role: "tool",
          tool_call_id: jA.id,
          content: JSON.stringify(jW)
        });
        iR(jr);
        await j2();
        return;
      }
      if (jm) {
        if (jA.kind !== "confirm") {
          jr.chosen[jA.kind] = jm.id;
        }
        if (jA.kind === "confirm" && jm.id === "yes") {
          jr.confirmed = {
            ticket_id: jA.ctx.ticket_id,
            version: jA.ctx.version
          };
        }
        let jS = jA.kind === "confirm" ? jm.id === "yes" ? {
          confirmed: !0,
          ticket_id: jA.ctx.ticket_id,
          note: "the user confirmed these exact details - call start_booking"
        } : {
          confirmed: !1,
          wants_change: !0,
          note: "ask the user what to change"
        } : jA.kind === "irctc" ? {
          id: jm.id,
          username: jm.label,
          chosen_by: "user"
        } : jA.kind === "train" ? {
          number: jm.id,
          name: jm.name,
          chosen_by: "user"
        } : jA.kind === "ip" ? {
          ip: jm.label,
          proxy_id: jm.id === "home" ? null : jm.id,
          chosen_by: "user"
        } : jA.kind === "item" ? {
          type: jA.ctx && jA.ctx.type,
          id: jm.id,
          name: jm.label.replace(/ · off$/, ""),
          chosen_by: "user"
        } : jA.kind === "saved" ? jm.id === "__new__" ? {
          create_new_form: !0,
          note: "the user wants to CREATE a new ticket form instead - ask for the details"
        } : {
          ticket_id: jm.id,
          ...(jm.tk || {}),
          chosen_by: "user"
        } : {
          id: jm.id,
          label: jm.label,
          chosen_by: "user"
        };
        if (jA.kind === "saved" && jm.id !== "__new__") {
          let jp = await ir(jm.id);
          if (jp) {
            Object.assign(jS, jp);
          }
        }
        if (jA.kind === "train") {
          iJ({
            train: jm.id
          });
          let z0 = jA.ctx || {};
          if (z0.from && z0.to && z0.date && z0.class) {
            let z1 = jr.form && jr.form.quota || "TQ";
            jS.availability = await j0({
              train: jm.id,
              from: z0.from,
              to: z0.to,
              date: z0.date,
              class: z0.class,
              quota: z1
            });
            jS.availability.checked_with = {
              class: z0.class,
              quota: z1
            };
          }
        }
        if (jA.kind === "ip") {
          jr.chosen.ip = jm.id === "home" ? null : jm.id;
        }
        jr.session.push({
          role: "tool",
          tool_call_id: jA.id,
          content: JSON.stringify(jS)
        });
        iR(jr);
        await j2();
        return;
      }
      jr.session.push({
        role: "tool",
        tool_call_id: jA.id,
        content: JSON.stringify({
          no_choice: !0
        })
      });
      iR(jr);
      jr.typed = {};
      jr.session.push({
        role: "user",
        content: jZ
      });
      await j2();
      return;
    }
    i1(z2 => z2.map(z3 => z3.step === "agent" && !z3.picked ? {
      ...z3,
      picked: jZ
    } : z3));
    if (jA) {
      jr.session.push({
        role: "tool",
        tool_call_id: jA.id,
        content: JSON.stringify({
          status: "answered - see the next user message"
        })
      });
    }
    iR(jr);
    jr.typed = {};
    jr.session.push({
      role: "user",
      content: jZ
    });
    await j2();
  };
  let iK = async jZ => {
    if (iB.current.active) {
      iV();
    }
    iq.current = {
      active: !0,
      session: [{
        role: "user",
        content: jZ
      }],
      pendingAsk: null,
      saved: !1,
      chosen: {}
    };
    iB.current.data = {};
    iI(!0);
    await j2();
  };
  let iy = async jZ => {
    let jr = ["from", "to", "date", "train", "class", "quota", "irctc_account_id", "payment_id"].filter(z0 => jZ[z0] == null || jZ[z0] === "");
    let jA = Array.isArray(jZ.passengers) ? jZ.passengers.filter(z0 => z0 && String(z0.name || "").trim() && String(z0.age || "").trim()) : [];
    if (!jA.length) {
      jr.push("passengers");
    }
    if (jr.length) {
      return {
        ok: !1,
        error: "missing: " + jr.join(", ")
      };
    }
    if (jA.length > 6) {
      return {
        ok: !1,
        error: "at most 6 passengers"
      };
    }
    if (!(iq.current.checked || new Set()).has(iS(jZ))) {
      return {
        ok: !1,
        error: "availability was not checked for train " + jZ.train + " on " + jZ.date + " in " + jZ.class + "/" + jZ.quota + " - call check_availability first and tell the user the result"
      };
    }
    let jO = iq.current.chosen || {};
    if (jO.irctc == null || Number(jZ.irctc_account_id) !== Number(jO.irctc)) {
      return {
        ok: !1,
        error: "irctc_account_id was not chosen by the user - call choose_irctc_account and use the id it returns"
      };
    }
    if (jO.payment == null || Number(jZ.payment_id) !== Number(jO.payment)) {
      return {
        ok: !1,
        error: "payment_id was not chosen by the user - call choose_payment_method and use the id it returns"
      };
    }
    if (!("ip" in jO)) {
      return {
        ok: !1,
        error: "the user has not chosen which IP this ticket uses - call choose_ip"
      };
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(jZ.date))) {
      return {
        ok: !1,
        error: "date must be YYYY-MM-DD"
      };
    }
    if (jZ.date < b(jZ.quota)) {
      return {
        ok: !1,
        error: "date " + jZ.date + " is too early - for " + jZ.quota + " the journey must be " + b(jZ.quota) + " or later"
      };
    }
    let jf = String(jZ.mobile || "").replace(/\D/g, "").slice(-10);
    let jm = {
      name: String(jZ.name || jZ.from + "_" + jZ.to).toLowerCase().replace(/[^a-z0-9_]+/g, "_").replace(/^_+|_+$/g, "") || "ticket",
      proxy_id: jO.ip == null ? null : Number(jO.ip),
      from_code: String(jZ.from).toUpperCase(),
      to_code: String(jZ.to).toUpperCase(),
      journey_date: jZ.date,
      train_number: String(jZ.train),
      travel_class: jZ.class,
      quota: jZ.quota,
      irctc_id: Number(jZ.irctc_account_id),
      bank_id: Number(jZ.payment_id),
      alternate_bank_ids: [],
      mobile: /^[6-9]\d{9}$/.test(jf) ? jf : be(),
      max_fare: null,
      auto_upgrade: !1,
      book_only_if_cnf: !0,
      insurance: !1,
      no_food: !0,
      manual_captcha: !1,
      passengers: jA.map(z0 => ({
        name: String(z0.name).trim(),
        age: String(z0.age).trim(),
        gender: ve(z0.gender),
        berth: "No Preference",
        food: "No Preference",
        childBerth: !0
      })),
      boarding_station: String(jZ.from).toUpperCase()
    };
    let jW = jm.name;
    let ju = new Set();
    try {
      ((await window.api.tickets.list()) || []).forEach(z0 => {
        if (z0 && z0.name) {
          ju.add(String(z0.name).toLowerCase());
        }
      });
    } catch {}
    let jS = 1;
    let jp = z0 => z0 <= 1 ? jW : jW + "_" + z0;
    while (ju.has(jp(jS))) {
      jS++;
    }
    for (let z0 = 0; z0 < 6; z0++) {
      jm.name = jp(jS);
      try {
        let z1 = await window.api.tickets.create(jm);
        iq.current.saved = !0;
        iq.current.savedId = z1 || null;
        return {
          ok: !0,
          id: z1,
          saved_name: jm.name,
          note: jm.name === jW ? undefined : "\"" + jW + "\" was taken, saved as \"" + jm.name + "\""
        };
      } catch (z2) {
        if (/already exists/i.test(z2 && z2.message || "")) {
          jS++;
          continue;
        }
        return {
          ok: !1,
          error: z2 && z2.message || "save failed"
        };
      }
    }
    return {
      ok: !1,
      error: "no free ticket name found"
    };
  };
  let ix = (jZ, jr) => {
    let jA = iq.current;
    let jO = jA.form && Object.keys(jA.form).length > 0;
    let jf = jA.chosen && jA.chosen.saved != null && jA.chosen.saved !== "__new__" || jA.lastSavedId != null;
    if (jZ === "choose_train" && !jO && !jf) {
      return "first call update_form with what you understood from the user's message (typos corrected), then look things up";
    }
    if (["list_trains", "choose_train", "check_availability", "save_ticket", "update_saved_ticket"].includes(jZ)) {
      let jm = jA.resolved || new Set();
      let jW = ["from", "to"].map(z0 => jr[z0]).filter(z0 => z0 && !jm.has(String(z0).toUpperCase()));
      if (jW.length) {
        return "station code(s) " + jW.join(", ") + " were not looked up - call resolve_station and use a code it returned";
      }
      let ju = jA.typed || {};
      let jS = Object.keys(ju);
      let jp = ["from", "to"].map(z0 => String(jr[z0] || "").toUpperCase()).filter(Boolean);
      if (jS.length && jp.length) {
        let z0 = jS.filter(z2 => !jp.includes(z2));
        let z1 = jp.filter(z2 => !jS.includes(z2));
        if (z0.length && z1.length) {
          return "the user typed the station code(s) " + z0.map(z2 => z2 + " (" + ju[z2] + ")").join(", ") + " - use exactly those instead of " + z1.join(", ");
        }
      }
    }
    return null;
  };
  let iZ = async jZ => {
    let jr = [];
    try {
      jr = await window.api.trains.list(jZ.from, jZ.to);
    } catch {}
    let jA = jZ.date ? (new Date(jZ.date + "T00:00:00").getDay() + 6) % 7 : null;
    let jO = (jr || []).map(jS => ({
      number: String(jS.number).trim(),
      name: jS.name,
      boards_at: String(jS.fromCode || "").toUpperCase() || null,
      gets_off_at: String(jS.toCode || "").toUpperCase() || null,
      departs: jS.dep ? String(jS.dep).replace(".", ":") : null,
      arrives: jS.arr ? String(jS.arr).replace(".", ":") : null,
      classes: Array.isArray(jS.classes) ? jS.classes : [],
      runs_on_date: jA == null || !/^[01]{7}$/.test(String(jS.daysOfRun || "")) ? null : String(jS.daysOfRun)[jA] === "1"
    }));
    let jf = String(jZ.from || "").toUpperCase();
    let jm = String(jZ.to || "").toUpperCase();
    let jW = jS => jS.runs_on_date !== !1 && (!jZ.class || !jS.classes.length || jS.classes.includes(jZ.class));
    let ju = jS => (!jS.boards_at || jS.boards_at === jf) && (!jS.gets_off_at || jS.gets_off_at === jm);
    return {
      rows: jO,
      running: jO.filter(jS => jW(jS) && ju(jS)),
      nearby: jO.filter(jS => jW(jS) && !ju(jS))
    };
  };
  let ir = async jZ => {
    let jr = null;
    try {
      jr = await window.api.tickets.get(Number(jZ));
    } catch {}
    if (!jr) {
      return null;
    }
    let jA = "Home IP";
    if (jr.proxy_id != null) {
      try {
        let jm = ((await window.api.proxies.list()) || []).find(jW => Number(jW.id) === Number(jr.proxy_id));
        jA = jm ? String(jm.label || jm.host) : "proxy #" + jr.proxy_id;
      } catch {}
    }
    let jO = jW => jW && !/^v\d+:/.test(String(jW)) ? String(jW) : null;
    let jf = null;
    if (jr.irctc_id != null) {
      try {
        let jW = await window.api.irctc.get(jr.irctc_id);
        jf = jO(jW && jW.username);
      } catch {}
    }
    jf ||= jO(jr.irctc_username) || (jr.irctc_id == null ? null : "account #" + jr.irctc_id);
    return {
      ticket_id: jr.id,
      name: jr.name,
      from: jr.from_code,
      to: jr.to_code,
      date: jr.journey_date,
      train: jr.train_number,
      class: jr.travel_class,
      quota: jr.quota,
      passengers: (jr.passengers || []).map(ju => ({
        name: ju.name,
        age: ju.age,
        gender: ju.gender
      })),
      irctc_account: jf,
      payment: jO(jr.bank_label) || [jr.bank_gateway, jO(jr.bank_upi)].filter(Boolean).join(" · ") || (jr.bank_id ? "#" + jr.bank_id : null),
      ip: jA
    };
  };
  let iA = jZ => jZ && (Number(jZ) === Number(iq.current.chosen.saved) || Number(jZ) === Number(iq.current.lastSavedId));
  let iO = async jZ => {
    let jr = iq.current;
    let jA = Number(jZ.ticket_id);
    if (!iA(jA)) {
      return {
        ok: !1,
        error: "ticket_id must be the ticket the user picked (choose_saved_ticket) or just saved here"
      };
    }
    let jO = await ir(jA);
    if (!jO) {
      return {
        ok: !1,
        error: "that ticket no longer exists"
      };
    }
    let jf = jr.resolved || new Set();
    let jm = jr.chosen || {};
    let jW = {};
    for (let jp of ["from", "to"]) {
      if (jZ[jp]) {
        if (!jf.has(String(jZ[jp]).toUpperCase())) {
          return {
            ok: !1,
            error: "station " + jZ[jp] + " was not looked up - call resolve_station first"
          };
        }
        jW[jp === "from" ? "from_code" : "to_code"] = String(jZ[jp]).toUpperCase();
        if (jp === "from") {
          jW.boarding_station = String(jZ[jp]).toUpperCase();
        }
      }
    }
    if (jZ.train) {
      jW.train_number = String(jZ.train).replace(/\D/g, "");
    }
    if (jZ.class) {
      jW.travel_class = String(jZ.class).toUpperCase();
    }
    if (jZ.quota) {
      jW.quota = String(jZ.quota).toUpperCase();
    }
    if (jZ.date) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(jZ.date))) {
        return {
          ok: !1,
          error: "date must be YYYY-MM-DD"
        };
      }
      let z0 = jW.quota || jO.quota;
      if (jZ.date < b(z0)) {
        return {
          ok: !1,
          error: "date " + jZ.date + " is too early - for " + z0 + " the journey must be " + b(z0) + " or later"
        };
      }
      jW.journey_date = jZ.date;
    }
    if (Array.isArray(jZ.passengers) && jZ.passengers.length) {
      let z1 = jZ.passengers.filter(z2 => z2 && String(z2.name || "").trim() && String(z2.age || "").trim());
      if (!z1.length || z1.length > 6) {
        return {
          ok: !1,
          error: "passengers must be 1 to 6, each with name, age and gender"
        };
      }
      jW.passengers = z1.map(z2 => ({
        name: String(z2.name).trim(),
        age: String(z2.age).trim(),
        gender: ve(z2.gender),
        berth: "No Preference",
        food: "No Preference",
        childBerth: !0
      }));
    }
    if (jZ.irctc_account_id != null) {
      if (Number(jZ.irctc_account_id) !== Number(jm.irctc)) {
        return {
          ok: !1,
          error: "call choose_irctc_account first and use the id it returns"
        };
      }
      jW.irctc_id = Number(jZ.irctc_account_id);
    }
    if (jZ.payment_id != null) {
      if (Number(jZ.payment_id) !== Number(jm.payment)) {
        return {
          ok: !1,
          error: "call choose_payment_method first and use the id it returns"
        };
      }
      jW.bank_id = Number(jZ.payment_id);
    }
    if (jZ.change_ip) {
      if (!("ip" in jm)) {
        return {
          ok: !1,
          error: "call choose_ip first"
        };
      }
      jW.proxy_id = jm.ip == null ? null : Number(jm.ip);
    }
    if (!Object.keys(jW).length) {
      return {
        ok: !1,
        error: "nothing to change"
      };
    }
    try {
      await window.api.tickets.update(jA, jW, !0);
    } catch (z2) {
      return {
        ok: !1,
        error: z2 && z2.message || "update failed"
      };
    }
    jr.ticketVersion = jr.ticketVersion || {};
    jr.ticketVersion[jA] = (jr.ticketVersion[jA] || 0) + 1;
    let ju = await ir(jA);
    let jS = {
      ok: !0,
      ticket: ju,
      note: "show the updated details with confirm_booking before booking"
    };
    if (jW.train_number || jW.travel_class || jW.quota || jW.journey_date || jW.from_code || jW.to_code) {
      jS.availability = await j0({
        train: ju.train,
        from: ju.from,
        to: ju.to,
        date: ju.date,
        class: ju.class,
        quota: ju.quota
      });
    }
    return jS;
  };
  let im = async (jZ, jr) => {
    let jA = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata"
    }).format(new Date());
    if (jZ === "delete_item") {
      let jO = Number(jr.id);
      if (jr.type === "irctc") {
        let jf = await window.api.irctc.get(jO);
        if (jf) {
          return {
            title: "Delete IRCTC ID " + jf.username + "?",
            detail: "Saved tickets that use it will need another ID.",
            yes: "Delete",
            run: async () => {
              await window.api.irctc.remove(jO);
              return {
                ok: true,
                deleted: "IRCTC ID " + jf.username
              };
            }
          };
        } else {
          return {
            error: "no IRCTC ID with that id - call list_irctc_accounts"
          };
        }
      }
      if (jr.type === "proxy") {
        let jm = ((await window.api.proxies.list()) || []).find(ju => Number(ju.id) === jO);
        if (!jm) {
          return {
            error: "no proxy with that id - call list_proxies"
          };
        }
        let jW = jm.label || jm.host + ":" + jm.port;
        return {
          title: "Delete proxy " + jW + "?",
          detail: "Tickets using it will go back to Home IP.",
          yes: "Delete",
          run: async () => {
            await window.api.proxies.remove(jO);
            return {
              ok: !0,
              deleted: "proxy " + jW
            };
          }
        };
      }
      if (jr.type === "payment") {
        let ju = await window.api.banks.get(jO);
        if (ju) {
          return {
            title: "Delete payment method " + w(ju) + "?",
            detail: "Saved tickets that use it will need another payment method.",
            yes: "Delete",
            run: async () => {
              await window.api.banks.remove(jO);
              return {
                ok: true,
                deleted: "payment method " + w(ju)
              };
            }
          };
        } else {
          return {
            error: "no payment method with that id - call list_payment_methods"
          };
        }
      }
      if (jr.type === "ticket") {
        let jS = await window.api.tickets.get(jO);
        if (jS) {
          return {
            title: "Delete saved ticket " + jS.name + "?",
            detail: jS.from_code + " → " + jS.to_code + " · " + T(jS.journey_date) + " · " + (jS.train_number || "-") + " " + (jS.travel_class || "") + "/" + (jS.quota || ""),
            yes: "Delete",
            run: async () => {
              await window.api.tickets.remove(jO, true);
              return {
                ok: true,
                deleted: "ticket " + jS.name
              };
            }
          };
        } else {
          return {
            error: "no saved ticket with that id - call list_saved_tickets"
          };
        }
      }
      if (jr.type === "history") {
        let jp = await window.api.history.get(jO);
        if (jp) {
          return {
            title: "Delete the booking record " + (jp.ticket_name || "") + " (PNR " + (jp.pnr_masked || "-") + ")?",
            detail: "This only removes it from your booking history - the IRCTC ticket itself is NOT cancelled.",
            yes: "Delete",
            run: async () => {
              await window.api.history.remove(jO);
              return {
                ok: true,
                deleted: "booking record"
              };
            }
          };
        } else {
          return {
            error: "no booking record with that id - call booking_history"
          };
        }
      }
      return {
        error: "type must be irctc, proxy, payment, ticket or history"
      };
    }
    if (jZ === "remove_old_tickets") {
      let z0 = ((await window.api.tickets.list()) || []).filter(z2 => /^\d{4}-\d{2}-\d{2}/.test(String(z2.journey_date || "")) && String(z2.journey_date).slice(0, 10) < jA);
      if (!z0.length) {
        return {
          result: {
            ok: !0,
            removed: 0,
            note: "no saved tickets with a past journey date"
          }
        };
      }
      let z1 = z0.slice(0, 8).map(z2 => z2.name + " (" + T(z2.journey_date) + ")").join(", ") + (z0.length > 8 ? " and " + (z0.length - 8) + " more" : "");
      return {
        title: "Remove " + z0.length + " old ticket" + (z0.length === 1 ? "" : "s") + "?",
        detail: "Their journey date has passed: " + z1 + ".",
        yes: "Remove",
        run: async () => ({
          ok: !0,
          removed: await window.api.tickets.removeOutdated()
        })
      };
    }
    if (jZ === "clean_browser") {
      if (!fe[jr.browser]) {
        return {
          error: "browser must be one of " + Object.keys(fe).join(", ")
        };
      }
      let z2 = jr.mode === "profile" ? "profile" : "cache";
      return {
        ...pe(jr.browser, z2),
        run: async () => {
          let z3 = await window.api.cleanBrowserProfiles(jr.browser, z2);
          if (z3 && z3.ok) {
            return {
              ok: true,
              done: fe[jr.browser] + " " + (z2 === "profile" ? "profile reset - the next booking logs in fresh" : "cache cleared"),
              removed: z3.removed
            };
          } else {
            return {
              ok: false,
              error: z3 && z3.error || "clean failed"
            };
          }
        }
      };
    }
    if (jZ === "clear_app_cache") {
      return {
        title: "Clear cache?",
        detail: "Clears temporary data to free up space.",
        yes: "Clear cache",
        run: async () => {
          let z3 = await window.api.clearCache();
          return {
            ok: !z3 || z3.ok !== false,
            ...(z3 && typeof z3 == "object" ? z3 : {})
          };
        }
      };
    } else {
      return {
        error: "unknown action"
      };
    }
  };
  let iW = async jZ => {
    let jr = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata"
    }).format(new Date());
    let jA = /^\d{4}-\d{2}-\d{2}$/.test(String(jZ.gate_date || "")) ? jZ.gate_date : /^\d{4}-\d{2}-\d{2}$/.test(String(jZ.journey_date || "")) ? he(jZ.journey_date, -1) : he(jr, 1);
    let jO = he(jA, 1);
    let jf = ((await window.api.tickets.list()) || []).filter(z4 => String(z4.journey_date || "").slice(0, 10) === jO && ["TQ", "PT"].includes(String(z4.quota || "").toUpperCase()));
    if (!jf.length) {
      return {
        gate_date: jA,
        journey_date: jO,
        tickets: [],
        note: "no Tatkal (TQ/PT) tickets saved for journey " + jO + " (booking day " + jA + ")"
      };
    }
    iG("Checking " + jf.length + " Tatkal ticket" + (jf.length === 1 ? "" : "s") + " for " + S(jA) + "…", "info");
    let jm = (await window.api.irctc.list()) || [];
    let jW = (await window.api.proxies.list()) || [];
    let ju = (await window.api.banks.list()) || [];
    let jS = z4 => {
      let z5 = jm.find(z6 => Number(z6.id) === Number(z4));
      if (z5) {
        return z5.username;
      } else {
        return null;
      }
    };
    let jp = z4 => {
      if (z4 == null) {
        return "Home IP";
      }
      let z5 = jW.find(z6 => Number(z6.id) === Number(z4));
      if (z5) {
        return z5.label || z5.host + ":" + z5.port;
      } else {
        return "proxy #" + z4;
      }
    };
    let z0 = {};
    let z1 = async z4 => {
      let z5 = z4.from_code + "-" + z4.to_code;
      if (!(z5 in z0)) {
        try {
          z0[z5] = (await window.api.trains.list(z4.from_code, z4.to_code)) || [];
        } catch {
          z0[z5] = [];
        }
      }
      let z6 = z0[z5].find(z7 => String(z7.number).trim() === String(z4.train_number || "").trim());
      if (!z6 || !/^[01]{7}$/.test(String(z6.daysOfRun || ""))) {
        return null;
      } else {
        return String(z6.daysOfRun)[(new Date(jO + "T00:00:00").getDay() + 6) % 7] === "1";
      }
    };
    let z2 = [];
    for (let z4 of jf) {
      let z5 = [];
      let z6 = [];
      let z7 = jm.find(z9 => Number(z9.id) === Number(z4.irctc_id));
      let z8 = ju.find(z9 => Number(z9.id) === Number(z4.bank_id));
      if (!z4.irctc_id || !z7) {
        z5.push("no IRCTC ID");
      } else if (!z7.is_active) {
        z5.push("IRCTC ID " + z7.username + " is turned off");
      }
      if (!z4.bank_id || !z8) {
        z5.push("no payment method");
      } else if (!z8.is_active) {
        z5.push("payment " + w(z8) + " is turned off");
      }
      if (!(z4.passengers || []).length) {
        z5.push("no passengers");
      }
      if (z4.train_number) {
        if ((await z1(z4)) === false) {
          z5.push("train " + z4.train_number + " does not run from " + z4.from_code + " on " + T(jO));
        }
      } else {
        z5.push("no train");
      }
      z2.push({
        id: z4.id,
        name: z4.name,
        batch: me(z4.travel_class),
        route: z4.from_code + " → " + z4.to_code,
        train: z4.train_number,
        class: z4.travel_class,
        quota: z4.quota,
        irctc: jS(z4.irctc_id),
        ip: jp(z4.proxy_id),
        payment: z8 ? w(z8) : null,
        issues: z5,
        warnings: z6,
        _irctc: z4.irctc_id,
        _ip: z4.proxy_id == null ? "home" : String(z4.proxy_id)
      });
    }
    for (let z9 of ["_irctc", "_ip"]) {
      let zi = z9 === "_irctc" ? "IRCTC ID" : "IP";
      let zj = {};
      z2.forEach(zz => {
        if (zz[z9] != null) {
          (zj[zz[z9]] = zj[zz[z9]] || []).push(zz);
        }
      });
      Object.values(zj).forEach(zz => {
        let zI = new Set(zz.map(zd => zd.batch));
        let zb = z9 === "_irctc" ? zz[0].irctc : zz[0].ip;
        if (zI.size > 1) {
          zz.forEach(zd => zd.issues.push(zi + " " + zb + " is used in BOTH the 10:00 and 11:00 batches - use a different one at 11:00"));
        }
        ["10:00", "11:00"].forEach(zd => {
          let zU = zz.filter(zY => zY.batch === zd);
          if (zU.length > 1 && z9 === "_irctc") {
            zU.forEach(zY => zY.warnings.push("IRCTC ID " + zb + " is on " + zU.length + " tickets at " + zd));
          }
        });
      });
    }
    if (jZ.check_availability !== !1) {
      for (let zz of z2.slice(0, 8)) {
        if (!!zz.train && !!zz.class) {
          try {
            let zI = await window.api.trains.availability({
              trainNumber: zz.train,
              from: zz.route.split(" → ")[0],
              to: zz.route.split(" → ")[1],
              journeyDate: jO,
              classes: [zz.class],
              quota: zz.quota || "TQ"
            });
            let zb = zI && zI.byClass ? zI.byClass[zz.class] : null;
            zz.availability = zb || (zI && zI.errorByClass && zI.errorByClass[zz.class] ? "IRCTC: " + zI.errorByClass[zz.class] : "not available right now");
            if (zb && D(zb) === "wl") {
              zz.warnings.push("availability is " + zb + " - consider find_alternatives");
            }
          } catch {
            zz.availability = "check failed";
          }
        }
      }
    }
    let z3 = z2.map(({
      _irctc: zd,
      _ip: zU,
      ...zY
    }) => zY);
    return {
      gate_date: jA,
      journey_date: jO,
      tickets: z3,
      summary: {
        total: z3.length,
        ready: z3.filter(zd => !zd.issues.length).length,
        with_problems: z3.filter(zd => zd.issues.length).length
      }
    };
  };
  let iu = async jZ => {
    let jr = String(jZ.train || "").replace(/\D/g, "");
    let jA = String(jZ.from || "").toUpperCase();
    let jO = String(jZ.to || "").toUpperCase();
    let jf = String(jZ.class || "").toUpperCase();
    let jm = String(jZ.quota || "TQ").toUpperCase();
    if (!jr || !jA || !jO || !jZ.date || !jf) {
      return {
        error: "need train, from, to, date and class"
      };
    }
    iG("Looking for better options…", "info");
    let jW = jp => ["avail", "rac"].includes(D(jp));
    let ju = {
      other_classes: [],
      other_trains: [],
      other_dates: []
    };
    try {
      let jp = await window.api.trains.byNumber(jr);
      let z0 = (jp && jp.classes || []).map(z1 => String(z1).toUpperCase()).filter(z1 => z1 !== jf).slice(0, 3);
      if (z0.length) {
        let z1 = await window.api.trains.availability({
          trainNumber: jr,
          from: jA,
          to: jO,
          journeyDate: jZ.date,
          classes: z0,
          quota: jm
        });
        ju.other_classes = z0.map(z2 => ({
          class: z2,
          status: z1 && z1.byClass && z1.byClass[z2] || null,
          fare: z1 && z1.fareByClass && z1.fareByClass[z2] || null
        })).filter(z2 => z2.status);
      }
    } catch {}
    try {
      let {
        running: z2
      } = await iZ({
        from: jA,
        to: jO,
        date: jZ.date,
        class: jf
      });
      for (let z3 of z2.filter(z4 => z4.number !== jr).slice(0, 3)) {
        let z4 = await window.api.trains.availability({
          trainNumber: z3.number,
          from: jA,
          to: jO,
          journeyDate: jZ.date,
          classes: [jf],
          quota: jm
        });
        let z5 = z4 && z4.byClass ? z4.byClass[jf] : null;
        if (z5) {
          ju.other_trains.push({
            train: z3.number,
            name: z3.name,
            departs: z3.departs,
            class: jf,
            status: z5,
            fare: (z4.fareByClass || {})[jf] || null
          });
        }
      }
    } catch {}
    try {
      let z6 = await window.api.trains.runDays({
        trainNumber: jr,
        from: jA,
        to: jO,
        startDate: he(jZ.date, 1),
        klass: jf,
        quota: jm,
        days: 8,
        limit: 3
      });
      ju.other_dates = (z6 && z6.dates || []).map(z7 => ({
        date: z7.date,
        status: z7.label
      }));
    } catch {}
    let jS = z7 => z7.map(z8 => ({
      ...z8,
      better: jW(z8.status)
    }));
    return {
      other_classes: jS(ju.other_classes),
      other_trains: jS(ju.other_trains),
      other_dates: jS(ju.other_dates),
      note: "better=true means AVAILABLE / RAC. Offer the better ones as buttons; apply the pick with update_form / choose_train (new form) or update_saved_ticket (saved ticket)."
    };
  };
  let iS = jZ => [jZ.train, jZ.date, jZ.class, jZ.quota].map(jr => String(jr || "").toUpperCase()).join("|");
  let ip = jZ => {
    (iq.current.checked ||= new Set()).add(iS(jZ));
  };
  let j0 = async jZ => {
    iJ(jZ);
    iG("Checking live availability for " + jZ.train + " (" + jZ.class + "/" + jZ.quota + ", " + S(jZ.date) + ")…", "info");
    let jr = await window.api.trains.availability({
      trainNumber: jZ.train,
      from: jZ.from,
      to: jZ.to,
      journeyDate: jZ.date,
      classes: [jZ.class],
      quota: jZ.quota
    });
    let jA = jr && jr.byClass ? jr.byClass[jZ.class] : null;
    let jO = jr && jr.fareByClass ? jr.fareByClass[jZ.class] : null;
    let jf = jr && jr.errorByClass ? jr.errorByClass[jZ.class] : null;
    if (jA) {
      i1(jm => [...jm, {
        role: "assistant",
        widget: "avail",
        avail: {
          train: jZ.train,
          name: "",
          cls: jZ.class,
          quota: jZ.quota,
          date: jZ.date,
          from: jZ.from,
          to: jZ.to,
          label: jA,
          fare: jO,
          status: D(jA)
        }
      }]);
      ip(jZ);
      return {
        runs_on_date: !0,
        status: jA,
        fare: jO
      };
    }
    if (jf && /no valid profile/i.test(jf)) {
      let jm = [];
      try {
        let jW = await window.api.trains.runDays({
          trainNumber: jZ.train,
          from: jZ.from,
          to: jZ.to,
          startDate: b(jZ.quota),
          klass: jZ.class,
          quota: jZ.quota,
          days: 8,
          limit: 3
        });
        jm = jW && jW.dates || [];
      } catch {}
      return {
        runs_on_date: !1,
        irctc_message: jf,
        next_run_dates: jm.map(ju => ({
          date: ju.date,
          status: ju.label
        }))
      };
    }
    ip(jZ);
    return {
      status: null,
      irctc_message: jf || "no availability data right now"
    };
  };
  let j1 = async (jZ, jr) => {
    let jA = ix(jZ, jr);
    if (jA) {
      return {
        error: jA
      };
    }
    try {
      switch (jZ) {
        case "update_form":
          {
            let jO = iq.current.form ||= {};
            for (let jW of ["from", "to", "date", "class", "quota", "train", "mobile"]) {
              if (jr[jW] != null && String(jr[jW]).trim() !== "") {
                jO[jW] = String(jr[jW]).trim();
              }
            }
            if (Array.isArray(jr.passengers) && jr.passengers.length) {
              jO.passengers = jr.passengers.filter(ju => ju && String(ju.name || "").trim());
            }
            iJ({
              from: jO.from,
              to: jO.to,
              date: jO.date,
              class: jO.class,
              quota: jO.quota,
              train: jO.train,
              passengers: jO.passengers
            });
            let jf = iq.current.chosen || {};
            let jm = ["from", "to", "date", "class", "train"].filter(ju => !jO[ju]);
            if (!jO.passengers || !jO.passengers.length) {
              jm.push("passengers");
            } else if (jO.passengers.some(ju => !String(ju.age || "").trim() || !ju.gender)) {
              jm.push("passenger age/gender");
            }
            jf.irctc ?? jm.push("irctc_account (choose_irctc_account)");
            jf.payment ?? jm.push("payment_method (choose_payment_method)");
            if (!("ip" in jf)) {
              jm.push("ip (choose_ip)");
            }
            return {
              form: jO,
              quota_if_unset: "TQ",
              missing: jm
            };
          }
        case "resolve_station":
          {
            let ju = await ne();
            let jS = re(ju, jr.query, 6);
            let jp = !jS.length;
            if (jp) {
              jS = ie(ju, jr.query, 6);
            }
            let z0 = String(jr.as_typed || "").trim().toUpperCase();
            let z1 = z0 ? ju.find(z3 => z3.code === z0) : null;
            if (z1) {
              jS = [z1];
              (iq.current.typed ||= {})[z1.code] = z1.name;
            }
            let z2 = iq.current.resolved ||= new Set();
            jS.forEach(z3 => z2.add(z3.code));
            if (z1) {
              return {
                matches: jS.map(z3 => ({
                  code: z3.code,
                  name: z3.name
                })),
                user_typed_code: z1.code + " = " + z1.name + ". The user typed this exact station code - use " + z1.code + "."
              };
            } else {
              return {
                matches: jS.map(z3 => ({
                  code: z3.code,
                  name: z3.name
                })),
                ...(jp && jS.length ? {
                  note: "approximate matches for a misspelled/abbreviated name - pick the obvious one (usually the main city station) or ask the user if unsure"
                } : {}),
                ...(jS.length ? {} : {
                  note: "no match - retry with the correct spelling or the city name"
                })
              };
            }
          }
        case "find_train":
          {
            let z3 = [];
            try {
              z3 = await window.api.trains.catalogSearch(String(jr.query || ""));
            } catch {}
            return {
              trains: (z3 || []).slice(0, 12).map(z4 => ({
                number: String(z4.number),
                name: z4.name
              })),
              ...((z3 || []).length ? {} : {
                note: "no match - try another spelling, a shorter part of the name, or the number"
              })
            };
          }
        case "list_trains":
          {
            iJ(jr);
            let {
              running: z4,
              nearby: z5
            } = await iZ(jr);
            return {
              date: jr.date,
              trains: z4.slice(0, 15),
              from_nearby_stations: z5.slice(0, 8),
              note: "trains = board/alight at the exact stations; from_nearby_stations board or alight elsewhere (see boards_at / gets_off_at). To let the user pick, call choose_train - do not list trains in your message"
            };
          }
        case "check_availability":
          return await j0(jr);
        case "save_ticket":
          iJ(jr);
          iG("Saving ticket…", "info");
          return await iy(jr);
        case "update_saved_ticket":
          iG("Updating the ticket…", "info");
          return await iO(jr);
        case "list_irctc_accounts":
          return {
            accounts: ((await window.api.irctc.list()) || []).map(z6 => ({
              id: z6.id,
              username: z6.username,
              mobile: z6.mobile || null,
              active: !!z6.is_active
            })),
            pick_note: "If the user wants to edit / delete / test / change one of these and has not said which, call choose_item now (buttons) - do not list them in text or ask for an id."
          };
        case "edit_irctc_account":
          {
            let z6 = Number(jr.id);
            if (!z6 || !(await window.api.irctc.get(z6))) {
              return {
                ok: !1,
                error: "no IRCTC account with that id - call list_irctc_accounts"
              };
            }
            let z7 = {};
            if (jr.new_username) {
              z7.username = String(jr.new_username).trim();
            }
            if (jr.mobile != null) {
              z7.mobile = String(jr.mobile).replace(/\D/g, "").slice(-10) || null;
            }
            if (typeof jr.active == "boolean") {
              z7.is_active = +!!jr.active;
            }
            if (!Object.keys(z7).length) {
              return {
                ok: !1,
                error: "nothing to change (to change the password use set_irctc_password)"
              };
            }
            await window.api.irctc.update(z6, z7);
            let z8 = await window.api.irctc.get(z6);
            return {
              ok: !0,
              account: {
                id: z6,
                username: z8.username,
                mobile: z8.mobile || null,
                active: !!z8.is_active
              }
            };
          }
        case "list_proxies":
          return {
            proxies: ((await window.api.proxies.list()) || []).map(z9 => ({
              id: z9.id,
              name: z9.label || null,
              host: z9.host,
              port: z9.port,
              protocol: z9.protocol || "http",
              has_login: !!z9.username || !!z9.password,
              active: !!z9.is_active
            })),
            pick_note: "If the user wants to edit / delete / test / change one of these and has not said which, call choose_item now (buttons) - do not list them in text or ask for an id."
          };
        case "add_proxy":
          {
            let z9 = jr.proxy ? ce(jr.proxy) : {
              host: jr.host,
              port: jr.port,
              username: jr.username || "",
              password: jr.password || ""
            };
            if (!z9 || !z9.host || !/^\d{2,5}$/.test(String(z9.port || ""))) {
              return {
                ok: !1,
                error: "need host and port, e.g. 1.2.3.4:8080 or 1.2.3.4:8080:user:pass"
              };
            }
            let zi = /socks/i.test(String(jr.protocol || "")) ? "socks5" : "http";
            let zj = {
              label: jr.name ? String(jr.name).trim() : null,
              host: z9.host,
              port: Number(z9.port),
              username: z9.username || null,
              password: z9.password || null,
              protocol: zi,
              is_active: 1
            };
            let zz = await window.api.proxies.create(zj);
            let zI = await window.api.proxies.test({
              host: zj.host,
              port: zj.port,
              username: zj.username,
              password: zj.password
            });
            return {
              ok: !0,
              id: zz,
              proxy: {
                name: zj.label,
                host: zj.host,
                port: zj.port,
                protocol: zi
              },
              test: zI && zI.ok ? "working" : "not working: " + (zI && zI.error || "unknown error")
            };
          }
        case "edit_proxy":
          {
            let zb = Number(jr.id);
            if (!((await window.api.proxies.list()) || []).find(zY => Number(zY.id) === zb)) {
              return {
                ok: !1,
                error: "no proxy with that id - call list_proxies"
              };
            }
            let zd = {};
            if (jr.proxy) {
              let zY = ce(jr.proxy);
              if (zY && zY.host) {
                zd.host = zY.host;
                if (/^\d{2,5}$/.test(zY.port)) {
                  zd.port = Number(zY.port);
                }
                zd.username = zY.username || null;
                zd.password = zY.password || null;
              }
            }
            if (jr.name != null) {
              zd.label = String(jr.name).trim() || null;
            }
            if (jr.host) {
              zd.host = String(jr.host).trim();
            }
            if (jr.port) {
              zd.port = Number(jr.port);
            }
            if (jr.username != null) {
              zd.username = String(jr.username) || null;
            }
            if (jr.password != null) {
              zd.password = String(jr.password) || null;
            }
            if (jr.protocol) {
              zd.protocol = /socks/i.test(String(jr.protocol)) ? "socks5" : "http";
            }
            if (typeof jr.active == "boolean") {
              zd.is_active = +!!jr.active;
            }
            if (!Object.keys(zd).length) {
              return {
                ok: !1,
                error: "nothing to change"
              };
            }
            await window.api.proxies.update(zb, zd);
            let zU = ((await window.api.proxies.list()) || []).find(zM => Number(zM.id) === zb) || {};
            return {
              ok: !0,
              proxy: {
                id: zb,
                name: zU.label || null,
                host: zU.host,
                port: zU.port,
                protocol: zU.protocol,
                active: !!zU.is_active
              }
            };
          }
        case "test_proxies":
          {
            let zM = (await window.api.proxies.list()) || [];
            let zP = Array.isArray(jr.ids) && jr.ids.length ? zM.filter(zh => jr.ids.map(Number).includes(Number(zh.id))) : zM.filter(zh => zh.is_active);
            if (zP.length) {
              iG("Testing " + zP.length + " prox" + (zP.length === 1 ? "y" : "ies") + "…", "info");
              return {
                results: await Promise.all(zP.slice(0, 20).map(async zh => {
                  let zH = null;
                  try {
                    zH = await window.api.proxies.test({
                      host: zh.host,
                      port: zh.port,
                      username: zh.username,
                      password: zh.password
                    });
                  } catch (zs) {
                    zH = {
                      ok: false,
                      error: zs && zs.message
                    };
                  }
                  return {
                    id: zh.id,
                    name: zh.label || zh.host + ":" + zh.port,
                    working: !!zH && !!zH.ok,
                    error: zH && !zH.ok ? zH.error || "failed" : undefined
                  };
                }))
              };
            } else {
              return {
                results: [],
                note: "no proxies to test"
              };
            }
          }
        case "list_payment_methods":
          return {
            payment_methods: ((await window.api.banks.list()) || []).map(zh => ({
              id: zh.id,
              label: w(zh),
              gateway: zh.gateway || null,
              kind: zh.kind,
              active: !!zh.is_active
            })),
            pick_note: "If the user wants to edit / delete / test / change one of these and has not said which, call choose_item now (buttons) - do not list them in text or ask for an id."
          };
        case "add_payment_method":
          {
            let zh = String(jr.gateway || "").toUpperCase().replace(/[\s_-]/g, "");
            let zH = String(jr.upi_id || "").trim();
            if (le.includes(zh)) {
              if (/^[\w.\-]{2,}@[a-zA-Z][\w.-]*$/.test(zH)) {
                return {
                  ok: true,
                  id: await window.api.banks.create({
                    kind: "upi",
                    gateway: zh,
                    upi_id: zH,
                    label: zh + " · " + zH
                  }),
                  label: zh + " · " + zH
                };
              } else {
                return {
                  ok: false,
                  error: "upi_id must look like name@bank"
                };
              }
            } else {
              return {
                ok: false,
                error: "gateway must be one of " + le.join(", ") + " (QR / UPI only)"
              };
            }
          }
        case "edit_payment_method":
          {
            let zs = Number(jr.id);
            let zL = zs ? await window.api.banks.get(zs) : null;
            if (!zL) {
              return {
                ok: !1,
                error: "no payment method with that id - call list_payment_methods"
              };
            }
            if (zL.kind !== "upi" || /freecharge/i.test(String(zL.gateway || ""))) {
              return {
                ok: !1,
                error: "only QR / UPI payment methods can be edited here"
              };
            }
            let zl = jr.gateway ? String(jr.gateway).toUpperCase().replace(/[\s_-]/g, "") : zL.gateway;
            let zB = jr.upi_id ? String(jr.upi_id).trim() : zL.upi_id;
            if (!le.includes(zl)) {
              return {
                ok: !1,
                error: "gateway must be one of " + le.join(", ")
              };
            }
            if (jr.upi_id && !/^[\w.\-]{2,}@[a-zA-Z][\w.-]*$/.test(zB)) {
              return {
                ok: !1,
                error: "upi_id must look like name@bank"
              };
            }
            let zE = {
              gateway: zl,
              upi_id: zB,
              label: zl + " · " + zB
            };
            if (typeof jr.active == "boolean") {
              zE.is_active = +!!jr.active;
            }
            await window.api.banks.update(zs, zE);
            return {
              ok: !0,
              id: zs,
              label: zE.label,
              active: typeof jr.active == "boolean" ? jr.active : !!zL.is_active
            };
          }
        case "premium_status":
          {
            let zo = null;
            let zc = null;
            try {
              zo = await window.api.dailyPass.status();
            } catch {}
            try {
              zc = await window.api.getAppInfo();
            } catch {}
            let zQ = zo && zo.paid && Number(zo.data && zo.data.validUntilUnix) || 0;
            return {
              premium_pass_active: !!zo && !!zo.paid,
              premium_valid_until: zQ ? new Date(zQ * 1000).toLocaleString("en-IN", {
                timeZone: "Asia/Kolkata",
                dateStyle: "medium",
                timeStyle: "short"
              }) + " IST" : null,
              license_plan: zc && zc.licensePlan || null,
              license_days_left: zc && zc.daysLeft != null ? zc.daysLeft : null,
              ...(zo && zo.error ? {
                note: "could not reach the server to check the pass"
              } : {})
            };
          }
        case "app_tokens":
          {
            let zD = null;
            if (jr.fetch) {
              iG("Fetching your App tokens from the server…", "info");
              try {
                zD = await window.api.app.checkTokens();
              } catch (zG) {
                zD = {
                  ok: !1,
                  error: zG && zG.message
                };
              }
            }
            let zw = null;
            try {
              zw = await window.api.app.tokenStatus();
            } catch {}
            return {
              ...(zD ? {
                fetch: zD.ok ? {
                  ok: !0,
                  added: zD.added || 0,
                  total: zD.count || 0,
                  note: zD.note || undefined
                } : {
                  ok: !1,
                  error: zD.error || "fetch failed"
                }
              } : {}),
              tokens_cached: !!zw && !!zw.cached,
              tokens_remaining: zw && zw.remaining || 0,
              fresh_for_next_gate: zw && zw.freshRemaining || 0,
              next_gate: zw && zw.gate ? zw.gate.gateLabel + " (tokens must be fetched after " + zw.gate.cutoffLabel + ")" : null
            };
          }
        case "app_info":
          {
            let zk = null;
            let zX = null;
            try {
              zk = await window.api.getAppInfo();
            } catch {}
            try {
              zX = await window.api.dailyPass.status();
            } catch {}
            let zv = zX && zX.paid && Number(zX.data && zX.data.validUntilUnix) || 0;
            let zT = zV => zV.toLocaleString("en-IN", {
              timeZone: "Asia/Kolkata",
              dateStyle: "medium",
              timeStyle: "short"
            }) + " IST";
            return {
              bingo_version: zk && zk.appVersion ? "v" + zk.appVersion : "v7.0.2",
              license_plan: zk && zk.licensePlan || null,
              license_days_left: zk && zk.daysLeft != null ? zk.daysLeft : null,
              license_valid_until: zk && zk.licenseExpiresAt ? zT(new Date(zk.licenseExpiresAt)) : null,
              demo_account: !!zk && !!zk.isDemo,
              premium_pass_active: !!zX && !!zX.paid,
              premium_valid_until: zv ? zT(new Date(zv * 1000)) : null
            };
          }
        case "list_saved_tickets":
          {
            let zV = (await window.api.tickets.list()) || [];
            let za = zq => zq && !/^v\d+:/.test(String(zq)) ? String(zq) : null;
            return {
              tickets: zV.slice(0, 40).map(zq => ({
                id: zq.id,
                name: zq.name,
                from: zq.from_code,
                to: zq.to_code,
                date: zq.journey_date,
                train: zq.train_number,
                class: zq.travel_class,
                quota: zq.quota,
                passengers: (zq.passengers || []).length || undefined,
                payment: za(zq.bank_label)
              })),
              total: zV.length,
              pick_note: "If the user wants to edit / delete / test / change one of these and has not said which, call choose_item now (buttons) - do not list them in text or ask for an id."
            };
          }
        case "booking_history":
          {
            let zq = (await window.api.history.list({
              limit: Math.min(Number(jr.limit) || 30, 100),
              irctcId: jr.irctc_account_id == null ? null : Number(jr.irctc_account_id),
              ticketId: jr.ticket_id == null ? null : Number(jr.ticket_id)
            })) || [];
            let zC = jr.days ? Date.now() - Number(jr.days) * 86400000 : null;
            let zJ = zq.filter(zN => !zC || new Date(String(zN.booked_at).replace(" ", "T") + (/[zZ]|[+-]\d\d:?\d\d$/.test(String(zN.booked_at)) ? "" : "Z")).getTime() >= zC);
            let zF = zJ.reduce((zN, zR) => zN + (Number(zR.amount) || 0), 0);
            return {
              count: zJ.length,
              total_amount: Math.round(zF * 100) / 100,
              bookings: zJ.map(zN => ({
                ticket: zN.ticket_name,
                pnr: zN.pnr_masked,
                train: [zN.train_number, zN.train_name].filter(Boolean).join(" "),
                from: zN.from_code,
                to: zN.to_code,
                class: zN.travel_class,
                quota: zN.quota,
                journey_date: zN.journey_date,
                booked_at: zN.booked_at,
                amount: zN.amount,
                payment: zN.payment_method || zN.gateway,
                irctc: zN.irctc_username
              }))
            };
          }
        case "app_settings":
          {
            let zN = (await window.api.settings.get()) || {};
            let zR = zn => zn === "web" || !Array.isArray(zN.methods) || zN.methods.map(zy => String(zy).toLowerCase()).includes(zn);
            let zg = zn => (de.find(([zy]) => zy === String(zn).toLowerCase()) || [null, String(zn)])[1];
            let zK = de.filter(([zn]) => zR(zn)).map(([, zn]) => zn);
            return {
              booking_methods_active: zK,
              active_count: zK.length,
              payment_gateways_enabled: Array.isArray(zN.payment_gateways) ? zN.payment_gateways.map(zn => String(zn).toUpperCase()) : "all",
              fast_mode: !!zN.fast_mode,
              demo_account: !!zN.is_demo,
              ...(zN.is_demo && Array.isArray(zN.demo_methods) ? {
                demo_account_can_use: zN.demo_methods.map(zg)
              } : {})
            };
          }
        case "latest_news":
          {
            let zn = null;
            try {
              zn = await window.api.getNews();
            } catch {}
            let zy = zn && zn.success ? String(zn.news || "").replace(/<[^>]+>/g, " ").replace(/\s+\n/g, "\n").trim() : "";
            if (zy) {
              return {
                news: zy.slice(0, 3000)
              };
            } else {
              return {
                news: null,
                note: "no news right now"
              };
            }
          }
        case "phone_pair_status":
          {
            let zx = null;
            try {
              zx = await window.api.app.pairStatus();
            } catch {}
            if (!zx || zx.ok === !1) {
              return {
                error: "could not read the phone pairing status"
              };
            }
            let zZ = Array.isArray(zx.devices) ? zx.devices : [];
            return {
              pairing_server_running: !!zx.running,
              mode: zx.mode || null,
              relay: zx.relay ? {
                connected: !!zx.relay.connected,
                error: zx.relay.error || undefined
              } : null,
              paired_phones: zZ.map(zr => ({
                name: zr.label || zr.deviceId,
                connected: !!zr.connected,
                via: zr.via || undefined,
                last_seen: zr.lastSeenAt || undefined
              }))
            };
          }
        case "open_window":
          {
            let zr = {
              new_ticket: "new-ticket",
              saved_tickets: "open-ticket",
              irctc_ids: "browser-profile",
              payment: "payment",
              proxies: "proxy",
              app_tokens: "tokens-app",
              web_tokens: "tokens-web",
              backup_transfer: "transfer"
            };
            if (jr.window === "booking_history") {
              window.api.history.open();
              return {
                ok: !0,
                opened: "booking_history"
              };
            }
            let zA = zr[jr.window];
            if (zA) {
              window.api.toolbarAction(zA);
              return {
                ok: true,
                opened: jr.window
              };
            } else {
              return {
                ok: false,
                error: "unknown window - one of " + [...Object.keys(zr), "booking_history"].join(", ")
              };
            }
          }
        case "community_links":
          {
            let zO = Array.isArray(jr.which) && jr.which.length ? jr.which.map(String) : M.map(zm => zm.key);
            let zf = M.filter(zm => zO.includes(zm.key));
            if (!zf.length) {
              return {
                error: "which must be any of " + M.map(zm => zm.key).join(", ")
              };
            }
            if (jr.open && zf.length === 1) {
              try {
                await window.api.openExternal(zf[0].url);
              } catch {}
              return {
                ok: !0,
                opened: zf[0].label
              };
            }
            i1(zm => [...zm, {
              role: "assistant",
              widget: "links",
              links: zf
            }]);
            return {
              ok: !0,
              shown_as_buttons: zf.map(zm => zm.label)
            };
          }
        case "tatkal_readiness":
          return await iW(jr);
        case "find_alternatives":
          return await iu(jr);
        case "duplicate_ticket":
          {
            let zm = await window.api.tickets.get(Number(jr.ticket_id));
            if (!zm) {
              return {
                ok: !1,
                error: "no saved ticket with that id - call list_saved_tickets"
              };
            }
            let zW = await window.api.tickets.duplicate(zm.id);
            let zu;
            if (jr.name) {
              let I1 = String(jr.name).toLowerCase().replace(/[^a-z0-9_]+/g, "_").replace(/^_+|_+$/g, "");
              if (I1) {
                try {
                  await window.api.tickets.update(zW.id, {
                    name: I1
                  }, !0);
                } catch (I2) {
                  zu = I2 && I2.message || "could not rename";
                }
              }
            }
            iq.current.lastSavedId = zW.id;
            let zS = {};
            for (let I3 of ["from", "to", "date", "train", "class", "quota", "passengers", "irctc_account_id", "payment_id", "change_ip"]) {
              if (jr[I3] != null) {
                zS[I3] = jr[I3];
              }
            }
            let zp = null;
            if (Object.keys(zS).length) {
              zp = await iO({
                ticket_id: zW.id,
                ...zS
              });
            }
            let I0 = await ir(zW.id);
            return {
              ok: !0,
              copied_from: zm.name,
              new_ticket: I0,
              ...(zu ? {
                rename_note: zu
              } : {}),
              ...(zp && !zp.ok ? {
                change_error: zp.error
              } : {}),
              ...(zp && zp.availability ? {
                availability: zp.availability
              } : {})
            };
          }
        case "train_info":
          {
            let I4 = await window.api.trains.byNumber(jr.train);
            if (!I4) {
              return {
                error: "train not found - check the number"
              };
            }
            let I5 = {
              number: I4.number,
              name: I4.name,
              from: I4.originCode,
              from_name: I4.origin,
              to: I4.destCode,
              to_name: I4.dest,
              departs: I4.dep ? String(I4.dep).replace(".", ":") : null,
              arrives: I4.arr ? String(I4.arr).replace(".", ":") : null,
              runs_on: ue(I4.daysOfRun),
              classes: I4.classes || []
            };
            if (jr.with_stops && I4.erailId) {
              try {
                I5.stops = ((await window.api.trains.route(I4.erailId)) || []).map(I6 => ({
                  code: I6.code,
                  name: I6.name,
                  arrives: I6.arr ? String(I6.arr).replace(".", ":") : null,
                  departs: I6.dep ? String(I6.dep).replace(".", ":") : null,
                  km: I6.distance
                }));
              } catch {}
            }
            return I5;
          }
        case "train_availability":
          {
            let I6 = String(jr.train || "").replace(/\D/g, "");
            let I7 = await window.api.trains.byNumber(I6);
            let I8 = String(jr.from || I7 && I7.originCode || "").toUpperCase();
            let I9 = String(jr.to || I7 && I7.destCode || "").toUpperCase();
            if (!I6 || !I8 || !I9) {
              return {
                error: "train not found - check the number (or give from/to stations)"
              };
            }
            let Ii = jr.date ? (new Date(jr.date + "T00:00:00").getDay() + 6) % 7 : null;
            let Ij = I7 && /^[01]{7}$/.test(String(I7.daysOfRun || "")) && Ii != null ? String(I7.daysOfRun)[Ii] === "1" : null;
            let Iz = (Array.isArray(jr.classes) && jr.classes.length ? jr.classes : I7 && I7.classes && I7.classes.length ? I7.classes : ["SL", "3A"]).map(IU => String(IU).toUpperCase()).slice(0, 4);
            let II = String(jr.quota || "GN").toUpperCase();
            iG("Checking " + I6 + " " + I8 + " → " + I9 + " on " + S(jr.date) + " (" + Iz.join(", ") + ", " + II + ")…", "info");
            let Ib = await window.api.trains.availability({
              trainNumber: I6,
              from: I8,
              to: I9,
              journeyDate: jr.date,
              classes: Iz,
              quota: II
            });
            let Id = Iz.map(IU => ({
              class: IU,
              status: Ib && Ib.byClass && Ib.byClass[IU] || null,
              fare: Ib && Ib.fareByClass && Ib.fareByClass[IU] || null,
              irctc_message: Ib && Ib.errorByClass && Ib.errorByClass[IU] || undefined
            }));
            Id.filter(IU => IU.status).forEach(IU => i1(IY => [...IY, {
              role: "assistant",
              widget: "avail",
              avail: {
                train: I6,
                name: I7 && I7.name || "",
                cls: IU.class,
                quota: II,
                date: jr.date,
                from: I8,
                to: I9,
                label: IU.status,
                fare: IU.fare,
                status: D(IU.status)
              }
            }]));
            return {
              train: I6,
              name: I7 && I7.name,
              from: I8,
              to: I9,
              date: jr.date,
              quota: II,
              runs_on_date: Ij,
              runs_on: I7 ? ue(I7.daysOfRun) : null,
              classes: Id
            };
          }
        case "cancel_form":
          iq.current.active = !1;
          return {
            ok: !0
          };
        default:
          return {
            error: "unknown tool " + jZ
          };
      }
    } catch (IU) {
      return {
        error: IU && IU.message || "tool failed"
      };
    }
  };
  let j2 = async () => {
    let jZ = iq.current;
    let jr = ++iY.current;
    i5(!0);
    try {
      while (true) {
        let jA = [];
        try {
          jA = ((await window.api.tickets.list()) || []).slice(0, 15).map(jS => "id " + jS.id + ": " + jS.name + " (" + (jS.from_code || "?") + "→" + (jS.to_code || "?") + (jS.journey_date ? ", " + C(jS.journey_date) : "") + ")");
        } catch {}
        let jO = await window.api.pnrAi.agent({
          messages: jZ.session,
          today: oe(),
          context: {
            saved_tickets: jA
          }
        });
        if (iY.current !== jr || iq.current !== jZ || !jZ.active) {
          return;
        }
        if (jO && (jO.out_of_credits || jO.status === 402)) {
          i9(true);
          i7(jS => ({
            ...(jS || {}),
            remaining: 0
          }));
          return;
        }
        if (!jO || !jO.ok || !jO.message) {
          iG(jO && jO.error || "PNR AI could not respond - please try again.", "error");
          return;
        }
        iT(jO);
        let jf = Array.isArray(jO.message.tool_calls) ? jO.message.tool_calls : [];
        let jm = String(jO.message.content || "").trim();
        jZ.session.push({
          role: "assistant",
          content: jm,
          tool_calls: jf
        });
        if (jm) {
          iG(jm);
        }
        if (!jf.length) {
          if (jZ.saved) {
            let jS = jZ.savedId;
            if (jS) {
              i1(jp => [...jp, {
                role: "assistant",
                content: "",
                step: "open",
                options: [{
                  label: "Open ticket",
                  value: Number(jS),
                  step: "open"
                }]
              }]);
            }
            jZ.lastSavedId = jS || jZ.lastSavedId || null;
            jZ.form = {};
            jZ.chosen = {};
            jZ.checked = new Set();
            jZ.saved = false;
            jZ.savedId = null;
            iB.current.data = {};
            ia();
          }
          return;
        }
        let jW = false;
        let ju = new Map();
        for (let jp of jf) {
          let z0 = {};
          try {
            z0 = JSON.parse(jp.arguments || "{}") || {};
          } catch {}
          if (jp.name === "ask_user") {
            if (jW) {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  skipped: "ask one question at a time"
                })
              });
            } else {
              jW = true;
              iF(jp.id, z0);
            }
            continue;
          }
          if (jp.name === "choose_train") {
            if (jW) {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  skipped: "ask one question at a time"
                })
              });
              continue;
            }
            let z3 = ix("choose_train", z0);
            if (z3) {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  error: z3
                })
              });
              continue;
            }
            iJ(z0);
            iG("Finding trains " + z0.from + " → " + z0.to + (z0.date ? " on " + S(z0.date) : "") + "…", "info");
            let {
              running: z4,
              nearby: z5
            } = await iZ(z0);
            if (iY.current !== jr || iq.current !== jZ) {
              return;
            }
            if (!z4.length) {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  trains: [],
                  from_nearby_stations: z5.slice(0, 8),
                  note: "no train boards at " + z0.from + " and gets off at " + z0.to + " on that date in that class. Tell the user; offer another date or class, or the trains from nearby stations listed (they board/alight at boards_at / gets_off_at - resolve that station and use it)"
                })
              });
              continue;
            }
            let z6 = Array.isArray(z0.suggested) ? z0.suggested.map(z9 => (String(z9).match(/\d{4,5}/) || [""])[0]).filter(Boolean) : [];
            let z7 = z0.auto_pick && z6.length ? z4.find(z9 => z9.number === z6[0]) : null;
            if (z7) {
              iJ({
                train: z7.number
              });
              let z9 = jZ.form && jZ.form.quota || "TQ";
              let zi = await j0({
                train: z7.number,
                from: z0.from,
                to: z0.to,
                date: z0.date,
                class: z0.class,
                quota: z9
              });
              if (iY.current !== jr || iq.current !== jZ) {
                return;
              }
              jZ.chosen.train = z7.number;
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  number: z7.number,
                  name: z7.name,
                  chosen_by: "auto - the user named this train",
                  availability: {
                    ...zi,
                    checked_with: {
                      class: z0.class,
                      quota: z9
                    }
                  }
                })
              });
              continue;
            }
            let z8 = [...z4.filter(zj => z6.includes(zj.number)), ...z4.filter(zj => !z6.includes(zj.number))].slice(0, 10);
            jW = true;
            iN(jp.id, "train", z8.map(zj => ({
              id: zj.number,
              name: zj.name,
              label: zj.number + " " + zj.name + (zj.departs ? " - " + zj.departs : "")
            })), z0.question || "Which train " + z0.from + " → " + z0.to + (z0.date ? " on " + S(z0.date) : "") + "?", {
              from: z0.from,
              to: z0.to,
              date: z0.date,
              class: z0.class
            });
            continue;
          }
          if (jp.name === "choose_saved_ticket") {
            if (jW) {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  skipped: "ask one question at a time"
                })
              });
              continue;
            }
            let zj = [];
            try {
              zj = (await window.api.tickets.list()) || [];
            } catch {}
            if (iY.current !== jr || iq.current !== jZ) {
              return;
            }
            if (!zj.length) {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  tickets: [],
                  note: "the user has no saved tickets - offer to create one"
                })
              });
              continue;
            }
            jW = true;
            iN(jp.id, "saved", [...zj.slice(0, 20).map(zz => ({
              id: zz.id,
              label: (zz.name || "#" + zz.id) + " · " + (zz.from_code || "?") + " → " + (zz.to_code || "?") + (zz.journey_date ? " · " + C(zz.journey_date) : ""),
              tk: {
                id: zz.id,
                name: zz.name,
                from: zz.from_code,
                to: zz.to_code,
                date: zz.journey_date,
                train: zz.train_number,
                class: zz.travel_class,
                quota: zz.quota
              }
            })), {
              id: "__new__",
              label: "➕ Create a new form"
            }], z0.question || "Which saved ticket should I book?");
            continue;
          }
          if (jp.name === "confirm_booking") {
            if (jW) {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  skipped: "ask one question at a time"
                })
              });
              continue;
            }
            let zz = Number(z0.ticket_id);
            let zI = iA(zz) ? await ir(zz) : null;
            if (iY.current !== jr || iq.current !== jZ) {
              return;
            }
            if (!zI) {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  error: "ticket_id must be the ticket the user picked (choose_saved_ticket) or just saved here"
                })
              });
              continue;
            }
            jW = true;
            let zb = [{
              id: "yes",
              label: "✅ Yes, start booking"
            }, {
              id: "change",
              label: "✏️ Change something"
            }];
            jZ.pendingAsk = {
              id: jp.id,
              kind: "confirm",
              items: zb,
              ctx: {
                ticket_id: zz,
                version: (jZ.ticketVersion || {})[zz] || 0
              }
            };
            i1(zd => [...zd, {
              role: "assistant",
              content: String(z0.question || "Please check " + zI.name + " before I start booking:"),
              step: "agent",
              widget: "ticket-card",
              ticket: zI,
              options: zb.map((zU, zY) => ({
                label: zU.label,
                value: "__choice__:" + zY
              }))
            }]);
            continue;
          }
          if (jp.name === "start_booking") {
            let zd = Number(z0.ticket_id);
            let zU = null;
            if (iE) {
              if (iB.current.active && iB.current.booking) {
                zU = "a booking is already running - the user must finish or cancel it first";
              } else if (iA(zd)) {
                if (!jZ.confirmed || Number(jZ.confirmed.ticket_id) !== zd || jZ.confirmed.version !== ((jZ.ticketVersion || {})[zd] || 0)) {
                  zU = "the user has not confirmed the CURRENT details of this ticket - call confirm_booking first";
                }
              } else {
                zU = "ticket_id must be one the user picked with choose_saved_ticket (or the ticket just saved here)";
              }
            } else {
              zU = "booking saved tickets is a Premium feature - tell the user and suggest upgrading";
            }
            let zY = null;
            if (!zU) {
              try {
                zY = ((await window.api.tickets.list()) || []).find(zM => Number(zM.id) === zd) || null;
              } catch {}
              if (!zY) {
                zU = "that ticket no longer exists";
              }
            }
            if (zU) {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  ok: false,
                  error: zU
                })
              });
              continue;
            }
            jZ.session.push({
              role: "tool",
              tool_call_id: jp.id,
              content: JSON.stringify({
                ok: true,
                started: true
              })
            });
            iC();
            if (iY.current === jr) {
              i5(false);
            }
            await jC({
              id: zY.id,
              name: zY.name,
              from: zY.from_code,
              to: zY.to_code,
              date: zY.journey_date
            });
            return;
          }
          if (["delete_item", "remove_old_tickets", "clean_browser", "clear_app_cache"].includes(jp.name)) {
            if (jW) {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  skipped: "ask one question at a time"
                })
              });
              continue;
            }
            let zM;
            try {
              zM = await im(jp.name, z0);
            } catch (zh) {
              zM = {
                error: zh && zh.message || "failed"
              };
            }
            if (iY.current !== jr || iq.current !== jZ) {
              return;
            }
            if (zM.error || zM.result) {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify(zM.result || {
                  ok: false,
                  error: zM.error
                })
              });
              continue;
            }
            jW = true;
            let zP = [{
              id: "yes",
              label: zM.yes
            }, {
              id: "no",
              label: "Cancel"
            }];
            jZ.pendingAsk = {
              id: jp.id,
              kind: "act",
              items: zP,
              ctx: {
                run: zM.run
              }
            };
            i1(zH => [...zH, {
              role: "assistant",
              content: "**" + zM.title + "**\n" + zM.detail,
              step: "agent",
              options: zP.map((zs, zL) => ({
                label: zs.label,
                value: "__choice__:" + zL
              }))
            }]);
            continue;
          }
          if (jp.name === "buy_premium_pass") {
            if (jW) {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  skipped: "ask one question at a time"
                })
              });
              continue;
            }
            jW = true;
            jZ.pendingAsk = {
              id: jp.id,
              kind: "premium"
            };
            i1(zH => [...zH, {
              role: "assistant",
              content: String(z0.question || "Pick a plan and pay with the UPI QR - I will confirm as soon as the payment lands."),
              step: "agent",
              widget: "premium"
            }]);
            continue;
          }
          if (jp.name === "add_irctc_account" || jp.name === "set_irctc_password") {
            if (jW) {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  skipped: "ask one question at a time"
                })
              });
              continue;
            }
            let zH = jp.name === "add_irctc_account";
            let zs = null;
            if (!zH) {
              try {
                zs = z0.id ? await window.api.irctc.get(Number(z0.id)) : null;
              } catch {}
              if (!zs) {
                jZ.session.push({
                  role: "tool",
                  tool_call_id: jp.id,
                  content: JSON.stringify({
                    ok: false,
                    error: "no IRCTC account with that id - call list_irctc_accounts"
                  })
                });
                continue;
              }
            }
            jW = true;
            jZ.pendingAsk = {
              id: jp.id,
              kind: "secret",
              ctx: {
                mode: zH ? "add" : "password",
                accountId: zs ? zs.id : null,
                username: zs ? zs.username : null
              }
            };
            i1(zL => [...zL, {
              role: "assistant",
              step: "agent",
              widget: "secret",
              content: zH ? "Enter the IRCTC ID below. The password stays on this PC - it is not sent to the AI." : "Enter the new password for " + zs.username + ". It stays on this PC - it is not sent to the AI.",
              secret: {
                mode: zH ? "add" : "password",
                username: zH ? String(z0.username || "") : zs.username,
                mobile: zH ? String(z0.mobile || "") : ""
              }
            }]);
            continue;
          }
          if (jp.name === "choose_item") {
            if (jW) {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  skipped: "ask one question at a time"
                })
              });
              continue;
            }
            let zL = String(z0.type || "");
            let zl = zo => zo ? "" : " · off";
            let zB = [];
            try {
              if (zL === "irctc") {
                zB = ((await window.api.irctc.list()) || []).map(zo => ({
                  id: zo.id,
                  label: "" + zo.username + zl(zo.is_active)
                }));
              } else if (zL === "proxy") {
                zB = ((await window.api.proxies.list()) || []).map(zo => ({
                  id: zo.id,
                  label: "" + (zo.label || zo.host + ":" + zo.port) + zl(zo.is_active)
                }));
              } else if (zL === "payment") {
                zB = ((await window.api.banks.list()) || []).map(zo => ({
                  id: zo.id,
                  label: "" + w(zo) + zl(zo.is_active)
                }));
              } else if (zL === "ticket") {
                zB = ((await window.api.tickets.list()) || []).map(zo => ({
                  id: zo.id,
                  label: zo.name + " · " + (zo.from_code || "?") + " → " + (zo.to_code || "?") + (zo.journey_date ? " · " + C(zo.journey_date) : "")
                }));
              }
            } catch {}
            if (iY.current !== jr || iq.current !== jZ) {
              return;
            }
            if (!["irctc", "proxy", "payment", "ticket"].includes(zL)) {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  error: "type must be irctc, proxy, payment or ticket"
                })
              });
              continue;
            }
            if (!zB.length) {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  items: [],
                  note: "the user has no saved " + (zL === "irctc" ? "IRCTC IDs" : zL === "proxy" ? "proxies" : zL === "payment" ? "payment methods" : "tickets") + " yet"
                })
              });
              continue;
            }
            jW = true;
            let zE = {
              irctc: "IRCTC ID",
              proxy: "proxy",
              payment: "payment method",
              ticket: "ticket"
            }[zL];
            iN(jp.id, "item", zB.slice(0, 20), z0.question || "Which " + zE + "?", {
              type: zL
            });
            continue;
          }
          if (jp.name === "choose_ip") {
            if (jW) {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  skipped: "ask one question at a time"
                })
              });
              continue;
            }
            let zo = [];
            try {
              zo = (await window.api.proxies.active()) || [];
            } catch {}
            if (iY.current !== jr || iq.current !== jZ) {
              return;
            }
            if (!zo.length) {
              jZ.chosen.ip = null;
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  ip: "Home IP",
                  proxy_id: null,
                  chosen_by: "only option (no saved proxies)"
                })
              });
              continue;
            }
            jW = true;
            iN(jp.id, "ip", [{
              id: "home",
              label: "Home IP"
            }, ...zo.map(zc => ({
              id: zc.id,
              label: String(zc.label || zc.host)
            }))], z0.question || "Which IP should this ticket use?");
            continue;
          }
          if (jp.name === "choose_irctc_account" || jp.name === "choose_payment_method") {
            let zc = jp.name === "choose_irctc_account" ? "irctc" : "payment";
            if (jW) {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  skipped: "ask one question at a time"
                })
              });
              continue;
            }
            let zQ = [];
            try {
              zQ = zc === "irctc" ? ((await window.api.irctc.listActive()) || []).map(zD => ({
                id: zD.id,
                label: String(zD.username)
              })) : ((await window.api.banks.listActive()) || []).map(zD => ({
                id: zD.id,
                label: w(zD)
              }));
            } catch {}
            if (zQ.length) {
              if (zQ.length === 1) {
                jZ.chosen[zc] = zQ[0].id;
                jZ.session.push({
                  role: "tool",
                  tool_call_id: jp.id,
                  content: JSON.stringify({
                    id: zQ[0].id,
                    [zc === "irctc" ? "username" : "label"]: zQ[0].label,
                    chosen_by: "only one saved"
                  })
                });
              } else {
                jW = true;
                iN(jp.id, zc, zQ, z0.question);
              }
            } else {
              jZ.session.push({
                role: "tool",
                tool_call_id: jp.id,
                content: JSON.stringify({
                  error: zc === "irctc" ? "No IRCTC accounts are saved - the user must add one in the Tokens window first." : "No payment methods are saved - the user must add one in the Payment window first."
                })
              });
            }
            continue;
          }
          let z1 = jp.name + "|" + (jp.arguments || "");
          let z2 = ju.has(z1) ? ju.get(z1) : await j1(jp.name, z0);
          ju.set(z1, z2);
          if (iY.current !== jr || iq.current !== jZ) {
            return;
          }
          jZ.session.push({
            role: "tool",
            tool_call_id: jp.id,
            content: JSON.stringify(z2)
          });
          if (!jZ.active) {
            iC();
            iG("Okay - cancelled. Tap New form any time.");
            return;
          }
        }
        if (jW) {
          return;
        }
      }
    } finally {
      if (iY.current === jr) {
        i5(false);
      }
    }
  };
  let j3 = (jZ, jr, jA, jO) => {
    iB.current.awaitChip = {
      content: jZ,
      step: jr,
      options: jA || null,
      widget: jO || null
    };
    ik(jZ, jr, jA, jO);
  };
  let j4 = async () => {
    let jZ = iB.current.data;
    iB.current.awaitText = null;
    iB.current.awaitChip = null;
    ia();
    if (jZ.from_code) {
      if (jZ.to_code) {
        if (jZ.date) {
          if (jZ.travel_class) {
            if (jZ.quota) {
              if (jZ.train_number) {
                if (we(jZ)) {
                  if (jZ.irctc_id) {
                    if (jZ.bank_id) {
                      return jI();
                    } else {
                      return jz();
                    }
                  } else {
                    return jj();
                  }
                } else {
                  return ji();
                }
              } else {
                return j8();
              }
            } else {
              jZ.quota = "TQ";
              iQ("Quota: TQ - Tatkal ✓");
              return j4();
            }
          } else {
            return j7();
          }
        } else {
          return j6();
        }
      } else {
        return j5("to", iB.current.job.to);
      }
    } else {
      return j5("from", iB.current.job.from);
    }
  };
  let j5 = async (jZ, jr) => {
    if (!String(jr || "").trim()) {
      iB.current.awaitText = {
        kind: jZ
      };
      iG((jZ === "from" ? "Where are you travelling FROM?" : "Where are you travelling TO?") + " Type the station name or code:");
      return;
    }
    let jA = await ae(jr);
    if (jA.resolved) {
      iB.current.data[jZ + "_code"] = jA.resolved.code;
      iB.current.data[jZ + "_name"] = jA.resolved.name;
      iQ((jZ === "from" ? "From" : "To") + ": " + jA.resolved.code + " - " + jA.resolved.name + " ✓");
      await j4();
    } else if (jA.candidates) {
      j3("Which \"" + jr + "\" (" + (jZ === "from" ? "From" : "To") + ")?", jZ, jA.candidates.map(jO => ({
        label: jO.code + " - " + jO.name,
        value: jO
      })));
    } else {
      iB.current.awaitText = {
        kind: jZ
      };
      iG("I couldn't find a station matching \"" + jr + "\". Type the " + (jZ === "from" ? "origin" : "destination") + " station name or code:");
    }
  };
  let j6 = () => {
    let jZ = "What date is the journey?";
    if (iB.current.dateRejected) {
      jZ = iB.current.dateRejected + " can't be used - Tatkal opens the day before travel, so pick tomorrow or later:";
      iB.current.dateRejected = null;
    }
    j3(jZ, "date", [{
      label: "Tomorrow (" + C(_(1)) + ")",
      value: _(1)
    }, {
      label: "Day after (" + C(_(2)) + ")",
      value: _(2)
    }], "date");
  };
  let j7 = () => j3("Which class?", "class", u.map(jZ => ({
    label: jZ,
    value: jZ
  })));
  let j8 = async () => {
    let jZ = iB.current.data;
    let jr = iB.current.job || {};
    let jA = String(jr.train || "").trim().toLowerCase();
    let jO = jA.replace(/\D/g, "");
    if (jO.length >= 3) {
      let z1 = [];
      try {
        z1 = await window.api.trains.list(jZ.from_code, jZ.to_code);
      } catch {}
      let z2 = (z1 || []).find(z5 => String(z5.number || "").replace(/\D/g, "") === jO);
      let z3 = z2 ? String(z2.number).trim() : jO;
      let z4 = z2 ? z2.name : jr.train_name || "";
      iQ("Train: " + z3 + (z4 ? " - " + z4 : "") + " ✓");
      await jd("train", {
        number: z3,
        name: z4
      });
      return;
    }
    iG("Finding trains…", "info");
    let jf = [];
    try {
      jf = await window.api.trains.list(jZ.from_code, jZ.to_code);
    } catch {}
    if (!jf || !jf.length) {
      iB.current.awaitText = {
        kind: "train"
      };
      iG("I couldn't find trains for " + jZ.from_code + " → " + jZ.to_code + " right now. Type the train number, or type \"cancel\".");
      return;
    }
    let jm = jZ.date ? (new Date(jZ.date + "T00:00:00").getDay() + 6) % 7 : null;
    let jW = z5 => jm == null || !/^[01]{7}$/.test(String(z5.daysOfRun || "")) || String(z5.daysOfRun)[jm] === "1";
    let ju = z5 => !jZ.travel_class || !Array.isArray(z5.classes) || !z5.classes.length || z5.classes.includes(jZ.travel_class);
    let jS = jf.filter(z5 => jW(z5) && ju(z5));
    if (!jS.length) {
      j3("No train I know of runs " + jZ.from_code + " → " + jZ.to_code + " on " + S(jZ.date) + (jZ.travel_class ? " in " + jZ.travel_class : "") + ". Pick another date:", "rundate", [{
        label: "Tomorrow (" + C(_(1)) + ")",
        value: _(1)
      }, {
        label: "Day after (" + C(_(2)) + ")",
        value: _(2)
      }], "rundate");
      return;
    }
    let jp = z5 => {
      if (!jA) {
        return !1;
      }
      let z6 = String(z5.number || "").toLowerCase();
      let z7 = String(z5.name || "").toLowerCase();
      return z6.startsWith(jA) || z6.includes(jA) || z7.includes(jA);
    };
    let z0 = jA ? jS.slice().sort((z5, z6) => !!jp(z6) - +!!jp(z5)) : jS;
    j3("Trains running " + jZ.from_code + " → " + jZ.to_code + (jZ.date ? " on " + S(jZ.date) : "") + (jZ.travel_class ? " (" + jZ.travel_class + ")" : "") + ":", "train", z0.slice(0, 12).map(z5 => ({
      label: z5.number + " - " + z5.name + (z5.dep ? " · " + String(z5.dep).replace(".", ":") : ""),
      value: {
        number: String(z5.number).trim(),
        name: z5.name
      },
      sub: jp(z5) ? "match" : null
    })));
  };
  let j9 = async () => {
    let jZ = iB.current.data;
    iG("Checking live availability for your train…", "info");
    try {
      let jr = await window.api.trains.availability({
        trainNumber: jZ.train_number,
        from: jZ.from_code,
        to: jZ.to_code,
        journeyDate: jZ.date,
        classes: [jZ.travel_class],
        quota: jZ.quota || "GN"
      });
      let jA = jr && jr.ok && jr.byClass ? jr.byClass[jZ.travel_class] : null;
      let jO = jr && jr.fareByClass ? jr.fareByClass[jZ.travel_class] : null;
      let jf = jr && jr.errorByClass ? jr.errorByClass[jZ.travel_class] : null;
      if (jA) {
        i1(jm => [...jm, {
          role: "assistant",
          widget: "avail",
          avail: {
            train: jZ.train_number,
            name: jZ.train_name,
            cls: jZ.travel_class,
            quota: jZ.quota,
            date: jZ.date,
            from: jZ.from_code,
            to: jZ.to_code,
            label: jA,
            fare: jO,
            status: D(jA)
          }
        }]);
        return !0;
      }
      if (jf && /no valid profile|not run|does not run/i.test(jf)) {
        iG("Train " + jZ.train_number + " doesn't run from " + jZ.from_code + " on " + S(jZ.date) + ". Finding the next dates it runs…", "info");
        let jm = [];
        try {
          let jW = await window.api.trains.runDays({
            trainNumber: jZ.train_number,
            trainName: jZ.train_name,
            from: jZ.from_code,
            to: jZ.to_code,
            startDate: b(jZ.quota),
            klass: jZ.travel_class,
            quota: jZ.quota,
            days: 8,
            limit: 3
          });
          jm = jW && jW.dates || [];
        } catch {}
        j3(jm.length ? "Train " + jZ.train_number + " runs on these dates - pick one (or choose another):" : "I couldn't find a run date for " + jZ.train_number + " in the next week. Pick another date:", "rundate", [...jm.map(ju => ({
          label: S(ju.date) + " · " + ju.label,
          value: ju.date
        })), {
          label: "Another train on " + S(jZ.date),
          value: "__other_train__"
        }], "rundate");
        return !1;
      }
      iG(jf ? "Availability: IRCTC says \"" + jf + "\" (you can still save this ticket)." : "Live availability not found right now (you can still save this ticket).", "info");
      return !0;
    } catch {
      iG("Availability check failed (you can still save this ticket).", "info");
      return !0;
    }
  };
  let ji = () => ik("Add passenger details:", "pax", null, "pax");
  let jj = async () => {
    let jZ = [];
    try {
      jZ = await window.api.irctc.listActive();
    } catch {}
    if (!jZ || !jZ.length) {
      iG("⚠️ No IRCTC accounts are saved. Add one in the Tokens window first, then start again.");
      iV();
      return;
    }
    j3("Which IRCTC account?", "account", jZ.map(jr => ({
      label: jr.username,
      value: {
        id: jr.id,
        username: jr.username
      }
    })));
  };
  let jz = async () => {
    let jZ = [];
    try {
      jZ = await window.api.banks.listActive();
    } catch {}
    if (!jZ || !jZ.length) {
      iG("⚠️ No payment methods are saved. Add one in the Payment window first.");
      iV();
      return;
    }
    let jr = iB.current.job && iB.current.job.gateway;
    j3("Which payment method?", "payment", jZ.map(jA => ({
      label: w(jA),
      value: {
        id: jA.id,
        label: w(jA)
      },
      sub: ye(jA, jr) ? "match" : null
    })));
  };
  let jI = () => {
    let jZ = iB.current.data;
    j3("All set:\n• " + jZ.from_code + " → " + jZ.to_code + " · " + S(jZ.date) + "\n• Train " + jZ.train_number + " · " + jZ.travel_class + "/" + jZ.quota + "\n• " + jZ.irctc_name + " · " + jZ.bank_label + "\n• " + jZ.pax.map(jr => jr.name + " (" + jr.age + jr.gender + ")").join(", "), "save", [{
      label: "Save ticket ✓",
      value: "save"
    }, {
      label: "Cancel",
      value: "cancel",
      step: "cancel"
    }]);
  };
  let jb = async () => {
    let jZ = iB.current.data;
    let jr = iB.current.job || {};
    let jA = jZ.pax.map(z0 => ({
      name: String(z0.name).trim(),
      age: String(z0.age).trim(),
      gender: ve(z0.gender),
      berth: "No Preference",
      food: "No Preference",
      childBerth: !0
    }));
    let jO = jr.phone ? String(jr.phone).replace(/\D/g, "").slice(-10) : "";
    let jf = jA[0] && jA[0].name ? jA[0].name.split(/\s+/)[0].toLowerCase() : "";
    let jm = {
      name: (jZ.from_code + "_" + jZ.to_code + (jf ? "_" + jf : "")).toLowerCase(),
      proxy_id: null,
      from_code: jZ.from_code,
      to_code: jZ.to_code,
      journey_date: jZ.date,
      train_number: String(jZ.train_number || ""),
      travel_class: jZ.travel_class || null,
      quota: jZ.quota || null,
      irctc_id: jZ.irctc_id ? Number(jZ.irctc_id) : null,
      bank_id: jZ.bank_id ? Number(jZ.bank_id) : null,
      alternate_bank_ids: [],
      mobile: /^[6-9]\d{9}$/.test(jO) ? jO : be(),
      max_fare: null,
      auto_upgrade: !1,
      book_only_if_cnf: !0,
      insurance: !1,
      no_food: !0,
      manual_captcha: !1,
      passengers: jA,
      boarding_station: jZ.from_code
    };
    let jW = jm.name;
    let ju = new Set();
    try {
      ((await window.api.tickets.list()) || []).forEach(z0 => {
        if (z0 && z0.name) {
          ju.add(String(z0.name).toLowerCase());
        }
      });
    } catch {}
    let jS = 1;
    let jp = z0 => z0 <= 1 ? jW : jW + "_" + z0;
    while (ju.has(jp(jS))) {
      jS++;
    }
    iG("Saving ticket…", "info");
    for (let z0 = 0; z0 < 6; z0++) {
      jm.name = jp(jS);
      try {
        let z1 = await window.api.tickets.create(jm);
        iV();
        let z2 = jm.name === jW ? "" : "\nSaved as \"" + jm.name + "\" (\"" + jW + "\" was already taken).";
        if (z1) {
          ik("Ticket saved ✓ - it's ready in your Tickets." + z2, "open", [{
            label: "Open ticket",
            value: Number(z1),
            step: "open"
          }]);
        } else {
          iG("Ticket saved ✓" + z2);
        }
        return;
      } catch (z3) {
        let z4 = z3 && z3.message || "";
        if (/already exists/i.test(z4)) {
          jS++;
          continue;
        }
        iG("Could not save the ticket: " + (z4 || "unknown error"));
        iV();
        return;
      }
    }
    iG("Could not save the ticket: no free name found - please rename an older ticket.");
    iV();
  };
  let jd = async (jZ, jr) => {
    let jA = iB.current.data;
    try {
      if (jZ === "from") {
        jA.from_code = jr.code;
        jA.from_name = jr.name;
      } else if (jZ === "to") {
        jA.to_code = jr.code;
        jA.to_name = jr.name;
      } else if (jZ === "date") {
        jA.date = jr;
      } else if (jZ === "class") {
        jA.travel_class = jr;
      } else if (jZ === "quota") {
        jA.quota = jr;
      } else if (jZ === "train") {
        jA.train_number = jr.number;
        jA.train_name = jr.name;
        ia();
        if ((await j9()) === !1) {
          return;
        }
      } else if (jZ === "rundate") {
        if (jr === "__other_train__") {
          jA.train_number = null;
          jA.train_name = null;
          if (iB.current.job) {
            iB.current.job.train = null;
          }
        } else {
          jA.date = jr;
          ia();
          if (jA.train_number && (await j9()) === !1) {
            return;
          }
        }
      } else if (jZ === "account") {
        jA.irctc_id = jr.id;
        jA.irctc_name = jr.username;
      } else if (jZ === "payment") {
        jA.bank_id = jr.id;
        jA.bank_label = jr.label;
      } else if (jZ === "pax") {
        jA.pax = jr;
      }
      await j4();
    } catch {
      iG("Something went wrong setting up the booking. Please try again.");
      iV();
    }
  };
  let jU = async (jZ, jr) => {
    iB.current.awaitChip = null;
    let jA = jr.step || jZ;
    if (jA === "save") {
      return jb();
    }
    if (jA === "cancel") {
      if (iB.current.booking && iB.current.ticketId) {
        try {
          window.api.booking.stop({
            ticketId: iB.current.ticketId,
            slot: iB.current.slot
          });
        } catch {}
      }
      iV();
      iG("Booking cancelled. Ask me anything else! 🙂");
      return;
    }
    if (jA === "open") {
      try {
        window.api.tickets.open(jr.value);
      } catch {}
      return;
    }
    if (jA === "agent") {
      return ig(String(jr.value));
    }
    if (jA === "new-form-chip") {
      iV();
      jw();
      return;
    }
    if (jA === "book-pick") {
      return jC(jr.value);
    }
    if (jA === "book-confirm") {
      try {
        window.api.booking.confirmFare({
          sessionKey: iB.current.sessionKey,
          accept: !!jr.value
        });
      } catch {}
      iG(jr.value ? "Okay, continuing..." : "Cancelling the booking...", "info");
      return;
    }
    if (jA === "book-gateway") {
      try {
        window.api.booking.chooseGateway({
          sessionKey: iB.current.sessionKey,
          choice: jr.value
        });
      } catch {}
      iG("Continuing with payment...", "info");
      return;
    }
    await jd(jA, jr.value);
  };
  let jY = async (jZ, jr, jA) => {
    iv(jZ, jr.label);
    iX(jr.label);
    await jU(jA, jr);
  };
  let jM = async jZ => {
    let jr = iB.current.awaitChip;
    if (!jr) {
      iG("Please pick one of the options above.");
      return;
    }
    if (jr.step === "date" || jr.step === "rundate") {
      let jO = _e(jZ);
      let jf = b(iB.current.data && iB.current.data.quota);
      if (jO && jO >= jf) {
        iB.current.awaitChip = null;
        await jd(jr.step, jO);
        return;
      }
      if (jO && jO < jf) {
        iG("Tatkal can't be booked for that date - the journey must be " + (jf === _(1) ? "tomorrow" : "today") + " or later. Pick a date:");
        j3(jr.content || "What date is the journey?", jr.step, jr.options, jr.widget);
        return;
      }
    }
    let jA = Ne(jr.options, jZ);
    if (jA) {
      await jU(jr.step, jA);
      return;
    }
    await jh(jZ);
  };
  let jP = () => {
    let jZ = iB.current.data || {};
    return {
      from: jZ.from_code ? jZ.from_code + " - " + (jZ.from_name || "") : null,
      to: jZ.to_code ? jZ.to_code + " - " + (jZ.to_name || "") : null,
      date: jZ.date || null,
      class: jZ.travel_class || null,
      quota: jZ.quota || null,
      train: jZ.train_number ? "" + jZ.train_number + (jZ.train_name ? " - " + jZ.train_name : "") : null,
      passengers: Array.isArray(jZ.pax) ? jZ.pax.map(jr => jr.name + " " + jr.age + jr.gender) : [],
      irctc_account: jZ.irctc_name || null,
      payment: jZ.bank_label || null
    };
  };
  let jh = async jZ => {
    let jr = iB.current.awaitChip;
    let jA = jr ? {
      question: jr.content,
      options: (jr.options || []).map(ju => ju.label)
    } : null;
    let jO = () => {
      if (jr) {
        j3(jr.content, jr.step, jr.options, jr.widget);
      }
    };
    i5(!0);
    let jf = null;
    try {
      jf = await window.api.pnrAi.interpret({
        text: jZ,
        state: jP(),
        pending: jA,
        today: oe()
      });
    } catch {} finally {
      i5(!1);
    }
    if (jf && (jf.out_of_credits || jf.status === 402)) {
      i9(!0);
      i7(ju => ({
        ...(ju || {}),
        remaining: 0
      }));
      return;
    }
    iT(jf);
    let jm = jf && jf.ok ? jf.result : null;
    if (!jm) {
      iG(jf && jf.error || "I couldn't reach PNR AI just now - try again, or pick an option.");
      jO();
      return;
    }
    let jW = String(jm.reply || "").trim();
    if (jm.action === "cancel") {
      await jU("cancel", {
        step: "cancel"
      });
      return;
    }
    if (jm.action === "pick") {
      let ju = jr && Array.isArray(jr.options) ? jr.options[jm.option] : null;
      if (ju) {
        if (jW) {
          iQ(jW);
        }
        await jU(jr.step, ju);
        return;
      }
    }
    if (jm.action === "update" || jm.action === "list_trains") {
      await jH(jm.fields || {}, jm.action === "list_trains", jW);
      return;
    }
    iG(jW || "Okay.");
    jO();
  };
  let jH = async (jZ, jr, jA) => {
    let jO = iB.current;
    let jf = jO.data;
    let jm = jO.job ||= {};
    jO.awaitChip = null;
    jO.awaitText = null;
    let jW = !1;
    let ju = [];
    if (jZ.from || jZ.to) {
      if (jZ.from) {
        jf.from_code = null;
        jf.from_name = null;
        jm.from = jZ.from;
      }
      if (jZ.to) {
        jf.to_code = null;
        jf.to_name = null;
        jm.to = jZ.to;
      }
      jf.train_number = null;
      jf.train_name = null;
      jm.train = null;
    }
    if (jZ.quota) {
      jf.quota = jZ.quota;
      jW = true;
    }
    if (jZ.class) {
      jf.travel_class = jZ.class;
      jW = true;
    }
    if (jZ.date) {
      if (jZ.date < b(jf.quota)) {
        ju.push(T(jZ.date) + " can't be used - Tatkal opens the day before travel, so it must be tomorrow or later.");
      } else {
        jf.date = jZ.date;
        jW = true;
      }
    }
    if (jZ.train) {
      jf.train_number = null;
      jf.train_name = null;
      jm.train = jZ.train;
      jW = false;
    } else if (jr) {
      jf.train_number = null;
      jf.train_name = null;
      jm.train = null;
      jW = false;
    }
    if (jA) {
      iQ(jA);
    }
    ju.forEach(iQ);
    ia();
    if (!jW || !jf.train_number || !jf.date || !jf.travel_class || (await j9()) !== false) {
      await j4();
    }
  };
  let js = async (jZ, jr) => {
    let jA = iq.current;
    let jO = jA.pendingAsk;
    if (!jA.active || !jO || jO.kind !== "secret") {
      return;
    }
    let jf = jO.ctx.mode === "add";
    let jm;
    if (!jr) {
      jm = {
        cancelled: !0
      };
    } else {
      try {
        if (jf) {
          let jW = String(jr.username || "").trim();
          let ju = ((await window.api.irctc.list()) || []).find(jS => String(jS.username).toLowerCase() === jW.toLowerCase());
          if (ju) {
            jm = {
              ok: !1,
              error: jW + " is already saved (id " + ju.id + ")"
            };
          } else {
            let jS = String(jr.mobile || "").replace(/\D/g, "").slice(-10) || null;
            jm = {
              ok: !0,
              id: await window.api.irctc.create({
                username: jW,
                password: jr.password,
                mobile: jS
              }),
              username: jW
            };
          }
        } else {
          await window.api.irctc.update(jO.ctx.accountId, {
            password: jr.password
          });
          jm = {
            ok: !0,
            id: jO.ctx.accountId,
            username: jO.ctx.username,
            password_changed: !0
          };
        }
      } catch (jp) {
        jm = {
          ok: !1,
          error: jp && jp.message || "save failed"
        };
      }
    }
    iv(jZ, jr ? jm.ok ? jf ? "Saved " + jm.username : "Password updated" : "Not saved" : "Cancelled");
    iX(jr ? jf ? "Add IRCTC ID " + String(jr.username || "").trim() : "New password for " + jO.ctx.username : "Cancel");
    jA.pendingAsk = null;
    jA.session.push({
      role: "tool",
      tool_call_id: jO.id,
      content: JSON.stringify(jm)
    });
    iR(jA);
    await j2();
  };
  let jL = async (jZ, jr, jA) => {
    let jO = iq.current;
    let jf = jO.pendingAsk;
    if (!jO.active || !jf || jf.kind !== "premium") {
      return;
    }
    iv(jZ, jr ? "Premium active ✓" : "Closed");
    if (jr) {
      try {
        window.api.dailyPass.notifyChanged();
      } catch {}
      try {
        let jW = await window.api.pnrAi.credits();
        if (jW) {
          i7(jW);
        }
      } catch {}
    }
    let jm = Number(jA) > 0 ? new Date(Number(jA) * 1000).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short"
    }) + " IST" : null;
    jO.pendingAsk = null;
    jO.session.push({
      role: "tool",
      tool_call_id: jf.id,
      content: JSON.stringify(jr ? {
        paid: !0,
        premium_valid_until: jm
      } : {
        paid: !1,
        note: "the user closed the payment without paying"
      })
    });
    iR(jO);
    await j2();
  };
  let jl = async (jZ, jr) => {
    iv(jZ, S(jr));
    iX(S(jr));
    iB.current.awaitChip = null;
    await jd("rundate", jr);
  };
  let jB = async (jZ, jr) => {
    iv(jZ, S(jr));
    iX(S(jr));
    iB.current.awaitChip = null;
    await jd("date", jr);
  };
  let jE = async (jZ, jr) => {
    let jA = jr.map(jO => jO.name + " " + jO.age + jO.gender).join(", ");
    iv(jZ, jA);
    iB.current.awaitChip = null;
    iX("Passengers: " + jA);
    await jd("pax", jr);
  };
  let jo = (jZ, jr) => {
    iv(jZ, S(jr));
    iX(S(jr));
    try {
      window.api.booking.confirmDate({
        sessionKey: iB.current.sessionKey,
        date: jr
      });
    } catch {}
    iG("Updating the date...", "info");
  };
  let jc = async jZ => {
    if (!jZ || !jZ.pnr) {
      iG("The ticket PDF is not available yet.");
      return;
    }
    try {
      let jr = await window.api.pnrAi.openTicketPdf({
        pnr: jZ.pnr,
        ticketName: jZ.ticketName
      });
      if (jr && jr.ok === false) {
        iG(jr.error || "Could not open the ticket PDF.");
      }
    } catch {
      iG("Could not open the ticket PDF.");
    }
  };
  let jQ = () => ({
    role: "assistant",
    content: l,
    quick: m
  });
  let jD = () => {
    try {
      if (iL.current) {
        iL.current.focus();
      }
    } catch {}
  };
  let jw = () => {
    if (iB.current.active && iB.current.booking) {
      iG("A booking is already running - finish or cancel it first.");
      return;
    }
    iK("I want to create a new ticket form.");
  };
  let jG = () => {
    if (iB.current.active && iB.current.booking) {
      iG("A booking is already running - finish or cancel it first.");
      return;
    }
    iK("I want to add a new IRCTC ID.");
  };
  let jk = async jZ => {
    if (jZ === "new-form") {
      iX("New form");
      jw();
      jD();
    } else if (jZ === "add-id") {
      iX("New ID");
      jG();
      jD();
    } else if (jZ === "book-saved") {
      iX("Book a ticket");
      await jq();
      jD();
    }
  };
  let jX = async jZ => {
    iP(0);
    iH(!0);
    i3("");
    if (!jZ) {
      jD();
      return;
    }
    if (jZ.run === "clear") {
      iV();
      iC();
      i1([jQ()]);
      ij("");
      i9(!1);
      jD();
      return;
    }
    iX(jZ.cmd);
    if (jZ.run === "new-form") {
      jw();
    } else if (jZ.run === "book-saved") {
      await jq();
    } else if (jZ.run === "help") {
      iG(te);
    } else if (jZ.run === "preview") {
      iG("Booked! 🎉 Your ticket is confirmed.");
      i1(jr => [...jr, {
        role: "assistant",
        widget: "booked",
        booked: {
          ...p,
          bookedAt: new Date().toISOString()
        },
        ticket: ee
      }]);
    }
    jD();
  };
  let jv = async jZ => {
    let jr = {};
    let jA = jZ.quota && String(jZ.quota).toUpperCase();
    if (jA && d.map(ju => ju[0]).includes(jA)) {
      jr.quota = jA;
    }
    let jO = _e(jZ.date);
    let jf = null;
    if (jO && jO >= b(jr.quota)) {
      jr.date = jO;
    } else if (jO) {
      jf = T(jO);
    }
    let jm = jZ.class && String(jZ.class).toUpperCase();
    if (jm && u.includes(jm)) {
      jr.travel_class = jm;
    }
    let jW = Array.isArray(jZ.pax) ? jZ.pax.filter(ju => ju && ju.name && String(ju.name).trim()) : [];
    if (jW.length >= 1 && jW.every(ju => String(ju.age == null ? "" : ju.age).trim())) {
      jr.pax = jW.map(ju => ({
        name: String(ju.name).trim(),
        age: String(ju.age).trim(),
        gender: ve(ju.gender)
      }));
    }
    iB.current = {
      active: !0,
      job: jZ,
      data: jr,
      awaitText: null,
      awaitChip: null,
      awaitDetails: !1,
      booking: !1,
      off: null,
      sessionKey: null,
      ticketId: null,
      slot: 1,
      lastBrand: null,
      ticketName: null,
      awaitCaptcha: !1,
      dateRejected: jf
    };
    iI(!0);
    iQ("Great - here's what I've got 🎫");
    await j4();
  };
  let jT = () => {
    il.current &&= (clearInterval(il.current), null);
    i1(jZ => jZ.some(jr => jr.live) ? jZ.map(jr => jr.live ? {
      ...jr,
      live: !1
    } : jr) : jZ);
  };
  let jV = (jZ, jr, jA) => {
    jT();
    iB.current.lastBrand = null;
    let jO = () => {
      let jf = Number(jA) - Date.now();
      let jm = "" + jZ + jr + je(jf);
      i1(jW => {
        let ju = -1;
        for (let jS = jW.length - 1; jS >= 0; jS--) {
          if (jW[jS].live) {
            ju = jS;
            break;
          }
        }
        if (ju >= 0) {
          let jp = jW.slice();
          jp[ju] = {
            ...jp[ju],
            content: jm
          };
          return jp;
        }
        return [...jW, {
          role: "assistant",
          content: jm,
          variant: "info",
          live: !0
        }];
      });
      if (jf <= 0) {
        jT();
      }
    };
    jO();
    il.current = setInterval(jO, 1000);
  };
  let ja = jZ => {
    let jr = iB.current;
    if (!jr.active || !jr.booking || !jZ || jZ.sessionKey !== jr.sessionKey) {
      return;
    }
    let jA = jZ.type;
    if (jA === "submitting-passengers" && jZ.paxWait && jZ.targetMs) {
      jV("Reserving your seat", " - ", jZ.targetMs);
      return;
    }
    if (jA === "waiting-trains" && jZ.targetMs) {
      jV("Starting in", " ", jZ.targetMs);
      return;
    }
    jT();
    if (Ee[jA]) {
      let jO = Ee[jA];
      if (jr.lastBrand !== jO) {
        jr.lastBrand = jO;
        iG(jO, "info");
      }
      return;
    }
    if (jA === "qr-ready") {
      jr.lastBrand = null;
      i1(jf => [...jf, {
        role: "assistant",
        content: "Scan this QR with any UPI app to pay.",
        widget: "qr",
        qr: {
          qrCode: jZ.qrCode,
          amount: jZ.amount,
          from: jZ.fromCode,
          to: jZ.toCode
        }
      }]);
      return;
    }
    if (jA === "booked") {
      let jf = jr.ticketId;
      let jm = jr.ticketName;
      let jW = {
        pnr: jZ.pnr,
        booking: jZ.booking,
        amount: jZ.amount,
        method: /^app(-|$)/.test(String(jZ.method || "")) ? "app" : jZ.method,
        direct: jZ.method === "app-direct",
        backend: jZ.method === "app-premium",
        android: jZ.method === "app-android",
        ipMode: jZ.ipMode,
        dMode: jZ.dMode,
        aMode: jZ.aMode,
        paymentMethod: jZ.paymentMethod,
        browser: jZ.browser,
        bookedAt: jZ.bookedAt || new Date().toISOString(),
        ptr: jZ.ptr,
        slotIp: jZ.slotIp,
        ticketName: jm
      };
      iG(jZ.pnr ? "Booked! 🎉 Your ticket is confirmed." : "Payment taken - your PNR is still being confirmed. Check Booking History shortly.");
      iV();
      if (jZ.pnr) {
        (async () => {
          let ju = null;
          try {
            ju = jf ? await window.api.tickets.get(jf) : null;
          } catch {}
          i1(jS => [...jS, {
            role: "assistant",
            widget: "booked",
            booked: jW,
            ticket: ju
          }]);
        })();
      }
      return;
    }
    if (jA === "error" || jA === "aborted") {
      iG(Me(jZ.msg), "error");
      iV();
      return;
    }
    if (jA === "confirm-wl") {
      ik("This train is waitlisted (" + jZ.status + "). Should I book it anyway?", "book-confirm", [{
        label: "Yes, book it",
        value: !0
      }, {
        label: "Cancel",
        value: !1
      }]);
      return;
    }
    if (jA === "confirm-max-fare") {
      ik("The fare is ₹" + jZ.amount + ". Proceed with payment?", "book-confirm", [{
        label: "Yes, pay",
        value: !0
      }, {
        label: "Cancel",
        value: !1
      }]);
      return;
    }
    if (jA === "confirm-station-switch") {
      ik("Booking is not open from " + jZ.realFrom + ". I found " + jZ.from + " -> " + jZ.to + " on the same train (you still board at " + jZ.realFrom + ", fare may be higher). Continue?", "book-confirm", [{
        label: "Yes, continue",
        value: !0
      }, {
        label: "Cancel",
        value: !1
      }]);
      return;
    }
    if (jA === "gateway-choice") {
      ik("How would you like to pay?", "book-gateway", [...(Array.isArray(jZ.upiOptions) ? jZ.upiOptions : []).map(ju => ({
        label: ju.label || ju.name || ju.vpa || "Pay here",
        value: {
          code: ju.code
        }
      })), {
        label: "Pay by QR instead",
        value: null
      }]);
      return;
    }
    if (jA === "confirm-date-switch") {
      ik(jZ.msg ? Me(jZ.msg) : "That journey date is not allowed. Pick a new date:", "book-date", null, "book-date");
      return;
    }
    if (jA === "captcha-required") {
      jr.awaitCaptcha = !0;
      iG(jZ.otp ? "Enter the OTP sent to your phone:" : "Enter the verification code shown:");
      return;
    }
    if (jA === "qr-pending-confirm") {
      try {
        window.api.booking.confirmPairQr({
          ticketId: jr.ticketId,
          slot: jr.slot
        });
      } catch {}
      let ju = "Processing payment...";
      if (jr.lastBrand !== ju) {
        jr.lastBrand = ju;
        iG(ju, "info");
      }
      return;
    }
  };
  let jq = async () => {
    if (iB.current.active) {
      iG("A booking is already in progress - finish or cancel it first.");
      return;
    }
    if (!iE) {
      iG("Booking your saved tickets is a Premium feature. Upgrade to Premium and I can book them for you, start to finish.");
      return;
    }
    let jZ = [];
    try {
      jZ = await window.api.tickets.list();
    } catch {}
    if (!jZ || !jZ.length) {
      ik("You have no saved tickets yet. Create one first and I can book it for you.", "new-form-chip", [{
        label: "New form",
        value: "new-form"
      }]);
      return;
    }
    let jr = "I want to book one of my saved tickets.";
    if (iq.current.active) {
      await ig(jr);
    } else {
      await iK(jr);
    }
  };
  let jC = async jZ => {
    let jr = jZ.id + "_1";
    iB.current = {
      active: !0,
      job: null,
      data: {},
      awaitText: null,
      awaitChip: null,
      awaitDetails: !1,
      booking: !0,
      off: null,
      sessionKey: jr,
      ticketId: jZ.id,
      slot: 1,
      lastBrand: null,
      ticketName: jZ.name,
      awaitCaptcha: !1
    };
    id(!0);
    try {
      iB.current.off = window.api.booking.onEvent(ja);
    } catch {}
    iG("Starting your booking...", "info");
    try {
      let jA = await window.api.app.start({
        ticketId: jZ.id,
        slot: 1,
        appMode: "backend"
      });
      if (jA && jA.ok === false && iB.current.active && iB.current.booking && iB.current.sessionKey === jr) {
        iG(Me(jA.error), "error");
        iV();
      }
    } catch {
      if (iB.current.active && iB.current.sessionKey === jr) {
        iG("Could not start the booking. Please try again.", "error");
        iV();
      }
    }
  };
  let jJ = async () => {
    let jZ = i2.trim();
    if (!jZ || i4 || i8) {
      return;
    }
    if (jZ.startsWith("/")) {
      let jO = jZ.toLowerCase().split(/\s+/)[0];
      let jf = f.find(jm => jm.cmd === jO || (jm.aliases || []).includes(jO));
      if (jf) {
        await jX(jf);
        return;
      }
    }
    ij("");
    iX(jZ);
    i3("");
    let jr = iB.current;
    if (iq.current.active) {
      await ig(jZ);
      return;
    }
    if (!jr.active || !jr.booking) {
      await iK(jZ);
      return;
    }
    if (jr.awaitDetails) {
      jr.awaitDetails = !1;
      if (/^(cancel|stop|quit|exit)$/i.test(jZ)) {
        iG("Okay - cancelled. Type /newform to try again.");
        return;
      }
      i5(!0);
      let jm = ++iY.current;
      try {
        let jW = await window.api.pnrAi.parse(jZ);
        if (iY.current !== jm) {
          return;
        }
        if (jW && (jW.out_of_credits || jW.status === 402)) {
          i9(true);
          i7(ju => ({
            ...(ju || {}),
            remaining: 0
          }));
        } else if (jW && jW.ok && jW.job) {
          iT(jW);
          await jv(se(jW.job, jZ));
        } else {
          ij(jW && jW.error || "Could not read those details. Please try again.");
        }
      } catch {
        if (iY.current === jm) {
          ij("Could not reach PNR AI. Check your connection.");
        }
      } finally {
        if (iY.current === jm) {
          i5(false);
        }
        jD();
      }
      return;
    }
    if (jr.active && /^(cancel|stop|quit|exit)$/i.test(jZ)) {
      if (jr.booking && jr.ticketId) {
        try {
          window.api.booking.stop({
            ticketId: jr.ticketId,
            slot: jr.slot
          });
        } catch {}
      }
      iV();
      iG("Booking cancelled. Ask me anything else! 🙂");
      return;
    }
    if (jr.active) {
      if (jr.booking) {
        if (jr.awaitCaptcha) {
          jr.awaitCaptcha = !1;
          try {
            window.api.booking.submitCaptcha({
              sessionKey: jr.sessionKey,
              answer: jZ
            });
          } catch {}
          iG("Submitting...", "info");
          return;
        }
        iG("Your booking is in progress - please use the buttons above, or type \"cancel\" to stop.");
        return;
      }
      if (jr.awaitText) {
        let ju = jr.awaitText.kind;
        if (ju === "from" || ju === "to") {
          await j5(ju, jZ);
          return;
        }
        if (ju === "train") {
          let jS = jZ.replace(/\D/g, "");
          if (jS.length < 4) {
            await jh(jZ);
            return;
          }
          jr.awaitText = null;
          jr.data.train_number = jS;
          jr.data.train_name = "";
          iQ("Train: " + jS + " ✓");
          ia();
          if ((await j9()) !== false) {
            await j4();
          }
          return;
        }
        iG("Please type your answer.");
        return;
      }
      if (jr.awaitChip) {
        await jM(jZ);
        return;
      }
      iG("One moment - I am setting up the next step.");
      return;
    }
    if (xe(jZ)) {
      jw();
      return;
    }
    if (Ce(jZ)) {
      i5(!0);
      let jp = ++iY.current;
      try {
        let z0 = await window.api.pnrAi.parse(jZ);
        if (iY.current !== jp) {
          return;
        }
        if (z0 && z0.ok && z0.job && z0.job.from && z0.job.to) {
          iT(z0);
          await jv(se(z0.job, jZ));
        } else if (z0 && (z0.out_of_credits || z0.status === 402)) {
          i9(true);
          i7(z1 => ({
            ...(z1 || {}),
            remaining: 0
          }));
        } else if (z0 && z0.ok) {
          iT(z0);
          iG("I couldn't spot both a From and To station. Try: \"Chhapra to New Delhi tomorrow, SL tatkal\".");
        } else {
          ij(z0 && z0.error || "Could not read that booking. Please try again.");
        }
      } catch {
        if (iY.current === jp) {
          ij("Could not reach PNR AI. Check your connection.");
        }
      } finally {
        if (iY.current === jp) {
          i5(false);
        }
        try {
          if (iL.current) {
            iL.current.focus();
          }
        } catch {}
      }
      return;
    }
    i5(!0);
    let jA = ++iY.current;
    try {
      let z1 = [...i0.filter(z3 => (z3.role === "user" || z3.role === "assistant") && !z3.options && !z3.widget), {
        role: "user",
        content: jZ
      }].map(z3 => ({
        role: z3.role,
        content: z3.content
      }));
      let z2 = await window.api.pnrAi.chat(z1);
      if (iY.current !== jA) {
        return;
      }
      if (z2 && z2.ok) {
        i1(z3 => [...z3, {
          role: "assistant",
          content: String(z2.reply || "").trim() || "…"
        }]);
        iT(z2);
      } else if (z2 && (z2.out_of_credits || z2.status === 402)) {
        i9(true);
        i7(z3 => ({
          ...(z3 || {}),
          remaining: 0
        }));
      } else {
        ij(z2 && z2.error || "Something went wrong. Please try again.");
      }
    } catch {
      if (iY.current === jA) {
        ij("Could not reach PNR AI. Check your connection.");
      }
    } finally {
      if (iY.current === jA) {
        i5(false);
      }
      try {
        if (iL.current) {
          iL.current.focus();
        }
      } catch {}
    }
  };
  let jF = () => {
    if (iB.current.booking && iB.current.active) {
      if (iB.current.ticketId) {
        try {
          window.api.booking.stop({
            ticketId: iB.current.ticketId,
            slot: iB.current.slot
          });
        } catch {}
      }
      iG("Booking stopped.", "error");
      iV();
    } else {
      iY.current++;
      i5(!1);
      jD();
    }
  };
  let jN = i2.startsWith("/") ? i2.slice(1).toLowerCase() : null;
  let jR = jN === null ? [] : f.filter(jZ => jZ.cmd.slice(1).startsWith(jN) || (jZ.aliases || []).some(jr => jr.slice(1).startsWith(jN)) || jZ.label.toLowerCase().includes(jN));
  let jg = jN !== null && !ih && jR.length > 0;
  let jK = jZ => {
    if (jg) {
      if (jZ.key === "ArrowDown") {
        jZ.preventDefault();
        iP(jr => Math.min(jR.length - 1, jr + 1));
        return;
      }
      if (jZ.key === "ArrowUp") {
        jZ.preventDefault();
        iP(jr => Math.max(0, jr - 1));
        return;
      }
      if (jZ.key === "Enter") {
        jZ.preventDefault();
        jX(jR[Math.min(iM, jR.length - 1)]);
        return;
      }
      if (jZ.key === "Escape") {
        jZ.preventDefault();
        iH(!0);
        return;
      }
    }
    if (jZ.key === "Enter" && !jZ.shiftKey) {
      jZ.preventDefault();
      jJ();
    }
  };
  let jn = jZ => {
    let jr = jZ.target.value;
    i3(jr);
    iP(0);
    if (!jr.startsWith("/")) {
      iH(false);
    }
  };
  let jy = Te(iB.current.data);
  let jx = i4 || ib;
  return <div className="ai-shell"><header className="ai-header drag-region"><div className="ai-id"><span className="ai-avatar"><span className="material-icons">smart_toy</span></span><div className="ai-id-text"><div className="ai-title">PNR AI</div><div className="ai-sub">{jx ? "Working…" : "Booking assistant"}</div></div></div><div className="ai-head-right no-drag"><span className={"ai-credits " + (iE ? "is-premium" : "")} title="Your PNR AI credits"><span className="material-icons">{iE ? "all_inclusive" : "bolt"}</span>{ic}</span><button className="ai-close" title="Close" onClick={() => window.api.pnrAi.close()}><span className="material-icons">close</span></button></div></header>{iz && jy && <div className="ai-draft no-drag"><span className="material-icons">confirmation_number</span><span className="ai-draft-text">{jy}</span><button className="ai-draft-x" title="Cancel booking" onClick={() => {
        iV();
        iC();
        iG("Booking cancelled. Ask me anything else! 🙂");
      }}>×</button></div>}<div className="ai-messages" ref={is}>{i0.map((jZ, jr) => {
        let jA = jZ.role === "user" || !jZ.content || jZ.revealed;
        return <div className={"ai-row " + (jZ.role === "user" ? "is-user" : "is-bot")} key={jr}>{jZ.role !== "user" && <span className="ai-bubble-avatar"><span className="material-icons">smart_toy</span></span>}<div className="ai-col">{jZ.content != null && jZ.content !== "" && <De text={jZ.content} variant={jZ.variant} animate={jZ.role !== "user"} listRef={is} onDone={() => i1(jO => jO.map((jf, jm) => jm === jr && !jf.revealed ? {
              ...jf,
              revealed: !0
            } : jf))} />}{jA && <c.Fragment>{jZ.widget === "ticket-card" && jZ.ticket && <Ae t={jZ.ticket} />}{!jZ.picked && jZ.options && <div className="ai-chips">{jZ.options.map((jO, jf) => <button className={"ai-chip " + (jO.sub ? "is-suggested" : "")} onClick={() => jY(jr, jO, jZ.step)} key={jf}>{jO.label}{jO.sub && <span className="ai-chip-tag">{jO.sub}</span>}</button>)}</div>}{!jZ.picked && jZ.widget === "date" && <Fe min={b(iB.current.data && iB.current.data.quota)} onSet={jO => jB(jr, jO)} />}{!jZ.picked && jZ.widget === "pax" && <Pe initial={iB.current.job && iB.current.job.pax} onDone={jO => jE(jr, jO)} />}{!jZ.picked && jZ.widget === "book-date" && <Fe onSet={jO => jo(jr, jO)} />}{!jZ.picked && jZ.widget === "premium" && <H open={!0} variant="inline" title="Premium Pass" onResolved={(jO, jf) => jL(jr, jO, jf)} />}{!jZ.picked && jZ.widget === "secret" && jZ.secret && <_Component {...jZ.secret} onSave={jO => js(jr, jO)} onCancel={() => js(jr, null)} />}{!jZ.picked && jZ.widget === "agent-date" && <Fe onSet={jO => {
                iv(jr, S(jO));
                iX(S(jO));
                ig(jO);
              }} />}{!jZ.picked && jZ.widget === "rundate" && <Fe min={b(iB.current.data && iB.current.data.quota)} onSet={jO => jl(jr, jO)} />}{jZ.widget === "qr" && jZ.qr && <div className="ai-qr"><img className="ai-qr-img" src={"data:image/png;base64," + jZ.qr.qrCode} alt="Payment QR" /><div className="ai-qr-meta">{jZ.qr.amount ? <div className="ai-qr-amt">Pay ₹{jZ.qr.amount}</div> : null}{jZ.qr.from || jZ.qr.to ? <div className="ai-qr-route">{jZ.qr.from || "?"}{" -> "}{jZ.qr.to || "?"}</div> : null}<div className="ai-qr-hint">Scan with any UPI app</div></div></div>}{jZ.widget === "avail" && jZ.avail && <Oe avail={jZ.avail} />}{jZ.widget === "links" && Array.isArray(jZ.links) && <div className="ai-chips ai-links">{jZ.links.map(jO => <button className={"ai-chip ai-link is-" + jO.key} onClick={() => window.api.openExternal(jO.url)} key={jO.key}><span className="material-icons">{jO.icon}</span>{jO.label}<span className="material-icons ai-link-out">open_in_new</span></button>)}</div>}{jZ.widget === "booked" && jZ.booked && <div className="ai-booked-wrap"><P booked={jZ.booked} ticket={jZ.ticket} inline={!0} variant="pnr-ai" /><button className="ai-booked-pdf" onClick={() => jc(jZ.booked)}><span className="material-icons">download</span> Download PDF</button></div>}{jZ.quick && <div className="ai-chips ai-quick">{jZ.quick.map((jO, jf) => <button className={"ai-chip is-quick " + (jO.soon ? "is-soon" : "")} onClick={() => jk(jO.action)} key={jf}>{jO.label}{jO.soon && <span className="ai-chip-tag">soon</span>}</button>)}</div>}{jZ.picked && <div className="ai-chip-picked"><span className="material-icons">check</span>{jZ.picked}</div>}</c.Fragment>}</div></div>;
      })}{i4 && <div className="ai-row is-bot"><span className="ai-bubble-avatar"><span className="material-icons">smart_toy</span></span><div className="ai-bubble ai-typing"><span /><span /><span /></div></div>}</div>{ii && <div className="ai-error">{ii}</div>}{i8 ? <div className="ai-upsell"><span className="material-icons">workspace_premium</span><div><b>You're out of free AI credits for today.</b><div className="ai-upsell-sub">Upgrade to <b>Premium</b> for unlimited PNR AI, or come back tomorrow for a fresh batch.</div></div></div> : <div className="ai-dock">{jg && <div className="ai-palette" role="listbox" aria-label="Commands">{jR.map((jZ, jr) => {
          let jA = jr === Math.min(iM, jR.length - 1);
          return <button type="button" role="option" aria-selected={jA} disabled={jZ.disabled} className={"ai-pal-item " + (jA ? "is-sel" : "") + " " + (jZ.disabled ? "is-disabled" : "")} onMouseEnter={() => iP(jr)} onMouseDown={jO => jO.preventDefault()} onClick={() => jX(jZ)} key={jZ.cmd}><span className="ai-pal-cmd">{jZ.cmd}</span><span className="ai-pal-label">{jZ.label}</span>{jZ.soon && <span className="ai-pal-soon">soon</span>}</button>;
        })}</div>}<div className="ai-input-bar no-drag"><textarea ref={iL} className="ai-input" rows={1} placeholder={jx ? "Working - tap Stop to cancel…" : "Ask PNR AI, or type /  for commands…"} value={i2} disabled={jx || i6 && i6.enabled === !1} onChange={jn} onKeyDown={jK} />{jx ? <button className="ai-send is-stop" onClick={jF} title="Stop"><span className="material-icons">stop</span></button> : <button className="ai-send" disabled={!i2.trim()} onClick={jJ} title="Send"><span className="material-icons">send</span></button>}</div></div>}</div>;
}
(0, s.createRoot)(document.getElementById("root")).render(<Ie />);