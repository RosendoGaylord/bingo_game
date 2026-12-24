function e() {
  return new Date().toISOString().slice(0, 10);
}
function t() {
  let I = new Date(e());
  I.setUTCDate(I.getUTCDate() + 1);
  return I.toISOString().slice(0, 10);
}
function n(I) {
  if (!I) {
    return "";
  }
  let b = /^(\d{4})-(\d{2})-(\d{2})/.exec(I);
  if (b) {
    return b[3] + "-" + b[2] + "-" + b[1];
  } else {
    return I;
  }
}
function r(I) {
  if (!I) {
    return "";
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(I)) {
    return I;
  }
  let b = /^(\d{2})-(\d{2})-(\d{4})$/.exec(I);
  if (b) {
    return b[3] + "-" + b[2] + "-" + b[1];
  } else {
    return "";
  }
}
function i(I) {
  if (!I) {
    return null;
  }
  let b = String(I).match(/\b(\d{4,5})\b/);
  if (b) {
    return b[1];
  } else {
    return String(I).trim();
  }
}
var a = {
  "2S": "Second Sitting (2S)",
  SL: "Sleeper (SL)",
  "3A": "AC 3 Tier (3A)",
  "2A": "AC 2 Tier (2A)",
  "1A": "First AC (1A)",
  CC: "Chair Car (CC)",
  EC: "Executive Chair (EC)",
  "3E": "3rd AC Economy (3E)"
};
var o = {
  GN: "GENERAL",
  TQ: "TATKAL",
  PT: "PREMIUM TATKAL",
  LD: "LADIES",
  SS: "SR. CITIZEN",
  DP: "DUTY PASS",
  HP: "HANDICAPPED"
};
function s(I) {
  if (I) {
    return a[I] || I;
  } else {
    return "";
  }
}
function c(I) {
  if (I) {
    return o[I] || I;
  } else {
    return "";
  }
}
function l(I) {
  return String(I || "").trim().toUpperCase().replace(/^IRCTC\s+/, "").replace(/\s+/g, "-");
}
var u = 52;
var d = 59;
function f(I) {
  if (!(I instanceof Date) || Number.isNaN(I.getTime())) {
    return I;
  }
  let b = I.getHours();
  if (b !== 8 && b !== 10 && b !== 11) {
    return I;
  }
  let U = I.getMinutes();
  if (U === 0) {
    return I;
  }
  if (U === 1 && I.getSeconds() < 30) {
    let M = d - u + 1;
    let P = new Date(I.getTime());
    P.setMinutes(0, u + Math.floor(I.getSeconds() * M / 30), I.getMilliseconds());
    return P;
  }
  let Y = U === 1 ? 30 : 40;
  return new Date(I.getTime() - Y * 1000);
}
function p(I, {
  w: b = 130,
  h: U = 62,
  font: Y = 13,
  ls: M = 0.4
} = {}) {
  let P = String(I || "BINGO ORIGINAL").replace(/[<>&]/g, " ").trim();
  let h = "<svg xmlns='http://www.w3.org/2000/svg' width='" + b + "' height='" + U + "'><text x='" + b / 2 + "' y='" + (U * 0.64).toFixed(1) + "' fill='#000' font-family='Inter,Arial,sans-serif' font-size='" + Y + "' font-weight='800' letter-spacing='" + M + "' text-anchor='middle' transform='rotate(-30 " + b / 2 + " " + U / 2 + ")'>" + P + "</text></svg>";
  return "url(\"data:image/svg+xml," + encodeURIComponent(h) + "\")";
}
function m(I) {
  let b = Number(I);
  if (!Number.isFinite(b) || b <= 0) {
    return "";
  }
  try {
    return new Date(b * 1000).toLocaleString("en-IN", {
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
export { m as a, c, p as d, r as i, e as l, s as n, l as o, n as r, i as s, f as t, t as u };