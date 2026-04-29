import React from 'react';
import ReactDOM from 'react-dom/client';
import { AppProvider } from '../contexts/AppContext';
import { ConnectionProvider } from '../contexts/ConnectionContext';
import { I18nProvider } from '../contexts/I18nContext';
import PopupContainer from '../components/popup/PopupContainer';
import '../styles/popup.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppProvider>
      <ConnectionProvider>
        <I18nProvider>
          <PopupContainer />
        </I18nProvider>
      </ConnectionProvider>
    </AppProvider>
  </React.StrictMode>
);
