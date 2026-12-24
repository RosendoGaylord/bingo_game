/**
 * Reconstructed Payment Methods & Freecharge wizard page for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/payment-BpV8tT7T.js
 * IPC contract: window.api.banks.{list, create, update, remove, onChanged},
 *   window.api.freecharge.{list, banks, onChanged, cancel, sendLoginOtp, verifyLoginOtp,
 *   verifyDeviceOtp, finishRegistration, linkBank, selectAccount, checkBalance, remove, savedBalance},
 *   window.api.payment.closeMe, window.api.openExternal
 */

import React, { useEffect, useRef, useState } from 'react';
import { useConfirmModal } from '../components/ConfirmModal.jsx';
import { useToast } from '../components/Toast.jsx';

const SMS_HINT = 'Send this SMS from the SIM of the number you are linking.';
const HOWTO_URL = 'https://vimeo.com/1254788705?share=copy&fl=sv&fe=ci';

export const UPI_GATEWAYS = [
  'PHONEPEQR', 'PHONEPEUPI', 'RAZORPAYQR', 'RAZORPAYUPI',
  'PAYTMQR', 'PAYTMUPI', 'MOBIKWIKUPI', 'IPPAYUPI',
  'IPAYQR', 'RAILONEQR', 'RAILONEUPI', 'EWALLET',
];
const NO_UPI_ID_GATEWAYS = ['RAILONEQR'];
const CARD_GATEWAYS = ['HDFC'];
const FREECHARGE_ROUTE_LABELS = {
  IPPAYUPI: 'iPay',
  PAYTMUPI: 'Paytm',
  RAZORPAYUPI: 'Razorpay',
  MOBIKWIKUPI: 'Mobikwik',
  PHONEPEUPI: 'PhonePe',
  RAILONEUPI: 'RailOne',
};
const CARD_TYPES = ['Master', 'Visa'];

function emptyUpi() {
  return { gateway: UPI_GATEWAYS[0], upi_id: '' };
}

function emptyCard() {
  return {
    gateway: CARD_GATEWAYS[0],
    cardNumber: '',
    nameOnCard: '',
    type: CARD_TYPES[0],
    expiry: '',
    cvv: '',
    staticPass: '',
  };
}

function last4(num) {
  return String(num || '').replace(/\s+/g, '').slice(-4);
}

function FreechargeWizardStep({ title, children, onBack, center }) {
  return (
    <div className="fc-wrap">
      <div className="fc-wizard-head">
        <button className="fc-back" onClick={onBack} title="Back">
          <span className="material-icons">arrow_back</span>
        </button>
        <div className="fc-wizard-title">{title}</div>
      </div>
      <div className={`fc-step${center ? ' fc-step-center' : ''}`}>{children}</div>
    </div>
  );
}

function FreechargePanel({ toast, confirm }) {
  const [step, setStep] = useState('list');
  const [accounts, setAccounts] = useState([]);
  const [banks, setBanks] = useState([]);
  const [busy, setBusy] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [sms, setSms] = useState(null);
  const [bankId, setBankId] = useState('');
  const [pin, setPin] = useState('');
  const [bankAccounts, setBankAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [balance, setBalance] = useState(null);
  const [checkMobile, setCheckMobile] = useState(null);
  const [checkPin, setCheckPin] = useState('');
  const sessionRef = useRef(null);
  sessionRef.current = sessionId;

  const loadList = async () => {
    try {
      setAccounts(await window.api.freecharge.list());
    } catch {}
  };

  useEffect(() => {
    loadList();
    window.api.freecharge.banks().then(setBanks).catch(() => {});
    const unsub = window.api.freecharge.onChanged(loadList);
    return () => {
      unsub?.();
      if (sessionRef.current) window.api.freecharge.cancel(sessionRef.current);
    };
  }, []);

  function resetWizard() {
    if (sessionId) window.api.freecharge.cancel(sessionId);
    setSessionId(null);
    setMobile('');
    setOtp('');
    setSms(null);
    setBankId('');
    setPin('');
    setBankAccounts([]);
    setSelectedAccount(null);
    setBalance(null);
  }

  function backToList() {
    resetWizard();
    setStep('list');
  }

  async function sendOtp() {
    if (!/^\d{10}$/.test(mobile)) return toast.show('Enter a valid 10-digit mobile number.', 'error');
    setBusy(true);
    try {
      const res = await window.api.freecharge.sendLoginOtp(mobile);
      if (!res.ok) return toast.show(res.error || 'Failed to send OTP.', 'error');
      setSessionId(res.sessionId);
      setOtp('');
      setStep('loginOtp');
      toast.show('OTP sent by Freecharge.', 'success');
    } finally {
      setBusy(false);
    }
  }

  async function verifyLoginOtp() {
    if (!otp.trim()) return toast.show('Enter the OTP.', 'error');
    setBusy(true);
    try {
      const res = await window.api.freecharge.verifyLoginOtp(sessionId, otp.trim());
      if (!res.ok) return toast.show(res.error || 'Invalid OTP.', 'error');
      setOtp('');
      if (res.needDeviceOtp) {
        setStep('deviceOtp');
        toast.show('Second OTP sent for device binding.', 'success');
      } else {
        setSms(res.sms || null);
        setStep('sms');
      }
    } finally {
      setBusy(false);
    }
  }

  async function verifyDeviceOtp() {
    if (!otp.trim()) return toast.show('Enter the OTP.', 'error');
    setBusy(true);
    try {
      const res = await window.api.freecharge.verifyDeviceOtp(sessionId, otp.trim());
      if (!res.ok) return toast.show(res.error || 'Device verify failed.', 'error');
      setSms(res.sms || null);
      setStep('sms');
    } finally {
      setBusy(false);
    }
  }

  async function finishSms() {
    setBusy(true);
    try {
      const res = await window.api.freecharge.finishRegistration(sessionId);
      if (!res.ok) return toast.show(res.error || 'Registration failed - resend the SMS and retry.', 'error');
      setStep('bank');
      toast.show('Device bound. Now select your bank.', 'success');
    } finally {
      setBusy(false);
    }
  }

  async function fetchBank() {
    if (!bankId) return toast.show('Select your bank.', 'error');
    setBusy(true);
    try {
      const res = await window.api.freecharge.linkBank(sessionId, bankId);
      if (!res.ok) return toast.show(res.error || 'Could not fetch your bank account.', 'error');
      if (Array.isArray(res.accounts) && (res.needSelect || res.accounts.length > 1)) {
        setBankAccounts(res.accounts);
        setStep('account');
      } else {
        setSelectedAccount(res.account);
        setPin('');
        setStep('pin');
      }
    } finally {
      setBusy(false);
    }
  }

  async function chooseAccount(acct) {
    setBusy(true);
    try {
      const res = await window.api.freecharge.selectAccount(sessionId, acct.accRefNumber);
      if (!res.ok) return toast.show(res.error || 'Could not select the account.', 'error');
      setSelectedAccount(res.account);
      setPin('');
      setStep('pin');
    } finally {
      setBusy(false);
    }
  }

  async function confirmPin() {
    if (!pin.trim()) return toast.show('Enter your UPI PIN.', 'error');
    setBusy(true);
    try {
      const res = await window.api.freecharge.checkBalance(sessionId, pin.trim());
      if (!res.ok) {
        setPin('');
        return toast.show(res.error || 'Incorrect UPI PIN.', 'error');
      }
      setBalance(res.balance);
      setSelectedAccount(res.account || selectedAccount);
      setSessionId(null);
      setStep('done');
      toast.show('Account linked.', 'success');
    } finally {
      setBusy(false);
    }
  }

  async function copyText(val, label) {
    try {
      await navigator.clipboard.writeText(String(val || ''));
      toast.show(`${label} copied.`, 'success');
    } catch {
      toast.show('Copy failed.', 'error');
    }
  }

  async function removeAccount(num) {
    if (await confirm.ask(`Remove Freecharge account ${num}?`)) {
      await window.api.freecharge.remove(num);
      toast.show('Removed.', 'success');
    }
  }

  async function checkSavedBalance() {
    if (!checkPin.trim()) return toast.show('Enter your UPI PIN.', 'error');
    setBusy(true);
    try {
      const res = await window.api.freecharge.savedBalance(checkMobile, checkPin.trim());
      if (!res.ok) return toast.show(res.error || 'Balance check failed.', 'error');
      toast.show(`Balance: ₹${res.balance}`, 'success');
      setCheckMobile(null);
      setCheckPin('');
    } finally {
      setBusy(false);
    }
  }

  if (step === 'list') {
    return (
      <div className="fc-wrap">
        <div className="fc-head">
          <div className="fc-head-title">
            <span className="material-icons">account_balance_wallet</span> Freecharge accounts
          </div>
          <button
            className="btn btn-primary"
            onClick={() => {
              resetWizard();
              setStep('mobile');
            }}
          >
            <span className="material-icons">add</span>Link account
          </button>
        </div>
        {accounts.length === 0 ? (
          <div className="py-empty">No Freecharge accounts linked yet. Link one to auto-pay bookings.</div>
        ) : (
          <div className="fc-list">
            {accounts.map((acc) => (
              <div className="fc-card" key={acc.mobile}>
                <div className="fc-card-main">
                  <div className="fc-card-bank">
                    {acc.bankName || 'Bank'} <span className="fc-card-mask">{acc.maskedAccnumber}</span>
                  </div>
                  <div className="fc-card-sub">{acc.vpa} · {acc.mobile}</div>
                </div>
                <div className="fc-card-actions">
                  <button
                    className="btn btn-ghost"
                    disabled={busy}
                    onClick={() => {
                      setCheckMobile(acc.mobile);
                      setCheckPin('');
                    }}
                  >
                    <span className="material-icons">account_balance</span>Balance
                  </button>
                  <button className="py-icon-btn is-danger" title="Remove" onClick={() => removeAccount(acc.mobile)}>
                    <span className="material-icons">delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        {checkMobile && (
          <div className="fc-modal-back" onClick={() => setCheckMobile(null)}>
            <div className="fc-modal" onClick={(e) => e.stopPropagation()}>
              <div className="fc-modal-title">UPI PIN for {checkMobile}</div>
              <input
                className="bingo-input"
                type="password"
                inputMode="numeric"
                autoFocus
                placeholder="Enter UPI PIN"
                value={checkPin}
                onChange={(e) => setCheckPin(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && checkSavedBalance()}
              />
              <div className="fc-modal-actions">
                <button className="btn btn-ghost" onClick={() => setCheckMobile(null)}>Cancel</button>
                <button className="btn btn-primary" disabled={busy} onClick={checkSavedBalance}>Check balance</button>
              </div>
              <div className="fc-modal-note">Your PIN is used once for this check and never stored.</div>
            </div>
          </div>
        )}
        <div className="fc-foot">
          <button className="btn btn-primary fc-howto" onClick={() => window.api.openExternal(HOWTO_URL)}>
            <span className="material-icons">play_circle</span>How to bypass verification
          </button>
        </div>
      </div>
    );
  }

  if (step === 'mobile') {
    return (
      <FreechargeWizardStep title="Link Freecharge · Mobile number" onBack={backToList}>
        <label className="fc-label">Freecharge-registered mobile number</label>
        <input
          className="bingo-input"
          inputMode="numeric"
          maxLength={10}
          autoFocus
          placeholder="10-digit number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
          onKeyDown={(e) => e.key === 'Enter' && sendOtp()}
        />
        <button className="btn btn-primary fc-cta" disabled={busy} onClick={sendOtp}>
          {busy ? 'Sending…' : 'Send OTP'}
        </button>
      </FreechargeWizardStep>
    );
  }

  if (step === 'loginOtp' || step === 'deviceOtp') {
    const isDevice = step === 'deviceOtp';
    return (
      <FreechargeWizardStep title={isDevice ? 'Device binding OTP' : 'Login OTP'} onBack={backToList}>
        <div className="fc-hint">
          {isDevice
            ? 'Freecharge sent a second OTP to bind this device. Enter it below.'
            : `Enter the OTP Freecharge sent to ${mobile}.`}
        </div>
        <input
          className="bingo-input"
          inputMode="numeric"
          autoFocus
          placeholder="OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
          onKeyDown={(e) => e.key === 'Enter' && (isDevice ? verifyDeviceOtp() : verifyLoginOtp())}
        />
        <button className="btn btn-primary fc-cta" disabled={busy} onClick={isDevice ? verifyDeviceOtp : verifyLoginOtp}>
          {busy ? 'Verifying…' : 'Verify'}
        </button>
      </FreechargeWizardStep>
    );
  }

  if (step === 'sms') {
    return (
      <FreechargeWizardStep title="Bind device · Send SMS" onBack={backToList}>
        <div className="fc-hint">UPI requires a one-time verification SMS from your phone. {SMS_HINT}</div>
        <div className="fc-sms-box">
          <div className="fc-sms-item">
            <div className="fc-sms-item-head">
              <span className="fc-sms-label">Send to</span>
              <button className="fc-copy" title="Copy number" onClick={() => copyText(sms?.to, 'Number')}>
                <span className="material-icons">content_copy</span>
              </button>
            </div>
            <div className="fc-sms-value">{sms?.to || '—'}</div>
          </div>
          <div className="fc-sms-item">
            <div className="fc-sms-item-head">
              <span className="fc-sms-label">Message</span>
              <button className="fc-copy" title="Copy message" onClick={() => copyText(sms?.body, 'Message')}>
                <span className="material-icons">content_copy</span>
              </button>
            </div>
            <div className="fc-sms-value fc-sms-mono">{sms?.body || '—'}</div>
          </div>
        </div>
        {sms?.qrDataUrl && (
          <div className="fc-qr">
            <img src={sms.qrDataUrl} alt="SMS QR" />
            <div className="fc-qr-note">Scan with the linking phone to pre-fill the SMS</div>
          </div>
        )}
        <button className="btn btn-primary fc-cta" disabled={busy} onClick={finishSms}>
          {busy ? 'Checking…' : "I've sent the SMS"}
        </button>
      </FreechargeWizardStep>
    );
  }

  if (step === 'bank') {
    return (
      <FreechargeWizardStep title="Select your bank" onBack={backToList}>
        <label className="fc-label">Bank linked to this mobile number</label>
        <select className="bingo-input" value={bankId} onChange={(e) => setBankId(e.target.value)}>
          <option value="">Select bank…</option>
          {banks.map((b) => (
            <option value={b.id} key={b.id}>{b.name}</option>
          ))}
        </select>
        <button className="btn btn-primary fc-cta" disabled={busy} onClick={fetchBank}>
          {busy ? 'Fetching account…' : 'Fetch account'}
        </button>
      </FreechargeWizardStep>
    );
  }

  if (step === 'account') {
    return (
      <FreechargeWizardStep title="Choose your account" onBack={backToList}>
        <div className="fc-hint">This number has more than one bank account. Pick the one whose UPI PIN you use.</div>
        <div className="fc-acct-list">
          {bankAccounts.map((acct) => (
            <button
              className="fc-acct-row"
              disabled={busy}
              key={acct.accRefNumber || acct.maskedAccnumber}
              onClick={() => chooseAccount(acct)}
            >
              <span className="material-icons">account_balance</span>
              <span className="fc-acct-info">
                <span className="fc-acct-name">{acct.name || acct.bankName}</span>
                <span className="fc-acct-sub">{acct.bankName} · {acct.maskedAccnumber}</span>
              </span>
              {acct.status && acct.status !== 'A' && (
                <span className="fc-acct-badge" title="This account may need a UPI PIN set up first">
                  needs PIN setup
                </span>
              )}
              <span className="material-icons fc-acct-caret">chevron_right</span>
            </button>
          ))}
        </div>
        <div className="fc-modal-note">Linking the wrong account makes a correct PIN look “incorrect”.</div>
      </FreechargeWizardStep>
    );
  }

  if (step === 'pin') {
    return (
      <FreechargeWizardStep title="Enter UPI PIN" onBack={backToList}>
        <div className="fc-hint">
          {selectedAccount
            ? `${selectedAccount.bankName} ${selectedAccount.maskedAccnumber}${selectedAccount.name ? ` · ${selectedAccount.name}` : ''}`
            : 'Account found.'}{' '}
          — enter your UPI PIN to confirm and read the balance.
        </div>
        <input
          className="bingo-input"
          type="password"
          inputMode="numeric"
          autoFocus
          placeholder="UPI PIN"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && confirmPin()}
        />
        <button className="btn btn-primary fc-cta" disabled={busy} onClick={confirmPin}>
          {busy ? 'Verifying…' : 'Confirm & link'}
        </button>
        <div className="fc-modal-note">Your PIN is used once to link and is never stored.</div>
      </FreechargeWizardStep>
    );
  }

  if (step === 'done') {
    return (
      <FreechargeWizardStep title="Account linked" onBack={backToList} center>
        <div className="fc-done">
          <span className="material-icons fc-done-icon">check_circle</span>
          <div className="fc-done-bank">{selectedAccount?.bankName} {selectedAccount?.maskedAccnumber}</div>
          <div className="fc-done-vpa">{selectedAccount?.vpa}</div>
          {balance != null && <div className="fc-done-balance">Balance ₹{balance}</div>}
        </div>
        <button className="btn btn-primary fc-cta" onClick={backToList}>Done</button>
      </FreechargeWizardStep>
    );
  }

  return null;
}

export default function PaymentPage() {
  const [tab, setTab] = useState('upi');
  const [upi, setUpi] = useState(emptyUpi);
  const [card, setCard] = useState(emptyCard);
  const [methods, setMethods] = useState([]);
  const [saving, setSaving] = useState(false);
  const [showCvv, setShowCvv] = useState(false);
  const [showStaticPass, setShowStaticPass] = useState(false);
  const [sortKey, setSortKey] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const toast = useToast();
  const confirmModal = useConfirmModal();

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sortIcon = (key) => (
    <span className={`py-sort-ico${sortKey === key ? ' is-active' : ''}`}>
      {sortKey === key ? (sortDir === 'asc' ? '↑' : '↓') : '⇅'}
    </span>
  );

  const loadMethods = async () => {
    try {
      setMethods(await window.api.banks.list());
    } catch {
      toast.show('Failed to load payment methods.', 'error');
    }
  };

  useEffect(() => {
    loadMethods();
    const unsub = window.api.banks.onChanged(loadMethods);
    return () => unsub?.();
  }, []);

  async function handleAddUpi() {
    if (!upi.gateway) return toast.show('Pick a UPI gateway.', 'error');
    const noId = NO_UPI_ID_GATEWAYS.includes(upi.gateway);
    if (!noId && !upi.upi_id.trim()) return toast.show('Enter a UPI ID.', 'error');
    setSaving(true);
    try {
      await window.api.banks.create({
        kind: 'upi',
        gateway: upi.gateway,
        upi_id: noId ? '' : upi.upi_id.trim(),
        label: noId ? upi.gateway : `${upi.gateway} · ${upi.upi_id.trim()}`,
      });
      toast.show('UPI method added.', 'success');
      setUpi(emptyUpi());
    } catch (err) {
      toast.show(`Save failed: ${err?.message || err}`, 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleAddCard() {
    const num = card.cardNumber.replace(/\s+/g, '');
    if (!card.gateway) return toast.show('Pick a gateway.', 'error');
    if (!/^\d{12,19}$/.test(num)) return toast.show('Card number must be 12-19 digits.', 'error');
    if (!card.nameOnCard.trim()) return toast.show('Enter the name on the card.', 'error');
    if (!/^(0[1-9]|1[0-2])\/(\d{2}|\d{4})$/.test(card.expiry.trim())) {
      return toast.show('Expiry must be MM/YY or MM/YYYY.', 'error');
    }
    if (!/^\d{3,4}$/.test(card.cvv)) return toast.show('CVV must be 3 or 4 digits.', 'error');
    if (!card.staticPass) return toast.show('Static pass is required.', 'error');
    setSaving(true);
    try {
      await window.api.banks.create({
        kind: 'card',
        gateway: card.gateway,
        label: `${card.gateway} · ${card.type.toUpperCase()} ****${last4(num)}`,
        extra: {
          type: card.type,
          expiry: card.expiry.trim(),
          last4: last4(num),
          cardNumber: num,
          nameOnCard: card.nameOnCard.trim(),
          cvv: card.cvv,
          staticPass: card.staticPass,
        },
      });
      toast.show('Card added.', 'success');
      setCard(emptyCard());
    } catch (err) {
      toast.show(`Save failed: ${err?.message || err}`, 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item) {
    if (item.group) {
      if (!(await confirmModal.ask(`Delete Freecharge account ${item.upi_id} (all ${item.members.length} routes)?`))) return;
      for (const m of item.members) await window.api.banks.remove(m.id);
      toast.show('Deleted.', 'success');
      return;
    }
    if (await confirmModal.ask(`Delete "${item.label}"?`)) {
      await window.api.banks.remove(item.id);
      toast.show('Deleted.', 'success');
    }
  }

  async function toggleHidden(id, hide) {
    try {
      await window.api.banks.update(id, { user_hidden: +!!hide });
    } catch (err) {
      toast.show(`Update failed: ${err?.message || err}`, 'error');
    }
  }

  async function toggleGroupHidden(members, hide) {
    try {
      for (const m of members) await window.api.banks.update(m.id, { user_hidden: +!!hide });
    } catch (err) {
      toast.show(`Update failed: ${err?.message || err}`, 'error');
    }
  }

  const kindOf = (item) => {
    const gw = String(item.gateway || '').toUpperCase();
    if (gw === 'EWALLET') return 'wallet';
    if (item.kind === 'upi' && gw.endsWith('QR')) return 'qr';
    return item.kind || '';
  };

  const identifierOf = (item) => {
    if (item.kind === 'upi' || item.kind === 'freecharge') return item.upi_id || '-';
    if (item.kind === 'card') {
      try {
        const extra = item.extra && JSON.parse(item.extra);
        return extra?.last4 ? `****${extra.last4}` : '-';
      } catch {
        return '-';
      }
    }
    return '-';
  };

  const sorted = sortKey
    ? [...methods].sort((a, b) => {
        const lhs = sortKey === 'type' ? kindOf(a) : String(a.gateway || '');
        const rhs = sortKey === 'type' ? kindOf(b) : String(b.gateway || '');
        const cmp = lhs.localeCompare(rhs, undefined, { sensitivity: 'base' });
        return sortDir === 'asc' ? cmp : -cmp;
      })
    : methods;

  const grouped = [];
  const fcIndex = new Map();
  for (const item of sorted) {
    if (item.kind === 'freecharge') {
      const key = item.upi_id || `id:${item.id}`;
      if (fcIndex.has(key)) {
        grouped[fcIndex.get(key)].members.push(item);
        continue;
      }
      fcIndex.set(key, grouped.length);
      grouped.push({ group: true, kind: 'freecharge', upi_id: item.upi_id, members: [item] });
    } else {
      grouped.push(item);
    }
  }

  return (
    <div className="py-shell">
      <header className="py-header drag-region">
        <div className="window-brand no-drag">
          <img src="./assets/img/logo.png" alt="Bingo" />
        </div>
        <div className="py-title">
          <span className="material-icons">credit_card</span>Payment Methods
        </div>
        <div className="py-tabs no-drag">
          <button className={`py-tab${tab === 'upi' ? ' is-active' : ''}`} onClick={() => setTab('upi')}>
            UPI
          </button>
          <button className={`py-tab${tab === 'freecharge' ? ' is-active' : ''}`} onClick={() => setTab('freecharge')}>
            Freecharge
          </button>
        </div>
        <button className="py-close no-drag" title="Close" onClick={() => window.api.payment.closeMe()}>
          <span className="material-icons">close</span>
        </button>
      </header>
      {tab === 'freecharge' && <FreechargePanel toast={toast} confirm={confirmModal} />}
      {tab !== 'freecharge' && (
        <>
          <section className="py-add">
            {tab === 'upi' ? (
              <div className="py-form-row py-row-upi">
                <div className="field">
                  <label>Gateway</label>
                  <select
                    className="bingo-input"
                    value={upi.gateway}
                    onChange={(e) => setUpi((prev) => ({ ...prev, gateway: e.target.value }))}
                  >
                    {UPI_GATEWAYS.map((gw) => (
                      <option value={gw} key={gw}>{gw}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>UPI ID</label>
                  <input
                    className="bingo-input"
                    autoComplete="off"
                    spellCheck={false}
                    placeholder={NO_UPI_ID_GATEWAYS.includes(upi.gateway) ? 'Not needed (scan QR)' : 'yourname@bank'}
                    disabled={NO_UPI_ID_GATEWAYS.includes(upi.gateway)}
                    value={NO_UPI_ID_GATEWAYS.includes(upi.gateway) ? '' : upi.upi_id}
                    onChange={(e) => setUpi((prev) => ({ ...prev, upi_id: e.target.value }))}
                  />
                </div>
                <button className="btn btn-primary py-add-btn" disabled={saving} onClick={handleAddUpi}>
                  <span className="material-icons">add</span>Add UPI
                </button>
              </div>
            ) : (
              <>
                <div className="py-form-row py-row-card">
                  <div className="field py-span-2">
                    <label>Gateway</label>
                    <select
                      className="bingo-input"
                      value={card.gateway}
                      onChange={(e) => setCard((prev) => ({ ...prev, gateway: e.target.value }))}
                    >
                      {CARD_GATEWAYS.map((gw) => (
                        <option value={gw} key={gw}>{gw}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label>Card Number</label>
                    <input
                      className="bingo-input"
                      autoComplete="off"
                      inputMode="numeric"
                      placeholder="1234 5678 1234 5678"
                      value={card.cardNumber}
                      onChange={(e) => setCard((prev) => ({ ...prev, cardNumber: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label>Name on Card</label>
                    <input
                      className="bingo-input"
                      autoComplete="off"
                      placeholder="As printed"
                      value={card.nameOnCard}
                      onChange={(e) => setCard((prev) => ({ ...prev, nameOnCard: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label>Type</label>
                    <select
                      className="bingo-input"
                      value={card.type}
                      onChange={(e) => setCard((prev) => ({ ...prev, type: e.target.value }))}
                    >
                      {CARD_TYPES.map((t) => (
                        <option value={t} key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label>Expiry</label>
                    <input
                      className="bingo-input"
                      autoComplete="off"
                      placeholder="MM/YY"
                      value={card.expiry}
                      onChange={(e) => setCard((prev) => ({ ...prev, expiry: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label>CVV</label>
                    <div className="py-secret-wrap">
                      <input
                        className="bingo-input"
                        type={showCvv ? 'text' : 'password'}
                        autoComplete="off"
                        inputMode="numeric"
                        maxLength={4}
                        placeholder="•••"
                        value={card.cvv}
                        onChange={(e) => setCard((prev) => ({ ...prev, cvv: e.target.value }))}
                      />
                      <button
                        type="button"
                        className="py-secret-toggle"
                        tabIndex={-1}
                        title={showCvv ? 'Hide CVV' : 'Show CVV'}
                        onClick={() => setShowCvv((v) => !v)}
                      >
                        <span className="material-icons">{showCvv ? 'visibility_off' : 'visibility'}</span>
                      </button>
                    </div>
                  </div>
                  <div className="field">
                    <label>Static Pass</label>
                    <div className="py-secret-wrap">
                      <input
                        className="bingo-input"
                        type={showStaticPass ? 'text' : 'password'}
                        autoComplete="off"
                        placeholder="••••••"
                        value={card.staticPass}
                        onChange={(e) => setCard((prev) => ({ ...prev, staticPass: e.target.value }))}
                      />
                      <button
                        type="button"
                        className="py-secret-toggle"
                        tabIndex={-1}
                        title={showStaticPass ? 'Hide' : 'Show'}
                        onClick={() => setShowStaticPass((v) => !v)}
                      >
                        <span className="material-icons">{showStaticPass ? 'visibility_off' : 'visibility'}</span>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="py-form-actions">
                  <button className="btn btn-primary" disabled={saving} onClick={handleAddCard}>
                    <span className="material-icons">add</span>Add Card
                  </button>
                </div>
              </>
            )}
          </section>
          <section className="py-list-wrap">
            <div className="py-list-head">
              <span className="py-list-title">
                All methods <span className="py-count">{grouped.length}</span>
              </span>
            </div>
            <div className="py-row py-row-head">
              <div>#</div>
              <div className="py-th-sort" onClick={() => toggleSort('type')}>Type{sortIcon('type')}</div>
              <div className="py-th-sort" onClick={() => toggleSort('gateway')}>Gateway{sortIcon('gateway')}</div>
              <div>Identifier</div>
              <div />
            </div>
            <div className="py-rows">
              {grouped.length === 0 ? (
                <div className="py-empty">No payment methods yet. Add one above to begin.</div>
              ) : (
                grouped.map((item, idx) => {
                  const allHidden = item.group ? item.members.every((m) => m.user_hidden) : item.user_hidden;
                  return (
                    <div className={`py-row${allHidden ? ' is-hidden' : ''}`} key={item.group ? `fc:${item.upi_id}` : item.id}>
                      <div className="py-col-sno">{idx + 1}</div>
                      <div className="py-col-kind">
                        <span className={`py-kind-pill is-${kindOf(item)}`}>{kindOf(item).toUpperCase()}</span>
                      </div>
                      <div className="py-col-gw">
                        {item.group ? (
                          <span className="py-fc-routes">
                            {item.members.map((m) => (
                              <button
                                key={m.id}
                                type="button"
                                className={`py-fc-pill${m.user_hidden ? ' is-off' : ''}`}
                                title={
                                  m.user_hidden
                                    ? 'Hidden from booking dropdown - click to show'
                                    : 'Shown in booking dropdown - click to hide'
                                }
                                onClick={() => toggleHidden(m.id, !m.user_hidden)}
                              >
                                {FREECHARGE_ROUTE_LABELS[String(m.gateway || '').toUpperCase()] || m.gateway}
                              </button>
                            ))}
                          </span>
                        ) : (
                          item.gateway || '-'
                        )}
                      </div>
                      <div className="py-col-id">{identifierOf(item)}</div>
                      <div className="py-col-actions">
                        {item.group ? (
                          <button
                            className="py-icon-btn"
                            title={allHidden ? 'Show all routes in booking dropdown' : 'Hide all routes from booking dropdown'}
                            onClick={() => toggleGroupHidden(item.members, !allHidden)}
                          >
                            <span className="material-icons">{allHidden ? 'visibility_off' : 'visibility'}</span>
                          </button>
                        ) : (
                          <button
                            className="py-icon-btn"
                            title={item.user_hidden ? 'Show in booking dropdown' : 'Hide from booking dropdown'}
                            onClick={() => toggleHidden(item.id, !item.user_hidden)}
                          >
                            <span className="material-icons">{item.user_hidden ? 'visibility_off' : 'visibility'}</span>
                          </button>
                        )}
                        <button
                          className="py-icon-btn is-danger"
                          title={item.group ? 'Delete account (all routes)' : 'Delete'}
                          onClick={() => handleDelete(item)}
                        >
                          <span className="material-icons">delete</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        </>
      )}
      {toast.element}
      {confirmModal.element}
    </div>
  );
}
