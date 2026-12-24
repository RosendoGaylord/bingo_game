/**
 * Reconstructed DailyPassModal component for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/DailyPassModal-D7l8B_YR.js
 * IPC contract: window.api.dailyPass.{fullStatus, order, orderStatus}, window.api.{qrDataUrl, openExternal}
 */

import React, { useEffect, useRef, useState } from 'react';
import { formatIstTimestamp } from '../shared/utils.js';

function formatPlanDays(days) {
  const n = Number(days);
  if (!Number.isFinite(n) || n <= 0) return 'Pass';
  return `${n} Day${n === 1 ? '' : 's'}`;
}

export default function DailyPassModal({
  open,
  onResolved,
  title = 'Premium Pass',
  variant = 'overlay',
  onPhase,
}) {
  const [state, setState] = useState(null);
  const pollRef = useRef(null);
  const onResolvedRef = useRef(onResolved);
  onResolvedRef.current = onResolved;
  const onPhaseRef = useRef(onPhase);
  onPhaseRef.current = onPhase;

  const phase = state && state.phase;
  useEffect(() => {
    if (onPhaseRef.current && phase) {
      onPhaseRef.current(phase);
    }
  }, [phase]);

  const stopPolling = () => {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
  };

  const resolve = (paid, validUntilUnix) => {
    stopPolling();
    setState(null);
    if (onResolvedRef.current) {
      onResolvedRef.current(!!paid, Number(validUntilUnix) || 0);
    }
  };

  const startPolling = (orderId) => {
    stopPolling();
    pollRef.current = setInterval(async () => {
      try {
        const res = await window.api.dailyPass.orderStatus(orderId);
        if (res && res.paid) {
          resolve(true, res.data && res.data.validUntilUnix);
          return;
        }
        const status = res && res.data && res.data.status;
        if (status === 'failed') {
          stopPolling();
          setState(
            (prev) =>
              prev && {
                ...prev,
                phase: 'expired',
                message: 'Payment failed - get a new QR to try again.',
              },
          );
          return;
        }
        if (status === 'expired') {
          stopPolling();
          try {
            const full = await window.api.dailyPass.fullStatus();
            if (full && full.paid) {
              resolve(true, full.data && full.data.validUntilUnix);
              return;
            }
          } catch {}
          setState(
            (prev) =>
              prev && {
                ...prev,
                phase: 'expired',
                message: 'QR expired - get a new QR.',
              },
          );
        }
      } catch {}
    }, 3000);
  };

  const startOrder = async (planDays, plansList) => {
    setState((prev) => ({
      phase: 'loading',
      plans: plansList || (prev && prev.plans),
      planDays,
    }));
    let res;
    try {
      res = await window.api.dailyPass.order(planDays);
    } catch {
      res = { error: 'network' };
    }
    if (!res || res.error) {
      setState({
        phase: 'error',
        message: 'Could not reach the server. Try again.',
        plans: plansList,
      });
      return;
    }
    const data = res.data || {};
    if (data.alreadyPaid) {
      let full = null;
      try {
        full = await window.api.dailyPass.fullStatus();
      } catch {}
      if (full && full.paid) {
        resolve(true, full.data && full.data.validUntilUnix);
        return;
      }
      setState({
        phase: 'error',
        message: 'Payment state unclear. Try again.',
        plans: plansList,
      });
      return;
    }
    const errCode = data.error || data.code;
    const httpStatus = res.httpStatus;
    if (errCode === 'PLAN_INVALID' || httpStatus === 422) {
      setState((prev) => ({
        phase: 'plans',
        plans: plansList || (prev && prev.plans) || [],
        message: 'That plan is no longer available - pick another.',
      }));
      return;
    }
    if (!data.orderId || !data.qr || errCode || (httpStatus && httpStatus >= 400)) {
      const unavailable = errCode === 'DAILY_PASS_UNAVAILABLE' || httpStatus === 409;
      setState({
        phase: unavailable ? 'unavailable' : 'error',
        message: unavailable
          ? 'Premium pass is not available right now.'
          : errCode === 'GATEWAY_ERROR' || httpStatus === 502 || httpStatus === 503
            ? 'Payment gateway busy - try again in a moment.'
            : errCode === 'BUSY' || httpStatus === 429
              ? 'Server busy - try again in a moment.'
              : errCode === 'LICENSE_INVALID' || httpStatus === 403
                ? 'License check failed.'
                : 'Could not start the payment. Try again.',
        plans: plansList,
      });
      return;
    }
    let qrDataUrl = null;
    try {
      qrDataUrl = await window.api.qrDataUrl(data.qr);
    } catch {}
    setState({
      phase: 'qr',
      amount: data.amount,
      currency: data.currency || 'INR',
      planDays: data.planDays == null ? planDays : data.planDays,
      validUntil: data.validUntil,
      validUntilUnix: data.validUntilUnix,
      qrDataUrl,
      qr: data.qr,
      orderId: data.orderId,
      paymentUrl: data.paymentUrl,
      qrExpiresAt: data.qrExpiresAt,
      plans: plansList,
    });
    startPolling(data.orderId);
  };

  const loadStatus = async () => {
    setState({ phase: 'loading' });
    let res;
    try {
      res = await window.api.dailyPass.fullStatus();
    } catch {
      res = { error: 'network' };
    }
    if (!res || res.error) {
      setState({
        phase: 'error',
        message: 'Could not reach the server. Try again.',
      });
      return;
    }
    if (res.paid) {
      resolve(true, res.data && res.data.validUntilUnix);
      return;
    }
    if (
      (res.data && res.data.available === false) ||
      res.httpStatus === 409 ||
      (res.data && (res.data.error || res.data.code) === 'DAILY_PASS_UNAVAILABLE')
    ) {
      setState({
        phase: 'unavailable',
        message: 'Premium pass is not available right now.',
      });
      return;
    }
    const data = res.data || {};
    const parseDays = (p) =>
      p == null
        ? NaN
        : typeof p === 'number'
          ? p
          : Number(
              typeof p === 'string'
                ? p
                : p.days ?? p.planDays ?? p.plan_days ?? p.day ?? p.validityDays ?? p.validity ?? p.duration,
            );
    const parseAmount = (p) =>
      p && typeof p === 'object' ? p.amount ?? p.price ?? p.amt ?? p.cost : undefined;

    let plans = Array.isArray(data.plans)
      ? data.plans
          .map((p) => ({ days: parseDays(p), amount: parseAmount(p) }))
          .filter((p) => Number.isFinite(p.days) && p.days > 0)
      : [];
    if (!plans.length && data.amount != null) {
      plans = [{ days: 1, amount: data.amount }];
    }
    if (plans.length === 1) {
      await startOrder(Number(plans[0].days), plans);
      return;
    }
    setState({
      phase: 'plans',
      plans,
      currency: data.currency || 'INR',
      activePlanDays: data.activePlanDays,
    });
  };

  const initializedRef = useRef(false);
  useEffect(() => {
    if (open && !initializedRef.current) {
      initializedRef.current = true;
      loadStatus();
    }
    if (!open) {
      initializedRef.current = false;
      stopPolling();
      setState(null);
    }
  }, [open]);

  useEffect(() => () => stopPolling(), []);

  useEffect(() => {
    if (!open || variant !== 'overlay') return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') resolve(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, variant]);

  if (!open || !state) return null;

  const symbol = state.currency === 'INR' || !state.currency ? '₹' : `${state.currency} `;
  const formatPrice = (v) => `${symbol}${v}`;
  const amountLabel = state.amount == null ? '' : formatPrice(state.amount);
  const validUntilLabel = formatIstTimestamp(state.validUntilUnix) || state.validUntil;
  const planDaysLabel = state.planDays == null ? '' : formatPlanDays(state.planDays);
  const backToPlans = () =>
    setState((prev) => ({
      phase: 'plans',
      plans: prev.plans,
      currency: prev.currency,
      activePlanDays: prev.activePlanDays,
    }));

  const isPage = variant === 'page';
  const isInline = variant === 'inline';

  const card = (
    <div className="dp-card">
      {!isPage && (
        <button className="dp-close no-drag" title="Close" onClick={() => resolve(false)}>
          <span className="material-icons">close</span>
        </button>
      )}
      <div className="dp-title">{title}</div>
      {state.phase === 'loading' && (
        <div className="dp-body dp-center">
          <div className="dp-spinner" />
          <div className="dp-note">Checking your pass…</div>
        </div>
      )}
      {state.phase === 'plans' && (
        <div className="dp-body">
          <div className="dp-note dp-center" style={{ marginBottom: '0.53333333rem' }}>
            Unlock Premium methods (App Premium + Ghost). Pick a plan:
          </div>
          {state.message && (
            <div className="dp-note dp-center" style={{ color: 'var(--danger)', marginBottom: '0.4rem' }}>
              {state.message}
            </div>
          )}
          <div className="dp-plans">
            {(state.plans || []).map((plan) => {
              const days = Number(plan.days);
              return (
                <button
                  key={days}
                  className={`dp-plan${state.activePlanDays != null && Number(state.activePlanDays) === days ? ' is-active' : ''}`}
                  onClick={() => startOrder(days, state.plans)}
                >
                  <span className="dp-plan-days">{formatPlanDays(days)}</span>
                  <span className="dp-plan-amt">{formatPrice(plan.amount)}</span>
                  {days > 1 && (
                    <span className="dp-plan-per">
                      {formatPrice((plan.amount / days).toFixed(+(days >= 30)))}/day
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {!(state.plans || []).length && (
            <div className="dp-note dp-center">No plans available right now.</div>
          )}
        </div>
      )}
      {state.phase === 'qr' && (
        <div className="dp-body dp-center">
          <div className="dp-amount">
            Pay {amountLabel}
            {planDaysLabel ? ` · ${planDaysLabel}` : ''}
          </div>
          {state.qrDataUrl ? (
            <img className="dp-qr" src={state.qrDataUrl} alt="UPI QR" />
          ) : (
            <div className="dp-note">Preparing QR…</div>
          )}
          <div className="dp-waiting">
            <div className="dp-spinner small" /> Waiting for payment…
          </div>
          {isPage && <div className="dp-note">Scan with any UPI app (GPay / PhonePe / Paytm)</div>}
          {isPage && state.paymentUrl && (
            <button className="dp-link" onClick={() => window.api.openExternal(state.paymentUrl)}>
              Open in a UPI app
            </button>
          )}
          {isPage && (
            <div className="dp-sub">
              {validUntilLabel ? `Valid until ${validUntilLabel}.` : ''} Keep this window open.
            </div>
          )}
          {isPage && (state.plans || []).length > 1 && (
            <button className="dp-link" onClick={backToPlans}>
              Choose a different plan
            </button>
          )}
        </div>
      )}
      {state.phase === 'expired' && (
        <div className="dp-body dp-center">
          <div className="dp-note">{state.message || 'QR expired.'}</div>
          <button
            className="dp-btn"
            onClick={() =>
              (state.plans || []).length > 1 ? backToPlans() : startOrder(state.planDays, state.plans)
            }
          >
            Get a new QR
          </button>
        </div>
      )}
      {state.phase === 'unavailable' && (
        <div className="dp-body dp-center">
          <div className="dp-note">{state.message || 'Not available right now.'}</div>
          <button className="dp-btn" onClick={() => resolve(false)}>
            Close
          </button>
        </div>
      )}
      {state.phase === 'error' && (
        <div className="dp-body dp-center">
          <div className="dp-note">{state.message || 'Something went wrong.'}</div>
          <button className="dp-btn" onClick={() => loadStatus()}>
            Try again
          </button>
        </div>
      )}
    </div>
  );

  if (isPage) return <div className="dp-page">{card}</div>;
  if (isInline) return <div className="dp-inline">{card}</div>;
  return (
    <div
      className="dp-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) resolve(false);
      }}
    >
      {card}
    </div>
  );
}
