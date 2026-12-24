import { n as I, r as b, t as U } from "./jsx-runtime-Dt23C2TC.js";
import { r } from "./utils-BuJuS_Iz.js";
import { t as Y } from "./ConfirmModal-EtDiMLBr.js";
import { t as M } from "./Toast-nP0cAXBI.js";
var o = b();
var s = I();
var c = U();
function l(P) {
  if (!P) {
    return "—";
  }
  let H = new Date(P.includes("Z") || P.includes("+") ? P : P.replace(" ", "T") + "Z");
  if (isNaN(H.getTime())) {
    return P;
  }
  let L = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  let B = E => String(E).padStart(2, "0");
  return B(H.getDate()) + " " + L[H.getMonth()] + " " + B(H.getHours()) + ":" + B(H.getMinutes());
}
function u(P) {
  if (!P) {
    return null;
  }
  let H = new Date(P.includes("Z") || P.includes("+") ? P : P.replace(" ", "T") + "Z");
  if (isNaN(H.getTime())) {
    return null;
  } else {
    return H.getTime();
  }
}
function d(P) {
  if (P === "all") {
    return -Infinity;
  }
  let H = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata"
  }).format(new Date());
  if (P === "today") {
    return new Date(H + "T00:00:00+05:30").getTime();
  }
  if (P === "7d") {
    return Date.now() - 604800000;
  }
  if (P === "30d") {
    return Date.now() - 2592000000;
  }
  if (P === "month") {
    let [L, B] = H.split("-");
    return new Date(L + "-" + B + "-01T00:00:00+05:30").getTime();
  }
  return -Infinity;
}
function f() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata"
  }).format(new Date());
}
function p(P, H, L) {
  if (H === "all") {
    return !0;
  }
  if (H === "upcoming") {
    return !!P.journey_date && P.journey_date >= L;
  }
  if (H === "past") {
    return !!P.journey_date && P.journey_date < L;
  }
  let B = u(P.booked_at);
  return B !== null && B >= d(H);
}
var m = [{
  key: "all",
  label: "All"
}, {
  key: "upcoming",
  label: "Upcoming Journey"
}, {
  key: "past",
  label: "Past Journey"
}, {
  key: "today",
  label: "Today"
}, {
  key: "7d",
  label: "Last 7 days"
}, {
  key: "30d",
  label: "Last 30 days"
}, {
  key: "month",
  label: "This month"
}];
function _Component() {
  let [P, H] = (0, o.useState)([]);
  let [L, B] = (0, o.useState)(!0);
  let [E, Q] = (0, o.useState)("all");
  let [D, w] = (0, o.useState)(null);
  let G = M();
  let k = Y();
  let X = async () => {
    B(!0);
    try {
      let F = await window.api.history.list();
      H(Array.isArray(F) ? F : []);
    } catch (N) {
      console.error(N);
      G.show("Failed to load history.", "error");
    } finally {
      B(!1);
    }
  };
  (0, o.useEffect)(() => {
    X();
    (async () => {
      let N = await window.api.history.getPendingFilter();
      if (N) {
        w(N);
      }
    })();
    let F = window.api.history.onApplyFilter(N => w(N || null));
    return () => F?.();
  }, []);
  let T = async F => {
    if (await k.ask("Delete history entry for PNR " + F.pnr_masked + "?")) {
      await window.api.history.remove(F.id);
      G.show("Deleted", "success");
      X();
    }
  };
  let V = async () => {
    if (P.length && (await k.ask("Delete ALL " + P.length + " history entries? This cannot be undone.", "Clear History"))) {
      await window.api.history.removeAll();
      G.show("History cleared.", "success");
      X();
    }
  };
  let q = (0, o.useMemo)(() => D ? P.filter(F => F.irctc_id === D.irctcId) : P, [P, D]);
  let J = (0, o.useMemo)(() => {
    if (E === "all") {
      return q;
    }
    let F = f();
    let N = q.filter(R => p(R, E, F));
    if (E === "upcoming" || E === "past") {
      let R = E === "upcoming" ? 1 : -1;
      N.sort((K, Z) => R * String(K.journey_date || "").localeCompare(String(Z.journey_date || "")));
    }
    return N;
  }, [q, E]);
  return <div className="hist-shell"><header className="hist-header drag-region"><div className="window-brand no-drag"><img src="./assets/img/logo.png" alt="Bingo" /></div><div className="hist-title"><span className="material-icons">history</span>Booking History</div><button className="hist-close no-drag" title="Close" onClick={() => window.api.history.closeMe()}><span className="material-icons">close</span></button></header>{D && <div className="hist-irctc-chip no-drag"><span className="material-icons">badge</span>Showing bookings for <strong>{D.username}</strong><button className="hist-irctc-chip-clear" title="Clear this filter" onClick={() => w(null)}><span className="material-icons">close</span></button></div>}<div className="hist-filters no-drag">{m.map(F => {
        let N = f();
        let R = F.key === "all" ? q.length : q.filter(K => p(K, F.key, N)).length;
        return <button className={"hist-filter-pill " + (E === F.key ? "is-active" : "")} onClick={() => Q(F.key)} key={F.key}>{F.label}<span className="hist-filter-count">{R}</span></button>;
      })}</div><div className="hist-table-wrap"><div className="hist-row hist-head"><div>#</div><div>PNR</div><div>Ticket</div><div>IRCTC ID</div><div>Train</div><div>Route</div><div>Class</div><div>Date</div><div>Gateway</div><div>Amount</div><div>Booked</div><div /></div><div className="hist-rows">{L ? <div className="hist-empty">Loading…</div> : J.length === 0 ? <div className="hist-empty">{P.length === 0 ? "No booking history yet. Bookings appear here once a PNR is generated." : <c.Fragment>No entries match the <strong>{m.find(F => F.key === E)?.label}</strong> filter.</c.Fragment>}</div> : J.map((F, N) => <div className="hist-row" key={F.id}><div className="hist-col-sno">{N + 1}</div><div className="hist-col-pnr" title={F.pnr_masked}>{F.pnr_masked || "—"}</div><div className="hist-col-name" title={F.ticket_name}>{F.ticket_name || "—"}</div><div className="hist-col-irctc" title={F.irctc_username}>{F.irctc_username || "—"}</div><div className="hist-col-train" title={F.train_name || ""}><div className="hist-train-no">{F.train_number || "—"}</div>{F.train_name && <div className="hist-train-name">{F.train_name}</div>}</div><div className="hist-col-route">{F.from_code || "?"} → {F.to_code || "?"}</div><div className="hist-col-class"><span className="pill">{F.travel_class || "—"}</span></div><div className="hist-col-date">{r(F.journey_date)}</div><div className="hist-col-gw">{F.gateway || "—"}</div><div className="hist-col-amt">{F.amount ? "₹" + F.amount : "—"}</div><div className="hist-col-when">{l(F.booked_at)}</div><div className="hist-col-actions"><button className="hist-del" title="Delete" onClick={() => T(F)}><span className="material-icons">delete_outline</span></button></div></div>)}</div></div><footer className="hist-footer no-drag"><span className="hist-count">{E === "all" ? q.length + " " + (q.length === 1 ? "entry" : "entries") : J.length + " of " + q.length + " " + (q.length === 1 ? "entry" : "entries")}</span><div className="hist-footer-actions"><button className="btn hist-btn-refresh" onClick={X}><span className="material-icons">refresh</span>Refresh</button><button className="btn hist-btn-clear" disabled={!P.length} onClick={V}><span className="material-icons">delete_sweep</span>Clear all</button></div></footer>{G.element}{k.element}</div>;
}
(0, s.createRoot)(document.getElementById("root")).render(<_Component />);