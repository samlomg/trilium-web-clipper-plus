import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ConnectionStatus from './ConnectionStatus';

const mockUseConnectionContext = vi.fn();
const mockSendMessage = vi.fn();

vi.mock('../../contexts/ConnectionContext', () => ({
  useConnectionContext: () => mockUseConnectionContext()
}));

vi.mock('../../contexts/I18nContext', () => ({
  useI18nContext: () => ({
    t: (key) => key
  })
}));

vi.mock('../../hooks/useMessage', () => ({
  useMessage: () => ({
    sendMessage: mockSendMessage
  })
}));

describe('ConnectionStatus', () => {
  beforeEach(() => {
    mockUseConnectionContext.mockReset();
    mockSendMessage.mockReset();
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

  it('should trigger connection check on click', async () => {
    mockUseConnectionContext.mockReturnValue({
      status: 'unknown',
      isConnected: false,
      port: null
    });

    render(<ConnectionStatus />);

    const statusElement = screen.getByTestId('connection-status');
    fireEvent.click(statusElement);

    expect(mockSendMessage).toHaveBeenCalledWith({ name: 'trigger-trilium-search' });
  });

  it('should have clickable styling', () => {
    mockUseConnectionContext.mockReturnValue({
      status: 'found-desktop',
      isConnected: true,
      port: 37740
    });

    render(<ConnectionStatus />);

    const statusElement = screen.getByTestId('connection-status');
    expect(statusElement).toHaveClass('cursor-pointer');
  });
});
