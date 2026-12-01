import { render, screen } from '@testing-library/react';
import { afterEach, test, vi } from 'vitest';
import { NatureScene } from '../src/components/ui/NatureScene.jsx';

afterEach(() => vi.unstubAllGlobals());

test('does not offer a misleading Play button when the system has disabled motion', () => {
  vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
  render(<NatureScene />);
  expect(screen.getByRole('button')).toBeDisabled();
  expect(screen.getByRole('button')).toHaveAccessibleName('Motion reduced');
  expect(screen.getByRole('img', { name: /sunlit modern living space/i })).toBeVisible();
});
