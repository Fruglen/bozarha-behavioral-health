# Ozarha visual fidelity and QA ledger

Final status: **PASS — no fixable material mismatch remains.** The accepted Private Salon references and fresh implementation screenshots were inspected together with `view_image` after the final repair pass.

## Evidence set and browser path

Accepted references:

- `docs/design/concepts/private-salon-first-viewport.png` — 1536 × 1024
- `docs/design/concepts/private-salon-services.png` — 864 × 1821
- `docs/design/concepts/private-salon-provider-process.png` — 979 × 1606
- `docs/design/concepts/private-salon-location-footer.png` — 1536 × 1024
- `docs/design/concepts/private-salon-mobile.png` — 853 × 1844

Fresh Playwright evidence:

- `artifacts/home-desktop.png` — full page at 1440 × 1000 CSS viewport
- `artifacts/home-mobile.png` — full page at the Playwright iPhone 13 viewport, saved at CSS scale
- `artifacts/appointment-mobile.png` — full page at the Playwright iPhone 13 viewport, saved at CSS scale
- `artifacts/home-desktop-concept-native.png` — first viewport at the reference-native 1536 × 1024
- `artifacts/home-mobile-concept-native.png` — responsive composition at the reference-native 853 × 1844
- `artifacts/home-desktop-first-viewport.png` and `artifacts/home-mobile-first-viewport.png` — configured-project first viewports

Browser classification is **invocation failed, fallback explicitly allowed**. The Browser plugin had been available and initialized with a user-visible IAB tab at `http://127.0.0.1:5173`, but `siteTab.reload()` on that local URL was rejected by the Browser URL security policy. That exact blocked reload was not retried or routed through another interactive browser surface. Task 8 explicitly requires repository Playwright automation, so verification used the installed system Google Chrome through Playwright's `channel: 'chrome'`. Playwright-managed Chromium was not downloaded because it was absent and disk headroom was tight. The deterministic web server builds once and serves the production preview at `http://127.0.0.1:4173` with a strict fixed port and one test worker.

## Comparison ledger

| # | Comparison | Blueprint / specification evidence | Final render evidence, repair, and status |
| ---: | --- | --- | --- |
| 1 | Hero, navigation, and CTA order | The desktop reference shows the two-link left group, centered lockup, About/Your Visit, and the single forest appointment CTA. The implementation inventory allows the hero label, H1, support line, primary CTA, quiet Approach link, and image note. | The 1536 × 1024 native capture preserves that order and one primary action. The mobile capture reduces the header to the lockup and menu. **Pass.** |
| 2 | Above-the-fold copy diff | Allowed copy is enumerated in `docs/design/implementation-inventory.md`; Task 4 explicitly supplies the trust-rail micro-labels plus the hero eyebrow, quiet link, and image note that are not all legible in the raster concept. | Rendered copy matches the approved strings: no added badge, statistic, credential, proof claim, secondary primary action, or subtitle. The raster-to-render additions are brief-mandated, not invented copy. **Pass.** |
| 3 | First-viewport balance and next-section preview | `private-salon-first-viewport.png` uses an asymmetric copy/photo split and exposes the ruled trust rail plus the following lavender rhythm. | At 1440 × 1000, the split hero retains the thesis and full portrait image while the next trust section is visible at the fold. The exact 1536 × 1024 comparison preserves the same left/right weight; extra vertical room is used by the approved eyebrow and two hero actions. **Pass; intentional spec-driven density difference.** |
| 4 | Newsreader / DM Sans hierarchy and mobile line breaks | References use light editorial display type and compact sans-serif UI/body copy; the inventory locks Newsreader Variable and DM Sans Variable. | Native desktop and 853 × 1844 responsive captures show Newsreader headings, DM Sans copy and controls, restrained italics, and deliberate mobile wrapping without clipped words. The mobile H1 keeps `all of you.` as the emphasized closing phrase. **Pass.** |
| 5 | Forest, stone, ivory, lavender, and gold | The color lock specifies ivory `#f8f6f1`, stone `#ebeae8`, forest `#0f2e0e`, lavender `#dedff3`, and antique gold accents. | Full-page captures preserve the alternating ivory/lavender/forest bands, stone surfaces, and restrained gold rules. Small gold text moved from `#806421` to `#765a14` after axe measured only 4.24:1 on lavender; the darker antique-gold tone now clears AA while retaining the concept role. **Repaired; pass.** |
| 6 | Threshold logo and media framing | The concepts feature the open threshold mark, centered desktop lockup, compact mobile lockup, and stable rectilinear photo frames. | The production lockup retains the open arch/gold threshold detail. Hero photography occupies the right split on desktop and a full-width framed block on responsive layouts; intrinsic dimensions prevent layout shift. **Pass.** |
| 7 | Open-band / ruled-row container model | Services are a full forest band with four ruled rows; audiences, process, conditions, and visit details are open panels/rails, not a generic card grid. | `home-desktop.png` shows the four linear service rows, open lavender audience split, accordion rail, three process columns, and location split. No rounded bento or floating-card substitution appears. **Pass.** |
| 8 | Image realism and overlay treatment | Private Salon references require warm residential photography, natural light/materials, and no color wash. Provider areas cannot invent a clinician portrait. | The hero, conversation, and threshold assets remain untinted with natural crops. The provider area stays an explicit branded threshold placeholder instead of fabricating a likeness. **Pass; placeholder is intentional.** |
| 9 | Desktop/mobile spacing and overflow | References use generous editorial spacing and square/subtle corners. Responsive content must remain readable down to 320 px. | Automated checks report `scrollWidth === clientWidth` for `/`, `/services`, `/your-visit`, and `/request-appointment` in both projects. Full-page and first-viewport captures show no clipping, overlap, scroll trap, or accidental horizontal wrap. **Pass.** |
| 10 | Reduced motion | The implementation contract requires reveal content to remain visible and remove transforms/transitions under `prefers-reduced-motion`. | Playwright emulates reduced motion and asserts the first reveal has opacity `1`, transform `none`, transition duration `0s`, and root scroll behavior `auto`; screenshots additionally disable animations for deterministic capture. **Pass.** |
| 11 | Appointment success, failure, and safety | The review form must focus invalid feedback, show safe local success/failure outcomes, preserve failure values, and never send or persist data. | Empty submission focuses the seven-link error summary. Valid success focuses `Request ready for review` and includes `Nothing was sent`; `?preview=failure` focuses `Your request was not sent` while retaining name, email, and contact method. A page request listener records all POST/PUT/PATCH/DELETE traffic while routing blocks it; every assertion observed zero mutating requests. **Pass.** |
| 12 | Keyboard and visible focus | Required paths are the desktop header CTA, mobile menu, FAQ accordion, and appointment controls. | Tab-only tests reach every surface and verify a computed outline or box-shadow. Enter opens the accordion/menu; mobile focus stays within the dialog and Escape closes it and restores focus. **Pass.** |
| 13 | Serious/critical accessibility | Task 8 requires zero serious or critical axe findings on home, Services, Your Visit, and Request Appointment. | Initial scans exposed 2.65:1 service numerals on forest and 4.24:1 small gold labels on lavender. Forest-band numerals now use light antique gold; small text uses the darker token. Both projects now report zero serious/critical violations on all four routes. **Repaired; pass.** |
| 14 | Route scroll and hash targeting | Homepage audience links intentionally target `/services#adult-care` and `/services#child-family-care`; the sticky header must not cover the destination. | The prior SPA preserved a deep scroll on route changes. `RouteScrollManager` now resets new routes, focuses main content, focuses valid hash targets, and places them 24 px below the measured sticky header. Browser interaction checks cover both top reset and hash offset. **Repaired; pass.** |
| 15 | Location, final CTA, and footer rhythm | `private-salon-location-footer.png` pairs the location split with a forest final CTA and a compact legal/crisis footer. | The full desktop capture preserves the map-like line field, confirmed Largo address, lavender appointment action on forest, threshold lockup, legal links, and required crisis boundary. Placeholder contact values remain visibly bracketed. **Pass.** |

## Intentional deviations and remaining placeholders

- Provider name, credentials, title, biography, licensure, and real portrait remain client-review placeholders. The branded threshold motif is intentional and must be replaced only with approved provider content.
- Phone, email, hours, response time, payer names, fees, policies, languages, and legal documents remain visibly labeled placeholders; no values were invented during QA.
- The hero eyebrow, quiet Approach link, trust labels, and `A quieter way to begin.` note are not all present in every raster concept frame, but are explicitly required by the approved implementation brief/inventory and therefore remain.
- The accessible small-text gold `#765a14` is slightly darker than the inventory's starting `#806421`; this is the only palette adjustment and is backed by the final axe result.
- System Chrome is the tested browser engine. Managed Chromium, Firefox, WebKit/Safari, real assistive technology, and live scheduling/network integration remain outside this review-build pass.

No fixable material fidelity mismatch remains after the contrast, route-scroll, and deterministic screenshot repairs. The implementation was faithfully verified against the accepted Private Salon design at both configured viewports and the exact reference-native desktop/mobile artboard dimensions.
