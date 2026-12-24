import { n as I, r as U, t as Y } from "./jsx-runtime-Dt23C2TC.js";
import { t as M } from "./community-B9iTvd_q.js";
var i = U();
var a = I();
var o = Y();
var s = <o.Fragment><h3>Welcome to Bingo</h3><p>Thanks for using Bingo. Join our community for tips, support, and updates.</p><h3>What's new</h3><ul><li>Multi-account booking with isolated browser profiles</li><li>Per-ticket browser selection (Chrome, Brave, Edge)</li><li>Live status feed for every active booking</li></ul><h3>Need help?</h3><p>Join the WhatsApp or Telegram channel below to talk to other users and the team.</p></o.Fragment>;
var c = M.filter(P => ["videos", "whatsapp", "telegram"].includes(P.key));
var l = [{
  method: "Web 5 · Opera",
  color: "#FF1B2D",
  icon: "travel_explore",
  version: "Opera 133 (Chromium 149)",
  url: "https://get.geo.opera.com/ftp/pub/opera/desktop/133.0.5932.34/win/Opera_133.0.5932.34_Setup_x64.exe",
  steps: ["Install Opera 133 from the Download button above.", "Close Opera fully — if it sits in the system tray (bottom-right), right-click it → Exit.", "Press Win + R, paste  %LOCALAPPDATA%\\Programs\\Opera\\autoupdate  and press Enter.", "Rename  opera_autoupdate.exe  to  opera_autoupdate.exe.off  (or delete it).", "Reopen Opera — it now stays on version 133 and won’t update to 151."]
}, {
  method: "Web 2 · Edge",
  color: "#0EA5E9",
  icon: "travel_explore",
  version: "Microsoft Edge 149",
  url: "https://www.microsoft.com/en-us/edge/business/download",
  steps: ["On the page, pick version 149.x, channel Stable, x64 — download & install.", "Close Edge. Press Win + R, type  regedit , press Enter (click Yes on the prompt).", "Go to  HKEY_LOCAL_MACHINE\\SOFTWARE\\Policies\\Microsoft\\EdgeUpdate  — right-click to create the Microsoft, then EdgeUpdate, keys if they’re missing.", "Inside EdgeUpdate: right-click → New → DWORD (32-bit) Value, name it  UpdateDefault , set its value to  0 .", "Restart the PC — Edge stays on 149 and won’t update to 151."]
}];
var u = /^[\s\-_=─═━–—*·.]{4,}$/;
var d = /^\s*\p{Extended_Pictographic}/u;
var f = /^\s*([A-Z][A-Z0-9 ._-]{1,22}?)\s*[:：]\s*(\S.*)$/;
function p(P) {
  let H = P.replace(/[^A-Za-z]/g, "");
  if (H.length < 2) {
    return false;
  } else {
    return P.replace(/[^A-Z]/g, "").length / H.length > 0.7;
  }
}
function m(P, H) {
  let L = [];
  let B = /\*\*(.+?)\*\*/g;
  let E = 0;
  let Q;
  let D = 0;
  while ((Q = B.exec(P)) !== null) {
    if (Q.index > E) {
      L.push(P.slice(E, Q.index));
    }
    L.push(<b key={H + "b" + D++}>{Q[1]}</b>);
    E = Q.index + Q[0].length;
  }
  if (E < P.length) {
    L.push(P.slice(E));
  }
  if (L.length) {
    return L;
  } else {
    return P;
  }
}
var h = /^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/;
var g = /^[-•*]\s+(.+)$/;
var _ = /^\d+[.)]\s+(.+)$/;
var v = /^>\s+(.+)$/;
function y(P) {
  if (/^\d{1,2}[-/ ][A-Za-z]{3,9}[-/ ]\d{2,4}\b/.test(P)) {
    return true;
  } else {
    return P.length <= 40 && /^[A-Z0-9]/.test(P) && /[A-Z]/.test(P) && !/[a-z]/.test(P);
  }
}
function b(P, H) {
  let L = [];
  let B = [];
  let E = null;
  let Q = null;
  let D = V => {
    if (B.length) {
      L.push(<p className="news-p" key={"p" + V}>{m(B.join(" "), "p" + V)}</p>);
      B = [];
    }
  };
  let G = V => {
    if (!E) {
      return;
    }
    let _Component = E.type;
    L.push(<_Component className={"news-list news-" + E.type} key={"l" + V}>{E.items.map((J, F) => <li key={F}>{m(J, "l" + V + "i" + F)}</li>)}</_Component>);
    E = null;
  };
  let k = V => {
    Q &&= (L.push(<div className="news-kv-group" key={"kvg" + V}>{Q.map((q, J) => <div className="news-kv" key={J}><span className="news-kv-label">{q[0]}</span><span className="news-kv-val">{m(q[1], "kvg" + V + "r" + J)}</span></div>)}</div>), null);
  };
  let X = V => {
    D(V);
    G(V);
    k(V);
  };
  P.forEach((V, q) => {
    let J = V.trim();
    if (!J) {
      X(q);
      return;
    }
    let F = g.exec(J);
    let N = _.exec(J);
    if (F) {
      D(q);
      k(q);
      if (!E || E.type !== "ul") {
        G(q);
        E = {
          type: "ul",
          items: []
        };
      }
      E.items.push(F[1]);
      return;
    }
    if (N) {
      D(q);
      k(q);
      if (!E || E.type !== "ol") {
        G(q);
        E = {
          type: "ol",
          items: []
        };
      }
      E.items.push(N[1]);
      return;
    }
    G(q);
    let R = h.exec(J);
    let K = f.exec(J);
    let Z = v.exec(J);
    let A = d.test(J);
    if (K) {
      D(q);
      Q ||= [];
      Q.push([K[1].trim(), K[2].trim()]);
      return;
    }
    k(q);
    if (R) {
      D(q);
      L.push(<button className="news-btn" onClick={() => window.api.openExternal(R[2])} key={"btn" + q}><span className="material-icons">open_in_new</span>{R[1]}</button>);
    } else if (A && (J.length <= 46 || p(J))) {
      D(q);
      L.push(<h4 className="news-h" key={"h" + q}>{J}</h4>);
    } else if (!A && y(J)) {
      D(q);
      L.push(<div className="news-eyebrow" key={"e" + q}>{J}</div>);
    } else if (Z || A) {
      D(q);
      let O = Z ? Z[1] : J;
      L.push(<p className="news-callout" key={"c" + q}>{m(O, "c" + q)}</p>);
    } else {
      B.push(J);
    }
  });
  X("end");
  return <section className="news-sec" style={{
    animationDelay: H * 0.06 + "s"
  }} key={H}>{L}</section>;
}
function x(P) {
  let H = P.replace(/\r\n/g, "\n").split("\n");
  let L = [];
  let B = [];
  let E = () => {
    if (B.some(Q => Q.trim())) {
      L.push(B);
    }
    B = [];
  };
  for (let Q of H) {
    if (u.test(Q.trim())) {
      E();
      continue;
    }
    B.push(Q);
  }
  E();
  if (L.length) {
    return <div className="news-rich">{L.map((D, G) => b(D, G))}</div>;
  } else {
    return <div className="news-plain">{P}</div>;
  }
}
function S(P) {
  let H = String(P || "");
  if (/<\/?[a-z][\s\S]*>/i.test(H)) {
    return <div dangerouslySetInnerHTML={{
      __html: H
    }} />;
  } else {
    return x(H.replace(/\r\n/g, "\n"));
  }
}
function C() {
  return <div className="news-foot-socials">{c.map(P => <button className={"btn btn-secondary social-btn" + (P.variant ? " social-btn-" + P.variant : "")} onClick={() => window.api.openExternal(P.url)} key={P.url}><span className="material-icons">{P.icon}</span>{P.label}</button>)}</div>;
}
function _Component2({
  onContinue: P
}) {
  let [H, L] = (0, i.useState)(5);
  (0, i.useEffect)(() => {
    if (H <= 0) {
      return;
    }
    let E = setTimeout(() => L(Q => Q - 1), 1000);
    return () => clearTimeout(E);
  }, [H]);
  let B = H <= 0;
  return <div className="news-card"><header className="news-header drag-region ver-head"><img src="./assets/img/logo.png" alt="Bingo" className="news-logo" /><div className="news-brand-block"><div className="news-brand">BINGO</div><div className="news-tagline">Important · browser versions</div></div></header><div className="news-body"><div className="ver-banner"><span className="material-icons ver-banner-icon">bolt</span><div className="ver-banner-text"><b>Use these browser versions for the best booking success.</b><span>The newest browsers (Chromium 151) are being flagged at the gate and book far less reliably.</span></div></div><div className="ver-list">{l.map(E => <div className="ver-item" style={{
          borderLeftColor: E.color
        }} key={E.method}><div className="ver-item-top"><span className="ver-icon" style={{
              background: E.color
            }}><span className="material-icons">{E.icon}</span></span><div className="ver-item-info"><div className="ver-item-method" style={{
                color: E.color
              }}>{E.method}</div><div className="ver-item-version">{E.version}</div></div><button className="btn ver-dl" style={{
              background: E.color
            }} onClick={() => window.api.openExternal(E.url)}><span className="material-icons">download</span>Download</button></div><details className="ver-steps"><summary><span className="material-icons">tune</span>How to stop auto-update (so it stays on 149)</summary><ol>{E.steps.map((Q, D) => <li key={D}>{Q}</li>)}</ol></details></div>)}</div><div className="ver-brave-note"><span className="material-icons">check_circle</span>Web 3 (Brave) is handled automatically inside Bingo — nothing to do there.</div></div><footer className="news-footer no-drag"><C /><button className="btn btn-primary news-ok" onClick={P} disabled={!B}>{B ? <o.Fragment>Continue<span className="material-icons">arrow_forward</span></o.Fragment> : <o.Fragment>Please read… {H}s</o.Fragment>}</button></footer></div>;
}
function T() {
  let [P, H] = (0, i.useState)("news");
  let [L, B] = (0, i.useState)(null);
  let [E, Q] = (0, i.useState)(!1);
  (0, i.useEffect)(() => {
    let D = !0;
    Promise.resolve(window.api.getNews?.()).then(G => {
      let k = G && G.success ? String(G.news || "").trim() : "";
      if (D && k) {
        B(k);
      }
    }).catch(() => {}).finally(() => {
      if (D) {
        Q(true);
      }
    });
    return () => {
      D = !1;
    };
  }, []);
  if (P === "versions") {
    return <_Component2 onContinue={() => H("news")} />;
  } else {
    return <div className="news-card"><header className="news-header drag-region"><img src="./assets/img/logo.png" alt="Bingo" className="news-logo" /><div className="news-brand-block"><div className="news-brand">BINGO</div><div className="news-tagline">Latest news & updates</div></div><button type="button" className="news-training no-drag" onClick={() => window.api.openExternal(M.find(D => D.key === "training").url)} title="BINGO TRAINING CENTER - learn how to use Bingo (Telegram)"><span className="material-icons news-training-icon">school</span><span className="news-training-text"><span className="news-training-title">BINGO TRAINING CENTER</span><span className="news-training-sub">Learn how to use Bingo</span></span><span className="material-icons news-training-arrow">arrow_forward</span></button></header><div className="news-body"><div className="news-content">{E ? L == null ? s : S(L) : null}</div></div><footer className="news-footer no-drag"><C /><button className="btn btn-primary news-ok" onClick={() => window.api.newsAcknowledged()}><span className="material-icons">check_circle</span>OK · Open Software</button></footer></div>;
  }
}
(0, a.createRoot)(document.getElementById("root")).render(<T />);