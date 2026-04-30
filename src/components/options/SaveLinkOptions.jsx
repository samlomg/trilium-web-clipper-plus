import React from 'react';
import { useI18nContext } from '../../contexts/I18nContext';
import { useSettingsContext } from '../../contexts/SettingsContext';

const SaveLinkOptions = () => {
  const { t } = useI18nContext();
  const { settings, updateSettings } = useSettingsContext();

  const handleChange = async (e) => {
    await updateSettings({ includeUrlInNote: e.target.checked });
  };

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-2">{t('save_link_options_title')}</h2>
      <div className="mb-4">
        <input
          type="checkbox"
          id="include-url-in-note"
          name="include-url-in-note"
          className="mr-2"
          checked={settings.includeUrlInNote || false}
          onChange={handleChange}
        />
        <label htmlFor="include-url-in-note" className="cursor-pointer">
          {t('include_url_in_note_label')}
        </label>
        <p className="mt-2 text-sm text-gray-600">{t('include_url_in_note_desc')}</p>
      </div>
    </div>
  );
};

export default SaveLinkOptions;
