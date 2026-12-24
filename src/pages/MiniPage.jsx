/**
 * Reconstructed Mini Booking Window page for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/mini-DgjoUSrK.js (lines 4198-5904)
 */

import React, { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChromeColorIcon,
  ChromeOutlineIcon,
  CometColorIcon,
  CometOutlineIcon,
  MethodIcon,
  OperaGxColorIcon,
} from '../components/BrowserIcons.jsx';
import BookedCard from '../components/BookedCard.jsx';
import { useToast } from '../components/Toast.jsx';
import { buildWatermarkDataUrl, formatIstTimestamp } from '../shared/utils.js';
import {
  APP_METHOD_HINTS as Sn,
  BOOKING_WINDOW_NOTICE as Dn,
  BROWSER_DISPLAY_NAMES as Tn,
  EXTRA_METHOD_HINTS as wn,
  EXTRA_METHOD_KEYS as Cn,
  FREECHARGE_VIA_LABELS as Bn,
  METHOD_TO_ICON_KEY as En,
  MINI_CLASSES as jn,
  MINI_METHODS as yn,
  MINI_QUOTAS as An,
  SLOT_ACCENTS as Mn,
  TERMINAL_OR_ACTIVE_STATUSES as vn,
  TOKEN_METHOD_KEYS as xn,
  WEB_METHOD_KEYS as bn,
  classifyMiniAvlStatus as Rn,
  flushSessionRecording as cn,
  formatClockNow as Pn,
  formatElapsedMs as Fn,
  formatMiniBankLabel as zn,
  formatRelativeAge as kn,
  freechargeDisplayPhone as Wn,
  freechargeEffectiveGateway as qn,
  freechargeViaGateway as Un,
  isBookingWindowOpenIST as On,
  isFreechargeBank as Hn,
  maskMobileInLog as Ln,
  maskSecretDigits as Gn,
  maskUsername as In,
  normalizeGatewayKey as Kn,
  openingTimestampForTicket as _n,
  startSessionRecording as sn,
  stopSessionRecording as J,
} from '../shared/miniHelpers.js';

export default function MiniPage() {
  let [ij, iz] = useState(null);
  let [iI, ib] = useState(1);
  let [id, iU] = useState("");
  let iY = useRef("");
  useEffect(() => {
    iY.current = id;
  }, [id]);
  let iM = useRef(1);
  useEffect(() => {
    iM.current = iI;
  }, [iI]);
  let iP = useRef(null);
  useEffect(() => {
    iP.current = ij?.id ?? null;
  }, [ij?.id]);
  let [ih, iH] = useState(false);
  let [is, iL] = useState(false);
  let [il, iB] = useState(false);
  let [iE, io] = useState(false);
  let [ic, iQ] = useState(false);
  let [iD, iw] = useState("");
  let [iG, ik] = useState("GN");
  let [iX, iv] = useState("");
  let [iT, iV] = useState(null);
  let [ia, iq] = useState(false);
  let [iC, iJ] = useState(false);
  let iF = useRef(false);
  let [iN, iR] = useState(false);
  let ig = useRef(false);
  let [iK, iy] = useState(false);
  let ix = useRef(false);
  let [iZ, iA] = useState(false);
  let iO = useRef(false);
  let [im, iW] = useState(false);
  let iu = useRef(null);
  let iS = useRef(null);
  useEffect(() => {
    if (!im) {
      return;
    }
    let b7 = (bi, bj) => !!bi && !!bi.contains(bj);
    let b8 = bi => {
      if (!b7(iu.current, bi.target) && !b7(iS.current, bi.target)) {
        iW(false);
      }
    };
    let b9 = bi => {
      if (bi.key === "Escape") {
        iW(false);
      }
    };
    document.addEventListener("mousedown", b8);
    document.addEventListener("keydown", b9);
    return () => {
      document.removeEventListener("mousedown", b8);
      document.removeEventListener("keydown", b9);
    };
  }, [im]);
  let [ip, j0] = useState(false);
  let j1 = useRef(null);
  let j2 = useRef(null);
  useEffect(() => {
    if (!ip) {
      return;
    }
    let b7 = (bi, bj) => !!bi && !!bi.contains(bj);
    let b8 = bi => {
      if (!b7(j1.current, bi.target) && !b7(j2.current, bi.target)) {
        j0(false);
      }
    };
    let b9 = bi => {
      if (bi.key === "Escape") {
        j0(false);
      }
    };
    document.addEventListener("mousedown", b8);
    document.addEventListener("keydown", b9);
    return () => {
      document.removeEventListener("mousedown", b8);
      document.removeEventListener("keydown", b9);
    };
  }, [ip]);
  let [j3, j4] = useState(false);
  let j5 = useRef(null);
  let j6 = useRef(null);
  useEffect(() => {
    if (!j3) {
      return;
    }
    let b7 = (bi, bj) => !!bi && !!bi.contains(bj);
    let b8 = bi => {
      if (!b7(j5.current, bi.target) && !b7(j6.current, bi.target)) {
        j4(false);
      }
    };
    let b9 = bi => {
      if (bi.key === "Escape") {
        j4(false);
      }
    };
    document.addEventListener("mousedown", b8);
    document.addEventListener("keydown", b9);
    return () => {
      document.removeEventListener("mousedown", b8);
      document.removeEventListener("keydown", b9);
    };
  }, [j3]);
  let j7 = useRef(false);
  let [j8, j9] = useState(null);
  let [ji, jj] = useState(null);
  let jz = useRef(false);
  let jI = useRef(false);
  let [jb, jd] = useState(false);
  let jU = () => {
    jz.current = false;
    jd(false);
    jV(null);
  };
  let [jY, jM] = useState(null);
  let [jP, jh] = useState(null);
  let [jH, js] = useState(null);
  let [jL, jl] = useState(null);
  let [, jB] = useState(0);
  let [jE, jo] = useState(null);
  let [jc, jQ] = useState(false);
  let [jD, jw] = useState(false);
  let [jG, jk] = useState(false);
  let [jX, jv] = useState(false);
  let [jT, jV] = useState(null);
  let [ja, jq] = useState(null);
  let [jC, jJ] = useState(null);
  let [jF, jN] = useState([]);
  let [jR, jg] = useState([]);
  let [jK, jy] = useState([]);
  let [jx, jZ] = useState(null);
  let [jA, jO] = useState(false);
  let [jf, jm] = useState(false);
  let [jW, ju] = useState(null);
  let [jS, jp] = useState(false);
  let z0 = [];
  let [z1, z2] = useState(false);
  let [z3, z4] = useState(false);
  let z5 = z3;
  useEffect(() => {
    if (!z3 && z1 && !jb) {
      z2(false);
    }
  }, [z3, z1, jb]);
  let z6 = b7 => b7 === "direct_app" || b7 === "app_backend" || b7 === "app_android" || b7 === "app_lite" || b7 === "railone" ? "app" : b7;
  let z7 = yn.filter(b7 => !z0.includes(z6(b7.key)) && (!z1 || b7.key === "web" || b7.key === "web3" || b7.key === "nb") && (b7.key === "web" && z1 || b7.key === "nb" && Array.isArray(jx) && jx.includes("nb") || b7.key === "app_backend" && true || b7.key === "app_lite" && Array.isArray(jx) && jx.includes("app_lite") || b7.key === "railone" && Array.isArray(jx) && jx.includes("railone") || b7.key === "app_android" && false || !Cn.has(b7.key) && b7.key !== "app_lite" && b7.key !== "railone" && (!Array.isArray(jx) || jx.includes(b7.key)) || !Cn.has(b7.key) && b7.key !== "app_lite" && b7.key !== "railone" && jf && Array.isArray(jW) && jW.includes(b7.key)));
  let z8 = b7 => b7 !== "disha" && jf && Array.isArray(jW) && !jW.includes(b7);
  let [z9, zi] = useState(null);
  let zj = b7 => !Array.isArray(z9) || z9.includes(Kn(b7));
  let zz = b7 => Hn(b7) ? zj(qn(b7)) : zj(b7?.gateway);
  let [zI, zb] = useState("");
  let [zd, zU] = useState(false);
  let [zY, zM] = useState(false);
  let [zP, zh] = useState(false);
  let [zH, zs] = useState(false);
  let [zL, zl] = useState(false);
  let [zB, zE] = useState(false);
  let [zo, zc] = useState({
    msg: "Loading...",
    kind: ""
  });
  let [zQ, zD] = useState(Pn());
  let [zw, zG] = useState(null);
  let [zk, zX] = useState(false);
  let [zv, zT] = useState(false);
  let [zV, za] = useState("");
  let [zq, zC] = useState(() => new Set());
  let [zJ, zF] = useState(false);
  let [zN, zR] = useState(null);
  let [zg, zK] = useState("");
  let [zy, zx] = useState(false);
  let [zZ, zA] = useState(0);
  let [, zO] = useState(0);
  let [zf, zm] = useState(false);
  let [zW, zu] = useState(null);
  let [zS, zp] = useState(null);
  let [I0, I1] = useState(null);
  let [I2, I3] = useState(null);
  let [I4, I5] = useState(null);
  let [I6, I7] = useState(null);
  let [I8, I9] = useState("");
  let [Ii, Ij] = useState("");
  let [Iz, II] = useState(null);
  let [Ib, Id] = useState(null);
  let [IU, IY] = useState("");
  let [IM, IP] = useState(0);
  useEffect(() => {
    if (!Ib) {
      return;
    }
    let b7 = () => IP(Math.max(0, Math.ceil((Ib.expiresAt - Date.now()) / 1000)));
    b7();
    let b8 = setInterval(b7, 500);
    return () => clearInterval(b8);
  }, [Ib]);
  let [Ih, IH] = useState(null);
  let [Is, IL] = useState(false);
  let [Il, IB] = useState(0);
  let [IE, Io] = useState(null);
  let [Ic, IQ] = useState(null);
  let ID = useToast();
  function Iw(b7) {
    if (!b7) {
      return;
    }
    iz(b7);
    let b8 = b7.slot || 1;
    ib(b8);
    if (b8 === 1 && b7.irctc_id != null) {
      iU(String(b7.irctc_id));
    }
    if (b7.bank_id != null) {
      iw(String(b7.bank_id));
    }
    if (b7.quota) {
      ik(b7.quota);
    }
    if (b7.travel_class) {
      iv(b7.travel_class);
    }
    if (b7.proxy_id != null) {
      zb(String(b7.proxy_id));
    }
  }
  let IG = (b7, b8) => {
    if (!ij?.id) {
      return;
    }
    let b9 = b8 === "" ? null : b7 === "quota" || b7 === "travel_class" ? b8 : Number(b8);
    try {
      window.api.tickets.update(ij.id, {
        [b7]: b9
      });
    } catch {}
  };
  useEffect(() => {
    let b7 = false;
    let b8 = bi => {
      if (!b7) {
        jZ(Array.isArray(bi?.methods) ? bi.methods : null);
        jO(!!bi?.nb_development || false);
        zi(Array.isArray(bi?.payment_gateways) ? bi.payment_gateways : null);
        jm(!!bi?.is_demo);
        ju(Array.isArray(bi?.demo_methods) ? bi.demo_methods : null);
        jp(!!bi?.allow_anytime);
        z4(!!bi?.fast_mode);
      }
    };
    window.api.settings?.get().then(b8).catch(() => {});
    let b9 = window.api.settings?.onChanged?.(b8);
    return () => {
      b7 = true;
      if (b9) {
        b9();
      }
    };
  }, []);
  useEffect(() => {
    let b7 = true;
    let b8 = async () => {
      let bi;
      try {
        bi = await window.api.dailyPass.status();
      } catch {
        bi = null;
      }
      if (b7) {
        if (bi && bi.paid) {
          IL(true);
          IB(Number(bi.data && bi.data.validUntilUnix) || 0);
        } else {
          IL(false);
          IB(0);
        }
      }
    };
    b8();
    let b9 = window.api.dailyPass.onChanged ? window.api.dailyPass.onChanged(b8) : null;
    return () => {
      b7 = false;
      if (b9) {
        b9();
      }
    };
  }, []);
  let Ik = 10000;
  let IX = useRef(0);
  let Iv = useRef(null);
  let [IT, IV] = useState(0);
  let Ia = () => {
    IX.current = Date.now() + Ik;
    IV(Math.ceil(Ik / 1000));
    if (Iv.current) {
      clearInterval(Iv.current);
    }
    Iv.current = setInterval(() => {
      let b7 = Math.ceil((IX.current - Date.now()) / 1000);
      if (b7 <= 0) {
        clearInterval(Iv.current);
        Iv.current = null;
        IV(0);
      } else {
        IV(b7);
      }
    }, 500);
  };
  useEffect(() => () => {
    if (Iv.current) {
      clearInterval(Iv.current);
    }
  }, []);
  let Iq = async () => {
    if (Date.now() < IX.current) {
      return Is;
    }
    let b7;
    try {
      b7 = await window.api.dailyPass.status();
    } catch {
      b7 = null;
    }
    let b8 = !!b7 && !!b7.paid;
    IL(b8);
    IB(b8 && Number(b7.data && b7.data.validUntilUnix) || 0);
    if (!b8) {
      Ia();
    }
    return b8;
  };
  useEffect(() => {
    if (!jX) {
      return;
    }
    let b7 = true;
    window.api.web6?.browserInfo?.().then(b8 => {
      if (b7) {
        jq(b8 || {});
      }
    }).catch(() => {});
    return () => {
      b7 = false;
    };
  }, [jX]);
  let IC = async (b7, b8) => {
    if (ja && ja[b7] === false) {
      try {
        await window.api.web6.download(b7);
      } catch {}
      ID.show(b8 + " isn't installed - opening the download page");
      return;
    }
    jv(null);
    jV(b7);
    Ig("web6", {
      browserChoice: b7
    });
  };
  useEffect(() => {
    let b7 = false;
    (async () => {
      let [b8, b9, bi, bj] = await Promise.all([window.api.mini.getTicket(), window.api.irctc.listActive(), window.api.banks.listActive(), window.api.proxies.active()]);
      if (!b7) {
        jN(b9 || []);
        jg(bi || []);
        jy(bj || []);
        if (!b8) {
          zc({
            msg: "No ticket data",
            kind: "error"
          });
          return;
        }
        Iw(b8);
        zc({
          msg: "Ready · Standby",
          kind: "ready"
        });
      }
    })();
    return () => {
      b7 = true;
    };
  }, []);
  useEffect(() => {
    let b7 = window.api.tickets.onChanged(async () => {
      let b8 = await window.api.mini.getTicket();
      if (b8) {
        Iw(b8);
      }
    });
    return () => b7?.();
  }, []);
  useEffect(() => {
    let b7 = window.api.irctc.onChanged(async () => {
      let bi = (await window.api.irctc.listActive()) || [];
      jN(bi);
      let bj = iY.current;
      if (bj && !bi.some(bz => String(bz.id) === String(bj)) && (iU(""), iM.current === 1 && iP.current)) {
        try {
          window.api.tickets.update(iP.current, {
            irctc_id: null
          });
        } catch {}
      }
    });
    let b8 = window.api.banks.onChanged(async () => {
      jg((await window.api.banks.listActive()) || []);
    });
    let b9 = window.api.proxies.onChanged(async () => {
      jy((await window.api.proxies.active()) || []);
    });
    return () => {
      b7?.();
      b8?.();
      b9?.();
    };
  }, []);
  useEffect(() => {
    let b7 = setInterval(() => zD(Pn()), 1000);
    return () => clearInterval(b7);
  }, []);
  useEffect(() => {
    if (!jL) {
      return;
    }
    let b7 = setInterval(() => {
      if (Date.now() >= jL) {
        jl(null);
      } else {
        jB(b8 => b8 + 1);
      }
    }, 33);
    return () => clearInterval(b7);
  }, [jL]);
  useEffect(() => {
    if (!jP) {
      return;
    }
    let b7 = setInterval(() => {
      if (Date.now() >= jP) {
        jh(null);
      } else {
        jB(b8 => b8 + 1);
      }
    }, 33);
    return () => clearInterval(b7);
  }, [jP]);
  let [, IJ] = useState(0);
  useEffect(() => {
    if (!Ih || !Ih.qrExpiresMs) {
      return;
    }
    let b7 = setInterval(() => {
      if (Date.now() >= Ih.qrExpiresMs) {
        try {
          window.api.booking.cancelQr({
            sessionKey: ij?.id + "_" + iI
          });
        } catch {}
        IH(null);
      } else {
        IJ(b8 => b8 + 1);
      }
    }, 1000);
    return () => clearInterval(b7);
  }, [Ih?.qrExpiresMs]);
  useEffect(() => {
    if (!zy) {
      return;
    }
    let b7 = setInterval(() => zO(b8 => b8 + 1), 1000);
    return () => clearInterval(b7);
  }, [zy]);
  useEffect(() => {
    let b7 = window.api.mini.onPreviewGateway?.(b8 => {
      I9("");
      Ij(Array.isArray(b8.upiOptions) && b8.upiOptions[0] && b8.upiOptions[0].vpa || "");
      I7(b9 => b9 ? null : {
        msg: "",
        failedLabel: "IRCTC iPay QR",
        amount: 31.8,
        upiOptions: Array.isArray(b8.upiOptions) ? b8.upiOptions : []
      });
    });
    return () => {
      try {
        if (b7) {
          b7();
        }
      } catch {}
    };
  }, []);
  useEffect(() => window.api.mini.onPreviewBooked(() => {
    IQ(b7 => b7 ? null : {
      pnr: "8505123456",
      booking: {
        trainNumber: "13052",
        trainName: "NETAJI EXPRESS"
      },
      amount: "31.80",
      method: "app",
      railone: true,
      paymentMethod: "RailOneUPI",
      bookedAt: new Date().toISOString(),
      ptr: true,
      preview: true
    });
  }), []);
  useEffect(() => {
    let b7 = window.api.mini.onSibling(({
      open: b8,
      siblingIrctcId: b9
    }) => {
      zT(!!b8);
      za(b8 && b9 != null ? String(b9) : "");
      if (b8) {
        zF(true);
      }
    });
    return () => b7?.();
  }, []);
  useEffect(() => {
    let b7 = window.api.mini.onAccountsInUse?.(({
      inUse: b8
    }) => {
      zC(new Set((b8 || []).map(String)));
    });
    return () => b7?.();
  }, []);
  useEffect(() => {
    if (ij?.id) {
      try {
        window.api.mini.setIrctc(ij.id, iI, id ? Number(id) : null);
      } catch {}
    }
  }, [ij?.id, iI, id]);
  let IF = useRef(null);
  let IN = useRef(false);
  useEffect(() => {
    IF.current &&= (clearTimeout(IF.current), null);
    IN.current = false;
    if (!jb || ij?.id == null) {
      return;
    }
    let b7 = ij.id + "_" + iI;
    let b8 = null;
    try {
      b8 = _n(ij);
    } catch {}
    if (b8 == null) {
      sn(b7);
      return;
    }
    let b9 = b8 - 30000 - Date.now();
    if (b9 <= 0) {
      IN.current = true;
      return;
    }
    IF.current = setTimeout(() => sn(b7), b9);
  }, [jb, ij?.id, iI]);
  useEffect(() => () => {
    if (IF.current) {
      clearTimeout(IF.current);
    }
    cn({
      booked: false,
      outcome: "window-closed"
    });
  }, []);
  useEffect(() => {
    if (iI > 1) {
      zF(true);
    }
  }, [iI]);
  useEffect(() => {
    if (!ij) {
      return;
    }
    let b7 = ij.id + "_" + iI;
    let b8 = {
      "awaiting-extension": "",
      "awaiting-cookies": "",
      "cookies-received": "success",
      "web2-warmup-mode": "",
      "web2-warmup-captured": "success",
      "web2-warmup-saved": "success",
      "web2-warmup-invalidated": "error",
      warmed: "",
      launching: "",
      ready: "ready",
      capturing: "",
      captured: "success",
      "waiting-trains": "",
      searching: "",
      "train-not-found": "error",
      "fetching-fare": "",
      "fare-result": "success",
      "boarding-check": "",
      "boarding-invalid": "error",
      "submitting-passengers": "",
      "confirm-max-fare": "",
      "confirm-wl": "error",
      "gateway-switch": "error",
      "confirm-station-switch": "",
      "confirm-date-switch": "error",
      "avl-update": "",
      "captcha-required": "",
      "captcha-solving": "",
      "captcha-fallback-manual": "",
      "submitting-captcha": "",
      "addon-result": "success",
      "payment-init": "",
      "payment-redirecting": "",
      "phonepe-exchange": "",
      "phonepe-key": "",
      "phonepe-details": "",
      "qr-ready": "success",
      "payment-completed": "success",
      "bank-response": "pulse",
      "fetching-pnr": "pulse",
      booked: "success",
      aborted: "error",
      closed: "ready",
      "already-running": "",
      error: "error"
    };
    let b9 = window.api.booking.onEvent(bi => {
      if (bi.sessionKey !== b7 || jI.current && !["payment-completed", "fetching-pnr", "booked", "error", "aborted", "closed"].includes(bi.type)) {
        return;
      }
      if (IN.current && vn.has(bi.type)) {
        IN.current = false;
        sn(b7);
      }
      if (bi.type === "web1-fallback") {
        jJ({
          nextTokenId: bi.nextTokenId,
          remaining: bi.remaining
        });
        return;
      }
      if (bi.type === "manual-login-ready") {
        io(true);
        return;
      }
      let bj = b8[bi.type] ?? "";
      if (bi.flash) {
        bj = "pulse";
      }
      let bz = IK(iT);
      if (bi.type === "closed") {
        zc({
          msg: "Ready · Standby",
          kind: bj
        });
      } else if (bi.msg != null && bi.msg !== "") {
        zc({
          msg: bz + " · " + bi.msg,
          kind: bj
        });
      }
      if (bi.type === "ready" && bi.flash) {
        iH(true);
        iB(!!bi.waitForDone);
        io(false);
        iQ(false);
      } else if (["captured", "searching", "fetching-fare", "fare-result", "boarding-check", "submitting-passengers", "qr-ready", "booked", "aborted", "error", "closed", "launching"].includes(bi.type)) {
        iH(false);
      }
      if (bi.type === "captured") {
        let bI = String(bi.msg || "");
        if (/blocked|retry|again|expired|unable|high.?load|throttl|denied|not completed|fail/i.test(bI)) {
          js("retry");
        } else if (/logging in|login via|signing in/i.test(bI)) {
          js("in");
        } else {
          js("done");
        }
      } else if (bi.type === "searching" || bi.type === "fetching-fare" || bi.type === "fare-result" || bi.type === "boarding-check" || bi.type === "submitting-passengers" || bi.type === "avl-update" || bi.type === "addon-result" || bi.type === "payment-init" || bi.type === "qr-ready" || bi.type === "booked") {
        js("done");
      } else if (bi.type === "launching" || bi.type === "ready" || bi.type === "closed" || bi.type === "aborted" || bi.type === "error") {
        js(null);
      }
      if (bi.type === "waiting-trains" && typeof bi.targetMs == "number") {
        jh(bi.targetMs);
      } else if (bi.type === "searching" || bi.type === "fare-result" || bi.type === "matched" || bi.type === "booked" || bi.type === "error" || bi.type === "aborted" || bi.type === "closed") {
        jh(null);
      }
      if (bi.type === "submitting-passengers" && bi.paxWait && typeof bi.targetMs == "number") {
        jl(bi.targetMs);
      } else if (bi.type !== "submitting-passengers") {
        jl(null);
      }
      if ((bi.type === "fare-result" || bi.type === "avl-update") && bi.avl) {
        zG(bi.avl);
      }
      if (bi.type === "captcha-required") {
        zu(bi.label || null);
        zp(bi.subtitle || null);
        if (bi.mobile) {
          zm(true);
          zx(false);
          zR(null);
        } else if (bi.otp) {
          zm(false);
          zx(true);
          zR(null);
          zA(Date.now() + (Number(bi.resendTime) || 30) * 1000);
        } else {
          zm(false);
          zR(bi.captcha);
          zx(false);
        }
        zK("");
      }
      bi.type;
      if (bi.type === "confirm-max-fare") {
        I1({
          amount: bi.amount,
          maxFare: bi.maxFare
        });
      }
      if (bi.type === "confirm-wl") {
        I3({
          status: bi.status
        });
      }
      if (bi.type === "gateway-switch") {
        IH(null);
      }
      if (bi.type === "gateway-switch") {
        I5({
          failedLabel: bi.failedLabel,
          reason: bi.reason,
          options: Array.isArray(bi.options) ? bi.options : []
        });
      }
      if (bi.type === "gateway-choice") {
        I7({
          msg: bi.msg,
          failedLabel: bi.failedLabel,
          amount: bi.amount,
          upiOptions: Array.isArray(bi.upiOptions) ? bi.upiOptions : []
        });
        I9("");
        Ij(Array.isArray(bi.upiOptions) && bi.upiOptions[0] && bi.upiOptions[0].vpa || "");
      }
      if (bi.type === "payment-redirecting" || bi.type === "qr-ready" || bi.type === "bank-response") {
        I7(null);
        I5(null);
      }
      if (bi.type === "payment-init" || bi.type === "error" || bi.type === "aborted" || bi.type === "booked") {
        I5(null);
      }
      if (bi.type === "confirm-station-switch") {
        II({
          realFrom: bi.realFrom,
          realTo: bi.realTo,
          from: bi.from,
          to: bi.to,
          status: bi.status
        });
      }
      if (bi.type === "confirm-date-switch") {
        Id({
          msg: bi.msg,
          date: bi.date,
          expiresAt: bi.expiresAt || Date.now() + 60000
        });
        IY(bi.date || "");
      }
      if (bi.type === "qr-ready") {
        Io(null);
        IH({
          qrCode: bi.qrCode,
          amount: bi.amount,
          fromCode: bi.fromCode,
          toCode: bi.toCode,
          qrExpiresMs: bi.qrExpiresMs || null,
          paymentMethod: bi.paymentMethod || "QR",
          phase: "waiting",
          shownAt: Date.now()
        });
      }
      if (bi.type === "bank-response" && bi.payConfirming) {
        IH(bb => bb && {
          ...bb,
          phase: "confirming"
        });
      }
      if (bi.type === "qr-pending-confirm") {
        Io({
          winnerSlot: bi.winnerSlot,
          collect: !!bi.collect,
          paid: !!bi.paid
        });
      }
      if (bi.type === "aborted" || bi.type === "error") {
        zR(null);
        zx(false);
        zm(false);
        I1(null);
        I3(null);
        IH(null);
        Io(null);
        I7(null);
        Id(null);
      }
      if (bi.type === "aborted" || bi.type === "closed") {
        jj(null);
      }
      if (bi.type === "aborted" || bi.type === "closed" || bi.type === "error" || bi.type === "booked") {
        jU();
      }
      if (bi.type === "booked" || bi.type === "error" || bi.type === "aborted") {
        let bb = bi.type === "booked";
        let bd = bi.type;
        let bU = bi.msg;
        setTimeout(() => cn({
          booked: bb,
          outcome: bd,
          msg: bU
        }), 800);
      }
      if (bi.type === "booked") {
        zR(null);
        zx(false);
        zm(false);
        I1(null);
        I3(null);
        IH(null);
        Io(null);
        I7(null);
        Id(null);
        if (bi.pnr) {
          IQ({
            pnr: bi.pnr,
            booking: bi.booking,
            amount: bi.amount,
            method: /^app(-|$)/.test(String(bi.method || "")) ? "app" : bi.method,
            direct: bi.method === "app-direct",
            backend: bi.method === "app-premium",
            android: bi.method === "app-android",
            lite: bi.method === "app-lite",
            ipMode: bi.ipMode,
            dMode: bi.dMode,
            aMode: bi.aMode,
            paymentMethod: bi.paymentMethod,
            browser: bi.browser,
            qrCode: bi.qrCode,
            bookedAt: bi.bookedAt,
            ptr: bi.ptr,
            slotIp: bi.slotIp
          });
        }
      }
      if (bi.type === "payment-completed") {
        IH(null);
      }
    });
    return () => b9?.();
  }, [ij?.id, iI, iT]);
  useEffect(() => {
    if (iT !== "web") {
      return;
    }
    window.api.bridge.state().then(b8 => {
      if (b8.connected) {
        zc(b9 => b9.msg === "Ready · Standby" ? {
          msg: "Ready · Extension connected",
          kind: "ready"
        } : b9);
      }
    }).catch(() => {});
    let b7 = window.api.bridge.onEvent(b8 => {
      zc(b9 => String(b9.msg || "").startsWith("Ready") ? b8.type === "connected" ? {
        msg: "Ready · Extension connected",
        kind: "ready"
      } : b8.type === "disconnected" ? {
        msg: "Ready · Extension disconnected",
        kind: "ready"
      } : b9 : b9);
    });
    return () => b7?.();
  }, [iT]);
  useEffect(() => {
    if (!ij) {
      return;
    }
    let b7 = false;
    zX(true);
    zG(null);
    window.api.trains.availability({
      trainNumber: ij.train_number,
      from: ij.from_code,
      to: ij.to_code,
      journeyDate: ij.journey_date,
      classes: [ij.travel_class],
      quota: iG
    }).then(({
      ok: b8,
      byClass: b9
    }) => {
      if (b7) {
        return;
      }
      let bi = b8 && b9 ? b9[ij.travel_class] : null;
      zG(bi ? {
        label: bi,
        status: bi
      } : null);
    }).catch(() => {}).finally(() => {
      if (!b7) {
        zX(false);
      }
    });
    return () => {
      b7 = true;
    };
  }, [ij?.id, iG]);
  let IR = async b7 => {
    if (!jS && !On()) {
      zc({
        msg: Dn,
        kind: ""
      });
      return;
    }
    if (IA) {
      ID.show("This IRCTC account is already selected in another window - pick a different one");
      return;
    }
    {
      let b8 = jR.find(bj => String(bj?.id) === String(iD));
      let b9 = String(b8?.gateway || "").toUpperCase();
      let bi = b9 === "RAILONEQR" || b9 === "RAILONEUPI";
      if (b7 === "railone" && b9 && !bi) {
        ID.show("RailOne works only with RailOneQR or RailOneUPI. Pick one of those in Payments.");
        return;
      }
      if (b7 !== "railone" && bi) {
        ID.show("RailOneQR / RailOneUPI work only with the RailOne method. Pick a different payment gateway in Payments.");
        return;
      }
    }
    if (b7 === "nb") {
      let bj = "Ghost";
      if ((await window.api.showDialog({
        type: "warning",
        message: "Book with " + bj + "?",
        detail: bj + " is a Premium method and is still being tested - it can fail at the gate. Do NOT depend on it 100%; always run another pair on a proven method (Web 2 / Web 3 / Web 5) as backup.\n\nHindi: Ye Premium method abhi testing mein hai aur fail ho sakta hai. Ispar 100% depend na karein - backup ke liye doosri pair hamesha kisi proven method (Web 2 / 3 / 5) par chalayein.\n\nContinue?",
        buttons: ["Continue", "Cancel"],
        defaultId: 1,
        cancelId: 1
      })) !== 0) {
        return;
      }
    }
    if ((b7 === "app_backend" || b7 === "nb") && !Is && !(await Iq())) {
      ID.show("Premium not active - contact support for activation");
      return;
    }
    jj(En[b7] || null);
    if (b7 === "nb") {
      return Ig("nb");
    }
    if (b7 === "web") {
      if (z1) {
        return Ig("web");
      }
      try {
        jo({
          status: (await window.api.tokens.status()) || {
            exists: false,
            valid: false
          }
        });
      } catch {
        jo({
          status: {
            exists: false,
            valid: false
          }
        });
      }
      return;
    }
    if (b7 === "web2") {
      return Ig("web2");
    }
    if (b7 === "web3") {
      if (z1) {
        return Ig("web3");
      }
      try {
        if ((await window.api.web3.profileExists({
          ticketId: ij?.id,
          slot: iI,
          irctcId: id ? Number(id) : null
        }))?.exists) {
          jQ(true);
          return;
        }
      } catch {}
      return Ig("web3");
    }
    if (b7 === "web5") {
      if (z1) {
        return Ig("web5");
      }
      try {
        if ((await window.api.web5.profileExists({
          ticketId: ij?.id,
          slot: iI,
          irctcId: id ? Number(id) : null
        }))?.exists) {
          jw(true);
          return;
        }
      } catch {}
      return Ig("web5");
    }
    if (b7 === "web7") {
      try {
        if ((await window.api.web7.profileExists({
          ticketId: ij?.id,
          slot: iI,
          irctcId: id ? Number(id) : null
        }))?.exists) {
          jk(true);
          return;
        }
      } catch {}
      return Ig("web7");
    }
    if (b7 === "web6") {
      jv(true);
      return;
    }
    if (b7 === "web4") {
      return Ig("cf");
    }
    if (b7 === "disha") {
      return Ig("disha");
    }
    if (b7 === "app" || b7 === "direct_app" || b7 === "app_backend" || b7 === "app_android" || b7 === "app_lite" || b7 === "railone") {
      if (!ij || jz.current) {
        return;
      }
      jz.current = true;
      jI.current = false;
      jd(true);
      let bz = b7 === "direct_app";
      let bI = b7 === "app_android";
      let bb = b7 === "app_lite";
      let bd = b7 === "railone";
      let bU = b7 === "app_backend" || bI;
      iq(bz);
      j7.current = bz;
      iJ(bU);
      iF.current = bU;
      iR(bI);
      ig.current = bI;
      iy(bb);
      ix.current = bb;
      iA(bd);
      iO.current = bd;
      iV("app");
      let bY = bI ? "Android" : bU ? "App Premium" : bb ? "App Lite" : bd ? "RailOne" : bz ? "App Phone" : "App Token";
      zc({
        msg: bY + " · Starting...",
        kind: ""
      });
      try {
        let bM = await window.api.app.start({
          tokenPriority: bz ? "live" : "server",
          appMode: bb ? "lite" : bd ? "railone" : bU ? "backend" : "local",
          backendFootprint: bI ? "android" : null,
          ticketId: ij.id,
          slot: iI,
          irctcId: id ? Number(id) : null,
          bankId: iD ? Number(iD) : null,
          proxyId: zI ? Number(zI) : "home"
        });
        if (bM?.needPhone) {
          zc({
            msg: "App Phone · Connect your phone (Live Token app) to start",
            kind: ""
          });
          ID.show("Connect your phone first - open the Live Token app and pair it from the Live Tokens tab");
          jU();
        } else if (bM?.ok) {
          if (bM.pnr) {
            IQ(bP => ({
              ...(bP || {}),
              pnr: bM.pnr,
              booking: bM.booking,
              amount: bM.amount,
              method: "app",
              direct: bz,
              backend: bU,
              android: bI,
              lite: bb,
              railone: bd,
              paymentMethod: bM.paymentMethod || bP && bP.paymentMethod || "IRCTC iPay QR",
              bookedAt: bP && bP.bookedAt || new Date().toISOString()
            }));
          }
        } else {
          zc({
            msg: bY + " · " + (bM?.error || "Failed"),
            kind: "error"
          });
          jU();
        }
      } catch (bP) {
        zc({
          msg: bY + " · " + (bP?.message || "error"),
          kind: "error"
        });
        jU();
      }
      return;
    }
    zc({
      msg: (yn.find(bh => bh.key === b7)?.label || b7) + " · Booking...",
      kind: ""
    });
    console.log("[mini] start booking method:", b7, "slot:", iI);
  };
  async function Ig(b7, b8 = {}) {
    if (!ij) {
      return;
    }
    if (!jS && !On()) {
      zc({
        msg: Dn,
        kind: ""
      });
      return;
    }
    if (IA) {
      ID.show("This IRCTC account is already selected in another window - pick a different one");
      return;
    }
    if (jz.current) {
      return;
    }
    jz.current = true;
    jI.current = false;
    jd(true);
    let b9 = IK(b7);
    iV(b7);
    zc({
      msg: b9 + " · Launching...",
      kind: ""
    });
    let bi = await window.api.booking.start({
      ticketId: ij.id,
      slot: iI,
      method: b7,
      quota: iG,
      bankId: iD ? Number(iD) : null,
      irctcId: id ? Number(id) : null,
      proxyId: zI ? Number(zI) : null,
      submitProxy: zd && b7 === "web",
      delayMode: zY,
      apiMode: b7 !== "nb" && zH,
      clientIp: b7 !== "nb" && zP,
      beta: b7 !== "nb" && zL,
      ptr: z1 && (b7 === "web" || b7 === "web2" || b7 === "web3" || b7 === "web5"),
      ...b8
    });
    if (bi?.ok === false && bi.error) {
      zc({
        msg: b9 + " · " + bi.error,
        kind: "error"
      });
      jU();
    }
  }
  function IK(b7) {
    if (b7 === "nb") {
      return "Ghost";
    } else if (b7 === "web2") {
      return "W2";
    } else if (b7 === "web3") {
      return "W3";
    } else if (b7 === "web4" || b7 === "cf") {
      return "W4";
    } else if (b7 === "web5") {
      return "W5";
    } else if (b7 === "web7") {
      return "W7";
    } else if (b7 === "web6") {
      return "W6";
    } else if (b7 === "app") {
      if (ig.current) {
        return "Android";
      } else if (iF.current) {
        return "App Premium";
      } else if (ix.current) {
        return "App Lite";
      } else if (iO.current) {
        return "RailOne";
      } else if (j7.current) {
        return "App Phone";
      } else {
        return "App Token";
      }
    } else if (b7 === "direct_app") {
      return "App Phone";
    } else if (b7 === "app_backend") {
      return "App Premium";
    } else if (b7 === "app_lite") {
      return "App Lite";
    } else if (b7 === "app_android") {
      return "Android";
    } else if (b7 === "disha") {
      return "Disha";
    } else {
      return "W1";
    }
  }
  let Iy = async () => {
    jI.current = true;
    Io(null);
    IH(null);
    I7(null);
    I5(null);
    zc({
      msg: "Payment stopped",
      kind: "error"
    });
    jj(null);
    try {
      if (ij) {
        await window.api.booking.stop({
          ticketId: ij.id,
          slot: iI
        });
      }
    } catch {
      jI.current = false;
      zc({
        msg: "Could not stop payment - try Stop again",
        kind: "error"
      });
      return;
    }
    jU();
  };
  let Ix = () => {
    if (jb && !Ic) {
      Iy();
      return;
    }
    window.api.mini.closeMe();
  };
  let IZ = async () => {
    let b7 = await window.api.mini.pair();
    if (b7?.full) {
      ID.show("All " + (b7.max || 3) + " windows are already open");
    } else if (b7?.alreadyOpen) {
      ID.show("Paired window is already open");
    }
  };
  let IA = !!id && (!!zv && !!zV && String(id) === zV || !!zq.has(String(id)));
  let IO = useMemo(() => Rn(zw?.label, zw?.status), [zw]);
  let If = ij ? zv ? ij.name + " - " + iI : ij.name : "-";
  let Im = zv && ij ? Mn[ij.id % Mn.length] : null;
  let IW = iT === "cf" ? "web4" : iT === "app" && iN ? "app_android" : iT === "app" && iC ? "app_backend" : iT === "app" && iK ? "app_lite" : iT === "app" && iZ ? "railone" : iT === "app" && ia ? "direct_app" : iT;
  let Iu = jb && IW ? z7.filter(b7 => b7.key === IW) : null;
  let IS = Iu && Iu.length ? Iu : z7;
  let Ip = IS.filter(b7 => bn.has(b7.key));
  let b0 = !jb && Ip.length > 1;
  let b1 = IS.filter(b7 => xn.has(b7.key));
  let b2 = !jb && b1.length > 1;
  let b3 = IS.filter(b7 => Cn.has(b7.key));
  let b4 = !jb && b3.length > 1;
  let b5 = [];
  for (let b7 of IS) {
    let b8 = b0 && bn.has(b7.key) ? "__web" : b2 && xn.has(b7.key) ? "__app" : b4 && Cn.has(b7.key) ? "__premium" : null;
    if (b8) {
      if (!b5.some(b9 => b9.key === b8)) {
        b5.push({
          key: b8
        });
      }
    } else {
      b5.push(b7);
    }
  }
  let b6 = (b9, bi) => {
    let bj = z8(b9.key);
    let bz = Cn.has(b9.key) && !Is && !bj;
    let bI = b9.key === "web6" && jT;
    let bb = bI === "chrome" ? "chrome" : bI === "chromium" ? "chromium" : b9.tone;
    let bd = bI === "chrome" ? "Chrome" : bI === "chromium" ? "Chromium" : bI === "comet" ? "Comet" : bI === "vivaldi" ? "Vivaldi" : (bi === "app" || bi === "premium") && b9.menuLabel ? b9.menuLabel : b9.label;
    let bU = bj ? <span className="material-icons mini-method-pro" aria-hidden="true">workspace_premium</span> : bI === "chrome" || bI === "chromium" ? <ChromeOutlineIcon size={16} /> : bI === "comet" ? <CometOutlineIcon size={16} /> : bI === "vivaldi" ? <OperaGxColorIcon size={16} /> : b9.key === "direct_app" ? <span className="mini-live-dot" aria-hidden="true" /> : <MethodIcon method={b9.key} size={16} />;
    return <button className={bi ? "mini-method mini-web-item" : "mini-method"} role={bi ? "menuitem" : undefined} title={bi === "app" ? Sn[b9.key] : bi === "premium" ? wn[b9.key] : bi ? Tn[b9.key] : undefined} data-tone={bb} data-locked={bj ? "1" : undefined} data-pass={bz ? "locked" : Cn.has(b9.key) && Is ? "active" : undefined} data-busy={jb ? "1" : undefined} disabled={jb} onClick={async () => {
      if (bi) {
        j0(false);
        iW(false);
        j4(false);
      }
      if (bj) {
        zc({
          msg: b9.label + " is a Pro feature - upgrade to unlock",
          kind: ""
        });
        return;
      }
      if (bz && !(await Iq())) {
        ID.show("Premium not active - contact support for activation");
        return;
      }
      IR(b9.key);
    }} key={b9.key}><span className="mini-method-inner">{bU}{bd}{bz && <span className="material-icons mini-method-lock" aria-hidden="true">lock</span>}</span></button>;
  };
  return <div className="mini-shell" data-active-tone={ji || undefined}><header className="mini-header drag-region"><div className="mini-name" title={If}>{If}</div><button className={"mini-pair-btn no-drag " + (zv ? "is-paired" : "")} style={Im ? {
        "--pair-color": Im
      } : undefined} title={zv ? "Open / focus the next paired window (up to 5)" : "Open paired window"} onClick={IZ}><span className="material-icons">call_split</span><span className="mini-pair-label">{zv ? "PAIR " + iI : "PAIR"}</span></button><button className="mini-close no-drag" title="Close" onClick={Ix}><span className="material-icons">close</span></button></header>{(() => {
      let b9 = jP ? jP - Date.now() : null;
      let bi = b9 !== null && b9 > 0;
      let bj = jL ? jL - Date.now() : null;
      let bz = bj !== null && bj > 0;
      let bI = IK(iT);
      let bb = zo.msg;
      if (bz) {
        bb = bI + " · Submit passenger · " + (bj / 1000).toFixed(3) + "s";
      } else if (bi) {
        bb = jH === "in" || jH === "retry" ? zo.msg : jH === "done" ? bI + " · Logged In · Starting in " + Fn(b9) : bI + " · Starting in " + Fn(b9);
      }
      return <div className={"mini-status is-" + (zo.kind || "idle")} title={bb}>{bb}</div>;
    })()}<div className="mini-journey"><div className="mini-route"><span className="mini-chip mini-chip-train">{ij?.train_number || "-"}</span><span className="mini-station">{ij?.from_code || "-"}</span><span className="material-icons mini-arrow">east</span><span className="mini-station">{ij?.to_code || "-"}</span><span className="mini-date-chip">{buildWatermarkDataUrl(ij?.journey_date)}</span></div><div className="mini-meta"><select className="mini-select mini-meta-class" value={iX} onChange={b9 => {
          iv(b9.target.value);
          IG("travel_class", b9.target.value);
        }} title="Travel class for this booking">{jn.map(b9 => <option value={b9.v} key={b9.v}>{b9.label}</option>)}</select><select className={"mini-select mini-meta-irctc rec-mask" + (IA ? " mini-select-error" : "")} value={id} onFocus={() => j9("irctc")} onBlur={() => j9(b9 => b9 === "irctc" ? null : b9)} onChange={b9 => {
          iU(b9.target.value);
          if (iI === 1) {
            IG("irctc_id", b9.target.value);
          }
        }} title={IA ? "This IRCTC account is already in use in another window" : "IRCTC ID for this window"}><option value="">- IRCTC -</option>{jF.filter(b9 => String(b9.id) === String(id) || zV !== String(b9.id) && !zq.has(String(b9.id))).map(b9 => <option value={b9.id} key={b9.id}>{j8 === "irctc" ? b9.username : In(b9.username)}</option>)}</select></div></div><div className="mini-overrides"><div className="mini-field"><select className="mini-select rec-mask" value={iD} onFocus={() => j9("bank")} onBlur={() => j9(b9 => b9 === "bank" ? null : b9)} onChange={b9 => {
          iw(b9.target.value);
          IG("bank_id", b9.target.value);
        }}><option value="">- Select -</option>{(() => {
            let b9 = jR.filter(zz);
            let bi = bd => j8 === "bank" ? bd : Ln(bd);
            let bj = new Map();
            for (let bd of b9.filter(Hn)) {
              let bU = Wn(bd);
              if (!bj.has(bU)) {
                bj.set(bU, []);
              }
              bj.get(bU).push(bd);
            }
            let bz = (bY, bM) => String(bY).localeCompare(String(bM), undefined, {
              sensitivity: "base"
            });
            let bI = bY => Bn[Un(bY)] || zn(bY);
            let bb = [];
            for (let [bY, bM] of [...bj].sort((bP, bh) => bz(bP[0], bh[0]))) {
              bM.sort((bP, bh) => bz(bI(bP), bI(bh)));
              bb.push(<optgroup label={bi("Freecharge · " + bY)} key={"fc-" + bY}>{bM.map(bP => <option value={bP.id} key={bP.id}>{j8 === "bank" ? bI(bP) : bI(bP) + " · " + Gn(bY)}</option>)}</optgroup>);
            }
            for (let bP of b9.filter(bh => !Hn(bh)).sort((bh, bH) => bz(zn(bh), zn(bH)))) {
              bb.push(<option value={bP.id} key={bP.id}>{bi(zn(bP))}</option>);
            }
            return bb;
          })()}</select></div><div className="mini-field"><select className="mini-select" value={zI} onChange={b9 => {
          zb(b9.target.value);
          IG("proxy_id", b9.target.value);
        }} title="IP / Proxy for this window"><option value="">Home IP</option>{jK.map(b9 => {
            let bi = !!b9.label && b9.label !== b9.host + ":" + b9.port;
            let bj = bi ? b9.label : b9.host;
            return <option value={b9.id} className={bi ? "" : "rec-mask"} key={b9.id}>{bj}</option>;
          })}</select></div><div className="mini-field"><select className="mini-select" value={iG} onChange={b9 => {
          ik(b9.target.value);
          IG("quota", b9.target.value);
        }}>{An.map(b9 => <option value={b9.v} key={b9.v}>{b9.label}</option>)}</select></div></div><div className="mini-actions"><div className="mini-methods" data-count={b5.length} style={{
        gridTemplateColumns: "repeat(" + Math.max(1, b5.length) + ", 1fr)"
      }}>{b5.map(b9 => b9.key === "__web" ? <div className="mini-web-dd" ref={j1} key="__web"><button className={"mini-method mini-web-toggle" + (ip ? " is-open" : "")} data-tone="webgroup" aria-haspopup="menu" aria-expanded={ip} title="Choose a browser method" onClick={() => {
            iW(false);
            j4(false);
            j0(bi => !bi);
          }}><span className="mini-method-inner"><span className="material-icons">public</span>Web<span className="material-icons mini-web-caret">expand_more</span></span></button></div> : b9.key === "__app" ? <div className="mini-web-dd" ref={iu} key="__app"><button className={"mini-method mini-web-toggle" + (im ? " is-open" : "")} data-tone="appgroup" aria-haspopup="menu" aria-expanded={im} title="Choose how the App books" onClick={() => {
            j0(false);
            j4(false);
            iW(bi => !bi);
          }}><span className="mini-method-inner"><span className="material-icons">smartphone</span>App<span className="material-icons mini-web-caret">expand_more</span></span></button></div> : b9.key === "__premium" ? <div className="mini-web-dd" ref={j5} key="__premium"><button className={"mini-method mini-web-toggle" + (j3 ? " is-open" : "")} data-tone="premiumgroup" data-pass={Is ? "active" : "locked"} aria-haspopup={Is ? "menu" : undefined} aria-expanded={Is ? j3 : undefined} title={Is ? "Premium unlocked" + (Il ? " · until " + formatIstTimestamp(Il) : "") : IT > 0 ? "Re-check in " + IT + "s" : "Premium locked - tap to re-check · contact support for activation"} onClick={async () => {
            j0(false);
            iW(false);
            if (Is) {
              j4(bi => !bi);
              return;
            }
            j4(false);
            if (!(IT > 0)) {
              if (await Iq()) {
                ID.show("Premium activated");
                j4(true);
                return;
              }
              ID.show("Premium not active - contact support for activation");
            }
          }}><span className="mini-method-inner"><span className="material-icons">{Is ? "workspace_premium" : "lock"}</span>{Is ? "Premium" : IT > 0 ? "Re-check " + IT + "s" : "Premium"}{Is ? <span className="material-icons mini-web-caret">expand_more</span> : <span className="material-icons mini-premium-lock" aria-hidden="true">chevron_right</span>}</span></button></div> : b6(b9, false))}{b0 && ip && <div className="mini-web-row" role="menu" ref={j2} style={{
          gridTemplateColumns: "repeat(" + Ip.length + ", 1fr)"
        }}>{Ip.map(b9 => b6(b9, "web"))}</div>}{b2 && im && <div className="mini-web-row" role="menu" ref={iS} style={{
          gridTemplateColumns: "repeat(" + b1.length + ", 1fr)"
        }}>{b1.map(b9 => b6(b9, "app"))}</div>}{b4 && j3 && <div className="mini-web-row" role="menu" ref={j6} style={{
          gridTemplateColumns: "repeat(" + b3.length + ", 1fr)"
        }}>{b3.map(b9 => b6(b9, "premium"))}</div>}{false}</div>{jb && <button className="mini-paystop" onClick={Iy}><span className="material-icons">block</span><span className="mini-paystop-label">STOP</span></button>}</div><footer className="mini-footer"><span className={"mini-avl-badge is-" + IO} title={zw?.label || ""}><span className="mini-avl-dot" />{zk ? "Checking..." : zw?.label || "-"}</span>{z5 && <label className={"mini-mode mini-fast-toggle mini-footer-fast" + (z1 ? " is-on" : "")} title={z1 ? "Fast Mode ON - W1 / W3 use the fast engine" : "Fast Mode - book W1 / W3 with the fast engine"}><input type="radio" checked={z1} onClick={() => z2(b9 => !b9)} readOnly={true} />FAST</label>}<span className="mini-clock">{zQ}</span></footer>{Ic && (Ic.preview ? <BookedCard booked={Ic} ticket={{
      from_code: "ANDI",
      to_code: "BWN",
      train_number: "13052",
      travel_class: "SL",
      quota: "TQ",
      journey_date: "2026-12-10",
      passengers: [{
        name: "A"
      }, {
        name: "B"
      }, {
        name: "C"
      }, {
        name: "D"
      }]
    }} paired={true} slot={2} onClose={Ix} /> : <BookedCard booked={Ic} ticket={ij} paired={zJ} slot={iI} onClose={Ix} />)}{ih && !ic && (() => {
      let b9 = jF.find(bi => String(bi.id) === String(id))?.password || "";
      return <div className="mini-overlay"><div className="mini-overlay-card mini-manual-card rec-block"><div className="mini-overlay-title">Log in manually</div><div className="mini-manual-row"><span className="mini-manual-label">User</span><select className={"mini-manual-input mini-manual-select" + (IA ? " mini-select-error" : "")} value={id} onChange={bi => {
              iU(bi.target.value);
              if (iI === 1) {
                IG("irctc_id", bi.target.value);
              }
            }} title={IA ? "This IRCTC account is already in use in another window" : "IRCTC ID for this window"}><option value="">- Select IRCTC ID -</option>{jF.filter(bi => String(bi.id) === String(id) || zV !== String(bi.id) && !zq.has(String(bi.id))).map(bi => <option value={bi.id} key={bi.id}>{bi.username}</option>)}</select></div><div className="mini-manual-row"><span className="mini-manual-label">Pass</span><input className="mini-manual-input" readOnly={true} type={is ? "text" : "password"} value={b9} onFocus={bi => bi.target.select()} /><button type="button" className="mini-manual-btn" title={is ? "Hide" : "Show"} onClick={() => iL(bi => !bi)}>{is ? "Hide" : "Show"}</button></div>{!il && <div className="mini-overlay-body">Enter these in the browser to log in - this closes once you’re logged in.</div>}{il && <button type="button" className="btn btn-primary mini-manual-done" disabled={!iE} onClick={() => {
            if (iE) {
              iQ(true);
            }
          }}>{iE ? "Done" : "Log in first…"}</button>}</div></div>;
    })()}{ih && ic && <div className="mini-overlay"><div className="mini-overlay-card mini-manual-card rec-block"><div className="mini-overlay-title">Keep Clicking Search</div><div className="mini-overlay-body"><strong>Har 1 minute mein 'Search Trains' button par click karte rahein - booking ke dauraan</strong> - isse session active rehta hai aur booking successful hone ke chances badh jaate hain.</div><button type="button" className="btn btn-primary mini-manual-done" onClick={async () => {
          try {
            if (!(await window.api.booking.manualLoginDone({
              sessionKey: ij?.id + "_" + iI
            }))?.ready) {
              ID.show("Log in first");
            }
          } catch {}
        }}>Done - start booking</button></div></div>}{jE && (() => {
      let b9 = jE.status || {};
      let bi = b9.exists && b9.valid;
      return <div className="mini-overlay"><div className="mini-overlay-card" style={{
          position: "relative"
        }}><button className="mini-qr-close" title="Close (change Mini settings before starting)" onClick={() => jo(null)}><span className="material-icons">close</span></button><div className="mini-overlay-title">{bi ? "Tokens available" : "No tokens"}</div><div className="mini-overlay-body">{bi ? "Use existing tokens or capture fresh ones?" : b9.exists ? "Your saved tokens have expired. Generate fresh ones via Settings -> Tokens before booking." : "No tokens generated yet. Go to Settings -> Tokens, click Generate, and walk through to the Payments page in Chrome first."}</div><div className="mini-overlay-actions">{bi ? <Fragment><button className="btn" onClick={() => {
                jo(null);
                window.api.tokens.openWindow();
              }}>Capture new</button><button className="btn btn-primary" onClick={() => {
                jo(null);
                Ig("web");
              }}>Use existing</button></Fragment> : <Fragment><button className="btn" onClick={() => jo(null)}>Cancel</button><button className="btn btn-primary" onClick={() => {
                jo(null);
                window.api.tokens.openWindow();
              }}>Open Tokens</button></Fragment>}</div></div></div>;
    })()}{jc && <div className="mini-overlay"><div className="mini-overlay-card" style={{
        position: "relative"
      }}><button className="mini-qr-close" title="Cancel" onClick={() => jQ(null)}><span className="material-icons">close</span></button><div className="mini-overlay-title">Profile ready</div><div className="mini-overlay-body">Profile already set up. Run the 30s warmup, or skip it to start now with the saved tokens? Skip only when you're short on time.</div><div className="mini-overlay-actions"><button className="btn" onClick={() => {
            jQ(null);
            Ig("web3");
          }}>With warmup</button><button className="btn btn-primary" onClick={() => {
            jQ(null);
            Ig("web3", {
              skipWarmup: true
            });
          }}>Without warmup</button></div></div></div>}{jD && <div className="mini-overlay"><div className="mini-overlay-card" style={{
        position: "relative"
      }}><button className="mini-qr-close" title="Cancel" onClick={() => jw(null)}><span className="material-icons">close</span></button><div className="mini-overlay-title">Profile ready</div><div className="mini-overlay-body">Profile already set up. Run the 30s warmup, or skip it to start now with the saved tokens? Skip only when you're short on time.</div><div className="mini-overlay-actions"><button className="btn" onClick={() => {
            jw(null);
            Ig("web5");
          }}>With warmup</button><button className="btn btn-primary" onClick={() => {
            jw(null);
            Ig("web5", {
              skipWarmup: true
            });
          }}>Without warmup</button></div></div></div>}{jG && <div className="mini-overlay"><div className="mini-overlay-card" style={{
        position: "relative"
      }}><button className="mini-qr-close" title="Cancel" onClick={() => jk(null)}><span className="material-icons">close</span></button><div className="mini-overlay-title">Profile ready</div><div className="mini-overlay-body">Profile already set up. Run the 30s warmup, or skip it to start now with the saved tokens? Skip only when you're short on time.</div><div className="mini-overlay-actions"><button className="btn" onClick={() => {
            jk(null);
            Ig("web7");
          }}>With warmup</button><button className="btn btn-primary" onClick={() => {
            jk(null);
            Ig("web7", {
              skipWarmup: true
            });
          }}>Without warmup</button></div></div></div>}{jX && <div className="mini-overlay"><div className="mini-overlay-card" style={{
        position: "relative"
      }}><button className="mini-qr-close" title="Cancel" onClick={() => jv(null)}><span className="material-icons">close</span></button><div className="mini-overlay-title">Choose browser</div><div className="mini-overlay-body">Which browser should Web 6 open? The booking flow is the same either way.</div><div className="mini-browser-pick">{[{
            kind: "comet",
            label: "Comet",
            Logo: a
          }, {
            kind: "chrome",
            label: "Chrome",
            Logo: i6
          }].map(({
            kind: b9,
            label: bi,
            Logo: _Component6
          }) => {
            let bz = !!ja && ja[b9] === false;
            return <button className="mini-browser-logo" data-missing={bz ? "1" : undefined} data-tip={bz ? "Download " + bi : bi} aria-label={bz ? "Download " + bi : bi} onClick={() => IC(b9, bi)} key={b9}><_Component6 size={26} />{bz && <span className="material-icons mini-browser-dl" aria-hidden="true">download</span>}</button>;
          })}</div></div></div>}{jY && (() => {
      let b9 = !!jY.done;
      let bi = b9 && jY.warmedAt ? kn(Math.max(0, Date.now() - jY.warmedAt)) : "";
      return <div className="mini-overlay"><div className="mini-overlay-card" style={{
          position: "relative"
        }}><button className="mini-qr-close" title="Cancel" onClick={() => jM(null)}><span className="material-icons">close</span></button><div className="mini-overlay-title">{b9 ? "Tokens available" : "No tokens"}</div><div className="mini-overlay-body">{b9 ? "Tokens are ready" + (bi ? " (generated " + bi + " ago)" : "") + ". Book now, or generate fresh tokens." : "No tokens generated yet. Generate tokens first, or book anyway - Web 2 may be blocked during tatkal without them."}</div><div className="mini-overlay-actions"><button className="btn" onClick={() => {
              jM(null);
              window.api.tokens.openWindow("web2");
            }}>Generate Token</button><button className="btn btn-primary" onClick={() => {
              jM(null);
              Ig("web2");
            }}>Book</button></div></div></div>;
    })()}{jC && <div className="mini-overlay"><div className="mini-overlay-card" style={{
        position: "relative"
      }}><button className="mini-qr-close" title="Cancel" onClick={() => jJ(null)}><span className="material-icons">close</span></button><div className="mini-overlay-title">Session expired</div><div className="mini-overlay-body">IRCTC flagged the tokens used for this run.{" " + jC.remaining + " backup token" + (jC.remaining === 1 ? "" : "s") + " left."} Retry with the next captured token? The browser reopens - log in again to continue.</div><div className="mini-overlay-actions"><button className="btn" onClick={() => jJ(null)}>Cancel</button><button className="btn btn-primary" onClick={() => {
            let b9 = jC.nextTokenId;
            jJ(null);
            Ig("web", {
              web1TokenId: b9
            });
          }}>Retry with backup</button></div></div></div>}{I0 && <div className="mini-overlay"><div className="mini-overlay-card"><div className="mini-overlay-title">Amount exceeds limit</div><div className="mini-overlay-body">Total ₹{I0.amount} is above your max ₹{I0.maxFare}. Continue?</div><div className="mini-overlay-actions"><button className="btn btn-danger" onClick={() => {
            window.api.booking.confirmFare({
              sessionKey: ij.id + "_" + iI,
              accept: false
            });
            I1(null);
          }}>No</button><button className="btn btn-primary" onClick={() => {
            window.api.booking.confirmFare({
              sessionKey: ij.id + "_" + iI,
              accept: true
            });
            I1(null);
          }}>Yes</button></div></div></div>}{I6 && (() => {
      let b9 = ij.id + "_" + iI;
      let bi = bY => {
        window.api.booking.chooseGateway({
          sessionKey: b9,
          choice: bY
        });
        I7(null);
      };
      let bj = I6.upiOptions;
      let bz = I8.trim();
      let bI = /^[\w.\-]{2,}@[a-zA-Z][\w.\-]{1,}$/.test(bz);
      let bb = !bj.length || !Ii;
      let bd = bb ? bz : Ii;
      let bU = bb ? bI : true;
      return <div className="mini-overlay"><div className="mini-overlay-card mini-gw-card"><div className="mini-overlay-title">{I6.failedLabel || "Payment"} did not open</div><div className="mini-overlay-body">Nothing was charged. Pay{I6.amount == null ? null : <Fragment> <b>₹{Number(I6.amount).toFixed(2)}</b></Fragment>} by UPI request, or retry the QR:</div>{bj.length > 0 && <select className="mini-select mini-gw-select rec-mask" value={Ii} onChange={bY => Ij(bY.target.value)} title="Send the UPI request to this id">{bj.map(bY => <option value={bY.vpa} key={bY.vpa}>{bY.vpa}</option>)}<option value="">Other UPI ID...</option></select>}{bb && <input className="bingo-input mini-gw-input" placeholder="UPI ID (name@bank)" value={I8} onChange={bY => I9(bY.target.value)} onKeyDown={bY => {
            if (bY.key === "Enter" && bU) {
              bi({
                kind: "razorpay",
                vpa: bd
              });
            }
          }} autoFocus={true} />}<div className="mini-overlay-actions"><button className="btn btn-danger" onClick={() => bi(null)}>Cancel</button><span className="mini-gw-right"><button className="btn" onClick={() => bi({
                kind: "ipay"
              })}>Retry QR</button><button className="btn btn-primary" disabled={!bU} onClick={() => bi({
                kind: "razorpay",
                vpa: bd
              })}>Pay by UPI</button></span></div></div></div>;
    })()}{I4 && <div className="mini-overlay"><div className="mini-overlay-card"><div className="mini-overlay-title">Payment failed on {I4.failedLabel}</div><div className="mini-overlay-body">{I4.reason ? <Fragment>{I4.reason}.<br /></Fragment> : null}Try a different gateway to continue this booking?<br /><b>Only continue if the money was NOT debited</b> from your account - if it was, stop and check your bank / Booking History instead.</div><div className="mini-overlay-actions" style={{
          flexWrap: "wrap",
          justifyContent: "center"
        }}><button className="btn btn-danger" onClick={() => {
            window.api.booking.chooseGateway({
              sessionKey: ij.id + "_" + iI,
              choice: null
            });
            I5(null);
          }}>Stop</button>{I4.options.map(b9 => <button className="btn btn-primary" onClick={() => {
            window.api.booking.chooseGateway({
              sessionKey: ij.id + "_" + iI,
              choice: {
                code: b9.code
              }
            });
            I5(null);
          }} key={b9.code}>Try {b9.label}</button>)}</div></div></div>}{I2 && <div className="mini-overlay"><div className="mini-overlay-card"><div className="mini-overlay-title">Waitlist - not confirmed</div><div className="mini-overlay-body">Status is <b>{I2.status}</b>. Confirmed berths aren’t available. Proceed to payment anyway (book waitlist)?</div><div className="mini-overlay-actions"><button className="btn btn-danger" onClick={() => {
            window.api.booking.confirmFare({
              sessionKey: ij.id + "_" + iI,
              accept: false
            });
            I3(null);
          }}>Cancel</button><button className="btn btn-primary" onClick={() => {
            window.api.booking.confirmFare({
              sessionKey: ij.id + "_" + iI,
              accept: true
            });
            I3(null);
          }}>Proceed to payment</button></div></div></div>}{Iz && <div className="mini-overlay"><div className="mini-overlay-card"><div className="mini-overlay-title">Booking not open from your station</div><div className="mini-overlay-body">Booking isn’t allowed from <b>{Iz.realFrom}→{Iz.realTo}</b> right now. We found a bookable route on the same train:<br /><b>{Iz.from}→{Iz.to}</b>{Iz.status ? <Fragment> (<b>{Iz.status}</b>)</Fragment> : null}.<br />You’ll still board at <b>{Iz.realFrom}</b>. Fare may be higher. Continue?</div><div className="mini-overlay-actions"><button className="btn btn-danger" onClick={() => {
            window.api.booking.confirmFare({
              sessionKey: ij.id + "_" + iI,
              accept: false
            });
            II(null);
          }}>Cancel</button><button className="btn btn-primary" onClick={() => {
            window.api.booking.confirmFare({
              sessionKey: ij.id + "_" + iI,
              accept: true
            });
            II(null);
          }}>Continue</button></div></div></div>}{Ib && <div className="mini-overlay"><div className="mini-overlay-card"><div className="mini-overlay-title">Journey date not allowed</div><div className="mini-date-switch-err">{Ib.msg}</div><div className="mini-overlay-body"><label className="mini-date-switch-label" htmlFor="mini-date-switch-input">Journey date</label><input id="mini-date-switch-input" className="mini-date-switch-input" type="date" value={IU} onChange={b9 => IY(b9.target.value)} /><div className="mini-date-switch-timer">Pick a new date - the booking stops in <b>{IM}s</b> if not changed</div></div><div className="mini-overlay-actions"><button className="btn btn-danger" onClick={() => {
            window.api.booking.confirmDate({
              sessionKey: ij.id + "_" + iI,
              date: null
            });
            Id(null);
          }}>Stop</button><button className="btn btn-primary" disabled={!IU || IU === Ib.date} onClick={() => {
            window.api.booking.confirmDate({
              sessionKey: ij.id + "_" + iI,
              date: IU
            });
            Id(null);
          }}>Continue</button></div></div></div>}{IE && !Ih && <div className="mini-overlay"><div className="mini-overlay-card mini-pair-confirm-card"><div className="mini-pair-confirm-icon"><span className="material-icons">{IE.collect ? "account_balance_wallet" : "qr_code_2"}</span></div><div className="mini-overlay-title">{IE.paid ? "Payment already done" : IE.collect ? "Payment already running" : "QR already shown"}</div><div className="mini-pair-confirm-msg">{IE.paid ? "Payment for this booking has already been completed in" : IE.collect ? "Payment for this booking is already being made in" : "The QR code for this booking is being displayed in"} <b>Pair {IE.winnerSlot}</b>.<br />Do you want to make payment from this window too?{IE.paid && <Fragment><br /><span className="mini-pair-confirm-warn">Paying again will charge you twice.</span></Fragment>}</div><div className="mini-pair-confirm-actions"><button type="button" className="mini-pair-confirm-btn secondary" onClick={Iy} title="Stop payment in this window">Not now</button><button type="button" className="mini-pair-confirm-btn" onClick={() => {
            window.api.booking.confirmPairQr({
              ticketId: ij?.id,
              slot: iI
            });
            Io(null);
          }}>{IE.collect ? "Pay here too" : "Show QR here"}</button></div></div></div>}{Ih && (() => {
      let b9 = Ih.phase === "confirming";
      let bi = !b9 && Ih.shownAt && Date.now() - Ih.shownAt >= 18000;
      let bj = Ih.qrExpiresMs ? Math.max(0, Ih.qrExpiresMs - Date.now()) : null;
      let bz = bj == null ? null : String(Math.floor(bj / 60000)).padStart(2, "0");
      let bI = bj == null ? null : String(Math.floor(bj % 60000 / 1000)).padStart(2, "0");
      let bb = !b9 && !bi && bj != null && bj < 60000;
      return <div className="mini-overlay"><div className="mini-overlay-card mini-qr-card"><button className="mini-qr-close" title="Cancel payment" onClick={() => {
            IH(null);
            Iy();
          }}><span className="material-icons">close</span></button><div className="mini-qr-ticket-name mini-qr-name-top rec-mask">{ij?.name || ""}</div>{b9 ? <div className="mini-qr-flash mini-qr-flash-confirm">PAYMENT RECEIVED</div> : bi ? <div className="mini-qr-flash mini-qr-flash-calm">PAY ₹{Number(Ih.amount).toFixed(2)}{bj != null && <span style={{
              marginLeft: "0.4rem",
              fontWeight: 700,
              letterSpacing: "0.03333333rem"
            }}>· {bz}:{bI} left</span>}</div> : <div className="mini-qr-flash" style={bb ? {
            background: "#e53935",
            color: "#fff"
          } : undefined}>PAY ₹{Number(Ih.amount).toFixed(2)} FAST!{bj != null && <span style={{
              marginLeft: "0.4rem",
              fontWeight: 700,
              letterSpacing: "0.03333333rem"
            }}>· {bz}:{bI} left</span>}</div>}{Ih.qrCode ? <img className={"mini-qr-img" + (b9 ? " mini-qr-img-dim" : "")} src={"data:image/png;base64," + Ih.qrCode} alt={Ih.paymentMethod || "QR"} /> : <div className="mini-qr-placeholder" style={{
            padding: "1.33333333rem 1.06666667rem",
            textAlign: "center",
            fontSize: "0.86666667rem",
            lineHeight: 1.4
          }}>Scan the QR shown in the<br /><b>{Ih.paymentMethod || "gateway"}</b> window</div>}<div className={"mini-qr-status" + (b9 ? " mini-qr-status-confirm" : "")}><span className="mini-qr-status-dot" />{b9 ? "Confirming your ticket with IRCTC... please don’t pay again" : bi ? "Already paid? Confirming can take a minute - please don’t pay again. Not yet? Scan to pay." : "Waiting for your payment..."}</div><div className="mini-qr-head"><span className="mini-qr-head-text"><span className="mini-qr-head-meta">{iT ? IK(iT) : ""}</span></span><span className="mini-qr-route">{Ih.fromCode} → {Ih.toCode}</span></div></div></div>;
    })()}{(zN || zy || zf) && (() => {
      let b9 = () => {
        zR(null);
        zx(false);
        zm(false);
        zK("");
      };
      let bi = () => {
        let bU = zg.trim();
        if (bU) {
          window.api.booking.submitCaptcha({
            sessionKey: ij.id + "_" + iI,
            answer: bU
          });
          b9();
        }
      };
      let bj = () => {
        window.api.booking.submitCaptcha({
          sessionKey: ij.id + "_" + iI,
          answer: null
        });
        b9();
      };
      let bz = zW || (zf ? "Mobile Number" : zy ? "Aadhaar OTP" : "Enter captcha");
      let bI = zS || (zf ? "ENTER YOUR MOBILE NUMBER" : zy ? "ENTER OTP SENT TO AADHAAR MOBILE" : "FILL CAPTCHA FAST!");
      let bb = zy || zf;
      let bd = zy ? 6 : zf ? 10 : undefined;
      return <div className="mini-overlay"><div className="mini-overlay-card" style={{
          position: "relative"
        }}><button className="mini-qr-close" title="Cancel" onClick={bj}><span className="material-icons">close</span></button><div className="mini-overlay-title">{bz}</div><div className="mini-qr-flash">{bI}</div>{!zy && !zf && <img className="mini-captcha-img" src={"data:image/png;base64," + zN} alt="captcha" />}<input className="bingo-input mini-captcha-input" autoFocus={true} inputMode={bb ? "numeric" : "text"} maxLength={bd} placeholder={zy ? "6-digit OTP" : zf ? "10-digit mobile number" : ""} value={zg} onChange={bU => zK(bb ? bU.target.value.replace(/\D/g, "").slice(0, bd) : bU.target.value)} onKeyDown={bU => {
            if (bU.key === "Enter") {
              bi();
            }
          }} /><div className="mini-overlay-actions">{zy && !zW && (() => {
              let bU = Math.max(0, Math.ceil((zZ - Date.now()) / 1000));
              return <button className="btn" disabled={bU > 0} onClick={() => {
                window.api.booking.resendOtp({
                  sessionKey: ij.id + "_" + iI
                });
                zK("");
              }}>{bU > 0 ? "Resend in " + bU + "s" : "Resend OTP"}</button>;
            })()}<button className="btn btn-primary" disabled={!zg.trim()} onClick={bi}>Submit</button></div></div></div>;
    })()}{ID.element}</div>;
}
