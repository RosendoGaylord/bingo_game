import { r as I, t } from "./jsx-runtime-Dt23C2TC.js";
var n = I();
var r = t();
function i(b) {
  let d = Number(b);
  if (!Number.isFinite(d) || d <= 0) {
    return "";
  }
  try {
    return new Date(d * 1000).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
      hour12: !0
    }) + " IST";
  } catch {
    return "";
  }
}
function a(b) {
  let d = Number(b);
  if (!Number.isFinite(d) || d <= 0) {
    return "Pass";
  } else {
    return d + " Day" + (d === 1 ? "" : "s");
  }
}
function o({
  open: U,
  onResolved: Y,
  title: M = "Premium Pass",
  variant: P = "overlay",
  onPhase: H
}) {
  let [L, B] = (0, n.useState)(null);
  let Q = (0, n.useRef)(null);
  let G = (0, n.useRef)(Y);
  G.current = Y;
  let X = (0, n.useRef)(H);
  X.current = H;
  let V = L && L.phase;
  (0, n.useEffect)(() => {
    if (X.current && V) {
      X.current(V);
    }
  }, [V]);
  let q = () => {
    Q.current &&= (clearInterval(Q.current), null);
  };
  let J = (i6, i7) => {
    q();
    B(null);
    let i8 = G.current;
    if (i8) {
      i8(!!i6, Number(i7) || 0);
    }
  };
  let F = i6 => {
    q();
    Q.current = setInterval(async () => {
      try {
        let i7 = await window.api.dailyPass.orderStatus(i6);
        if (i7 && i7.paid) {
          J(!0, i7.data && i7.data.validUntilUnix);
          return;
        }
        let i8 = i7 && i7.data && i7.data.status;
        if (i8 === "failed") {
          q();
          B(i9 => i9 && {
            ...i9,
            phase: "expired",
            message: "Payment failed - get a new QR to try again."
          });
          return;
        }
        if (i8 === "expired") {
          q();
          try {
            let i9 = await window.api.dailyPass.fullStatus();
            if (i9 && i9.paid) {
              J(!0, i9.data && i9.data.validUntilUnix);
              return;
            }
          } catch {}
          B(ii => ii && {
            ...ii,
            phase: "expired",
            message: "QR expired - get a new QR."
          });
        }
      } catch {}
    }, 3000);
  };
  let N = async (i6, i7) => {
    B(iI => ({
      phase: "loading",
      plans: i7 || iI && iI.plans,
      planDays: i6
    }));
    let i8;
    try {
      i8 = await window.api.dailyPass.order(i6);
    } catch {
      i8 = {
        error: "network"
      };
    }
    if (!i8 || i8.error) {
      B({
        phase: "error",
        message: "Could not reach the server. Try again.",
        plans: i7
      });
      return;
    }
    let i9 = i8.data || {};
    if (i9.alreadyPaid) {
      let iI;
      try {
        iI = await window.api.dailyPass.fullStatus();
      } catch {
        iI = null;
      }
      if (iI && iI.paid) {
        J(!0, iI.data && iI.data.validUntilUnix);
        return;
      }
      B({
        phase: "error",
        message: "Payment state unclear. Try again.",
        plans: i7
      });
      return;
    }
    let ii = i9.error || i9.code;
    let ij = i8.httpStatus;
    if (ii === "PLAN_INVALID" || ij === 422) {
      B(ib => ({
        phase: "plans",
        plans: i7 || ib && ib.plans || [],
        message: "That plan is no longer available - pick another."
      }));
      return;
    }
    if (!i9.orderId || !i9.qr || ii || ij && ij >= 400) {
      let ib = ii === "DAILY_PASS_UNAVAILABLE" || ij === 409;
      B({
        phase: ib ? "unavailable" : "error",
        message: ib ? "Premium pass is not available right now." : ii === "GATEWAY_ERROR" || ij === 502 || ij === 503 ? "Payment gateway busy - try again in a moment." : ii === "BUSY" || ij === 429 ? "Server busy - try again in a moment." : ii === "LICENSE_INVALID" || ij === 403 ? "License check failed." : "Could not start the payment. Try again.",
        plans: i7
      });
      return;
    }
    let iz = null;
    try {
      iz = await window.api.qrDataUrl(i9.qr);
    } catch {}
    B({
      phase: "qr",
      amount: i9.amount,
      currency: i9.currency || "INR",
      planDays: i9.planDays == null ? i6 : i9.planDays,
      validUntil: i9.validUntil,
      validUntilUnix: i9.validUntilUnix,
      qrDataUrl: iz,
      qr: i9.qr,
      orderId: i9.orderId,
      paymentUrl: i9.paymentUrl,
      qrExpiresAt: i9.qrExpiresAt,
      plans: i7
    });
    F(i9.orderId);
  };
  let R = async () => {
    B({
      phase: "loading"
    });
    let i6;
    try {
      i6 = await window.api.dailyPass.fullStatus();
    } catch {
      i6 = {
        error: "network"
      };
    }
    if (!i6 || i6.error) {
      B({
        phase: "error",
        message: "Could not reach the server. Try again."
      });
      return;
    }
    if (i6.paid) {
      J(!0, i6.data && i6.data.validUntilUnix);
      return;
    }
    if (i6.data && i6.data.available === !1 || i6.httpStatus === 409 || i6.data && (i6.data.error || i6.data.code) === "DAILY_PASS_UNAVAILABLE") {
      B({
        phase: "unavailable",
        message: "Premium pass is not available right now."
      });
      return;
    }
    let i7 = i6.data || {};
    let i8 = ij => ij == null ? NaN : typeof ij == "number" ? ij : Number(typeof ij == "string" ? ij : ij.days ?? ij.planDays ?? ij.plan_days ?? ij.day ?? ij.validityDays ?? ij.validity ?? ij.duration);
    let i9 = ij => ij && typeof ij == "object" ? ij.amount ?? ij.price ?? ij.amt ?? ij.cost : undefined;
    let ii = Array.isArray(i7.plans) ? i7.plans.map(ij => ({
      days: i8(ij),
      amount: i9(ij)
    })).filter(ij => Number.isFinite(ij.days) && ij.days > 0) : [];
    if (!ii.length && i7.amount != null) {
      ii = [{
        days: 1,
        amount: i7.amount
      }];
    }
    if (ii.length === 1) {
      await N(Number(ii[0].days), ii);
      return;
    }
    B({
      phase: "plans",
      plans: ii,
      currency: i7.currency || "INR",
      activePlanDays: i7.activePlanDays
    });
  };
  let K = (0, n.useRef)(!1);
  (0, n.useEffect)(() => {
    if (U && !K.current) {
      K.current = true;
      R();
    }
    if (!U) {
      K.current = false;
      q();
      B(null);
    }
  }, [U]);
  (0, n.useEffect)(() => () => q(), []);
  (0, n.useEffect)(() => {
    if (!U || P !== "overlay") {
      return;
    }
    let i6 = i7 => {
      if (i7.key === "Escape") {
        J(false);
      }
    };
    window.addEventListener("keydown", i6);
    return () => window.removeEventListener("keydown", i6);
  }, [U, P]);
  if (!U || !L) {
    return null;
  }
  let Z = L.currency === "INR" || !L.currency ? "₹" : L.currency + " ";
  let A = i6 => "" + Z + i6;
  let W = L.amount == null ? "" : "" + Z + L.amount;
  let i0 = i(L.validUntilUnix) || L.validUntil;
  let i1 = L.planDays == null ? "" : a(L.planDays);
  let i2 = () => B(i6 => ({
    phase: "plans",
    plans: i6.plans,
    currency: i6.currency,
    activePlanDays: i6.activePlanDays
  }));
  let i3 = P === "page";
  let i4 = P === "inline";
  let i5 = <div className="dp-card">{!i3 && <button className="dp-close no-drag" title="Close" onClick={() => J(!1)}><span className="material-icons">close</span></button>}<div className="dp-title">{M}</div>{L.phase === "loading" && <div className="dp-body dp-center"><div className="dp-spinner" /><div className="dp-note">Checking your pass…</div></div>}{L.phase === "plans" && <div className="dp-body"><div className="dp-note dp-center" style={{
        marginBottom: "0.53333333rem"
      }}>Unlock Premium methods (App Premium + Ghost). Pick a plan:</div>{L.message && <div className="dp-note dp-center" style={{
        color: "var(--danger)",
        marginBottom: "0.4rem"
      }}>{L.message}</div>}<div className="dp-plans">{(L.plans || []).map(i6 => {
          let i7 = Number(i6.days);
          return <button className={"dp-plan" + (L.activePlanDays != null && Number(L.activePlanDays) === i7 ? " is-active" : "")} onClick={() => N(i7, L.plans)} key={i7}><span className="dp-plan-days">{a(i7)}</span><span className="dp-plan-amt">{A(i6.amount)}</span>{i7 > 1 && <span className="dp-plan-per">{A((i6.amount / i7).toFixed(+(i7 >= 30)))}/day</span>}</button>;
        })}</div>{!(L.plans || []).length && <div className="dp-note dp-center">No plans available right now.</div>}</div>}{L.phase === "qr" && <div className="dp-body dp-center"><div className="dp-amount">Pay {W}{i1 ? " · " + i1 : ""}</div>{L.qrDataUrl ? <img className="dp-qr" src={L.qrDataUrl} alt="UPI QR" /> : <div className="dp-note">Preparing QR…</div>}<div className="dp-waiting"><div className="dp-spinner small" /> Waiting for payment…</div>{i3 && <div className="dp-note">Scan with any UPI app (GPay / PhonePe / Paytm)</div>}{i3 && L.paymentUrl && <button className="dp-link" onClick={() => window.api.openExternal(L.paymentUrl)}>Open in a UPI app</button>}{i3 && <div className="dp-sub">{i0 ? "Valid until " + i0 + "." : ""} Keep this window open.</div>}{i3 && (L.plans || []).length > 1 && <button className="dp-link" onClick={i2}>Choose a different plan</button>}</div>}{L.phase === "expired" && <div className="dp-body dp-center"><div className="dp-note">{L.message || "QR expired."}</div><button className="dp-btn" onClick={() => (L.plans || []).length > 1 ? i2() : N(L.planDays, L.plans)}>Get a new QR</button></div>}{L.phase === "unavailable" && <div className="dp-body dp-center"><div className="dp-note">{L.message || "Not available right now."}</div><button className="dp-btn" onClick={() => J(!1)}>Close</button></div>}{L.phase === "error" && <div className="dp-body dp-center"><div className="dp-note">{L.message || "Something went wrong."}</div><button className="dp-btn" onClick={() => R()}>Try again</button></div>}</div>;
  if (i3) {
    return <div className="dp-page">{i5}</div>;
  } else if (i4) {
    return <div className="dp-inline">{i5}</div>;
  } else {
    return <div className="dp-overlay" onClick={i6 => {
      if (i6.target === i6.currentTarget) {
        J(false);
      }
    }}>{i5}</div>;
  }
}
export { o as t };