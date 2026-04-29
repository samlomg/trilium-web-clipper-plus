import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import SaveLinkOptions from './SaveLinkOptions';

vi.mock('../../contexts/SettingsContext', () => ({
  SettingsProvider: ({ children }) => children,
  useSettingsContext: () => ({
    settings: {
      includeUrlInNote: false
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

describe('SaveLinkOptions', () => {
  it('should render save link options section', () => {
    render(<SaveLinkOptions />);

    expect(screen.getByText(/save_link_options_title/i)).toBeInTheDocument();
  });

  it('should render include URL checkbox', () => {
    render(<SaveLinkOptions />);

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeInTheDocument();
    expect(checkbox).toHaveAttribute('id', 'include-url-in-note');
  });

  it('should render include URL label', () => {
    render(<SaveLinkOptions />);

    expect(screen.getByText(/include_url_in_note_label/i)).toBeInTheDocument();
  });

  it('should render include URL description', () => {
    render(<SaveLinkOptions />);

    expect(screen.getByText(/include_url_in_note_desc/i)).toBeInTheDocument();
  });

  it('should have checkbox unchecked by default', () => {
    render(<SaveLinkOptions />);

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
  });
});
