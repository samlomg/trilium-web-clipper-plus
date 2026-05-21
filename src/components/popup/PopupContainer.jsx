import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { useConnectionContext } from '../../contexts/ConnectionContext';
import { useI18nContext } from '../../contexts/I18nContext';
import { useMessage } from '../../hooks/useMessage';
import ConnectionStatus from './ConnectionStatus';
import SaveButton from './SaveButton';
import SaveSelectionButton from './SaveSelectionButton';
import OptionsButton from './OptionsButton';
import HelpButton from './HelpButton';

const PopupContainer = () => {
  const { loading, error } = useAppContext();
  const { isConnected } = useConnectionContext();
  const { t } = useI18nContext();
  const { sendMessage } = useMessage();
  const [hasSelection, setHasSelection] = useState(false);

  useEffect(() => {
    const checkSelection = async () => {
      try {
        const response = await sendMessage({ name: 'check-selection' });
        if (response && response.hasSelection) {
          setHasSelection(true);
        }
      } catch (error) {
        console.error('Failed to check selection:', error);
      }
    };
    checkSelection();
  }, []);

  const handleSaveWholePage = async () => {
    try {
      await sendMessage({ name: 'save-whole-page' });
    } catch (error) {
      console.error('Failed to save page:', error);
    }
  };

  const handleSaveSelection = async () => {
    try {
      await sendMessage({ name: 'save-selection' });
    } catch (error) {
      console.error('Failed to save selection:', error);
    }
  };

  if (loading) {
    return <div className="p-4">Loading...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="w-80 p-4 bg-white">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">{t('app_title')}</h3>
        <div className="flex gap-2">
          <OptionsButton />
          <HelpButton />
        </div>
      </div>

      <div id="already-visited" className="mb-4"></div>

      <SaveButton
        onClick={handleSaveWholePage}
        disabled={!isConnected}
      />

      {hasSelection && (
        <div className="mt-2">
          <SaveSelectionButton
            onClick={handleSaveSelection}
            disabled={!isConnected}
          />
        </div>
      )}

      <div className="mt-4">
        <button
          onClick={() => sendMessage({ name: 'trigger-trilium-search' })}
          className="px-3 py-1 text-sm border rounded hover:bg-gray-100"
        >
          {t('check')}
        </button>

        <div className="mt-2 text-sm">
          <span>{t('status')}:</span>
          <ConnectionStatus />
        </div>
      </div>
    </div>
  );
};

export default PopupContainer;
