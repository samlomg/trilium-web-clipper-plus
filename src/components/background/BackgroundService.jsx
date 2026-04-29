import React from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { useConnectionContext } from '../../contexts/ConnectionContext';
import { useI18nContext } from '../../contexts/I18nContext';

const BackgroundService = () => {
  const { loading, error } = useAppContext();
  const { isConnected } = useConnectionContext();
  const { t } = useI18nContext();

  if (loading) {
    return <div className="p-4">Loading...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="background-service">
      <h1>{t('background_service')}</h1>
      <p>Status: {isConnected ? 'Connected' : 'Not connected'}</p>
      <p>Service: Running</p>
    </div>
  );
};

export default BackgroundService;
