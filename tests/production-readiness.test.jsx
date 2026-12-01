import { fireEvent, render, screen, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from '../src/app/routes.jsx';
import { NatureScene } from '../src/components/ui/NatureScene.jsx';

function open(path) { return render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />); }

test('scheduling offers real telephone contact instead of a patient-data demo form', () => {
  open('/schedule-appointment');
  const main = within(screen.getByRole('main'));
  expect(main.queryByRole('textbox')).not.toBeInTheDocument();
  expect(main.getByRole('link', { name: 'Call to schedule' })).toHaveAttribute('href', 'tel:+12409027831');
  expect(main.getByText(/extension 100/i)).toBeInTheDocument();
  expect(main.queryByText(/preview only|simulate|nothing was sent|Request ready for review/i)).not.toBeInTheDocument();
});

test('contact publishes the confirmed weekday hours and no placeholder text', () => {
  open('/contact');
  const main = within(screen.getByRole('main'));
  expect(main.getByText(/Monday to Friday, 10 a.m. to 6 p.m./)).toBeInTheDocument();
  expect(main.getByText(/Closed Saturday and Sunday/)).toBeInTheDocument();
  expect(main.queryByText(/Awaiting confirmation|\[Business hours\]/)).not.toBeInTheDocument();
});

test('interactive maps connect to their provider only after activation', () => {
  const { container } = open('/contact');
  expect(container.querySelector('iframe')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Load interactive map' }));
  expect(screen.getByTitle(/Map to Bozarha/)).toHaveAttribute('src', expect.stringContaining('google.com/maps'));
});

test.each(['/website-privacy', '/accessibility', '/good-faith-estimate', '/notice-of-privacy-practices'])('%s provides actionable information, not a client-review placeholder', (path) => {
  open(path);
  expect(within(screen.getByRole('main')).queryByText('Client review placeholder')).not.toBeInTheDocument();
});

test('the clinical notice request page does not present itself as an approved notice', () => {
  open('/notice-of-privacy-practices');
  expect(within(screen.getByRole('main')).getByText(/not the practice’s clinical Notice of Privacy Practices/)).toBeInTheDocument();
});

test.each(['/faq', '/resources'])('%s uses second-level headings below its page title', (path) => {
  open(path);
  expect(within(screen.getByRole('main')).getAllByRole('heading', { level: 2 }).length).toBeGreaterThan(0);
});

test('an unexpected page error provides recovery without exposing technical details', async () => {
  const errorRoutes = [{ ...routes[0], loader: () => { throw new Error('PRIVATE_INTERNAL_DETAIL'); } }];
  render(<RouterProvider router={createMemoryRouter(errorRoutes, { initialEntries: ['/contact'] })} />);
  expect(await screen.findByRole('heading', { name: 'Let’s try that again.' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Call the practice' })).toHaveAttribute('href', 'tel:+12409027831');
  expect(screen.queryByText(/PRIVATE_INTERNAL_DETAIL/)).not.toBeInTheDocument();
});

test('the hero remains composed if its photograph cannot load', () => {
  const { container } = render(<NatureScene />);
  fireEvent.error(screen.getByRole('img'));
  expect(container.querySelector('img')).toBeNull();
  expect(screen.getByText('Room to be yourself')).toBeInTheDocument();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});
