import palette from '../src/styles/tokens.css?raw';

test('defines the approved soft-luxury palette without replacing the forest anchor', () => {
  expect(palette).toContain('--color-forest: #0f2e0e');
  expect(palette).toContain('--color-ivory: #f6f1e7');
  expect(palette).toContain('--color-champagne: #e1d7b6');
  expect(palette).toContain('--color-champagne-soft: #eee7d8');
  expect(palette).toContain('--color-stone: #e9e2d9');
  expect(palette).toContain('--color-taupe: #6a5847');
  expect(palette).toContain('--color-gold-text: #6f5210');
});
