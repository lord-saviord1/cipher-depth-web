# Motion Pattern Cookbook

Adapt each recipe to the project's stack and actual runtime. These are not defaults.

## 1. SVG stroke wipe between real routes
A path draws across the viewport, expands into a mask, then retracts to reveal the destination.
- Good for creative portfolios, campaign microsites and chapter-based storytelling.
- Avoid for checkout, banking tasks, high-frequency navigation and low-power contexts.
- Use the actual router. Run a short outgoing timeline, update route at a controlled handoff, reveal destination and move focus to its heading. Handle back/forward, rapid input, loading failure and cancellation. Under reduced motion, navigate immediately or use a short fade.
- Reference: https://github.com/Animmaster/SVG-Page-transition. Inspected source uses GSAP stroke-dash timelines and a hash-based route switch. The latter is a prototype mechanism, not production router guidance.

## 2. Staggered image/text reveal
Image panels uncover while split lines or characters settle into the page.
- Good for one-off campaign entrances, creative studio homepages and editorial title sequences.
- Preload only critical hero media. Keep content in the DOM and meaningful to assistive technology. Animate visual wrappers, make the intro skippable, do not replay on every route and skip immediately for reduced motion. Avoid fake percentage progress.
- Reference: https://github.com/Animmaster/LandingPage-Reveal. Inspected script uses GSAP, SplitText, clip-path reveals and staggered text.

## 3. ASCII / terminal intro
A small character-based brand mark, status readout or terminal-like reveal.
- Good for developer tools, technical portfolios and brands with an authentic terminal metaphor.
- Keep it legible and brief; provide semantic text; use a short timeline; do not pretend decorative characters represent real network/system activity; add skip and reduced-motion paths.

## 4. Full-screen menu with typographic interaction
A full-screen or side-panel navigation with staggered links and contextual labels.
- Use a real button with expanded state and controlled menu relationship. Move focus into the menu, close on Escape, restore focus, manage background interaction, support keyboard and touch. Animate wrappers without destroying accessible link text.
- Reference: https://github.com/Animmaster/cyber-menu. Inspected script demonstrates staggered menu entry, SplitType segmentation and character shuffle on hover. Rebuild with robust focus/touch behaviour.

## 5. FLIP gallery reorder
Capture First and Last layout states, Invert the positional delta, then Play the transition.
- Good for portfolios, collections and visual archives.
- Preserve stable item identity and semantic order; respect reduced motion; announce filter/sort result changes; recompute scroll measurements.
- Reference: https://github.com/Animmaster/gsap-flip-effect. Source captures layout state, toggles classes and animates the new layout with GSAP Flip.

## 6. Curved 3D scroll gallery
A vertical image sequence sits on a curved plane, with camera movement linked to scroll.
- Good for image-led campaigns and art portfolios.
- Build semantic DOM gallery first. Treat 3D as enhancement, cap device pixel ratio, lazy-load textures and provide static/mobile fallback. Do not hijack wheel/touch scroll.
- Reference: https://github.com/Animmaster/3d-scroll-effect. Inspected source creates a subdivided curved plane, canvas texture atlas and Three.js scene.

## 7. Beat-synchronised visual chapter system
A sequence of visual chapters uses one timing grid, reusable easing, deterministic randomness and controlled handoffs.
- Good for campaign films, launch microsites and motion-led portfolios.
- Centralise timing/tokens/easing and chapter boundaries; give each chapter a purpose; isolate expensive scenes. For ordinary sites, adapt only selected moments rather than running a continuous film.
- Reference: https://github.com/pulkitxm/opus-in-motion. Source inspection shows Remotion chapters, shared beat/easing helpers, SVG effects and a Three.js/R3F scene.

## 8. Shader/liquid/particle atmosphere
Procedural motion such as liquid merging, particle convergence, grain or flowing fields.
- Good for expressive hero backgrounds and short transition interludes.
- Establish a static CSS/SVG fallback; cap resolution and particle count; pause offscreen; protect text contrast; provide reduced-motion/no-WebGL paths. Core navigation must not depend on pointer input.

## 9. Shared-element product transition
A product image/card appears to travel from a collection into its detail page.
- Good for commerce, product showcases and image archives.
- Use stable product identity and router-supported transitions. Preserve focus and heading; handle missing media, direct links and browser history; never delay purchase controls.

## 10. Persistent shell with page-specific motion
Global navigation remains stable while route content uses restrained transitions appropriate to its page family.
- Keep global navigation outside the route transition container. Give the route region a stable layout and accessible heading. Keep sibling transitions consistent while allowing a special campaign/detail page a unique entrance. Maintain accurate active route and breadcrumbs.

A recipe is accepted only after implementation in the target stack and tests for reduced motion, keyboard, touch, history, responsive layout and failure fallback. Source inspection alone is not production validation.

## 11. Pointer-following project preview

A single image stage follows the pointer while the active project changes the visible thumbnail. Use for an editorial work index where visual preview helps selection.
- Keep one preview layer rather than creating a new image node for every pointer event.
- Use pointer events and quick interpolation; hide the stage when leaving the index.
- Give each project link a focus state that updates the same preview; on touch, use tap or a persistent adjacent preview.
- Keep project names and descriptions visible without hover.
- Source study: [Animmaster/portfolio-hover-effect](https://github.com/Animmaster/portfolio-hover-effect), `script.js`.

## 12. Radial collection-to-detail transition

A ring of selectable image cards rotates and scales to focus the selected item, then reveals its title/detail state.
- Keep the collection as semantic links or buttons with stable IDs.
- Provide a clear close/back control and restore the selected item when returning.
- Use a mobile list or compact carousel when a full radial scene is cramped.
- Avoid blocking direct links and browser history.
- Source study: [Animmaster/Circular-Gallery](https://github.com/Animmaster/Circular-Gallery), `script.js`.

## 13. Clip-mask directional slider

Previous, active and next panels move between defined positions; image wrappers counter-rotate while a polygon mask expands or contracts and title characters stagger.
- Keep navigation available as real previous/next controls and a labelled slide index.
- Use one timeline/state machine so counters, title and image cannot drift out of sync.
- Avoid timer-only completion and guard against rapid repeated input.
- Source study: [Animmaster/Smooth-slider](https://github.com/Animmaster/Smooth-slider), `script.js`.

## 14. Canvas image-flock reveal

A tiled image field drifts slowly while a local spotlight reveals or enlarges images near the pointer.
- Use a bounded image set, progressive loading and a capped canvas pixel ratio.
- Add a tap-to-reveal interaction or static grid for touch and keyboard.
- Pause when hidden/offscreen; avoid permanent work when no user is interacting.
- Source study: [Animmaster/Image-Flock](https://github.com/Animmaster/Image-Flock), `script.js`.

## 15. Fluid pointer field

A ping-pong render-target simulation stores pointer-driven velocity/pressure; a display shader maps the field into a liquid, colour or distortion treatment.
- Treat float render-target support as optional; feature-detect it.
- Cap simulation resolution separately from display resolution.
- Use previous/current pointer positions for a velocity vector, with bounded brush size and decay.
- Stop or reduce work when idle/offscreen and handle WebGL context loss.
- Keep text, controls and navigation outside the shader.
- Provide a static CSS/SVG background fallback.
- Source studies: [Animmaster/water-effect](https://github.com/Animmaster/water-effect), `script.js`; [Animmaster/Webgl-Shader-for-BG](https://github.com/Animmaster/Webgl-Shader-for-BG), `script.js` and `shaders.js`.

## 16. Scroll-led image-to-grid reveal

A lead image changes from full-viewport composition into a layered grid as native scroll progress advances.
- Use native scroll-linked progress where supported and provide a static final layout otherwise.
- Keep the page scroll natural; do not hijack the wheel.
- Check reduced motion and recompute dimensions on viewport changes.
- Source study: [Animmaster/Grid-Motion](https://github.com/Animmaster/Grid-Motion), `script.js`.

## 17. Pinned multi-image chapter

A long-form section pins a stage while image layers scale and reveal through clip-path masks across scroll progress.
- Break long scenes into shorter sections and ensure anchor navigation can reach content directly.
- Provide a normal stacked mobile layout and a reduced-motion mode.
- Avoid requiring smooth-scroll libraries for the visual idea.
- Source study: [Animmaster/Dive-in-effect](https://github.com/Animmaster/Dive-in-effect), `script.js`.

## 18. Environment-switching product configurator

A real 3D model remains in a stable stage while user-selectable environment presets change the lighting and backdrop.
- Use actual client-supplied/approved product geometry, not generic substitute geometry presented as the product.
- Keep model and environment selectors as accessible HTML controls.
- Validate model scale, material response, loading, LOD and device performance.
- Provide a static product image fallback.
- Source study: [Animmaster/CustomWheels](https://github.com/Animmaster/CustomWheels), `src/App.js`, `src/containers/Three.jsx`, `src/containers/Model.jsx`, `src/components/Stage.jsx`.

## 19. Video-chapter campaign hero

A campaign hero uses a sequence of muted video states with a user action to advance, while audio remains a separate opt-in control.
- Keep essential copy and actions in HTML.
- Use poster images, preload only the first necessary asset and load later clips on demand.
- Sound must be user-initiated; provide captions/transcripts where needed.
- Add reduced-motion and no-video fallbacks.
- Source study: [Animmaster/GAMELAND](https://github.com/Animmaster/GAMELAND), `index.html`, `js/dev/index.js`, `README.md`.


## 20. Noise-driven shader dissolve

A fragment shader combines a progress threshold with layered noise so a hero image or colour field dissolves along an irregular edge.
- Use for a branded section handoff, image reveal or short campaign intro.
- Keep the underlying content in the DOM; the shader is only a visual layer.
- Provide a CSS mask/opacity fallback and reduced-motion state.
- Cap pixel ratio and pause offscreen rendering.
- Source study: [Animmaster/Ironhill-section-rebuild](https://github.com/Animmaster/Ironhill-section-rebuild), `script.js`.

## 21. SVG orbital-text loader

Text follows circular SVG paths whose text length and offset animate to create an orbiting typographic mark.
- Use only when circular/orbital movement is part of the brand's own visual language.
- Keep the loader brief and skippable; do not hold the page for a fake percentage.
- Add a static logo/wordmark fallback and semantic accessible text.
- Source study: [Animmaster/words-preloader](https://github.com/Animmaster/words-preloader), `script.js`.

## 22. Scroll-revealed manifesto

Words or short phrases gain opacity/highlight as the reader progresses through a pinned statement.
- Use for a short manifesto, principles or a single narrative passage, not dense instructions.
- Preserve normal reading order and a fully readable static state.
- Avoid long pinned durations and ensure mobile/reduced-motion access.
- Source study: [Animmaster/text-animation](https://github.com/Animmaster/text-animation), `script.js`.

## 23. Flowing image marquee navigation

A navigation row reveals a repeated text-and-image strip on hover/focus.
- Keep actual anchors and labels in the accessibility tree.
- Make the same content discoverable on touch and keyboard; avoid hover-only access.
- Pause continuous motion when reduced motion is requested.
- Source study: [Animmaster/hidden-marquee](https://github.com/Animmaster/hidden-marquee), `script.js`.

## 24. Multi-video campaign hero

A hero moves between a small set of related video chapters when the visitor chooses to advance.
- Keep the hero copy and CTA in HTML, use muted inline playback only when appropriate, and make sound opt-in.
- Load the first required clip and poster early; fetch later clips on demand.
- Provide reduced-motion, no-video and low-bandwidth alternatives.
- Source studies: [Animmaster/GAMELAND](https://github.com/Animmaster/GAMELAND) and [Animmaster/FURROW-rebuild](https://github.com/Animmaster/FURROW-rebuild). FURROW is a recreation of another studio's site; do not copy its identity or assets.

## 25. Personal invitation / gift reveal

A user action opens an invitation or envelope, then scroll reveals a sequence of photos and message content.
- Use the interaction as a narrative device, not as a barrier to essential information.
- Provide a clear open/continue control, direct content access and reduced-motion state.
- Source study: [Animmaster/Valentin-GIFT](https://github.com/Animmaster/Valentin-GIFT), `index.html`.


## 26. Pointer-trail image reveal

A GPU field stores the recent pointer path and uses it to reveal or blend between two image textures.
- Use for a hero portrait, campaign image handoff or an intentional image comparison.
- Keep simulation resolution low and separate from output resolution.
- Support touch without cancelling normal page scroll; use a tap-to-reveal fallback.
- Pause when idle/offscreen, feature-detect floating-point render targets and provide a static crossfade.
- Source study: [Animmaster/LandoNorris-Effect](https://github.com/Animmaster/LandoNorris-Effect), `script.js` and `shaders.js`.

## 27. Pinned service-heading choreography

A small set of large headings move in opposing directions and scale into a compact composition as scroll progresses.
- Use for a short services/offerings section where the visitor benefits from seeing categories as a group.
- Keep the headings semantically ordered and fully readable in a static layout.
- Limit pin duration; use a normal stacked layout on mobile and for reduced motion.
- Source study: [Animmaster/Scroll-Animation-WonJyou](https://github.com/Animmaster/Scroll-Animation-WonJyou), `script.js`.

## 28. Multi-stage clip-path image chapter

A persistent preview image is revealed and replaced as the visitor moves through a sequence of related content sections.
- Use when each section has a corresponding visual and the story benefits from a stable visual stage.
- Keep all content in document order and allow direct anchor access.
- Build predictable triggers and clean them up; do not create new nested triggers on every enter event.
- Source study: [Animmaster/Gabriel-Contassot-Scroll-Animation](https://github.com/Animmaster/Gabriel-Contassot-Scroll-Animation), `script.js`.

## 29. Scroll-linked Lottie mascot

A vector mascot animation follows a defined path across a page, with separate shadow or depth treatment.
- Use only when a mascot belongs to the brand and adds guidance or narrative value.
- Pause offscreen and for reduced motion; provide a static illustration and never let the mascot obscure controls or copy.
- Source study: [Animmaster/LeoParpeix-Scroll-Animation-](https://github.com/Animmaster/LeoParpeix-Scroll-Animation-), `script.js`.

## 30. Native-first horizontal gallery

A gallery can present spatially scaled cards along a horizontal track.
- Prefer native horizontal overflow and scroll snapping, with buttons and keyboard support.
- Avoid mapping all vertical wheel movement to horizontal motion; preserve normal page scrolling.
- If animated scaling is used, pause when idle and provide a static list/grid.
- Source study: [Animmaster/Smooth-scroll-Slider](https://github.com/Animmaster/Smooth-scroll-Slider), `script.js`.


## 31. Drag-to-dock navigation drawer

A compact floating drawer expands to show navigation items and can be dragged within the viewport, with a visible snap zone that returns it to a known position.
- Use only when the playful physical interaction supports the brand and desktop context.
- Never require drag to open, close or reach navigation; keep ordinary buttons/links and keyboard controls.
- On touch, prefer a normal drawer so the gesture does not conflict with page scrolling.
- Source study: [Animmaster/Draggable-menu](https://github.com/Animmaster/Draggable-menu), inline script in `index.html`.

## 32. Motion-path image orbit

Image cards are distributed along an SVG path and rotate as a group, with optional inertial drag.
- Use for a spatial archive or a small collection with a clear central focus.
- Provide explicit previous/next buttons and keyboard selection; preserve vertical page scroll.
- Reduce the orbit to a grid/list on small screens or for reduced motion.
- Source study: [Animmaster/Circular-Effect](https://github.com/Animmaster/Circular-Effect), inline script in `index.html`.

## 33. Deep-perspective image-flow interlude

A field of images begins far behind the viewport and moves into a distributed perspective composition through a pinned scroll sequence.
- Use as a short campaign or editorial interlude, not as a substitute for navigation or content.
- Keep the sequence short enough that visitors do not feel trapped in a long scroll.
- Provide mobile/static image grid and reduced-motion alternatives.
- Source study: [Animmaster/Show-case](https://github.com/Animmaster/Show-case), inline script in `index.html`.

## 34. Displacement hover and cursor-following media

A project image can warp through a displacement field, while a small media control follows the pointer within the active project region.
- Use only when the interaction helps preview a project or reveals useful media.
- Keep the actual link and project title visible; add focus/touch equivalents.
- Bound the effect to the hovered item, avoid global cursor capture and provide a static image fallback.
- Source study: [Animmaster/Obys-clone](https://github.com/Animmaster/Obys-clone), documented in README and selected source ranges. This repository recreates another agency's site; do not copy its design or assets.


## 35. ASCII glyph-field route transition

Treat ASCII as a transition material, not only as a preloader.
- Convert a lightweight luminance/noise field into a grid of characters; animate density, character choice, opacity and position to break the outgoing scene into glyphs.
- Re-form the glyph field into the incoming page's wordmark, heading silhouette or a clean reveal, then remove the overlay.
- Keep the destination content mounted and navigable underneath; the glyph layer is visual, not a loading gate.
- Use a short deterministic sequence, cap glyph count on mobile and avoid a continuous full-screen character simulation.
- Provide a simple fade or instant route change for reduced motion and low-power devices.
- Reference trail: the maintainer described adapting an ASCII idea into their own site introductions; the exact originating repository/file has not yet been identified. Do not attribute this recipe to a specific source until that reference is supplied. Related but not identical source study: https://github.com/Animmaster/words-preloader, index.html and script.js, which uses animated SVG text paths and an orbital loader rather than an ASCII transition.

## 36. Folding-paper page handoff

A page surface folds inward over itself along visible creases, compresses into a fully folded sheet, then makes a small spring-like snap or flip that reveals the next scene.
- Use for editorial chapters, portfolios, invitations, campaign storytelling or a brand whose material language supports paper.
- Build the fold from a small number of layered panels with shared perspective, realistic crease shading, edge highlights and consistent fold direction.
- Keep the outgoing and incoming content as real DOM routes; the paper is a transition overlay, not the navigation system.
- Avoid excessive panel counts, severe perspective distortion or long blocking sequences. The final fully folded state should be legible and intentional, not an accidental blank screen.
- On mobile, reduce the number of panels and depth; for reduced motion, crossfade or switch instantly.
- Source status: visual idea described by the maintainer; exact original reference URL/repository has not yet been identified. This is a design brief for an original implementation, not a claim of copied code.

## 37. Water-droplet refraction and moving light

A simulated water surface records pointer/tap disturbances as pressure waves. The surface gradient distorts the image beneath it while a directional specular highlight moves across the ripple.
- Use for a water-related brand, beauty/skin-care story, beverage campaign, reflective product reveal or a single atmospheric interaction where liquid material is meaningful.
- Keep the simulation resolution bounded; pause when idle/offscreen; cap device pixel ratio and handle WebGL context loss.
- Use a static glass/water texture or simple CSS/SVG ripple if WebGL is unavailable. Never make essential content readable only through distortion.
- Support tap input without blocking page scroll and respect reduced motion.
- Source: https://github.com/Animmaster/water-effect, script.js. Inspected shader sections include a wave/pressure field, gradient-derived distortion and a specular light term. This is a source study; this recipe does not claim that its code has been reused.

## 38. Tiled flip field

A surface is divided into tiles that flip around a shared axis, either individually on hover or in a controlled staggered wave.
- Use for a deliberate image/colour reveal, campaign reset or playful gallery state change.
- Keep tile count responsive and avoid requiring hover; provide click/tap and keyboard equivalents.
- Ensure each tile reveals a meaningful visual state rather than a blank or misleading fragment.
- Source: https://github.com/Animmaster/flip-effect, index.html, script.js and styles.css. The inspected demo creates a 6×6 tile field with front/back image faces and staggered rotation. A paper fold is a different, more continuous material transition; do not conflate the two.


## 39. Noise-dissolve scene reveal

A full-viewport shader plane uses a noise field to create an irregular edge that progressively uncovers or erases the next visual state.
- Use for a deliberate campaign or portfolio chapter handoff, not every route.
- Drive one progress uniform from a controlled timeline or scroll section; do not make route completion depend on scroll position.
- Keep destination content in the DOM, preserve focus and provide a CSS mask/fade fallback.
- Cap pixel ratio, pause offscreen and handle WebGL failure.
- Source study: [Animmaster/Ironhill-section-rebuild](https://github.com/Animmaster/Ironhill-section-rebuild/blob/main/script.js), `script.js`.

## 40. Spatial typography and horizontal showcase

A pinned chapter moves a card strip horizontally while repeated letters travel along 3D curves and a canvas grid shifts with progress.
- Use when the work itself benefits from a staged, immersive showcase.
- Keep scroll progress understandable; provide a sequential mobile composition and reduced-motion path.
- Avoid long forced pin durations and stop render loops when the scene is not visible.
- Source study: [Animmaster/Show-case-effect](https://github.com/Animmaster/Show-case-effect/blob/main/script.js), `script.js`.

## 41. Paired outgoing/incoming image masks

A fixed preview stack closes the previous image with a clip-path while the next image opens in sync with the content section.
- Use for editorial chapters, case studies or image-led product stories with a clear one-to-one section mapping.
- Keep image meaning available in the document flow; mobile can use ordinary sequential images.
- Test direct links, keyboard reading order and reduced motion.
- Source study: [Animmaster/Gabriel-Contassot-Scroll-Animation](https://github.com/Animmaster/Gabriel-Contassot-Scroll-Animation/blob/main/script.js), `script.js`.

## 42. Typography-led section handoff

Large headings reveal through a clip boundary, travel in opposing directions and scale as the next section takes over.
- Use when the brand's language or typography is the main visual identity.
- Keep actual text selectable; do not replace meaningful copy with canvas glyphs.
- Avoid pinning the only copy or hiding the content needed to understand a service.
- Source study: [Animmaster/Scroll-Animation-WonJyou](https://github.com/Animmaster/Scroll-Animation-WonJyou/blob/main/script.js), `script.js`.

## 43. Radial collection-to-feature focus

A circular collection of cards rotates/scales to bring a selected item into focus, then reveals its title or detail state.
- Keep every item reachable as a semantic button/link and provide a direct route to its detail.
- Include keyboard operation, explicit close/back action and a mobile list/grid alternative.
- Source study: [Animmaster/Circular-Gallery](https://github.com/Animmaster/Circular-Gallery/blob/main/script.js), `script.js`.

## 44. Three-panel clip-mask slider

Previous, current and next panels occupy stable positions; a directional change opens the incoming mask, closes the outgoing mask, counter-rotates image wrappers and moves title characters.
- Coordinate slide identity, title, counter and preview through one state machine.
- Provide visible previous/next controls, keyboard support and a labelled slide position.
- Source study: [Animmaster/Smooth-slider](https://github.com/Animmaster/Smooth-slider/blob/main/script.js), `script.js`.

## 45. Fluid-trail image reveal

A low-resolution simulation stores a decaying pointer trail in alternating render targets. A display shader uses that field as a mask between two images.
- This is a reveal transition, not merely a liquid-looking background.
- Separate simulation resolution from display resolution; feature-detect float textures and WebGL.
- Do not globally cancel touch scrolling; keep the interaction scoped to its canvas and offer a static/tap alternative.
- Source study: [Animmaster/LandoNorris-Effect](https://github.com/Animmaster/LandoNorris-Effect/blob/main/script.js) and [its shader pair](https://github.com/Animmaster/LandoNorris-Effect/blob/main/shaders.js).

## 46. Wheel-driven carousel (not a route transition)

A looping slider can accept wheel input and animate between slides, but this is a carousel interaction rather than a page-transition system.
- Keep explicit controls and do not hijack normal document scrolling.
- Source study: [Animmaster/Blur-Slider](https://github.com/Animmaster/Blur-Slider/blob/main/script.js), `script.js`.


## 47. Loader-to-hero scene handoff

A short intro sequence transitions through counter/logo layers, then clears the overlay as the hero image, headline and navigation enter in a coordinated order.
- Use only when an intro meaningfully establishes the brand or campaign.
- Never use a random counter as fake loading progress. If real assets are loading, report only measured progress; otherwise use a short, clearly decorative sequence.
- Keep a skip path, reduced-motion path and immediate access to meaningful page content.
- Source study: [Animmaster/hero-animation](https://github.com/Animmaster/hero-animation/blob/main/script.js), `script.js`.

## 48. Nested mask expansion

A pinned hero grows from a small image stage to a full image while multiple mask layers expand and intro text moves in opposing directions.
- Use for a deliberate campaign opening or editorial chapter, not routine navigation.
- Keep a static composition available and avoid long pinning on small screens.
- Source study: [Animmaster/Scroll-Effect](https://github.com/Animmaster/Scroll-Effect/blob/main/script.js), `script.js`.

## 49. Depth-weighted horizontal gallery

A horizontal strip eases toward a target position while cards grow or shrink according to their distance from the viewport centre.
- Use for a bounded gallery or product archive where spatial focus helps selection.
- Preserve a visible route through the collection; provide buttons/keyboard and touch alternatives.
- Do not hijack the whole page's wheel input.
- Source study: [Animmaster/Smooth-scroll-Slider](https://github.com/Animmaster/Smooth-scroll-Slider/blob/main/script.js), `script.js`.

## 50. Direction-aware marquee navigation

A repeated text-and-image strip enters a navigation row from the side where the pointer entered, then loops horizontally while active.
- Use for creative project indexes or expressive secondary navigation.
- Keep the underlying link readable and usable without hover; add focus and touch states.
- Pause or reduce the loop when inactive or when reduced motion is requested.
- Source study: [Animmaster/hidden-marquee](https://github.com/Animmaster/hidden-marquee/blob/main/script.js), `script.js`.

## 51. Interactive wave-field atmosphere

A canvas wave grid uses procedural noise for the base motion and a damped pointer influence to disturb nearby points.
- Use as a restrained background or transition interlude when the brand benefits from fluid motion.
- It is not a route transition until connected to a deliberate scene handoff.
- Limit point density and frame work; provide a static fallback.
- Source study: [Animmaster/Webgl-Shaders/shader-1](https://github.com/Animmaster/Webgl-Shaders/blob/main/shader-1/script.js), `script.js`.

## 52. Gradient blinds and spotlight shader

A fragment shader combines gradient stops, repeated blind-like bands, a spotlight, optional distortion, mirroring and noise.
- Use as a visual layer or as the material for a designed wipe when a progress parameter is added.
- Do not describe the original as a complete route transition; the inspected source is a shader background.
- Feature-detect WebGL and supply a CSS gradient/mask fallback.
- Source study: [Animmaster/Webgl-Shaders/shader-2](https://github.com/Animmaster/Webgl-Shaders/blob/main/shader-2/script.js), `script.js`.

## 53. Clip-path image preview handoff

A project/client selection reveals its corresponding image through a polygon mask while the prior preview fades away.
- Use when preview imagery genuinely helps visitors choose an item.
- Update the same preview for keyboard focus; keep project names and links visible without hover.
- Source study: [Animmaster/gsap-hover-effect](https://github.com/Animmaster/gsap-hover-effect/blob/main/script.js), `script.js`.

## 54. Elastic list-to-preview choreography

An active list item expands while surrounding rows rebalance and a group of preview cards follows the selected row with elastic movement.
- Use for compact portfolios or collections where the preview clarifies the active item.
- Keep the list as the primary navigation and make the same state available to keyboard and touch users.
- Source study: [Animmaster/bounce-hover](https://github.com/Animmaster/bounce-hover/blob/main/script.js), `script.js`.


## 55. Nested mask expansion with split typography

An image stage scales from a small central composition while nested masks expand and introductory text moves in opposing directions.
- Use for a campaign opening or chapter entrance when the movement explains the story.
- Keep the content readable without animation and provide a short mobile/reduced-motion path.
- Source study: [Animmaster/Scroll-Effect](https://github.com/Animmaster/Scroll-Effect/blob/main/script.js), `script.js`.

## 56. Direction-aware image marquee navigation

A repeated text-and-image strip enters a navigation row from the edge where the pointer entered and loops while the item is active.
- Use for creative indexes, secondary navigation or campaign menus.
- Keep the real link visible and usable without hover; add focus and touch behaviour.
- Source study: [Animmaster/hidden-marquee](https://github.com/Animmaster/hidden-marquee/blob/main/script.js), `script.js`.

## 57. Proximity-driven variable typography

Individual glyphs respond to pointer distance by changing variable-font width, weight, slant and optional opacity.
- Use for a typographic identity moment, not long body copy.
- Require a variable font with the axes used; preserve selectable text and readable static fallback.
- Source study: [Animmaster/Dynamic-font-weight](https://github.com/Animmaster/Dynamic-font-weight/blob/main/script.js), `script.js`.

## 58. Physical 3D card flip

A six-face card cube rotates to reveal its reverse, then responds to pointer position with a secondary tilt.
- Use for product cards, collectible-style information panels or a playful portfolio index.
- Make the flip an explicit button/tap/keyboard action as well as a hover enhancement.
- Source study: [Animmaster/3D-CARDS](https://github.com/Animmaster/3D-CARDS/blob/main/script.js), `script.js`.

## 59. Fluid-field shader atmosphere

A pointer-driven simulation persists motion in alternating render targets and uses the field to distort a coloured shader layer.
- Use as a hero atmosphere or transition material; it becomes a transition only when tied to a deliberate outgoing/incoming scene state.
- Lower simulation resolution, pause offscreen, feature-detect float targets and handle WebGL failure.
- Source study: [Animmaster/Webgl-Shader-for-BG](https://github.com/Animmaster/Webgl-Shader-for-BG/blob/main/script.js) and `shaders.js`.

## 60. Full-page section switch system

A sequence of full-screen sections can use snap-style navigation, bullet controls and configurable switch effects.
- Use only when the content is genuinely chapter-based and each screen is a meaningful unit.
- Keep browser history, keyboard navigation, focus order, reduced motion and a normal-scroll alternative in scope.
- Source study: [Animmaster/docs/fullpage.html](https://github.com/Animmaster/docs/blob/main/fullpage.html), component documentation.


## 61. Scroll-controlled character journey

A small animated character follows authored horizontal/vertical keyframes as scroll progresses, with a separate shadow that changes position and scale to reinforce depth.
- Use for a campaign story, process explanation or playful guided narrative where the character has a real role.
- Keep the character secondary to the actual content and provide a static/reduced-motion path.
- Source study: [Animmaster/LeoParpeix-Scroll-Animation-](https://github.com/Animmaster/LeoParpeix-Scroll-Animation-/blob/main/script.js), `script.js`.

## 62. Hero image-to-grid transformation

The hero image moves from viewport-sized dimensions toward its natural layout size while surrounding grid layers reveal and scale in with native scroll progress.
- Use when a story naturally moves from one focal image into a collection or evidence grid.
- Honour reduced motion and keep the final grid fully understandable without animation.
- Source study: [Animmaster/Grid-Motion](https://github.com/Animmaster/Grid-Motion/blob/main/script.js), `script.js`.

## 63. Cursor-revealed image field

A canvas draws a drifting image grid; images close to a smoothed focal point grow through a distance-based falloff.
- Use for a visual archive, campaign texture or exploratory project index.
- Use a bounded set of optimised images, cap pixel ratio and provide touch/keyboard alternatives.
- Source study: [Animmaster/Image-Flock](https://github.com/Animmaster/Image-Flock/blob/main/script.js), `script.js`.

## 64. Procedural particle atmosphere

A point-cloud shader animates particles with per-particle variation in position, size and colour.
- Use only when the brand or story benefits from a spatial atmosphere; a starfield is one possible treatment, not a default.
- Provide a static fallback, cap particle count and respect reduced motion.
- Source study: [Animmaster/space-bg](https://github.com/Animmaster/space-bg/blob/main/script.js), `script.js`.

## 65. Persistent 3D product stage with environment switching

A product model remains in a stable 3D scene while HTML controls change the model or environment; a loading fallback covers asynchronous asset readiness.
- Use for products whose shape/materials benefit from inspection, and only with accurate supplied geometry.
- Keep selectors accessible outside the canvas, provide poster/static imagery and test low-powered devices.
- Source study: [Animmaster/CustomWheels](https://github.com/Animmaster/CustomWheels/blob/main/src/App.js), [Three.jsx](https://github.com/Animmaster/CustomWheels/blob/main/src/containers/Three.jsx) and [Stage.jsx](https://github.com/Animmaster/CustomWheels/blob/main/src/components/Stage.jsx).

## 66. Browser-native view transition

Use the browser View Transition API to animate between DOM states or document navigations when the target browser and router support the required mode.
- Prefer this for clean, maintainable transitions before introducing a custom GPU scene.
- Preserve real anchors, URLs, history, focus placement and reduced-motion behaviour.
- Feature-detect the exact API path and retain an instant or simple CSS fallback.
- Source: [MDN View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API).

## 67. Shared-element gallery-to-detail morph

A selected image keeps its identity while moving from a gallery slot into a larger detail-page slot. DOM bounds and a visual plane are coordinated across the navigation handoff.
- Use when the selected image is the clear continuity anchor between routes.
- Keep actual multi-page routes and deep links; coordinate router lifecycle, DOM measurement, image readiness and scroll restoration.
- Use a simpler native view transition if it achieves the same result.
- Source study: [Codrops multi-page WebGL gallery](https://tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/).

## 68. Persistent-scene keep/remove/add transition

A persistent renderer tracks visual slots in the DOM. At navigation, shared planes morph to new bounds, departing planes fade away and new planes appear in their destination positions.
- Use only for a site designed around a continuous visual world, not as a default routing layer.
- Track GPU memory, texture loading, device capability, route failure, context loss and reduced motion.
- Keep semantic page content in the DOM and provide a non-GPU route transition.
- Source study: [Codrops persistent WebGPU page transitions](https://tympanus.net/codrops/2026/06/30/building-persistent-page-transitions-with-webgpu-and-vanilla-javascript/).

## 69. Material-led section seam

Treat the boundary between two page sections as a material that changes form: ink, crumbling tiles, frayed fabric, marbling, mist, roots, sediment or another material justified by the story.
- Use to express a narrative or brand idea at a meaningful section boundary.
- Keep content hierarchy clear; avoid making every section boundary an elaborate effect.
- The source repository lists an MIT licence; verify individual files, assets and dependencies before reuse.
- Source: [Codrops SeamTransitions](https://github.com/codrops/SeamTransitions).

## 70. Progress-field shader reveal

Use one normalised progress value to drive a fragment-shader field that blends, masks or distorts outgoing and incoming textures.
- Separate the visual field from its timeline controller so the same shader can support different triggers.
- Keep the HTML equivalent and a non-WebGL fallback.
- Source: [Codrops WebGL Shader Techniques for Dynamic Image Transitions](https://tympanus.net/codrops/2025/01/22/webgl-shader-techniques-for-dynamic-image-transitions/).

## 71. Timeline-controlled shader material

A GSAP or equivalent timeline owns transition progress and animates shader uniforms for ripples, reveals, blur and related material changes.
- Use one source of truth for progress; avoid independent timers fighting route state.
- Keep pointer/click/touch input scoped to the intended component.
- Source: [Codrops GSAP Shader Ripples and Reveals](https://tympanus.net/codrops/2025/10/08/how-to-animate-webgl-shaders-with-gsap-ripples-reveals-and-dynamic-blur-effects/).

## 72. Elastic spotlight list with floating previews

A list item expands while neighbouring rows contract according to distance; a small set of preview cards follows the active row with elastic offsets and randomized rotation.
- Use for a compact portfolio, product family or editorial index where each row needs a visual preview without turning the whole page into a card grid.
- Treat pointer hover as enhancement only: support keyboard focus, click/tap selection and a stable selected state. Keep row heights readable and avoid layout thrash by measuring after fonts/images settle.
- Use deterministic offsets for repeatability; randomize once per item rather than on every pointer event. Disable the floating layer on coarse pointers and reduced motion.
- Source study: [Animmaster/bounce-hover](https://github.com/Animmaster/bounce-hover/blob/main/script.js), `script.js` (GSAP, CustomEase, Lenis).

## 73. Pinned image sequence with geometric aperture changes

A pinned story stage advances through a sequence of images. Each image is revealed through a changing polygon aperture while image scale and copy visibility are coordinated to the same scroll progress.
- Use for a campaign narrative or product story where the images form a deliberate progression, not for ordinary content pages.
- Model each stage as explicit progress intervals; use native scroll timelines when possible and GSAP/ScrollTrigger only when orchestration needs exceed CSS.
- Keep pin duration short and content legible. Provide a sequential non-pinned layout and reduced-motion mode; recalculate on resize and avoid scroll hijacking.
- Source study: [Animmaster/Dive-in-effect](https://github.com/Animmaster/Dive-in-effect/blob/main/script.js), `script.js`.

## 74. Cursor-distance variable typography

Each character in a heading receives variable-font axis values based on its distance from a smoothed pointer position, creating a moving pressure field across the text.
- Use for a short expressive headline or identity moment when a suitable variable font exposes the required axes.
- Verify actual font axis support (for example `wght`, `wdth` and `ital`) instead of assuming all variable fonts support them. Keep copy selectable and semantic.
- Use a static weight/width state for touch, keyboard, reduced motion and missing-font cases. Stop animation when offscreen or document-hidden; do not run an unconditional animation frame loop.
- Source study: [Animmaster/Dynamic-font-weight](https://github.com/Animmaster/Dynamic-font-weight/blob/main/script.js), `script.js`.

## 75. Multi-model 3D product configurator

A persistent Three.js/R3F stage swaps between a catalogue of GLB models while HTML controls select the active model; lighting, environment reflections, contact shadows and post-processing establish a consistent product stage.
- Use when accurate geometry is supplied and inspecting shape is genuinely useful to the buying or learning decision.
- Store each model's URL, scale, position, camera framing and loading weight as explicit metadata; do not assume one scale fits all assets. Lazy-load non-selected models and dispose of replaced resources.
- Keep selectors in semantic HTML, show model-specific readiness/errors, cap DPR and effects, and provide equivalent product photography for unsupported or low-powered devices.
- Source study: [Animmaster/3D-Cars](https://github.com/Animmaster/3D-Cars/blob/main/src/index.js), `src/index.js`; [models.js](https://github.com/Animmaster/3D-Cars/blob/main/src/models.js); [effects.js](https://github.com/Animmaster/3D-Cars/blob/main/src/effects.js). The inspected demo includes hard-coded model transforms and a high-cost environment/post-processing setup; treat it as a study, not a production blueprint.

## 76. Pointer-disturbed particle logo

A raster logo is sampled into point particles. Pointer proximity applies a force field, velocity is damped, and a restoring force returns displaced particles toward their original positions; WebGL buffers render the field.
- Use for a brand intro or interactive identity moment where a logo can become a responsive material.
- Keep particle count bounded and profile the full update loop: a per-particle CPU physics pass can become expensive even when rendering is GPU-backed. Use visibility suspension, DPR caps, pointer/touch alternatives and a static SVG/PNG fallback.
- Do not make the logo the only way to identify the brand or access navigation.
- Source study: [Animmaster/Particle-logo-simulation](https://github.com/Animmaster/Particle-logo-simulation/blob/main/js/app.min.js), `js/app.min.js` (minified bundle; mechanism inspected, maintainability limited).

## 77. Six-face 3D card with post-flip pointer tilt

A card is built as a six-face CSS 3D cuboid. Hover first flips the cube to reveal its reverse, then pointer position adds a separate tilt; pointer exit resets both states.
- Use sparingly for tactile project tiles, feature cards or playful product details where the reverse side contains genuinely useful information.
- Separate flip and tilt state so the pointer cannot interrupt the flip midway. Support focus and click/tap activation, preserve a readable non-3D card, and avoid requiring hover to discover content.
- Source study: [Animmaster/3D-CARDS](https://github.com/Animmaster/3D-CARDS/blob/main/script.js), `script.js`.

## 78. Readiness-gated hero reveal

A staged intro reveals the logo, hero image, headline and navigation in a coordinated sequence after an initial loading phase.
- Use only when there is a meaningful short brand introduction; do not block access to content merely to perform a loader animation.
- Gate on actual critical asset readiness, not a random or fabricated percentage. Add a skip path, timeout/error escape, reduced-motion path and a useful initial hero fallback.
- Source study: [Animmaster/hero-animation](https://github.com/Animmaster/hero-animation/blob/main/script.js), `script.js`. The inspected example increments a random counter to 100 and uses fixed delays; do not reproduce that fake-progress behaviour.

 
## 79. Renderer selection by scene complexity and semantics

Choose the rendering medium according to what the visual elements do, not according to novelty.
- **DOM/HTML:** semantic text, controls, navigation, forms, small interactive lists and accessible content.
- **SVG:** crisp vector illustration, logos, diagrams, paths and moderate numbers of individually addressable shapes.
- **Canvas 2D:** larger decorative particle fields, image mosaics and many lightweight visual objects that do not each need native semantics.
- **WebGL/WebGPU:** complex spatial scenes, dense particle systems, shader materials, 3D product stages and image deformation when the experience justifies their cost.
- Keep meaningful content and controls in semantic HTML even when a canvas/WebGL layer visually surrounds them.
- Profile actual target devices; no object-count threshold is universal. Reduce overdraw, texture size, DPR, particle count and concurrent effects before escalating renderer complexity.
- Research basis: [2026 cross-device web animation benchmark](https://www.mdpi.com/2313-433X/12/1/45). The paper uses a stress-test workload; treat its results as comparative evidence, not a universal cutoff.

## 80. Motion and resource budget

Treat motion as part of the page's performance and sustainability budget.
- Give each repeating animation a clear purpose, bounded iteration or explicit stop/control.
- Avoid simultaneous decorative loops that compete for attention or keep the GPU active without user benefit.
- Pause or reduce offscreen, hidden-tab and inactive effects; cap DPR and texture resolution on constrained devices.
- Prefer native browser timelines and compositor-friendly properties when they meet the design need.
- Provide meaningful reduced-motion and static states; do not leave content hidden when animation is suppressed.
- Research basis: [W3C Web Sustainability Guidelines (2026)](https://www.w3.org/TR/2026/DNOTE-web-sustainability-guidelines-20261208/). This is a draft note, not a normative WCAG success criterion.
