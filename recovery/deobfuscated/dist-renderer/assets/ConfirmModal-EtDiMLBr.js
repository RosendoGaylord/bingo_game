import { r as I, t } from "./jsx-runtime-Dt23C2TC.js";
var n = I();
var r = t();
function i() {
  let [b, d] = (0, n.useState)(null);
  let U = (0, n.useCallback)((M, P = "Delete") => new Promise(h => d({
    msg: M,
    okLabel: P,
    resolve: h
  })), []);
  let Y = M => {
    if (b) {
      b.resolve(M);
    }
    d(null);
  };
  return {
    ask: U,
    element: b ? <div className="confirm-overlay"><div className="confirm-card"><div className="confirm-text">{b.msg}</div><div className="confirm-actions"><button className="btn btn-ghost" onClick={() => Y(!1)}>Cancel</button><button className="btn btn-danger" onClick={() => Y(!0)}>{b.okLabel}</button></div></div></div> : null
  };
}
export { i as t };