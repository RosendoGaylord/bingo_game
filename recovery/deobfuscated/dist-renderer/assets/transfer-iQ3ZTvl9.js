import { n as I, r as b, t as U } from "./jsx-runtime-Dt23C2TC.js";
import { t as Y } from "./ConfirmModal-EtDiMLBr.js";
import { t as M } from "./Toast-nP0cAXBI.js";
var a = b();
var o = I();
var s = U();
var c = 4;
function _Component({
  counts: P
}) {
  if (P) {
    return <div className="tr-counts">{[["confirmation_number", "Tickets", P.tickets], ["badge", "IRCTC IDs", P.irctc_ids], ["credit_card", "Banks", P.banks], ["lan", "Proxies", P.proxies]].map(([h, H, L]) => <div className="tr-count" key={H}><span className="material-icons">{h}</span><b>{L}</b><span className="tr-count-label">{H}</span></div>)}</div>;
  } else {
    return null;
  }
}
function _Component2() {
  let P = M();
  let [H, L] = (0, a.useState)(null);
  let [B, E] = (0, a.useState)("");
  let [Q, D] = (0, a.useState)("");
  let [w, G] = (0, a.useState)(!1);
  (0, a.useEffect)(() => {
    window.api.data.exportCounts().then(v => {
      if (v?.ok) {
        L(v.counts);
      }
    }).catch(() => {});
  }, []);
  let k = H ? H.tickets + H.irctc_ids + H.banks + H.proxies : 0;
  async function X() {
    if (B.length < c) {
      P.show("File password must be at least " + c + " characters.", "error");
      return;
    }
    if (B !== Q) {
      P.show("Passwords do not match.", "error");
      return;
    }
    G(!0);
    try {
      let v = await window.api.data.export(B);
      if (v?.canceled) {
        return;
      }
      if (!v?.ok) {
        P.show(v?.error || "Export failed.", "error");
        return;
      }
      P.show("Exported successfully.", "success");
      E("");
      D("");
    } catch (T) {
      P.show(T?.message || "Export failed.", "error");
    } finally {
      G(!1);
    }
  }
  return <div className="tr-pane"><p className="tr-lead">Saves your tickets, IRCTC IDs, banks and proxies to one encrypted file. Booking history is not included.</p><_Component counts={H} /><div className="tr-fields"><div className="field"><label>File password</label><input type="password" className="bingo-input" placeholder={"At least " + c + " characters"} value={B} onChange={v => E(v.target.value)} /></div><div className="field"><label>Confirm password</label><input type="password" className="bingo-input" placeholder="Re-type the password" value={Q} onChange={v => D(v.target.value)} onKeyDown={v => {
          if (v.key === "Enter") {
            X();
          }
        }} /></div></div><div className="tr-warn"><span className="material-icons">lock</span><span>This password is <b>not stored anywhere</b>. Without it the file cannot be imported - not even by us. Keep it safe.</span></div><div className="tr-actions"><button className="btn btn-primary tr-go" disabled={w || !k} onClick={X}><span className="material-icons">{w ? "hourglass_top" : "file_download"}</span>{w ? "Exporting..." : "Export Data"}</button></div>{P.element}</div>;
}
function _Component3() {
  let P = M();
  let H = Y();
  let [L, B] = (0, a.useState)("");
  let [E, Q] = (0, a.useState)("");
  let [D, G] = (0, a.useState)(null);
  let [k, X] = (0, a.useState)("merge");
  let [T, V] = (0, a.useState)(!1);
  let [q, J] = (0, a.useState)(!1);
  (0, a.useEffect)(() => {
    G(null);
  }, [L, E]);
  function F(O) {
    if (O) {
      if (!/\.bingo$/i.test(O)) {
        P.show("Select a .bingo export file.", "error");
        return;
      }
      B(O);
    }
  }
  async function N() {
    let O = await window.api.data.pickImportFile();
    if (O?.ok) {
      F(O.filePath);
    }
  }
  function R(O) {
    O.preventDefault();
    J(!1);
    let W = O.dataTransfer?.files?.[0];
    if (W) {
      if (!W.path) {
        P.show("Could not read the dropped file - use click-to-browse instead.", "error");
        return;
      }
      F(W.path);
    }
  }
  async function K() {
    if (!L) {
      P.show("Select an export file first.", "error");
      return;
    }
    if (!E) {
      P.show("Enter the file password.", "error");
      return;
    }
    V(!0);
    try {
      let O = await window.api.data.importPreview(L, E);
      if (!O?.ok) {
        P.show(O?.error || "Could not read the file.", "error");
        return;
      }
      G({
        counts: O.counts,
        exportedAt: O.exportedAt
      });
      P.show("Password accepted.", "success");
    } finally {
      V(!1);
    }
  }
  async function Z() {
    if (!D) {
      await K();
      return;
    }
    if (k !== "replace" || !!(await H.ask("Replace all data? This deletes every ticket, IRCTC ID, bank and proxy in this profile, then imports the file. This cannot be undone.", "Replace everything"))) {
      V(!0);
      try {
        let O = await window.api.data.import(L, E, k);
        if (!O?.ok) {
          P.show(O?.error || "Import failed.", "error");
          return;
        }
        let W = O.result.added;
        let i0 = O.result.skipped;
        let i1 = W.tickets + W.irctc_ids + W.banks + W.proxies;
        let i2 = i0.tickets + i0.irctc_ids + i0.banks + i0.proxies;
        P.show("Imported " + i1 + " item" + (i1 === 1 ? "" : "s") + (i2 ? " · " + i2 + " already existed" : "") + ".", "success");
        G(null);
        Q("");
        B("");
      } catch (i3) {
        P.show(i3?.message || "Import failed.", "error");
      } finally {
        V(!1);
      }
    }
  }
  let A = L ? L.split(/[\\/]/).pop() : "";
  return <div className="tr-pane"><p className="tr-lead">Import a <code>.bingo</code> file exported from another machine. You'll need the password it was exported with.</p><div className={"tr-drop " + (q ? "is-over" : "") + " " + (L ? "has-file" : "")} onClick={N} onDragOver={O => {
      O.preventDefault();
      J(!0);
    }} onDragLeave={() => J(!1)} onDrop={R}><span className="material-icons">{L ? "description" : "cloud_upload"}</span>{L ? <s.Fragment><b>{A}</b><span className="tr-drop-hint">Click to choose a different file</span></s.Fragment> : <s.Fragment><b>Drop your .bingo file here</b><span className="tr-drop-hint">or click to browse</span></s.Fragment>}</div><div className="tr-fields"><div className="field"><label>File password</label><input type="password" className="bingo-input" placeholder="Password used at export" value={E} onChange={O => Q(O.target.value)} onKeyDown={O => {
          if (O.key === "Enter") {
            Z();
          }
        }} /></div><div className="field"><label>If data already exists</label><select className="bingo-input" value={k} onChange={O => X(O.target.value)}><option value="merge">Merge - add new, keep existing</option><option value="replace">Replace all - wipe, then import</option></select></div></div>{D && <div className="tr-preview"><div className="tr-preview-head"><span className="material-icons">lock_open</span>File unlocked{D.exportedAt ? " · exported " + String(D.exportedAt).slice(0, 10) : ""}</div><_Component counts={D.counts} /></div>}{k === "replace" && <div className="tr-warn tr-warn--danger"><span className="material-icons">warning</span><span><b>Replace all</b> deletes this profile's tickets, IDs, banks and proxies before importing. This cannot be undone.</span></div>}<div className="tr-actions"><button className="btn btn-primary tr-go" disabled={T || !L || !E} onClick={Z}><span className="material-icons">{T ? "hourglass_top" : D ? "file_upload" : "lock_open"}</span>{T ? "Working..." : D ? "Import Data" : "Unlock File"}</button></div>{H.element}{P.element}</div>;
}
function _Component4() {
  let [P, h] = (0, a.useState)("export");
  return <div className="tr-shell"><header className="tr-header drag-region"><div className="window-brand no-drag"><img src="./assets/img/logo.png" alt="Bingo" /></div><div className="tr-title"><span className="material-icons">swap_vert</span>Export / Import</div><div className="tr-tabs no-drag"><button className={"tr-tab " + (P === "export" ? "is-active" : "")} onClick={() => h("export")}>Export</button><button className={"tr-tab " + (P === "import" ? "is-active" : "")} onClick={() => h("import")}>Import</button></div><button className="tr-close no-drag" title="Close" onClick={() => window.api.transfer.closeMe()}><span className="material-icons">close</span></button></header><main className="tr-body">{P === "export" ? <_Component2 /> : <_Component3 />}</main></div>;
}
(0, o.createRoot)(document.getElementById("root")).render(<_Component4 />);