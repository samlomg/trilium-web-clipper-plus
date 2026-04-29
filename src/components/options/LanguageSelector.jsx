import React from 'react';
import { useI18nContext } from '../../contexts/I18nContext';

const LanguageSelector = () => {
  const { t } = useI18nContext();

  return (
    <div className="mt-8">
      <label htmlFor="language-select" className="font-semibold">
        {t('language')}:
      </label>
      <select id="language-select" className="ml-2 border rounded px-3 py-2">
        <option value="en">{t('language_english')}</option>
        <option value="zh">{t('language_chinese')}</option>
      </select>
    </div>
  );
};

export default LanguageSelector;
