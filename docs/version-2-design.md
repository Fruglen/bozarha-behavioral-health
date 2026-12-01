# Bozarha website version 2

Client direction: a welcoming modern living space, natural greenery, dimensional motion, smaller headings, a quiet provider profile, and a mobile-first experience. Exact approved practice spelling: Bozarha Behavioral Health, LLC.

## Rollback

Version 1.0 is the source at `3e6ed83074b745efba74822b569cf2fc1622e14f`, tagged `website-v1.0` and preserved in a verified complete Git bundle at `/Users/macbook/Documents/Bozarha-Website-Backups/website-v1.0.bundle`. The original checkout is untouched. Full restoration instructions are in that backup folder.

Sites saved version 7: `appgprj_6a9f3cebba488191820624a88cf690dc~appgver_1c4901b305fc8191b8333f79536c1523`.

Vercel Ready production version 1.0: https://ozarha-behavioral-health-7s9ls2yhn-pubbrons-projects.vercel.app

## Logo research and original mark

Five original official assets were downloaded for comparison outside this checkout: Talkiatry, Mindful Care, SOL Mental Health, LifeStance Health, and PrairieCare. Provenance, checksums, and analysis: `/Users/macbook/Documents/Bozarha-v2-research/research-notes.md`. Competitor assets are research only and are not included in the website.

Sources: https://www.talkiatry.com/ | https://www.mindful.care/ | https://www.solmentalhealth.com/ | https://lifestance.com/ | https://prairie-care.com/

The Bozarha symbol is original open-B geometry with a quiet horizontal threshold, a forest background, and a warm serif wordmark. It borrows general principles of simplicity, legibility, and soft corners, without copying competitors’ identifiable symbols.

Hospitality references: https://www.aman.com/ and https://www.ourhabitas.com/. Their photography, restrained media motion, and compact booking controls informed the layout. No claim is made that those sites use interactive WebGL.

## Assets

Two original assets were generated using the built-in image generator: a realistic modern living room and a transparent olive branch. Optimized website files: `src/assets/images/living-space-v2.webp` and `src/assets/images/olive-branch-v2.webp`. Originals and exact prompts: `/Users/macbook/Documents/bozarha-v2-generated-assets.a40dDH/asset-prompts-and-validation.md`.

The interior represents a visual atmosphere, not a photograph of the actual Largo office. The supplied replacement provider portrait, `WhatsApp Image 2026-09-27 at 08.42.17.jpeg`, is optimized at `src/assets/images/dr-aruvie-2026-09.webp` and used on Home and About. Her face is not retouched. The photo is fitted within the existing small frames using CSS, keeping its white side margins outside the visible frame. The previous portrait remains preserved for rollback.

## Animation and mobile behavior

The hero uses genuine Three.js layered textured planes with a perspective camera. It loads after the readable image and text, caps rendering resolution and frame rate, stops when off screen or the browser is hidden, and disposes GPU resources on navigation. Failed or unavailable WebGL retains the static photograph. Reduced-motion and data-saving preferences avoid the WebGL enhancement. A visible pause control stops continuous hero motion. Floating labels use shallow motion; essential copy and controls remain stationary.

References: https://threejs.org/docs/pages/WebGLRenderer.html | https://threejs.org/docs/pages/TextureLoader.html | https://www.w3.org/WAI/WCAG21/Understanding/pause-stop-hide.html

## Content and pending information

All ten client-provided conditions are visible with short explanatory paragraphs. General symptom descriptions were checked against the NIMH health-topic overview: https://www.nimh.nih.gov/health/topics. These do not promise outcomes or introduce additional treatment services.

The supplied revised biography, philosophy, and mission are on About. The Approach page uses only the requested three principles. Services and Your Visit use the requested lead copy. Contact, Resources, and FAQ are functional routes. Resources contains three original preparation articles for client review, without invented provider bylines or publication dates.

Confirmed contact details: telephone 240-902-7831, extension 100; corrected fax 240-902-7832; public email info@bozarhabehavioralhealth.com. Phone and email links are available on Contact, in the footer, and by phone on the appointment page. RingRx and Google Workspace are provider information only and are not shown as public contact details.

Hours, insurance, fees, policies, and secure online scheduling details remain unconfirmed. The form remains a clearly disclosed preview that transmits and stores nothing. Visitors can call the confirmed telephone number to schedule; a secure scheduling link can be added when provided. Existing emergency support links remain available.
