import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import PopupContainer from './PopupContainer';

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
    t: (key) => key === 'app_title' ? 'Clipper Assistant' : key,
    language: 'en'
  })
}));

describe('PopupContainer', () => {
  it('should render popup container', () => {
    render(<PopupContainer />);

    expect(screen.getByText('Clipper Assistant')).toBeInTheDocument();
  });

  it('should render connection status', () => {
    render(<PopupContainer />);

    expect(screen.getByText(/status/i)).toBeInTheDocument();
  });

  it('should render save button', () => {
    render(<PopupContainer />);

    expect(screen.getByText(/save_whole_page/i)).toBeInTheDocument();
  });
});
