import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import user from '@testing-library/user-event';
import App from './App';

describe('App', () => {
  test('renders main page', async () => {
    render(<App />);
    const button = screen.getByRole('button', { name: /count is/i });
    await user.click(button);
    expect(button).toHaveTextContent('count is 1');
  });
});