import { render, screen } from '@testing-library/react';
import App from './App';

test('renders refreshed fortune cookie experience', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /open a brighter read on your day/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /choose your sign/i })).toBeInTheDocument();
});
