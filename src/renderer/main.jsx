/**
 * Production Electron renderer entrypoint for Bingo Game v7.0.2 (Incomplete Shell).
 * Uses real preload window.api ONLY — never imports src/dev/mockApi.js.
 */

import React from 'react';
import { createRoot } from 'react-dom/client';
import HistoryPage from '../pages/HistoryPage.jsx';
import LicensePage from '../pages/LicensePage.jsx';
import MiniPage from '../pages/MiniPage.jsx';
import NewTicketPage from '../pages/NewTicketPage.jsx';
import NewsPage from '../pages/NewsPage.jsx';
import OpenTicketPage from '../pages/OpenTicketPage.jsx';
import PaymentPage from '../pages/PaymentPage.jsx';
import PnrAiPage from '../pages/PnrAiPage.jsx';
import PnrPage from '../pages/PnrPage.jsx';
import PremiumPassPage from '../pages/PremiumPassPage.jsx';
import ProfilePage from '../pages/ProfilePage.jsx';
import ProxyPage from '../pages/ProxyPage.jsx';
import TokensPage from '../pages/TokensPage.jsx';
import ToolbarPage from '../pages/ToolbarPage.jsx';
import TransferPage from '../pages/TransferPage.jsx';
import DailyPassModal from '../components/DailyPassModal.jsx';

const PAGE_COMPONENTS = {
  toolbar: () => <ToolbarPage />,
  'open-ticket': () => <OpenTicketPage />,
  'new-ticket': () => <NewTicketPage />,
  mini: () => <MiniPage />,
  payment: () => <PaymentPage />,
  profile: () => <ProfilePage />,
  proxy: () => <ProxyPage />,
  history: () => <HistoryPage />,
  tokens: () => <TokensPage />,
  transfer: () => <TransferPage />,
  pnr: () => <PnrPage />,
  'pnr-ai': () => <PnrAiPage />,
  news: () => <NewsPage />,
  license: () => <LicensePage />,
  'premium-pass': () => <PremiumPassPage DailyPassModal={DailyPassModal} />,
};

function AppRouter() {
  const params = new URLSearchParams(window.location.search);
  const page = params.get('page') || 'open-ticket';
  const renderPage = PAGE_COMPONENTS[page] || PAGE_COMPONENTS['open-ticket'];
  return renderPage();
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(<AppRouter />);
}
