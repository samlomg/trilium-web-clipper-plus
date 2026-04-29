import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { I18nProvider, useI18nContext } from './I18nContext';

global.browser = {
  storage: {
    sync: {
      get: vi.fn(),
      set: vi.fn()
    }
  }
};

describe('I18nContext', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it('should provide default language', () => {
    const wrapper = ({ children }) => <I18nProvider>{children}</I18nProvider>;
    const { result } = renderHook(() => useI18nContext(), { wrapper });

    expect(result.current.language).toBe('en');
    expect(result.current.t).toBeDefined();
  });

  it('should translate text', () => {
    const wrapper = ({ children }) => <I18nProvider>{children}</I18nProvider>;
    const { result } = renderHook(() => useI18nContext(), { wrapper });

    const translated = result.current.t('app_title');
    expect(translated).toBeDefined();
  });

  it('should change language', () => {
    const wrapper = ({ children }) => <I18nProvider>{children}</I18nProvider>;
    const { result } = renderHook(() => useI18nContext(), { wrapper });

    act(() => {
      result.current.setLanguage('zh');
    });

    expect(result.current.language).toBe('zh');
  });
});