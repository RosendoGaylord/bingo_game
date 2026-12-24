import { n as I, r as b, t as d } from "./jsx-runtime-Dt23C2TC.js";
import { t as U } from "./ConfirmModal-EtDiMLBr.js";
import { t as Y } from "./Toast-nP0cAXBI.js";
var a = b();
var o = I();
var s = d();
function _Component() {
  let [i0, i1] = (0, a.useState)("single");
  let [i2, i3] = (0, a.useState)([]);
  let [i4, i5] = (0, a.useState)({});
  let [i6, i7] = (0, a.useState)("");
  let [i8, i9] = (0, a.useState)("");
  let [ii, ij] = (0, a.useState)("");
  let [iz, iI] = (0, a.useState)(!1);
  let [ib, id] = (0, a.useState)(null);
  let [iU, iY] = (0, a.useState)(!1);
  let [iM, iP] = (0, a.useState)("");
  let [ih, iH] = (0, a.useState)(!1);
  let [is, iL] = (0, a.useState)(!1);
  let [il, iB] = (0, a.useState)(() => new Set());
  let [iE, io] = (0, a.useState)(() => new Set());
  let [ic, iQ] = (0, a.useState)("");
  let [iD, iw] = (0, a.useState)("asc");
  let iG = j1 => {
    if (ic === j1) {
      iw(j2 => j2 === "asc" ? "desc" : "asc");
    } else {
      iQ(j1);
      iw("asc");
    }
  };
  let ik = j1 => <span className={"pf-sort-ico" + (ic === j1 ? " is-active" : "")}>{ic === j1 ? iD === "asc" ? "↑" : "↓" : "⇅"}</span>;
  let iX = Y();
  let iv = U();
  let iT = async () => {
    try {
      let j1 = await window.api.irctc.list();
      i3(j1);
      let j2 = new Set(j1.map(j3 => j3.id));
      iB(j3 => new Set([...j3].filter(j4 => j2.has(j4))));
    } catch {
      iX.show("Failed to load accounts.", "error");
    }
  };
  let iV = async () => {
    try {
      i5(await window.api.history.countsByIrctcId());
    } catch {}
  };
  (0, a.useEffect)(() => {
    iT();
    iV();
    let j1 = window.api.irctc.onChanged(iT);
    return () => j1?.();
  }, []);
  function ia(j1) {
    window.api.history.open({
      irctcId: j1.id,
      username: j1.username
    });
  }
  function iq() {
    i9("");
    ij("");
    id(null);
  }
  function iC(j1) {
    id(j1.id);
    i9(j1.username || "");
    ij(j1.password || "");
    i1("single");
  }
  async function iJ() {
    if (!i8.trim()) {
      return iX.show("Username is required.", "error");
    }
    if (!ii) {
      return iX.show("Password is required.", "error");
    }
    iY(!0);
    try {
      let j1 = {
        username: i8.trim(),
        password: ii
      };
      if (ib) {
        await window.api.irctc.update(ib, j1);
        iX.show("Updated " + j1.username, "success");
      } else {
        await window.api.irctc.create(j1);
        iX.show("Added " + j1.username, "success");
      }
      iq();
    } catch (j2) {
      let j3 = j2?.message || String(j2);
      if (/UNIQUE constraint/i.test(j3)) {
        iX.show("That username already exists.", "error");
      } else {
        iX.show("Save failed: " + j3, "error");
      }
    } finally {
      iY(!1);
    }
  }
  async function iF(j1) {
    if (await iv.ask("Delete account \"" + j1.username + "\"?")) {
      await window.api.irctc.remove(j1.id);
      if (ib === j1.id) {
        iq();
      }
      iX.show("Deleted " + j1.username, "success");
    }
  }
  async function iN(j1) {
    await window.api.irctc.update(j1.id, {
      is_active: +!j1.is_active
    });
  }
  function iR(j1) {
    iB(j2 => {
      let j3 = new Set(j2);
      if (j3.has(j1)) {
        j3.delete(j1);
      } else {
        j3.add(j1);
      }
      return j3;
    });
  }
  function ig(j1, j2) {
    iB(j3 => {
      let j4 = new Set(j3);
      if (j2) {
        j1.forEach(j5 => j4.add(j5));
      } else {
        j1.forEach(j5 => j4.delete(j5));
      }
      return j4;
    });
  }
  async function iK(j1) {
    if (!iE.has(j1.id)) {
      io(j2 => new Set(j2).add(j1.id));
      try {
        let j2 = await window.api.irctc.verify(j1.id);
        if (j2.stopped) {
          iX.show("Verification stopped.", "");
        } else if (j2.ok && j2.verified) {
          iX.show(j1.username + " is verified", "success");
        } else if (j2.verifyId) {
          iX.show(j1.username + " is not verified - disabled", "error");
        } else {
          iX.show("Could not verify " + j1.username + ": " + (j2.error || "failed"), "error");
        }
      } catch (j3) {
        iX.show("Verify failed: " + (j3?.message || j3), "error");
      } finally {
        io(j4 => {
          let j5 = new Set(j4);
          j5.delete(j1.id);
          return j5;
        });
      }
    }
  }
  async function iy() {
    let j1 = [...il];
    if (!j1.length || !(await iv.ask("Delete " + j1.length + " selected account" + (j1.length > 1 ? "s" : "") + "?"))) {
      return;
    }
    let j2 = await window.api.irctc.removeMany(j1);
    iB(new Set());
    if (ib && j1.includes(ib)) {
      iq();
    }
    iX.show("Deleted " + j2 + " account" + (j2 === 1 ? "" : "s"), "success");
  }
  async function ix() {
    let j1 = i2.filter(j3 => !j3.is_active).length;
    if (!j1) {
      return iX.show("No inactive accounts to delete.", "");
    }
    if (!(await iv.ask("Delete all " + j1 + " inactive account" + (j1 > 1 ? "s" : "") + "?"))) {
      return;
    }
    let j2 = await window.api.irctc.removeInactive();
    iX.show("Deleted " + j2 + " inactive account" + (j2 === 1 ? "" : "s"), "success");
  }
  async function it() {
    if (!i8.trim()) {
      return iX.show("Username is required.", "error");
    }
    if (!ii) {
      return iX.show("Password is required.", "error");
    }
    iL(!0);
    try {
      let j1 = await window.api.irctc.verifyAndAdd({
        username: i8.trim(),
        password: ii
      });
      if (j1.stopped) {
        iX.show("Verification stopped - not added.", "");
      } else if (j1.ok && j1.verified) {
        iX.show("Verified and added " + i8.trim(), "success");
        iq();
      } else {
        iX.show(j1.error || "Verification failed - not added.", "error");
      }
    } catch (j2) {
      iX.show("Verify failed: " + (j2?.message || j2), "error");
    } finally {
      iL(!1);
    }
  }
  async function iZ() {
    if (!iM.trim()) {
      return iX.show("Paste at least one line.", "error");
    }
    iH(!0);
    try {
      let {
        added: j1,
        skipped: j2
      } = await window.api.irctc.bulkImport(iM);
      iX.show("Added " + j1 + ", skipped " + j2, j1 > 0 ? "success" : "");
      if (j1 > 0) {
        iP("");
      }
    } catch (j3) {
      iX.show("Import failed: " + (j3?.message || j3), "error");
    } finally {
      iH(!1);
    }
  }
  let ir = i6.trim() ? i2.filter(j1 => j1.username.toLowerCase().includes(i6.toLowerCase())) : i2;
  let iA = ic ? [...ir].sort((j1, j2) => {
    let j3;
    j3 = ic === "username" ? String(j1.username || "").localeCompare(String(j2.username || ""), undefined, {
      sensitivity: "base"
    }) : ic === "bookings" ? (i4[j1.id] || 0) - (i4[j2.id] || 0) : !!j1.is_active - +!!j2.is_active;
    if (iD === "asc") {
      return j3;
    } else {
      return -j3;
    }
  }) : ir;
  let iO = i2.filter(j1 => !j1.is_active).length;
  let im = iA.map(j1 => j1.id);
  let iW = im.length > 0 && im.every(j1 => il.has(j1));
  let iu = im.some(j1 => il.has(j1));
  let iS = {
    verified: {
      cls: "ok",
      icon: "check_circle",
      label: "Verified"
    },
    unverified: {
      cls: "no",
      icon: "cancel",
      label: "Not verified"
    },
    error: {
      cls: "err",
      icon: "help",
      label: "Check failed"
    }
  };
  let ip = j1 => {
    if (!j1) {
      return "";
    }
    let j2 = new Date(String(j1).replace(" ", "T") + "Z");
    if (isNaN(j2)) {
      return "";
    } else {
      return j2.toLocaleString();
    }
  };
  let j0 = j1 => {
    if (iE.has(j1.id)) {
      return <span className="pf-badge pf-badge-checking" title="Checking..."><span className="material-icons">hourglass_empty</span>Checking</span>;
    }
    let j2 = iS[j1.verified_status];
    if (j2) {
      return <span className={"pf-badge pf-badge-" + j2.cls} title={j1.verified_at ? j2.label + " - checked " + ip(j1.verified_at) : j2.label}><span className="material-icons">{j2.icon}</span>{j2.label}</span>;
    } else {
      return <span className="pf-badge pf-badge-none" title="Not checked yet">Not checked</span>;
    }
  };
  return <div className="pf-shell"><header className="pf-header drag-region"><div className="window-brand no-drag"><img src="./assets/img/logo.png" alt="Bingo" /></div><div className="pf-title"><span className="material-icons">badge</span>IRCTC Accounts</div><div className="pf-tabs no-drag"><button className={"pf-tab " + (i0 === "single" ? "is-active" : "")} onClick={() => i1("single")}>Single</button><button className={"pf-tab " + (i0 === "bulk" ? "is-active" : "")} onClick={() => i1("bulk")}>Bulk import</button></div><button className="pf-close no-drag" title="Close" onClick={() => window.api.profile.closeMe()}><span className="material-icons">close</span></button></header><section className="pf-add">{i0 === "single" ? <s.Fragment><div className="pf-form-row"><div className="field"><label>IRCTC Username</label><input className="bingo-input" autoComplete="off" spellCheck={!1} placeholder="myaccount99" value={i8} onChange={j1 => i9(j1.target.value)} /></div><div className="field"><label>Password</label><div className="pf-password-wrap"><input className="bingo-input" type={iz ? "text" : "password"} autoComplete="off" placeholder="••••••••" value={ii} onChange={j1 => ij(j1.target.value)} /><button type="button" className="pf-pw-toggle" tabIndex={-1} title={iz ? "Hide password" : "Show password"} onClick={() => iI(j1 => !j1)}><span className="material-icons">{iz ? "visibility_off" : "visibility"}</span></button></div></div><div className="pf-add-actions"><button className="btn btn-primary pf-add-btn" disabled={iU || is} onClick={iJ}><span className="material-icons">{ib ? "save" : "add"}</span>{ib ? "Update account" : "Add account"}</button>{!ib && <button className="btn btn-secondary pf-add-btn" disabled={iU || is} onClick={it}><span className="material-icons">{is ? "hourglass_empty" : "verified_user"}</span>{is ? "Verifying..." : "Verify & add"}</button>}</div></div></s.Fragment> : <s.Fragment><p className="pf-bulk-intro">Paste accounts, one per line. Use <code>username:password</code> or <code>username,password</code>.</p><textarea className="pf-bulk" placeholder="account1:pass1
account2:pass2
account3,pass3" spellCheck={!1} autoComplete="off" value={iM} onChange={j1 => iP(j1.target.value)} /><div className="pf-form-actions"><span className="pf-hint">Bad lines are skipped. Existing usernames stay unchanged.</span><button className="btn btn-primary" disabled={ih} onClick={iZ}><span className="material-icons">upload</span>Import</button></div></s.Fragment>}</section><section className="pf-list-wrap"><div className="pf-list-head"><div className="pf-head-left"><span className="pf-list-title">All accounts <span className="pf-count">{i2.length}</span></span><button className="btn btn-danger pf-bulk-btn" disabled={il.size === 0} onClick={iy}><span className="material-icons">delete_sweep</span>Delete selected{il.size ? " (" + il.size + ")" : ""}</button><button className="btn btn-ghost pf-bulk-btn" disabled={iO === 0} onClick={ix}><span className="material-icons">person_off</span>Delete inactive{iO ? " (" + iO + ")" : ""}</button></div><input className="pf-search" placeholder="Search username..." autoComplete="off" value={i6} onChange={j1 => i7(j1.target.value)} /></div><div className="pf-row pf-row-head"><div className="pf-col-check"><input type="checkbox" className="pf-check" aria-label="Select all" ref={j1 => {
            if (j1) {
              j1.indeterminate = iu && !iW;
            }
          }} checked={iW} onChange={j1 => ig(im, j1.target.checked)} /></div><div>#</div><div className="pf-th-sort" onClick={() => iG("username")}>Username{ik("username")}</div><div className="pf-th-sort" onClick={() => iG("bookings")}>Bookings{ik("bookings")}</div><div>Verified</div><div className="pf-th-sort" onClick={() => iG("active")}>Active{ik("active")}</div><div /></div><div className="pf-rows">{ir.length === 0 ? <div className="pf-empty">{i2.length ? "No accounts match your search." : "No accounts yet. Add one above to begin."}</div> : iA.map((j1, j2) => <div className={"pf-row" + (il.has(j1.id) ? " is-selected" : "")} key={j1.id}><div className="pf-col-check"><input type="checkbox" className="pf-check" aria-label={"Select " + j1.username} checked={il.has(j1.id)} onChange={() => iR(j1.id)} /></div><div className="pf-col-sno">{j2 + 1}</div><div className="pf-col-username" title={j1.username}>{j1.username}</div><div className="pf-col-bookings"><button className="pf-booking-count" title="View this account's booking history" onClick={() => ia(j1)}><span className="material-icons">receipt_long</span>{i4[j1.id] || 0}</button></div><div className="pf-col-verify">{j0(j1)}<button className="pf-icon-btn" title="Check if this IRCTC ID is verified" disabled={iE.has(j1.id)} onClick={() => iK(j1)}><span className="material-icons">fact_check</span></button></div><div className="pf-col-active"><button className={"pf-toggle " + (j1.is_active ? "is-on" : "")} aria-pressed={j1.is_active ? "true" : "false"} title={j1.is_active ? "Active - click to disable" : "Inactive - click to enable"} onClick={() => iN(j1)} /></div><div className="pf-col-actions"><button className="pf-icon-btn" title="Edit" onClick={() => iC(j1)}><span className="material-icons">edit</span></button><button className="pf-icon-btn is-danger" title="Delete" onClick={() => iF(j1)}><span className="material-icons">delete</span></button></div></div>)}</div></section>{iX.element}{iv.element}</div>;
}
(0, o.createRoot)(document.getElementById("root")).render(<_Component />);