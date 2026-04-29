import React from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { useSettingsContext } from '../../contexts/SettingsContext';
import { useI18nContext } from '../../contexts/I18nContext';
import DesktopSetup from './DesktopSetup';
import ServerSetup from './ServerSetup';
import AutoClipPatterns from './AutoClipPatterns';
import SaveLinkOptions from './SaveLinkOptions';
import LanguageSelector from './LanguageSelector';

const OptionsContainer = () => {
  const { loading, error } = useAppContext();
  const { settings } = useSettingsContext();
  const { t } = useI18nContext();

  if (loading) {
    return <div className="p-4">Loading...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white">
      <h1 className="text-2xl font-bold mb-6">{t('app_title')}</h1>

      <DesktopSetup />

      <ServerSetup />

      <AutoClipPatterns />

      <SaveLinkOptions />

      <LanguageSelector />
    </div>
  );
};

export default OptionsContainer;
