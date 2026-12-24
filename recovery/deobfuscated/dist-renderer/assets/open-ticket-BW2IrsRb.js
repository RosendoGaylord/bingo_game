import { n as I, r as U, t as Y } from "./jsx-runtime-Dt23C2TC.js";
import { a as M, c as P, d as H, r as L, s, t as B, u as E } from "./BrowserIcons-BYfdJ6b1.js";
import { c as Q, n as D, r as G } from "./utils-BuJuS_Iz.js";
import { t as k } from "./ConfirmModal-EtDiMLBr.js";
import { t as X } from "./Toast-nP0cAXBI.js";
var f = U();
var p = I();
var m = Y();
var h = [{
  id: "chrome",
  name: "Chrome",
  Logo: L
}, {
  id: "comet",
  name: "Comet",
  Logo: M
}];
var g = {
  web2: {
    label: "Web 2",
    browser: "Edge",
    logos: [s]
  },
  web3: {
    label: "Web 3",
    browser: "Brave",
    logos: [B]
  },
  web5: {
    label: "Web 5",
    browser: "Opera",
    logos: [E]
  },
  web7: {
    label: "Web 7",
    browser: "Opera GX",
    logos: [E]
  },
  web6: {
    label: "Web 6",
    web6: !0
  },
  app_lite: {
    label: "App Lite",
    browser: "No tokens required",
    app: !0,
    hint: "open any number of Pairs - each a different IP"
  },
  app_premium: {
    label: "App Premium",
    browser: "No tokens required",
    app: !0,
    premium: !0
  },
  railone: {
    label: "RailOne",
    browser: "No tokens required",
    app: !0,
    railone: !0
  }
};
var re = ["web2", "web3", "web5", "web6", "web7"];
var _ = {
  pair: "Pair 3",
  mkey: "app_lite",
  note: "With IP"
};
var v = {
  pair: "Pair 4",
  mkey: "app_premium"
};
var y = {
  pair: "Pair 5",
  mkey: "railone"
};
var b = [{
  pair: "Pair 1",
  mkey: "web2"
}, {
  pair: "Pair 2",
  mkey: "web3"
}, _, v];
var x = [{
  pair: "Pair 1",
  mkey: "web5"
}, {
  pair: "Pair 2",
  mkey: "web6"
}, _, v];
var ie = !1;
function S(V) {
  let q = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata"
  });
  let J = new Date(Date.now() + V * 86400000);
  return q.format(J);
}
function ae() {
  let V = new Date(Date.now() + 19800000);
  return V.getUTCHours() * 60 + V.getUTCMinutes();
}
var oe = 570;
var se = 675;
var ce = [{
  key: "all",
  label: "All"
}, {
  key: "today",
  label: "Today"
}, {
  key: "tomorrow",
  label: "Tomorrow"
}, {
  key: "in2",
  label: "In 2 days"
}, {
  key: "in3",
  label: "In 3 days"
}, {
  key: "week",
  label: "This week"
}];
function le(V, q) {
  let J = String(V || "").slice(0, 10);
  if (J) {
    if (q === "today") {
      return J === S(0);
    } else if (q === "tomorrow") {
      return J === S(1);
    } else if (q === "in2") {
      return J === S(2);
    } else if (q === "in3") {
      return J === S(3);
    } else if (q === "week") {
      return J >= S(0) && J <= S(6);
    } else {
      return true;
    }
  } else {
    return false;
  }
}
var C = ["2S", "SL", "3A", "2A", "1A", "CC", "EC", "3E"];
var w = ["TQ", "PT", "GN", "LD", "SS", "DP", "HP"];
function ue(V) {
  let q = String(V || "").toUpperCase();
  if (/AVAILABLE|AVBL|\bAVL\b|CURR_AVBL/.test(q)) {
    return "avl-ok";
  } else if (/\bRAC\b/.test(q)) {
    return "avl-rac";
  } else if (/WL|WAIT|GNWL|PQWL|RLWL|TQWL/.test(q)) {
    return "avl-wl";
  } else if (/REGRET|NOT AVAIL|CHART|DEPART/.test(q)) {
    return "avl-no";
  } else {
    return "avl-unk";
  }
}
function T() {
  let [i0, i1] = (0, f.useState)([]);
  let i2 = (0, f.useRef)(i0);
  i2.current = i0;
  let [i3, i4] = (0, f.useState)("all");
  let [i5, i6] = (0, f.useState)("");
  let [i7, i8] = (0, f.useState)(null);
  let i9 = j4 => i8(j5 => !j5 || j5.col !== j4 ? {
    col: j4,
    dir: "asc"
  } : j5.dir === "asc" ? {
    col: j4,
    dir: "desc"
  } : null);
  let ii = (j4, j5, j6) => {
    let j7 = i7?.col === j4;
    let j8 = j4 === "date" ? "oldest first" : j4 === "trainno" ? "low to high" : "A to Z";
    let j9 = j4 === "date" ? "newest first" : j4 === "trainno" ? "high to low" : "Z to A";
    let ji = j7 ? i7.dir === "asc" ? j5 + ": " + j8 + " (click for " + j9 + ")" : j5 + ": " + j9 + " (click to clear)" : "Sort by " + j5.toLowerCase();
    return <div className={"ot-sort-th" + (j7 ? " is-active" : "") + (j6 === "left" ? " ot-sort-th-left" : "")} onClick={() => i9(j4)} title={ji}>{j5}<span className="ot-sort-ico">{j7 ? i7.dir === "asc" ? "↑" : "↓" : "⇅"}</span></div>;
  };
  let [ij, iz] = (0, f.useState)(!1);
  let [iI, ib] = (0, f.useState)("");
  let [id, iU] = (0, f.useState)(!1);
  let [iY, iM] = (0, f.useState)(() => new Set());
  let [iP, ih] = (0, f.useState)(!1);
  let iH = (0, f.useRef)(!1);
  let is = X();
  let iL = k();
  let il = (0, f.useRef)(null);
  let [iB, iE] = (0, f.useState)(null);
  let [io, ic] = (0, f.useState)({});
  let [iQ, iD] = (0, f.useState)(null);
  let [iw, iG] = (0, f.useState)(null);
  (0, f.useEffect)(() => {
    let j4 = !0;
    let j5 = async () => {
      try {
        let j8 = await window.api.dailyPass.status();
        if (j4) {
          iG(j8 ? !!j8.paid : null);
        }
      } catch {
        if (j4) {
          iG(null);
        }
      }
    };
    j5();
    let j6 = setInterval(j5, 60000);
    let j7 = window.api.dailyPass.onChanged?.(j5);
    window.addEventListener("focus", j5);
    return () => {
      j4 = !1;
      clearInterval(j6);
      j7?.();
      window.removeEventListener("focus", j5);
    };
  }, []);
  let [ik, iX] = (0, f.useState)(!1);
  let [iv, iT] = (0, f.useState)(!1);
  let [iV, ia] = (0, f.useState)(ie);
  let [iq, iC] = (0, f.useState)(null);
  (0, f.useEffect)(() => {
    let j4 = j5 => {
      let j6 = Array.isArray(j5?.methods) ? j5.methods : null;
      let j7 = Array.isArray(j5?.demo_methods) ? j5.demo_methods : null;
      iX(!!j6 && !!j6.includes("direct_app") || !!j5?.is_demo && !!j7 && !!j7.includes("direct_app"));
      iT(!!j6 && !!j6.includes("app") || !!j5?.is_demo && !!j7 && !!j7.includes("app"));
      ia(!!j6 && !!j6.includes("railone") || !!j5?.is_demo && !!j7 && !!j7.includes("railone"));
    };
    window.api.settings.get().then(j4).catch(() => {});
    return window.api.settings.onChanged(j4);
  }, []);
  (0, f.useEffect)(() => {
    let j4 = !0;
    let j5 = async () => {
      try {
        let j8 = await window.api.app.pairStatus();
        let j9 = Date.now();
        let ji = j8 && j8.ok && Array.isArray(j8.devices) ? j8.devices : [];
        let jj = ji.find(jz => jz.connected || jz.lastSeenAt && j9 - jz.lastSeenAt < 60000);
        if (j4) {
          iC({
            live: !!jj,
            label: jj ? jj.label || "Your phone" : null,
            paired: ji.length > 0
          });
        }
      } catch {
        if (j4) {
          iC(null);
        }
      }
    };
    j5();
    let j6 = setInterval(j5, 10000);
    let j7 = window.api.app.onPairEvent?.(() => j5());
    window.addEventListener("focus", j5);
    return () => {
      j4 = !1;
      clearInterval(j6);
      j7?.();
      window.removeEventListener("focus", j5);
    };
  }, []);
  let iJ = async j4 => {
    let j5 = (i2.current || []).find(j8 => j8.id === j4.id) || j4;
    ic(j8 => ({
      ...j8,
      [j5.id]: {
        loading: !0
      }
    }));
    let j6 = j5.from_code + "→" + j5.to_code;
    let j7 = (j5.quota || "GN").toUpperCase();
    try {
      let j8 = await window.api.openTicket.checkAvailability({
        trainNumber: j5.train_number,
        klass: j5.travel_class,
        quota: j7,
        from: j5.from_code,
        to: j5.to_code,
        journeyDate: j5.journey_date
      });
      ic(j9 => ({
        ...j9,
        [j5.id]: {
          loading: !1
        }
      }));
      if (j8 && j8.label) {
        is.show(<span className="ot-avl-toast"><span className="ot-avl-toast-ctx">{j6} · {j5.travel_class} · {j7}</span><span className={"ot-avl-badge " + ue(j8.label)}>{j8.label}</span></span>, "accent");
      } else {
        is.show(j6 + " · " + j5.travel_class + " — availability not available right now", "error");
      }
    } catch {
      ic(j9 => ({
        ...j9,
        [j5.id]: {
          loading: !1
        }
      }));
      is.show("Could not fetch availability", "error");
    }
  };
  let iF = async (j4, j5) => {
    if (!j5 || j5 === j4.travel_class) {
      return;
    }
    let j6 = j4.travel_class;
    i1(j7 => j7.map(j8 => j8.id === j4.id ? {
      ...j8,
      travel_class: j5
    } : j8));
    try {
      await window.api.tickets.update(j4.id, {
        travel_class: j5
      });
    } catch {
      i1(j7 => j7.map(j8 => j8.id === j4.id ? {
        ...j8,
        travel_class: j6
      } : j8));
      is.show("Could not change class.", "error");
    }
  };
  let iN = async (j4, j5) => {
    if (!j5 || j5 === j4.quota) {
      return;
    }
    let j6 = j4.quota;
    i1(j7 => j7.map(j8 => j8.id === j4.id ? {
      ...j8,
      quota: j5
    } : j8));
    try {
      await window.api.tickets.update(j4.id, {
        quota: j5
      });
    } catch {
      i1(j7 => j7.map(j8 => j8.id === j4.id ? {
        ...j8,
        quota: j6
      } : j8));
      is.show("Could not change quota.", "error");
    }
  };
  let iR = async () => {
    try {
      i1(await window.api.tickets.list());
    } catch (j4) {
      console.error(j4);
      is.show("Failed to load tickets.", "error");
    }
  };
  (0, f.useEffect)(() => {
    iR();
    let j4 = window.api.openTicket.onTicketsChanged(iR);
    return () => j4?.();
  }, []);
  (0, f.useEffect)(() => {
    let j4 = !0;
    let j5 = async () => {
      try {
        let j8 = await window.api.app.tokenStatus();
        if (j4) {
          iD(j8 || null);
        }
      } catch {
        if (j4) {
          iD(null);
        }
      }
    };
    j5();
    let j6 = setInterval(j5, 12000);
    let j7 = () => j5();
    window.addEventListener("focus", j7);
    return () => {
      j4 = !1;
      clearInterval(j6);
      window.removeEventListener("focus", j7);
    };
  }, []);
  let ig = j4 => {
    let j5 = String(j4.journey_date || "").slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(j5)) {
      return !1;
    }
    let j6 = S(0);
    if (["TQ", "PT", "CK"].includes(String(j4.quota || "").toUpperCase())) {
      if (j5 <= j6) {
        return true;
      } else {
        return j5 === S(1) && ae() >= 690;
      }
    } else {
      return j5 < j6;
    }
  };
  let iK = async j4 => {
    let j5 = ae();
    if (j5 < oe || j5 > se) {
      window.api.tickets.open(j4.id);
      is.show("Launching " + j4.name + "...");
      return;
    }
    let j6 = [];
    try {
      j6 = await window.api.tickets.methodsUsedToday();
    } catch {}
    iE({
      ticket: j4,
      used: Array.isArray(j6) ? j6 : []
    });
  };
  let iy = () => {
    let j4 = iB?.ticket;
    iE(null);
    if (j4) {
      window.api.tickets.open(j4.id);
      is.show("Launching " + j4.name + "...");
    }
  };
  let ix = j4 => {
    window.api.openTicket.edit(j4.id);
  };
  let it = async j4 => {
    try {
      let j5 = await window.api.tickets.duplicate(j4.id);
      is.show("Duplicated as \"" + (j5?.name || j4.name) + "\"", "success");
      iR();
    } catch (j6) {
      console.error(j6);
      is.show("Failed to duplicate ticket.", "error");
    }
  };
  let iZ = async j4 => {
    try {
      let j5 = await window.api.tickets.exportCode([j4.id]);
      if (!j5?.ok) {
        is.show(j5?.error || "Could not copy ticket.", "error");
        return;
      }
      await navigator.clipboard.writeText(j5.code);
      is.show("Ticket code copied - paste it on another PC via Import.", "success");
    } catch (j6) {
      console.error(j6);
      is.show("Could not copy ticket.", "error");
    }
  };
  let ir = async j4 => {
    try {
      let j5 = await window.api.tickets.exportCode(j4 && j4.length ? j4 : null);
      if (!j5?.ok) {
        is.show(j5?.error || "Nothing to copy.", "error");
        return;
      }
      await navigator.clipboard.writeText(j5.code);
      is.show("Copied " + j5.count + " ticket" + (j5.count === 1 ? "" : "s") + " - paste on another PC via Import.", "success");
    } catch (j6) {
      console.error(j6);
      is.show("Could not copy tickets.", "error");
    }
  };
  let iA = async () => {
    let j4 = iI.trim();
    if (!!j4 && !id) {
      iU(!0);
      try {
        let j5 = await window.api.tickets.importCode(j4);
        if (!j5?.ok) {
          is.show(j5?.error || "Import failed.", "error");
          iU(!1);
          return;
        }
        let j6 = j5.result?.added?.tickets || 0;
        let j7 = j5.result?.skipped?.tickets || 0;
        if (j6) {
          is.show("Imported " + j6 + " ticket" + (j6 === 1 ? "" : "s") + (j7 ? ", " + j7 + " already existed" : "") + ".", "success");
        } else {
          is.show(j7 ? "All " + j7 + " ticket" + (j7 === 1 ? "" : "s") + " already existed." : "Nothing to import.", "info");
        }
        ib("");
        iz(!1);
        iR();
      } catch (j8) {
        console.error(j8);
        is.show("Import failed.", "error");
      }
      iU(!1);
    }
  };
  let iO = async j4 => {
    if (await iL.ask("Delete ticket \"" + j4.name + "\"?")) {
      await window.api.tickets.remove(j4.id);
      is.show("Deleted " + j4.name, "success");
      iR();
    }
  };
  let im = () => {
    if (ip.length) {
      window.api.tickets.openAll();
      is.show("Launching " + ip.length + " tickets...");
    }
  };
  let iW = async () => {
    if (i0.length && (await iL.ask("Delete ALL " + i0.length + " saved tickets? This cannot be undone.", "Delete All"))) {
      await window.api.tickets.removeAll();
      is.show("All tickets deleted.", "success");
      iR();
    }
  };
  let iu = i0.filter(ig).length;
  let iS = async () => {
    if (!iH.current && !!iu) {
      iH.current = !0;
      ih(!0);
      try {
        if (!(await iL.ask("Delete all saved tickets that can no longer be booked - journey dates before today (IST), plus today's Tatkal tickets (their booking window has passed)? This cannot be undone.", "Delete past tickets"))) {
          return;
        }
        let j4 = await window.api.tickets.removeOutdated();
        await iR();
        is.show(j4 ? j4 + " past ticket" + (j4 === 1 ? "" : "s") + " deleted." : "No past tickets to delete.", "success");
      } catch {
        is.show("Could not delete past tickets. Please try again.", "error");
      } finally {
        iH.current = !1;
        ih(!1);
      }
    }
  };
  let ip = (0, f.useMemo)(() => {
    let j4 = i3 === "all" ? i0 : i0.filter(j6 => le(j6.journey_date, i3));
    let j5 = i5.trim().toLowerCase();
    if (j5) {
      j4 = j4.filter(j6 => [j6.name, j6.from_code, j6.to_code, j6.train_number, j6.journey_date, j6.quota, j6.travel_class].some(j7 => String(j7 ?? "").toLowerCase().includes(j5)));
    }
    if (i7) {
      let j6 = i7.dir === "asc" ? 1 : -1;
      let j7 = {
        name: j8 => String(j8.name || ""),
        from: j8 => String(j8.from_code || ""),
        to: j8 => String(j8.to_code || ""),
        trainno: j8 => String(j8.train_number || ""),
        date: j8 => String(j8.journey_date || "").slice(0, 10)
      }[i7.col];
      j4 = [...j4].sort((j8, j9) => j6 * j7(j8).localeCompare(j7(j9), undefined, {
        numeric: !0,
        sensitivity: "base"
      }));
    }
    return j4;
  }, [i0, i3, i5, i7]);
  (0, f.useEffect)(() => {
    iM(j4 => {
      if (!j4.size) {
        return j4;
      }
      let j5 = new Set(i0.map(j7 => j7.id));
      let j6 = new Set([...j4].filter(j7 => j5.has(j7)));
      if (j6.size === j4.size) {
        return j4;
      } else {
        return j6;
      }
    });
  }, [i0]);
  let j0 = (0, f.useMemo)(() => i0.filter(j4 => iY.has(j4.id)).map(j4 => j4.id), [i0, iY]);
  let j1 = j0.length > 0;
  let j2 = ip.length > 0 && ip.every(j4 => iY.has(j4.id));
  let j3 = j4 => iM(j5 => {
    let j6 = new Set(j5);
    if (j6.has(j4)) {
      j6.delete(j4);
    } else {
      j6.add(j4);
    }
    return j6;
  });
  return <div className="ot-shell"><header className="ot-header drag-region"><div className="window-brand no-drag"><img src="./assets/img/logo.png" alt="Bingo" /></div><div className="ot-title"><span className="material-icons">confirmation_number</span>Tickets</div><div className="ot-header-actions no-drag"><div className="ot-header-search"><span className="material-icons">search</span><input type="text" placeholder="Search name, station, train..." value={i5} onChange={j4 => i6(j4.target.value)} />{i5 && <button className="ot-search-clear" title="Clear" onClick={() => i6("")}><span className="material-icons">close</span></button>}</div><button className="ot-header-history-btn" title="Booking history" onClick={() => window.api.openTicket.openHistory()}><span className="material-icons">history</span>History</button><button className="ot-close" title="Close" onClick={() => window.api.openTicket.closeMe()}><span className="material-icons">close</span></button></div></header>{ik && iq && (iq.live ? <button type="button" className="ot-direct-ready no-drag" onClick={() => window.api.tokens.openWindow("live")} title="Direct App is ready - open the Live Tokens tab"><span className="material-icons ot-direct-ready-icon">rocket_launch</span><span className="ot-token-alert-text"><b>DIRECT APP</b> is ready! <b>{iq.label}</b> is connected - live tokens stream straight from your phone. You're all set!</span><span className="material-icons ot-direct-ready-spark">auto_awesome</span></button> : <button type="button" className="ot-token-alert ot-direct-alert no-drag" onClick={() => window.api.tokens.openWindow("live")} title="Open the Tokens window (Live Tokens tab) to connect your phone"><span className="material-icons ot-token-alert-bell">phonelink_off</span><span className="ot-token-alert-text"><b>DIRECT APP</b> - Phone not connected. Open the Live Token app on your phone{iq.paired ? "" : " and pair it"} to use Direct App. <u>Connect phone</u></span><span className="material-icons ot-token-alert-arrow">open_in_new</span></button>)}{iv && iQ && iQ.license && (iQ.cached === !1 || (Number(iQ.freshRemaining) || 0) === 0) && <div className="ot-token-alert ot-token-alert-row"><span className="material-icons ot-token-alert-bell" aria-hidden="true">notifications_active</span><div className="ot-token-alert-content"><button type="button" className="ot-token-alert-main no-drag" onClick={() => window.api.tokens.openWindow("server")} title="Open the Tokens window (Server Tokens tab) to get sensor tokens"><span className="ot-token-alert-text">{iQ.gate ? <m.Fragment><b>APP</b> - No fresh tokens for the {iQ.gate.gateLabel} Tatkal time - generate after {iQ.gate.cutoffLabel}. </m.Fragment> : <m.Fragment><b>APP</b> - No tokens, bookings will fail at Tatkal time. </m.Fragment>}<span className="ot-token-alert-link"><u>Generate tokens</u><span className="material-icons ot-token-alert-arrow" aria-hidden="true">open_in_new</span></span></span></button>{iw === !1 && <m.Fragment><span className="ot-premium-or">OR</span><button type="button" className="ot-premium-upgrade no-drag" onClick={() => window.api.tokens.openWindow("notoken")} title="Open App Premium">Upgrade to Premium</button></m.Fragment>}</div></div>}<div className="ot-table-wrap"><div className="ot-row ot-head"><div className="ot-col-check"><input type="checkbox" className="ot-check" checked={j2} ref={j4 => {
            if (j4) {
              j4.indeterminate = !j2 && ip.some(j5 => iY.has(j5.id));
            }
          }} onChange={() => iM(j4 => {
            let j5 = new Set(j4);
            if (j2) {
              ip.forEach(j6 => j5.delete(j6.id));
            } else {
              ip.forEach(j6 => j5.add(j6.id));
            }
            return j5;
          })} disabled={!ip.length} title="Select all" aria-label="Select all tickets" /></div><div>#</div>{ii("name", "Ticket", "left")}{ii("from", "From")}{ii("to", "To")}{ii("trainno", "Train No")}{ii("date", "Date")}<div>Quota</div><div>Class</div><div>Actions</div></div><div ref={il} className="ot-rows">{ip.length === 0 ? <div className="ot-empty">{i0.length === 0 ? <m.Fragment>No saved tickets yet. Click <strong>Book</strong> on the toolbar.</m.Fragment> : i5.trim() ? <m.Fragment>No tickets match <strong>"{i5.trim()}"</strong>.</m.Fragment> : <m.Fragment>No tickets match the <strong>{ce.find(j4 => j4.key === i3)?.label}</strong> filter.</m.Fragment>}</div> : ip.map((j4, j5) => <div className={"ot-row " + (ig(j4) ? "is-expired" : "") + " " + (iY.has(j4.id) ? "is-selected" : "")} key={j4.id}><div className="ot-col-check"><input type="checkbox" className="ot-check" checked={iY.has(j4.id)} onChange={() => j3(j4.id)} aria-label={"Select " + j4.name} /></div><div className="ot-col-sno">{j5 + 1}</div><div className="ot-col-name" title={j4.name}>{j4.name}</div><div className="ot-col-from">{j4.from_code}</div><div className="ot-col-to">{j4.to_code}</div><div className="ot-col-train">{j4.train_number || "-"}</div><div className="ot-col-date">{G(j4.journey_date)}</div><div className="ot-col-quota"><select className="ot-class-select" value={(j4.quota || "").toUpperCase()} title={Q(j4.quota) + " — click to change quota"} onChange={j6 => iN(j4, j6.target.value)}>{!w.includes((j4.quota || "").toUpperCase()) && j4.quota ? <option value={(j4.quota || "").toUpperCase()}>{(j4.quota || "").toUpperCase()}</option> : null}{w.map(j6 => <option value={j6} key={j6}>{j6}</option>)}</select></div><div className="ot-col-class"><select className="ot-class-select" value={j4.travel_class || ""} title={D(j4.travel_class) + " — click to change class"} onChange={j6 => iF(j4, j6.target.value)}>{!C.includes(j4.travel_class) && j4.travel_class ? <option value={j4.travel_class}>{j4.travel_class}</option> : null}{C.map(j6 => <option value={j6} key={j6}>{j6}</option>)}</select></div><div className="ot-col-actions"><button className="ot-open" onClick={() => iK(j4)}><span className="material-icons">flash_on</span>Open</button><button className="ot-icon-btn is-avl" title="Check availability" aria-label="Check availability" onClick={() => iJ(j4)} disabled={io[j4.id]?.loading}><span className={"material-icons " + (io[j4.id]?.loading ? "spin" : "")}>autorenew</span></button><button className="ot-icon-btn is-edit" title="Edit ticket" aria-label="Edit ticket" onClick={() => ix(j4)}><span className="material-icons">edit</span></button><button className="ot-icon-btn is-duplicate" title="Duplicate ticket" aria-label="Duplicate ticket" onClick={() => it(j4)}><span className="material-icons">content_copy</span></button><button className="ot-icon-btn is-share" title="Copy ticket code (paste on another PC)" aria-label="Copy ticket code" onClick={() => iZ(j4)}><span className="material-icons">ios_share</span></button><button className="ot-icon-btn is-danger" title="Delete ticket" aria-label="Delete ticket" onClick={() => iO(j4)}><span className="material-icons">delete</span></button></div></div>)}</div></div><footer className="ot-footer no-drag"><div className="ot-footer-left"><span className="ot-count">{i3 === "all" ? i0.length + " ticket" + (i0.length === 1 ? "" : "s") : ip.length + " of " + i0.length + " ticket" + (i0.length === 1 ? "" : "s")}</span><button className="btn btn-sm ot-btn-transfer" disabled={!i0.length} onClick={() => ir(j1 ? j0 : null)} title={j1 ? "Copy the selected tickets as one code" : "Copy all tickets as one code to paste on another PC"}><span className="material-icons">ios_share</span>{j1 ? "Copy " + j0.length : "Copy all"}</button><button className="btn btn-sm ot-btn-transfer" onClick={() => iz(!0)} title="Paste a ticket code copied from another PC"><span className="material-icons">content_paste</span>Import</button></div><div className="ot-footer-actions"><button className="btn btn-sm ot-btn-open-all" disabled={j1 ? !1 : !ip.length} onClick={j1 ? () => {
          if (j0.length) {
            j0.forEach(j4 => window.api.tickets.open(j4));
            is.show("Launching " + j0.length + " ticket" + (j0.length === 1 ? "" : "s") + "...");
          }
        } : im}><span className="material-icons">flash_on</span>{j1 ? "Launch " + j0.length : "Launch all"}</button><button className="btn btn-sm ot-btn-delete-all" disabled={!iu || iP} onClick={iS} title="Delete tickets that can no longer be booked (the red rows): past dates + today's Tatkal"><span className="material-icons">event_busy</span>Delete past tickets</button><button className="btn btn-sm ot-btn-delete-all" disabled={j1 ? !1 : !i0.length} onClick={j1 ? async () => {
          if (j0.length && (await iL.ask("Delete " + j0.length + " selected ticket" + (j0.length === 1 ? "" : "s") + "? This cannot be undone.", "Delete Selected"))) {
            for (let j4 of j0) {
              await window.api.tickets.remove(j4);
            }
            is.show("Deleted " + j0.length + " ticket" + (j0.length === 1 ? "" : "s") + ".", "success");
            iM(new Set());
            iR();
          }
        } : iW}><span className="material-icons">delete_sweep</span>{j1 ? "Delete " + j0.length : "Delete all"}</button></div></footer>{ij && <div className="rec-overlay" onClick={() => !id && iz(!1)}><div className="imp-card" onClick={j4 => j4.stopPropagation()}><button className="rec-close" title="Cancel" onClick={() => !id && iz(!1)}><span className="material-icons">close</span></button><div className="imp-title">Import tickets</div><div className="imp-sub">Paste a ticket code copied from another PC. The login, UPI and any Freecharge account travel with it.</div><textarea className="imp-textarea" value={iI} onChange={j4 => ib(j4.target.value)} placeholder="BINGO-TKT1:..." spellCheck={!1} autoFocus={!0} /><div className="imp-actions"><button className="btn" onClick={() => iz(!1)} disabled={id}>Cancel</button><button className="btn ot-btn-open-all" onClick={iA} disabled={id || !iI.trim()}><span className="material-icons">{id ? "hourglass_empty" : "content_paste"}</span>{id ? "Importing..." : "Import"}</button></div></div></div>}{iB && (() => {
      let j4 = new Set(iB.used || []);
      let j5 = h.filter(jb => !j4.has("web6:" + jb.id));
      let j6 = jb => jb === "web6" ? j5.length === 0 : j4.has(jb);
      let j7 = re.filter(jb => !j6(jb));
      let j8 = [];
      for (let jb of ["web2", "web3", "web5"]) {
        if (j4.has(jb)) {
          j8.push(g[jb].label);
        }
      }
      for (let jd of h) {
        if (j4.has("web6:" + jd.id)) {
          j8.push("Web 6 (" + jd.name + ")");
        }
      }
      let j9 = j8.length > 0;
      let ji = Number(new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        hour12: !1
      }).format(new Date()));
      let jj = jU => jU.join(jU.length > 2 ? ", " : " and ");
      let jz = iV ? [...b, y] : b;
      let jI = iV ? [...x, y] : x;
      return <div className="rec-overlay" onClick={() => iE(null)}><div className="rec-card" onClick={jU => jU.stopPropagation()}><button className="rec-close" title="Cancel" onClick={() => iE(null)}><span className="material-icons">close</span></button><div className="rec-head"><div className="rec-title">Methods Recommendation</div><div className="rec-sub">Open all {jz.length} pairs at once - a <b>fresh browser</b> at each Tatkal time</div></div><div className="rec-body">{(() => {
              let jU = (jM, jP, jh, jH, js, jL) => {
                let jl = g[jH.mkey];
                return <tr className={"rec-row-" + jH.pair.replace(/\D/g, "") + (jh ? " rec-tr-now" : "")} key={(jM || "n") + jH.pair}>{!jL && js === 0 && <td className="rec-td-gate" rowSpan={jP.length}><div className={"rec-gate" + (jh ? " is-now" : "")}><span className="rec-gate-h">{jM}</span><span className="rec-gate-ampm">AM</span><span className="rec-gate-kind">{jM === "10:00" ? "AC" : "SL"}</span></div></td>}<td className="rec-td-pair"><span className={"rec-pair rec-pair-" + jH.pair.replace(/\D/g, "")}>{jH.pair}</span></td><td className="rec-td-method"><span className="rec-method-name">{jl.label}</span>{jH.note && <span className="rec-note">{jH.note}</span>}</td><td className="rec-td-browser"><span className="rec-chip-logos">{jl.railone ? <span className="rec-app-logo rec-railone-logo"><H size={22} /></span> : jl.premium ? <span className="material-icons rec-premium-logo" aria-hidden="true">workspace_premium</span> : jl.app ? <span className="rec-app-logo"><P size={22} /></span> : jl.web6 ? (j5.length ? j5 : h).map((jB, jE) => <jB.Logo size={20} key={jE} />) : jl.logos.map((_Component, jE) => <_Component size={jl.logos.length > 1 ? 20 : 26} key={jE} />)}</span>{jl.premium && iw === !1 ? <button type="button" className="ot-premium-upgrade rec-premium-upgrade no-drag" onClick={() => window.api.tokens.openWindow("notoken")} title="Open App Premium">Upgrade to Premium</button> : <span className="rec-browser-name">{jl.app ? jl.browser : jl.web6 ? (j5.length ? j5 : h).map(jB => jB.name).join(" · ") : jl.browser}</span>}{jl.hint && <span className="rec-app-hint">· {jl.hint}</span>}</td></tr>;
              };
              if (!j9) {
                return <table className="rec-table"><thead><tr><th>Tatkal</th><th>Pair</th><th>Method</th><th>Browser</th></tr></thead><tbody>{[["10:00", jz, ji === 10], ["11:00", jI, ji === 11]].map(([jM, jP, jh]) => jP.map((jH, js) => jU(jM, jP, jh, jH, js)))}</tbody></table>;
              }
              let jY = [...j7.slice(0, 2).map((jM, jP) => ({
                pair: "Pair " + (jP + 1),
                mkey: jM
              })), _, v, ...(iV ? [y] : [])];
              return <div className="rec-adaptive"><div className="rec-used-note"><span className="material-icons">check_circle</span><span>You've already used <b>{jj(j8)}</b> today.</span></div><div className="rec-fresh-label">For your next Tatkal time, run these fresh pairs:</div><table className="rec-table"><thead><tr><th>Pair</th><th>Method</th><th>Browser</th></tr></thead><tbody>{jY.map(jM => jU(null, null, !1, jM, 0, !0))}</tbody></table></div>;
            })()}</div><div className="rec-actions"><button className="btn rec-btn-ghost" onClick={() => iE(null)}>Cancel</button><button className="btn btn-primary rec-btn-go" onClick={iy}>Continue<span className="material-icons">arrow_forward</span></button></div></div></div>;
    })()}{is.element}{iL.element}</div>;
}
(0, p.createRoot)(document.getElementById("root")).render(<T />);