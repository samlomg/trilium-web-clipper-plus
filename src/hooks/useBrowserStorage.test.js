import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useBrowserStorage } from './useBrowserStorage';

global.browser = {
  storage: {
    sync: {
      get: vi.fn(),
      set: vi.fn()
    }
  }
};

describe('useBrowserStorage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should read value from storage', async () => {
    browser.storage.sync.get.mockResolvedValue({ testKey: 'testValue' });

    const { result } = renderHook(() => useBrowserStorage('testKey', 'defaultValue'));

    await act(async () => {
      await result.current.load();
    });

    expect(result.current.value).toBe('testValue');
  });

  it('should write value to storage', async () => {
    const { result } = renderHook(() => useBrowserStorage('testKey', 'defaultValue'));

    await act(async () => {
      await result.current.save('newValue');
    });

    expect(browser.storage.sync.set).toHaveBeenCalledWith({ testKey: 'newValue' });
  });
});