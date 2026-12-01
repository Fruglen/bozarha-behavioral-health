import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppointmentPage } from '../src/pages/AppointmentPage.jsx';

test('scheduling publishes usable contact links and avoids implying online confirmation', () => {
  const { container } = render(<MemoryRouter><AppointmentPage /></MemoryRouter>);
  expect(screen.getByRole('heading', { level: 1, name: 'A Safe space for you' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Call to schedule' })).toHaveAttribute('href', 'tel:+12409027831');
  expect(screen.getByRole('link', { name: 'Email a general question' })).toHaveAttribute('href', 'mailto:info@bozarhabehavioralhealth.com?subject=General%20inquiry');
  expect(screen.getByRole('link', { name: 'Good Faith Estimate' })).toHaveAttribute('href', '/good-faith-estimate');
  expect(screen.getByText(/This website does not book or confirm appointments online/)).toBeInTheDocument();
  expect(screen.getByText(/Please do not send medical records/)).toBeInTheDocument();
  expect(container.querySelector('form, input, select, textarea')).toBeNull();
});
