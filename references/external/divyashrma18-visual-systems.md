# External Source Study: divyashrma18 Visual Systems

## Scope and evidence

- Source account: [divyashrma18](https://github.com/divyashrma18)
- Access: public GitHub repositories.
- Method: queried repository trees and fetched the listed source files from the default branch.
- Evidence level: source inspected for the paths listed below. This is not a complete audit of every file, a rendered browser review, a runtime test or a performance benchmark.
- Visual inspection: no claim that the live projects were independently rendered or tested in this research pass.
- Licence: repository-specific licences and licences for bundled images, videos, fonts and other assets have not been verified in this study.
- Code reuse: no third-party code or assets from these repositories are copied into Cipher Depth Web. The entries below are idea/source studies for independently authored implementations.

## High-value procedural rendering studies

### Aurora Lights — view-dependent environment shader

- Repository: [aurora-lights](https://github.com/divyashrma18/aurora-lights)
- Exact location: [index.html](https://github.com/divyashrma18/aurora-lights/blob/main/index.html), especially the fragment shader's curtain, aurora, sky, horizon and ground functions, plus the JavaScript timeline/recording code.
- Observed mechanism:
  - WebGL 2 fragment shader evaluates a camera ray per pixel.
  - A folded auroral sheet uses domain-warped noise, altitude profiles, drifting striations and emission controls.
  - Aurora emission is integrated along the view ray with 48 samples between calculated altitude intersections.
  - The environment is decomposed into sky, multi-scale stars, Milky Way, meteor, mountain silhouette, spruce line and frozen-lake reflection.
  - The lake reflects the scene above the horizon through a reflected ray and adds roughness, Fresnel weighting, snow, bubbles and cracks.
  - JavaScript defines named scene states and interpolates uniforms; a seeded random source controls repeatable events.
  - Recording mode uses fixed 30 fps steps and captures frames with Canvas toBlob; the server endpoint/encoder is not included in this page.
- Reusable lesson: treat an environment as a set of composable view-dependent fields, and let art direction control the shader through named parameters and timeline states.
- Caution: ray sampling and scene reflection are expensive; measure and scale quality. The source uses preserveDrawingBuffer, which should not be copied without checking whether capture requires it.

### Lily — parametric point-cloud geometry

- Repository: [lily](https://github.com/divyashrma18/lily)
- Exact location: [lilies.html](https://github.com/divyashrma18/lily/blob/main/lilies.html), especially seeded random generation, petal surface construction, flower assembly, shader attributes and render loop.
- Observed mechanism:
  - A deterministic linear-congruential PRNG seeds geometry variation.
  - Petals are built from parameterised surface functions with length, width, bend, twist, droop, ripple and phase controls.
  - Points, connectors and hairs are stored as separate packed attribute arrays.
  - Static WebGL buffers are uploaded with STATIC_DRAW.
  - Vertex shader uniforms animate small time-dependent movement; rendering uses POINTS and LINES for separate layers.
  - The composition combines multiple flowers, wilted forms, buds, stems and leaves in a shared local-frame system.
  - Device pixel ratio is capped and pointer input controls the scene orientation.
- Reusable lesson: author organic forms with parameterised surfaces, seeded sampling, packed GPU attributes and shader-side motion instead of rebuilding the geometry each frame.
- Caution: point density, alpha blending and overdraw need device testing; this is a specific point-cloud aesthetic, not a universal botanical recipe.

### Rainbow Jelly — deformable volume and WebGPU transmission

- Repository: [rainbow-jelly](https://github.com/divyashrma18/rainbow-jelly)
- Exact location: [index.html](https://github.com/divyashrma18/rainbow-jelly/blob/main/index.html), including mesh construction, tetrahedral simulation, WGSL shaders and Renderer class.
- Observed mechanism:
  - The source constructs a mesh with tetrahedral volume data and precomputes vertex-to-tetrahedron/barycentric mappings.
  - CPU simulation stores rest/current/previous positions, velocities, masses, edges, rest lengths and tetrahedral data; it exposes shape/volume compliance, damping, bounded grabbing and cutting-related operations.
  - The WebGPU renderer requests an adapter/device, configures a WebGPU canvas and listens for device loss and uncaptured errors.
  - WGSL uses procedural noise, a studio environment, softbox lights and physically motivated specular terms.
  - Multiple render passes include scene/shadow work and a back-face linear-depth pass. The main jelly shader estimates thickness along the view ray, then applies refraction, layered absorption/transmission, Fresnel response and internal detail.
  - Colour bands and embossing are driven by rest-space coordinates so they remain attached as the mesh deforms.
- Reusable lesson: separate deformable geometry from the transmission renderer; use rest-space coordinates to keep material features stable through deformation.
- Caution: this is a specialist, high-complexity WebGPU implementation. Do not choose it for ordinary product display. Require a static or simpler fallback and test browser/device support.

### My Sunflower — precomputed contour reveal

- Repository: [my-sunflower](https://github.com/divyashrma18/my-sunflower)
- Exact location: [wow.html](https://github.com/divyashrma18/my-sunflower/blob/main/wow.html).
- Observed mechanism:
  - A large precomputed data structure stores colour regions, contour coordinates, centres and areas.
  - Canvas draws region points and reveals a sequence of regions over successive animation frames.
  - The heavy image analysis is represented as precomputed data rather than being recomputed in the browser.
- Reusable lesson: move expensive image segmentation into an offline preprocessing step, then ship a compact, ordered representation for a lightweight reveal.
- Caution: the inspected HTML is approximately 1.3 MB and contains a very large contour dataset. This is not an efficient general-purpose asset format as-is; simplify, quantise and compress before adapting.

## Motion, sequencing and interaction studies

### Chai Animation — scroll-driven frame sequence plus procedural steam

- Repository: [chaiAnimation](https://github.com/divyashrma18/chaiAnimation)
- Exact locations: [main.js](https://github.com/divyashrma18/chaiAnimation/blob/main/main.js), [index.html](https://github.com/divyashrma18/chaiAnimation/blob/main/index.html), [styles.css](https://github.com/divyashrma18/chaiAnimation/blob/main/styles.css).
- Observed mechanism:
  - A fixed logical 1920×1080 scene scales to the viewport.
  - A Canvas displays 200 ordered WebP frames, controlled by one GSAP timeline and ScrollTrigger.
  - Frame loading prioritises coarse samples before denser intermediate frames; when the exact frame is unavailable, the renderer draws the nearest earlier decoded frame.
  - A separate WebGL shader creates animated steam with hash/noise/fBm.
  - Timeline labels connect navigation to scroll positions; named chapters coordinate the stall, glass, doors, spices and film sequence.
  - The source checks prefers-reduced-motion and switches to a still state.
  - It uses GSAP matchMedia for portrait/wide layout variations.
- Reusable lesson: use one authored timeline to synchronise DOM choreography and a Canvas frame sequence; progressive coarse-to-fine frame loading improves early visual continuity.
- Caution: frame-sequence memory and download budgets need explicit control; verify the still state preserves all essential content.

### Masala Market — multi-chapter FMCG scroll narrative

- Repository: [masalaMarket](https://github.com/divyashrma18/masalaMarket)
- Exact location: [Masala Market/index.html](https://github.com/divyashrma18/masalaMarket/blob/main/Masala%20Market/index.html).
- Observed mechanism:
  - A single-file page coordinates a pinned, scroll-scrubbed hero, product/ingredient fall, process stages and jar sequence.
  - Image sequences are drawn to Canvas based on timeline position.
  - It selects a mobile-specific sequence/layout, uses ResizeObserver for a particle Canvas and includes reduced-motion CSS/JS handling.
  - Navigation changes appearance as the scroll narrative progresses.
- Reusable lesson: split a long brand story into chapters with separate sequence renderers and clear semantic sections; choose mobile framing deliberately.
- Caution: pinned sequences can dominate the experience and delay access to information. Preserve native scroll, provide non-motion access and validate actual mobile behaviour.

### Butterfly — component-level motion and Lottie assets

- Repository: [butterfly](https://github.com/divyashrma18/butterfly)
- Exact locations: [Hero.jsx](https://github.com/divyashrma18/butterfly/blob/main/vite-project/src/components/Hero.jsx), [Butterflies.jsx](https://github.com/divyashrma18/butterfly/blob/main/vite-project/src/components/Butterflies.jsx), plus three JSON animation assets under vite-project/src/assets/.
- Observed mechanism:
  - React components use Framer Motion and useInView to reveal content as sections enter view.
  - Three bundled Lottie JSON assets are rendered with lottie-react.
  - useScroll/useTransform map scroll position to butterfly x/y/rotation/scale, while section content uses staggered child transitions.
- Reusable lesson: use Lottie for authored complex vector motion when a custom renderer is unnecessary; gate decorative motion by viewport visibility.
- Caution: inspect the Lottie payload size and pause/offscreen behaviour; do not assume a viewport observer alone covers reduced motion.

### Flower Slider and Plant Slider — state-to-position transitions

- Repositories: [flower-slider](https://github.com/divyashrma18/flower-slider), [plant-slider](https://github.com/divyashrma18/plant-slider)
- Exact locations: [flower Hero.jsx](https://github.com/divyashrma18/flower-slider/blob/main/vite-project/src/components/Hero.jsx), [plant Hero.jsx](https://github.com/divyashrma18/plant-slider/blob/main/vite-project/src/components/Hero.jsx).
- Observed mechanism:
  - Flower slider derives background, copy and image from the active variant and uses AnimatePresence for outgoing/incoming states.
  - Plant slider maintains a mapping from product identity to spatial slots (top/left/bottom/right), rotates the slot assignment and animates x/y/scale/z-index.
- Reusable lesson: distinguish the active item from its visual position; derive variant content from one state record and animate slot changes.
- Caution: source-level examples contain simple interaction patterns; validate repeated clicks, keyboard access, timer races, touch targets and reduced-motion behaviour before reuse.

## Product, retail and interactive experience studies

### Coca-Cola — flavour presentation

- Repository: [coca-cola](https://github.com/divyashrma18/coca-cola)
- Exact locations: [Hero.jsx](https://github.com/divyashrma18/coca-cola/blob/main/vite-project/src/components/Hero.jsx), [Slider.jsx](https://github.com/divyashrma18/coca-cola/blob/main/vite-project/src/components/Slider.jsx).
- Observed mechanism: variant data carries title, description, image paths and background colour; Framer Motion transitions the visible bottle layers and active content.
- Reusable lesson: define variant content as data and coordinate product imagery with colour and copy transitions.
- Caution: keep the active index and transition state synchronised, and make controls and product facts accessible.

### Coffee — scroll-led product/process choreography

- Repository: [coffee](https://github.com/divyashrma18/coffee)
- Exact location: [Hero.jsx](https://github.com/divyashrma18/coffee/blob/main/vite-project/src/components/Hero.jsx).
- Observed mechanism: GSAP timelines reveal hero copy; ScrollTrigger scrubs bean, paper, stream and cup elements across sections.
- Reusable lesson: animate product ingredients and packaging through a sequence that explains transformation, with each element tied to a relevant section.
- Caution: coordinate transforms and pinned/scrubbed motion with responsive layouts; avoid scroll choreography that obscures content.

### PhotoBooth — camera capture and Canvas export

- Repository: [photobooth](https://github.com/divyashrma18/photobooth)
- Exact locations: [PhotoBooth.jsx](https://github.com/divyashrma18/photobooth/blob/main/vite-project/src/components/PhotoBooth.jsx), [PhotoStudio.jsx](https://github.com/divyashrma18/photobooth/blob/main/vite-project/src/components/PhotoStudio.jsx).
- Observed mechanism:
  - React Webcam supplies a video preview.
  - PhotoStudio checks video readiness, draws a frame to Canvas with a selected CSS filter, stores captured stills and composes a downloadable photo strip with html2canvas.
  - A countdown sequences three captures.
- Reusable lesson: separate permission-gated preview, capture state, image processing, result composition and export.
- Caution: some named filter options are approximations rather than geometric effects (for example, the fisheye option applies brightness only in the inspected switch). Add explicit camera permission, denial, track cleanup and local-data/privacy handling before production use.

### Lighthouse, Skincare, Chai Website, Diva Perfume and Pizza Slider

- [light-house](https://github.com/divyashrma18/light-house): [Hero.jsx](https://github.com/divyashrma18/light-house/blob/main/vite-project/src/components/Hero.jsx) uses a video background, a mouse-position-derived beam and Framer Motion entrance choreography. Treat the pointer beam as a decorative desktop enhancement, not an essential or touch-only interaction.
- [skincare](https://github.com/divyashrma18/skincare): [Hero.jsx](https://github.com/divyashrma18/skincare/blob/main/vite-project/src/components/Hero.jsx) uses Framer Motion entrances and GSAP ScrollTrigger to move product imagery between the hero and product sections. Preserve image/content relationships at mobile widths and clean up all timelines.
- [chai-website](https://github.com/divyashrma18/chai-website): [Hero.jsx](https://github.com/divyashrma18/chai-website/blob/main/vite-project/src/components/Hero.jsx), [Section1.jsx](https://github.com/divyashrma18/chai-website/blob/main/vite-project/src/components/Section1.jsx) and [Section2.jsx](https://github.com/divyashrma18/chai-website/blob/main/vite-project/src/components/Section2.jsx) use Framer Motion stagger and layered product imagery. Useful for a restrained editorial product sequence, not as a full brand-system template.
- [divaPerfume](https://github.com/divyashrma18/divaPerfume): [Hero.jsx](https://github.com/divyashrma18/divaPerfume/blob/main/vite-project/src/components/Hero.jsx) divides current/next images into seven background-positioned slices and reveals the next image through CSS transitions. Treat this as a sliced image transition, not a true 3D or shader effect.
- [pizza-slider](https://github.com/divyashrma18/pizza-slider): [Hero.jsx](https://github.com/divyashrma18/pizza-slider/blob/main/vite-project/src/components/Hero.jsx) models each flavour with a central image, side cutouts, per-variant placement/rotation and a coordinated background. Useful for layered food-product composition and variant-specific art direction.

## Additional retrieval status

The following repository trees were retrieved during the research pass: aurora-lights, lily, my-sunflower, butterfly, flower-slider, plant-slider, rainbow-jelly, chaiAnimation, photobooth, light-house, skincare, coca-cola, coffee, chai-website, pizza-slider, masalaMarket and divaPerfume.

The source paths listed above were fetched and selectively inspected. Some repositories were examined only at the component level, not exhaustively. This inventory is not a complete audit of every file or every repository on the account.

## Promotion decisions

Promote these as reusable capabilities:
1. Procedural environment shader architecture.
2. Parametric seeded point geometry.
3. Rest-space-aware deformable material rendering.
4. Precomputed contour data and Canvas reveal.
5. Progressive image-sequence loading with one timeline.
6. State-driven product transitions and spatial slot mapping.
7. Permission-aware camera capture/export architecture.

Keep individual compositions, brand styling, source assets and exact animation choreography as reference-specific. Reimplement mechanisms independently and validate them in a fresh project before calling them production-ready.
