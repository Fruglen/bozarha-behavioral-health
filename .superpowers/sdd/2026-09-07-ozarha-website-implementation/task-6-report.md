# Task 6 report: safe appointment request preview

## Scope delivered

- Replaced the `/request-appointment` placeholder route with `AppointmentPage`.
- Added deterministic appointment validation, a controlled, nonclinical preview form, reusable `FormField`, and responsive appointment-form styling.
- The form has no action URL and contains no clinical or free-text fields. It never calls network, Storage, cookies, or IndexedDB APIs.
- Added the approved portal warning and an adjacent preview-only action cue. The page displays the configured future practice phone placeholder from `siteContent.contact.phone`.
- Invalid submission focuses an alert summary that enumerates linked field errors; individual invalid fields expose their error through `aria-describedby`.
- Valid success shows `Request ready for review` and states that nothing was sent or stored. `?preview=failure` shows `Your request was not sent`, preserves values, and exposes `Try again`.

## TDD evidence

1. Created `tests/appointment.test.jsx` before implementation.
2. Ran `npm test -- tests/appointment.test.jsx` before implementation: failed as expected because `../src/features/appointment/AppointmentRequestForm.jsx` did not exist.
3. After implementation and safety/a11y additions, reran `npm test -- tests/appointment.test.jsx`: passed, 1 file / 6 tests.

## Verification

| Check | Result |
| --- | --- |
| `npm test -- tests/appointment.test.jsx` | PASS — 1 file, 6 tests |
| `npm run lint` | PASS |
| `npm run build` | PASS — Vite transformed 54 modules |
| `npm test` | PASS — 6 files, 28 tests |
| `git diff --check` | PASS |
| Source safety scan for `fetch(`, `localStorage`, `sessionStorage`, `indexedDB`, `document.cookie`, and `action=` in the new form/page/UI files | no matches |

The focused success test stubs `globalThis.fetch` and spies on `localStorage.setItem` and `sessionStorage.setItem`; all report zero calls after a completed valid request.

## Browser and responsive QA

Used Playwright with the locally installed Chrome executable because the Playwright package's bundled Chromium executable is not installed. Checked `http://127.0.0.1:5173/request-appointment` at 1440×1200 and `?preview=failure` at 390×844.

- Desktop: page follows the existing editorial layout; styled two-column controls, visible practice-phone placeholder, safe-preview notice, exact portal warning, and preview-only action cue all render clearly.
- Success path: a completed request shows `Request ready for review`; the post-submit browser request count was `0`.
- Mobile failure path: `Your request was not sent` renders, `Try again` returns to the form with `Jordan Lee` retained, and `document.documentElement.scrollWidth > window.innerWidth` was `false`.
- Inspected final desktop and mobile browser screenshots with `view_image`; no material visual or responsive issues remain.

## Files changed

- `src/app/routes.jsx`
- `src/components/ui/FormField.jsx`
- `src/features/appointment/appointmentValidation.js`
- `src/features/appointment/AppointmentRequestForm.jsx`
- `src/pages/AppointmentPage.jsx`
- `src/styles/pages.css`
- `tests/appointment.test.jsx`

`src/styles/pages.css` was intentionally included after visual QA showed browser-default controls; the scoped styles provide responsive layout, focus/error treatment, and touch targets within the existing design system.

## Review follow-up: outcome recovery and focus

- `AppointmentPage` now passes `siteContent.contact.phone` directly to `AppointmentRequestForm`. The failure outcome itself renders `Prefer to contact the practice instead? Phone (client-review placeholder): [Practice phone].`, so the recovery alternative remains visible next to the retry action rather than only elsewhere on the page.
- Both outcomes are atomic `role="status"` containers with `tabIndex="-1"`. A result-state effect focuses the container when it appears, including after the success path unmounts the submit button.
- Focused interaction coverage asserts that success and simulated failure outcomes receive focus; it also asserts the failure recovery placeholder and verifies `Try again` retains the entered full name.
