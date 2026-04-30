import React, { useState, useEffect } from 'react';
import { useI18nContext } from '../../contexts/I18nContext';
import { useSettingsContext } from '../../contexts/SettingsContext';

const DesktopSetup = () => {
  const { t } = useI18nContext();
  const { settings, updateSettings } = useSettingsContext();
  const [port, setPort] = useState(settings.triliumDesktopPort || '');

  useEffect(() => {
    setPort(settings.triliumDesktopPort || '');
  }, [settings.triliumDesktopPort]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateSettings({ triliumDesktopPort: port });
  };

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-2">{t('trilium_desktop_instance')}</h2>
      <p className="text-gray-600 mb-4">{t('desktop_port_description')}</p>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="trilium-desktop-port" className="block font-semibold mb-2">
            {t('trilium_desktop_port')}
          </label>
          <input
            type="text"
            id="trilium-desktop-port"
            className="border rounded px-3 py-2 w-64"
            placeholder={t('port_placeholder')}
            value={port}
            onChange={(e) => setPort(e.target.value)}
          />
        </div>
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          {t('save_settings')}
        </button>
      </form>
    </div>
  );
};

export default DesktopSetup;
