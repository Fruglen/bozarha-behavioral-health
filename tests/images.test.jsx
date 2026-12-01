import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HomePage } from '../src/pages/HomePage.jsx';
import { AboutPage } from '../src/pages/AboutPage.jsx';
import { EditorialImage } from '../src/components/ui/EditorialImage.jsx';
import { ApproachPage } from '../src/pages/ApproachPage.jsx';

test('the living-space photograph is available before 3D rendering loads', () => {
  render(<MemoryRouter><HomePage /></MemoryRouter>);
  const image = screen.getByRole('img', { name: /sunlit modern living space/i });
  expect(image).toHaveAttribute('width', '1440');
  expect(image).toHaveAttribute('height', '960');
  expect(image).toHaveAttribute('fetchpriority', 'high');
  expect(image.getAttribute('src')).toMatch(/\.webp$/);
});

test('the provider image is a small optimized supplied portrait', () => {
  render(<MemoryRouter><AboutPage /></MemoryRouter>);
  const image = screen.getByRole('img', { name: 'Dr. Josephine Aruvie' });
  expect(image).toHaveAttribute('loading', 'lazy');
  expect(image).toHaveAttribute('width', '640');
  expect(image).toHaveAttribute('height', '590');
  expect(image.getAttribute('src')).toContain('dr-aruvie-2026-09.webp');
});

test('a failed editorial image retains an accessible brand fallback', () => {
  render(<EditorialImage src="/unavailable.jpg" alt="Room" width={800} height={600} />);
  fireEvent.error(screen.getByRole('img', { name: 'Room' }));
  expect(screen.getByRole('img', { name: /image unavailable/i })).toBeInTheDocument();
});

test('approach photography is optimized, descriptive, and lazy loaded', () => {
  render(<ApproachPage />);
  for (const image of screen.getAllByRole('img')) {
    expect(image).toHaveAttribute('loading', 'lazy');
    expect(image).toHaveAttribute('width', '960');
    expect(image).toHaveAttribute('height', '640');
    expect(image).toHaveAttribute('decoding', 'async');
    expect(image.getAttribute('src')).toMatch(/care-.*\.webp$/);
    expect(image.getAttribute('alt')).not.toMatch(/our patient|our staff/i);
  }
});
