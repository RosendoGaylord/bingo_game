import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { installMockApi } from '@src/dev/mockApi.js';
import HistoryPage from '@src/pages/HistoryPage.jsx';
import LicensePage from '@src/pages/LicensePage.jsx';
import MiniPage from '@src/pages/MiniPage.jsx';
import NewTicketPage from '@src/pages/NewTicketPage.jsx';
import NewsPage from '@src/pages/NewsPage.jsx';
import OpenTicketPage from '@src/pages/OpenTicketPage.jsx';
import PaymentPage from '@src/pages/PaymentPage.jsx';
import PnrAiPage from '@src/pages/PnrAiPage.jsx';
import PnrPage from '@src/pages/PnrPage.jsx';
import PremiumPassPage from '@src/pages/PremiumPassPage.jsx';
import ProfilePage from '@src/pages/ProfilePage.jsx';
import ProxyPage from '@src/pages/ProxyPage.jsx';
import TokensPage from '@src/pages/TokensPage.jsx';
import ToolbarPage from '@src/pages/ToolbarPage.jsx';
import TransferPage from '@src/pages/TransferPage.jsx';
import DailyPassModal from '@src/components/DailyPassModal.jsx';

installMockApi();

const PAGES = [
  ['toolbar', 'Toolbar', () => <ToolbarPage />],
  ['open-ticket', 'Tickets', () => <OpenTicketPage />],
  ['new-ticket', 'New Ticket', () => <NewTicketPage />],
  ['mini', 'Mini Booking', () => <MiniPage />],
  ['payment', 'Payment', () => <PaymentPage />],
  ['profile', 'Profile', () => <ProfilePage />],
  ['proxy', 'Proxies', () => <ProxyPage />],
  ['history', 'History', () => <HistoryPage />],
  ['tokens', 'Tokens', () => <TokensPage />],
  ['transfer', 'Transfer', () => <TransferPage />],
  ['pnr', 'PNR', () => <PnrPage />],
  ['pnr-ai', 'PNR AI', () => <PnrAiPage />],
  ['news', 'News', () => <NewsPage />],
  ['license', 'License', () => <LicensePage />],
  ['premium-pass', 'Premium Pass', () => <PremiumPassPage DailyPassModal={DailyPassModal} />],
];

function DevShell() {
  const [active, setActive] = useState('toolbar');
  const current = PAGES.find(([key]) => key === active) || PAGES[0];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        overflow: 'hidden',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      <nav
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          flexShrink: 0,
          gap: 6,
          padding: '8px 12px',
          background: '#111827',
          color: '#f9fafb',
          alignItems: 'center',
          zIndex: 9999,
        }}
      >
        <strong style={{ marginRight: 8 }}>OFFLINE MOCK IPC</strong>
        {PAGES.map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setActive(key)}
            style={{
              padding: '4px 10px',
              borderRadius: 4,
              border: 'none',
              cursor: 'pointer',
              background: active === key ? '#2563eb' : '#374151',
              color: '#fff',
            }}
          >
            {label}
          </button>
        ))}
      </nav>
      <div style={{ flex: 1, minHeight: 0, overflow: 'auto', position: 'relative' }}>
        {current[2]()}
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<DevShell />);
