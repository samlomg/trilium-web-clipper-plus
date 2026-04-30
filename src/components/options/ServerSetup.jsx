import React, { useState, useEffect } from 'react';
import { useI18nContext } from '../../contexts/I18nContext';
import { useSettingsContext } from '../../contexts/SettingsContext';

const ServerSetup = () => {
  const { t } = useI18nContext();
  const { settings, updateSettings } = useSettingsContext();
  const [url, setUrl] = useState(settings.triliumServerUrl || '');
  const [password, setPassword] = useState('');
  const [totp, setTotp] = useState('');

  useEffect(() => {
    setUrl(settings.triliumServerUrl || '');
  }, [settings.triliumServerUrl]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateSettings({
      triliumServerUrl: url,
      authToken: password
    });
  };

  const handleRemoveSetup = async (e) => {
    e.preventDefault();
    await updateSettings({
      triliumServerUrl: '',
      authToken: ''
    });
  };

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-2">{t('trilium_server_instance')}</h2>
      <p className="text-gray-600 mb-4">{t('server_description')}</p>
      <div className="mb-4">
        <strong>
          {t('server_configured')} <a href="" className="text-blue-500"></a>.
        </strong>
        <p className="mt-2">
          <span>You can also</span>{' '}
          <button onClick={handleRemoveSetup} className="text-blue-500 underline cursor-pointer bg-transparent border-none p-0">
            {t('remove_setup')}
          </button>{' '}
          <span>{t('reconfigure')}</span>.
        </p>
      </div>
      <form className="hidden" onSubmit={handleSubmit}>
        <table className="w-full">
          <tbody>
            <tr>
              <th className="text-left pr-4">{t('trilium_server_url')}</th>
              <td>
                <input type="text" id="trilium-server-url" className="border rounded px-3 py-2 w-full" value={url} onChange={(e) => setUrl(e.target.value)} />
              </td>
            </tr>
            <tr>
              <th className="text-left pr-4">{t('password')}</th>
              <td>
                <input type="password" id="trilium-server-password" className="border rounded px-3 py-2 w-full" value={password} onChange={(e) => setPassword(e.target.value)} />
              </td>
            </tr>
            <tr>
              <th className="text-left pr-4">{t('totp_token')}</th>
              <td>
                <input type="text" id="trilium-server-totp" className="border rounded px-3 py-2 w-full" placeholder={t('totp_placeholder')} value={totp} onChange={(e) => setTotp(e.target.value)} />
              </td>
            </tr>
            <tr>
              <th></th>
              <td>
                <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                  {t('login_server')}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <p className="mt-4 text-gray-600">{t('password_note')}</p>
      </form>
    </div>
  );
};

export default ServerSetup;
