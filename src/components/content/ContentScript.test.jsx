import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AppProvider } from '../../contexts/AppContext';
import { ConnectionProvider } from '../../contexts/ConnectionContext';
import { I18nProvider } from '../../contexts/I18nContext';
import ContentScript from './ContentScript';

vi.mock('../../contexts/AppContext', () => ({
  AppProvider: ({ children }) => children,
  useAppContext: () => ({ loading: false, error: null })
}));

vi.mock('../../contexts/ConnectionContext', () => ({
  ConnectionProvider: ({ children }) => children,
  useConnectionContext: () => ({ status: 'unknown', isConnected: false })
}));

vi.mock('../../contexts/I18nContext', () => ({
  I18nProvider: ({ children }) => children,
  useI18nContext: () => ({
    t: (key) => key,
    language: 'en'
  })
}));

describe('ContentScript', () => {
  it('should render content script component', () => {
    render(
      <AppProvider>
        <ConnectionProvider>
          <I18nProvider>
            <ContentScript />
          </I18nProvider>
        </ConnectionProvider>
      </AppProvider>
    );

    expect(screen.getByText(/content_script/i)).toBeInTheDocument();
  });

  it('should render connection status', () => {
    render(
      <AppProvider>
        <ConnectionProvider>
          <I18nProvider>
            <ContentScript />
          </I18nProvider>
        </ConnectionProvider>
      </AppProvider>
    );

    expect(screen.getByText(/status/i)).toBeInTheDocument();
  });

  it('should render not connected status when not connected', () => {
    render(
      <AppProvider>
        <ConnectionProvider>
          <I18nProvider>
            <ContentScript />
          </I18nProvider>
        </ConnectionProvider>
      </AppProvider>
    );

    expect(screen.getByText(/not connected/i)).toBeInTheDocument();
  });
});
