import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { ConnectionProvider, useConnectionContext } from './ConnectionContext';

describe('ConnectionContext', () => {
  beforeEach(() => {
    global.browser = {
      runtime: {
        sendMessage: vi.fn().mockResolvedValue({}),
        onMessage: {
          addListener: vi.fn(),
          removeListener: vi.fn()
        }
      }
    };
  });

  it('should provide default connection status', () => {
    const wrapper = ({ children }) => <ConnectionProvider>{children}</ConnectionProvider>;
    const { result } = renderHook(() => useConnectionContext(), { wrapper });

    expect(result.current.status).toBe('unknown');
    expect(result.current.isConnected).toBe(false);
  });

  it('should update connection status', () => {
    const wrapper = ({ children }) => <ConnectionProvider>{children}</ConnectionProvider>;
    const { result } = renderHook(() => useConnectionContext(), { wrapper });

    act(() => {
      result.current.setConnectionStatus('found-desktop', 37740);
    });

    expect(result.current.status).toBe('found-desktop');
    expect(result.current.isConnected).toBe(true);
    expect(result.current.port).toBe(37740);
  });
});