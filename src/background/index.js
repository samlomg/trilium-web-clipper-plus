import React from 'react';
import ReactDOM from 'react-dom/client';
import { AppProvider } from '../contexts/AppContext';
import { ConnectionProvider } from '../contexts/ConnectionContext';
import { I18nProvider } from '../contexts/I18nContext';
import BackgroundService from '../components/background/BackgroundService';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <AppProvider>
      <ConnectionProvider>
        <I18nProvider>
          <BackgroundService />
        </I18nProvider>
      </ConnectionProvider>
    </AppProvider>
  </React.StrictMode>
);
