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