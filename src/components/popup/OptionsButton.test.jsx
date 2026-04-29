import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import OptionsButton from './OptionsButton';

vi.mock('../../contexts/I18nContext', () => ({
  useI18nContext: () => ({
    t: (key) => key
  })
}));

global.browser = {
  runtime: {
    openOptionsPage: vi.fn()
  }
};

describe('OptionsButton', () => {
  it('should render options button', () => {
    render(<OptionsButton />);

    expect(screen.getByText(/options/i)).toBeInTheDocument();
  });

  it('should open options page when clicked', async () => {
    const user = userEvent.setup();

    render(<OptionsButton />);

    const button = screen.getByText(/options/i);
    await user.click(button);

    expect(browser.runtime.openOptionsPage).toHaveBeenCalledTimes(1);
  });
});
