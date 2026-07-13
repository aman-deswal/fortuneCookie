import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the welcome page', () => {
  render(<App />);
  expect(screen.getByText(/welcome to fortune cookie/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /enter/i })).toBeInTheDocument();
});
