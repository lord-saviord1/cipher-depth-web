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

The maintainer has explicitly authorised independent recreation of techniques from this friend's public repositories, but not verbatim copying. This permission applies to studying and rebuilding the underlying ideas in original Cipher Depth Web implementations. It does not automatically grant rights to redistribute source files, artwork, fonts, images, video, audio, trademarks or third-party dependencies. Keep the source link, observed mechanism, original implementation notes, independent implementation plan and asset provenance separate.

### Opus in Motion — code-generated audiovisual production

Study the project's visual chapters, timing grammar, deterministic procedural generation, scene modularity, Remotion/video composition, SVG filters, Three.js/R3F and sound-generation concepts. Translate the ideas into an independently authored media-production capability. Do not copy code or bundled media unless the exact licence and provenance permit it. See `capabilities/code-generated-audiovisual-production.md`.

### Claude Directory — ecosystem breadth

Use its category structure as a map of capabilities commonly available in Claude environments: design systems, components, animation, loaders, shaders, page templates, accessibility, content, testing and integrations. Build a capability taxonomy and orchestration/fallback rules so Cipher Depth Web can work in accounts with different skill/tool availability. Do not copy its projects, prompts, assets or code. The inspected root MIT licence covers only contributor-authorised material; third-party resources retain their own terms and notices.

Inspect representative examples for transitions/loaders, shaders, multi-page patterns, editorial and product storytelling, including exact third-party notices. Promote techniques only after source review and practical browser tests.

### Further material studies — water and tile transitions

- **water-effect** — inspected README and script.js. The shader pair evolves a pressure/velocity field from pointer input, uses its gradient to distort the underlying image and adds a specular highlight from a directional light vector. Source: https://github.com/Animmaster/water-effect/blob/main/script.js. This is the source basis for the water/refraction recipe; it is not evidence of code reuse or permission.
- **flip-effect** — inspected index.html, script.js and styles.css. A six-by-six grid of front/back image tiles rotates around an axis, with individual hover animation and a staggered all-tile flip. Source: https://github.com/Animmaster/flip-effect/blob/main/script.js. This is a tiled flip study, not the same as the maintainer-described folding-paper transition.
- **words-preloader** — inspected index.html and script.js. Animated SVG textPath elements orbit around multiple circular paths while the loader sequence runs. Source: https://github.com/Animmaster/words-preloader/blob/main/script.js. This is a reference for path-based kinetic type, not the ASCII transition described in the motion cookbook.
