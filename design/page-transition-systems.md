# Page and Section Transition Systems

## Principle
Transitions are part of the site's navigation language, not decoration applied to every click. They may preserve orientation, communicate continuity, signal a chapter change, create anticipation, reveal hierarchy or make a brand memorable. A site can be excellent with instant transitions.

## 1. Classify movement
- **Route transitions:** movement between distinct URLs/routes: crossfade, directional slide, shared-element morph, branded colour/surface wipe, SVG stroke/mask, split-panel curtain, image curtain or chapter interstitial.
- **Section transitions:** pinned chapter handoff, overlapping panels, clip-path reveal, horizontal/vertical narrative track, sticky media with changing text, parallax depth or scroll-linked image/type transformation.
- **Component transitions:** menu, accordion, product variant, gallery filter or details reveal.
- **Intro / preloader:** an intro is a deliberate brand moment; a preloader is truthful loading feedback for pending work; a first-visit reveal progressively exposes usable content. These are not interchangeable.

## 2. Pattern selection
| Pattern | Best use | Risks |
|---|---|---|
| Instant | Utility, finance, dense content | Use when speed and clarity win |
| Crossfade | Quiet route change, image-heavy content | Avoid long delays |
| Directional slide | Related pages, steps | Direction must match hierarchy/history |
| Shared-element morph | Product card to detail, gallery to case study | Needs stable identity and fallback |
| SVG stroke/shape wipe | Branded chapter change | Keep brief; preserve focus and route semantics |
| Clip-path/mask reveal | Image/editorial reveal | Check GPU cost and mobile support |
| Split-panel curtain | Distinct chapters/routes | Avoid repetitive overuse |
| Staggered typography | Titles and selected hero content | Do not delay essential reading |
| Pinned scroll scene | Narrative/product explanation | Do not hijack scroll; offer static path |
| Flip/reorder | Gallery/collection changes | Preserve semantic order and announce state |

## 3. Transition contract
For every transition define trigger, affected elements, start/intermediate/end states, duration/easing, route/history timing, input locking, loading/error fallback, focus placement, screen-reader announcement, reduced-motion equivalent, touch/low-power behaviour, cancellation and interruption handling.

Never leave a blank screen, permanently locked interface or inaccessible overlay.

## 4. Timing guidance
Starting ranges: micro-feedback 100–200 ms; local state/overlay 160–320 ms; route handoff 200–500 ms. Expressive intros should be only as long as their story justifies, with a skip/immediate path. These are starting points, not laws. Test on lower-powered mobile hardware.

## 5. Engineering requirements
- Prefer native browser navigation and framework/router transitions.
- Preserve real anchors, URLs, browser history, direct route load and refresh.
- Never replace a functioning multi-page application with a faux router for visual effect.
- Avoid hash-only routing except for deliberately small prototypes.
- Handle back/forward, rapid clicks and interrupted transitions.
- Keep overlays outside stacking contexts that clip them.
- Respect prefers-reduced-motion and provide a genuinely equivalent low-motion experience.
- Manage focus and background interaction when modal menus open.
- Do not rely on hover; provide touch and keyboard equivalents.
- Keep essential content available if animation libraries fail.

## 6. ASCII and preloader rules
ASCII progress, terminal status or typewriter can express an authentic technical/editorial brand. Keep it short, semantic and skippable. Progress must reflect real progress or be clearly decorative; never fake a long wait. Do not replay on every route. Respect reduced motion, save-data and low-power contexts. Avoid blocking assistive technology or causing layout shift.

## 7. Test matrix
Test first load, deep links, refresh, internal navigation, rapid clicks, back/forward, slow network, failed assets, reduced motion, keyboard, screen reader announcements, touch, narrow screens, low-power devices, focus, scroll restoration and no-animation fallback.

Related: architecture/website-information-architecture-and-navigation.md; capabilities/motion-systems.md; tests/release-validation.md.