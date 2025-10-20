import { render, screen } from '@testing-library/react';
import App from './App';
import App from './header/header';

test('renders learn react link', () => {
  render(<App />);
  render(<Header />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
