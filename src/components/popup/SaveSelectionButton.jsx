import React from 'react';
import { useI18nContext } from '../../contexts/I18nContext';

const SaveSelectionButton = ({ onClick, disabled = false }) => {
  const { t } = useI18nContext();

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className='w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors'
      title={disabled ? t('action_needs_connection') : ''}
    >
      {t('save_selection_context')}
    </button>
  );
};

export default SaveSelectionButton;
