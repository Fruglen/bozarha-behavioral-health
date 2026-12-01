import { render, screen } from '@testing-library/react';
import App from '../src/app/App.jsx';

test('renders the approved brand and primary action', () => {
  render(<App />);
  expect(screen.getByText('Bozarha Behavioral Health, LLC')).toBeInTheDocument();
  const appointmentActions = screen.getAllByRole('link', { name: /schedule appointment/i });
  expect(appointmentActions.length).toBeGreaterThan(0);
  expect(appointmentActions[0]).toHaveAttribute('href', '/schedule-appointment');
});
