import { n as I, r as b, t as d } from "./jsx-runtime-Dt23C2TC.js";
import { t as U } from "./DailyPassModal-D7l8B_YR.js";
var i = b();
var a = I();
var o = d();
function _Component() {
  let Y = () => {
    try {
      window.api.premiumPass.close();
    } catch {}
  };
  (0, i.useEffect)(() => {
    let M = P => {
      if (P.key === "Escape") {
        Y();
      }
    };
    window.addEventListener("keydown", M);
    return () => window.removeEventListener("keydown", M);
  }, []);
  return <div className="pp-shell"><header className="pp-header drag-region"><span className="pp-title">Premium Pass</span><button className="pp-close no-drag" title="Close" onClick={Y}><span className="material-icons">close</span></button></header><div className="pp-body"><U open={!0} variant="page" title="Unlock Premium" onResolved={M => {
        if (M) {
          try {
            window.api.dailyPass.notifyChanged();
          } catch {}
        }
        Y();
      }} onPhase={() => {
        requestAnimationFrame(() => {
          try {
            let M = document.querySelector(".pp-header");
            let P = document.querySelector(".dp-card");
            if (!P) {
              return;
            }
            let h = parseFloat(getComputedStyle(document.documentElement).fontSize) / 15;
            let H = (M ? M.offsetHeight : h * 40) + Math.ceil(P.getBoundingClientRect().height) + h * 24;
            window.api.premiumPass.resize(H);
          } catch {}
        });
      }} /></div></div>;
}
(0, a.createRoot)(document.getElementById("root")).render(<_Component />);