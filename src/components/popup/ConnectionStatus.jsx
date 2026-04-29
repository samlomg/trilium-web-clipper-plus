import React from 'react';
import { useConnectionContext } from '../../contexts/ConnectionContext';
import { useI18nContext } from '../../contexts/I18nContext';

const ConnectionStatus = () => {
  const { status, isConnected, port, url } = useConnectionContext();
  const { t } = useI18nContext();

  const getStatusText = () => {
    switch (status) {
      case 'not-found':
        return <span className="text-red-500">{t('not_found')}</span>;
      case 'version-mismatch':
        return <span className="text-orange-500">{t('version_mismatch')}</span>;
      case 'found-desktop':
        return <span className="text-green-500">{t('connected_port', { port })}</span>;
      case 'found-server':
        return (
          <span className="text-green-500" title={`Connected to ${url}`}>
            {t('connected_server')}
          </span>
        );
      default:
        return <span>{t('unknown')}</span>;
    }
  };

  return <span id="connection-status">{getStatusText()}</span>;
};

export default ConnectionStatus;
