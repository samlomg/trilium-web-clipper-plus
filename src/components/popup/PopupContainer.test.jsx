import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import PopupContainer from './PopupContainer';

vi.mock('../../hooks/useMessage', () => {
  const sendMessage = vi.fn();
  return {
    useMessage: () => ({
      sendMessage,
      onMessage: vi.fn(() => vi.fn())
    })
  };
});

vi.mock('../../contexts/AppContext', () => ({
  AppProvider: ({ children }) => children,
  useAppContext: () => ({ loading: false, error: null })
}));

vi.mock('../../contexts/ConnectionContext', () => ({
  ConnectionProvider: ({ children }) => children,
  useConnectionContext: () => ({ status: 'unknown', isConnected: false })
}));

vi.mock('../../contexts/I18nContext', () => ({
  I18nProvider: ({ children }) => children,
  useI18nContext: () => ({
    t: (key) => key === 'app_title' ? 'Clipper Assistant' : key,
    language: 'en'
  })
}));

describe('PopupContainer', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render popup container', async () => {
    const { useMessage } = await import('../../hooks/useMessage');
    vi.mocked(useMessage().sendMessage).mockResolvedValue({ hasSelection: false });

    render(<PopupContainer />);

    expect(screen.getByText('Clipper Assistant')).toBeInTheDocument();
  });

  it('should render connection status', async () => {
    const { useMessage } = await import('../../hooks/useMessage');
    vi.mocked(useMessage().sendMessage).mockResolvedValue({ hasSelection: false });

    render(<PopupContainer />);

    expect(screen.getByText(/status/i)).toBeInTheDocument();
  });

  it('should render save button', async () => {
    const { useMessage } = await import('../../hooks/useMessage');
    vi.mocked(useMessage().sendMessage).mockResolvedValue({ hasSelection: false });

    render(<PopupContainer />);

    expect(screen.getByText(/save_whole_page/i)).toBeInTheDocument();
  });

  it('should not show selection button when no selection', async () => {
    const { useMessage } = await import('../../hooks/useMessage');
    vi.mocked(useMessage().sendMessage).mockResolvedValue({ hasSelection: false });

    render(<PopupContainer />);

    await waitFor(() => {
      expect(screen.queryByText(/save_selection_context/i)).not.toBeInTheDocument();
    });
  });

  it('should show selection button when there is a selection', async () => {
    const { useMessage } = await import('../../hooks/useMessage');
    vi.mocked(useMessage().sendMessage).mockResolvedValue({ hasSelection: true });

    render(<PopupContainer />);

    await waitFor(() => {
      expect(screen.getByText(/save_selection_context/i)).toBeInTheDocument();
    });
  });
});
