import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { SettingsProvider, useSettingsContext } from './SettingsContext';

global.browser = {
  storage: {
    sync: {
      get: vi.fn(),
      set: vi.fn()
    }
  }
};

describe('SettingsContext', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should provide default settings', () => {
    const wrapper = ({ children }) => <SettingsProvider>{children}</SettingsProvider>;
    const { result } = renderHook(() => useSettingsContext(), { wrapper });

    expect(result.current.settings).toBeDefined();
    expect(result.current.settings.triliumDesktopPort).toBe('');
  });

  it('should update settings', async () => {
    const wrapper = ({ children }) => <SettingsProvider>{children}</SettingsProvider>;
    const { result } = renderHook(() => useSettingsContext(), { wrapper });

    await act(async () => {
      await result.current.updateSettings({ triliumDesktopPort: '37740' });
    });

    expect(result.current.settings.triliumDesktopPort).toBe('37740');
  });
});