# External Reference Library

A reference is useful only when its mechanism, evidence and limits are recorded. Read the individual file before applying it. A name in the index is not permission to copy its identity or a claim that its current page was visually inspected.

| Reference | Useful study | Evidence status |
|---|---|---|
| [Active Theory](active-theory.md) | Immersive environments, WebGL portfolio, central content focal point and direct navigation | Historically documented by studio interviews and awards; current homepage text was JS-gated |
| [WeWork](wework.md) | Service discovery, audience segmentation, trust proof and multi-offer navigation | Current homepage content structure inspected; visual/mobile screenshot inspection not performed |
| [&Walsh](and-walsh.md) | Concept-led identity, typographic motif and flexible brand systems | Official portfolio and case study reviewed |
| [MSCHF](mschf.md) | Conceptual drops, format-as-storytelling and independent campaign worlds | Official project archive reviewed; microsites not all inspected |
| [Wild Plus](wild-plus.md) | User-selected creative reference | Pending visual inspection; no mechanism claims |
| [Open-source motion and UI research](opensource-motion-and-ui-research.md) | Source-inspected transitions, loaders, menus, scroll scenes, shader experiments, FLIP layouts and complete-site patterns | Selected source files inspected; runtime/browser validation remains separate |
| [Motion accessibility audit](../../design/motion-accessibility-audit.md) | Reduced-motion, readable resting states, focus, controls, runtime budgets and manual validation | Checklist informed by source-inspected MIT-licensed audit project; heuristic limits documented |
| [Code-generated audiovisual production](../../capabilities/code-generated-audiovisual-production.md) | Original procedural scenes, code-composed video, optional synthesized sound and media fallbacks | Capability design documented; tool/runtime execution and rendered output tests pending |
| [Divyashrma18 visual systems](divyashrma18-visual-systems.md) | Procedural environments, point-cloud geometry, deformable WebGPU materials, frame-sequence narratives, product transitions and camera processing | Selected public source files inspected; no browser/render/performance validation; licences not verified |
| [Procedural audio and audiovisual systems](procedural-audio-systems.md) | Web Audio synthesis, deterministic composition, offline export, shared timelines and audio-reactive visual systems | Selected source files and project trees inspected; no independent listening/render tests; licences noted where verified |

## Technical articles and platform documentation

| Source | What it contributes | Evidence status |
|---|---|---|
| [MDN: View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) | Browser-native same-document and cross-document view transitions; highlights lifecycle and accessibility concerns when old/new DOM states coexist | Primary platform documentation reviewed; check current browser compatibility before implementation |
| [Codrops: Scroll-Revealed WebGL Gallery](https://tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/) | Multi-page gallery, DOM/WebGL alignment, scroll shader reveals and shared-image movement into detail routes | Article structure and implementation explanation inspected; code/demo not independently executed |
| [Codrops: Persistent Page Transitions with WebGPU](https://tympanus.net/codrops/2026/06/30/building-persistent-page-transitions-with-webgpu-and-vanilla-javascript/) | Persistent GPU scene, DOM tracking slots and keep/remove/add image-plane handoff model | Article source inspected; implementation not independently executed; WebGPU support must be feature-detected |
| [Codrops: Seam Transitions](https://github.com/codrops/SeamTransitions) | Eleven material-led hero-to-content seams: ink, crumbling tiles, fraying fabric, type, contour, marbling, mist, kintsugi, roots, sediment and wood shavings | Public repository README and MIT licence inspected; source/demo execution not performed |
| [Codrops: WebGL Shader Techniques for Dynamic Image Transitions](https://tympanus.net/codrops/2025/01/22/webgl-shader-techniques-for-dynamic-image-transitions/) | Signed-distance shapes, noise patterns, texture blending and shader reveal principles | Article overview inspected; individual shader examples require source-level verification |
| [Codrops: GSAP Shader Ripples and Reveals](https://tympanus.net/codrops/2025/10/08/how-to-animate-webgl-shaders-with-gsap-ripples-reveals-and-dynamic-blur-effects/) | Synchronising shader uniforms with GSAP timelines; click/drag/touch ripple and reveal interactions | Article overview inspected; implementation and browser compatibility not independently tested |

## Research protocol

1. Capture the page at desktop and mobile sizes where visual inspection is available.
2. Scroll the complete page and inspect meaningful interactions.
3. Read raw source or implementation files when the mechanism matters.
4. For APIs, use current primary documentation and verify browser compatibility.
5. Record observed visual mechanisms separately from implementation hypotheses.
6. Explain what to borrow, how to adapt it and when not to use it.
7. Record the date and confidence; re-check stale references before relying on them.

- [Source attribution and provenance](../source-attribution-and-provenance.md) — required source links, exact file paths, evidence levels, licence status and code-reuse status.
- [Knowledge ingestion and curation](../../core/knowledge-ingestion-and-curation.md) — source intake, evidence grading and promotion into reusable capability.

| [Google Chrome: Modern Web Guidance — Motion](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-behaviors/motion.md) | Native scroll timelines, View Transitions, compositor-friendly motion and focus-outline caveats | Official engineering guidance reviewed; browser support and actual implementation still require checks |
| [W3C WAI: WCAG 2.2 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions) | User control for non-essential interaction-triggered motion | Primary accessibility guidance; Level AAA criterion |
| [MDN: Scroll-driven animation timelines](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations/Timelines) | CSS scroll and view progress timelines | Primary platform documentation reviewed |
| [web.dev: Understanding INP](https://web.dev/codelabs/understanding-inp) | Main-thread work and input responsiveness | Google web performance learning material reviewed |
| [Food, beverage and FMCG case studies](opensource-motion-and-ui-research.md#7-food-beverage-and-fmcg-digital-case-studies) | NASCO, Zubrew, MILKLAB, Heck!, No.1 Living, Gehl, OREO and Mars examples | Secondary case studies; use qualitative patterns, not unverified outcome claims |

| [A Cross-Device and Cross-OS Benchmark of Modern Web Animation Systems (2026)](https://www.mdpi.com/2313-433X/12/1/45) | Cross-device comparison of DOM, CSS, SVG, Canvas, JavaScript and WebGL rendering costs | Peer-reviewed stress-test benchmark; use comparatively, not as universal object-count thresholds |
| [W3C Web Sustainability Guidelines (December 2026 draft note)](https://www.w3.org/TR/2026/DNOTE-web-sustainability-guidelines-20261208/) | Purposeful motion, resource efficiency, user control and native capabilities | Standards-track draft note; not a normative WCAG success criterion |
