import { n as I, r as b, t as d } from "./jsx-runtime-Dt23C2TC.js";
import { t as U } from "./ConfirmModal-EtDiMLBr.js";
import { t as Y } from "./Toast-nP0cAXBI.js";
var a = b();
var o = I();
var s = d();
function c() {
  return {
    host: "",
    port: "",
    username: "",
    password: ""
  };
}
function l(M) {
  let P = String(M || "").trim();
  if (!P) {
    return null;
  }
  let h = [];
  let H = P;
  for (let D = 0; D < 3; D++) {
    let w = H.indexOf(":");
    if (w === -1) {
      h.push(H);
      H = "";
      break;
    }
    h.push(H.slice(0, w));
    H = H.slice(w + 1);
  }
  if (H) {
    h.push(H);
  }
  let [L, B, E = "", Q = ""] = h;
  return {
    host: (L || "").trim(),
    port: (B || "").trim(),
    username: E.trim(),
    password: Q
  };
}
function _Component() {
  let [Q, X] = (0, a.useState)("combined");
  let [q, J] = (0, a.useState)("");
  let [K, Z] = (0, a.useState)("");
  let [i0, i1] = (0, a.useState)(c);
  let [i2, i3] = (0, a.useState)(!1);
  let [i4, i5] = (0, a.useState)(null);
  let [i6, i7] = (0, a.useState)(!1);
  let [i8, i9] = (0, a.useState)([]);
  let [ii, ij] = (0, a.useState)(null);
  let [iz, iI] = (0, a.useState)("");
  let [ib, id] = (0, a.useState)("asc");
  let iU = ik => {
    if (iz === ik) {
      id(iX => iX === "asc" ? "desc" : "asc");
    } else {
      iI(ik);
      id("asc");
    }
  };
  let iY = ik => <span className={"px-sort-ico" + (iz === ik ? " is-active" : "")}>{iz === ik ? ib === "asc" ? "↑" : "↓" : "⇅"}</span>;
  let [iM, iP] = (0, a.useState)({});
  let ih = Y();
  let iH = U();
  let is = async () => {
    try {
      i9(await window.api.proxies.list());
    } catch {
      ih.show("Failed to load proxies.", "error");
    }
  };
  (0, a.useEffect)(() => {
    is();
    let ik = window.api.proxies.onChanged(is);
    return () => ik?.();
  }, []);
  function iL() {
    if (Q === "combined") {
      return l(K);
    } else {
      return {
        ...i0
      };
    }
  }
  function il(ik) {
    if (!ik) {
      return "Enter proxy details.";
    }
    if (!ik.host) {
      return "Host (IP or domain) is required.";
    }
    if (!ik.port) {
      return "Port is required.";
    }
    let iX = Number(ik.port);
    if (!Number.isInteger(iX) || iX < 1 || iX > 65535) {
      return "Port must be 1-65535.";
    } else {
      return null;
    }
  }
  function iB() {
    J("");
    Z("");
    i1(c());
    i5(null);
  }
  async function iE({
    silent: ik = !1
  } = {}) {
    let iX = iL();
    let iv = il(iX);
    if (iv) {
      if (!ik) {
        ih.show(iv, "error");
      }
      return {
        ok: !1,
        error: iv
      };
    }
    i3(!0);
    i5({
      pending: !0
    });
    try {
      let iT = await window.api.proxies.test({
        ...iX,
        port: Number(iX.port)
      });
      i5(iT);
      return iT;
    } catch (iV) {
      let ia = {
        ok: !1,
        error: iV?.message || String(iV)
      };
      i5(ia);
      return ia;
    } finally {
      i3(!1);
    }
  }
  async function io({
    requireTestPass: ik = !1
  } = {}) {
    let iX = iL();
    let iv = il(iX);
    if (iv) {
      return ih.show(iv, "error");
    }
    if (ik) {
      let iT = await iE({
        silent: !0
      });
      if (!iT.ok) {
        ih.show("Test failed: " + (iT.error || "Unknown error"), "error");
        return;
      }
    }
    i3(!0);
    try {
      let iV = Number(iX.port);
      let ia = q.trim();
      await window.api.proxies.create({
        host: iX.host,
        port: iV,
        username: iX.username || null,
        password: iX.password || null,
        label: ia || iX.host + ":" + iV
      });
      ih.show("Proxy added.", "success");
      iB();
    } catch (iq) {
      ih.show("Save failed: " + (iq?.message || iq), "error");
    } finally {
      i3(!1);
    }
  }
  async function ic(ik) {
    if (await iH.ask("Delete proxy " + ik.host + ":" + ik.port + "?")) {
      await window.api.proxies.remove(ik.id);
      ih.show("Deleted.", "success");
    }
  }
  function iQ(ik) {
    ij(ik.id);
    X("separate");
    J(ik.label && ik.label !== ik.host + ":" + ik.port ? ik.label : "");
    i1({
      host: ik.host || "",
      port: String(ik.port || ""),
      username: ik.username || "",
      password: ik.password || ""
    });
    i5(null);
  }
  function ie() {
    ij(null);
    iB();
  }
  async function iD() {
    let ik = iL();
    let iX = il(ik);
    if (iX) {
      return ih.show(iX, "error");
    }
    i3(!0);
    try {
      let iv = Number(ik.port);
      await window.api.proxies.update(ii, {
        host: ik.host,
        port: iv,
        username: ik.username || null,
        password: ik.password || null,
        label: q.trim() || ik.host + ":" + iv
      });
      ih.show("Proxy updated.", "success");
      ie();
    } catch (iT) {
      ih.show("Update failed: " + (iT?.message || iT), "error");
    } finally {
      i3(!1);
    }
  }
  async function iw(ik) {
    iP(iX => ({
      ...iX,
      [ik.id]: "pending"
    }));
    try {
      let iX = await window.api.proxies.test({
        host: ik.host,
        port: Number(ik.port),
        username: ik.username || "",
        password: ik.password || ""
      });
      iP(iv => ({
        ...iv,
        [ik.id]: iX
      }));
      ih.show(iX.ok ? ik.host + ":" + ik.port + " is reachable" : "Test failed: " + (iX.error || "unreachable"), iX.ok ? "success" : "error");
    } catch (iv) {
      iP(iT => ({
        ...iT,
        [ik.id]: {
          ok: !1,
          error: iv?.message || String(iv)
        }
      }));
    }
  }
  let iG = iz ? [...i8].sort((ik, iX) => {
    let iv;
    if (iz === "port") {
      iv = (Number(ik.port) || 0) - (Number(iX.port) || 0);
    } else {
      let iT = iz === "name" ? "label" : iz;
      iv = String(ik[iT] || "").localeCompare(String(iX[iT] || ""), undefined, {
        sensitivity: "base"
      });
    }
    if (ib === "asc") {
      return iv;
    } else {
      return -iv;
    }
  }) : i8;
  return <div className="px-shell"><header className="px-header drag-region"><div className="window-brand no-drag"><img src="./assets/img/logo.png" alt="Bingo" /></div><div className="px-title"><span className="material-icons">lan</span>Proxies</div><div className="px-mode-tabs no-drag"><button className={"px-mode-tab " + (Q === "combined" ? "is-active" : "")} onClick={() => X("combined")}>Combined</button><button className={"px-mode-tab " + (Q === "separate" ? "is-active" : "")} onClick={() => X("separate")}>Separate</button></div><button className="px-close no-drag" title="Close" onClick={() => window.api.proxy.closeMe()}><span className="material-icons">close</span></button></header><section className="px-add"><div className="field px-name-field"><label>Name <span className="px-helper-inline">(optional - shown in the Mini IP dropdown)</span></label><input className="bingo-input" autoComplete="off" placeholder="e.g. Mumbai-1, Datacenter EU, ..." value={q} onChange={ik => J(ik.target.value)} /></div>{Q === "combined" ? <div className="field"><label>Proxy string</label><input className="bingo-input px-combined" autoComplete="off" spellCheck={!1} placeholder="ip:port  or  ip:port:username:password" value={K} onChange={ik => {
          Z(ik.target.value);
          i5(null);
        }} /><p className="px-helper">Username and password are optional. The first three colons split the fields; anything after stays in the password.</p></div> : <div className="px-form-grid"><div className="field"><label>IP / Host</label><input className="bingo-input" autoComplete="off" placeholder="123.45.67.89" value={i0.host} onChange={ik => {
            i1(iX => ({
              ...iX,
              host: ik.target.value
            }));
            i5(null);
          }} /></div><div className="field"><label>Port</label><input className="bingo-input" autoComplete="off" inputMode="numeric" placeholder="8080" value={i0.port} onChange={ik => {
            i1(iX => ({
              ...iX,
              port: ik.target.value
            }));
            i5(null);
          }} /></div><div className="field"><label>Username (optional)</label><input className="bingo-input" autoComplete="off" placeholder="user" value={i0.username} onChange={ik => {
            i1(iX => ({
              ...iX,
              username: ik.target.value
            }));
            i5(null);
          }} /></div><div className="field"><label>Password (optional)</label><div className="px-secret-wrap"><input className="bingo-input" autoComplete="off" type={i6 ? "text" : "password"} placeholder="••••••••" value={i0.password} onChange={ik => {
              i1(iX => ({
                ...iX,
                password: ik.target.value
              }));
              i5(null);
            }} /><button type="button" className="px-secret-toggle" tabIndex={-1} title={i6 ? "Hide" : "Show"} onClick={() => i7(ik => !ik)}><span className="material-icons">{i6 ? "visibility_off" : "visibility"}</span></button></div></div></div>}<div className="px-form-row-bottom"><div className="px-test-status">{i4?.pending && <span className="px-test-pending"><span className="material-icons spinning">autorenew</span> Testing...</span>}{i4 && !i4.pending && i4.ok && <span className="px-test-ok"><span className="material-icons">check_circle</span> Proxy is reachable</span>}{i4 && !i4.pending && i4.ok === !1 && <span className="px-test-fail"><span className="material-icons">error_outline</span> {i4.error}</span>}</div><div className="px-buttons"><button className="btn btn-secondary" disabled={i2} onClick={() => iE()}><span className="material-icons">network_check</span>Test</button>{ii ? <s.Fragment><button className="btn btn-primary" disabled={i2} onClick={iD}><span className="material-icons">save</span>Update</button><button className="btn btn-secondary" disabled={i2} onClick={ie}><span className="material-icons">close</span>Cancel</button></s.Fragment> : <s.Fragment><button className="btn btn-secondary" disabled={i2} onClick={() => io({
              requireTestPass: !1
            })}><span className="material-icons">add</span>Add</button><button className="btn btn-primary" disabled={i2} onClick={() => io({
              requireTestPass: !0
            })}><span className="material-icons">verified</span>Test & Add</button></s.Fragment>}</div></div></section><section className="px-list-wrap"><div className="px-list-head"><span className="px-list-title">All proxies <span className="px-count">{i8.length}</span></span></div><div className="px-row px-row-head"><div>#</div><div className="px-th-sort" onClick={() => iU("name")}>Name{iY("name")}</div><div className="px-th-sort" onClick={() => iU("host")}>Host{iY("host")}</div><div className="px-th-sort" onClick={() => iU("port")}>Port{iY("port")}</div><div className="px-th-sort" onClick={() => iU("username")}>Username{iY("username")}</div><div /></div><div className="px-rows">{i8.length === 0 ? <div className="px-empty">No proxies yet. Add one above to begin.</div> : iG.map((ik, iX) => {
          let iv = ik.label && ik.label !== ik.host + ":" + ik.port;
          return <div className="px-row" key={ik.id}><div className="px-col-sno">{iX + 1}</div><div className="px-col-name" title={ik.label || ""}>{iv ? ik.label : <span className="px-no-name">-</span>}</div><div className="px-col-host" title={ik.host}>{ik.host}</div><div className="px-col-port">{ik.port}</div><div className="px-col-user">{ik.username || "-"}</div><div className="px-col-actions">{iM[ik.id] === "pending" ? <span className="material-icons spinning" title="Testing…">autorenew</span> : iM[ik.id] ? <span className="material-icons" title={iM[ik.id].ok ? "Reachable" : iM[ik.id].error || "Unreachable"} style={{
                color: iM[ik.id].ok ? "#22a559" : "#d64545"
              }}>{iM[ik.id].ok ? "check_circle" : "error_outline"}</span> : null}<button className="px-icon-btn" title="Test this proxy" onClick={() => iw(ik)}><span className="material-icons">network_check</span></button><button className="px-icon-btn" title="Edit" onClick={() => iQ(ik)}><span className="material-icons">edit</span></button><button className="px-icon-btn is-danger" title="Delete" onClick={() => ic(ik)}><span className="material-icons">delete</span></button></div></div>;
        })}</div></section>{ih.element}{iH.element}</div>;
}
(0, o.createRoot)(document.getElementById("root")).render(<_Component />);