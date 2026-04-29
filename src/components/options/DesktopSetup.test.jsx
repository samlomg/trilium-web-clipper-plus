import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import DesktopSetup from './DesktopSetup';

vi.mock('../../contexts/SettingsContext', () => ({
  SettingsProvider: ({ children }) => children,
  useSettingsContext: () => ({
    settings: {
      triliumDesktopPort: ''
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

describe('DesktopSetup', () => {
  it('should render desktop setup section', () => {
    render(<DesktopSetup />);

    expect(screen.getByText(/trilium_desktop_instance/i)).toBeInTheDocument();
  });

  it('should render port description', () => {
    render(<DesktopSetup />);

    expect(screen.getByText(/desktop_port_description/i)).toBeInTheDocument();
  });

  it('should render port input field', () => {
    render(<DesktopSetup />);

    expect(screen.getByLabelText(/trilium_desktop_port/i)).toBeInTheDocument();
  });

  it('should render save button', () => {
    render(<DesktopSetup />);

    expect(screen.getByText(/save_settings/i)).toBeInTheDocument();
  });

  it('should have placeholder text for port input', () => {
    render(<DesktopSetup />);

    const portInput = screen.getByLabelText(/trilium_desktop_port/i);
    expect(portInput).toHaveAttribute('placeholder', 'port_placeholder');
  });
});
