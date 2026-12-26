# Open-source Motion and UI Research

**Research status:** repository metadata, trees and selected source files inspected on 2026-12-26. This is source inspection, not proof every live demo was rendered or tested.

## 1. Animmaster motion studies
Owner page: https://github.com/Animmaster

GitHub repository search returned 86 public repositories at research time. The collection spans transitions, preloaders, menus, scroll effects, 3D, shaders, galleries, sliders, hover effects and full website builds.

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

Transfer the central motion grammar and chapter handoffs to selected website moments. Do not run a continuous showreel as a substitute for navigation/content. No explicit repository licence surfaced in metadata during inspection; do not copy code/assets without permission or licence verification.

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

All selected Animmaster repositories still have no declared repository licence surfaced in metadata. Treat them as inspiration only until the owner provides terms or a compatible licence is verified.



**Catalogue size note:** GitHub repository metadata describes claude-directory as containing 450+ experiments, while the README inspected on 2026-12-26 lists 145 projects across nine categories. Treat these counts as inconsistent/volatile metadata, not as a verified inventory total. The source tree is large and this review sampled selected projects rather than auditing every item.


### Further site-architecture studies from Animmaster

- **YourBank**: the repository root page lists distinct Home, Careers, About, Security, Login and Sign-up pages. This is a useful reminder that a financial brand site may need both public marketing/information routes and separate authentication routes. The listing page itself is a build index, not the production homepage.
- **online_shop**: the project lists Home, 404, Products and Coming Soon pages. It provides a simple example of distinct route families rather than squeezing all content into one page.
- **site-unixstudio**: source shows a long-form agency homepage with a conventional header/navigation and distinct service, studio, design/work and other sections. It demonstrates a one-page narrative with multiple content modules; it should not be mistaken for a requirement that every agency site use one route.
- **Dexter-Morgan-Portfolio**: the inspected Next.js app uses a floating navigation and composes a full-screen intro component, grid, card section, recent projects and footer in a single route. It demonstrates how a site can feel spatially layered while remaining one route. The floating nav itself does not imply a multi-page architecture.
- **Headphones**: the inspected product page is a long-form single-page commerce presentation with feature/characteristic blocks and product cards. A product showcase can be a single route when the catalogue is small, but should expand to product/category routes as discovery needs grow.

These examples reinforce the rule: route architecture follows the actual content and visitor jobs. A floating nav, multiple sections or scroll choreography does not by itself make a site multi-page; distinct visitor tasks and content entities may.

## 4. Research rules
1. Distinguish repository metadata, source inspection, live visual inspection and execution testing.
2. Record exact paths and observed mechanisms.
3. Extract principles and rebuild independently rather than cloning whole implementations.
4. Verify licences at exact source, asset and dependency level.
5. Never infer a repository licence from another repository by the same author.
6. Keep external repositories as research inputs; do not mirror code into this skill.
7. Add a technique to a playbook only with use cases, failure modes, accessibility, responsive and performance requirements.
8. Do not claim visual inspection without viewing rendered output.

## 5. Further research queue
Inspect additional Animmaster repositories by mechanism: Dragon-Scroll-Effect, scroll-section-animation, floating-videos, shader-gallary, Webgl-Shaders, Particle-logo-simulation, mask-image-hover, curve-gallary and Creative-Clutter. Inspect representative claude-directory examples for transitions/loaders, shaders, multi-page patterns, editorial and product storytelling, including exact third-party notices. Review Opus timeline, chapter boundaries, grain/HUD and sound generation only as needed for web transfer. Promote techniques only after source review and practical browser tests.