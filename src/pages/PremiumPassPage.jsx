/**
 * Reconstructed Premium Pass wrapper page for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/premium-pass-YdpE4ty9.js
 * IPC contract: window.api.premiumPass.{close, resize}, window.api.dailyPass.notifyChanged
 * Note: DailyPassModal source remains preserved in recovery/deobfuscated/dist-renderer/assets/DailyPassModal-D7l8B_YR.js
 */

import React, { useEffect } from 'react';

export default function PremiumPassPage({ DailyPassModal }) {
  const handleClose = () => {
    try {
      window.api.premiumPass.close();
    } catch {}
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handlePhaseResize = () => {
    requestAnimationFrame(() => {
      try {
        const header = document.querySelector('.pp-header');
        const card = document.querySelector('.dp-card');
        if (!card) return;
        const unit = parseFloat(getComputedStyle(document.documentElement).fontSize) / 15;
        const height =
          (header ? header.offsetHeight : unit * 40) +
          Math.ceil(card.getBoundingClientRect().height) +
          unit * 24;
        window.api.premiumPass.resize(height);
      } catch {}
    });
  };

  return (
    <div className="pp-shell">
      <header className="pp-header drag-region">
        <span className="pp-title">Premium Pass</span>
        <button className="pp-close no-drag" title="Close" onClick={handleClose}>
          <span className="material-icons">close</span>
        </button>
      </header>
      <div className="pp-body">
        <DailyPassModal
          open={true}
          variant="page"
          title="Unlock Premium"
          onResolved={(changed) => {
            if (changed) {
              try {
                window.api.dailyPass.notifyChanged();
              } catch {}
            }
            handleClose();
          }}
          onPhase={handlePhaseResize}
        />
      </div>
    </div>
  );
}
