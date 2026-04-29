import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import ServerSetup from './ServerSetup';

vi.mock('../../contexts/SettingsContext', () => ({
  SettingsProvider: ({ children }) => children,
  useSettingsContext: () => ({
    settings: {
      triliumServerUrl: '',
      authToken: ''
    },
    loading: false,
    updateSettings: vi.fn()
  })
}));

vi.mock('../../contexts/I18nContext', () => ({
  I18nProvider: ({ children }) => children,
  useI18nContext: () => ({
    t: (key) => key,
    language: 'en'
  })
}));

describe('ServerSetup', () => {
  it('should render server setup section', () => {
    render(<ServerSetup />);

    expect(screen.getByText(/trilium_server_instance/i)).toBeInTheDocument();
  });

  it('should render server description', () => {
    render(<ServerSetup />);

    expect(screen.getByText(/server_description/i)).toBeInTheDocument();
  });

  it('should render configured server message', () => {
    render(<ServerSetup />);

    expect(screen.getByText(/server_configured/i)).toBeInTheDocument();
  });

  it('should render remove setup link', () => {
    render(<ServerSetup />);

    expect(screen.getByText(/remove_setup/i)).toBeInTheDocument();
  });

  it('should render reconfigure text', () => {
    render(<ServerSetup />);

    expect(screen.getByText(/reconfigure/i)).toBeInTheDocument();
  });
});
