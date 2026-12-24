/**
 * Reconstructed ConfirmModal hook/component for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/ConfirmModal-EtDiMLBr.js
 */
import React, { useCallback, useState } from 'react';

export function useConfirmModal() {
  const [pending, setPending] = useState(null);

  const ask = useCallback(
    (msg, okLabel = 'Delete') =>
      new Promise((resolve) => setPending({ msg, okLabel, resolve })),
    [],
  );

  const finish = (accepted) => {
    if (pending) pending.resolve(accepted);
    setPending(null);
  };

  const element = pending ? (
    <div className="confirm-overlay">
      <div className="confirm-card">
        <div className="confirm-text">{pending.msg}</div>
        <div className="confirm-actions">
          <button className="btn btn-ghost" onClick={() => finish(false)}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={() => finish(true)}>
            {pending.okLabel}
          </button>
        </div>
      </div>
    </div>
  ) : null;

  return { ask, element };
}
