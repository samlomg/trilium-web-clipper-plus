import React from 'react';
import ReactDOM from 'react-dom/client';
import { AppProvider } from '../contexts/AppContext';
import { SettingsProvider } from '../contexts/SettingsContext';
import { I18nProvider } from '../contexts/I18nContext';
import OptionsContainer from '../components/options/OptionsContainer';
import '../styles/options.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <AppProvider>
      <SettingsProvider>
        <I18nProvider>
          <OptionsContainer />
        </I18nProvider>
      </SettingsProvider>
    </AppProvider>
  </React.StrictMode>
);
