# Small motion refinement

Requested October 17, 2026. Keep the approved premium green/ivory design, layout, copy, supplied portrait, and services unchanged. Make the existing photographic living-room scene noticeably animated, without a redesign.

## Implementation

- The room camera's main drift changes from 0.22 to 0.65 radians per second: about 29 seconds to about 10 seconds per cycle. Slight room translation, depth, and foreground-leaf motion make it visible without pointer input, including on phones.
- Active animation time stops while paused, offscreen, or in a background tab. Preserve the existing low-power renderer, 30fps cap, dynamic Three.js import, and photograph fallback. A bounded CSS camera drift is the fallback when WebGL is unavailable.
- Adapt 21st.dev's Animated Group by ibelick for staggered hero, audience, service, and resource entrances.
- Adapt 21st.dev's Parallax Image by pulkitxm for the approach photographs. Scroll updates are passive and coalesced into animation frames; movement stays within its overscan area.
- Honor reduced-motion and data-saving settings. Disable continuous effects and show all content immediately when motion is reduced. Keep the hero's Pause/Play control for other visitors.
- Retain source and public MIT notices and component links. Do not reuse marketplace demo media.

## Connection and privacy

The requested 21st.dev server is registered in Codex with an environment-variable reference. The supplied credential is kept outside project source, browser code, builds, and Vercel. The MCP was authenticated and used to search and retrieve two components within the free allowance. No plan purchase, hosted AI generation, or 21st runtime visitor integration was enabled.

The desktop-session environment must be refreshed after a macOS sign-out or restart. Relaunch Codex if the newly registered server is not yet visible. Never commit an API key into this project.

## Validation and rollback

Regression coverage includes reduced-motion control semantics, the existing content/routes tests, responsive widths down to 320px, desktop/mobile motion and navigation checks, and Sites Worker tests. Actual device battery use and Safari rendering require separate device testing.

The pre-update source is commit `94c622366379c4d40c0a9d0abfcb066742ee6072`. Its complete Git history is preserved in `/Users/macbook/Documents/Bozarha-Website-Backups/website-before-motion-2026-10-17.bundle`. Prior backups remain unchanged. The earlier Vercel deployment is `https://ozarha-behavioral-health-cbfbdnbgl-pubbrons-projects.vercel.app`.

Unrelated SEO, contact form delivery, email account settings, content edits, and dependency upgrades are outside this change. Production dependency audit reported no advisories; two existing development-only dependency advisories remain for a separately scoped maintenance update.
