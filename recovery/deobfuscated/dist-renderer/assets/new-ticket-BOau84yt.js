import { n as Y, r as H, t as B } from "./jsx-runtime-Dt23C2TC.js";
import { i as Q, l as G, s as X, u as V } from "./utils-BuJuS_Iz.js";
import { t as q } from "./ConfirmModal-EtDiMLBr.js";
import { t as J } from "./Toast-nP0cAXBI.js";
var l = H();
var u = Y();
var d = B();
var f = null;
async function p() {
  return f || (f = (await (await fetch("./data/stations.json")).json()).filter(K => K && K.code && K.name).map(K => ({
    sc: K.code,
    en: K.name,
    search: (K.code + " " + K.name).toUpperCase()
  })), f);
}
function m(K, Z, W = 20) {
  if (!Z || !K) {
    return [];
  }
  let i0 = Z.toUpperCase();
  let i1 = [];
  let i2 = [];
  let i3 = [];
  let i4 = [];
  for (let i5 of K) {
    if (i5.sc === i0) {
      i1.push(i5);
    } else if (i5.sc.startsWith(i0)) {
      i2.push(i5);
    } else if (i5.en.startsWith(i0)) {
      i3.push(i5);
    } else if (i5.search.includes(i0)) {
      i4.push(i5);
    }
  }
  return [...i1, ...i2, ...i3, ...i4].slice(0, W);
}
function _Component({
  value: K,
  onChange: Z,
  placeholder: W,
  id: i0
}) {
  let [i1, i2] = (0, l.useState)(null);
  let [i3, i4] = (0, l.useState)(!1);
  let [i5, i6] = (0, l.useState)([]);
  let [i7, i8] = (0, l.useState)(-1);
  let i9 = (0, l.useRef)(null);
  let ii = (0, l.useRef)(null);
  (0, l.useEffect)(() => {
    p().then(i2);
  }, []);
  let ij = (0, l.useCallback)(ib => {
    let id = m(i1, ib);
    i6(id);
    i8(id.length ? 0 : -1);
    i4(id.length > 0);
  }, [i1]);
  let iz = ib => {
    let id = ib.target.value;
    Z(id);
    if (!id.trim()) {
      i4(!1);
      return;
    }
    ij(id.trim());
  };
  let iI = ib => {
    if (!(ib < 0) && !(ib >= i5.length)) {
      Z(i5[ib].sc);
      i4(false);
      i6([]);
      i8(-1);
    }
  };
  (0, l.useEffect)(() => {
    if (!i3) {
      return;
    }
    let ib = ii.current?.querySelector(".ac-item.is-active");
    if (ib) {
      ib.scrollIntoView({
        block: "nearest"
      });
    }
  }, [i7, i3]);
  return <div className="ac-wrap"><input ref={i9} id={i0} className="bingo-input" type="text" autoComplete="off" spellCheck={!1} placeholder={W} value={K || ""} onChange={iz} onKeyDown={ib => {
      if (!i3) {
        if (ib.key === "ArrowDown" && K?.trim()) {
          ij(K.trim());
        }
        return;
      }
      if (ib.key === "ArrowDown") {
        ib.preventDefault();
        i8(id => Math.min(i5.length - 1, id + 1));
      } else if (ib.key === "ArrowUp") {
        ib.preventDefault();
        i8(id => Math.max(0, id - 1));
      } else if (ib.key === "Enter" && i7 >= 0) {
        ib.preventDefault();
        iI(i7);
      } else if (ib.key === "Tab" && i7 >= 0) {
        iI(i7);
      } else if (ib.key === "Escape") {
        i4(false);
      }
    }} onFocus={() => {
      if (K?.trim()) {
        ij(K.trim());
      }
    }} onBlur={() => {
      setTimeout(() => i4(!1), 120);
    }} />{i3 && <div ref={ii} className="ac-dropdown">{i5.length ? i5.map((ib, id) => <div className={"ac-item " + (id === i7 ? "is-active" : "")} onMouseDown={iU => {
        iU.preventDefault();
        iI(id);
      }} key={ib.sc}><span className="ac-code">{ib.sc}</span><span className="ac-name">{ib.en}</span></div>) : <div className="ac-empty">No matches</div>}</div>}</div>;
}
var g = [{
  v: "GN",
  label: "GN"
}, {
  v: "TQ",
  label: "TQ"
}, {
  v: "PT",
  label: "PT"
}, {
  v: "LD",
  label: "LD"
}, {
  v: "SS",
  label: "SS"
}, {
  v: "DP",
  label: "DP"
}, {
  v: "HP",
  label: "HP"
}];
var _ = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function v(K) {
  let Z = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(K || "").trim());
  if (!Z) {
    return K;
  }
  let [, W, i0, i1] = Z;
  let i2 = parseInt(i0, 10) - 1;
  if (i2 < 0 || i2 > 11) {
    return K;
  } else {
    return i1 + "-" + _[i2] + "-" + W;
  }
}
function y(K) {
  let Z = String(K || "").toUpperCase().trim();
  if (Z) {
    if (/NOT\s*AVAILABLE|REGRET|TRAIN\s*CANCELLED|\bNA\b/.test(Z)) {
      return "unavailable";
    } else if (/^(AVL|AVAILABLE|CURR)/.test(Z)) {
      return "available";
    } else if (/^RAC\b|\bRAC\s*\d/.test(Z)) {
      return "rac";
    } else if (/^(WL|GNWL|RLWL|PQWL|RSWL)\b|\bWL\s*\d|\bWL-/.test(Z)) {
      return "wl";
    } else {
      return "unknown";
    }
  } else {
    return null;
  }
}
var b = ["M", "T", "W", "T", "F", "S", "S"];
var x = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function S(K) {
  let Z = String(K || "").trim();
  if (Z.length < 7) {
    return null;
  } else {
    return Z.slice(0, 7).split("").map(W => W === "1" || W.toUpperCase() === "Y");
  }
}
function C({
  from: K,
  to: Z,
  date: W,
  initialQuota: i0 = "TQ",
  onPick: i1,
  onClose: i2
}) {
  let [i3, i4] = (0, l.useState)([]);
  let [i5, i6] = (0, l.useState)(!0);
  let [i7, i8] = (0, l.useState)(null);
  let [i9, ii] = (0, l.useState)(i0);
  let [ij, iz] = (0, l.useState)("");
  let [iI, ib] = (0, l.useState)({});
  let [id, iU] = (0, l.useState)({});
  let [iY, iM] = (0, l.useState)({});
  let [iP, ih] = (0, l.useState)({});
  let iH = q();
  let [is, iL] = (0, l.useState)({
    msg: "Click a row to check availability",
    kind: "idle"
  });
  (0, l.useEffect)(() => {
    let iD = !1;
    i6(!0);
    i8(null);
    window.api.trains.list(K, Z).then(iw => {
      if (!iD) {
        i4(iw || []);
      }
    }).catch(iw => {
      if (!iD) {
        i8(iw?.message || String(iw));
      }
    }).finally(() => {
      if (!iD) {
        i6(false);
      }
    });
    return () => {
      iD = !0;
    };
  }, [K, Z]);
  async function il(iD) {
    let iw = iD.classes || [];
    if (!iw.length) {
      return;
    }
    let iG = iD.number + " - " + iD.name;
    iM(ik => ({
      ...ik,
      [iD.number]: !0
    }));
    iL({
      msg: "Checking availability for " + iG + "...",
      kind: "checking"
    });
    try {
      let ik = iD.fromCode || K;
      let iX = iD.toCode || Z;
      let {
        ok: iv,
        byClass: iT,
        fareByClass: iV,
        error: ia
      } = await window.api.trains.availability({
        trainNumber: iD.number,
        trainName: iD.name,
        from: ik,
        to: iX,
        journeyDate: W,
        classes: iw,
        quota: i9
      });
      let iq = iv && iT ? Object.keys(iT).filter(iC => iT[iC]).length : 0;
      if (iq) {
        ib(iC => {
          let iJ = {
            ...iC
          };
          for (let iF of iw) {
            let iN = iT[iF];
            if (iN) {
              iJ[iD.number + "_" + iF] = iN;
            }
          }
          return iJ;
        });
        iU(iC => {
          if (!iV) {
            return iC;
          }
          let iJ = {
            ...iC
          };
          for (let iF of iw) {
            let iN = iV[iF];
            if (iN) {
              iJ[iD.number + "_" + iF] = iN;
            }
          }
          return iJ;
        });
        ih(iC => {
          let iJ = {
            ...iC
          };
          delete iJ[iD.number];
          return iJ;
        });
        iL({
          msg: "Availability ready for " + iG + " (" + iq + "/" + iw.length + ")",
          kind: "success"
        });
      } else if (ia) {
        console.warn("[TrainSearch] check failed:", ia);
        ih(iC => ({
          ...iC,
          [iD.number]: String(ia)
        }));
        iL({
          msg: iG + " - " + ia + " · click a class to select it anyway",
          kind: "error"
        });
      } else {
        ih(iC => ({
          ...iC,
          [iD.number]: "No availability data came back - the train may not run this route on this date"
        }));
        iL({
          msg: "No availability data for " + iG + " - train may not run this route · click a class to select it anyway",
          kind: "error"
        });
      }
    } catch (iC) {
      console.warn("[TrainSearch] check threw:", iC);
      ih(iJ => ({
        ...iJ,
        [iD.number]: String(iC?.message || iC)
      }));
      iL({
        msg: iG + " - " + (iC?.message || iC) + " · click a class to select it anyway",
        kind: "error"
      });
    } finally {
      iM(iJ => ({
        ...iJ,
        [iD.number]: !1
      }));
    }
  }
  (0, l.useEffect)(() => {
    ib({});
    iU({});
    ih({});
  }, [i9, W, K, Z]);
  let iB = (0, l.useMemo)(() => {
    let iD = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(W || "").trim());
    if (!iD) {
      return -1;
    }
    let iw = new Date(Number(iD[1]), Number(iD[2]) - 1, Number(iD[3]));
    if (Number.isNaN(iw.getTime())) {
      return -1;
    } else {
      return (iw.getDay() + 6) % 7;
    }
  }, [W]);
  let iE = iD => {
    if (iB < 0) {
      return !1;
    }
    let iw = S(iD.daysOfRun);
    return !!iw && !!iw[iB];
  };
  let io = (0, l.useMemo)(() => {
    let iD = ij.trim().toUpperCase();
    return [...(iD ? i3.filter(iw => iw.number?.includes(iD) || (iw.name || "").toUpperCase().includes(iD) || (iw.originCode || "").includes(iD) || (iw.destCode || "").includes(iD)) : i3)].sort((iw, iG) => {
      let ik = +!iE(iw);
      let iX = +!iE(iG);
      if (ik === iX) {
        return ((iw.classes || []).length > 0 ? 0 : 1) - ((iG.classes || []).length > 0 ? 0 : 1);
      } else {
        return ik - iX;
      }
    });
  }, [i3, ij, iB]);
  let ic = (iD, iw) => {
    i1?.({
      trainNumber: iD.number,
      trainName: iD.name,
      trainLabel: iD.name + " (" + iD.number + ")",
      klass: iw,
      quota: i9,
      displayedFrom: iD.fromCode || iD.originCode,
      displayedTo: iD.toCode || iD.destCode,
      erailId: iD.erailId
    });
  };
  let iQ = async (iD, iw, iG) => {
    iD.stopPropagation();
    if (iY[iw.number]) {
      return;
    }
    if ((iw.classes || []).some(iX => iI[iw.number + "_" + iX])) {
      ic(iw, iG);
      return;
    }
    let ik = iP[iw.number];
    if (ik) {
      if (await iH.ask(<div style={{
        textAlign: "left",
        lineHeight: 1.5
      }}><div style={{
          fontWeight: 800,
          fontSize: "1.06666667rem",
          marginBottom: "0.53333333rem"
        }}>Couldn't check availability</div><div>We couldn't get availability for <b>{iw.number} - {iw.name}</b> ({iG}, {i9}{W ? ", " + v(W) : ""}).</div><div style={{
          marginTop: "0.4rem",
          color: "#b91c1c"
        }}>Reason: {ik}</div><div style={{
          marginTop: "0.53333333rem"
        }}>You can still select this class and continue - the booking uses IRCTC's live availability when it runs.</div></div>, "Select anyway")) {
        ic(iw, iG);
      }
      return;
    }
    await il(iw);
  };
  return <div className="ts-overlay"><div className="ts-card"><header className="ts-header"><div className="ts-title"><span className="material-icons">train</span>Trains Between Stations</div><div className="ts-route"><strong>{K}</strong><span className="material-icons ts-arrow">arrow_forward</span><strong>{Z}</strong>{W && <span className="ts-date">{v(W)}</span>}</div><button className="ts-close" title="Close" onClick={i2}><span className="material-icons">close</span></button></header><div className={"ts-status is-" + (is.kind || "idle")} title={is.msg}>{is.msg}</div><div className="ts-toolbar"><div className="ts-quota-group"><span className="ts-quota-label">Quota:</span>{g.map(iD => <label className={"ts-quota-chip " + (i9 === iD.v ? "is-active" : "")} key={iD.v}><input type="radio" name="ts-quota" checked={i9 === iD.v} onChange={() => ii(iD.v)} />{iD.label}</label>)}</div><input className="ts-search" placeholder="Search train number or name..." autoComplete="off" value={ij} onChange={iD => iz(iD.target.value)} /></div><div className="ts-body">{i5 && <div className="ts-state">Loading trains...</div>}{i7 && <div className="ts-state is-error">Failed: {i7}</div>}{!i5 && !i7 && io.length === 0 && <div className="ts-state">No trains between {K} and {Z}.</div>}{!i5 && !i7 && io.length > 0 && <div className="ts-table"><div className="ts-row ts-row-head"><div>#</div><div>Train No</div><div>Name</div><div>From</div><div>To</div><div>Dep</div><div>Arr</div><div>Dur</div><div>Classes</div></div>{io.map((iD, iw) => {
            let iG = iD.classes || [];
            let ik = S(iD.daysOfRun);
            let iX = iG.length > 0;
            let iv = !!iY[iD.number];
            let iT = iG.some(iq => iI[iD.number + "_" + iq]);
            let iV = iB >= 0 && !!ik && !!ik[iB];
            let ia = iB >= 0 && !!ik && !ik[iB];
            return <div className={["ts-row", iX ? "is-clickable" : "is-disabled", iv ? "is-checking" : "", iT ? "is-checked" : "", iV ? "is-runs-day" : "", ia ? "is-off-day" : ""].filter(Boolean).join(" ")} title={iX ? "Click to check availability" : ""} onClick={() => {
              if (iX && !iv) {
                il(iD);
              }
            }} key={iD.number + "-" + iw}><div className="ts-col-sno">{iw + 1}</div><div className="ts-col-num">{iD.number}</div><div className="ts-col-name" title={iD.name}><span className="ts-name-text">{iD.name}</span>{ik && <span className="ts-days" title={"Runs: " + (x.filter((iq, iC) => ik[iC]).join(", ") || "none")}>{b.map((iq, iC) => <span className={"ts-day " + (ik[iC] ? "is-run" : "is-off")} key={iC}>{iq}</span>)}</span>}</div><div className="ts-col-from">{iD.fromCode || iD.originCode}</div><div className="ts-col-to">{iD.toCode || iD.destCode}</div><div className="ts-col-dep">{iD.dep}</div><div className="ts-col-arr">{iD.arr}</div><div className="ts-col-dur">{iD.duration}</div><div className="ts-col-classes">{!iX && <span className="ts-no-class">-</span>}{iG.map(iq => {
                  let iC = iI[iD.number + "_" + iq];
                  let iJ = id[iD.number + "_" + iq];
                  let iF = y(iC);
                  let iN = "ts-class-pill " + (iF ? "is-" + iF : "");
                  let iR = [];
                  if (iC) {
                    iR.push(iq + " - " + iC);
                  }
                  if (iJ) {
                    iR.push("Fare ₹" + iJ);
                  }
                  return <button className={iN} title={iR.length ? iR.join(" · ") : iP[iD.number] ? "Availability unknown - click to select " + iq + " anyway" : "Pick " + iq} onClick={ig => iQ(ig, iD, iq)} key={iq}><span className="ts-class-code">{iq}</span>{iC && <span className="ts-class-avl">{iC}</span>}{iJ && <span className="ts-class-fare">₹{iJ}</span>}</button>;
                })}</div></div>;
          })}</div>}</div></div>{iH.element}</div>;
}
var w = 6;
var T = 1;
var E = ["TQ", "PT"];
function D(K) {
  if (E.includes(K)) {
    return 4;
  } else {
    return w;
  }
}
var ee = 2;
var O = ["No Preference", "Lower", "Middle", "Upper", "Side Lower", "Side Upper", "Window Side", "Cabin", "Coupe"];
var k = {
  SL: ["Lower", "Middle", "Upper", "Side Lower", "Side Upper"],
  "3A": ["Lower", "Middle", "Upper", "Side Lower", "Side Upper"],
  "3E": ["Lower", "Middle", "Upper", "Side Lower", "Side Upper"],
  "2A": ["Lower", "Upper", "Side Lower", "Side Upper"],
  "1A": ["Lower", "Upper", "Cabin", "Coupe"],
  "2S": ["Window Side"],
  CC: ["Window Side"],
  EC: ["Window Side"]
};
function A(K) {
  let Z = k[K];
  if (Z) {
    return ["No Preference", ...Z];
  } else {
    return O;
  }
}
var j = ["No Preference", "Veg", "Non Veg", "Jain Meal", "Veg (Diabetic)", "Non Veg (Diabetic)"];
var te = [{
  v: "",
  label: "- Select -"
}, {
  v: "2S",
  label: "Second Sitting (2S)"
}, {
  v: "SL",
  label: "Sleeper (SL)"
}, {
  v: "3A",
  label: "AC 3 Tier (3A)"
}, {
  v: "2A",
  label: "AC 2 Tier (2A)"
}, {
  v: "1A",
  label: "First AC (1A)"
}, {
  v: "CC",
  label: "Chair Car (CC)"
}, {
  v: "EC",
  label: "Executive Chair (EC)"
}, {
  v: "3E",
  label: "3rd AC Economy (3E)"
}];
var M = [{
  v: "TQ",
  label: "TATKAL"
}, {
  v: "PT",
  label: "PREMIUM TATKAL"
}, {
  v: "GN",
  label: "GENERAL"
}, {
  v: "LD",
  label: "LADIES"
}, {
  v: "SS",
  label: "SR. CITIZEN"
}, {
  v: "DP",
  label: "DUTY PASS"
}, {
  v: "HP",
  label: "HANDICAPPED"
}];
function N() {
  return {
    name: "",
    age: "",
    gender: "M",
    berth: O[0],
    food: j[0],
    childBerth: !0
  };
}
function ne(K) {
  let Z = Number(K);
  return Number.isFinite(Z) && Z >= 5 && Z <= 11;
}
function P(K) {
  let Z = String(K || "").toUpperCase();
  if (/REGRET|NOTAVBL|NOTAVAIL|DEPART|CHARTPREP|TRAINCANCEL/.test(Z)) {
    return "err";
  } else if (/AVBL|AVAILABLE|CNF/.test(Z)) {
    return "ok";
  } else {
    /WL|RAC|WAIT/.test(Z);
    return "warn";
  }
}
function F(K) {
  return (K || "").toString().toLowerCase().replace(/[^a-z0-9]/g, "");
}
function I(K) {
  if (K.label) {
    return K.label;
  } else {
    return [K.gateway || K.kind?.toUpperCase(), K.upi_id].filter(Boolean).join(" · ");
  }
}
var L = {
  IPAYQR: "ipay",
  IPPAYUPI: "ipay",
  PAYTMQR: "paytm",
  PAYTMUPI: "paytm",
  PHONEPEQR: "phonepe",
  RAZORPAYQR: "razorpay",
  RAZORPAYUPI: "razorpay",
  EWALLET: "ewallet"
};
var re = new Set(["ipay", "paytm", "phonepe", "razorpay"]);
function ie(K) {
  return L[String(K?.gateway || "").toUpperCase()] || null;
}
function R() {
  let [i0, i1] = (0, l.useState)("Book a Ticket");
  let [i2, i3] = (0, l.useState)(null);
  let [i4, i5] = (0, l.useState)("");
  let [i6, i7] = (0, l.useState)("");
  let [i8, i9] = (0, l.useState)(V());
  let [ii, ij] = (0, l.useState)("");
  let [iz, iI] = (0, l.useState)([]);
  let [ib, id] = (0, l.useState)(!1);
  let [iU, iY] = (0, l.useState)(-1);
  let iM = (0, l.useRef)(null);
  let [iP, ih] = (0, l.useState)("");
  let [iH, is] = (0, l.useState)("TQ");
  let [iL, il] = (0, l.useState)(() => Array.from({
    length: ee
  }, N));
  let [iB, iE] = (0, l.useState)("");
  let [io, ic] = (0, l.useState)("");
  let [iQ, iD] = (0, l.useState)("");
  let [iw, iG] = (0, l.useState)("");
  let [ik, iX] = (0, l.useState)([]);
  let [iv, iT] = (0, l.useState)(!1);
  let [iV, ia] = (0, l.useState)(!1);
  let [iq, iC] = (0, l.useState)(!0);
  let [iJ, iF] = (0, l.useState)(!1);
  let [iN, iR] = (0, l.useState)(!1);
  let [ig, iK] = (0, l.useState)(!1);
  let [iy, ix] = (0, l.useState)(!1);
  let [it, iZ] = (0, l.useState)(null);
  let [ir, iA] = (0, l.useState)("");
  let [iO, im] = (0, l.useState)("");
  let [iW, iu] = (0, l.useState)(!0);
  let [iS, ip] = (0, l.useState)(!1);
  let [j0, j1] = (0, l.useState)(!1);
  let [j2, j3] = (0, l.useState)([]);
  let [j4, j5] = (0, l.useState)([]);
  let [j6, j7] = (0, l.useState)([]);
  let j8 = J();
  let j9 = q();
  let ji = iy ? null : it ? it.error ? "err" : P(it.label) : null;
  let jj = ie(j4.find(jB => String(jB.id) === String(iw)));
  let jz = j4.filter(jB => {
    let jE = ie(jB);
    return jE && re.has(jE) && jE !== jj;
  });
  (0, l.useEffect)(() => {
    iX(jB => {
      let jE = jB.filter(jo => {
        let jc = ie(j4.find(jQ => String(jQ.id) === String(jo)));
        return jc && re.has(jc) && jc !== jj;
      });
      if (jE.length === jB.length) {
        return jB;
      } else {
        return jE;
      }
    });
  }, [iw, j4, jj]);
  (0, l.useEffect)(() => {
    iZ(null);
  }, [ii, iP, iH, i8, i4, i6]);
  (0, l.useEffect)(() => {
    let jB = !1;
    (async () => {
      try {
        let [jQ, jD, jw] = await Promise.all([window.api.irctc.listActive(), window.api.banks.listActive(), window.api.proxies.active()]);
        if (jB) {
          return;
        }
        j3(jQ);
        j5(jD);
        j7(jw || []);
        let jG = await window.api.newTicket.getEditTarget();
        if (jG) {
          let jk = await window.api.tickets.get(jG);
          if (jk) {
            i3(jG);
            i1("Edit Booking");
            iu(false);
            iA(jk.name || "");
            im(jk.proxy_id == null ? "" : String(jk.proxy_id));
            i5(jk.from_code || "");
            i7(jk.to_code || "");
            i9(Q(jk.journey_date));
            ij(jk.train_number || "");
            ih(jk.travel_class || "");
            is(jk.quota || "TQ");
            iE(jk.irctc_id == null ? "" : String(jk.irctc_id));
            iG(jk.bank_id == null ? "" : String(jk.bank_id));
            iX(Array.isArray(jk.alternate_bank_ids) ? jk.alternate_bank_ids.map(String) : []);
            ic(jk.mobile || "");
            iD(jk.max_fare ?? "");
            ia(!!jk.auto_upgrade);
            iC(!!jk.book_only_if_cnf);
            iF(!!jk.insurance);
            iR(!jk.no_food);
            iK(!!jk.manual_captcha);
            il(jk.passengers && jk.passengers.length ? jk.passengers.map(jX => ({
              ...N(),
              ...jX
            })) : [N()]);
          }
        }
      } catch (jX) {
        console.error("Init failed:", jX);
      }
    })();
    let jE = window.api.irctc.onChanged(async () => {
      j3(await window.api.irctc.listActive());
    });
    let jo = window.api.banks.onChanged(async () => {
      j5(await window.api.banks.listActive());
    });
    let jc = window.api.proxies.onChanged(async () => {
      j7((await window.api.proxies.active()) || []);
    });
    return () => {
      jB = !0;
      jE?.();
      jo?.();
      jc?.();
    };
  }, []);
  (0, l.useEffect)(() => {
    if (!iW) {
      return;
    }
    let jB = [F(i4), F(i6), F(iL[0]?.name || "").slice(0, 5)].filter(Boolean).join("_").toUpperCase();
    if (jB) {
      iA(jB);
    }
  }, [iW, i4, i6, iL]);
  function jI(jB) {
    iA(jB.target.value);
    iu(jB.target.value.trim() === "");
  }
  function jb(jB, jE) {
    il(jo => jo.map((jc, jQ) => jQ === jB ? {
      ...jc,
      ...jE
    } : jc));
  }
  function jd() {
    if (!(iL.length >= D(iH))) {
      il(jB => [...jB, N()]);
    }
  }
  function jU(jB) {
    if (!(iL.length <= T)) {
      il(jE => jE.filter((jo, jc) => jc !== jB));
    }
  }
  function jY() {
    return {
      name: ir.trim(),
      proxy_id: iO ? Number(iO) : null,
      from_code: i4.trim().toUpperCase(),
      to_code: i6.trim().toUpperCase(),
      journey_date: i8,
      train_number: X(ii),
      travel_class: iP || null,
      quota: iH || null,
      irctc_id: iB ? Number(iB) : null,
      bank_id: iw ? Number(iw) : null,
      alternate_bank_ids: ik.map(Number).filter(Number.isFinite),
      mobile: io.trim() || null,
      max_fare: iQ ? Number(iQ) : null,
      auto_upgrade: iV,
      book_only_if_cnf: iq,
      insurance: iJ,
      no_food: !iN,
      manual_captcha: ig,
      passengers: iL.filter(jB => jB.name && jB.name.trim() || jB.age && String(jB.age).trim()),
      boarding_station: null
    };
  }
  (0, l.useEffect)(() => {
    let jB = A(iP);
    il(jE => jE.some(jo => !jB.includes(jo.berth)) ? jE.map(jo => jB.includes(jo.berth) ? jo : {
      ...jo,
      berth: O[0]
    }) : jE);
  }, [iP]);
  function jM(jB) {
    if (!jB.name) {
      return "Ticket name is required.";
    }
    if (!jB.from_code || !jB.to_code) {
      return "From and To stations are required.";
    }
    if (!jB.train_number) {
      return "Train number is required.";
    }
    if (!jB.travel_class) {
      return "Travel class is required.";
    }
    if (!jB.journey_date) {
      return "Journey date is required.";
    }
    if (jB.journey_date < G()) {
      return "Journey date must be today or in the future.";
    }
    if ((jB.quota === "TQ" || jB.quota === "PT") && jB.journey_date <= G()) {
      return "Tatkal/Premium Tatkal opens for tomorrow's journey. Pick a journey date 1-3 days ahead.";
    }
    if (!jB.passengers.length) {
      return "Add at least one passenger.";
    }
    let jE = D(jB.quota);
    if (jB.passengers.length > jE) {
      return (E.includes(jB.quota) ? "Tatkal/Premium Tatkal" : "This quota") + " allows at most " + jE + " passengers per ticket. You have " + jB.passengers.length + " - remove " + (jB.passengers.length - jE) + ".";
    }
    for (let jG = 0; jG < jB.passengers.length; jG++) {
      let jk = jB.passengers[jG];
      let jX = "Passenger " + (jG + 1);
      if (!jk.name || !String(jk.name).trim()) {
        return jX + ": name is required.";
      }
      if (!jk.age || !String(jk.age).trim()) {
        return jX + ": age is required.";
      }
      let jv = Number(jk.age);
      if (!Number.isFinite(jv) || jv < 1 || jv > 125) {
        return jX + ": age must be between 1 and 125.";
      }
      if (!jk.gender || !String(jk.gender).trim()) {
        return jX + ": gender is required.";
      }
      if (jB.quota === "LD" && String(jk.gender).toUpperCase() === "M" && jv > 11) {
        return jX + ": Ladies quota does not allow a male passenger older than 11 (age " + jv + "). Only women and male children aged 11 or under can travel in Ladies quota.";
      }
      if (jk.berth && !A(jB.travel_class).includes(jk.berth)) {
        return jX + ": " + jk.berth + " berth is not available in " + jB.travel_class + ". Pick another berth preference.";
      }
    }
    let jo = jB.passengers.filter(jT => jT.berth === "Side Lower").length;
    if (jo > 1) {
      return "Only 1 passenger can have \"Side Lower\" as berth preference (IRCTC allows up to 1 per ticket). " + jo + " passengers are set to Side Lower - change all but one.";
    }
    let jc = jB.passengers.filter(jT => jT.berth === "Side Upper").length;
    if (jc > 1) {
      return "Only 1 passenger can have \"Side Upper\" as berth preference (IRCTC allows up to 1 per ticket). " + jc + " passengers are set to Side Upper - change all but one.";
    }
    let jQ = jB.passengers.filter(jT => jT.berth === "Lower").length;
    if (jQ > 2) {
      return "Only 2 passengers can have \"Lower\" as berth preference (IRCTC allows up to 2 per ticket). " + jQ + " passengers are set to Lower - change all but two.";
    }
    let jD = jB.passengers.filter(jT => jT.berth === "Middle").length;
    if (jD > 2) {
      return "Only 2 passengers can have \"Middle\" as berth preference (IRCTC allows up to 2 per ticket). " + jD + " passengers are set to Middle - change all but two.";
    }
    let jw = jB.passengers.filter(jT => jT.berth === "Upper").length;
    if (jw > 2) {
      return "Only 2 passengers can have \"Upper\" as berth preference (IRCTC allows up to 2 per ticket). " + jw + " passengers are set to Upper - change all but two.";
    } else if (jB.irctc_id) {
      if (jB.mobile) {
        if (/^\d{10}$/.test(jB.mobile)) {
          if (/^(\d)\1{9}$/.test(jB.mobile)) {
            return "Enter a valid mobile number (not all same digits).";
          } else if (/^[6-9]/.test(jB.mobile)) {
            if (jB.bank_id) {
              if (jB.quota) {
                if (jB.max_fare != null && (!Number.isFinite(jB.max_fare) || jB.max_fare <= 0)) {
                  return "Max fare must be a positive number.";
                } else {
                  return null;
                }
              } else {
                return "Quota is required.";
              }
            } else {
              return "Select a Bank / Gateway.";
            }
          } else {
            return "Mobile number must start with 6, 7, 8 or 9.";
          }
        } else {
          return "Mobile number must be 10 digits.";
        }
      } else {
        return "Mobile number is required.";
      }
    } else {
      return "Select an IRCTC ID.";
    }
  }
  async function jP(jB) {
    let jE = jB.from_code;
    let jo = jB.to_code;
    let jc = String(jB.train_number || "").trim();
    if (!jE || !jo || !jc) {
      return !0;
    }
    let jQ;
    try {
      jQ = await window.api.trains.list(jE, jo);
    } catch (jk) {
      console.warn("[route-check] lookup failed:", jk?.message || jk);
      return !0;
    }
    let jD = (jQ || []).find(jX => String(jX.number).trim() === jc);
    if (!jD) {
      return j9.ask("Train " + jc + " doesn't appear to run " + jE + " → " + jo + ". Save anyway?", "Save anyway");
    }
    let jw = String(jD.fromCode || jD.originCode || "").toUpperCase();
    let jG = String(jD.toCode || jD.destCode || "").toUpperCase();
    if ((!jw || jw === jE) && (!jG || jG === jo)) {
      return true;
    } else if (await j9.ask("This train runs from " + (jw || jE) + " to " + (jG || jo) + ", not " + jE + " → " + jo + ". Replace From/To with " + (jw || jE) + " → " + (jG || jo) + "?", "Replace & Save")) {
      if (jw && jw !== jE) {
        i5(jw);
        jB.from_code = jw;
      }
      if (jG && jG !== jo) {
        i7(jG);
        jB.to_code = jG;
      }
      return true;
    } else {
      return false;
    }
  }
  function jh() {
    let jB = "6789"[Math.floor(Math.random() * 4)];
    let jE = "";
    for (let jc = 0; jc < 9; jc++) {
      jE += Math.floor(Math.random() * 10);
    }
    let jo = jB + jE;
    if (/^(\d)\1{9}$/.test(jo)) {
      jo = jB + (jB === "0" ? "1" : "0") + jE.slice(1);
    }
    ic(jo);
  }
  async function jH() {
    let jB = X(ii);
    let jE = i4.trim().toUpperCase();
    let jo = i6.trim().toUpperCase();
    if (!jB) {
      j8.show("Enter a train number first.", "error");
      return;
    }
    if (!jE || !jo) {
      j8.show("Enter From and To stations.", "error");
      return;
    }
    if (!iP) {
      j8.show("Select a class first.", "error");
      return;
    }
    ix(!0);
    iZ(null);
    try {
      let {
        ok: jc,
        byClass: jQ,
        fareByClass: jD,
        error: jw
      } = await window.api.trains.availability({
        trainNumber: jB,
        from: jE,
        to: jo,
        journeyDate: i8,
        classes: [iP],
        quota: iH || "GN"
      });
      let jG = jc && jQ ? jQ[iP] : null;
      iZ(jG ? {
        label: jG,
        fare: jD && jD[iP]
      } : {
        error: jw || "No availability found - try again."
      });
    } catch (jk) {
      iZ({
        error: jk?.message || "Availability check failed."
      });
    } finally {
      ix(!1);
    }
  }
  async function js(jB = !1) {
    let jE = jY();
    let jo = jM(jE);
    if (jo) {
      j8.show(jo, "error");
      return;
    }
    ip(!0);
    if (!(await jP(jE))) {
      ip(!1);
      return;
    }
    try {
      let jc = i2;
      if (i2) {
        await window.api.tickets.update(i2, jE);
      } else {
        jc = await window.api.tickets.create(jE);
      }
      window.api.newTicket.saved();
      if (jB && jc) {
        try {
          window.api.tickets.open(jc);
        } catch {}
      }
      j8.show(jB ? "Saved — opening…" : "Saved.", "success");
      setTimeout(() => window.api.newTicket.closeMe(), 350);
    } catch (jQ) {
      j8.show("Save failed: " + (jQ?.message || jQ), "error");
      ip(!1);
    }
  }
  function jL() {
    if (!i4 || !i6) {
      j8.show("Enter From and To stations first.", "error");
      return;
    }
    j1(!0);
  }
  async function jl({
    trainLabel: jB,
    klass: jE,
    quota: jo,
    displayedFrom: jc,
    displayedTo: jQ,
    erailId: jD
  }) {
    ij(jB);
    if (jE) {
      ih(jE);
    }
    if (jo) {
      is(jo);
    }
    j1(!1);
    j8.show("Picked " + jB + " - " + jE, "success");
    let jw = String(i4 || "").toUpperCase();
    let jG = String(i6 || "").toUpperCase();
    let jk = String(jc || "").toUpperCase();
    let jX = String(jQ || "").toUpperCase();
    if (jX && jG && jX !== jG) {
      i7(jX);
      j8.show("To: " + jX, "info");
    }
    if (jk && jw && jk !== jw) {
      i5(jk);
      j8.show("From: " + jk, "info");
    }
  }
  return <div className="nt-shell"><header className="nt-header drag-region"><div className="window-brand no-drag"><img src="./assets/img/logo.png" alt="Bingo" /></div><div className="nt-title-pill no-drag"><span className="material-icons">{i2 ? "edit" : "add"}</span>{i0}</div><button className="nt-close no-drag" title="Close" onClick={() => window.api.newTicket.closeMe()}><span className="material-icons">close</span></button></header><div className="nt-body"><div className="nt-row nt-row-search"><div className="field nt-field-ac"><label>From</label><_Component value={i4} onChange={i5} placeholder="Code or station name" /></div><button type="button" className="nt-swap-btn" title="Swap From and To" aria-label="Swap From and To" onClick={() => {
          let jB = i4;
          i5(i6);
          i7(jB);
        }}><span className="material-icons">swap_horiz</span></button><div className="field nt-field-ac"><label>To</label><_Component value={i6} onChange={i7} placeholder="Code or station name" /></div><div className="field"><label>Date</label><input type="date" className="bingo-input" value={i8} min={G()} onChange={jB => i9(jB.target.value)} /></div><div className="field"><label> </label><button className="btn btn-primary nt-search" onClick={jL}><span className="material-icons">search</span>Search</button></div></div><div className="nt-row nt-row-train"><div className="field nt-field-grow nt-train-field"><label>Train</label><input className="bingo-input" placeholder="Type a train number or name" autoComplete="off" value={ii} onChange={jB => {
            let jE = jB.target.value;
            ij(jE);
            iY(-1);
            if (iM.current) {
              clearTimeout(iM.current);
            }
            if (jE.trim().length < 2) {
              iI([]);
              id(!1);
              return;
            }
            iM.current = setTimeout(async () => {
              try {
                let jo = await window.api.trains.catalogSearch(jE);
                iI(jo || []);
                id((jo || []).length > 0);
              } catch {
                iI([]);
                id(!1);
              }
            }, 200);
          }} onFocus={() => {
            if (iz.length) {
              id(true);
            }
          }} onBlur={() => {
            setTimeout(() => id(!1), 150);
          }} onKeyDown={jB => {
            if (!!ib && !!iz.length) {
              if (jB.key === "ArrowDown") {
                jB.preventDefault();
                iY(jE => Math.min(jE + 1, iz.length - 1));
              } else if (jB.key === "ArrowUp") {
                jB.preventDefault();
                iY(jE => Math.max(jE - 1, 0));
              } else if (jB.key === "Enter" && iU >= 0) {
                jB.preventDefault();
                let jE = iz[iU];
                ij(jE.label);
                id(!1);
              } else if (jB.key === "Escape") {
                id(false);
              }
            }
          }} />{ib && iz.length > 0 && <ul className="nt-train-suggest" role="listbox">{iz.map((jB, jE) => <li role="option" aria-selected={jE === iU} className={"nt-train-suggest-item" + (jE === iU ? " is-active" : "")} onMouseDown={jo => {
              jo.preventDefault();
              ij(jB.label);
              id(!1);
            }} key={jB.number + "_" + jE}><span className="nt-train-suggest-num">{jB.number}</span><span className="nt-train-suggest-name">{jB.name}</span></li>)}</ul>}</div><div className="field"><label>Class</label><select className="bingo-input" value={iP} onChange={jB => ih(jB.target.value)}>{te.map(jB => <option value={jB.v} key={jB.v}>{jB.label}</option>)}</select></div><div className="field"><label>Quota</label><select className="bingo-input" value={iH} onChange={jB => is(jB.target.value)}>{M.map(jB => <option value={jB.v} key={jB.v}>{jB.label}</option>)}</select></div><div className="field"><label> </label><button type="button" className={"nt-avl-btn" + (ji ? " nt-avl-btn--" + ji : "")} disabled={iy} onClick={jH} title={iy ? "Checking availability..." : it?.error ? it.error + " - click to retry" : it ? iP + ": " + it.label + (it.fare ? " · ₹" + it.fare : "") + " - click to refresh" : "Check live seat availability for this train, class, quota and date"}>{iy ? <d.Fragment><span className="material-icons">sync</span>Checking...</d.Fragment> : it?.error ? <d.Fragment><span className="material-icons">error_outline</span>Failed</d.Fragment> : it ? <span className="nt-avl-btn-label">{it.label}</span> : <d.Fragment><span className="material-icons">event_seat</span>Availability</d.Fragment>}</button></div></div><section className="nt-section"><header className="nt-section-head"><span className="material-icons">people_outline</span>Passenger Information <span className="nt-section-hint">(Max {D(iH)})</span></header><div className="nt-pax-grid"><div className="nt-pax-head"><div>S.No</div><div>Full Name</div><div>Age</div><div>Gender</div><div>Berth Pref</div><div>Food</div><div /></div>{iL.map((jB, jE) => <l.Fragment key={jE}><div className="nt-pax-row"><div className="nt-pax-sno">{jE + 1}</div><input className="bingo-input" placeholder="Enter full name" value={jB.name} maxLength={16} onChange={jo => jb(jE, {
                name: jo.target.value.replace(/[^A-Za-z ]/g, "").slice(0, 16)
              })} /><input className="bingo-input" type="number" min={1} max={125} placeholder="Age" value={jB.age} onChange={jo => jb(jE, {
                age: jo.target.value
              })} /><select className="bingo-input" value={jB.gender} onChange={jo => jb(jE, {
                gender: jo.target.value
              })}><option value="M">Male</option><option value="F">Female</option><option value="T">Transgender</option></select><select className="bingo-input" value={jB.berth} onChange={jo => jb(jE, {
                berth: jo.target.value
              })}>{A(iP).map(jo => <option value={jo} key={jo}>{jo}</option>)}</select><select className="bingo-input" value={jB.food} onChange={jo => jb(jE, {
                food: jo.target.value
              })}>{j.map(jo => <option value={jo} key={jo}>{jo}</option>)}</select><button type="button" className="pax-remove" title="Remove passenger" disabled={iL.length <= T} onClick={() => jU(jE)}><span className="material-icons">close</span></button></div>{ne(jB.age) && <div className="nt-child-berth-wrap"><label className="nt-child-berth"><input type="checkbox" checked={jB.childBerth !== !1} onChange={jo => jb(jE, {
                  childBerth: jo.target.checked
                })} />Opt Child Berth <span className="nt-child-berth-hint">(child 5-11)</span></label>{jB.childBerth === !1 && <div className="nt-child-berth-note">No berth will be allotted for child and half of the adult fare will be charged.</div>}</div>}</l.Fragment>)}</div>{iL.length < D(iH) && <button type="button" className="nt-add-pax" onClick={jd}><span className="material-icons">add</span>Add passenger</button>}</section><section className="nt-section"><header className="nt-section-head"><span className="material-icons">tune</span>Contact <span className="nt-dot">•</span> Bank <span className="nt-dot">•</span> Options</header><div className="nt-row"><div className="field"><label>IRCTC ID</label><select className="bingo-input" value={iB} onChange={jB => iE(jB.target.value)}><option value="">- Select -</option>{j2.map(jB => <option value={jB.id} key={jB.id}>{jB.username}</option>)}</select></div><div className="field"><label>Mobile (+91)</label><div className="nt-mobile-row"><input className="bingo-input" maxLength={10} placeholder="9876543210" value={io} onChange={jB => ic(jB.target.value)} /><button type="button" className="nt-gen-btn" onClick={jh} title="Generate random mobile number" aria-label="Generate random mobile number"><span className="material-icons">casino</span></button></div></div><div className="field"><label>Max PT Fare</label><input type="number" className="bingo-input" placeholder="Max PT Fare" value={iQ} onChange={jB => iD(jB.target.value)} /></div><div className="field"><label>Bank / Gateway</label><select className="bingo-input" value={iw} onChange={jB => iG(jB.target.value)}><option value="">- Select -</option>{j4.map(jB => <option value={jB.id} key={jB.id}>{I(jB)}</option>)}</select></div><label className="nt-toggle nt-row-toggle"><span className="nt-toggle-label">Auto Upgradation</span><input type="checkbox" checked={iV} onChange={jB => ia(jB.target.checked)} /><span className="nt-toggle-track" /></label><label className="nt-toggle nt-row-toggle"><span className="nt-toggle-label">Fill captcha manually</span><input type="checkbox" checked={ig} onChange={jB => iK(jB.target.checked)} /><span className="nt-toggle-track" /></label><div className="field nt-alt-field"><label>Alternate Bank / Gateway</label><button type="button" className="bingo-input nt-alt-trigger" disabled={!iw || !jz.length} onClick={() => iT(jB => !jB)} title="No longer used for gateway fallback - every ticket auto-falls back through all 4 gateways (iPay, Paytm, Razorpay, PhonePe) in a fixed order regardless of this selection"><span className={ik.length ? "" : "nt-alt-placeholder"}>{iw ? jz.length ? ik.length ? ik.map(jB => I(j4.find(jE => String(jE.id) === String(jB)) || {})).join(", ") : "- Select -" : "- No other gateway available -" : "- Select a Bank / Gateway first -"}</span><span className="material-icons nt-alt-caret">{iv ? "arrow_drop_up" : "arrow_drop_down"}</span></button>{iv && !!jz.length && <div className="nt-alt-menu">{jz.map(jB => {
                let jE = ik.some(jo => String(jo) === String(jB.id));
                return <label className="nt-alt-item" key={jB.id}><input type="checkbox" checked={jE} onChange={() => iX(jo => jE ? jo.filter(jc => String(jc) !== String(jB.id)) : [...jo, String(jB.id)])} /><span>{I(jB)}</span></label>;
              })}</div>}</div></div><div className="nt-toggles"><_Component2 label="Travel Insurance" value={iJ} onChange={iF} /><_Component2 label="Food" value={iN} onChange={iR} /><label className="nt-toggle nt-toggle--wide"><span className="nt-toggle-label">Book only if confirmed berths available</span><input type="checkbox" checked={iq} onChange={jB => iC(jB.target.checked)} /><span className="nt-toggle-track" /></label></div></section></div><footer className="nt-footer no-drag"><div className="field"><label>Ticket_name</label><input className="bingo-input" placeholder="e.g. bwn_kan_skhan" value={ir} onChange={jI} /></div><div className="field"><label>IP</label><select className="bingo-input" value={iO} onChange={jB => im(jB.target.value)}><option value="">Home IP</option>{j6.map(jB => <option value={jB.id} key={jB.id}>{jB.label || jB.host}</option>)}</select></div><button className="btn btn-danger nt-footer-btn" onClick={() => window.api.newTicket.closeMe()}>Cancel</button><button className="btn btn-primary nt-footer-btn" disabled={iS} onClick={() => js(!1)}><span className="material-icons">save</span>SAVE</button><button className="btn btn-primary nt-footer-btn" disabled={iS} onClick={() => js(!0)} title="Save and open this ticket's booking window"><span className="material-icons">open_in_new</span>SAVE & OPEN</button></footer>{j0 && <C from={i4.trim().toUpperCase()} to={i6.trim().toUpperCase()} date={i8} initialQuota={iH} onPick={jl} onClose={() => j1(!1)} />}{j9.element}{j8.element}</div>;
}
function _Component2({
  label: K,
  value: Z,
  onChange: W
}) {
  return <div className="nt-yesno"><span className="nt-yesno-label">{K}</span><div className="nt-pill-group"><button type="button" className={"nt-pill " + (Z ? "is-active" : "")} onClick={() => W(!0)}>YES</button><button type="button" className={"nt-pill " + (Z ? "" : "is-active")} onClick={() => W(!1)}>NO</button></div></div>;
}
(0, u.createRoot)(document.getElementById("root")).render(<R />);