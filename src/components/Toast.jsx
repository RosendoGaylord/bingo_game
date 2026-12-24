/**
 * Reconstructed Toast hook/component for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/Toast-nP0cAXBI.js
 */
import React, { useCallback, useEffect, useState } from 'react';

function ToastView({ msg, kind, show }) {
  const cls = [
    'toast',
    show ? 'show' : '',
    kind === 'error'
      ? 'is-error'
      : kind === 'success'
        ? 'is-success'
        : kind === 'accent'
          ? 'is-accent'
          : '',
  ]
    .filter(Boolean)
    .join(' ');
  const icon =
    kind === 'error'
      ? 'error_outline'
      : kind === 'success'
        ? 'check_circle'
        : kind === 'accent'
          ? 'event_seat'
          : 'info';

  return (
    <div className={cls}>
      <span className="material-icons toast-icon">{icon}</span>
      <span className="toast-msg">{msg}</span>
    </div>
  );
}

export function useToast() {
  const [state, setState] = useState({ msg: '', kind: '', show: false });

  const show = useCallback((msg, kind = '') => {
    setState({ msg, kind, show: true });
  }, []);

  useEffect(() => {
    if (!state.show) return undefined;
    const timer = setTimeout(
      () => setState((prev) => ({ ...prev, show: false })),
      2400,
    );
    return () => clearTimeout(timer);
  }, [state.show, state.msg]);

  return {
    show,
    element: <ToastView msg={state.msg} kind={state.kind} show={state.show} />,
  };
}
