import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HelpButton from './HelpButton';

vi.mock('../../contexts/I18nContext', () => ({
  useI18nContext: () => ({
    t: (key) => key
  })
}));

describe('HelpButton', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render help button', () => {
    render(<HelpButton />);

    expect(screen.getByText(/help/i)).toBeInTheDocument();
  });

  it('should open help page when clicked', async () => {
    const user = userEvent.setup();
    const openSpy = vi.fn();

    Object.defineProperty(window, 'open', {
      value: openSpy,
      writable: true
    });

    render(<HelpButton />);

    const button = screen.getByText(/help/i);
    await user.click(button);

    expect(openSpy).toHaveBeenCalledWith(
      'https://github.com/zadam/trilium/wiki/Web-clipper',
      '_blank'
    );
  });
});
