# Ozarha Behavioral Health Website Design

Date: September 7, 2026  
Status: Approved for implementation
Selected concept: **A — The Private Salon**

## 1. Objective

Build a distinctive, premium behavioral-health website that feels warm, discreet, and personal rather than institutional. The experience should resemble a thoughtfully designed private residence and an editorial publication while preserving the clarity, trust, accessibility, and safety expected of a psychiatric-care website.

The website's primary conversion is **Request an appointment**. It must help a prospective patient or parent decide whether the practice may be appropriate, understand what happens next, and submit only basic contact and scheduling information.

## 2. Confirmed business information

- Public name: **Ozarha Behavioral Health, LLC**
- Service area: Maryland
- Appointment formats: virtual and in person
- Office: 1300 Mercantile Lane, Suite 129-22, Largo, MD 20774
- Ages served: 6 and older, including children, adolescents, adults, and older adults
- Audience: busy professionals and executives, women, parents seeking care for children or adolescents, and families
- Payment model: insurance and private pay; plan names and fees are intentionally unconfirmed
- Primary action: Request an appointment

## 3. Positioning and voice

Premium positioning will come from observable qualities—attention, clarity, discretion, continuity, a polished experience, and thoughtful communication—not from words such as “luxury,” “elite,” or “exclusive.”

The voice is:

- warm without becoming sentimental;
- confident without making outcome promises;
- clinically clear without using institutional language;
- concise, composed, and written from the patient's perspective;
- appropriate for adults and parents without becoming childish.

Approved homepage thesis:

> **Care that makes room for all of you.**
>
> Thoughtful psychiatric care for children, adolescents, adults, and older adults—available in person in Largo and virtually across Maryland.

This text may receive minor copyediting for grammar or responsive line breaks, but its meaning and hierarchy must remain unchanged.

## 4. Brand and visual system

### Palette

The uploaded “Timeless Classic” image was treated solely as a visual reference. Direct sampling produced this base system:

| Role | Color | Usage |
|---|---|---|
| Primary | Deep forest `#0F2E0E` | Buttons, navigation emphasis, dark editorial sections, footer |
| Secondary | Antique gold `#9F813B` | Thin rules, logo detail, large accents, small decorative moments |
| Tertiary | Pale lavender `#DEDFF3` | Quiet audience-path panels and occasional soft surfaces |
| Text | Charcoal `#313131` | Body copy and neutral headings |
| Canvas | Warm stone `#EBEAE8` | Alternating backgrounds and location area |
| Main light surface | Ivory `#F8F6F1` | Primary page canvas and light editorial sections |

Gold must not be used for ordinary small text because the supplied shade does not meet normal-text contrast requirements. If gold-colored small text is necessary, use the accessible darkened variant `#806421`.

Target distribution: approximately 65–70% ivory/stone, 20–25% forest/charcoal, 5–8% lavender, and 3–5% gold.

### Typography

- Display/editorial role: **Newsreader**, with optical sizing, restrained italics, light-to-regular weights, and tight display tracking.
- Body/interface role: **DM Sans**, regular through semibold.
- The production build must use locally hosted or properly fetched web fonts with resilient system fallbacks.
- Headings use a fluid scale and deliberate mobile line breaks; controls receive explicit font sizing and weight rather than browser defaults.

### Logo

Create an original vector identity comprising:

1. a refined **Ozarha** wordmark;
2. the descriptor **Behavioral Health** or **Behavioral Health, LLC** in a restrained utility style;
3. an “open threshold” O mark made from complementary arcs and a doorway-like inner form.

The mark should communicate welcome, space, and a protected transition without using a brain, medical cross, pill, lotus, head silhouette, heart, leaf, or puzzle-piece symbol. Deliver a horizontal lockup, mark-only favicon, dark-on-light version, and light-on-dark version as scalable SVG assets.

### Signature device

The open-threshold shape recurs subtly in photography masks, section transitions, focus states, and the location marker. It is the single memorable visual motif. Other decoration stays restrained.

### Imagery

The initial site will use bespoke, photorealistic editorial imagery produced for the approved direction:

- a warm, residential-style hero interior with natural light, tactile materials, and no visible clinical equipment;
- a quiet human-detail image that suggests attentive conversation without showing distress or an artificial therapy pose;
- a neutral editorial portrait placeholder until the real provider portrait is supplied;
- optional architectural or natural-detail crops for supporting pages.

Generated people must have natural anatomy, believable skin texture, understated styling, and documentary/editorial lighting. Avoid conspicuously synthetic rooms, glossy stock-photo smiles, distressed patients, medication imagery, medical diagrams, brains, or generic wellness symbolism. A real provider portrait should replace the placeholder before production launch.

## 5. Information architecture

The primary navigation is deliberately restrained:

- Home
- Our Approach
- Services
- About
- Your Visit
- Request an appointment

Utility/legal routes appear in the footer rather than the primary navigation:

- Website Privacy
- Notice of Privacy Practices
- Accessibility
- Good Faith Estimate
- Crisis Support

### Home

The homepage uses this fixed order:

1. **Header and hero** — brand, concise navigation, approved thesis, one primary action, one quiet link to the approach page, and the signature interior image.
2. **Trust strip** — Maryland, virtual and in-person care, ages 6+, and Largo location. No unconfirmed credentials, payer names, or access-time promises appear.
3. **Audience pathways** — “I'm seeking care for myself” and “I'm seeking care for my child or family.” These route to relevant anchored content on the Services page.
4. **Approach statement** — care begins with the whole person rather than a diagnosis; concrete explanation follows on the Approach page.
5. **Care journey** — comprehensive diagnostic evaluation, medication management, brief therapeutic interventions, and wellness/referral support.
6. **Conditions supported** — an accessible alphabetized list placed below the relational story, not above the fold.
7. **Provider introduction** — provider-name, credentials, biography, and portrait placeholders with a link to About.
8. **Beginning-care process** — request, practice follow-up, and first conversation.
9. **Location and format** — complete Largo address, virtual option, and a map link or lightweight map treatment.
10. **Final call to action and footer** — appointment request, legal links, and calm crisis guidance.

### Our Approach

Explain patient-centered and holistic care through observable behaviors rather than vague claims. The page will cover careful listening, evaluation of relevant medical and life context, collaborative planning, ongoing review, and coordination/referral where appropriate. Areas such as nutrition, spirituality, and specific wellness modalities will not be claimed until the client confirms them.

### Services

Present services as a care sequence rather than alphabetically:

1. Comprehensive diagnostic evaluation
2. Medication management
3. Brief therapeutic interventions
4. Behavioral wellness and referral support

Use an alphabetized conditions list:

- Anxiety disorders
- Attention-deficit/hyperactivity disorder (ADHD)
- Bipolar and related disorders
- Conduct disorder
- Depressive disorders
- Insomnia
- Obsessive-compulsive disorder (OCD)
- Oppositional defiant disorder (ODD)
- Post-traumatic stress disorder (PTSD)
- Schizophrenia spectrum

The page says the practice “evaluates and treats” these conditions, subject to clinician review. It makes no cure, outcome, or medication guarantee. Individual diagnosis pages are excluded from this review build because the practice has not supplied enough clinician-reviewed original content.

### About

Use explicit placeholders:

- `[Provider Full Name], [Credentials]`
- `[Professional Title]`
- `[Provider Biography — client supplied]`
- `[Licensure and board certification details]`
- `[Real provider portrait]`

The placeholders must look intentional and be centralized in one content configuration file so later replacement does not require layout edits.

### Your Visit

Explain:

- who is served and where care is available;
- virtual and in-person formats;
- a neutral first-visit overview that does not invent durations or clinical policies;
- insurance and private-pay availability;
- payment, plan, fee, cancellation, refill, response-time, and business-hour placeholders;
- concise FAQs;
- crisis and emergency boundaries.

The page must distinguish website privacy from clinical confidentiality and avoid promises of absolute privacy.

### Request an Appointment

Until a secure scheduling platform is supplied, the review build uses a front-end-only demonstration form with these fields:

- full name;
- email address;
- phone number;
- preferred contact method;
- age group: child 6–12, adolescent 13–17, adult 18–64, or older adult 65+;
- preferred appointment format: virtual, in person, or either;
- general availability window;
- consent to be contacted.

The form must not ask for diagnoses, symptoms, medications, insurance-member identifiers, or free-form health details. It shows this message near the submit control:

> This form is for appointment requests only and is not a secure patient portal. Please do not include medical or sensitive information.

For the review deployment, submission updates local interface state to a clear success message and does not transmit or persist personal data. The submit control and confirmation state must explicitly disclose that it is a preview until the real secure workflow is connected.

## 6. Placeholder inventory

These exact data groups remain placeholders by user instruction:

- provider name, title, credentials, licenses, certifications, biography, and portrait;
- office phone, practice email, business hours, languages, and expected response time;
- accepted insurance-plan names, private-pay fees, superbill policy, cancellation policy, refill policy, and payment methods;
- appointment/scheduling portal URL and EHR vendor;
- detailed definitions of holistic and behavioral-wellness services;
- appointment durations and exclusions from care;
- approved Website Privacy, Notice of Privacy Practices, Good Faith Estimate, accessibility, nondiscrimination, telehealth, and terms language.

The UI may say “Details will be confirmed by the practice” or use bracketed labels in internal-looking areas. It must never silently invent a credential, price, insurer, turnaround time, policy, or clinical scope.

## 7. Functional behavior

- Responsive desktop, tablet, and mobile layouts.
- Accessible desktop navigation and mobile menu.
- Persistent but restrained appointment action in the header; no floating chat or WhatsApp widget.
- Smooth internal navigation only when reduced motion is not requested.
- Expandable conditions/FAQ controls with correct keyboard and screen-reader behavior.
- Appointment-demo form validation, error summaries, focused invalid fields, success state, and reset action.
- Location action opens the address in the user's map service rather than embedding a heavy tracking map in the review build.
- No analytics, cookies, trackers, chat systems, or third-party form submissions in the review build.

## 8. Motion

Use one composed entry sequence: wordmark, headline, copy, action, and image reveal with short staggered timing. Below the fold, use restrained opacity/position reveals and slight image movement only where it reinforces editorial pacing. Hover states should feel tactile but quiet. Respect `prefers-reduced-motion` by disabling nonessential animation.

## 9. Technical architecture

- React with Vite for the review build.
- Client-side routing with one focused component per page and shared shell components.
- Central content configuration for all business data and placeholders.
- Shared tokens for palette, typography, spacing, borders, imagery, and motion.
- Reusable accessible primitives for links, buttons, disclosure controls, form fields, and status messages.
- SVG source files for the logo and favicon.
- Optimized responsive image assets with explicit dimensions to avoid layout shift.
- No database or server-side patient-data handling in this scope.

Suggested ownership boundaries:

- `content/` — business data, service/condition taxonomy, FAQs, and placeholder values;
- `components/brand/` — logo and signature threshold motif;
- `components/layout/` — header, navigation, footer, section shell;
- `components/ui/` — button, link, field, accordion, status message;
- `components/sections/` — reusable marketing-page sections;
- `pages/` — route composition only;
- `styles/` — design tokens, global foundations, and motion rules;
- `assets/` — approved generated photography and vector brand files.

## 10. Accessibility, safety, and privacy

- Target WCAG 2.2 AA for contrast, keyboard access, focus visibility, structure, form errors, and motion preferences.
- Forest and charcoal provide primary readable contrast on ivory, stone, and lavender.
- Gold is decorative unless the darkened accessible text variant is used.
- Use semantic headings, landmarks, labels, and meaningful alternative text.
- Preserve at least 44-by-44-pixel touch targets where practical.
- The public form collects no health narrative and stores/transmits nothing in the review build.
- Every page footer includes a calm, visible statement that the website is not an emergency service. Crisis Support directs people in the United States to call or text 988 and directs immediate danger to 911 or the nearest emergency department.
- Legal pages in the review build are plainly labeled as client-review placeholders; they are not represented as attorney-approved documents.

## 11. Error handling

- Missing optional content does not leave broken layout blocks; the centralized configuration supplies intentional review labels.
- Missing images fall back to a branded forest/stone threshold composition with useful alternative text.
- Form validation identifies the specific missing or malformed field and moves focus to an error summary.
- A simulated submission failure state explains that no request was sent and lets the visitor retry or use the future phone contact placeholder.
- Unknown routes show a branded 404 page with links to Home and Request an Appointment.

## 12. Verification

Before publication, verify:

- production build and lint/type checks supported by the project;
- all routes and internal links;
- appointment-form validation, success, failure, and reset states;
- keyboard navigation, focus order, menu operation, and disclosure controls;
- desktop, tablet, and narrow-mobile layouts with no overflow or clipped text;
- reduced-motion behavior;
- image loading, alternative text, responsive crops, and fallback presentation;
- exact above-the-fold copy and section order against the approved blueprint;
- palette, typography, spacing, logo, photography treatment, and first-viewport balance through screenshot comparison;
- address and map link;
- visible placeholder disclosures and absence of invented claims;
- crisis guidance and legal-placeholder labels.

## 13. Deployment and handoff

Create two review surfaces after verification:

1. a Vercel preview/production URL as authorized by the user;
2. a Sites-hosted review version as authorized by the user.

Deployment must not connect a live intake endpoint, collect real patient data, or imply that placeholder legal/payment/provider details are final. The handoff will include both URLs, the local project path, testing results, placeholder inventory, and instructions for replacing content in the centralized configuration.

## 14. Explicitly excluded from this review build

- live EHR or scheduling integration;
- database, authentication, or patient portal;
- transmission or storage of appointment-request data;
- analytics or advertising pixels;
- live insurance verification or payment processing;
- individual SEO diagnosis pages;
- testimonials or patient stories;
- unconfirmed clinical specialties, policies, pricing, credentials, or response-time promises.
