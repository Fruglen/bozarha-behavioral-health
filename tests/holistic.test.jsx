import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ApproachPage } from '../src/pages/ApproachPage.jsx';
import { HomePage } from '../src/pages/HomePage.jsx';
import { siteContent } from '../src/content/siteContent.js';

test('Holistic uses the wellness image and explains interconnected whole-person care', () => {
  render(<ApproachPage />);
  expect(screen.getByRole('img', { name: /mindful breathing on a green mat/ }).getAttribute('src')).toContain('care-holistic-wellness.webp');
  expect(screen.queryByRole('img', { name: /People sharing a walk/ })).not.toBeInTheDocument();
  expect(screen.getByText('Your biology, lifestyle, and environment all matter to your well-being.')).toBeInTheDocument();
  const section = screen.getByRole('region', { name: 'Body, mind, and soul.' });
  for (const term of [...siteContent.pages.approach.holistic.dimensions, ...siteContent.pages.approach.holistic.practices]) {
    expect(within(section).getByText(term, { exact: true })).toBeInTheDocument();
  }
  expect(within(section).getByText(/may combine medication management, lifestyle changes, and therapeutic support/)).toBeInTheDocument();
  expect(within(section).getByText('Therapeutic support includes brief interventions or referrals when appropriate.')).toBeInTheDocument();
  expect(screen.getAllByRole('img')).toHaveLength(3);
});

test('family-care imagery remains separate from the Holistic wellness image', () => {
  render(<MemoryRouter><HomePage /></MemoryRouter>);
  expect(screen.getByRole('img', { name: /People sharing a walk/ }).getAttribute('src')).toContain('care-holistic.webp');
  expect(screen.getAllByText('Your whole; Your needs; Your voice; Your choice').length).toBeGreaterThan(0);
});
