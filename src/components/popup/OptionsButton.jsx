import React from 'react';
import { useI18nContext } from '../../contexts/I18nContext';

const OptionsButton = () => {
  const { t } = useI18nContext();

  const handleClick = () => {
    browser.runtime.openOptionsPage();
  };

  return (
    <button
      onClick={handleClick}
      className="px-3 py-1 text-sm border rounded hover:bg-gray-100 transition-colors"
    >
      {t('options')}
    </button>
  );
};

export default OptionsButton;
