import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { routes } from '../src/app/routes.jsx';

function renderRoute(path = '/') {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
}

test('provides a skip link, restrained navigation, and one header CTA', () => {
  renderRoute();
  expect(screen.getByRole('link', { name: /skip to main content/i })).toHaveAttribute('href', '#main-content');
  const primaryNavigation = screen.getByRole('navigation', { name: /primary/i });
  expect(primaryNavigation).toBeInTheDocument();
  expect(within(primaryNavigation).getAllByRole('link').map((link) => link.textContent)).toEqual(['Home', 'About', 'Our Approach', 'Services', 'Resources', 'Your Visit', 'Contact', 'FAQ', 'Schedule Appointment']);
  expect(within(primaryNavigation).getByRole('link', { name: 'Schedule Appointment' })).toHaveAttribute('href', '/schedule-appointment');
});

test('keeps the approved crisis boundary and emergency links visible in the footer', () => {
  renderRoute();
  const footer = screen.getByRole('contentinfo');
  expect(footer).toHaveTextContent('This website is not an emergency service.');
  expect(footer).toHaveTextContent('Bozarha Behavioral Health, LLC is not an emergency service.');
  expect(footer).toHaveTextContent('In the United States, call or text 988 for 24/7 crisis support.');
  expect(footer).toHaveTextContent('For immediate danger, call 911 or go to the nearest emergency department.');
  expect(within(footer).getByRole('link', { name: '988' })).toHaveAttribute('href', 'tel:988');
  expect(within(footer).getByRole('link', { name: '911' })).toHaveAttribute('href', 'tel:911');
});

test('opens and closes the mobile menu accessibly', async () => {
  const user = userEvent.setup();
  renderRoute();
  const button = screen.getByRole('button', { name: /open menu/i });
  await user.click(button);
  expect(button).toHaveAttribute('aria-expanded', 'true');
  await user.click(screen.getByRole('button', { name: /close menu/i }));
  expect(screen.queryByRole('dialog', { name: /site menu/i })).not.toBeInTheDocument();
});

test('closes the mobile menu on Escape and route selection while restoring scroll', async () => {
  const user = userEvent.setup();
  renderRoute();

  await user.click(screen.getByRole('button', { name: /open menu/i }));
  expect(document.body.style.overflow).toBe('hidden');
  await user.keyboard('{Escape}');
  expect(screen.queryByRole('dialog', { name: /site menu/i })).not.toBeInTheDocument();
  expect(document.body.style.overflow).toBe('');

  await user.click(screen.getByRole('button', { name: /open menu/i }));
  await user.click(within(screen.getByRole('dialog', { name: /site menu/i })).getByRole('link', { name: 'Services' }));
  expect(screen.queryByRole('dialog', { name: /site menu/i })).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Care across the lifespan' })).toBeInTheDocument();
  expect(document.body.style.overflow).toBe('');
});
