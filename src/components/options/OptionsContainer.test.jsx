import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import OptionsContainer from './OptionsContainer';

vi.mock('../../contexts/AppContext', () => ({
  AppProvider: ({ children }) => children,
  useAppContext: () => ({ loading: false, error: null })
}));

vi.mock('../../contexts/SettingsContext', () => ({
  SettingsProvider: ({ children }) => children,
  useSettingsContext: () => ({
    settings: {
      triliumDesktopPort: '',
      triliumServerUrl: '',
      authToken: '',
      autoClipPatterns: '',
      includeUrlInNote: false,
      language: 'en'
    },
    loading: false,
    updateSettings: vi.fn(),
    reloadSettings: vi.fn()
  })
}));

vi.mock('../../contexts/I18nContext', () => ({
  I18nProvider: ({ children }) => children,
  useI18nContext: () => ({
    t: (key) => key,
    language: 'en',
    changeLanguage: vi.fn()
  })
}));

describe('OptionsContainer', () => {
  it('should render options container', () => {
    render(<OptionsContainer />);

    expect(screen.getByText(/trilium_desktop_instance/i)).toBeInTheDocument();
  });

  it('should render desktop setup section', () => {
    render(<OptionsContainer />);

    expect(screen.getByText(/desktop_port_description/i)).toBeInTheDocument();
    expect(screen.getByText(/trilium_desktop_port/i)).toBeInTheDocument();
  });

  it('should render server setup section', () => {
    render(<OptionsContainer />);

    expect(screen.getByText(/trilium_server_instance/i)).toBeInTheDocument();
    expect(screen.getByText(/server_description/i)).toBeInTheDocument();
  });

  it('should render auto clip patterns section', () => {
    render(<OptionsContainer />);

    expect(screen.getByText(/auto_clip_patterns_title/i)).toBeInTheDocument();
    expect(screen.getByText(/auto_clip_patterns_desc/i)).toBeInTheDocument();
  });

  it('should render save link options section', () => {
    render(<OptionsContainer />);

    expect(screen.getByText(/save_link_options_title/i)).toBeInTheDocument();
    expect(screen.getByText(/include_url_in_note_label/i)).toBeInTheDocument();
  });

  it('should render language selector', () => {
    render(<OptionsContainer />);

    expect(screen.getByLabelText(/language/i)).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });
});
