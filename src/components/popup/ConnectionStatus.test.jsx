import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import ConnectionStatus from './ConnectionStatus';

const mockUseConnectionContext = vi.fn();

vi.mock('../../contexts/ConnectionContext', () => ({
  useConnectionContext: () => mockUseConnectionContext()
}));

vi.mock('../../contexts/I18nContext', () => ({
  useI18nContext: () => ({
    t: (key) => key
  })
}));

describe('ConnectionStatus', () => {
  beforeEach(() => {
    mockUseConnectionContext.mockReset();
  });

  it('should display connected status', () => {
    mockUseConnectionContext.mockReturnValue({
      status: 'found-desktop',
      isConnected: true,
      port: 37740
    });

    render(<ConnectionStatus />);

    expect(screen.getByText(/connected_port/i)).toBeInTheDocument();
  });

  it('should display not found status', () => {
    mockUseConnectionContext.mockReturnValue({
      status: 'not-found',
      isConnected: false,
      port: null
    });

    render(<ConnectionStatus />);

    expect(screen.getByText(/not_found/i)).toBeInTheDocument();
  });
});
