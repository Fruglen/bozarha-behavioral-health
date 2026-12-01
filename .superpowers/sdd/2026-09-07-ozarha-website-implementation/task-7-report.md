# Task 7 — Bespoke editorial imagery

## Accepted source assets

All six supplied production files under `src/assets/images/` were preserved exactly; this task did not regenerate, overwrite, or recompress them.

| Asset | Dimensions | Size | Inspection result |
| --- | ---: | ---: | --- |
| `private-salon-hero.webp` | 1200 × 1500 | 132 KB | Natural residential salon, convincing furniture scale, materials, light, and perspective. |
| `attentive-conversation.webp` | 1600 × 1067 | 61 KB | Natural resting hands and discreet, non-identifying conversation; no staged provider portrait. |
| `quiet-threshold.webp` | 1600 × 1067 | 157 KB | Plausible arched threshold, brass, wood, curtain, and courtyard geometry. |

`file` also confirmed the supporting WebP files are 1600 × 1067 and the hero WebP is 1200 × 1500. Each is below the 500 KB limit. All three were inspected with `view_image` before integration.

## Implementation

- Added `EditorialImage`, a stable `<figure>` image frame with supplied intrinsic dimensions, async decoding, priority/eager hero behavior, lazy supporting behavior, and deterministic branded fallback (`Image unavailable — Ozarha threshold motif`) using the compact Ozarha mark.
- Replaced the home CSS illustration with the untinted private-salon hero. Its semantic dimensions are 1200 × 1500 and `fetchpriority="high"`.
- Added the attentive-conversation image to the Approach page and the quiet-threshold image to the About page. Both use the original image color with `object-fit: cover`, responsive crop positions, and lazy loading.
- The real-provider areas remain branded threshold placeholders. No generated provider likeness is used.

## Verification

Commands completed successfully:

```text
npm test -- tests/images.test.jsx  → 1 file / 4 tests passed; Duration 14.22s
npm test                            → 7 files / 37 tests passed; Duration 5.05s
npm run lint                        → passed
npm run build                       → passed
```

The production build contains the optimized source assets:

```text
attentive-conversation  62.78 kB
private-salon-hero     134.78 kB
quiet-threshold        160.63 kB
```

## Visual QA

Playwright's managed browser was not installed, so QA used the existing Vite dev server and system Google Chrome at `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`. Screenshots were captured to `/tmp/ozarha-task7-qa/` and reviewed with `view_image`.

| Viewport / page | Evidence |
| --- | --- |
| 1440 px Home | Hero loads at natural 1200 × 1500, uses `eager` / `high`, has no horizontal overflow (1440 px document width), and preserves the full-color photographic frame. |
| 390 px Home | Hero has no horizontal overflow (390 px document width). |
| 1440 px / 390 px Approach | Conversation asset is fully loaded at 1600 px natural width, lazy, centered in a 3:2 responsive frame, with no overflow. |
| 1440 px / 390 px About | Threshold asset is fully loaded at 1600 px natural width, lazy, in a restrained 3:2 responsive frame; the separate provider threshold placeholder is unchanged. |

The QA pass confirmed five material points: image framing, intrinsic sizing, priority/lazy semantics, original image color/no overlays, provider-placeholder integrity, and responsive no-overflow behavior. No material imagery mismatch remains.

## Review correction — hero note and true-top mobile QA

- Restored the locked visible hero note exactly as `A quieter way to begin.` in a dedicated caption rail adjacent to the photograph. The rail is not an overlay and does not tint the image: it is vertical beside the desktop frame and horizontal below the mobile frame.
- Added a focused image-contract assertion confirming that exact note and the `home-hero__image-note` rail are rendered.
- Removed the inert mobile `scroll-margin-top: 80px` rule. Route scroll restoration is intentionally outside this task.

Narrow QA was recaptured from a true `scrollY = 0` page load, using the Vite server and system Chrome, then inspected with `view_image`:

| Viewport | Header / heading geometry | Image-note / trust evidence |
| --- | --- | --- |
| 1440 × 960 | Header: 0–89 px; heading: 224–620 px | Separate caption rail: x=1382–1440 px, y=89–873 px; trust strip begins at y=873 px and remains visible in the first viewport. |
| 390 × 844 | Header: 0–81 px; heading: 137–365 px | Separate mobile caption rail begins after the image at y=1306 px; no horizontal overflow (`scrollWidth = 390`). |

Screenshots: `/tmp/ozarha-task7-qa/hero-note-desktop.png` and `/tmp/ozarha-task7-qa/hero-note-mobile.png`.
