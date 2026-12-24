/**
 * Reconstructed License entry page for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/license-g2FcGENn.js
 * IPC contract: window.api.{getRememberedLicense, setRememberedLicense, validateLicense, licenseAccepted, licenseResize, quit}
 */

import React, { useEffect, useRef, useState } from 'react';

export default function LicensePage() {
  const [licenseKey, setLicenseKey] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [validating, setValidating] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    window.api.getRememberedLicense?.()
      .then((saved) => {
        if (saved) {
          setLicenseKey(saved);
          setRemember(true);
        }
      })
      .catch(() => {});
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  useEffect(() => {
    requestAnimationFrame(() => {
      try {
        const header = document.querySelector('.license-header');
        const body = document.querySelector('.license-body');
        const height = (header?.offsetHeight || 0) + (body?.offsetHeight || 0);
        if (height > 0) {
          window.api.licenseResize?.(height);
        }
      } catch {}
    });
  }, [error]);

  async function handleValidate() {
    const trimmed = licenseKey.trim();
    if (!trimmed) {
      setError('Please enter a license key.');
      return;
    }
    setError('');
    setValidating(true);
    try {
      const result = await window.api.validateLicense(trimmed);
      if (result.valid) {
        try {
          await window.api.setRememberedLicense?.(trimmed, remember);
        } catch {}
        await window.api.licenseAccepted();
      } else {
        setError(result.error || 'Invalid license key.');
        setValidating(false);
      }
    } catch (err) {
      setError('Validation failed: ' + (err?.message || err));
      setValidating(false);
    }
  }

  return (
    <div className="license-card">
      <header className="license-header drag-region">
        <img src="./assets/img/logo.png" alt="Bingo" className="license-logo" />
        <div>
          <div className="license-brand">BINGO</div>
          <div className="license-tagline">Smart Software for Smart Users</div>
        </div>
      </header>
      <div className="license-body">
        <h2 className="license-title">
          <svg className="title-ico" viewBox="0 0 512 512" aria-hidden="true">
            <path d="M336 352c97.2 0 176-78.8 176-176S433.2 0 336 0S160 78.8 160 176c0 18.7 2.9 36.8 8.3 53.7L7 391c-4.5 4.5-7 10.6-7 17l0 80c0 17.7 14.3 32 32 32l80 0c17.7 0 32-14.3 32-32l0-32 32 0c17.7 0 32-14.3 32-32l0-32 32 0c8.5 0 16.6-3.4 22.6-9.4l25.4-25.4c16.9 5.4 35 8.3 53.7 8.3zM376 96a40 40 0 1 1 0 80 40 40 0 1 1 0-80z" />
          </svg>
          Enter License Key
        </h2>
        <p className="license-subtitle">Activate Bingo to continue.</p>
        <input
          ref={inputRef}
          type="text"
          className="bingo-input license-input"
          placeholder="XXXX-XXXX-XXXX-XXXX"
          autoComplete="off"
          spellCheck={false}
          value={licenseKey}
          onChange={(e) => setLicenseKey(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleValidate();
          }}
        />
        <label className="license-remember">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          <span>Remember me</span>
        </label>
        <div className="license-error">{error}</div>
        <button
          onClick={handleValidate}
          disabled={validating}
          className={'btn btn-primary license-validate ' + (validating ? 'loading' : '')}
        >
          <span className="material-icons">{validating ? 'autorenew' : 'verified'}</span>
          Validate
        </button>
        <button onClick={() => window.api.quit()} className="btn btn-ghost license-quit">
          Quit
        </button>
      </div>
    </div>
  );
}
