import { r as I, t } from "./jsx-runtime-Dt23C2TC.js";
var n = I();
var r = t();
function i() {
  let [b, d] = (0, n.useState)({
    msg: "",
    kind: "",
    show: !1
  });
  let U = (0, n.useCallback)((Y, M = "") => {
    d({
      msg: Y,
      kind: M,
      show: !0
    });
  }, []);
  (0, n.useEffect)(() => {
    if (!b.show) {
      return;
    }
    let Y = setTimeout(() => d(M => ({
      ...M,
      show: !1
    })), 2400);
    return () => clearTimeout(Y);
  }, [b.show, b.msg]);
  return {
    show: U,
    element: <_Component msg={b.msg} kind={b.kind} show={b.show} />
  };
}
function _Component({
  msg: b,
  kind: d,
  show: U
}) {
  return <div className={["toast", U ? "show" : "", d === "error" ? "is-error" : d === "success" ? "is-success" : d === "accent" ? "is-accent" : ""].filter(Boolean).join(" ")}><span className="material-icons toast-icon">{d === "error" ? "error_outline" : d === "success" ? "check_circle" : d === "accent" ? "event_seat" : "info"}</span><span className="toast-msg">{b}</span></div>;
}
export { i as t };