import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/tokens.css';
import './styles.css';
import './styles/premium.css';

const webApp = window.Telegram?.WebApp;
if (webApp) {
  webApp.ready();
  webApp.expand();
  webApp.setHeaderColor?.('bg_color');
  webApp.setBackgroundColor?.('bg_color');
}
createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
