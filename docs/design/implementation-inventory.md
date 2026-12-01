# Private Salon Implementation Inventory

## Source references

- User-approved direction: A — The Private Salon
- User-approved blueprint: `.superpowers/brainstorm/8192-1788795744/content/private-salon-blueprint.html` in the original project checkout
- Image-generated section references:
  - `docs/design/concepts/private-salon-first-viewport.png` — 1536 × 1024
  - `docs/design/concepts/private-salon-services.png` — 864 × 1821
  - `docs/design/concepts/private-salon-provider-process.png` — 979 × 1606
  - `docs/design/concepts/private-salon-location-footer.png` — 1536 × 1024
  - `docs/design/concepts/private-salon-mobile.png` — 853 × 1844

## Color lock

- Main canvas is warm ivory `#F8F6F1`, not pure white.
- Alternate canvas is stone `#EBEAE8`.
- Primary dark field and controls use forest `#0F2E0E`.
- Text uses charcoal `#313131`; inverse text uses ivory.
- Audience panels use pale lavender `#DEDFF3`.
- Antique gold `#9F813B` is limited to hairlines, the logo detail, and large accents. Small accessible gold text uses `#806421`.
- Photography receives no color overlay or tint.

## Typography lock

- Display: Newsreader Variable, 300–500, optical editorial proportions, italics only for restrained emphasis.
- Body and controls: DM Sans Variable, 400–600.
- Hero desktop target: 80–124px fluid; mobile target: 58–76px fluid.
- Body target: 16–20px with 1.55–1.7 line height.
- Utility labels: 10–12px uppercase with 0.12–0.18em tracking.
- Buttons: DM Sans 600, 13–15px; never browser-default typography.

## Allowed above-the-fold copy

- Logo: `Ozarha` / `Behavioral Health, LLC`
- Navigation: `Our Approach`, `Services`, `About`, `Your Visit`
- Primary action: `Request an appointment`
- Hero label: `Psychiatric care · Ages 6 and older`
- H1: `Care that makes room for all of you.`
- Supporting copy: `Thoughtful psychiatric care for children, adolescents, adults, and older adults—available in person in Largo and virtually across Maryland.`
- Quiet link: `Explore our approach`
- Image note: `A quieter way to begin.`
- Trust rail: `Virtual & in person`, `Ages 6 and older`, `Whole-person`, `Largo, Maryland`
- Next-section headings: `I’m seeking care for myself`, `I’m seeking care for my child or family`

No additional hero pills, badges, proof claims, credentials, statistics, or subtitles are allowed.

## First viewport and rhythm

- Desktop header: three-part composition, centered brand, text links left, one CTA right.
- Desktop hero: asymmetrical two-column split; copy occupies slightly more than half; portrait interior image fills the right side with a near-square frame.
- The trust rail and the beginning of the lavender audience section remain visible at common 1440 × 1000 laptop viewport height.
- Mobile order: compact brand/menu, copy, primary action, hero photograph, horizontally balanced trust facts, then lavender audience path.
- Subsequent rhythm alternates ivory statement, forest service band, ivory conditions, stone/threshold provider composition, ivory process columns, stone location, forest final CTA, darker forest footer.

## Component and container rules

- Header, ruled trust rail, two open lavender audience panels, full-width forest service band, accordion/list, provider split, three ruled process columns, location split, final CTA band, compact footer.
- No rounded bento grid, floating feature cards, testimonial carousel, pricing cards, fake statistics, chat widget, or medical icon row.
- Radii remain 0–8px; the threshold/door arch is the sole strong curved motif.
- Arrows and menu controls use custom or Lucide SVG at consistent 1.5–1.75px stroke.

## Image inventory and treatment

- `private-salon-hero.webp`: portrait 4:5, high-priority hero, no overlay, doorway crop retained.
- `attentive-conversation.webp`: landscape 3:2, lazy-loaded supporting image, faces out of frame, no overlay.
- `quiet-threshold.webp`: landscape 3:2, lazy-loaded provider/about/approach atmosphere, no overlay.
- Provider portrait is not simulated. Use the threshold image or branded threshold motif with an explicit client-review notice until a real portrait is supplied.
- Image failure state uses a forest/stone branded threshold motif and meaningful accessible label.

## Interaction inventory

- Desktop navigation links and header CTA.
- Mobile menu with open, close, Escape, route-change close, and body-scroll restore.
- Conditions and FAQ disclosures with `aria-expanded` and keyboard support.
- Appointment preview form with field validation, focused error summary, success state, failure preview query, and reset.
- Map action opens the confirmed address in the user’s map service.
- Entry/reveal motion is progressive enhancement and removed for reduced-motion users.

## Placeholder policy

- The provider, contact, payment, policy, legal, hours, response-time, and portal values remain centrally managed client-review placeholders.
- The review form transmits and persists nothing.
- No generated clinician face, insurer name, credential, fee, duration, treatment outcome, or availability claim is permitted.

