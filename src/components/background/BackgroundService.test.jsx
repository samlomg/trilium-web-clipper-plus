import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import BackgroundService from './BackgroundService';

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

describe('BackgroundService', () => {
  it('should render background service component', () => {
    render(<BackgroundService />);

    expect(screen.getByText(/background_service/i)).toBeInTheDocument();
  });

  it('should render connection status', () => {
    render(<BackgroundService />);

    expect(screen.getByText(/status/i)).toBeInTheDocument();
  });

  it('should render service status', () => {
    render(<BackgroundService />);

    expect(screen.getByText(/running/i)).toBeInTheDocument();
  });
});
