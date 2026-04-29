import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import AutoClipPatterns from './AutoClipPatterns';

vi.mock('../../contexts/SettingsContext', () => ({
  SettingsProvider: ({ children }) => children,
  useSettingsContext: () => ({
    settings: {
      autoClipPatterns: ''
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

describe('AutoClipPatterns', () => {
  it('should render auto clip patterns section', () => {
    render(<AutoClipPatterns />);

    expect(screen.getByText(/auto_clip_patterns_title/i)).toBeInTheDocument();
  });

  it('should render patterns description', () => {
    render(<AutoClipPatterns />);

    expect(screen.getByText(/auto_clip_patterns_desc/i)).toBeInTheDocument();
  });

  it('should render textarea for patterns', () => {
    render(<AutoClipPatterns />);

    const textarea = screen.getByRole('textbox');
    expect(textarea).toBeInTheDocument();
    expect(textarea).toHaveAttribute('id', 'auto-clip-patterns');
  });

  it('should render save button', () => {
    render(<AutoClipPatterns />);

    expect(screen.getByText(/save_auto_clip_btn/i)).toBeInTheDocument();
  });

  it('should have 5 rows for textarea', () => {
    render(<AutoClipPatterns />);

    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveAttribute('rows', '5');
  });
});
