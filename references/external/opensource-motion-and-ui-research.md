# Open-source Motion and UI Research

**Research status:** repository metadata, trees and selected source files inspected on 2026-12-26. This is source inspection, not proof every live demo was rendered or tested.

## 1. Animmaster motion studies
Owner page: https://github.com/Animmaster

GitHub repository search surfaced 86 public repositories for this owner query. A separately opened profile snapshot displayed a repository tab count of 90, so the search result is not a reliable account-wide total. The four-item discrepancy is unresolved: the search endpoint may omit repositories it does not index or otherwise return. Do not report 86 as the complete account inventory. The 86 surfaced repositories are the current connector-searchable working set; continue reconciling against the profile's full repository listing before calling the account audit complete. The collection spans transitions, preloaders, menus, scroll effects, 3D, shaders, galleries, sliders, hover effects and full website builds.

| Repository | Inspected material | Reusable idea | Caution |
|---|---|---|---|
| [SVG-Page-transition](https://github.com/Animmaster/SVG-Page-transition) | script.js, styles.css, tree | SVG stroke-dash wipe between route states | Prototype uses hash routing and innerHTML; do not copy routing into production |
| [LandingPage-Reveal](https://github.com/Animmaster/LandingPage-Reveal) | script.js, tree | Split text, clip-path image reveal, staggered intro | GSAP/SplitText dependency; entrance duration needs adaptation |
| [Insane-PRELOADER](https://github.com/Animmaster/Insane-PRELOADER) | script.js, style.css | Numeric counter, progress bars, geometric loader exit | Long timed sequence can block users; never fake loading |
| [cyber-menu](https://github.com/Animmaster/cyber-menu) | script.js, tree | Full-screen menu, staggered items, character shuffle | Hover/focus/touch handling needs production redesign |
| [gsap-flip-effect](https://github.com/Animmaster/gsap-flip-effect) | script.js, tree | FLIP gallery reordering | Smooth-scroll dependency should not be automatic |
| [3d-scroll-effect](https://github.com/Animmaster/3d-scroll-effect) | script.js, tree | Curved plane, canvas texture atlas, scroll-linked Three.js gallery | WebGL cost, textures, mobile fallback and native scroll need tests |
| [Dragon-Scroll-Effect](https://github.com/Animmaster/Dragon-Scroll-Effect) | tree only | Candidate scroll/image-sequence narrative | Not analysed until source/runtime review |
| [Obys-clone](https://github.com/Animmaster/Obys-clone) | tree/metadata | Large vanilla HTML/CSS/JS agency-site study | Clone assets/source not cleared for reuse |
| [Show-case-effect](https://github.com/Animmaster/Show-case-effect) | metadata/tree | Candidate showcase interaction | Targeted source inspection pending |
| [Parallax-website](https://github.com/Animmaster/Parallax-website) | metadata/tree | Candidate parallax composition | Source/runtime inspection pending |

No explicit licence surfaced in repository metadata for the selected Animmaster examples. Treat their source as inspiration and learning material only. Do not copy code, assets, fonts, images or branding into a distributable or client project without permission or a compatible licence.

## 2. pulkitxm/opus-in-motion
Repository: https://github.com/pulkitxm/opus-in-motion

Metadata describes a code-generated motion showreel. The README describes eight visual chapters. Inspected: README, src/lib/motion.ts, src/Showreel.tsx, src/scenes/Liquid.tsx, src/scenes/Orb3D.tsx and src/scenes/KineticType.tsx.

Useful systems thinking:
- One central timeline controls chapters, beat divisions and impact points.
- Shared easing, interpolation, deterministic seeded randomness and spring functions create a consistent motion grammar.
- Each chapter has a distinct visual concept and hands off to the next.
- Typography, grid, liquid, 3D, panels and particles are modular scenes.
- Remotion, SVG filters, Three.js/R3F and audio synthesis are composed deliberately.

Transfer the central motion grammar and chapter handoffs to selected website moments. Do not run a continuous showreel as a substitute for navigation/content. No explicit repository licence surfaced in repository metadata, and the default-branch tree contained no root LICENSE/LICENCE/COPYING file at inspection time. Treat the code and bundled media as inspiration only; independently author the implementation and verify rights before any source or asset reuse.

## 3. pulkitxm/claude-directory
Repository: https://github.com/pulkitxm/claude-directory

Metadata describes a large UI experiment catalogue. Its README lists 145 projects across nine categories, including landing pages, portfolios, shaders, hero sections, UI design, templates, animations/loaders and components.

Important discovery: this is not only a screenshot gallery. It has per-project source, category indexes and a compliance system for dependency licences, source integrations, icon/inline artwork provenance and third-party notices.

The root README says the root MIT licence covers contributor-owned code/documentation while third-party software/resources retain their own terms. LICENSING.md and ASSET_PROVENANCE.md explain project-level and source-level compliance. A root MIT licence is not blanket permission for every asset or integration. Verify exact item notices and source licences before reuse.

Transfer this provenance model to Cipher Depth Web: record the technique, source path, code/asset provenance, exact licence, attribution and whether the implementation is independent.



### Additional source inspection: claude-directory sticky-content-switch

Inspected the complete template index.html. The pattern combines a fixed top navigation, a sticky left text stage, a right-hand sequence of visual panels, an active progress rail driven by IntersectionObserver, and a mobile layout that removes the sticky split and presents content sequentially. This is a strong example of a page whose composition changes by viewport rather than merely shrinking. It can be adapted for product stories, services, case studies or editorial chapters. Rebuild accessibly and do not use sample artwork as brand assets.

Also inspected animations-loaders/apex-scroll-hero. It maps native scroll progress to a sticky scene and HUD using requestAnimationFrame, with a reduced-motion branch. Its continuously scheduled frame loop should be optimised to stop when idle/offscreen, and decorative HUD should not be mistaken for real telemetry.

The root LICENSE was inspected and is MIT with an explicit scope notice: it covers contributor-authorised material while third-party resources retain their own licences. A root MIT licence is not blanket permission for all included materials. A project-level THIRD_PARTY_NOTICES file was not present at one selected path; verify exact notices and provenance before reuse.


### Further Animmaster source inspections

- **Dragon-Scroll-Effect**: GSAP ScrollTrigger ties per-character SplitText reveals to each work item and uses clip-path polygons to reveal and then taper the image at the end of its scroll interval. Transfer the paired image/title choreography; avoid creating one ScrollTrigger per glyph at scale without profiling and clean teardown.
- **scroll-section-animation**: each panel's inner container rotates toward a flat state while the next section approaches; earlier panels are pinned with pinSpacing disabled. This is a layered chapter handoff pattern. It can create overlap and depth, but pinning must be checked for mobile, keyboard, reduced motion and scroll restoration.
- **floating-videos**: click-triggered media cards spawn near the pointer, rise and fade. It demonstrates playful, user-triggered media composition; production versions need bounded item counts, accessible controls, touch alternatives, media pause, reduced motion and no unsolicited sound.
- **shader-gallary**: a Three.js spiral of image tiles uses custom geometry and shaders, Lenis scroll input, velocity-based rotation and pointer parallax. Transfer the idea of a spatial image archive, not the permanent render loop or smooth-scroll dependency by default.
- **mask-image-hover**: a pointer-following circular clip-path reveals a second image layer. This is a useful image comparison/reveal mechanism; provide a non-pointer equivalent and avoid hover-only content.
- **curve-gallary**: a Three.js gallery places image planes along exported Blender curves and changes the path with buttons; camera progress follows input and focused objects scale forward. Transfer the concept of a navigable visual path only when users benefit from exploratory browsing. The source uses wheel/touch/pointer observation and a perpetual render loop, which need careful accessibility/performance adaptation.
- **Creative-Clutter**: GSAP Flip animates a collection of objects between chaos, cleanup and notebook arrangements. This demonstrates that a page's layout can be an interaction state, not just a fixed grid. Preserve readable object labels, deterministic arrangement, semantic order and mobile layout.

Licence and reuse status must be checked per repository and per asset. This research note does not claim that the repository owner granted a private permission or agreement. Public visibility, attribution and permission to copy code are distinct questions.



**Catalogue size note:** GitHub repository metadata describes claude-directory as containing 450+ experiments, while the README inspected on 2026-12-26 lists 145 projects across nine categories. Treat these counts as inconsistent/volatile metadata, not as a verified inventory total. The source tree is large and this review sampled selected projects rather than auditing every item.


### Further site-architecture studies from Animmaster

- **YourBank**: the repository root page lists distinct Home, Careers, About, Security, Login and Sign-up pages. This is a useful reminder that a financial brand site may need both public marketing/information routes and separate authentication routes. The listing page itself is a build index, not the production homepage.
- **online_shop**: the project lists Home, 404, Products and Coming Soon pages. It provides a simple example of distinct route families rather than squeezing all content into one page.
- **site-unixstudio**: source shows a long-form agency homepage with a conventional header/navigation and distinct service, studio, design/work and other sections. It demonstrates a one-page narrative with multiple content modules; it should not be mistaken for a requirement that every agency site use one route.
- **Dexter-Morgan-Portfolio**: the inspected Next.js app uses a floating navigation and composes a full-screen intro component, grid, card section, recent projects and footer in a single route. It demonstrates how a site can feel spatially layered while remaining one route. The floating nav itself does not imply a multi-page architecture.
- **Headphones**: the inspected product page is a long-form single-page commerce presentation with feature/characteristic blocks and product cards. A product showcase can be a single route when the catalogue is small, but should expand to product/category routes as discovery needs grow.

These examples reinforce the rule: route architecture follows the actual content and visitor jobs. A floating nav, multiple sections or scroll choreography does not by itself make a site multi-page; distinct visitor tasks and content entities may.

### Account-wide inventory and coverage status

- Profile snapshot observed: 90 repositories shown in the profile's repository tab.
- Connector repository search observed: 86 results for `user:Animmaster` (including a `fork:true` search, which returned the same 86).
- Difference: 4 repositories are not accounted for by the connector search result. The profile snapshot is cached/stale, so re-check the live profile count before publishing a definitive total.
- The connector's `list_repositories` action lists repositories accessible to the linked account, not arbitrary public repositories by owner; filtering it to `Animmaster` returned no rows. Do not mistake that for the owner's full list.
- Coverage labels must be explicit: `catalogued`, `tree inspected`, `source inspected`, `live visual inspected`, `executed/tested`, or `not accessible`.
- The current 86-result set is a working research set, not proof that all profile repositories have been reviewed. The tracked inventory now records 85 repositories with at least one selected source/HTML file inspected and one repository withheld from content inspection for age-suitability. All 86 search results have therefore been accounted for at least at source/HTML or tree level. Many source reviews are selective; some compiled bundles and large embedded data files received only limited inspection. The account-wide total still needs reconciliation against the full profile listing. Reconcile the four missing entries and then process the complete visible inventory in batches.

## 4. Research rules
1. Distinguish repository metadata, source inspection, live visual inspection and execution testing.
2. Record exact paths and observed mechanisms.
3. Extract principles and rebuild independently rather than cloning whole implementations.
4. Verify licences at exact source, asset and dependency level.
5. Never infer a repository licence from another repository by the same author.
6. Keep external repositories as research inputs; do not mirror code into this skill.
7. Add a technique to a playbook only with use cases, failure modes, accessibility, responsive and performance requirements.
8. Do not claim visual inspection without viewing rendered output.
9. Every reusable technique entry must include a clickable source URL, exact repository path/file where known, inspection status, licence/reuse status and a clear statement of whether code was reused or independently authored. Do not publish private comments or imply an agreement that has not been established.

## 5. Further research queue

### Animmaster — complete accessible inventory

Continue from the 86 repositories returned by connector search, while reconciling the four-profile/search discrepancy. First catalogue every surfaced repository's description, default branch, language, topics, licence metadata, root tree and asset types. Then inspect source in priority batches: complete sites and page systems; route transitions and loaders; menus and click/hover interactions; scroll choreography; SVG/Canvas/WebGL/shader work; 3D scenes and galleries; typography and cursor effects; gift/personal experiences. Do not stop at the previously sampled 18 repositories. Record every repository's coverage state and source paths so the audit is measurable. Where code or assets cannot be accessed, mark the gap rather than infer.

These repositories are cited as research references. This document does not assert a private agreement, special permission or code-reuse right. Source attribution, licence status, permission to reuse code and permission to redistribute bundled assets are separate facts and must be verified for the intended use. Keep the source link, observed mechanism, implementation provenance and asset provenance separate.

### Opus in Motion — code-generated audiovisual production

Study the project's visual chapters, timing grammar, deterministic procedural generation, scene modularity, Remotion/video composition, SVG filters, Three.js/R3F and sound-generation concepts. Translate the ideas into an independently authored media-production capability. Do not copy code or bundled media unless the exact licence and provenance permit it. See `capabilities/code-generated-audiovisual-production.md`.

### Claude Directory — ecosystem breadth

Use its category structure as a map of capabilities commonly available in Claude environments: design systems, components, animation, loaders, shaders, page templates, accessibility, content, testing and integrations. Build a capability taxonomy and orchestration/fallback rules so Cipher Depth Web can work in accounts with different skill/tool availability. Do not copy its projects, prompts, assets or code. The inspected root MIT licence covers only contributor-authorised material; third-party resources retain their own terms and notices.

Inspect representative examples for transitions/loaders, shaders, multi-page patterns, editorial and product storytelling, including exact third-party notices. Promote techniques only after source review and practical browser tests.

### Further material studies — water and tile transitions

- **water-effect** — inspected README and script.js. The shader pair evolves a pressure/velocity field from pointer input, uses its gradient to distort the underlying image and adds a specular highlight from a directional light vector. Source: https://github.com/Animmaster/water-effect/blob/main/script.js. This is the source basis for the water/refraction recipe; it is not evidence of code reuse or permission.
- **flip-effect** — inspected index.html, script.js and styles.css. A six-by-six grid of front/back image tiles rotates around an axis, with individual hover animation and a staggered all-tile flip. Source: https://github.com/Animmaster/flip-effect/blob/main/script.js. This is a tiled flip study, not the same as the maintainer-described folding-paper transition.
- **words-preloader** — inspected index.html and script.js. Animated SVG textPath elements orbit around multiple circular paths while the loader sequence runs. Source: https://github.com/Animmaster/words-preloader/blob/main/script.js. This is a reference for path-based kinetic type, not the ASCII transition described in the motion cookbook.


## 4. Additional Animmaster source inspections — December 26, 2026

The following repositories were added after inspecting their default-branch trees and primary JavaScript source. These are source-level findings, not claims that every demo was run in a browser.

| Repository and source | What the implementation does | Pattern to learn | Production notes |
|---|---|---|---|
| [Ironhill-section-rebuild](https://github.com/Animmaster/Ironhill-section-rebuild/blob/main/script.js) — `script.js` | Builds a full-screen Three.js shader plane. Scroll progress drives a noise/FBM dissolve edge; Lenis feeds ScrollTrigger, while SplitText words brighten progressively. | Scroll-progress shader dissolve paired with staged text activation. | Keep native scrolling available; cap render resolution, stop when offscreen and provide a CSS mask/fade fallback. |
| [Show-case-effect](https://github.com/Animmaster/Show-case-effect/blob/main/script.js) — `script.js` | Pins a work section for a long scroll interval, moves a card strip horizontally, draws a scroll-offset canvas dot grid and positions DOM letters along Three.js curves. | A multi-layer pinned showcase where typography travels on spatial paths while cards move laterally. | Long pin duration can feel like scroll capture; offer clear progress, mobile sequential layout and reduced-motion path. Pause the animation loop when hidden. |
| [Gabriel-Contassot-Scroll-Animation](https://github.com/Animmaster/Gabriel-Contassot-Scroll-Animation/blob/main/script.js) — `script.js` | Uses seven content sections to control a separate stack of image previews. The outgoing preview closes vertically with polygon clip-path while the next preview opens; image scale is scrubbed by scroll. | Paired outgoing/incoming image masks for chapter-to-chapter scene handoff. | Synchronise each preview with its section and preserve a non-animated image/content order for mobile and reduced motion. |
| [Scroll-Animation-WonJyou](https://github.com/Animmaster/Scroll-Animation-WonJyou/blob/main/script.js) — `script.js` | Reveals text with a CSS clip variable, moves three large service headings in opposing directions, then pins and scales the heading composition. | Typography itself becomes the scene transition and section architecture. | Keep text selectable and accessible; avoid pinning essential service content behind a decorative header. |
| [Circular-Gallery](https://github.com/Animmaster/Circular-Gallery/blob/main/script.js) — `script.js` | Places 25 cards around a ring, uses mouse proximity for card rotation/scale/offset, then rotates and scales the gallery to focus a selected card and reveal its title. | Radial collection-to-feature transition with a strong selected-item focus. | Add keyboard selection, explicit close/back control and a touch-friendly list/grid alternative. |
| [Smooth-slider](https://github.com/Animmaster/Smooth-slider/blob/main/script.js) — `script.js` | Keeps previous/current/next slides in defined positions. Polygon masks open and close, image wrappers counter-rotate, and title characters stagger during each direction change. | Three-panel directional handoff with mask geometry and coordinated title motion. | Use a single state machine; expose previous/next buttons and a labelled index; avoid timing races during rapid input. |
| [LandoNorris-Effect](https://github.com/Animmaster/LandoNorris-Effect/blob/main/script.js) — `script.js`; [shaders.js](https://github.com/Animmaster/LandoNorris-Effect/blob/main/shaders.js) | A pair of render targets stores a decaying pointer trail. A display shader uses the trail as a threshold to reveal one image through another; pointer and touch movement feed the simulation. | Fluid trail as a reveal mask between two visual states, rather than only a background distortion. | Feature-detect float render targets, cap simulation size, handle context loss, avoid preventing page scroll globally and supply a static image fallback. |
| [Blur-Slider](https://github.com/Animmaster/Blur-Slider/blob/main/script.js) — `script.js` | Configures a looping four-slide Swiper with mouse-wheel input and a 1.5-second transition speed. | Wheel-driven carousel as a simple navigation treatment. | This is a library-configured slider, not a custom page-transition system. Keep visible controls and avoid hijacking ordinary page scroll. |

### What this batch adds to the transition vocabulary

- **Noise dissolve:** a shader-generated organic edge can erase/reveal a scene in response to scroll or a controlled route timeline.
- **Spatial typography handoff:** letters can travel along curves while the image/card composition changes around them.
- **Paired mask handoff:** one visual panel closes as the next opens, giving a clear outgoing/incoming relationship.
- **Typography-as-transition:** large words can move, clip and scale to become the bridge between sections.
- **Radial focus transition:** a spatial collection can collapse attention onto one selected item, then return to the collection.
- **Three-position slider handoff:** previous/current/next panels can coordinate mask, rotation, title and counter as one state change.
- **Fluid reveal mask:** a pointer trail can act as a temporary reveal field between two images or scenes.

### Research limits and source distinction

- The current searchable owner query returns 86 repositories, while a previously observed profile snapshot showed 90. The discrepancy remains unresolved; do not call this a complete account-wide inventory.
- These findings extend source inspection, but the account-wide file audit is still in progress. A repository tree is not the same as inspecting every source file.
- The paper-folding handoff remains a separately documented user-described design direction. This batch did not establish an exact Animmaster source for that specific fold.
- The ASCII glyph-field route transition remains a Cipher Depth Web recipe based on the desired behaviour; do not attribute it to a specific Animmaster repository unless its original source is identified.
- No code-reuse permission or blanket licence is inferred from public repository access. Keep source study, independent recreation and licensed code reuse distinct.


## 5. Additional Animmaster source inspections — second batch

| Repository and source | Observed implementation | Transferable pattern | Cautions |
|---|---|---|---|
| [hero-animation](https://github.com/Animmaster/hero-animation/blob/main/script.js) — `script.js` | A numeric counter sequence gives way to staggered counter/logo text, then the overlay fades, the hero image scales into place, headline characters rise and navigation enters. | Loader-to-hero scene handoff in which multiple layers reveal in a deliberate sequence. | The counter advances randomly rather than measuring actual work. Never present it as real progress; make the intro skippable and avoid delaying access to content. |
| [Scroll-Effect](https://github.com/Animmaster/Scroll-Effect/blob/main/script.js) — `script.js` | A pinned banner scales an image container from zero to full size, expands nested mask layers, moves two intro text elements in opposite directions and progressively reveals headline words. | Layered mask expansion with split-direction typography and a pinned scene. | Four viewport-heights of pinning is a strong commitment; shorten or remove on mobile and provide a static state. |
| [Smooth-scroll-Slider](https://github.com/Animmaster/Smooth-scroll-Slider/blob/main/script.js) — `script.js` | A horizontal slider interpolates toward a wheel-controlled target position; cards scale and offset according to their distance from the viewport centre. | Depth-weighted horizontal gallery with eased movement. | The wheel listener changes the gallery position rather than ordinary document scroll. Use only in a clearly bounded scene with keyboard, touch and native-scroll alternatives. |
| [hidden-marquee](https://github.com/Animmaster/hidden-marquee/blob/main/script.js) — `script.js` | Navigation rows reveal a repeated text-and-image marquee from the pointer's entry edge; the inner strip loops horizontally. | Direction-aware hover marquee for navigation and project indexes. | The implementation is mouse-event driven; add focus-visible and touch behaviour, pause looping motion when inactive and preserve ordinary link labels. |
| [Webgl-Shaders](https://github.com/Animmaster/Webgl-Shaders/blob/main/shader-1/script.js) — `shader-1/script.js` | A canvas draws a Perlin-noise wave field; pointer movement perturbs nearby points with damped motion. | Interactive procedural wave field for an ambient scene or transition backdrop. | It is a canvas atmosphere, not a route transition by itself. Respect reduced motion, cap point count and pause when hidden. |
| [Webgl-Shaders](https://github.com/Animmaster/Webgl-Shaders/blob/main/shader-2/script.js) — `shader-2/script.js` | A custom WebGL fragment shader composes configurable gradient stops, repeated vertical blinds, spotlight falloff, optional distortion, mirror mode and noise. | Gradient-blind reveal/lighting layer that can become a branded scene wipe when progress is added. | The inspected script is a shader background effect; do not claim it already implements a route transition. Include a non-WebGL fallback. |
| [gsap-hover-effect](https://github.com/Animmaster/gsap-hover-effect/blob/main/script.js) — `script.js` | Hovering a client name creates a preview image wrapper, expands it with a polygon clip-path, fades the image in and scales it down to its natural size; the previous preview fades out. | Image-preview handoff between items using a clip-path reveal. | Hover-only interaction needs keyboard focus and touch equivalents; retain text links as the primary navigation. |
| [bounce-hover](https://github.com/Animmaster/bounce-hover/blob/main/script.js) — `script.js` | A spotlight list changes row heights and labels on hover while a set of preview cards follows the active item with elastic movement. | Elastic list-to-preview choreography. | Treat as an interaction pattern, not a page transition. Add focus/touch states and avoid excessive motion. |

The source review of [Webgl-Shaders/shader-3](https://github.com/Animmaster/Webgl-Shaders/tree/main/shader-3) began, but the file is large and the inspection captured only its initial pointer/event architecture. It is not yet promoted as a fully understood recipe. The same applies to large compiled/minified bundles: a tree entry or partial excerpt is not evidence of a complete source audit.


## 6. Additional Animmaster source inspections — third batch

| Repository and source | Observed implementation | Transferable pattern | Cautions |
|---|---|---|---|
| [hero-animation](https://github.com/Animmaster/hero-animation/blob/main/script.js) — `script.js` | A numeric counter/logo intro gives way to a coordinated hero image, headline and navigation reveal. | Loader-to-hero scene handoff. | The counter is random rather than real progress; never represent it as measured loading. |
| [Scroll-Effect](https://github.com/Animmaster/Scroll-Effect/blob/main/script.js) — `script.js` | A pinned banner scales an image from zero, expands nested mask layers, moves intro text in opposite directions and progressively reveals headline words. | Nested mask expansion with split-direction typography. | Long pin duration needs mobile and reduced-motion alternatives. |
| [Smooth-scroll-Slider](https://github.com/Animmaster/Smooth-scroll-Slider/blob/main/script.js) — `script.js` | A horizontal slider interpolates toward a wheel-controlled target; cards scale and offset according to distance from viewport centre. | Depth-weighted horizontal gallery. | The wheel listener replaces normal page scroll; scope it to a bounded scene and provide keyboard/touch controls. |
| [hidden-marquee](https://github.com/Animmaster/hidden-marquee/blob/main/script.js) — `script.js` | Navigation rows reveal repeated text-and-image marquees from the pointer's entry edge; the inner strip loops horizontally. | Direction-aware hover marquee for navigation/project indexes. | Add focus and touch behaviour, preserve ordinary link labels and pause looping motion when inactive. |
| [Webgl-Shaders/shader-1](https://github.com/Animmaster/Webgl-Shaders/blob/main/shader-1/script.js) — `script.js` | Canvas draws a Perlin-noise wave field; pointer movement perturbs nearby points with damped motion. | Interactive procedural wave atmosphere. | Atmosphere only, not a route transition by itself; cap point count and pause when hidden. |
| [Webgl-Shaders/shader-2](https://github.com/Animmaster/Webgl-Shaders/blob/main/shader-2/script.js) — `script.js` | WebGL fragment shader composes gradient stops, repeated blind-like bands, spotlight falloff, optional distortion, mirror mode and noise. | Gradient-blind/spotlight layer that could become a designed wipe when progress is added. | The inspected source is a shader background, not a complete route transition. |
| [gsap-hover-effect](https://github.com/Animmaster/gsap-hover-effect/blob/main/script.js) — `script.js` | Selecting a client name creates a preview wrapper, reveals it with polygon clip-path, fades the image in and scales it to size; prior preview fades out. | Clip-path image-preview handoff between items. | Add keyboard focus and touch equivalents; keep text links primary. |
| [bounce-hover](https://github.com/Animmaster/bounce-hover/blob/main/script.js) — `script.js` | A spotlight list changes row heights and labels while preview cards follow the active item with elastic movement. | Elastic list-to-preview choreography. | Interaction pattern, not a page transition; add focus/touch states and limit motion. |
| [Dynamic-font-weight](https://github.com/Animmaster/Dynamic-font-weight/blob/main/script.js) — `script.js` | Each character's variable-font weight, width, italic axis and optional opacity respond to the pointer's distance from the glyph. | Proximity-driven kinetic typography. | Requires a suitable variable font; keep copy readable/selectable and provide a non-pointer/static state. |
| [3D-CARDS](https://github.com/Animmaster/3D-CARDS/blob/main/script.js) — `script.js` | Six-face CSS 3D card cubes flip on hover, then tilt in response to pointer movement. | Physical card flip with post-flip parallax. | Add click/tap and keyboard state; hover must not be the only way to inspect card content. |
| [Webgl-Shader-for-BG](https://github.com/Animmaster/Webgl-Shader-for-BG/blob/main/script.js) and [shaders.js](https://github.com/Animmaster/Webgl-Shader-for-BG/blob/main/shaders.js) | Alternating render targets retain a decaying pointer-driven fluid field; a display shader turns it into coloured distortion. | Fluid motion field that can be repurposed as a transition mask or scene material. | Full-window float targets can be expensive; reduce simulation resolution, feature-detect and provide a static fallback. |
| [docs/fullpage.html](https://github.com/Animmaster/docs/blob/main/fullpage.html) — documentation page | Documents a full-screen section component with snap-style section changes, optional bullet navigation and switch effects. | Full-page section navigation with selectable transition families. | Treat as a component capability reference, not proof of a production site using it; preserve ordinary scroll and accessible section navigation. |

The large `Webgl-Shaders/shader-3/script.js` file was only partially inspected in this pass. Its pointer registry and touch listeners were visible, but its complete effect was not verified. The large `docs/js/dev/app.js` bundle was not audited end-to-end. These remain partial reviews, not full-source approvals.


## 7. Additional Animmaster source inspections — fourth batch

| Repository and source | Observed implementation | Transferable pattern | Cautions |
|---|---|---|---|
| [LeoParpeix-Scroll-Animation-](https://github.com/Animmaster/LeoParpeix-Scroll-Animation-/blob/main/script.js) — `script.js` | A Lottie-animated bee follows hand-authored horizontal and vertical keyframes tied to ScrollTrigger progress; a separate shadow changes offset, scale and opacity to reinforce height. | Scroll-controlled character journey with a coordinated secondary shadow layer. | Keep the character decorative unless it carries meaning; provide reduced-motion/static state and responsive path recalculation. |
| [Grid-Motion](https://github.com/Animmaster/Grid-Motion/blob/main/script.js) — `script.js` | Native scroll progress expands a lead image from viewport dimensions to its natural size while grid layers appear and scale in; the script explicitly skips the motion when reduced motion is preferred. | Hero-to-grid composition transformation using native scroll progress. | Recalculate dimensions on resize and ensure the final grid is understandable without animation. |
| [Image-Flock](https://github.com/Animmaster/Image-Flock/blob/main/script.js) — `script.js` | A canvas draws a drifting tiled field of images; images near a smoothed pointer focal point grow according to a distance falloff. | Cursor-revealed image field, useful as a visual archive or scene texture. | Preload a bounded image set, cap canvas resolution, pause when hidden and provide a tap/list alternative. |
| [space-bg](https://github.com/Animmaster/space-bg/blob/main/script.js) — `script.js` | A custom WebGL point-cloud shader varies particle position and size over time using per-particle random attributes and configurable spread/colour. | Procedural particle atmosphere. | This is an ambient scene, not a transition. Do not force a starfield into unrelated brand directions; provide static fallback and reduced motion. |
| [CustomWheels](https://github.com/Animmaster/CustomWheels/blob/main/src/App.js) — `src/App.js`; [Three.jsx](https://github.com/Animmaster/CustomWheels/blob/main/src/containers/Three.jsx); [Stage.jsx](https://github.com/Animmaster/CustomWheels/blob/main/src/components/Stage.jsx) | React Three Fiber keeps a product model in a persistent scene while accessible HTML selects car model and environment presets; a Suspense loader covers model readiness. | Persistent 3D product stage with environment switching and a real loading fallback. | Product geometry and materials must match the supplied product; expose controls outside the canvas and provide static product media fallback. |
| [docs/preloader.html](https://github.com/Animmaster/docs/blob/main/preloader.html) — component documentation | Documents a reusable preloader component intended to cover page preparation and reduce perceived layout jumps on media-heavy pages. | A reusable loading-state component rather than a decorative mandatory intro. | Loading UI should reflect actual readiness, never fabricate progress, and should not block content longer than necessary. |
| [docs/rippledoc.html](https://github.com/Animmaster/docs/blob/main/rippledoc.html) — component documentation | Documents click-triggered ripple feedback for buttons, cards and navigation items. | Local interaction feedback that can complement, but does not replace, a route transition. | Keep the ripple decorative and brief; preserve focus and click feedback without animation. |

The full source of `space-bg/script.js` was inspected only through its initial shader and particle setup in this pass; the rest of the runtime was not exhaustively traced. The product-scene files listed above were inspected at source level; no device/browser performance test is claimed.

## 8. Article, browser-standard and open-source project research

This section adds non-repository-source material. Findings are based on the linked documentation/article text and repository README; they are not claims that the demos were executed.

### Browser-native view transitions
**Source:** [MDN — View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API)
- Supports transitions between DOM states in single-page applications and navigation between documents in multi-page applications.
- The documentation highlights interaction, reading-position, focus and live-region announcement issues when outgoing and incoming DOM states coexist.
- Use as progressive enhancement where its lifecycle fits the router; check current browser compatibility and preserve an instant or simple CSS fallback.
- Evidence: primary platform documentation read; no browser matrix test performed here.

### Multi-page WebGL gallery with shared image movement
**Source:** [Codrops — Building a Scroll-Revealed WebGL Gallery](https://tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/)
- Describes a real multi-page home/gallery and detail-page structure, synchronising HTML image positions with Three.js planes, scroll-triggered shader reveals and movement of a selected image into a detail view.
- Transferable mechanism: a shared visual element retains identity while its bounds change between page layouts.
- Architectural lesson: routing, DOM slots, renderer lifecycle and scroll state must be coordinated; smoothness is not a reason to remove real URLs or deep links.
- Evidence: article structure and implementation explanation inspected; demo and code not independently executed.

### Persistent GPU scene and DOM slot ownership
**Source:** [Codrops — Building Persistent Page Transitions with WebGPU](https://tympanus.net/codrops/2026/06/30/building-persistent-page-transitions-with-webgpu-and-vanilla-javascript/)
- Keeps one GPU scene alive while page content changes. Image planes are linked to DOM slots through measured bounds.
- During a transition, a plane can stop following its DOM slot, animate under manual control, then attach to the destination slot.
- The keep/remove/add model is useful: shared images morph, departing images fade out, and new images appear at destination positions.
- Treat this as an advanced architecture, not a default. It carries renderer, texture memory, routing and WebGPU/WebGL fallback costs.
- Evidence: article implementation explanation inspected; no independent execution or performance test.

### Material-led section seams
**Source:** [Codrops — SeamTransitions repository](https://github.com/codrops/SeamTransitions)
- Documents eleven hero-to-content boundary treatments: ink bleed, crumbling tiles, fraying fabric, typography, contour lines, marbling, mist, kintsugi, roots, sediment and wood shavings.
- Useful because the transition is treated as a material or narrative boundary rather than a generic wipe.
- Repository page exposes an MIT licence. Verify individual files, bundled assets and dependencies before reuse.
- Evidence: repository README and licence listing inspected; source demos not executed.

### Shader-driven image transition principles
**Source:** [Codrops — WebGL Shader Techniques for Dynamic Image Transitions](https://tympanus.net/codrops/2025/01/22/webgl-shader-techniques-for-dynamic-image-transitions/)
- Explains image reveals through fragment-shader calculations, including signed-distance shapes, noise and texture blending.
- Transferable principle: model a transition as a progress field deciding which image contributes at each pixel, rather than hardcoding one wipe.
- Evidence: article overview inspected; individual code examples require deeper source verification.

### GSAP timelines driving shader uniforms
**Source:** [Codrops — How to Animate WebGL Shaders with GSAP](https://tympanus.net/codrops/2025/10/08/how-to-animate-webgl-shaders-with-gsap-ripples-reveals-and-dynamic-blur-effects/)
- Describes using a shared animation timeline to drive shader uniforms and coordinate pointer, click, drag and scroll interactions.
- Useful separation: the shader defines the visual material, while the timeline owns progress and orchestration.
- Evidence: article overview and examples inspected at text level; no independent browser execution.

### Research conclusions added to Cipher Depth Web
1. Prefer browser-native view transitions when they satisfy the interaction; do not add a heavy GPU renderer for a simple route fade.
2. Use shared-element transitions when a visitor's selected object should retain identity between index and detail views.
3. Consider persistent rendering only when multiple pages genuinely share a continuous visual world and the performance budget supports it.
4. Treat section boundaries as material-led storytelling opportunities, but do not force a visual seam on every page.
5. Keep route semantics, focus, browser history, accessibility and fallback behaviour independent of the visual technique.

## 5. Further Animmaster source inspections (26 December 2026)

These are additional source-level findings. They are not browser-executed or accessibility/performance-validated implementations.

| Repository | Exact inspected files | Observed mechanism | Production adaptation |
|---|---|---|---|
| [bounce-hover](https://github.com/Animmaster/bounce-hover) | [script.js](https://github.com/Animmaster/bounce-hover/blob/main/script.js) | Spotlight list items redistribute row height by proximity; floating preview cards follow the active item with elastic offsets and randomized rotation; labels switch with opacity/scale/blur | Add keyboard focus and touch selection; deterministic offsets; avoid hover-only discovery and layout thrash |
| [Dive-in-effect](https://github.com/Animmaster/Dive-in-effect) | [script.js](https://github.com/Animmaster/Dive-in-effect/blob/main/script.js) | Pinned scroll stage sequences image scale and polygon clip-path reveals; character-level copy flicker; final copy reveal | Shorten pin duration, make sequence content-first, provide non-pinned and reduced-motion layouts |
| [Dynamic-font-weight](https://github.com/Animmaster/Dynamic-font-weight) | [script.js](https://github.com/Animmaster/Dynamic-font-weight/blob/main/script.js) | Per-character variable-font axes respond to distance from a smoothed pointer position | Verify font axis support; static/touch/keyboard fallback; stop perpetual RAF when hidden/offscreen |
| [3D-Cars](https://github.com/Animmaster/3D-Cars) | [src/index.js](https://github.com/Animmaster/3D-Cars/blob/main/src/index.js), [src/models.js](https://github.com/Animmaster/3D-Cars/blob/main/src/models.js), [src/effects.js](https://github.com/Animmaster/3D-Cars/blob/main/src/effects.js) | R3F scene swaps GLB models through HTML select controls; per-model transform metadata; environment lightforms, contact shadows and Bloom | Normalize model metadata, lazy-load, dispose resources, profile environment/post-processing, expose accessible controls and photography fallback |
| [Particle-logo-simulation](https://github.com/Animmaster/Particle-logo-simulation) | [js/app.min.js](https://github.com/Animmaster/Particle-logo-simulation/blob/main/js/app.min.js) | Raster alpha sampling creates logo particles; pointer force displaces them; damped velocity and spring-like return restore the original shape; WebGL point buffers render particles | Bundle is minified; CPU physics is O(n) per update. Bound particle count, suspend offscreen, cap DPR and retain static logo |
| [3D-CARDS](https://github.com/Animmaster/3D-CARDS) | [script.js](https://github.com/Animmaster/3D-CARDS/blob/main/script.js) | Six-face cuboid card flips on hover, then adds pointer-derived tilt as a separate state | Provide focus/click/touch access and a flat-card fallback; don't hide essential content behind hover |
| [hero-animation](https://github.com/Animmaster/hero-animation) | [script.js](https://github.com/Animmaster/hero-animation/blob/main/script.js) | Loader/logo/hero/headline/nav choreographed in stages | The counter uses random increments and fixed delays, not real progress. Replace with readiness-gated loading or skip the loader entirely |

The current sample extends the selective source-inspection set. It still does not establish a complete audit of all files in all surfaced repositories, and no source-code reuse permission is claimed.

## 6. Technical guidance, accessibility standards and performance references

| Source | Practical contribution | Evidence and use |
|---|---|---|
| [Google Chrome: Modern Web Guidance — Motion](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-behaviors/motion.md) | Recommends CSS scroll-driven animations for non-essential scroll effects, View Transitions for complex layout changes, and compositor-friendly `opacity`/`transform`; warns that clip/mask can clip focus outlines | Official browser-engineering guidance; check current support and preserve visible focus |
| [MDN: Scroll-driven animation timelines](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations/Timelines) | Explains scroll-progress and view-progress timelines, named timelines and CSS-driven progress without a JavaScript scroll listener | Primary platform documentation; feature-detect and provide a normal-flow fallback |
| [W3C WAI: WCAG 2.2 — Animation from Interactions (2.3.3)](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions) | Non-essential motion triggered by interaction can be disabled; explains why parallax and page-flip effects need user control | Normative success criterion is Level AAA; still use reduced-motion support as a strong design baseline |
| [W3C WAI: Technique C39](https://www.w3.org/WAI/WCAG22/Techniques/css/C39) and [SCR40](https://www.w3.org/WAI/WCAG22/Techniques/client-side-script/SCR40) | CSS and JavaScript approaches for honouring `prefers-reduced-motion` | Sufficient techniques, not the only possible implementations |
| [web.dev: Understanding INP](https://web.dev/codelabs/understanding-inp) | Shows how long main-thread tasks delay input handling and the next paint | Use when profiling menus, canvas pointer fields, scroll handlers and complex transitions; measure real interactions |
| [MDN: View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) | Native same-document and cross-document transitions | Prefer a native route-state transition when it satisfies the design; retain focus/history semantics |

### Transfer rules from the technical guidance

1. Prefer native CSS scroll timelines for simple progress-linked reveals; use JavaScript only when the orchestration or runtime state genuinely needs it.
2. Animate `transform` and `opacity` where possible; profile filters, large blur, clip paths, canvas and shader effects on target devices rather than assuming GPU acceleration makes them cheap.
3. Keep focus indicators outside clipped/masked layers or draw them on an unclipped parent.
4. Treat reduced motion as a real alternate experience: preserve information and navigation, not merely reduce duration to zero while leaving hidden content hidden.
5. Profile input latency for pointer-following and particle effects. Stop loops when hidden, offscreen or inactive.
6. A standard's success criterion level must be stated accurately; a Level AAA criterion is not the same as a blanket AA conformance requirement.

## 7. Food, beverage and FMCG digital case studies

These case studies are useful for information architecture, product storytelling, audience segmentation, content systems and commerce patterns. They are secondary sources (agency/vendor or portfolio write-ups), not independent proof of claimed business outcomes and not raw implementation sources.

| Case study | Observed strategic pattern | Transferable design decision |
|---|---|---|
| [NASCO Group — food manufacturing website](https://parker-design.co.uk/case-study/food-manufacturing-website/) | West African FMCG manufacturer needs corporate authority, heritage, quality and community narrative | Separate corporate trust story from consumer product discovery; reflect local/regional scale without generic global-SaaS styling |
| [Zubrew — cold brew brand](https://zumaxdigital.com/case-studies/zubrew/) | Product identity built through expressive typography, motion, collection presentation and a clear consumer journey | A food/beverage brand can use a more immersive art direction while keeping product and conversion paths obvious |
| [MILKLAB — global plant-based beverage platform](https://www.dotthei.studio/project/milklab) | Multi-market brand ecosystem across hospitality, retail, supermarkets, campaigns and international content | Model audience routes and market-specific content; design a scalable content system, not only a hero page |
| [Heck! — FMCG Shopify redesign](https://northernartillery.com/work/heck) | Brand storytelling combined with product discovery, rich product pages and commerce | Make brand voice and variant exploration coexist with fast purchase paths |
| [No.1 Living — drinks launch](https://hatchedlondon.com/work/no-1-living-fmcg-website-design/) | Brand philosophy and education precede product reveal; film and photography carry the story | Lead with education when the category or proposition needs explanation, then connect the story to products |
| [Gehl Food & Beverage](https://www.nwsdigital.com/Stories/Client-Stories/Gehl-Food--Beverage) | Corporate B2B and consumer product audiences were split into separate sites | Separate domains or journeys when audiences have different tasks, language and brand expectations |
| [OREO personalised digital flagship](https://www.vendry.io/case-study/oreo-launches-personalized-digital-flagship-with-magento-powered-ecommerce-and-record-sales-236505) | Brand storytelling and commerce combined with product personalisation and gifting | Add customisation only where it creates real product value; show a live preview and a clear purchase path |
| [Mars brand experience platform (Cognizant case study PDF)](https://www.cognizant.com/en_us/case-studies/documents/experiences-platform-revolutionizes-mars-brand-promotion.pdf) | Shared platform supports many brand campaign sites, governance, accessibility and rapid deployment | Use reusable content and technical foundations while allowing each brand to retain its own identity |

Do not turn these cases into a single FMCG template. Choose between corporate manufacturer, consumer brand, product catalogue, DTC commerce, education-led launch, recipe/content platform, campaign hub and multi-market ecosystem according to the actual brief. Vendor-reported conversion or growth metrics are not independently validated here and must not be repeated as guaranteed outcomes.
 

## 8. Cross-device animation benchmark and web sustainability guidance

### Cross-device and cross-OS benchmark of modern web animation systems

**Paper:** [A Cross-Device and Cross-OS Benchmark of Modern Web Animation Systems](https://www.mdpi.com/2313-433X/12/1/45), *Journal of Imaging*, 15 January 2026, DOI: 10.3390/jimaging12010045.

The study compares eight web rendering approaches across desktop and mobile platforms, varying animation complexity and object counts. It measures frame rate, CPU use and GPU memory. Its reported results show DOM-based methods remaining stable at lower object counts but degrading as complexity rises; Canvas extends practical scale, while WebGL handles the largest tested scenes most consistently. The authors explicitly describe the workload as a stress-oriented benchmark, not a representative average UI workload. It also notes that canvas pixels do not inherently expose semantic content to assistive technology.

**How to use this evidence**
- Do not convert the paper's tested object counts into universal thresholds. Device, browser, shader complexity, blending, image size, memory and scene structure all matter.
- Use semantic HTML for meaningful text, controls, labels and navigation. Canvas/WebGL should render visual layers, not replace the accessible content model.
- Select DOM/SVG for small semantic interfaces and precise vector artwork; Canvas for larger decorative particle/image fields; WebGL for genuinely complex spatial scenes or shader-driven visuals.
- Benchmark on the actual target devices and browsers, including a lower-powered mobile device. Record frame rate, CPU/GPU/memory where available, interaction latency, load time and thermal/battery behaviour.
- Reduce complexity before adding rendering technology: fewer particles, less overdraw, smaller textures, capped DPR, fewer simultaneous effects and visibility-based suspension.
- Keep a static or reduced-cost fallback for unsupported or constrained devices.

### W3C Web Sustainability Guidelines (2026)

**Primary source:** [W3C Web Sustainability Guidelines](https://www.w3.org/TR/2026/DNOTE-web-sustainability-guidelines-20261208/), published December 2026.

The guidance treats animation as a purposeful design decision: use it when it supports understanding or actions, limit frequency and resource cost, give users control over moving content, and prefer efficient native platform capabilities when they meet the need.

**Transfer into Cipher Depth Web**
1. Every persistent or repeating animation needs a user-experience reason, bounded replay/iteration or a clear stop condition.
2. Avoid shipping decorative motion that competes with content or consumes resources without improving comprehension, feedback or brand meaning.
3. Prefer browser-native animation when it achieves the same result with less main-thread work.
4. Include a control for meaningful continuous motion, and respect reduced-motion preferences.
5. Evaluate page weight, image/video dimensions, texture resolution, CPU/GPU load and battery impact as part of visual quality—not as a later engineering concern.

### Evidence boundary

The benchmark is a peer-reviewed technical study with a stress-test methodology; its findings inform renderer selection but do not establish universal performance limits. The W3C sustainability document is a standards-track draft note, not a normative WCAG success criterion. Keep these evidence types distinct.
