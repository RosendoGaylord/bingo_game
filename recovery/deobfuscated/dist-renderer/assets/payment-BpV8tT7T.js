import { n as I, r as b, t as U } from "./jsx-runtime-Dt23C2TC.js";
import { t as Y } from "./ConfirmModal-EtDiMLBr.js";
import { t as M } from "./Toast-nP0cAXBI.js";
var a = b();
var o = I();
var s = U();
var c = "Send this SMS from the SIM of the number you are linking.";
var l = "https://vimeo.com/1254788705?share=copy&fl=sv&fe=ci";
function _Component2({
  toast: Q,
  confirm: Z
}) {
  let [i0, i1] = (0, a.useState)("list");
  let [i2, i3] = (0, a.useState)([]);
  let [i4, i5] = (0, a.useState)([]);
  let [i6, i7] = (0, a.useState)(!1);
  let [i8, i9] = (0, a.useState)(null);
  let [ii, ij] = (0, a.useState)("");
  let [iz, iI] = (0, a.useState)("");
  let [ib, id] = (0, a.useState)(null);
  let [iU, iY] = (0, a.useState)("");
  let [iM, iP] = (0, a.useState)("");
  let [ih, iH] = (0, a.useState)([]);
  let [is, iL] = (0, a.useState)(null);
  let [il, iB] = (0, a.useState)(null);
  let [iE, io] = (0, a.useState)(null);
  let [ic, iQ] = (0, a.useState)("");
  let ie = (0, a.useRef)(null);
  ie.current = i8;
  let iD = async () => {
    try {
      i3(await window.api.freecharge.list());
    } catch {}
  };
  (0, a.useEffect)(() => {
    iD();
    window.api.freecharge.banks().then(i5).catch(() => {});
    let iR = window.api.freecharge.onChanged(iD);
    return () => {
      iR?.();
      if (ie.current) {
        window.api.freecharge.cancel(ie.current);
      }
    };
  }, []);
  function iw() {
    if (i8) {
      window.api.freecharge.cancel(i8);
    }
    i9(null);
    ij("");
    iI("");
    id(null);
    iY("");
    iP("");
    iH([]);
    iL(null);
    iB(null);
  }
  function iG() {
    iw();
    i1("list");
  }
  async function ik() {
    if (!/^\d{10}$/.test(ii)) {
      return Q.show("Enter a valid 10-digit mobile number.", "error");
    }
    i7(!0);
    try {
      let iR = await window.api.freecharge.sendLoginOtp(ii);
      if (!iR.ok) {
        return Q.show(iR.error || "Failed to send OTP.", "error");
      }
      i9(iR.sessionId);
      iI("");
      i1("loginOtp");
      Q.show("OTP sent by Freecharge.", "success");
    } finally {
      i7(!1);
    }
  }
  async function iX() {
    if (!iz.trim()) {
      return Q.show("Enter the OTP.", "error");
    }
    i7(!0);
    try {
      let iR = await window.api.freecharge.verifyLoginOtp(i8, iz.trim());
      if (!iR.ok) {
        return Q.show(iR.error || "Invalid OTP.", "error");
      }
      iI("");
      if (iR.needDeviceOtp) {
        i1("deviceOtp");
        Q.show("Second OTP sent for device binding.", "success");
      } else {
        id(iR.sms || null);
        i1("sms");
      }
    } finally {
      i7(!1);
    }
  }
  async function iv() {
    if (!iz.trim()) {
      return Q.show("Enter the OTP.", "error");
    }
    i7(!0);
    try {
      let iR = await window.api.freecharge.verifyDeviceOtp(i8, iz.trim());
      if (!iR.ok) {
        return Q.show(iR.error || "Device verify failed.", "error");
      }
      id(iR.sms || null);
      i1("sms");
    } finally {
      i7(!1);
    }
  }
  async function iT() {
    i7(!0);
    try {
      let iR = await window.api.freecharge.finishRegistration(i8);
      if (!iR.ok) {
        return Q.show(iR.error || "Registration failed - resend the SMS and retry.", "error");
      }
      i1("bank");
      Q.show("Device bound. Now select your bank.", "success");
    } finally {
      i7(!1);
    }
  }
  async function iV() {
    if (!iU) {
      return Q.show("Select your bank.", "error");
    }
    i7(!0);
    try {
      let iR = await window.api.freecharge.linkBank(i8, iU);
      if (!iR.ok) {
        return Q.show(iR.error || "Could not fetch your bank account.", "error");
      }
      if (Array.isArray(iR.accounts) && (iR.needSelect || iR.accounts.length > 1)) {
        iH(iR.accounts);
        i1("account");
      } else {
        iL(iR.account);
        iP("");
        i1("pin");
      }
    } finally {
      i7(!1);
    }
  }
  async function ia(iR) {
    i7(!0);
    try {
      let ig = await window.api.freecharge.selectAccount(i8, iR.accRefNumber);
      if (!ig.ok) {
        return Q.show(ig.error || "Could not select the account.", "error");
      }
      iL(ig.account);
      iP("");
      i1("pin");
    } finally {
      i7(!1);
    }
  }
  async function iq() {
    if (!iM.trim()) {
      return Q.show("Enter your UPI PIN.", "error");
    }
    i7(!0);
    try {
      let iR = await window.api.freecharge.checkBalance(i8, iM.trim());
      if (!iR.ok) {
        iP("");
        return Q.show(iR.error || "Incorrect UPI PIN.", "error");
      }
      iB(iR.balance);
      iL(iR.account || is);
      i9(null);
      i1("done");
      Q.show("Account linked.", "success");
    } finally {
      i7(!1);
    }
  }
  async function iC(iR, ig) {
    try {
      await navigator.clipboard.writeText(String(iR || ""));
      Q.show(ig + " copied.", "success");
    } catch {
      Q.show("Copy failed.", "error");
    }
  }
  async function iJ(iR) {
    if (await Z.ask("Remove Freecharge account " + iR + "?")) {
      await window.api.freecharge.remove(iR);
      Q.show("Removed.", "success");
    }
  }
  async function iF() {
    if (!ic.trim()) {
      return Q.show("Enter your UPI PIN.", "error");
    }
    i7(!0);
    try {
      let iR = await window.api.freecharge.savedBalance(iE, ic.trim());
      if (!iR.ok) {
        return Q.show(iR.error || "Balance check failed.", "error");
      }
      Q.show("Balance: ₹" + iR.balance, "success");
      io(null);
      iQ("");
    } finally {
      i7(!1);
    }
  }
  if (i0 === "list") {
    return <div className="fc-wrap"><div className="fc-head"><div className="fc-head-title"><span className="material-icons">account_balance_wallet</span> Freecharge accounts</div><button className="btn btn-primary" onClick={() => {
          iw();
          i1("mobile");
        }}><span className="material-icons">add</span>Link account</button></div>{i2.length === 0 ? <div className="py-empty">No Freecharge accounts linked yet. Link one to auto-pay bookings.</div> : <div className="fc-list">{i2.map(iR => <div className="fc-card" key={iR.mobile}><div className="fc-card-main"><div className="fc-card-bank">{iR.bankName || "Bank"} <span className="fc-card-mask">{iR.maskedAccnumber}</span></div><div className="fc-card-sub">{iR.vpa} · {iR.mobile}</div></div><div className="fc-card-actions"><button className="btn btn-ghost" disabled={i6} onClick={() => {
              io(iR.mobile);
              iQ("");
            }}><span className="material-icons">account_balance</span>Balance</button><button className="py-icon-btn is-danger" title="Remove" onClick={() => iJ(iR.mobile)}><span className="material-icons">delete</span></button></div></div>)}</div>}{iE && <div className="fc-modal-back" onClick={() => io(null)}><div className="fc-modal" onClick={iR => iR.stopPropagation()}><div className="fc-modal-title">UPI PIN for {iE}</div><input className="bingo-input" type="password" inputMode="numeric" autoFocus={!0} placeholder="Enter UPI PIN" value={ic} onChange={iR => iQ(iR.target.value)} onKeyDown={iR => iR.key === "Enter" && iF()} /><div className="fc-modal-actions"><button className="btn btn-ghost" onClick={() => io(null)}>Cancel</button><button className="btn btn-primary" disabled={i6} onClick={iF}>Check balance</button></div><div className="fc-modal-note">Your PIN is used once for this check and never stored.</div></div></div>}<div className="fc-foot"><button className="btn btn-primary fc-howto" onClick={() => window.api.openExternal(l)}><span className="material-icons">play_circle</span>How to bypass verification</button></div></div>;
  }
  let _Component = ({
    title: iR,
    children: ig,
    onBack: iK,
    center: iy
  }) => <div className="fc-wrap"><div className="fc-wizard-head"><button className="fc-back" onClick={iK || iG} title="Back"><span className="material-icons">arrow_back</span></button><div className="fc-wizard-title">{iR}</div></div><div className={"fc-step" + (iy ? " fc-step-center" : "")}>{ig}</div></div>;
  if (i0 === "mobile") {
    return <_Component title="Link Freecharge · Mobile number"><label className="fc-label">Freecharge-registered mobile number</label><input className="bingo-input" inputMode="numeric" maxLength={10} autoFocus={!0} placeholder="10-digit number" value={ii} onChange={iR => ij(iR.target.value.replace(/\D/g, ""))} onKeyDown={iR => iR.key === "Enter" && ik()} /><button className="btn btn-primary fc-cta" disabled={i6} onClick={ik}>{i6 ? "Sending…" : "Send OTP"}</button></_Component>;
  }
  if (i0 === "loginOtp" || i0 === "deviceOtp") {
    let iR = i0 === "deviceOtp";
    return <_Component title={iR ? "Device binding OTP" : "Login OTP"}><div className="fc-hint">{iR ? "Freecharge sent a second OTP to bind this device. Enter it below." : "Enter the OTP Freecharge sent to " + ii + "."}</div><input className="bingo-input" inputMode="numeric" autoFocus={!0} placeholder="OTP" value={iz} onChange={ig => iI(ig.target.value.replace(/\D/g, ""))} onKeyDown={ig => ig.key === "Enter" && (iR ? iv() : iX())} /><button className="btn btn-primary fc-cta" disabled={i6} onClick={iR ? iv : iX}>{i6 ? "Verifying…" : "Verify"}</button></_Component>;
  }
  if (i0 === "sms") {
    return <_Component title="Bind device · Send SMS"><div className="fc-hint">UPI requires a one-time verification SMS from your phone. {c}</div><div className="fc-sms-box"><div className="fc-sms-item"><div className="fc-sms-item-head"><span className="fc-sms-label">Send to</span><button className="fc-copy" title="Copy number" onClick={() => iC(ib?.to, "Number")}><span className="material-icons">content_copy</span></button></div><div className="fc-sms-value">{ib?.to || "—"}</div></div><div className="fc-sms-item"><div className="fc-sms-item-head"><span className="fc-sms-label">Message</span><button className="fc-copy" title="Copy message" onClick={() => iC(ib?.body, "Message")}><span className="material-icons">content_copy</span></button></div><div className="fc-sms-value fc-sms-mono">{ib?.body || "—"}</div></div></div>{ib?.qrDataUrl && <div className="fc-qr"><img src={ib.qrDataUrl} alt="SMS QR" /><div className="fc-qr-note">Scan with the linking phone to pre-fill the SMS</div></div>}<button className="btn btn-primary fc-cta" disabled={i6} onClick={iT}>{i6 ? "Checking…" : "I've sent the SMS"}</button></_Component>;
  } else if (i0 === "bank") {
    return <_Component title="Select your bank"><label className="fc-label">Bank linked to this mobile number</label><select className="bingo-input" value={iU} onChange={ig => iY(ig.target.value)}><option value="">Select bank…</option>{i4.map(ig => <option value={ig.id} key={ig.id}>{ig.name}</option>)}</select><button className="btn btn-primary fc-cta" disabled={i6} onClick={iV}>{i6 ? "Fetching account…" : "Fetch account"}</button></_Component>;
  } else if (i0 === "account") {
    return <_Component title="Choose your account"><div className="fc-hint">This number has more than one bank account. Pick the one whose UPI PIN you use.</div><div className="fc-acct-list">{ih.map(ig => <button className="fc-acct-row" disabled={i6} onClick={() => ia(ig)} key={ig.accRefNumber || ig.maskedAccnumber}><span className="material-icons">account_balance</span><span className="fc-acct-info"><span className="fc-acct-name">{ig.name || ig.bankName}</span><span className="fc-acct-sub">{ig.bankName} · {ig.maskedAccnumber}</span></span>{ig.status && ig.status !== "A" && <span className="fc-acct-badge" title="This account may need a UPI PIN set up first">needs PIN setup</span>}<span className="material-icons fc-acct-caret">chevron_right</span></button>)}</div><div className="fc-modal-note">Linking the wrong account makes a correct PIN look “incorrect”.</div></_Component>;
  } else if (i0 === "pin") {
    return <_Component title="Enter UPI PIN"><div className="fc-hint">{is ? is.bankName + " " + is.maskedAccnumber + (is.name ? " · " + is.name : "") : "Account found."} — enter your UPI PIN to confirm and read the balance.</div><input className="bingo-input" type="password" inputMode="numeric" autoFocus={true} placeholder="UPI PIN" value={iM} onChange={ig => iP(ig.target.value)} onKeyDown={ig => ig.key === "Enter" && iq()} /><button className="btn btn-primary fc-cta" disabled={i6} onClick={iq}>{i6 ? "Verifying…" : "Confirm & link"}</button><div className="fc-modal-note">Your PIN is used once to link and is never stored.</div></_Component>;
  } else if (i0 === "done") {
    return <_Component title="Account linked" onBack={iG} center={true}><div className="fc-done"><span className="material-icons fc-done-icon">check_circle</span><div className="fc-done-bank">{is?.bankName} {is?.maskedAccnumber}</div><div className="fc-done-vpa">{is?.vpa}</div>{il != null && <div className="fc-done-balance">Balance ₹{il}</div>}</div><button className="btn btn-primary fc-cta" onClick={iG}>Done</button></_Component>;
  } else {
    return null;
  }
}
var d = ["PHONEPEQR", "PHONEPEUPI", "RAZORPAYQR", "RAZORPAYUPI", "PAYTMQR", "PAYTMUPI", "MOBIKWIKUPI", "IPPAYUPI", "IPAYQR", "RAILONEQR", "RAILONEUPI", "EWALLET"];
var f = ["RAILONEQR"];
var p = ["HDFC"];
var m = {
  IPPAYUPI: "iPay",
  PAYTMUPI: "Paytm",
  RAZORPAYUPI: "Razorpay",
  MOBIKWIKUPI: "Mobikwik",
  PHONEPEUPI: "PhonePe",
  RAILONEUPI: "RailOne"
};
var h = ["Master", "Visa"];
function g() {
  return {
    gateway: d[0],
    upi_id: ""
  };
}
function _() {
  return {
    gateway: p[0],
    cardNumber: "",
    nameOnCard: "",
    type: h[0],
    expiry: "",
    cvv: "",
    staticPass: ""
  };
}
function v(P) {
  return String(P || "").replace(/\s+/g, "").slice(-4);
}
function _Component3() {
  let [Q, G] = (0, a.useState)("upi");
  let [X, q] = (0, a.useState)(g);
  let [J, K] = (0, a.useState)(_);
  let [Z, i0] = (0, a.useState)([]);
  let [i1, i2] = (0, a.useState)(!1);
  let [i3, i4] = (0, a.useState)(!1);
  let [i5, i6] = (0, a.useState)(!1);
  let [i7, i8] = (0, a.useState)("");
  let [i9, ii] = (0, a.useState)("asc");
  let ij = iB => {
    if (i7 === iB) {
      ii(iE => iE === "asc" ? "desc" : "asc");
    } else {
      i8(iB);
      ii("asc");
    }
  };
  let iz = iB => <span className={"py-sort-ico" + (i7 === iB ? " is-active" : "")}>{i7 === iB ? i9 === "asc" ? "↑" : "↓" : "⇅"}</span>;
  let iI = M();
  let ib = Y();
  let id = async () => {
    try {
      i0(await window.api.banks.list());
    } catch {
      iI.show("Failed to load payment methods.", "error");
    }
  };
  (0, a.useEffect)(() => {
    id();
    let iB = window.api.banks.onChanged(id);
    return () => iB?.();
  }, []);
  async function iU() {
    if (!X.gateway) {
      return iI.show("Pick a UPI gateway.", "error");
    }
    let iB = f.includes(X.gateway);
    if (!iB && !X.upi_id.trim()) {
      return iI.show("Enter a UPI ID.", "error");
    }
    i2(!0);
    try {
      let iE = {
        kind: "upi",
        gateway: X.gateway,
        upi_id: iB ? "" : X.upi_id.trim(),
        label: iB ? X.gateway : X.gateway + " · " + X.upi_id.trim()
      };
      await window.api.banks.create(iE);
      iI.show("UPI method added.", "success");
      q(g());
    } catch (io) {
      iI.show("Save failed: " + (io?.message || io), "error");
    } finally {
      i2(!1);
    }
  }
  async function iY() {
    let iB = J.cardNumber.replace(/\s+/g, "");
    if (!J.gateway) {
      return iI.show("Pick a gateway.", "error");
    }
    if (!/^\d{12,19}$/.test(iB)) {
      return iI.show("Card number must be 12-19 digits.", "error");
    }
    if (!J.nameOnCard.trim()) {
      return iI.show("Enter the name on the card.", "error");
    }
    if (!/^(0[1-9]|1[0-2])\/(\d{2}|\d{4})$/.test(J.expiry.trim())) {
      return iI.show("Expiry must be MM/YY or MM/YYYY.", "error");
    }
    if (!/^\d{3,4}$/.test(J.cvv)) {
      return iI.show("CVV must be 3 or 4 digits.", "error");
    }
    if (!J.staticPass) {
      return iI.show("Static pass is required.", "error");
    }
    i2(!0);
    try {
      let iE = {
        kind: "card",
        gateway: J.gateway,
        label: J.gateway + " · " + J.type.toUpperCase() + " ****" + v(iB),
        extra: {
          type: J.type,
          expiry: J.expiry.trim(),
          last4: v(iB),
          cardNumber: iB,
          nameOnCard: J.nameOnCard.trim(),
          cvv: J.cvv,
          staticPass: J.staticPass
        }
      };
      await window.api.banks.create(iE);
      iI.show("Card added.", "success");
      K(_());
    } catch (io) {
      iI.show("Save failed: " + (io?.message || io), "error");
    } finally {
      i2(!1);
    }
  }
  async function iM(iB) {
    if (iB.group) {
      if (!(await ib.ask("Delete Freecharge account " + iB.upi_id + " (all " + iB.members.length + " routes)?"))) {
        return;
      }
      for (let iE of iB.members) {
        await window.api.banks.remove(iE.id);
      }
      iI.show("Deleted.", "success");
      return;
    }
    if (await ib.ask("Delete \"" + iB.label + "\"?")) {
      await window.api.banks.remove(iB.id);
      iI.show("Deleted.", "success");
    }
  }
  async function iP(iB, iE) {
    try {
      await window.api.banks.update(iB, {
        user_hidden: +!!iE
      });
    } catch (io) {
      iI.show("Update failed: " + (io?.message || io), "error");
    }
  }
  async function ih(iB, iE) {
    try {
      for (let io of iB) {
        await window.api.banks.update(io.id, {
          user_hidden: +!!iE
        });
      }
    } catch (ic) {
      iI.show("Update failed: " + (ic?.message || ic), "error");
    }
  }
  function iH(iB) {
    let iE = String(iB.gateway || "").toUpperCase();
    if (iE === "EWALLET") {
      return "wallet";
    } else if (iB.kind === "upi" && iE.endsWith("QR")) {
      return "qr";
    } else {
      return iB.kind || "";
    }
  }
  function is(iB) {
    if (iB.kind === "upi" || iB.kind === "freecharge") {
      return iB.upi_id || "-";
    }
    if (iB.kind === "card") {
      try {
        let iE = iB.extra && JSON.parse(iB.extra);
        if (iE?.last4) {
          return "****" + iE.last4;
        } else {
          return "-";
        }
      } catch {
        return "-";
      }
    }
    return "-";
  }
  let iL = i7 ? [...Z].sort((iB, iE) => {
    let io = i7 === "type" ? iH(iB) : String(iB.gateway || "");
    let ic = i7 === "type" ? iH(iE) : String(iE.gateway || "");
    let iQ = io.localeCompare(ic, undefined, {
      sensitivity: "base"
    });
    if (i9 === "asc") {
      return iQ;
    } else {
      return -iQ;
    }
  }) : Z;
  let il = (() => {
    let iB = [];
    let iE = new Map();
    for (let io of iL) {
      if (io.kind === "freecharge") {
        let ic = io.upi_id || "id:" + io.id;
        if (iE.has(ic)) {
          iB[iE.get(ic)].members.push(io);
          continue;
        }
        iE.set(ic, iB.length);
        iB.push({
          group: !0,
          kind: "freecharge",
          upi_id: io.upi_id,
          members: [io]
        });
      } else {
        iB.push(io);
      }
    }
    return iB;
  })();
  return <div className="py-shell"><header className="py-header drag-region"><div className="window-brand no-drag"><img src="./assets/img/logo.png" alt="Bingo" /></div><div className="py-title"><span className="material-icons">credit_card</span>Payment Methods</div><div className="py-tabs no-drag"><button className={"py-tab " + (Q === "upi" ? "is-active" : "")} onClick={() => G("upi")}>UPI</button><button className={"py-tab " + (Q === "freecharge" ? "is-active" : "")} onClick={() => G("freecharge")}>Freecharge</button></div><button className="py-close no-drag" title="Close" onClick={() => window.api.payment.closeMe()}><span className="material-icons">close</span></button></header>{Q === "freecharge" && <_Component2 toast={iI} confirm={ib} />}{Q !== "freecharge" && <s.Fragment><section className="py-add">{Q === "upi" ? <s.Fragment><div className="py-form-row py-row-upi"><div className="field"><label>Gateway</label><select className="bingo-input" value={X.gateway} onChange={iB => q(iE => ({
                ...iE,
                gateway: iB.target.value
              }))}>{d.map(iB => <option value={iB} key={iB}>{iB}</option>)}</select></div><div className="field"><label>UPI ID</label><input className="bingo-input" autoComplete="off" spellCheck={!1} placeholder={f.includes(X.gateway) ? "Not needed (scan QR)" : "yourname@bank"} disabled={f.includes(X.gateway)} value={f.includes(X.gateway) ? "" : X.upi_id} onChange={iB => q(iE => ({
                ...iE,
                upi_id: iB.target.value
              }))} /></div><button className="btn btn-primary py-add-btn" disabled={i1} onClick={iU}><span className="material-icons">add</span>Add UPI</button></div></s.Fragment> : <s.Fragment><div className="py-form-row py-row-card"><div className="field py-span-2"><label>Gateway</label><select className="bingo-input" value={J.gateway} onChange={iB => K(iE => ({
                ...iE,
                gateway: iB.target.value
              }))}>{p.map(iB => <option value={iB} key={iB}>{iB}</option>)}</select></div><div className="field"><label>Card Number</label><input className="bingo-input" autoComplete="off" inputMode="numeric" placeholder="1234 5678 1234 5678" value={J.cardNumber} onChange={iB => K(iE => ({
                ...iE,
                cardNumber: iB.target.value
              }))} /></div><div className="field"><label>Name on Card</label><input className="bingo-input" autoComplete="off" placeholder="As printed" value={J.nameOnCard} onChange={iB => K(iE => ({
                ...iE,
                nameOnCard: iB.target.value
              }))} /></div><div className="field"><label>Type</label><select className="bingo-input" value={J.type} onChange={iB => K(iE => ({
                ...iE,
                type: iB.target.value
              }))}>{h.map(iB => <option value={iB} key={iB}>{iB}</option>)}</select></div><div className="field"><label>Expiry</label><input className="bingo-input" autoComplete="off" placeholder="MM/YY" value={J.expiry} onChange={iB => K(iE => ({
                ...iE,
                expiry: iB.target.value
              }))} /></div><div className="field"><label>CVV</label><div className="py-secret-wrap"><input className="bingo-input" type={i3 ? "text" : "password"} autoComplete="off" inputMode="numeric" maxLength={4} placeholder="•••" value={J.cvv} onChange={iB => K(iE => ({
                  ...iE,
                  cvv: iB.target.value
                }))} /><button type="button" className="py-secret-toggle" tabIndex={-1} title={i3 ? "Hide CVV" : "Show CVV"} onClick={() => i4(iB => !iB)}><span className="material-icons">{i3 ? "visibility_off" : "visibility"}</span></button></div></div><div className="field"><label>Static Pass</label><div className="py-secret-wrap"><input className="bingo-input" type={i5 ? "text" : "password"} autoComplete="off" placeholder="••••••" value={J.staticPass} onChange={iB => K(iE => ({
                  ...iE,
                  staticPass: iB.target.value
                }))} /><button type="button" className="py-secret-toggle" tabIndex={-1} title={i5 ? "Hide" : "Show"} onClick={() => i6(iB => !iB)}><span className="material-icons">{i5 ? "visibility_off" : "visibility"}</span></button></div></div></div><div className="py-form-actions"><button className="btn btn-primary" disabled={i1} onClick={iY}><span className="material-icons">add</span>Add Card</button></div></s.Fragment>}</section><section className="py-list-wrap"><div className="py-list-head"><span className="py-list-title">All methods <span className="py-count">{il.length}</span></span></div><div className="py-row py-row-head"><div>#</div><div className="py-th-sort" onClick={() => ij("type")}>Type{iz("type")}</div><div className="py-th-sort" onClick={() => ij("gateway")}>Gateway{iz("gateway")}</div><div>Identifier</div><div /></div><div className="py-rows">{il.length === 0 ? <div className="py-empty">No payment methods yet. Add one above to begin.</div> : il.map((iB, iE) => <div className={"py-row" + ((iB.group ? iB.members.every(io => io.user_hidden) : iB.user_hidden) ? " is-hidden" : "")} key={iB.group ? "fc:" + iB.upi_id : iB.id}><div className="py-col-sno">{iE + 1}</div><div className="py-col-kind"><span className={"py-kind-pill is-" + iH(iB)}>{iH(iB).toUpperCase()}</span></div><div className="py-col-gw">{iB.group ? <span className="py-fc-routes">{iB.members.map(io => <button type="button" className={"py-fc-pill" + (io.user_hidden ? " is-off" : "")} title={io.user_hidden ? "Hidden from booking dropdown - click to show" : "Shown in booking dropdown - click to hide"} onClick={() => iP(io.id, !io.user_hidden)} key={io.id}>{m[String(io.gateway || "").toUpperCase()] || io.gateway}</button>)}</span> : iB.gateway || "-"}</div><div className="py-col-id">{is(iB)}</div><div className="py-col-actions">{iB.group ? <button className="py-icon-btn" title={iB.members.every(io => io.user_hidden) ? "Show all routes in booking dropdown" : "Hide all routes from booking dropdown"} onClick={() => ih(iB.members, !iB.members.every(io => io.user_hidden))}><span className="material-icons">{iB.members.every(io => io.user_hidden) ? "visibility_off" : "visibility"}</span></button> : <button className="py-icon-btn" title={iB.user_hidden ? "Show in booking dropdown" : "Hide from booking dropdown"} onClick={() => iP(iB.id, !iB.user_hidden)}><span className="material-icons">{iB.user_hidden ? "visibility_off" : "visibility"}</span></button>}<button className="py-icon-btn is-danger" title={iB.group ? "Delete account (all routes)" : "Delete"} onClick={() => iM(iB)}><span className="material-icons">delete</span></button></div></div>)}</div></section></s.Fragment>}{iI.element}{ib.element}</div>;
}
(0, o.createRoot)(document.getElementById("root")).render(<_Component3 />);