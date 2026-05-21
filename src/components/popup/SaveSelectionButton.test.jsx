import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SaveSelectionButton from './SaveSelectionButton';

vi.mock('../../contexts/I18nContext', () => ({
  useI18nContext: () => ({
    t: (key) => key
  })
}));

describe('SaveSelectionButton', () => {
  it('should render save selection button', () => {
    render(<SaveSelectionButton />);

    expect(screen.getByText(/save_selection_context/i)).toBeInTheDocument();
  });

  it('should be disabled when not connected', () => {
    render(<SaveSelectionButton disabled={true} />);

    const button = screen.getByText(/save_selection_context/i);
    expect(button).toBeDisabled();
  });

  it('should call onClick when clicked', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<SaveSelectionButton onClick={handleClick} />);

    const button = screen.getByText(/save_selection_context/i);
    await user.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
