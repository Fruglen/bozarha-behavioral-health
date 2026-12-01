import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';
import { ChangingText } from '../src/components/ui/ChangingText.jsx';
import { MotionImage } from '../src/components/ui/MotionImage.jsx';
import { MotionToggle } from '../src/components/ui/MotionToggle.jsx';
import { setMotionPaused } from '../src/components/ui/useMotionDisabled.js';

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
  setMotionPaused(false);
});
afterEach(() => {
  act(() => setMotionPaused(false));
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

test('one visitor control pauses and resumes changing text and people imagery together', () => {
  const { container } = render(<><ChangingText /><MotionImage src="/person.webp" alt="Illustrative person" /><MotionToggle /></>);
  const activeText = () => container.querySelector('.changing-text__phrase--active').textContent;
  expect(activeText()).toBe('Your whole');
  act(() => vi.advanceTimersByTime(3600));
  expect(activeText()).toBe('Your needs');
  fireEvent.click(screen.getByRole('button', { name: 'Pause animations' }));
  expect(screen.getByRole('img')).toHaveStyle({ animationPlayState: 'paused' });
  act(() => vi.advanceTimersByTime(10800));
  expect(activeText()).toBe('Your needs');
  fireEvent.click(screen.getByRole('button', { name: 'Play animations' }));
  expect(screen.getByRole('img')).toHaveStyle({ animationPlayState: 'running' });
  act(() => vi.advanceTimersByTime(3600));
  expect(activeText()).toBe('Your voice');
});

test('reduced-motion preference prevents automatic text and image movement', () => {
  window.matchMedia.mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() });
  const { container } = render(<><ChangingText /><MotionImage src="/person.webp" alt="Illustrative person" /><MotionToggle /></>);
  expect(screen.getByRole('button', { name: 'Motion reduced' })).toBeDisabled();
  expect(screen.getByRole('img')).toHaveStyle({ animationPlayState: 'paused' });
  act(() => vi.advanceTimersByTime(14400));
  expect(container.querySelector('.changing-text__phrase--active')).toHaveTextContent('Your whole');
});

test('rotating phrases remain available as a single static accessible description', () => {
  const { container } = render(<ChangingText />);
  expect(screen.getByText('Your whole; Your needs; Your voice; Your choice')).toBeInTheDocument();
  expect(container.querySelector('.changing-text__visual')).toHaveAttribute('aria-hidden', 'true');
  expect(container.querySelector('[aria-live]')).toBeNull();
});
