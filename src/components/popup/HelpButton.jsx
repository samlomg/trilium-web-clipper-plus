import React from 'react';
import { useI18nContext } from '../../contexts/I18nContext';

const HelpButton = () => {
  const { t } = useI18nContext();

  const handleClick = () => {
    window.open('https://github.com/zadam/trilium/wiki/Web-clipper', '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="px-3 py-1 text-sm border rounded hover:bg-gray-100 transition-colors"
    >
      {t('help')}
    </button>
  );
};

export default HelpButton;
