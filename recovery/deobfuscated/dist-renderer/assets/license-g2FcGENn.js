import { n as I, r as b, t as d } from "./jsx-runtime-Dt23C2TC.js";
var r = b();
var i = I();
var a = d();
function _Component() {
  let [U, Y] = (0, r.useState)("");
  let [M, P] = (0, r.useState)(!1);
  let [h, H] = (0, r.useState)("");
  let [L, B] = (0, r.useState)(!1);
  let E = (0, r.useRef)(null);
  (0, r.useEffect)(() => {
    window.api.getRememberedLicense?.().then(D => {
      if (D) {
        Y(D);
        P(true);
      }
    }).catch(() => {});
    E.current?.focus();
    E.current?.select();
  }, []);
  (0, r.useEffect)(() => {
    requestAnimationFrame(() => {
      try {
        let D = document.querySelector(".license-header");
        let w = document.querySelector(".license-body");
        let G = (D?.offsetHeight || 0) + (w?.offsetHeight || 0);
        if (G > 0) {
          window.api.licenseResize?.(G);
        }
      } catch {}
    });
  }, [h]);
  async function Q() {
    let D = U.trim();
    if (!D) {
      H("Please enter a license key.");
      return;
    }
    H("");
    B(!0);
    try {
      let w = await window.api.validateLicense(D);
      if (w.valid) {
        try {
          await window.api.setRememberedLicense?.(D, M);
        } catch {}
        await window.api.licenseAccepted();
      } else {
        H(w.error || "Invalid license key.");
        B(!1);
      }
    } catch (G) {
      H("Validation failed: " + (G?.message || G));
      B(!1);
    }
  }
  return <div className="license-card"><header className="license-header drag-region"><img src="./assets/img/logo.png" alt="Bingo" className="license-logo" /><div><div className="license-brand">BINGO</div><div className="license-tagline">Smart Software for Smart Users</div></div></header><div className="license-body"><h2 className="license-title"><svg className="title-ico" viewBox="0 0 512 512" aria-hidden="true"><path d="M336 352c97.2 0 176-78.8 176-176S433.2 0 336 0S160 78.8 160 176c0 18.7 2.9 36.8 8.3 53.7L7 391c-4.5 4.5-7 10.6-7 17l0 80c0 17.7 14.3 32 32 32l80 0c17.7 0 32-14.3 32-32l0-32 32 0c17.7 0 32-14.3 32-32l0-32 32 0c8.5 0 16.6-3.4 22.6-9.4l25.4-25.4c16.9 5.4 35 8.3 53.7 8.3zM376 96a40 40 0 1 1 0 80 40 40 0 1 1 0-80z" /></svg>Enter License Key</h2><p className="license-subtitle">Activate Bingo to continue.</p><input ref={E} type="text" className="bingo-input license-input" placeholder="XXXX-XXXX-XXXX-XXXX" autoComplete="off" spellCheck={!1} value={U} onChange={D => Y(D.target.value)} onKeyDown={D => {
        if (D.key === "Enter") {
          Q();
        }
      }} /><label className="license-remember"><input type="checkbox" checked={M} onChange={D => P(D.target.checked)} /><span>Remember me</span></label><div className="license-error">{h}</div><button onClick={Q} disabled={L} className={"btn btn-primary license-validate " + (L ? "loading" : "")}><span className="material-icons">{L ? "autorenew" : "verified"}</span>Validate</button><button onClick={() => window.api.quit()} className="btn btn-ghost license-quit">Quit</button></div></div>;
}
(0, i.createRoot)(document.getElementById("root")).render(<_Component />);