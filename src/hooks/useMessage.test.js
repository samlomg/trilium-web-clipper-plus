import { describe, it, expect, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useMessage } from './useMessage';

global.browser = {
  runtime: {
    sendMessage: vi.fn()
  }
};

describe('useMessage', () => {
  it('should send message to background', async () => {
    browser.runtime.sendMessage.mockResolvedValue({ success: true });

    const { result } = renderHook(() => useMessage());

    await result.current.sendMessage({ name: 'test-message' });

    expect(browser.runtime.sendMessage).toHaveBeenCalledWith({ name: 'test-message' });
  });

  it('should handle message errors', async () => {
    browser.runtime.sendMessage.mockRejectedValue(new Error('Test error'));

    const { result } = renderHook(() => useMessage());

    await expect(result.current.sendMessage({ name: 'test-message' })).rejects.toThrow('Test error');
  });
});