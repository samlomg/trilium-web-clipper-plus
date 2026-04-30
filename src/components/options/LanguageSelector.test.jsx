import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import LanguageSelector from './LanguageSelector';

vi.mock('../../contexts/I18nContext', () => ({
  I18nProvider: ({ children }) => children,
  useI18nContext: () => ({
    t: (key) => key,
    language: 'en',
    changeLanguage: vi.fn()
  })
}));

vi.mock('../../contexts/SettingsContext', () => ({
  SettingsProvider: ({ children }) => children,
  useSettingsContext: () => ({
    settings: { language: 'en' },
    updateSettings: vi.fn()
  })
}));

describe('LanguageSelector', () => {
  it('should render language selector', () => {
    render(<LanguageSelector />);

    expect(screen.getByLabelText(/language/i)).toBeInTheDocument();
  });

  it('should render language select dropdown', () => {
    render(<LanguageSelector />);

    const select = screen.getByRole('combobox');
    expect(select).toBeInTheDocument();
    expect(select).toHaveAttribute('id', 'language-select');
  });

  it('should render English option', () => {
    render(<LanguageSelector />);

    expect(screen.getByText(/language_english/i)).toBeInTheDocument();
  });

  it('should render Chinese option', () => {
    render(<LanguageSelector />);

    expect(screen.getByText(/language_chinese/i)).toBeInTheDocument();
  });

  it('should have two language options', () => {
    render(<LanguageSelector />);

    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(2);
  });
});
