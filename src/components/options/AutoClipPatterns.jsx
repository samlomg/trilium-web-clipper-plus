import React, { useState, useEffect } from 'react';
import { useI18nContext } from '../../contexts/I18nContext';
import { useSettingsContext } from '../../contexts/SettingsContext';

const AutoClipPatterns = () => {
  const { t } = useI18nContext();
  const { settings, updateSettings } = useSettingsContext();
  const [patterns, setPatterns] = useState(settings.autoClipPatterns || '');

  useEffect(() => {
    setPatterns(settings.autoClipPatterns || '');
  }, [settings.autoClipPatterns]);

  const handleSave = async () => {
    await updateSettings({ autoClipPatterns: patterns });
  };

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-2">{t('auto_clip_patterns_title')}</h2>
      <p className="text-gray-600 mb-4">{t('auto_clip_patterns_desc')}</p>
      <textarea
        id="auto-clip-patterns"
        rows="5"
        className="w-full border rounded px-3 py-2 mb-2"
        value={patterns}
        onChange={(e) => setPatterns(e.target.value)}
      />
      <button onClick={handleSave} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
        {t('save_auto_clip_btn')}
      </button>
    </div>
  );
};

export default AutoClipPatterns;
