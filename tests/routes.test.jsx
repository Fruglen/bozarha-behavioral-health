import { render, screen, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from '../src/app/routes.jsx';

const expectedHeadings = [
  ['/approach', 'Holistic, Individualized, Patient-Centered'],
  ['/services', 'Care across the lifespan'],
  ['/about', 'Care built on trust.'],
  ['/your-visit', 'It is all about you and your expectations'],
  ['/website-privacy', 'Website Privacy'],
  ['/notice-of-privacy-practices', 'Notice of Privacy Practices'],
  ['/accessibility', 'Accessibility'],
  ['/good-faith-estimate', 'Good Faith Estimate'],
  ['/crisis-support', 'Crisis support'],
];

function renderRoute(path) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  return render(<RouterProvider router={router} />);
}

test.each(expectedHeadings)('%s renders the approved page heading', (path, heading) => {
  renderRoute(path);
  expect(screen.getAllByRole('heading', { level: 1, name: heading })).toHaveLength(1);
});

test('unknown routes provide clear recovery links', () => {
  renderRoute('/not-a-real-page');
  const main = screen.getByRole('main');
  expect(within(main).getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
  expect(within(main).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
  expect(within(main).getByRole('link', { name: 'Schedule Appointment' })).toHaveAttribute('href', '/schedule-appointment');
  expect(within(main).getByRole('link', { name: 'Schedule Appointment' })).toHaveClass('button-link--primary');
  expect(within(main).getByRole('link', { name: 'Home' })).toHaveClass('button-link--text');
});

test('crisis support names the full practice, preserves the emergency sentence, and provides both emergency links', () => {
  renderRoute('/crisis-support');
  const main = screen.getByRole('main');
  expect(within(main).getByText('Bozarha Behavioral Health, LLC')).toBeInTheDocument();
  expect(within(main).getByText('Bozarha Behavioral Health is not an emergency service.')).toBeInTheDocument();
  expect(within(main).getByRole('link', { name: '988' })).toHaveAttribute('href', 'tel:988');
  expect(within(main).getByRole('link', { name: '911' })).toHaveAttribute('href', 'tel:911');
});

test('about page renders the supplied biography, philosophy, and portrait', () => {
  renderRoute('/about');
  const main = screen.getByRole('main');
  expect(within(main).getByRole('heading', { name: /Dr. Josephine Aruvie.*DNP, PMHNP-BC/ })).toBeInTheDocument();
  expect(within(main).getByText(/Maryville University/)).toBeInTheDocument();
  expect(within(main).getByText(/Sigma Theta Tau/)).toBeInTheDocument();
  expect(within(main).getByText(/enjoys traveling, listening to music/)).toBeInTheDocument();
  expect(within(main).getByText('Read full biography')).toBeInTheDocument();
  expect(within(main).getAllByText(/strong therapeutic patient-provider relationship/).length).toBeGreaterThan(0);
  expect(within(main).getByRole('img', { name: 'Dr. Josephine Aruvie' })).toBeInTheDocument();
  expect(main.textContent).not.toMatch(/\bCEO\b|chief executive officer/i);
  expect(within(main).queryByText('Provider portrait coming soon.')).not.toBeInTheDocument();
  expect(within(main).queryByText(/Provider Biography|Provider Full Name|Licensure and board certification details/)).not.toBeInTheDocument();
});

test('approach uses the client’s three requested principles', () => {
  renderRoute('/approach');
  const main = screen.getByRole('main');
  expect(within(main).getByRole('heading', { level: 1, name: 'Holistic, Individualized, Patient-Centered' })).toBeInTheDocument();
  expect(within(main).getAllByRole('img')).toHaveLength(3);
  for (const name of ['Holistic', 'Individualized', 'Patient-Centered']) {
    expect(within(main).getByRole('heading', { level: 2, name })).toBeInTheDocument();
  }
  expect(within(main).queryByRole('img', { name: /modern living space/i })).not.toBeInTheDocument();
});

test('contact shows the confirmed phone, extension, corrected fax, email, and office hours', () => {
  renderRoute('/contact');
  const main = screen.getByRole('main');
  expect(within(main).queryByText('Awaiting confirmation')).not.toBeInTheDocument();
  expect(within(main).getAllByText(/1300 Mercantile Lane/).length).toBeGreaterThan(0);
  expect(within(main).getByText(/Monday to Friday, 10 a.m. to 6 p.m. Eastern Time/)).toBeInTheDocument();
  expect(within(main).getByText('Closed Saturday and Sunday')).toBeInTheDocument();
  expect(within(main).getByRole('link', { name: '240-902-7831' })).toHaveAttribute('href', 'tel:+12409027831');
  expect(within(main).getByText('Extension 100')).toBeInTheDocument();
  expect(within(main).getByText('240-902-7832')).toBeInTheDocument();
  expect(within(main).getByRole('link', { name: 'info@bozarhabehavioralhealth.com' })).toHaveAttribute('href', 'mailto:info@bozarhabehavioralhealth.com');
});

test.each(['/contact', '/services', '/accessibility'])('%s uses the public email in the shared footer', (path) => {
  renderRoute(path);
  const footer = screen.getByRole('contentinfo');
  expect(within(footer).getByRole('link', { name: 'info@bozarhabehavioralhealth.com' })).toHaveAttribute('href', 'mailto:info@bozarhabehavioralhealth.com');
  expect(document.body.textContent).not.toMatch(/jaruvie@/i);
});

test('accessibility directs accommodation requests to the public email', () => {
  renderRoute('/accessibility');
  expect(within(screen.getByRole('main')).getByText(/email info@bozarhabehavioralhealth.com/)).toBeInTheDocument();
});
