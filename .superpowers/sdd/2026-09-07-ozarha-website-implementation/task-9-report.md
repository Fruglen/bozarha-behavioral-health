# Task 9 report — review-safe hosting preparation

Status: **PASS**

## Commit

- Message: `chore: prepare review deployments`

## Delivered

- Added a Vercel SPA fallback to `index.html` so client-side routes remain reviewable on direct navigation.
- Added `X-Content-Type-Options`, `Referrer-Policy`, and a camera/microphone/geolocation `Permissions-Policy` to all Vercel responses.
- Disabled search indexing through both `meta[name="robots"]` and `public/robots.txt` while the site remains a review build.
- Added Open Graph and X/Twitter large-card metadata using the approved site title, hero description, and a root-relative social-image URL. A canonical link was intentionally omitted because no production domain has been approved.
- Created `public/og-cover.jpg` as a 1200×630, 112 KB branded composition derived from the accepted `private-salon-hero.png`. The cover uses the existing threshold geometry and code-native Newsreader/DM Sans brand lockup; it introduces no new photography or claims.
- Added `.env.example` containing only the empty `VITE_SECURE_SCHEDULING_URL=` placeholder.
- Added a README with exact install, development, test, lint, build, browser-test, and preview commands; the complete client-review placeholder inventory; the centralized content replacement surface; and the review form's no-send/no-store boundary.

## Verification

| Check | Result |
| --- | --- |
| Hosting-config and metadata assertions | PASS |
| Social cover dimensions | PASS — 1200×630 JPEG |
| `npm test` | PASS — 7 files, 37 tests |
| `npm run lint` | PASS — no findings |
| `npm run build` | PASS — 59 modules transformed |
| Built review files | PASS — `dist/og-cover.jpg` and `dist/robots.txt` present |
| `git diff --check` | PASS — no whitespace errors |
| Source scan for fetch/XHR/browser-storage/cookie APIs | PASS — no matches in application/config/public files |
| Environment placeholder scan | PASS — no populated `VITE_*` value |

The generated social card was inspected at original resolution with `view_image`. The threshold mark, full legal descriptor, headline, Maryland/format/age facts, and untinted approved interior are legible and remain inside safe margins.

## Environment deviation

The plan's `npm ci` step was not run in this worktree because `node_modules` is an intentionally excluded symlink to a fresh temporary runtime and available disk space is constrained. Running `npm ci` would delete or replace that symlink. Per the task-specific environment instruction, verification used the existing lockfile-backed runtime for the complete unit, lint, and production-build checks. Neither `package.json` nor `package-lock.json` changed.

## Remaining considerations

- Open Graph image paths are root-relative until a production canonical domain is approved. This keeps both Vercel and Sites review deployments portable without inventing a domain.
- Search indexing must remain disabled until provider, contact, payment, policy, legal, and secure scheduling details are reviewed and production-ready.
- The appointment form remains intentionally disconnected. `VITE_SECURE_SCHEDULING_URL` is documentation for later vetted integration and is not consumed by current application code.
