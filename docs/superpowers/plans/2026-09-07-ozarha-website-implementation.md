# Ozarha Behavioral Health Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build, verify, and publish the approved “Private Salon” multi-page website for Ozarha Behavioral Health, LLC with a safe appointment-request preview flow and centrally managed client-content placeholders.

**Architecture:** Use a React 19 + Vite 8 single-page application with React Router route objects, a shared editorial site shell, and page-specific composition components. Keep all business facts, service taxonomy, FAQs, and approved placeholder values in one immutable content module; the public request form validates only nonclinical contact preferences and never transmits or persists data in this review build.

**Tech Stack:** Node.js 22.23+, React 19.2, React Router 7.18, Vite 8.2, Vitest 6.1, Testing Library 16.3, Playwright 1.63, axe-core 4.13, plain CSS custom properties, SVG brand assets, WebP/AVIF-ready photography, Vercel, and Sites.

## Global Constraints

- Implement the approved concept **A — The Private Salon** and preserve the approved hero thesis, first-viewport composition, section order, palette, logo concept, and editorial/hospitality tone.
- Public name is exactly **Ozarha Behavioral Health, LLC**.
- Care is available virtually across Maryland and in person at **1300 Mercantile Lane, Suite 129-22, Largo, MD 20774**.
- The practice serves ages **6 and older**.
- The only primary call to action is **Request an appointment**.
- The review build must not transmit or persist appointment-request data.
- The public form must not ask for diagnoses, symptoms, medications, insurance-member identifiers, or free-form health details.
- Provider identity, credentials, biography, portrait, phone, email, hours, payer names, fees, policies, response time, portal URL, and approved legal documents remain explicitly labeled client-review placeholders.
- Do not invent credentials, clinical scope, appointment durations, fees, insurance plans, access times, or treatment outcomes.
- Base colors are forest `#0F2E0E`, antique gold `#9F813B`, lavender `#DEDFF3`, charcoal `#313131`, stone `#EBEAE8`, and ivory `#F8F6F1`.
- Antique gold `#9F813B` is decorative only for normal-sized UI; use `#806421` if small gold text is required.
- Target WCAG 2.2 AA, visible keyboard focus, semantic landmarks, correct form error behavior, and `prefers-reduced-motion` support.
- No analytics, ad pixels, cookies, live chat, authentication, database, EHR integration, or payment processing in this scope.
- Generated imagery must be photorealistic and editorial, with realistic anatomy and materials; do not use distressed-patient scenes, pills, brains, lotuses, medical crosses, puzzle pieces, white coats, synthetic faces, or generic clinic imagery.
- Publish both a Vercel review URL and a Sites review URL only after local verification passes.

---

## Planned File Structure

```text
Ozarha-Behavioral-Health/
├── index.html                         # Vite document shell and metadata
├── package.json                       # Dependencies and quality scripts
├── package-lock.json                  # Reproducible npm dependency graph
├── eslint.config.js                   # React and hooks lint rules
├── vite.config.js                     # Vite, Vitest, and React configuration
├── vercel.json                        # SPA fallback and security headers
├── public/
│   ├── favicon.svg                    # Mark-only threshold logo
│   ├── og-cover.jpg                   # Social preview image
│   └── robots.txt                     # Review-safe crawler policy
├── src/
│   ├── main.jsx                       # Application entry point
│   ├── app/
│   │   ├── App.jsx                    # Browser router provider
│   │   └── routes.jsx                 # Shared route-object contract
│   ├── assets/
│   │   ├── brand/
│   │   │   ├── ozarha-lockup-dark.svg
│   │   │   ├── ozarha-lockup-light.svg
│   │   │   └── ozarha-mark.svg
│   │   └── images/
│   │       ├── private-salon-hero.webp
│   │       ├── attentive-conversation.webp
│   │       └── quiet-threshold.webp
│   ├── content/
│   │   └── siteContent.js             # Facts, taxonomy, copy, and placeholders
│   ├── components/
│   │   ├── brand/OzarhaLogo.jsx       # Accessible logo variants
│   │   ├── layout/SiteHeader.jsx      # Desktop/mobile navigation
│   │   ├── layout/SiteFooter.jsx      # Utility, legal, and crisis links
│   │   ├── layout/SiteLayout.jsx      # Skip link, shell, outlet, scroll reset
│   │   ├── sections/HomeSections.jsx  # Focused homepage section exports
│   │   ├── ui/Accordion.jsx           # Keyboard-safe disclosure primitive
│   │   ├── ui/ButtonLink.jsx          # Primary and quiet link variants
│   │   ├── ui/EditorialImage.jsx      # Stable image frame and branded failure fallback
│   │   ├── ui/FormField.jsx           # Labeled field and error contract
│   │   ├── ui/PlaceholderNotice.jsx   # Honest review-placeholder treatment
│   │   └── ui/ScrollReveal.jsx        # Optional progressive reveal wrapper
│   ├── features/
│   │   └── appointment/
│   │       ├── AppointmentRequestForm.jsx
│   │       └── appointmentValidation.js
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── ApproachPage.jsx
│   │   ├── ServicesPage.jsx
│   │   ├── AboutPage.jsx
│   │   ├── VisitPage.jsx
│   │   ├── AppointmentPage.jsx
│   │   ├── LegalPlaceholderPage.jsx
│   │   ├── CrisisSupportPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── styles/
│   │   ├── tokens.css                 # Colors, type, spacing, radii, motion
│   │   ├── global.css                 # Reset, foundations, accessibility
│   │   ├── components.css             # Shared shell and UI styling
│   │   ├── pages.css                  # Page and section compositions
│   │   └── motion.css                 # Entry/reveal and reduced-motion rules
│   └── test/
│       └── setup.js                   # jest-dom and test cleanup
├── tests/
│   ├── content.test.js                # Content and safety invariants
│   ├── navigation.test.jsx            # Route and navigation behavior
│   ├── homepage.test.jsx              # Approved homepage hierarchy
│   ├── appointment.test.jsx           # Validation and no-transmission proof
│   └── e2e/
│       ├── accessibility.spec.js      # axe and keyboard checks
│       ├── appointment.spec.js        # Browser-level form flow
│       └── visual.spec.js             # Desktop/mobile screenshot baselines
└── playwright.config.js               # Local server and viewport setup
```

### Task 1: Scaffold the tested React application and design foundations

**Files:**
- Create: `package.json`
- Create: `package-lock.json`
- Create: `index.html`
- Create: `eslint.config.js`
- Create: `vite.config.js`
- Create: `src/main.jsx`
- Create: `src/app/App.jsx`
- Create: `src/styles/tokens.css`
- Create: `src/styles/global.css`
- Create: `src/test/setup.js`
- Create: `tests/smoke.test.jsx`

**Interfaces:**
- Produces: `App(): JSX.Element`, global CSS tokens, and the `npm run dev|build|lint|test|test:e2e` commands used by every later task.
- Consumes: no application code.

- [ ] **Step 1: Write the package and tool configuration**

Create `package.json` with this dependency contract:

```json
{
  "name": "ozarha-behavioral-health",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "engines": { "node": ">=22.12.0" },
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test"
  },
  "dependencies": {
    "@fontsource-variable/dm-sans": "5.3.0",
    "@fontsource-variable/newsreader": "5.3.0",
    "lucide-react": "1.42.0",
    "react": "19.2.8",
    "react-dom": "19.2.8",
    "react-router-dom": "7.18.3"
  },
  "devDependencies": {
    "@axe-core/playwright": "4.13.0",
    "@eslint/js": "10.0.1",
    "@playwright/test": "1.63.0",
    "@testing-library/jest-dom": "7.0.1",
    "@testing-library/react": "16.3.3",
    "@testing-library/user-event": "14.6.7",
    "@vitejs/plugin-react": "6.1.1",
    "eslint": "10.10.0",
    "eslint-plugin-react-hooks": "7.1.1",
    "eslint-plugin-react-refresh": "0.5.6",
    "globals": "17.12.0",
    "jsdom": "30.0.1",
    "vite": "8.2.2",
    "vitest": "6.1.1"
  }
}
```

Create `vite.config.js`:

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
    css: true,
  },
});
```

Create `src/test/setup.js`:

```js
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => cleanup());
```

- [ ] **Step 2: Install dependencies and generate the lockfile**

Run:

```bash
npm install
```

Expected: `package-lock.json` is created with no unresolved dependency errors.

- [ ] **Step 3: Write the failing smoke test**

Create `tests/smoke.test.jsx`:

```jsx
import { render, screen } from '@testing-library/react';
import App from '../src/app/App.jsx';

test('renders the approved brand and primary action', () => {
  render(<App />);
  expect(screen.getByText('Ozarha Behavioral Health, LLC')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /request an appointment/i })).toBeInTheDocument();
});
```

- [ ] **Step 4: Run the smoke test to verify it fails**

Run:

```bash
npm test -- tests/smoke.test.jsx
```

Expected: FAIL because `src/app/App.jsx` does not exist.

- [ ] **Step 5: Implement the minimal application shell and CSS imports**

Create `src/app/App.jsx`:

```jsx
export default function App() {
  return (
    <main>
      <p>Ozarha Behavioral Health, LLC</p>
      <a href="/request-appointment">Request an appointment</a>
    </main>
  );
}
```

Create `src/main.jsx`:

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/dm-sans/wght.css';
import '@fontsource-variable/newsreader/wght.css';
import '@fontsource-variable/newsreader/wght-italic.css';
import App from './app/App.jsx';
import './styles/tokens.css';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode><App /></StrictMode>,
);
```

Create `src/styles/tokens.css` with the locked tokens:

```css
:root {
  --color-forest: #0f2e0e;
  --color-gold: #9f813b;
  --color-gold-text: #806421;
  --color-lavender: #dedff3;
  --color-charcoal: #313131;
  --color-stone: #ebeae8;
  --color-ivory: #f8f6f1;
  --color-white: #ffffff;
  --font-display: "Newsreader", Georgia, serif;
  --font-body: "DM Sans", Arial, sans-serif;
  --space-section: clamp(4.5rem, 9vw, 9rem);
  --page-gutter: clamp(1.25rem, 4vw, 4.5rem);
  --content-max: 90rem;
  --focus-ring: 0 0 0 3px #f8f6f1, 0 0 0 6px #0f2e0e;
  --ease-out: cubic-bezier(.22, 1, .36, 1);
}
```

Create `src/styles/global.css`:

```css
* { box-sizing: border-box; }
html { color-scheme: light; scroll-behavior: smooth; }
body { margin: 0; background: var(--color-ivory); color: var(--color-charcoal); font-family: var(--font-body); -webkit-font-smoothing: antialiased; }
button, input, select, textarea { font: inherit; }
img { display: block; max-width: 100%; }
a { color: inherit; }
:focus-visible { outline: 0; box-shadow: var(--focus-ring); }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
```

Create `index.html` with a `div#root`, title `Ozarha Behavioral Health | Psychiatric Care in Maryland`, description, theme color `#0F2E0E`, and favicon `/favicon.svg`.

- [ ] **Step 6: Add lint configuration and verify the foundation**

Create `eslint.config.js`:

```js
import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

export default [
  { ignores: ['dist', 'coverage', '.superpowers'] },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2025,
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true }, sourceType: 'module' },
    },
    plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    rules: {
      ...reactHooks.configs.flat.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
];
```

Run:

```bash
npm test -- tests/smoke.test.jsx
npm run lint
npm run build
```

Expected: smoke test PASS, lint exits 0, and Vite creates `dist/`.

- [ ] **Step 7: Commit the application foundation**

```bash
git add package.json package-lock.json index.html eslint.config.js vite.config.js src tests/smoke.test.jsx
git commit -m "chore: scaffold Ozarha review site"
```

### Task 2: Centralize verified content and approved placeholders

**Files:**
- Create: `src/content/siteContent.js`
- Create: `tests/content.test.js`

**Interfaces:**
- Produces: `siteContent`, `navigation`, `conditions`, `services`, `legalPages`, `appointmentOptions`, and `mapUrl` named exports.
- Consumes: no application component.

- [ ] **Step 1: Write content-invariant tests**

Create `tests/content.test.js`:

```js
import { conditions, siteContent, appointmentOptions } from '../src/content/siteContent.js';

test('keeps conditions alphabetized', () => {
  expect(conditions).toEqual([...conditions].sort((a, b) => a.localeCompare(b)));
});

test('contains only confirmed location and age facts', () => {
  expect(siteContent.practice.state).toBe('Maryland');
  expect(siteContent.practice.minimumAge).toBe(6);
  expect(siteContent.practice.address.postalCode).toBe('20774');
  expect(siteContent.practice.modalities).toEqual(['Virtual', 'In person']);
});

test('marks unconfirmed practice data explicitly', () => {
  expect(siteContent.provider.isPlaceholder).toBe(true);
  expect(siteContent.contact.isPlaceholder).toBe(true);
  expect(siteContent.payment.isPlaceholder).toBe(true);
  expect(siteContent.scheduling.isPlaceholder).toBe(true);
});

test('appointment options do not request health information', () => {
  const serialized = JSON.stringify(appointmentOptions).toLowerCase();
  for (const forbidden of ['diagnosis', 'symptom', 'medication', 'insurance id', 'medical details']) {
    expect(serialized).not.toContain(forbidden);
  }
});
```

- [ ] **Step 2: Run the test and verify it fails**

```bash
npm test -- tests/content.test.js
```

Expected: FAIL because `siteContent.js` does not exist.

- [ ] **Step 3: Implement the immutable content contract**

Create `src/content/siteContent.js`. Export these exact top-level constants:

```js
export const navigation = Object.freeze([
  { label: 'Our Approach', to: '/approach' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Your Visit', to: '/your-visit' },
]);

export const conditions = Object.freeze([
  'Anxiety disorders',
  'Attention-deficit/hyperactivity disorder (ADHD)',
  'Bipolar and related disorders',
  'Conduct disorder',
  'Depressive disorders',
  'Insomnia',
  'Obsessive-compulsive disorder (OCD)',
  'Oppositional defiant disorder (ODD)',
  'Post-traumatic stress disorder (PTSD)',
  'Schizophrenia spectrum',
]);

export const services = Object.freeze([
  { id: 'evaluation', title: 'Comprehensive diagnostic evaluation', summary: 'A fuller picture of symptoms, history, context, and goals.' },
  { id: 'medication', title: 'Medication management', summary: 'Collaborative treatment planning and ongoing review.' },
  { id: 'brief-interventions', title: 'Brief therapeutic interventions', summary: 'Focused support integrated into psychiatric care.' },
  { id: 'wellness-referrals', title: 'Behavioral wellness and referral support', summary: 'Connection to complementary care when helpful.' },
]);

export const appointmentOptions = Object.freeze({
  contactMethods: ['Email', 'Phone'],
  ageGroups: ['Child 6–12', 'Adolescent 13–17', 'Adult 18–64', 'Older adult 65+'],
  formats: ['Virtual', 'In person', 'Either'],
  availability: ['Weekday mornings', 'Weekday afternoons', 'Weekday evenings', 'Flexible'],
});

export const siteContent = Object.freeze({
  practice: {
    name: 'Ozarha Behavioral Health, LLC', state: 'Maryland', minimumAge: 6,
    modalities: ['Virtual', 'In person'],
    address: { street: '1300 Mercantile Lane', unit: 'Suite 129-22', city: 'Largo', region: 'MD', postalCode: '20774' },
  },
  hero: {
    eyebrow: 'Psychiatric care · Ages 6 and older',
    title: 'Care that makes room for all of you.',
    description: 'Thoughtful psychiatric care for children, adolescents, adults, and older adults—available in person in Largo and virtually across Maryland.',
  },
  provider: {
    name: '[Provider Full Name]', credentials: '[Credentials]', title: '[Professional Title]',
    biography: '[Provider Biography — client supplied]', license: '[Licensure and board certification details]', isPlaceholder: true,
  },
  contact: { phone: '[Practice phone]', email: '[Practice email]', hours: '[Business hours]', responseTime: '[Expected response time]', isPlaceholder: true },
  payment: { insurance: '[Accepted insurance plans]', fees: '[Private-pay fees]', policies: '[Payment and cancellation policies]', isPlaceholder: true },
  scheduling: { portalUrl: '', vendor: '[Secure scheduling platform]', isPlaceholder: true },
});

const encodedAddress = encodeURIComponent('1300 Mercantile Lane, Suite 129-22, Largo, MD 20774');
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;

export const legalPages = Object.freeze({
  privacy: { title: 'Website Privacy', body: 'Client-review placeholder: approved website privacy language will be added before production launch.' },
  notice: { title: 'Notice of Privacy Practices', body: 'Client-review placeholder: the practice’s approved Notice of Privacy Practices will be linked before production launch.' },
  accessibility: { title: 'Accessibility', body: 'Ozarha is committed to an accessible website. Contact details will be added here for accommodation requests before production launch.' },
  estimate: { title: 'Good Faith Estimate', body: 'Client-review placeholder: approved Good Faith Estimate information will be added before production launch.' },
});
```

- [ ] **Step 4: Verify and commit the content contract**

```bash
npm test -- tests/content.test.js
git add src/content/siteContent.js tests/content.test.js
git commit -m "feat: add verified practice content contract"
```

Expected: all four content tests PASS.

### Task 3: Create the custom brand system and accessible site shell

**Files:**
- Create: `src/assets/brand/ozarha-mark.svg`
- Create: `src/assets/brand/ozarha-lockup-dark.svg`
- Create: `src/assets/brand/ozarha-lockup-light.svg`
- Create: `public/favicon.svg`
- Create: `src/components/brand/OzarhaLogo.jsx`
- Create: `src/components/ui/ButtonLink.jsx`
- Create: `src/components/layout/SiteHeader.jsx`
- Create: `src/components/layout/SiteFooter.jsx`
- Create: `src/components/layout/SiteLayout.jsx`
- Create: `src/app/routes.jsx`
- Modify: `src/app/App.jsx`
- Create: `src/styles/components.css`
- Create: `tests/navigation.test.jsx`

**Interfaces:**
- Consumes: `navigation`, `siteContent`, and `legalPages` from `siteContent.js`.
- Produces: `OzarhaLogo({ inverse?: boolean, compact?: boolean })`, `ButtonLink({ to, variant, children })`, `SiteLayout()`, and exported `routes` for browser and memory routers.

- [ ] **Step 1: Write failing navigation and shell tests**

Create `tests/navigation.test.jsx`:

```jsx
import { render, screen } from '@testing-library/react';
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
  expect(screen.getByRole('navigation', { name: /primary/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Request an appointment' })).toHaveAttribute('href', '/request-appointment');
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
```

- [ ] **Step 2: Run the tests and verify failure**

```bash
npm test -- tests/navigation.test.jsx
```

Expected: FAIL because the route and layout modules do not exist.

- [ ] **Step 3: Draw the production SVG logo assets**

Use a `viewBox="0 0 64 64"` mark with two optically balanced open arcs and an inner doorway. Use `stroke="currentColor"`, round caps, no raster content, and no generic medical symbol. The mark-only asset must include a `<title>Ozarha</title>` and use forest plus antique-gold paths in the dark version. Build horizontal dark and light lockups with vector mark geometry and code-native wordmark text rendered by `OzarhaLogo.jsx`; do not outline an unlicensed display font.

Copy the mark geometry to `public/favicon.svg` with a `#F8F6F1` background and `#0F2E0E`/`#9F813B` strokes.

- [ ] **Step 4: Implement the logo, CTA, header, footer, and layout**

Implement these contracts:

```jsx
// src/components/brand/OzarhaLogo.jsx
export function OzarhaLogo({ inverse = false, compact = false }) {
  const className = `brand-lockup${inverse ? ' brand-lockup--inverse' : ''}${compact ? ' brand-lockup--compact' : ''}`;
  return (
    <span className={className} aria-label="Ozarha Behavioral Health, LLC">
      <svg className="brand-lockup__mark" viewBox="0 0 64 64" aria-hidden="true">
        <path className="brand-lockup__outer" d="M49.5 14.5A23 23 0 1 0 50 48" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" />
        <path className="brand-lockup__door" d="M22 49V31.5C22 22.9 26.5 17 32 17s10 5.9 10 14.5V49" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" />
        <path className="brand-lockup__threshold" d="M19 49h26" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" />
      </svg>
      {!compact && <span className="brand-lockup__type"><span className="brand-lockup__name">Ozarha</span><span className="brand-lockup__descriptor">Behavioral Health</span></span>}
    </span>
  );
}

// src/components/layout/SiteLayout.jsx
export function SiteLayout() {
  return <><a className="skip-link" href="#main-content">Skip to main content</a><SiteHeader /><main id="main-content"><Outlet /></main><SiteFooter /></>;
}
```

`SiteHeader` requirements:

- centered brand on wide screens;
- four text links on the left and one forest CTA on the right;
- menu button at widths below 900px;
- modal-style full-screen mobile navigation labeled `Site menu`;
- Escape closes the menu, route selection closes it, and body scrolling is restored;
- no search, social icons, badges, or secondary header action.

`SiteFooter` requirements:

- confirmed practice name, Maryland, ages 6+, and address;
- links to all legal routes and Crisis Support;
- persistent line: `This website is not an emergency service. Call or text 988 for crisis support. Call 911 for immediate danger.`

- [ ] **Step 5: Define route objects and minimal route elements**

Create `src/app/routes.jsx` with child paths `/`, `/approach`, `/services`, `/about`, `/your-visit`, `/request-appointment`, `/website-privacy`, `/notice-of-privacy-practices`, `/accessibility`, `/good-faith-estimate`, `/crisis-support`, and `*`. Use temporary semantic headings matching route names until Tasks 4–6 replace them.

Update `src/app/App.jsx`:

```jsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { routes } from './routes.jsx';

const router = createBrowserRouter(routes);
export default function App() { return <RouterProvider router={router} />; }
```

- [ ] **Step 6: Style and verify the shell**

In `src/styles/components.css`, implement the 90rem shell, 88px desktop header, 1px forest-alpha dividers, explicit 44px minimum interactive targets, compact sticky header after scroll, and mobile full-screen menu. Import the file from `src/main.jsx`.

Run:

```bash
npm test -- tests/navigation.test.jsx
npm run lint
npm run build
```

Expected: tests PASS; there is no horizontal overflow at 320px; the build succeeds.

- [ ] **Step 7: Commit the brand and shell**

```bash
git add public/favicon.svg src/assets/brand src/components src/app src/styles/components.css tests/navigation.test.jsx
git commit -m "feat: add Ozarha brand and accessible site shell"
```

### Task 4: Build the approved homepage composition

**Files:**
- Create: `src/components/ui/Accordion.jsx`
- Create: `src/components/ui/PlaceholderNotice.jsx`
- Create: `src/components/ui/ScrollReveal.jsx`
- Create: `src/components/sections/HomeSections.jsx`
- Create: `src/pages/HomePage.jsx`
- Create: `src/styles/pages.css`
- Create: `src/styles/motion.css`
- Modify: `src/app/routes.jsx`
- Modify: `src/main.jsx`
- Create: `tests/homepage.test.jsx`

**Interfaces:**
- Consumes: all confirmed content exports, `ButtonLink`, and future image module URLs.
- Produces: `HomePage()` and reusable `Accordion`, `PlaceholderNotice`, and `ScrollReveal` components.

- [ ] **Step 1: Write the failing homepage hierarchy test**

Create `tests/homepage.test.jsx`:

```jsx
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HomePage } from '../src/pages/HomePage.jsx';

test('renders the approved thesis and homepage order', () => {
  const { container } = render(<MemoryRouter><HomePage /></MemoryRouter>);
  expect(screen.getByRole('heading', { level: 1, name: 'Care that makes room for all of you.' })).toBeInTheDocument();
  expect(screen.getByText(/1300 Mercantile Lane/i)).toBeInTheDocument();
  expect(screen.getByText('I’m seeking care for myself')).toBeInTheDocument();
  expect(screen.getByText('I’m seeking care for my child or family')).toBeInTheDocument();
  expect([...container.querySelectorAll('[data-home-section]')].map((node) => node.dataset.homeSection)).toEqual([
    'hero', 'trust', 'audiences', 'approach', 'services', 'conditions', 'provider', 'process', 'location', 'final-cta',
  ]);
});
```

- [ ] **Step 2: Run the test and verify failure**

```bash
npm test -- tests/homepage.test.jsx
```

Expected: FAIL because `HomePage.jsx` does not exist.

- [ ] **Step 3: Implement focused homepage sections**

Export these named functions from `HomeSections.jsx`, using these concrete structures and the matching content constants:

```jsx
import { services, conditions, siteContent, mapUrl } from '../../content/siteContent.js';
import { OzarhaLogo } from '../brand/OzarhaLogo.jsx';
import { Accordion } from '../ui/Accordion.jsx';
import { ButtonLink } from '../ui/ButtonLink.jsx';
import { PlaceholderNotice } from '../ui/PlaceholderNotice.jsx';

export function HeroSection() {
  return <section className="home-hero" data-home-section="hero"><div className="home-hero__copy"><p className="eyebrow">{siteContent.hero.eyebrow}</p><h1 className="hero-title">Care that makes room for <em>all of you.</em></h1><p>{siteContent.hero.description}</p><div className="button-row"><ButtonLink to="/request-appointment">Request an appointment</ButtonLink><ButtonLink to="/approach" variant="text">Explore our approach</ButtonLink></div></div><div className="hero-media-placeholder" role="img" aria-label="A warm private consultation salon"><span>A quieter way to begin.</span></div></section>;
}

export function TrustStrip() {
  return <section className="trust-strip" data-home-section="trust" aria-label="Practice details">{[['Serving Maryland','Virtual & in person'],['Ages','6 and older'],['Care model','Whole-person'],['Location','Largo, Maryland']].map(([label,value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</section>;
}

export function AudiencePaths() {
  return <section className="audience-paths" data-home-section="audiences"><article><span>01</span><h2>I’m seeking care for myself</h2><p>Clear, discreet support for professionals, women, and adults navigating changes in mood, focus, sleep, or daily life.</p><ButtonLink to="/services#adult-care" variant="text">Explore adult care</ButtonLink></article><article><span>02</span><h2>I’m seeking care for my child or family</h2><p>A thoughtful, age-aware approach for children 6+, adolescents, and the families supporting them.</p><ButtonLink to="/services#child-family-care" variant="text">Explore child & family care</ButtonLink></article></section>;
}

export function ApproachStatement() {
  return <section className="editorial-intro" data-home-section="approach"><p className="eyebrow">Begin where you are</p><h2>Care designed around the person—not just the diagnosis.</h2><ButtonLink to="/approach" variant="text">How we approach care</ButtonLink></section>;
}

export function ServicesPreview() {
  return <section className="services-band" data-home-section="services"><header><p className="eyebrow">How we can help</p><h2>A clear path from understanding to ongoing care.</h2></header><div>{services.map((service,index) => <article className="service-row" key={service.id}><span>{String(index + 1).padStart(2,'0')}</span><h3>{service.title}</h3><p>{service.summary}</p><span aria-hidden="true">↗</span></article>)}</div></section>;
}

export function ConditionsSection() {
  return <section className="conditions-section" data-home-section="conditions"><header><p className="eyebrow">What we support</p><h2>Care for a range of mental-health needs.</h2></header><Accordion title="View conditions we evaluate and treat"><ul>{conditions.map((condition) => <li key={condition}>{condition}</li>)}</ul></Accordion></section>;
}

export function ProviderPreview() {
  return <section className="provider-preview" data-home-section="provider"><div className="provider-threshold" role="img" aria-label="Provider portrait will be added after client review" /><div><p className="eyebrow">Meet your provider</p><h2>{siteContent.provider.name}, {siteContent.provider.credentials}</h2><p>{siteContent.provider.biography}</p><PlaceholderNotice>Provider identity, credentials, biography, and portrait await client confirmation.</PlaceholderNotice><ButtonLink to="/about" variant="text">About your provider</ButtonLink></div></section>;
}

export function CareProcess() {
  const steps = [['01','Request an appointment','Share only basic contact and scheduling preferences.'],['02','Connect with the practice','Confirm fit, availability, payment details, and secure intake steps.'],['03','Begin with a conversation','Create space to understand the whole picture and discuss next steps.']];
  return <section className="care-process" data-home-section="process"><header><p className="eyebrow">Beginning care</p><h2>Your next step should feel clear.</h2></header><div>{steps.map(([number,title,copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>;
}

export function LocationSection() {
  const address = siteContent.practice.address;
  return <section className="location-section" data-home-section="location"><div><p className="eyebrow">Visit or connect virtually</p><h2>Care from a place that works for you.</h2><address>{address.street}<br />{address.unit}<br />{address.city}, {address.region} {address.postalCode}</address><a href={mapUrl} target="_blank" rel="noreferrer">Open in maps</a></div><div className="location-map" aria-hidden="true"><OzarhaLogo compact /></div></section>;
}

export function FinalCta() {
  return <section className="final-cta" data-home-section="final-cta"><p className="eyebrow">A thoughtful next step</p><h2>There is room for your story here.</h2><ButtonLink to="/request-appointment" variant="lavender">Request an appointment</ButtonLink></section>;
}
```

Compose them in exactly that order in `HomePage.jsx`, with `data-home-section` on each outer section. Use the approved copy from `siteContent`, never add an eyebrow, pill, statistic, credential, or access claim that is absent from the spec.

Specific presentation:

- Hero: large Newsreader thesis on the left, framed salon image on the right, forest primary action, quiet Approach link, and the note `A quieter way to begin.`
- Trust strip: `Virtual & in person`, `Ages 6 and older`, `Whole-person`, `Largo, Maryland`.
- Audience paths: two equal lavender panels with clear links to `/services#adult-care` and `/services#child-family-care`.
- Services: open forest band with four ruled rows, not cards.
- Conditions: two-column alphabetized accordion/list; no diagnosis wall above the fold.
- Provider: honest provider-data and portrait notices using `PlaceholderNotice`; do not generate a fake clinician.
- Process: three editorial columns—Request an appointment, Connect with the practice, Begin with a conversation.
- Location: confirmed postal address and `mapUrl`, with no tracking embed.
- Final CTA: forest field, thesis `There is room for your story here.`, lavender button.

- [ ] **Step 4: Implement disclosure and reveal primitives**

`Accordion` uses a real `<button>` with `aria-expanded`, `aria-controls`, and a stable `useId()` relationship. It must preserve content in the DOM when open and render a plus/minus SVG made with CSS or inline SVG.

`ScrollReveal` uses `IntersectionObserver` only when available and when reduced motion is not requested; content is visible by default without JavaScript. Add an `is-revealed` class once and unobserve the element.

- [ ] **Step 5: Apply the approved responsive visual system**

In `pages.css` and `motion.css`, encode:

```css
.hero-title { font: 300 clamp(4rem, 8vw, 8.75rem)/.86 var(--font-display); letter-spacing: -.052em; }
.home-hero { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(24rem, .95fr); min-height: calc(100svh - 5.5rem); }
.service-row { display: grid; grid-template-columns: 4rem minmax(14rem, 1.1fr) minmax(15rem, .9fr) 2rem; border-bottom: 1px solid rgb(255 255 255 / .18); }
@media (max-width: 900px) { .home-hero { grid-template-columns: 1fr; min-height: auto; } .hero-title { font-size: clamp(3.6rem, 17vw, 6rem); } }
@media (prefers-reduced-motion: reduce) { [data-reveal] { opacity: 1; transform: none; transition: none; } }
```

Use square-to-subtle 2–8px corners; do not turn sections into rounded card grids. Keep the next section visible at common laptop heights.

- [ ] **Step 6: Verify and commit the homepage**

```bash
npm test -- tests/homepage.test.jsx
npm run lint
npm run build
git add src/components src/pages/HomePage.jsx src/styles src/app/routes.jsx src/main.jsx tests/homepage.test.jsx
git commit -m "feat: build approved Private Salon homepage"
```

Expected: test PASS, lint/build pass, and the section-order assertion matches the approved blueprint.

### Task 5: Build supporting pages, legal review pages, and the 404

**Files:**
- Create: `src/pages/ApproachPage.jsx`
- Create: `src/pages/ServicesPage.jsx`
- Create: `src/pages/AboutPage.jsx`
- Create: `src/pages/VisitPage.jsx`
- Create: `src/pages/LegalPlaceholderPage.jsx`
- Create: `src/pages/CrisisSupportPage.jsx`
- Create: `src/pages/NotFoundPage.jsx`
- Modify: `src/app/routes.jsx`
- Create: `tests/routes.test.jsx`

**Interfaces:**
- Consumes: `siteContent`, `services`, `conditions`, `legalPages`, `Accordion`, `PlaceholderNotice`, and `ButtonLink`.
- Produces: one semantic page component per supported route and a parameterized `LegalPlaceholderPage({ pageKey })`.

- [ ] **Step 1: Write failing route-content tests**

Create `tests/routes.test.jsx` with a table test for every route:

```jsx
const expectedHeadings = [
  ['/approach', 'Care begins with the whole picture.'],
  ['/services', 'A clear path from understanding to ongoing care.'],
  ['/about', 'A practice built around being heard.'],
  ['/your-visit', 'Know what to expect before you begin.'],
  ['/website-privacy', 'Website Privacy'],
  ['/notice-of-privacy-practices', 'Notice of Privacy Practices'],
  ['/accessibility', 'Accessibility'],
  ['/good-faith-estimate', 'Good Faith Estimate'],
  ['/crisis-support', 'Crisis support'],
];
```

For each entry, render `createMemoryRouter(routes, { initialEntries: [path] })` and assert one H1 with the expected name. Also render `/not-a-real-page` and assert `Page not found` plus Home and Request links.

- [ ] **Step 2: Run the test and verify failure**

```bash
npm test -- tests/routes.test.jsx
```

Expected: FAIL because temporary route elements do not contain the approved page compositions.

- [ ] **Step 3: Implement the five content pages**

Use the shared page-intro and ruled editorial-section patterns. Exact H1 values must match the test table.

- `ApproachPage`: listening, relevant whole-person context, collaborative planning, and coordination/referral. State that concrete wellness details will be confirmed by the practice; do not claim nutrition or spiritual care.
- `ServicesPage`: adult and child/family anchors; four services in sequence; conditions from `conditions`; calm scope note; appointment CTA.
- `AboutPage`: threshold motif, provider placeholder fields, real-portrait replacement notice, and practice philosophy. Do not insert a generated face.
- `VisitPage`: Maryland eligibility, ages 6+, virtual/in-person formats, neutral first-visit explanation, insurance/private-pay placeholder blocks, policy placeholders, and FAQs.
- `LegalPlaceholderPage`: title/body selected by `pageKey`, a visible `Client review placeholder` label, and a link to Request an Appointment.

- [ ] **Step 4: Implement crisis and not-found pages**

`CrisisSupportPage` must visibly state:

```text
Ozarha Behavioral Health is not an emergency service.
Call or text 988 in the United States for 24/7 crisis support.
Call 911 or go to the nearest emergency department if there is immediate danger.
```

Use working `tel:988` and `tel:911` links. Do not style the page as an alarming red emergency banner; use clear forest/ivory hierarchy.

`NotFoundPage` uses a single H1, one sentence, and links to `/` and `/request-appointment`.

- [ ] **Step 5: Replace temporary routes, verify, and commit**

```bash
npm test -- tests/routes.test.jsx
npm run lint
npm run build
git add src/pages src/app/routes.jsx tests/routes.test.jsx
git commit -m "feat: add supporting care and trust pages"
```

Expected: all route headings pass, unknown routes provide recovery links, and build succeeds.

### Task 6: Implement the safe appointment-request preview workflow

**Files:**
- Create: `src/features/appointment/appointmentValidation.js`
- Create: `src/features/appointment/AppointmentRequestForm.jsx`
- Create: `src/components/ui/FormField.jsx`
- Create: `src/pages/AppointmentPage.jsx`
- Modify: `src/app/routes.jsx`
- Create: `tests/appointment.test.jsx`

**Interfaces:**
- Produces: `validateAppointmentRequest(values): Record<string, string>`, `initialAppointmentValues`, and `AppointmentRequestForm({ simulateResult?: 'success' | 'failure' })`.
- Consumes: `appointmentOptions`, `siteContent`, and `FormField`.

- [ ] **Step 1: Write validation and interaction tests**

Create `tests/appointment.test.jsx` covering:

```jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { AppointmentRequestForm } from '../src/features/appointment/AppointmentRequestForm.jsx';

async function completeValidRequest(user) {
  await user.type(screen.getByLabelText('Full name'), 'Jordan Lee');
  await user.type(screen.getByLabelText('Email address'), 'jordan@example.com');
  await user.selectOptions(screen.getByLabelText('Preferred contact method'), 'Email');
  await user.selectOptions(screen.getByLabelText('Patient age group'), 'Adult 18–64');
  await user.selectOptions(screen.getByLabelText('Appointment format'), 'Virtual');
  await user.selectOptions(screen.getByLabelText('General availability'), 'Weekday afternoons');
  await user.click(screen.getByRole('checkbox', { name: /practice may contact me/i }));
}

test('rejects an empty request and focuses the error summary', async () => {
  const user = userEvent.setup();
  render(<AppointmentRequestForm />);
  await user.click(screen.getByRole('button', { name: 'Request an appointment' }));
  expect(screen.getByRole('alert')).toHaveFocus();
  expect(screen.getByText('Enter your full name.')).toBeInTheDocument();
});

test('contains only the approved nonclinical fields', () => {
  render(<AppointmentRequestForm />);
  expect(screen.getByLabelText('Full name')).toBeInTheDocument();
  expect(screen.getByLabelText('Patient age group')).toBeInTheDocument();
  expect(screen.queryByLabelText(/diagnosis|symptoms|medications|medical details/i)).not.toBeInTheDocument();
  expect(screen.queryByRole('textbox', { name: /message|tell us more/i })).not.toBeInTheDocument();
});

test('shows preview confirmation without calling fetch or storage', async () => {
  const user = userEvent.setup();
  const fetchSpy = vi.fn();
  vi.stubGlobal('fetch', fetchSpy);
  const storageSpy = vi.spyOn(Storage.prototype, 'setItem');
  render(<AppointmentRequestForm />);
  await completeValidRequest(user);
  await user.click(screen.getByRole('button', { name: 'Request an appointment' }));
  expect(screen.getByRole('heading', { name: 'Request ready for review' })).toBeInTheDocument();
  expect(screen.getByText(/nothing was sent/i)).toBeInTheDocument();
  expect(fetchSpy).not.toHaveBeenCalled();
  expect(storageSpy).not.toHaveBeenCalled();
  storageSpy.mockRestore();
  vi.unstubAllGlobals();
});

test('shows a recoverable simulated failure and preserves values', async () => {
  const user = userEvent.setup();
  render(<AppointmentRequestForm simulateResult="failure" />);
  await completeValidRequest(user);
  await user.click(screen.getByRole('button', { name: 'Request an appointment' }));
  expect(screen.getByRole('heading', { name: 'Your request was not sent' })).toBeInTheDocument();
  expect(screen.getByLabelText('Full name')).toHaveValue('Jordan Lee');
});
```

In the success test, spy on `globalThis.fetch`, `localStorage.setItem`, and `sessionStorage.setItem`; fill all required fields, submit, assert the `Request ready for review` status, and assert none of the three spies was called.

- [ ] **Step 2: Run the tests and verify failure**

```bash
npm test -- tests/appointment.test.jsx
```

Expected: FAIL because the validation and form modules do not exist.

- [ ] **Step 3: Implement deterministic validation**

Create `appointmentValidation.js`:

```js
export const initialAppointmentValues = Object.freeze({
  fullName: '', email: '', phone: '', preferredContact: '', ageGroup: '', format: '', availability: '', consent: false,
});

export function validateAppointmentRequest(values) {
  const errors = {};
  if (!values.fullName.trim()) errors.fullName = 'Enter your full name.';
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = 'Enter a valid email address.';
  if (values.preferredContact === 'Phone' && values.phone.replace(/\D/g, '').length < 10) errors.phone = 'Enter a phone number with at least 10 digits.';
  if (!values.preferredContact) errors.preferredContact = 'Choose how you prefer to be contacted.';
  if (!values.ageGroup) errors.ageGroup = 'Choose the patient age group.';
  if (!values.format) errors.format = 'Choose an appointment format.';
  if (!values.availability) errors.availability = 'Choose a general availability window.';
  if (!values.consent) errors.consent = 'Confirm that the practice may contact you.';
  return errors;
}
```

- [ ] **Step 4: Build the accessible preview form**

Use controlled fields, `noValidate`, an error summary with `role="alert"` and `tabIndex="-1"`, field-level `aria-describedby`, and the exact safety statement from the specification. On valid submit:

- if `simulateResult === 'success'`, show heading `Request ready for review`, state clearly that nothing was sent, and offer `Start over`;
- if `simulateResult === 'failure'`, show heading `Your request was not sent`, explain that the preview does not transmit data, and preserve the entered values;
- never call `fetch`, Web Storage, cookies, IndexedDB, or a form action URL.

Set `simulateResult="failure"` only when `new URLSearchParams(location.search).get('preview') === 'failure'`; the ordinary route uses success mode.

- [ ] **Step 5: Verify and commit the form workflow**

```bash
npm test -- tests/appointment.test.jsx
npm run lint
npm run build
git add src/features src/components/ui/FormField.jsx src/pages/AppointmentPage.jsx src/app/routes.jsx tests/appointment.test.jsx
git commit -m "feat: add safe appointment request preview"
```

Expected: all form tests PASS and network/storage spies report zero calls.

### Task 7: Generate, inspect, optimize, and integrate bespoke imagery

**Files:**
- Create: `src/assets/images/private-salon-hero.png`
- Create: `src/assets/images/private-salon-hero.webp`
- Create: `src/assets/images/attentive-conversation.png`
- Create: `src/assets/images/attentive-conversation.webp`
- Create: `src/assets/images/quiet-threshold.png`
- Create: `src/assets/images/quiet-threshold.webp`
- Create: `src/components/ui/EditorialImage.jsx`
- Modify: `src/components/sections/HomeSections.jsx`
- Modify: `src/pages/ApproachPage.jsx`
- Modify: `src/pages/AboutPage.jsx`
- Create: `tests/images.test.jsx`

**Interfaces:**
- Produces: three inspected WebP assets with stable aspect ratios and descriptive alt text, plus `EditorialImage({ src, alt, width, height, priority?, className? })` with a branded failure fallback.
- Consumes: approved section frames and the image-generation capability.

- [ ] **Step 1: Write failing image-contract tests**

Create `tests/images.test.jsx`:

```jsx
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HomePage } from '../src/pages/HomePage.jsx';
import { ApproachPage } from '../src/pages/ApproachPage.jsx';

test('gives the hero stable high-priority image semantics', () => {
  render(<MemoryRouter><HomePage /></MemoryRouter>);
  const image = screen.getByRole('img', { name: /warm private consultation salon/i });
  expect(image).toHaveAttribute('width', '1200');
  expect(image).toHaveAttribute('height', '1500');
  expect(image).toHaveAttribute('decoding', 'async');
  expect(image).toHaveAttribute('fetchpriority', 'high');
});

test('loads supporting editorial imagery lazily without impersonating the provider', () => {
  render(<MemoryRouter><ApproachPage /></MemoryRouter>);
  const image = screen.getByRole('img', { name: /two people in a quiet conversation/i });
  expect(image).toHaveAttribute('loading', 'lazy');
  expect(image.getAttribute('alt')).not.toMatch(/provider portrait/i);
});

test('replaces a failed image with the branded threshold fallback', () => {
  render(<MemoryRouter><HomePage /></MemoryRouter>);
  fireEvent.error(screen.getByRole('img', { name: /warm private consultation salon/i }));
  expect(screen.getByRole('img', { name: /image unavailable/i })).toBeInTheDocument();
});
```

- [ ] **Step 2: Generate the hero image with this exact creative brief**

Use Image Gen with:

```text
Photorealistic editorial interior photograph, portrait orientation 4:5. A refined but genuinely welcoming private consultation salon in Maryland, designed to feel residential rather than clinical. Warm ivory plaster walls, one deep forest-green upholstered lounge chair, a second neutral chair angled for conversation, walnut side table, antique brass reading lamp, a very subtle pale-lavender textile, natural morning window light, tactile linen and wood, a few carefully chosen books, uncluttered and believable. Architectural Digest quality but not ostentatious, 35mm lens, soft natural grain, realistic materials and shadows. No people, no desk reception area, no medical equipment, no therapy clichés, no text, no logo, no impossible architecture, no glossy CGI finish.
```

Inspect the result with `view_image`. Reject and regenerate if materials, perspective, furniture scale, lighting, or room geometry look synthetic.

- [ ] **Step 3: Generate the supporting images with exact briefs**

Attentive conversation:

```text
Photorealistic editorial photograph, landscape orientation 3:2. Close, discreet over-the-shoulder view of two adults in a calm conversation in a warm residential-style consulting room; only partial shoulders and natural resting hands are visible, faces and identities are not recognizable. Diverse skin tones, understated professional clothing, no white coat, no clipboard performance, no visible distress. Deep forest, ivory, walnut, and one faint lavender detail. Natural window light, documentary realism, restrained color, believable hands and anatomy, 50mm lens, fine film grain. No text, no logo, no medical objects, no staged stock-photo smile.
```

Quiet threshold:

```text
Photorealistic architectural editorial photograph, landscape orientation 3:2. An elegant open arched doorway viewed from a warm ivory interior toward a quiet green courtyard, expressing welcome and transition without symbolism that feels spiritual or clinical. Natural Maryland late-summer light, aged brass hardware, walnut trim, soft linen curtain, subtle pale-lavender ceramic detail, restrained composition, authentic materials, 35mm photography, gentle film grain. No people, no signage, no text, no logo, no surreal geometry, no resort branding, no CGI sheen.
```

Inspect each result with `view_image`; reject malformed hands, fake skin, impossible geometry, excessive luxury styling, or generic wellness staging.

- [ ] **Step 4: Optimize the accepted assets**

After each Image Gen call returns a local file path, copy that returned file to the matching explicit PNG destination, then run:

```bash
cwebp -quiet -q 86 -resize 1200 0 src/assets/images/private-salon-hero.png -o src/assets/images/private-salon-hero.webp
cwebp -quiet -q 84 -resize 1600 0 src/assets/images/attentive-conversation.png -o src/assets/images/attentive-conversation.webp
cwebp -quiet -q 84 -resize 1600 0 src/assets/images/quiet-threshold.png -o src/assets/images/quiet-threshold.webp
```

Verify each WebP is below 500 KB with `ls -lh`; if not, lower quality by increments of 4 until it is below the limit without visible banding.

- [ ] **Step 5: Integrate images without color overlays and add deterministic fallback behavior**

Implement `EditorialImage` with internal `failed` state. Before failure, render an `<img>` with the supplied intrinsic dimensions, `decoding="async"`, `fetchPriority={priority ? 'high' : 'auto'}`, and `loading={priority ? 'eager' : 'lazy'}`. On `onError`, replace it with a `role="img"` block labeled `Image unavailable — Ozarha threshold motif` containing the mark-only `OzarhaLogo`. Use stable `<figure>` frames, `object-fit: cover`, and responsive `object-position`; preserve the source image color. Use edge masks or matching frame backgrounds if blending is necessary, never a colored overlay on top of the photographs. Provider areas remain a branded threshold placeholder rather than a generated human portrait.

- [ ] **Step 6: Verify and commit the imagery**

```bash
npm test -- tests/images.test.jsx
npm run build
git add src/assets/images src/components/ui/EditorialImage.jsx src/components/sections/HomeSections.jsx src/pages/ApproachPage.jsx src/pages/AboutPage.jsx tests/images.test.jsx
git commit -m "feat: add bespoke editorial imagery"
```

Expected: image-contract tests PASS and the production build includes all three optimized assets.

### Task 8: Add browser, accessibility, responsive, and fidelity verification

**Files:**
- Create: `playwright.config.js`
- Create: `tests/e2e/accessibility.spec.js`
- Create: `tests/e2e/appointment.spec.js`
- Create: `tests/e2e/visual.spec.js`
- Create: `docs/qa/fidelity-ledger.md`
- Modify: application files only when a verified defect requires repair

**Interfaces:**
- Consumes: production application routes and the approved visual blueprint in `.superpowers/brainstorm/`.
- Produces: deterministic browser checks, desktop/mobile screenshots, and a written fidelity ledger.

- [ ] **Step 1: Configure Playwright**

Create `playwright.config.js`:

```js
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  use: { baseURL: 'http://127.0.0.1:4173', trace: 'retain-on-failure' },
  webServer: { command: 'npm run build && npm run preview -- --host 127.0.0.1', port: 4173, reuseExistingServer: true },
  projects: [
    { name: 'desktop-chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1000 } } },
    { name: 'mobile-chromium', use: { ...devices['iPhone 13'] } },
  ],
});
```

Run `npx playwright install chromium` once.

- [ ] **Step 2: Add accessibility coverage**

In `accessibility.spec.js`, visit `/`, `/services`, `/your-visit`, and `/request-appointment`; inject `AxeBuilder`, exclude no rules, and assert zero serious or critical violations. Keyboard-tab through the header CTA, mobile menu, accordion, and form controls; assert a visible focus indicator.

- [ ] **Step 3: Add browser-level appointment coverage**

In `appointment.spec.js`:

- submit empty form and assert the error summary receives focus;
- complete every required nonclinical field and assert `Request ready for review` plus `Nothing was sent`;
- visit `/request-appointment?preview=failure`, submit valid data, assert `Your request was not sent`, and assert values remain visible;
- attach a request listener and fail the test if the page issues POST, PUT, PATCH, or DELETE.

- [ ] **Step 4: Add deterministic screenshot coverage**

In `visual.spec.js`, disable animations, wait for `document.fonts.ready`, and capture:

```js
await page.screenshot({ path: 'artifacts/home-desktop.png', fullPage: true });
await page.screenshot({ path: 'artifacts/home-mobile.png', fullPage: true });
await page.goto('/request-appointment');
await page.screenshot({ path: 'artifacts/appointment-mobile.png', fullPage: true });
```

Also assert `document.documentElement.scrollWidth === document.documentElement.clientWidth` on both projects.

- [ ] **Step 5: Run the complete automated suite**

```bash
npm test
npm run lint
npm run build
npm run test:e2e
```

Expected: all unit/integration/e2e tests PASS, lint/build exit 0, no serious/critical axe violations, and no overflow assertion failures.

- [ ] **Step 6: Perform visual fidelity review and repair**

Open the accepted blueprint and both current screenshots with `view_image` in the same review pass. Record at least these comparison points in `docs/qa/fidelity-ledger.md`:

1. hero/nav/CTA copy and order;
2. first-viewport balance and next-section preview;
3. Newsreader/DM Sans hierarchy and mobile line breaks;
4. exact forest/stone/ivory/lavender/gold use;
5. threshold logo and image framing;
6. open-band/ruled-row container model instead of generic cards;
7. image realism and absence of overlays;
8. desktop/mobile spacing and overflow;
9. reduced-motion result;
10. appointment success/failure interaction.

For each mismatch, document blueprint evidence, render evidence, repair, and final status. Continue editing and recapturing until no fixable material mismatch remains.

- [ ] **Step 7: Commit verified QA artifacts**

```bash
git add playwright.config.js tests/e2e docs/qa/fidelity-ledger.md src
git commit -m "test: verify accessibility and visual fidelity"
```

### Task 9: Prepare review-safe hosting configuration

**Files:**
- Create: `vercel.json`
- Create: `public/robots.txt`
- Create: `public/og-cover.jpg`
- Modify: `index.html`
- Create: `.env.example`
- Create: `README.md`

**Interfaces:**
- Produces: deployable `dist/`, SPA fallback, security headers, review metadata, and replacement instructions.
- Consumes: completed application and generated imagery.

- [ ] **Step 1: Write Vercel SPA and security configuration**

Create `vercel.json`:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }],
  "headers": [{
    "source": "/(.*)",
    "headers": [
      { "key": "X-Content-Type-Options", "value": "nosniff" },
      { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
      { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
    ]
  }]
}
```

Create `public/robots.txt` for review:

```text
User-agent: *
Disallow: /
```

- [ ] **Step 2: Create review metadata and social image**

Derive `public/og-cover.jpg` from the accepted hero image with the Ozarha threshold mark and code-native brand lockup placed in a safe 1200×630 composition. Update `index.html` with canonical-placeholder omission, Open Graph title/description/image, Twitter large-card metadata, and `robots` content `noindex,nofollow`.

- [ ] **Step 3: Document content replacement and data safety**

Create `.env.example` containing only:

```text
VITE_SECURE_SCHEDULING_URL=
```

Create `README.md` with exact commands for install, development, testing, build, and preview. List every client-review placeholder from the spec and identify `src/content/siteContent.js` as the replacement surface. State that the form sends and stores nothing until a vetted secure scheduling URL/workflow is connected.

- [ ] **Step 4: Run a clean-build check and commit**

```bash
npm ci
npm test
npm run lint
npm run build
git status --short
git add vercel.json public index.html .env.example README.md package-lock.json
git commit -m "chore: prepare review deployments"
```

Expected: clean install/build passes and tracked source contains no secret or live form endpoint.

### Task 10: Publish Vercel and Sites review builds

**Files:**
- Modify: `README.md` only if the final hosting URLs or review notes are recorded there

**Interfaces:**
- Consumes: verified `dist/` and authorized deployment targets.
- Produces: one reachable HTTPS Vercel URL and one reachable Sites URL showing the same verified build.

- [ ] **Step 1: Confirm the repository is clean and the build is current**

```bash
git status --short --branch
npm run build
```

Expected: branch `main`, no uncommitted source changes, and a successful `dist/` build.

- [ ] **Step 2: Deploy to Vercel**

Read the Vercel deployment skill before mutation. Confirm authentication with `npx vercel whoami`, then deploy from the project root:

```bash
npx vercel --prod --yes
```

Capture the returned HTTPS URL. Open `/`, `/services`, `/request-appointment`, and `/not-a-real-page`; confirm all return the app and no route returns Vercel's 404.

- [ ] **Step 3: Publish the same build to Sites**

Read the Sites building and hosting skills before mutation. Publish the verified project without adding analytics, cookies, a live intake endpoint, or content not present in the accepted spec. Capture the Sites URL and verify the same four routes or their Sites-compatible equivalents.

- [ ] **Step 4: Run post-deployment checks on both URLs**

For each URL:

- load desktop and mobile viewport;
- verify hero, logo, imagery, fonts, address, and all primary links;
- exercise empty-form errors and valid preview confirmation;
- verify no POST/PUT/PATCH/DELETE request occurs;
- verify `noindex,nofollow` and `robots.txt` review policy;
- confirm crisis links and legal-placeholder disclosures are visible.

- [ ] **Step 5: Record final status and commit any documentation-only update**

If URLs are recorded in `README.md`:

```bash
git add README.md
git commit -m "docs: record review deployment URLs"
```

Hand off both URLs, local project path, automated test results, screenshot method, fidelity-ledger path, and the exact client information still required before production launch.
