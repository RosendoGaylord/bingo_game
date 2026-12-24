/**
 * Reconstructed New / Edit Ticket page for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/new-ticket-BOau84yt.js
 */

import React, { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { dmyToISO, parseTrainNumber, todayISO, tomorrowISO } from '../shared/utils.js';
import { useConfirmModal } from '../components/ConfirmModal.jsx';
import StationAutocomplete from '../components/StationAutocomplete.jsx';
import { useToast } from '../components/Toast.jsx';

const SEARCH_QUOTAS = [
  { v: 'GN', label: 'GN' },
  { v: 'TQ', label: 'TQ' },
  { v: 'PT', label: 'PT' },
  { v: 'LD', label: 'LD' },
  { v: 'SS', label: 'SS' },
  { v: 'DP', label: 'DP' },
  { v: 'HP', label: 'HP' },
];

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatDateDMYShort(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '').trim());
  if (!m) return iso;
  const [, year, month, day] = m;
  const idx = parseInt(month, 10) - 1;
  if (idx < 0 || idx > 11) return iso;
  return `${day}-${MONTHS_SHORT[idx]}-${year}`;
}

function classifyAvailabilityPill(raw) {
  const s = String(raw || '').toUpperCase().trim();
  if (!s) return null;
  if (/NOT\s*AVAILABLE|REGRET|TRAIN\s*CANCELLED|\bNA\b/.test(s)) return 'unavailable';
  if (/^(AVL|AVAILABLE|CURR)/.test(s)) return 'available';
  if (/^RAC\b|\bRAC\s*\d/.test(s)) return 'rac';
  if (/^(WL|GNWL|RLWL|PQWL|RSWL)\b|\bWL\s*\d|\bWL-/.test(s)) return 'wl';
  return 'unknown';
}

const DAY_INITIALS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function parseRunDays(daysOfRun) {
  const s = String(daysOfRun || '').trim();
  if (s.length < 7) return null;
  return s.slice(0, 7).split('').map((ch) => ch === '1' || ch.toUpperCase() === 'Y');
}

function TrainSearchModal({ from, to, date, initialQuota = 'TQ', onPick, onClose }) {
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quota, setQuota] = useState(initialQuota);
  const [query, setQuery] = useState('');
  const [avlMap, setAvlMap] = useState({});
  const [fareMap, setFareMap] = useState({});
  const [checkingMap, setCheckingMap] = useState({});
  const [errMap, setErrMap] = useState({});
  const confirm = useConfirmModal();
  const [status, setStatus] = useState({
    msg: 'Click a row to check availability',
    kind: 'idle',
  });

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    window.api.trains
      .list(from, to)
      .then((list) => {
        if (!cancelled) setTrains(list || []);
      })
      .catch((err) => {
        if (!cancelled) setError(err?.message || String(err));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [from, to]);

  async function checkAvailability(train) {
    const classes = train.classes || [];
    if (!classes.length) return;
    const label = `${train.number} - ${train.name}`;
    setCheckingMap((prev) => ({ ...prev, [train.number]: true }));
    setStatus({ msg: `Checking availability for ${label}...`, kind: 'checking' });
    try {
      const fromCode = train.fromCode || from;
      const toCode = train.toCode || to;
      const { ok, byClass, fareByClass, error: avlErr } = await window.api.trains.availability({
        trainNumber: train.number,
        trainName: train.name,
        from: fromCode,
        to: toCode,
        journeyDate: date,
        classes,
        quota,
      });
      const count = ok && byClass ? Object.keys(byClass).filter((c) => byClass[c]).length : 0;
      if (count) {
        setAvlMap((prev) => {
          const next = { ...prev };
          for (const cls of classes) {
            if (byClass[cls]) next[`${train.number}_${cls}`] = byClass[cls];
          }
          return next;
        });
        setFareMap((prev) => {
          if (!fareByClass) return prev;
          const next = { ...prev };
          for (const cls of classes) {
            if (fareByClass[cls]) next[`${train.number}_${cls}`] = fareByClass[cls];
          }
          return next;
        });
        setErrMap((prev) => {
          const next = { ...prev };
          delete next[train.number];
          return next;
        });
        setStatus({
          msg: `Availability ready for ${label} (${count}/${classes.length})`,
          kind: 'success',
        });
      } else if (avlErr) {
        console.warn('[TrainSearch] check failed:', avlErr);
        setErrMap((prev) => ({ ...prev, [train.number]: String(avlErr) }));
        setStatus({
          msg: `${label} - ${avlErr} · click a class to select it anyway`,
          kind: 'error',
        });
      } else {
        setErrMap((prev) => ({
          ...prev,
          [train.number]: 'No availability data came back - the train may not run this route on this date',
        }));
        setStatus({
          msg: `No availability data for ${label} - train may not run this route · click a class to select it anyway`,
          kind: 'error',
        });
      }
    } catch (err) {
      console.warn('[TrainSearch] check threw:', err);
      setErrMap((prev) => ({ ...prev, [train.number]: String(err?.message || err) }));
      setStatus({
        msg: `${label} - ${err?.message || err} · click a class to select it anyway`,
        kind: 'error',
      });
    } finally {
      setCheckingMap((prev) => ({ ...prev, [train.number]: false }));
    }
  }

  useEffect(() => {
    setAvlMap({});
    setFareMap({});
    setErrMap({});
  }, [quota, date, from, to]);

  const journeyWeekday = useMemo(() => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date || '').trim());
    if (!m) return -1;
    const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    if (Number.isNaN(d.getTime())) return -1;
    return (d.getDay() + 6) % 7;
  }, [date]);

  const runsOnJourneyDate = (train) => {
    if (journeyWeekday < 0) return false;
    const days = parseRunDays(train.daysOfRun);
    return !!days && !!days[journeyWeekday];
  };

  const filteredTrains = useMemo(() => {
    const q = query.trim().toUpperCase();
    const list = q
      ? trains.filter(
          (t) =>
            t.number?.includes(q) ||
            (t.name || '').toUpperCase().includes(q) ||
            (t.originCode || '').includes(q) ||
            (t.destCode || '').includes(q),
        )
      : trains;
    return [...list].sort((a, b) => {
      const aOff = +!runsOnJourneyDate(a);
      const bOff = +!runsOnJourneyDate(b);
      if (aOff === bOff) {
        return ((a.classes || []).length > 0 ? 0 : 1) - ((b.classes || []).length > 0 ? 0 : 1);
      }
      return aOff - bOff;
    });
  }, [trains, query, journeyWeekday]);

  const pickClass = (train, klass) => {
    onPick?.({
      trainNumber: train.number,
      trainName: train.name,
      trainLabel: `${train.name} (${train.number})`,
      klass,
      quota,
      displayedFrom: train.fromCode || train.originCode,
      displayedTo: train.toCode || train.destCode,
      erailId: train.erailId,
    });
  };

  const handleClassClick = async (e, train, klass) => {
    e.stopPropagation();
    if (checkingMap[train.number]) return;
    if ((train.classes || []).some((c) => avlMap[`${train.number}_${c}`])) {
      pickClass(train, klass);
      return;
    }
    const lastErr = errMap[train.number];
    if (lastErr) {
      const ok = await confirm.ask(
        <div style={{ textAlign: 'left', lineHeight: 1.5 }}>
          <div style={{ fontWeight: 800, fontSize: '1.06666667rem', marginBottom: '0.53333333rem' }}>
            Couldn&apos;t check availability
          </div>
          <div>
            We couldn&apos;t get availability for <b>{train.number} - {train.name}</b> ({klass}, {quota}
            {date ? `, ${formatDateDMYShort(date)}` : ''}).
          </div>
          <div style={{ marginTop: '0.4rem', color: '#b91c1c' }}>Reason: {lastErr}</div>
          <div style={{ marginTop: '0.53333333rem' }}>
            You can still select this class and continue - the booking uses IRCTC&apos;s live availability when it runs.
          </div>
        </div>,
        'Select anyway',
      );
      if (ok) pickClass(train, klass);
      return;
    }
    await checkAvailability(train);
  };

  return (
    <div className="ts-overlay">
      <div className="ts-card">
        <header className="ts-header">
          <div className="ts-title">
            <span className="material-icons">train</span>
            Trains Between Stations
          </div>
          <div className="ts-route">
            <strong>{from}</strong>
            <span className="material-icons ts-arrow">arrow_forward</span>
            <strong>{to}</strong>
            {date && <span className="ts-date">{formatDateDMYShort(date)}</span>}
          </div>
          <button className="ts-close" title="Close" onClick={onClose}>
            <span className="material-icons">close</span>
          </button>
        </header>
        <div className={`ts-status is-${status.kind || 'idle'}`} title={status.msg}>
          {status.msg}
        </div>
        <div className="ts-toolbar">
          <div className="ts-quota-group">
            <span className="ts-quota-label">Quota:</span>
            {SEARCH_QUOTAS.map((q) => (
              <label className={`ts-quota-chip ${quota === q.v ? 'is-active' : ''}`} key={q.v}>
                <input
                  type="radio"
                  name="ts-quota"
                  checked={quota === q.v}
                  onChange={() => setQuota(q.v)}
                />
                {q.label}
              </label>
            ))}
          </div>
          <input
            className="ts-search"
            placeholder="Search train number or name..."
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="ts-body">
          {loading && <div className="ts-state">Loading trains...</div>}
          {error && <div className="ts-state is-error">Failed: {error}</div>}
          {!loading && !error && filteredTrains.length === 0 && (
            <div className="ts-state">No trains between {from} and {to}.</div>
          )}
          {!loading && !error && filteredTrains.length > 0 && (
            <div className="ts-table">
              <div className="ts-row ts-row-head">
                <div>#</div>
                <div>Train No</div>
                <div>Name</div>
                <div>From</div>
                <div>To</div>
                <div>Dep</div>
                <div>Arr</div>
                <div>Dur</div>
                <div>Classes</div>
              </div>
              {filteredTrains.map((train, idx) => {
                const classes = train.classes || [];
                const days = parseRunDays(train.daysOfRun);
                const clickable = classes.length > 0;
                const isChecking = !!checkingMap[train.number];
                const isChecked = classes.some((c) => avlMap[`${train.number}_${c}`]);
                const runsDay = journeyWeekday >= 0 && !!days && !!days[journeyWeekday];
                const offDay = journeyWeekday >= 0 && !!days && !days[journeyWeekday];
                return (
                  <div
                    className={[
                      'ts-row',
                      clickable ? 'is-clickable' : 'is-disabled',
                      isChecking ? 'is-checking' : '',
                      isChecked ? 'is-checked' : '',
                      runsDay ? 'is-runs-day' : '',
                      offDay ? 'is-off-day' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    title={clickable ? 'Click to check availability' : ''}
                    onClick={() => {
                      if (clickable && !isChecking) checkAvailability(train);
                    }}
                    key={`${train.number}-${idx}`}
                  >
                    <div className="ts-col-sno">{idx + 1}</div>
                    <div className="ts-col-num">{train.number}</div>
                    <div className="ts-col-name" title={train.name}>
                      <span className="ts-name-text">{train.name}</span>
                      {days && (
                        <span
                          className="ts-days"
                          title={`Runs: ${DAY_NAMES.filter((_, dIdx) => days[dIdx]).join(', ') || 'none'}`}
                        >
                          {DAY_INITIALS.map((ch, dIdx) => (
                            <span className={`ts-day ${days[dIdx] ? 'is-run' : 'is-off'}`} key={dIdx}>
                              {ch}
                            </span>
                          ))}
                        </span>
                      )}
                    </div>
                    <div className="ts-col-from">{train.fromCode || train.originCode}</div>
                    <div className="ts-col-to">{train.toCode || train.destCode}</div>
                    <div className="ts-col-dep">{train.dep}</div>
                    <div className="ts-col-arr">{train.arr}</div>
                    <div className="ts-col-dur">{train.duration}</div>
                    <div className="ts-col-classes">
                      {!clickable && <span className="ts-no-class">-</span>}
                      {classes.map((cls) => {
                        const avl = avlMap[`${train.number}_${cls}`];
                        const fare = fareMap[`${train.number}_${cls}`];
                        const pillKind = classifyAvailabilityPill(avl);
                        const pillClass = `ts-class-pill ${pillKind ? `is-${pillKind}` : ''}`;
                        const tip = [];
                        if (avl) tip.push(`${cls} - ${avl}`);
                        if (fare) tip.push(`Fare ₹${fare}`);
                        return (
                          <button
                            className={pillClass}
                            title={
                              tip.length
                                ? tip.join(' · ')
                                : errMap[train.number]
                                  ? `Availability unknown - click to select ${cls} anyway`
                                  : `Pick ${cls}`
                            }
                            onClick={(ev) => handleClassClick(ev, train, cls)}
                            key={cls}
                          >
                            <span className="ts-class-code">{cls}</span>
                            {avl && <span className="ts-class-avl">{avl}</span>}
                            {fare && <span className="ts-class-fare">₹{fare}</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      {confirm.element}
    </div>
  );
}

const MAX_PAX_DEFAULT = 6;
const MIN_PAX = 1;
const TATKAL_QUOTAS = ['TQ', 'PT'];
function maxPassengersForQuota(quota) {
  return TATKAL_QUOTAS.includes(quota) ? 4 : MAX_PAX_DEFAULT;
}
const DEFAULT_PAX_ROWS = 2;

const ALL_BERTHS = [
  'No Preference',
  'Lower',
  'Middle',
  'Upper',
  'Side Lower',
  'Side Upper',
  'Window Side',
  'Cabin',
  'Coupe',
];

const BERTHS_BY_CLASS = {
  SL: ['Lower', 'Middle', 'Upper', 'Side Lower', 'Side Upper'],
  '3A': ['Lower', 'Middle', 'Upper', 'Side Lower', 'Side Upper'],
  '3E': ['Lower', 'Middle', 'Upper', 'Side Lower', 'Side Upper'],
  '2A': ['Lower', 'Upper', 'Side Lower', 'Side Upper'],
  '1A': ['Lower', 'Upper', 'Cabin', 'Coupe'],
  '2S': ['Window Side'],
  CC: ['Window Side'],
  EC: ['Window Side'],
};

function berthsForClass(klass) {
  const list = BERTHS_BY_CLASS[klass];
  return list ? ['No Preference', ...list] : ALL_BERTHS;
}

const FOOD_OPTIONS = ['No Preference', 'Veg', 'Non Veg', 'Jain Meal', 'Veg (Diabetic)', 'Non Veg (Diabetic)'];

const CLASS_OPTIONS = [
  { v: '', label: '- Select -' },
  { v: '2S', label: 'Second Sitting (2S)' },
  { v: 'SL', label: 'Sleeper (SL)' },
  { v: '3A', label: 'AC 3 Tier (3A)' },
  { v: '2A', label: 'AC 2 Tier (2A)' },
  { v: '1A', label: 'First AC (1A)' },
  { v: 'CC', label: 'Chair Car (CC)' },
  { v: 'EC', label: 'Executive Chair (EC)' },
  { v: '3E', label: '3rd AC Economy (3E)' },
];

const QUOTA_OPTIONS = [
  { v: 'TQ', label: 'TATKAL' },
  { v: 'PT', label: 'PREMIUM TATKAL' },
  { v: 'GN', label: 'GENERAL' },
  { v: 'LD', label: 'LADIES' },
  { v: 'SS', label: 'SR. CITIZEN' },
  { v: 'DP', label: 'DUTY PASS' },
  { v: 'HP', label: 'HANDICAPPED' },
];

function emptyPassenger() {
  return {
    name: '',
    age: '',
    gender: 'M',
    berth: ALL_BERTHS[0],
    food: FOOD_OPTIONS[0],
    childBerth: true,
  };
}

function isChildBerthEligibleAge(age) {
  const n = Number(age);
  return Number.isFinite(n) && n >= 5 && n <= 11;
}

function classifyAvlBadge(label) {
  const s = String(label || '').toUpperCase();
  if (/REGRET|NOTAVBL|NOTAVAIL|DEPART|CHARTPREP|TRAINCANCEL/.test(s)) return 'err';
  if (/AVBL|AVAILABLE|CNF/.test(s)) return 'ok';
  return 'warn';
}

function slugToken(val) {
  return (val || '').toString().toLowerCase().replace(/[^a-z0-9]/g, '');
}

function bankLabel(bank) {
  if (bank.label) return bank.label;
  return [bank.gateway || bank.kind?.toUpperCase(), bank.upi_id].filter(Boolean).join(' · ');
}

const GATEWAY_GROUPS = {
  IPAYQR: 'ipay',
  IPPAYUPI: 'ipay',
  PAYTMQR: 'paytm',
  PAYTMUPI: 'paytm',
  PHONEPEQR: 'phonepe',
  RAZORPAYQR: 'razorpay',
  RAZORPAYUPI: 'razorpay',
  EWALLET: 'ewallet',
};

const FALLBACK_GATEWAY_GROUPS = new Set(['ipay', 'paytm', 'phonepe', 'razorpay']);

function gatewayGroup(bank) {
  return GATEWAY_GROUPS[String(bank?.gateway || '').toUpperCase()] || null;
}

function YesNoToggle({ label, value, onChange }) {
  return (
    <div className="nt-yesno">
      <span className="nt-yesno-label">{label}</span>
      <div className="nt-pill-group">
        <button type="button" className={`nt-pill ${value ? 'is-active' : ''}`} onClick={() => onChange(true)}>
          YES
        </button>
        <button type="button" className={`nt-pill ${value ? '' : 'is-active'}`} onClick={() => onChange(false)}>
          NO
        </button>
      </div>
    </div>
  );
}

export default function NewTicketPage() {
  const [title, setTitle] = useState('Book a Ticket');
  const [editId, setEditId] = useState(null);
  const [fromCode, setFromCode] = useState('');
  const [toCode, setToCode] = useState('');
  const [journeyDate, setJourneyDate] = useState(tomorrowISO());
  const [trainInput, setTrainInput] = useState('');
  const [trainSuggestions, setTrainSuggestions] = useState([]);
  const [showTrainSuggest, setShowTrainSuggest] = useState(false);
  const [trainSuggestIdx, setTrainSuggestIdx] = useState(-1);
  const trainSuggestTimer = useRef(null);
  const [travelClass, setTravelClass] = useState('');
  const [quota, setQuota] = useState('TQ');
  const [passengers, setPassengers] = useState(() => Array.from({ length: DEFAULT_PAX_ROWS }, emptyPassenger));
  const [irctcId, setIrctcId] = useState('');
  const [mobile, setMobile] = useState('');
  const [maxFare, setMaxFare] = useState('');
  const [bankId, setBankId] = useState('');
  const [altBankIds, setAltBankIds] = useState([]);
  const [showAltMenu, setShowAltMenu] = useState(false);
  const [autoUpgrade, setAutoUpgrade] = useState(false);
  const [bookOnlyIfCnf, setBookOnlyIfCnf] = useState(true);
  const [insurance, setInsurance] = useState(false);
  const [foodEnabled, setFoodEnabled] = useState(false);
  const [manualCaptcha, setManualCaptcha] = useState(false);
  const [checkingAvl, setCheckingAvl] = useState(false);
  const [avlResult, setAvlResult] = useState(null);
  const [ticketName, setTicketName] = useState('');
  const [proxyId, setProxyId] = useState('');
  const [autoName, setAutoName] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [irctcAccounts, setIrctcAccounts] = useState([]);
  const [banks, setBanks] = useState([]);
  const [proxies, setProxies] = useState([]);
  const toast = useToast();
  const confirm = useConfirmModal();

  const avlState = checkingAvl ? null : avlResult ? (avlResult.error ? 'err' : classifyAvlBadge(avlResult.label)) : null;
  const selectedGatewayGroup = gatewayGroup(banks.find((b) => String(b.id) === String(bankId)));
  const alternateBankOptions = banks.filter((b) => {
    const grp = gatewayGroup(b);
    return grp && FALLBACK_GATEWAY_GROUPS.has(grp) && grp !== selectedGatewayGroup;
  });

  useEffect(() => {
    setAltBankIds((prev) => {
      const next = prev.filter((id) => {
        const grp = gatewayGroup(banks.find((b) => String(b.id) === String(id)));
        return grp && FALLBACK_GATEWAY_GROUPS.has(grp) && grp !== selectedGatewayGroup;
      });
      return next.length === prev.length ? prev : next;
    });
  }, [bankId, banks, selectedGatewayGroup]);

  useEffect(() => {
    setAvlResult(null);
  }, [trainInput, travelClass, quota, journeyDate, fromCode, toCode]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [irctcList, bankList, proxyList] = await Promise.all([
          window.api.irctc.listActive(),
          window.api.banks.listActive(),
          window.api.proxies.active(),
        ]);
        if (cancelled) return;
        setIrctcAccounts(irctcList);
        setBanks(bankList);
        setProxies(proxyList || []);
        const targetId = await window.api.newTicket.getEditTarget();
        if (targetId) {
          const existing = await window.api.tickets.get(targetId);
          if (existing) {
            setEditId(targetId);
            setTitle('Edit Booking');
            setAutoName(false);
            setTicketName(existing.name || '');
            setProxyId(existing.proxy_id == null ? '' : String(existing.proxy_id));
            setFromCode(existing.from_code || '');
            setToCode(existing.to_code || '');
            setJourneyDate(dmyToISO(existing.journey_date));
            setTrainInput(existing.train_number || '');
            setTravelClass(existing.travel_class || '');
            setQuota(existing.quota || 'TQ');
            setIrctcId(existing.irctc_id == null ? '' : String(existing.irctc_id));
            setBankId(existing.bank_id == null ? '' : String(existing.bank_id));
            setAltBankIds(Array.isArray(existing.alternate_bank_ids) ? existing.alternate_bank_ids.map(String) : []);
            setMobile(existing.mobile || '');
            setMaxFare(existing.max_fare ?? '');
            setAutoUpgrade(!!existing.auto_upgrade);
            setBookOnlyIfCnf(!!existing.book_only_if_cnf);
            setInsurance(!!existing.insurance);
            setFoodEnabled(!existing.no_food);
            setManualCaptcha(!!existing.manual_captcha);
            setPassengers(
              existing.passengers && existing.passengers.length
                ? existing.passengers.map((p) => ({ ...emptyPassenger(), ...p }))
                : [emptyPassenger()],
            );
          }
        }
      } catch (err) {
        console.error('Init failed:', err);
      }
    })();

    const offIrctc = window.api.irctc.onChanged(async () => {
      setIrctcAccounts(await window.api.irctc.listActive());
    });
    const offBanks = window.api.banks.onChanged(async () => {
      setBanks(await window.api.banks.listActive());
    });
    const offProxies = window.api.proxies.onChanged(async () => {
      setProxies((await window.api.proxies.active()) || []);
    });
    return () => {
      cancelled = true;
      offIrctc?.();
      offBanks?.();
      offProxies?.();
    };
  }, []);

  useEffect(() => {
    if (!autoName) return;
    const auto = [slugToken(fromCode), slugToken(toCode), slugToken(passengers[0]?.name || '').slice(0, 5)]
      .filter(Boolean)
      .join('_')
      .toUpperCase();
    if (auto) setTicketName(auto);
  }, [autoName, fromCode, toCode, passengers]);

  function handleTicketNameChange(e) {
    setTicketName(e.target.value);
    setAutoName(e.target.value.trim() === '');
  }

  function updatePassenger(index, patch) {
    setPassengers((prev) => prev.map((p, idx) => (idx === index ? { ...p, ...patch } : p)));
  }

  function addPassenger() {
    if (passengers.length >= maxPassengersForQuota(quota)) return;
    setPassengers((prev) => [...prev, emptyPassenger()]);
  }

  function removePassenger(index) {
    if (passengers.length <= MIN_PAX) return;
    setPassengers((prev) => prev.filter((_, idx) => idx !== index));
  }

  function buildPayload() {
    return {
      name: ticketName.trim(),
      proxy_id: proxyId ? Number(proxyId) : null,
      from_code: fromCode.trim().toUpperCase(),
      to_code: toCode.trim().toUpperCase(),
      journey_date: journeyDate,
      train_number: parseTrainNumber(trainInput),
      travel_class: travelClass || null,
      quota: quota || null,
      irctc_id: irctcId ? Number(irctcId) : null,
      bank_id: bankId ? Number(bankId) : null,
      alternate_bank_ids: altBankIds.map(Number).filter(Number.isFinite),
      mobile: mobile.trim() || null,
      max_fare: maxFare ? Number(maxFare) : null,
      auto_upgrade: autoUpgrade,
      book_only_if_cnf: bookOnlyIfCnf,
      insurance,
      no_food: !foodEnabled,
      manual_captcha: manualCaptcha,
      passengers: passengers.filter((p) => (p.name && p.name.trim()) || (p.age && String(p.age).trim())),
      boarding_station: null,
    };
  }

  useEffect(() => {
    const allowed = berthsForClass(travelClass);
    setPassengers((prev) =>
      prev.some((p) => !allowed.includes(p.berth))
        ? prev.map((p) => (allowed.includes(p.berth) ? p : { ...p, berth: ALL_BERTHS[0] }))
        : prev,
    );
  }, [travelClass]);

  function validatePayload(payload) {
    if (!payload.name) return 'Ticket name is required.';
    if (!payload.from_code || !payload.to_code) return 'From and To stations are required.';
    if (!payload.train_number) return 'Train number is required.';
    if (!payload.travel_class) return 'Travel class is required.';
    if (!payload.journey_date) return 'Journey date is required.';
    if (payload.journey_date < todayISO()) return 'Journey date must be today or in the future.';
    if ((payload.quota === 'TQ' || payload.quota === 'PT') && payload.journey_date <= todayISO()) {
      return "Tatkal/Premium Tatkal opens for tomorrow's journey. Pick a journey date 1-3 days ahead.";
    }
    if (!payload.passengers.length) return 'Add at least one passenger.';
    const maxPax = maxPassengersForQuota(payload.quota);
    if (payload.passengers.length > maxPax) {
      return `${TATKAL_QUOTAS.includes(payload.quota) ? 'Tatkal/Premium Tatkal' : 'This quota'} allows at most ${maxPax} passengers per ticket. You have ${payload.passengers.length} - remove ${payload.passengers.length - maxPax}.`;
    }
    for (let i = 0; i < payload.passengers.length; i++) {
      const p = payload.passengers[i];
      const prefix = `Passenger ${i + 1}`;
      if (!p.name || !String(p.name).trim()) return `${prefix}: name is required.`;
      if (!p.age || !String(p.age).trim()) return `${prefix}: age is required.`;
      const ageNum = Number(p.age);
      if (!Number.isFinite(ageNum) || ageNum < 1 || ageNum > 125) {
        return `${prefix}: age must be between 1 and 125.`;
      }
      if (!p.gender || !String(p.gender).trim()) return `${prefix}: gender is required.`;
      if (payload.quota === 'LD' && String(p.gender).toUpperCase() === 'M' && ageNum > 11) {
        return `${prefix}: Ladies quota does not allow a male passenger older than 11 (age ${ageNum}). Only women and male children aged 11 or under can travel in Ladies quota.`;
      }
      if (p.berth && !berthsForClass(payload.travel_class).includes(p.berth)) {
        return `${prefix}: ${p.berth} berth is not available in ${payload.travel_class}. Pick another berth preference.`;
      }
    }
    const slCount = payload.passengers.filter((p) => p.berth === 'Side Lower').length;
    if (slCount > 1) {
      return `Only 1 passenger can have "Side Lower" as berth preference (IRCTC allows up to 1 per ticket). ${slCount} passengers are set to Side Lower - change all but one.`;
    }
    const suCount = payload.passengers.filter((p) => p.berth === 'Side Upper').length;
    if (suCount > 1) {
      return `Only 1 passenger can have "Side Upper" as berth preference (IRCTC allows up to 1 per ticket). ${suCount} passengers are set to Side Upper - change all but one.`;
    }
    const lbCount = payload.passengers.filter((p) => p.berth === 'Lower').length;
    if (lbCount > 2) {
      return `Only 2 passengers can have "Lower" as berth preference (IRCTC allows up to 2 per ticket). ${lbCount} passengers are set to Lower - change all but two.`;
    }
    const mbCount = payload.passengers.filter((p) => p.berth === 'Middle').length;
    if (mbCount > 2) {
      return `Only 2 passengers can have "Middle" as berth preference (IRCTC allows up to 2 per ticket). ${mbCount} passengers are set to Middle - change all but two.`;
    }
    const ubCount = payload.passengers.filter((p) => p.berth === 'Upper').length;
    if (ubCount > 2) {
      return `Only 2 passengers can have "Upper" as berth preference (IRCTC allows up to 2 per ticket). ${ubCount} passengers are set to Upper - change all but two.`;
    }
    if (!payload.irctc_id) return 'Select an IRCTC ID.';
    if (!payload.mobile) return 'Mobile number is required.';
    if (!/^\d{10}$/.test(payload.mobile)) return 'Mobile number must be 10 digits.';
    if (/^(\d)\1{9}$/.test(payload.mobile)) return 'Enter a valid mobile number (not all same digits).';
    if (!/^[6-9]/.test(payload.mobile)) return 'Mobile number must start with 6, 7, 8 or 9.';
    if (!payload.bank_id) return 'Select a Bank / Gateway.';
    if (!payload.quota) return 'Quota is required.';
    if (payload.max_fare != null && (!Number.isFinite(payload.max_fare) || payload.max_fare <= 0)) {
      return 'Max fare must be a positive number.';
    }
    return null;
  }

  async function verifyTrainRoute(payload) {
    const f = payload.from_code;
    const t = payload.to_code;
    const num = String(payload.train_number || '').trim();
    if (!f || !t || !num) return true;
    let list;
    try {
      list = await window.api.trains.list(f, t);
    } catch (err) {
      console.warn('[route-check] lookup failed:', err?.message || err);
      return true;
    }
    const found = (list || []).find((item) => String(item.number).trim() === num);
    if (!found) {
      return confirm.ask(`Train ${num} doesn't appear to run ${f} → ${t}. Save anyway?`, 'Save anyway');
    }
    const actualFrom = String(found.fromCode || found.originCode || '').toUpperCase();
    const actualTo = String(found.toCode || found.destCode || '').toUpperCase();
    if ((!actualFrom || actualFrom === f) && (!actualTo || actualTo === t)) return true;
    const ok = await confirm.ask(
      `This train runs from ${actualFrom || f} to ${actualTo || t}, not ${f} → ${t}. Replace From/To with ${actualFrom || f} → ${actualTo || t}?`,
      'Replace & Save',
    );
    if (ok) {
      if (actualFrom && actualFrom !== f) {
        setFromCode(actualFrom);
        payload.from_code = actualFrom;
      }
      if (actualTo && actualTo !== t) {
        setToCode(actualTo);
        payload.to_code = actualTo;
      }
      return true;
    }
    return false;
  }

  function generateRandomMobile() {
    const lead = '6789'[Math.floor(Math.random() * 4)];
    let rest = '';
    for (let i = 0; i < 9; i++) rest += Math.floor(Math.random() * 10);
    let num = lead + rest;
    if (/^(\d)\1{9}$/.test(num)) {
      num = lead + (lead === '0' ? '1' : '0') + rest.slice(1);
    }
    setMobile(num);
  }

  async function handleCheckAvailability() {
    const trainNumber = parseTrainNumber(trainInput);
    const f = fromCode.trim().toUpperCase();
    const t = toCode.trim().toUpperCase();
    if (!trainNumber) {
      toast.show('Enter a train number first.', 'error');
      return;
    }
    if (!f || !t) {
      toast.show('Enter From and To stations.', 'error');
      return;
    }
    if (!travelClass) {
      toast.show('Select a class first.', 'error');
      return;
    }
    setCheckingAvl(true);
    setAvlResult(null);
    try {
      const { ok, byClass, fareByClass, error } = await window.api.trains.availability({
        trainNumber,
        from: f,
        to: t,
        journeyDate,
        classes: [travelClass],
        quota: quota || 'GN',
      });
      const label = ok && byClass ? byClass[travelClass] : null;
      setAvlResult(
        label
          ? { label, fare: fareByClass && fareByClass[travelClass] }
          : { error: error || 'No availability found - try again.' },
      );
    } catch (err) {
      setAvlResult({ error: err?.message || 'Availability check failed.' });
    } finally {
      setCheckingAvl(false);
    }
  }

  async function handleSave(andOpen = false) {
    const payload = buildPayload();
    const validationErr = validatePayload(payload);
    if (validationErr) {
      toast.show(validationErr, 'error');
      return;
    }
    setSaving(true);
    if (!(await verifyTrainRoute(payload))) {
      setSaving(false);
      return;
    }
    try {
      let id = editId;
      if (editId) {
        await window.api.tickets.update(editId, payload);
      } else {
        id = await window.api.tickets.create(payload);
      }
      window.api.newTicket.saved();
      if (andOpen && id) {
        try {
          window.api.tickets.open(id);
        } catch {}
      }
      toast.show(andOpen ? 'Saved — opening…' : 'Saved.', 'success');
      setTimeout(() => window.api.newTicket.closeMe(), 350);
    } catch (err) {
      toast.show(`Save failed: ${err?.message || err}`, 'error');
      setSaving(false);
    }
  }

  function openSearchModal() {
    if (!fromCode || !toCode) {
      toast.show('Enter From and To stations first.', 'error');
      return;
    }
    setShowSearchModal(true);
  }

  async function handlePickFromModal({ trainLabel, klass, quota: pickedQuota, displayedFrom, displayedTo }) {
    setTrainInput(trainLabel);
    if (klass) setTravelClass(klass);
    if (pickedQuota) setQuota(pickedQuota);
    setShowSearchModal(false);
    toast.show(`Picked ${trainLabel} - ${klass}`, 'success');
    const curFrom = String(fromCode || '').toUpperCase();
    const curTo = String(toCode || '').toUpperCase();
    const newFrom = String(displayedFrom || '').toUpperCase();
    const newTo = String(displayedTo || '').toUpperCase();
    if (newTo && curTo && newTo !== curTo) {
      setToCode(newTo);
      toast.show(`To: ${newTo}`, 'info');
    }
    if (newFrom && curFrom && newFrom !== curFrom) {
      setFromCode(newFrom);
      toast.show(`From: ${newFrom}`, 'info');
    }
  }

  return (
    <div className="nt-shell">
      <header className="nt-header drag-region">
        <div className="window-brand no-drag">
          <img src="./assets/img/logo.png" alt="Bingo" />
        </div>
        <div className="nt-title-pill no-drag">
          <span className="material-icons">{editId ? 'edit' : 'add'}</span>
          {title}
        </div>
        <button className="nt-close no-drag" title="Close" onClick={() => window.api.newTicket.closeMe()}>
          <span className="material-icons">close</span>
        </button>
      </header>
      <div className="nt-body">
        <div className="nt-row nt-row-search">
          <div className="field nt-field-ac">
            <label>From</label>
            <StationAutocomplete value={fromCode} onChange={setFromCode} placeholder="Code or station name" />
          </div>
          <button
            type="button"
            className="nt-swap-btn"
            title="Swap From and To"
            aria-label="Swap From and To"
            onClick={() => {
              const prevFrom = fromCode;
              setFromCode(toCode);
              setToCode(prevFrom);
            }}
          >
            <span className="material-icons">swap_horiz</span>
          </button>
          <div className="field nt-field-ac">
            <label>To</label>
            <StationAutocomplete value={toCode} onChange={setToCode} placeholder="Code or station name" />
          </div>
          <div className="field">
            <label>Date</label>
            <input
              type="date"
              className="bingo-input"
              value={journeyDate}
              min={todayISO()}
              onChange={(e) => setJourneyDate(e.target.value)}
            />
          </div>
          <div className="field">
            <label>&nbsp;</label>
            <button className="btn btn-primary nt-search" onClick={openSearchModal}>
              <span className="material-icons">search</span>
              Search
            </button>
          </div>
        </div>
        <div className="nt-row nt-row-train">
          <div className="field nt-field-grow nt-train-field">
            <label>Train</label>
            <input
              className="bingo-input"
              placeholder="Type a train number or name"
              autoComplete="off"
              value={trainInput}
              onChange={(e) => {
                const val = e.target.value;
                setTrainInput(val);
                setTrainSuggestIdx(-1);
                if (trainSuggestTimer.current) clearTimeout(trainSuggestTimer.current);
                if (val.trim().length < 2) {
                  setTrainSuggestions([]);
                  setShowTrainSuggest(false);
                  return;
                }
                trainSuggestTimer.current = setTimeout(async () => {
                  try {
                    const list = await window.api.trains.catalogSearch(val);
                    setTrainSuggestions(list || []);
                    setShowTrainSuggest((list || []).length > 0);
                  } catch {
                    setTrainSuggestions([]);
                    setShowTrainSuggest(false);
                  }
                }, 200);
              }}
              onFocus={() => {
                if (trainSuggestions.length) setShowTrainSuggest(true);
              }}
              onBlur={() => {
                setTimeout(() => setShowTrainSuggest(false), 150);
              }}
              onKeyDown={(e) => {
                if (!showTrainSuggest || !trainSuggestions.length) return;
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setTrainSuggestIdx((i) => Math.min(i + 1, trainSuggestions.length - 1));
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setTrainSuggestIdx((i) => Math.max(i - 1, 0));
                } else if (e.key === 'Enter' && trainSuggestIdx >= 0) {
                  e.preventDefault();
                  setTrainInput(trainSuggestions[trainSuggestIdx].label);
                  setShowTrainSuggest(false);
                } else if (e.key === 'Escape') {
                  setShowTrainSuggest(false);
                }
              }}
            />
            {showTrainSuggest && trainSuggestions.length > 0 && (
              <ul className="nt-train-suggest" role="listbox">
                {trainSuggestions.map((t, idx) => (
                  <li
                    role="option"
                    aria-selected={idx === trainSuggestIdx}
                    className={`nt-train-suggest-item${idx === trainSuggestIdx ? ' is-active' : ''}`}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setTrainInput(t.label);
                      setShowTrainSuggest(false);
                    }}
                    key={`${t.number}_${idx}`}
                  >
                    <span className="nt-train-suggest-num">{t.number}</span>
                    <span className="nt-train-suggest-name">{t.name}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="field">
            <label>Class</label>
            <select className="bingo-input" value={travelClass} onChange={(e) => setTravelClass(e.target.value)}>
              {CLASS_OPTIONS.map((c) => (
                <option value={c.v} key={c.v}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Quota</label>
            <select className="bingo-input" value={quota} onChange={(e) => setQuota(e.target.value)}>
              {QUOTA_OPTIONS.map((q) => (
                <option value={q.v} key={q.v}>
                  {q.label}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>&nbsp;</label>
            <button
              type="button"
              className={`nt-avl-btn${avlState ? ` nt-avl-btn--${avlState}` : ''}`}
              disabled={checkingAvl}
              onClick={handleCheckAvailability}
              title={
                checkingAvl
                  ? 'Checking availability...'
                  : avlResult?.error
                    ? `${avlResult.error} - click to retry`
                    : avlResult
                      ? `${travelClass}: ${avlResult.label}${avlResult.fare ? ` · ₹${avlResult.fare}` : ''} - click to refresh`
                      : 'Check live seat availability for this train, class, quota and date'
              }
            >
              {checkingAvl ? (
                <Fragment>
                  <span className="material-icons">sync</span>
                  Checking...
                </Fragment>
              ) : avlResult?.error ? (
                <Fragment>
                  <span className="material-icons">error_outline</span>
                  Failed
                </Fragment>
              ) : avlResult ? (
                <span className="nt-avl-btn-label">{avlResult.label}</span>
              ) : (
                <Fragment>
                  <span className="material-icons">event_seat</span>
                  Availability
                </Fragment>
              )}
            </button>
          </div>
        </div>
        <section className="nt-section">
          <header className="nt-section-head">
            <span className="material-icons">people_outline</span>
            Passenger Information <span className="nt-section-hint">(Max {maxPassengersForQuota(quota)})</span>
          </header>
          <div className="nt-pax-grid">
            <div className="nt-pax-head">
              <div>S.No</div>
              <div>Full Name</div>
              <div>Age</div>
              <div>Gender</div>
              <div>Berth Pref</div>
              <div>Food</div>
              <div />
            </div>
            {passengers.map((pax, idx) => (
              <Fragment key={idx}>
                <div className="nt-pax-row">
                  <div className="nt-pax-sno">{idx + 1}</div>
                  <input
                    className="bingo-input"
                    placeholder="Enter full name"
                    value={pax.name}
                    maxLength={16}
                    onChange={(e) =>
                      updatePassenger(idx, {
                        name: e.target.value.replace(/[^A-Za-z ]/g, '').slice(0, 16),
                      })
                    }
                  />
                  <input
                    className="bingo-input"
                    type="number"
                    min={1}
                    max={125}
                    placeholder="Age"
                    value={pax.age}
                    onChange={(e) => updatePassenger(idx, { age: e.target.value })}
                  />
                  <select
                    className="bingo-input"
                    value={pax.gender}
                    onChange={(e) => updatePassenger(idx, { gender: e.target.value })}
                  >
                    <option value="M">Male</option>
                    <option value="F">Female</option>
                    <option value="T">Transgender</option>
                  </select>
                  <select
                    className="bingo-input"
                    value={pax.berth}
                    onChange={(e) => updatePassenger(idx, { berth: e.target.value })}
                  >
                    {berthsForClass(travelClass).map((b) => (
                      <option value={b} key={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                  <select
                    className="bingo-input"
                    value={pax.food}
                    onChange={(e) => updatePassenger(idx, { food: e.target.value })}
                  >
                    {FOOD_OPTIONS.map((f) => (
                      <option value={f} key={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="pax-remove"
                    title="Remove passenger"
                    disabled={passengers.length <= MIN_PAX}
                    onClick={() => removePassenger(idx)}
                  >
                    <span className="material-icons">close</span>
                  </button>
                </div>
                {isChildBerthEligibleAge(pax.age) && (
                  <div className="nt-child-berth-wrap">
                    <label className="nt-child-berth">
                      <input
                        type="checkbox"
                        checked={pax.childBerth !== false}
                        onChange={(e) => updatePassenger(idx, { childBerth: e.target.checked })}
                      />
                      Opt Child Berth <span className="nt-child-berth-hint">(child 5-11)</span>
                    </label>
                    {pax.childBerth === false && (
                      <div className="nt-child-berth-note">
                        No berth will be allotted for child and half of the adult fare will be charged.
                      </div>
                    )}
                  </div>
                )}
              </Fragment>
            ))}
          </div>
          {passengers.length < maxPassengersForQuota(quota) && (
            <button type="button" className="nt-add-pax" onClick={addPassenger}>
              <span className="material-icons">add</span>
              Add passenger
            </button>
          )}
        </section>
        <section className="nt-section">
          <header className="nt-section-head">
            <span className="material-icons">tune</span>
            Contact <span className="nt-dot">•</span> Bank <span className="nt-dot">•</span> Options
          </header>
          <div className="nt-row">
            <div className="field">
              <label>IRCTC ID</label>
              <select className="bingo-input" value={irctcId} onChange={(e) => setIrctcId(e.target.value)}>
                <option value="">- Select -</option>
                {irctcAccounts.map((acc) => (
                  <option value={acc.id} key={acc.id}>
                    {acc.username}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Mobile (+91)</label>
              <div className="nt-mobile-row">
                <input
                  className="bingo-input"
                  maxLength={10}
                  placeholder="9876543210"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                />
                <button
                  type="button"
                  className="nt-gen-btn"
                  onClick={generateRandomMobile}
                  title="Generate random mobile number"
                  aria-label="Generate random mobile number"
                >
                  <span className="material-icons">casino</span>
                </button>
              </div>
            </div>
            <div className="field">
              <label>Max PT Fare</label>
              <input
                type="number"
                className="bingo-input"
                placeholder="Max PT Fare"
                value={maxFare}
                onChange={(e) => setMaxFare(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Bank / Gateway</label>
              <select className="bingo-input" value={bankId} onChange={(e) => setBankId(e.target.value)}>
                <option value="">- Select -</option>
                {banks.map((b) => (
                  <option value={b.id} key={b.id}>
                    {bankLabel(b)}
                  </option>
                ))}
              </select>
            </div>
            <label className="nt-toggle nt-row-toggle">
              <span className="nt-toggle-label">Auto Upgradation</span>
              <input type="checkbox" checked={autoUpgrade} onChange={(e) => setAutoUpgrade(e.target.checked)} />
              <span className="nt-toggle-track" />
            </label>
            <label className="nt-toggle nt-row-toggle">
              <span className="nt-toggle-label">Fill captcha manually</span>
              <input type="checkbox" checked={manualCaptcha} onChange={(e) => setManualCaptcha(e.target.checked)} />
              <span className="nt-toggle-track" />
            </label>
            <div className="field nt-alt-field">
              <label>Alternate Bank / Gateway</label>
              <button
                type="button"
                className="bingo-input nt-alt-trigger"
                disabled={!bankId || !alternateBankOptions.length}
                onClick={() => setShowAltMenu((v) => !v)}
                title="No longer used for gateway fallback - every ticket auto-falls back through all 4 gateways (iPay, Paytm, Razorpay, PhonePe) in a fixed order regardless of this selection"
              >
                <span className={altBankIds.length ? '' : 'nt-alt-placeholder'}>
                  {bankId
                    ? alternateBankOptions.length
                      ? altBankIds.length
                        ? altBankIds
                            .map((id) => bankLabel(banks.find((b) => String(b.id) === String(id)) || {}))
                            .join(', ')
                        : '- Select -'
                      : '- No other gateway available -'
                    : '- Select a Bank / Gateway first -'}
                </span>
                <span className="material-icons nt-alt-caret">
                  {showAltMenu ? 'arrow_drop_up' : 'arrow_drop_down'}
                </span>
              </button>
              {showAltMenu && !!alternateBankOptions.length && (
                <div className="nt-alt-menu">
                  {alternateBankOptions.map((b) => {
                    const checked = altBankIds.some((id) => String(id) === String(b.id));
                    return (
                      <label className="nt-alt-item" key={b.id}>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setAltBankIds((prev) =>
                              checked ? prev.filter((id) => String(id) !== String(b.id)) : [...prev, String(b.id)],
                            )
                          }
                        />
                        <span>{bankLabel(b)}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
          <div className="nt-toggles">
            <YesNoToggle label="Travel Insurance" value={insurance} onChange={setInsurance} />
            <YesNoToggle label="Food" value={foodEnabled} onChange={setFoodEnabled} />
            <label className="nt-toggle nt-toggle--wide">
              <span className="nt-toggle-label">Book only if confirmed berths available</span>
              <input type="checkbox" checked={bookOnlyIfCnf} onChange={(e) => setBookOnlyIfCnf(e.target.checked)} />
              <span className="nt-toggle-track" />
            </label>
          </div>
        </section>
      </div>
      <footer className="nt-footer no-drag">
        <div className="field">
          <label>Ticket_name</label>
          <input
            className="bingo-input"
            placeholder="e.g. bwn_kan_skhan"
            value={ticketName}
            onChange={handleTicketNameChange}
          />
        </div>
        <div className="field">
          <label>IP</label>
          <select className="bingo-input" value={proxyId} onChange={(e) => setProxyId(e.target.value)}>
            <option value="">Home IP</option>
            {proxies.map((p) => (
              <option value={p.id} key={p.id}>
                {p.label || p.host}
              </option>
            ))}
          </select>
        </div>
        <button className="btn btn-danger nt-footer-btn" onClick={() => window.api.newTicket.closeMe()}>
          Cancel
        </button>
        <button className="btn btn-primary nt-footer-btn" disabled={saving} onClick={() => handleSave(false)}>
          <span className="material-icons">save</span>
          SAVE
        </button>
        <button
          className="btn btn-primary nt-footer-btn"
          disabled={saving}
          onClick={() => handleSave(true)}
          title="Save and open this ticket's booking window"
        >
          <span className="material-icons">open_in_new</span>
          SAVE &amp; OPEN
        </button>
      </footer>
      {showSearchModal && (
        <TrainSearchModal
          from={fromCode.trim().toUpperCase()}
          to={toCode.trim().toUpperCase()}
          date={journeyDate}
          initialQuota={quota}
          onPick={handlePickFromModal}
          onClose={() => setShowSearchModal(false)}
        />
      )}
      {confirm.element}
      {toast.element}
    </div>
  );
}
