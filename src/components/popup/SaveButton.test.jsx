import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SaveButton from './SaveButton';

vi.mock('../../contexts/I18nContext', () => ({
  useI18nContext: () => ({
    t: (key) => key
  })
}));

describe('SaveButton', () => {
  it('should render save button', () => {
    render(<SaveButton />);

    expect(screen.getByText(/save_whole_page/i)).toBeInTheDocument();
  });

  it('should be disabled when not connected', () => {
    render(<SaveButton disabled={true} />);

    const button = screen.getByText(/save_whole_page/i);
    expect(button).toBeDisabled();
  });

  it('should call onClick when clicked', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<SaveButton onClick={handleClick} />);

    const button = screen.getByText(/save_whole_page/i);
    await user.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
