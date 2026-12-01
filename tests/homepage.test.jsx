import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HomePage } from '../src/pages/HomePage.jsx';

test('renders the approved thesis and homepage order', () => {
  const { container } = render(<MemoryRouter><HomePage /></MemoryRouter>);
  expect(screen.getByRole('heading', { level: 1, name: 'An open door to a safe place' })).toBeInTheDocument();
  expect(screen.getAllByText(/1300 Mercantile Lane/i).length).toBeGreaterThan(0);
  expect(screen.getByRole('heading', { name: 'Adults & older adults' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Children, teens & families' })).toBeInTheDocument();
  expect([...container.querySelectorAll('[data-home-section]')].map((node) => node.dataset.homeSection)).toEqual([
    'hero', 'trust', 'audiences', 'approach', 'services', 'conditions', 'provider', 'process', 'resources', 'faq', 'location', 'final-cta',
  ]);
});
