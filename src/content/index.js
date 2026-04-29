import React from 'react';
import ReactDOM from 'react-dom/client';
import { AppProvider } from '../contexts/AppContext';
import { ConnectionProvider } from '../contexts/ConnectionContext';
import { I18nProvider } from '../contexts/I18nContext';
import ContentScript from '../components/content/ContentScript';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <AppProvider>
      <ConnectionProvider>
        <I18nProvider>
          <ContentScript />
        </I18nProvider>
      </ConnectionProvider>
    </AppProvider>
  </React.StrictMode>
);
