# Capability Module: Procedural Visual Systems

## Purpose

Choose and engineer original visual systems from code rather than treating animation as a collection of effects. This module covers procedural environments, parametric point geometry, deformable materials, image-derived raster art, frame-sequence storytelling and interactive product transitions.

It complements:
- webgl-and-shader-engineering.md for raw WebGL context, shader and GPU lifecycle fundamentals;
- canvas-2d-graphics.md for Canvas architecture and performance;
- motion-systems.md for GSAP, Framer Motion, CSS and lifecycle;
- code-generated-audiovisual-production.md for shared audiovisual timelines, deterministic rendering and audio.

Do not load or use every technique in one project. Select the smallest rendering architecture that can produce the intended visual result at the required fidelity.

## Rendering families and selection

| Family | Best fit | Main implementation | Main cost |
|---|---|---|---|
| Procedural environment | Atmosphere, landscapes, skies, water, smoke, light | Fragment shader with ray/volume sampling and procedural noise | Per-pixel shader complexity |
| Parametric point geometry | Organic objects, botanical forms, particles and fine surface detail | CPU geometry generation plus GPU point/line buffers | Geometry count, point size and overdraw |
| Deformable volumetric material | Soft, cuttable, translucent or elastic product forms | Mesh simulation plus WebGPU/WebGL material passes | Simulation complexity, memory and GPU support |
| Image-derived contour art | Stylised illustrations from a known source image | Offline image analysis to colour/contour regions, then Canvas reveal | Data size and fixed source resolution |
| Frame-sequence narrative | Cinematic product or process storytelling | Image sequences drawn to Canvas and driven by a single timeline | Asset download, decode and memory |
| State-driven product transition | Variant browsing and product comparison | Semantic state plus CSS/Framer Motion/GSAP transitions | State synchronisation and interaction clarity |
| Live camera/image effects | Photo booths, previews and capture tools | getUserMedia, Canvas processing and explicit export | Permissions, privacy, device variation and memory |

Use CSS/SVG for simple graphic motion, Canvas for custom 2D drawing, WebGL for custom GPU rendering, WebGPU for advanced compute/render pipelines where support is acceptable, and Three.js/R3F when scene graph and asset tooling reduce complexity.

## 1. Procedural environment shaders

### Mechanism

Represent the environment as a view-dependent scene evaluated per pixel. Build the scene from independently understandable fields: sky, atmospheric glow, stars, auroral curtains, distant silhouettes, ground, reflection and surface detail. A ray direction determines which layers contribute to the final pixel.

For volumetric light, sample along the view ray between physically or artistically chosen near/far bounds. Accumulate emission with a step size derived from the interval. Use jitter within the first step to reduce visible banding. Domain-warped noise can create folded curtains; altitude profiles define where emission begins and fades; directional striations add structure.

A reflected ground or water surface can reuse the above-horizon scene function with a reflected ray, then combine it with surface roughness, Fresnel weighting and distance fade. This is more coherent than painting an unrelated reflection texture.

### Recipe

1. Define camera basis, field of view and ray direction from pixel coordinates.
2. Define a small set of scene functions with explicit inputs and outputs.
3. Build the primary atmospheric or material field independently.
4. Add secondary layers such as stars, distant silhouettes and ground.
5. Reuse the sky/environment function for reflections where appropriate.
6. Apply exposure, tone mapping, gamma and subtle dithering in a deliberate colour pipeline.
7. Expose art-direction parameters as uniforms rather than scattering constants through shader code.
8. Create a named timeline of parameter states and interpolate between them in JavaScript.
9. Add a low-cost still or CSS/image fallback before polishing shader details.

### Trade-offs

- A 48-step ray integration is a source-specific quality choice, not a universal default. Sampling cost multiplies with pixel count and the number of active fields.
- Use adaptive internal resolution, a quality setting or a cheaper mobile shader when needed.
- Avoid expensive recursive-looking work: a reflection that evaluates the whole sky/environment can approximately double relevant shader work.
- Keep noise octaves, loop counts and branching intentional. Profile on integrated/mobile GPUs.
- Use deterministic seeds for reproducible meteor, star or particle events.
- Do not imply physical accuracy when the model is art-directed or approximate.

## 2. Parametric point-cloud objects

### Mechanism

Define an object as one or more parametric surfaces. For each surface, map parameters such as longitudinal position, width, curvature, twist, droop and ripple into 3D coordinates. Sample points over the surface and assign colour from position, normal, lighting and controlled variation.

Store point attributes in typed arrays and upload them once as static GPU buffers when the geometry does not change. Use separate buffers for surface points, connecting lines and fine hairs or filaments. Animate small deformations in the vertex shader using time and per-point seeds rather than rebuilding all geometry each frame.

### Recipe

1. Define a local coordinate frame for each object or component.
2. Write a parametric surface function that returns position and, where needed, a normal.
3. Sample the surface with a deliberate density distribution; increase density only where silhouette or detail requires it.
4. Generate point, line and filament layers independently.
5. Use a seeded PRNG so the same parameters produce the same composition.
6. Pack position, colour, direction, seed and flags into compact typed arrays.
7. Upload static geometry once; animate in the shader with low-amplitude, bounded functions.
8. Add pointer-controlled camera/object rotation with easing and idle movement that yields to user input.
9. Cap device pixel ratio, resize buffers correctly and provide pause/static fallback.

### Useful applications

Botanical forms, hair/fur, dust, fibres, stars, stippled illustrations, granular product surfaces and abstract material studies. A point cloud is a rendering language, not automatically the best representation for every organic object.

### Trade-offs

- Point sprites can look soft or sparse at small sizes and can become fill-rate limited at high density.
- Use a mix of point surfaces, linework and conventional geometry when silhouette quality requires it.
- Build geometry once when possible; avoid per-frame JavaScript allocation and buffer uploads.
- Keep alpha blending and depth behaviour deliberate. Separate layers if they need different blending or depth rules.

## 3. Deformable and translucent product materials

### Mechanism

A convincing soft translucent object can require two distinct systems:

1. A deformable mesh or volume simulation that updates the object's shape.
2. A renderer that interprets the deformed surface as a light-transmitting material.

The Rainbow Jelly source is a high-complexity example. Its CPU-side simulation uses tetrahedral volume elements, edge/shape/volume compliance, damping, bounded grabbing and cutting operations. The WebGPU renderer uses multiple passes, including a back-face depth pass to estimate view-ray thickness. The main material pass uses that thickness for absorption, refraction, Fresnel response, layered colour bands and internal scattering. Rest-space coordinates keep band colours and surface embossing attached to the material as it deforms.

### Recipe

1. Start with a static mesh and a physically plausible material approximation.
2. Decide whether deformation is essential. If not, animate a small set of shape parameters or use a vertex shader.
3. If a true soft body is required, choose a documented simulation method and define stability limits, fixed timestep, substeps and damping.
4. Keep rest positions separate from current positions so material features remain attached through deformation.
5. Build a simple opaque renderer first; add transmission only after geometry and normals are correct.
6. For thickness-aware transmission, render back-face depth to a texture and compare it with front-face depth along the view ray.
7. Apply absorption/scattering using the measured or approximated thickness, then refraction and Fresnel edge response.
8. Add seams, bubbles, embossing or stripes as separate material features driven by rest-space coordinates.
9. Detect WebGPU availability, adapter/device failure and device loss. Supply a static image or simpler renderer fallback.
10. Test cut/deformation stability, memory use, device support and frame time before considering the feature production-ready.

### When not to use it

Do not build a deformable volume simulator for an ordinary product hero. Use a real 3D model, a pre-rendered turntable, a short video, a static pack image or a lightweight CSS presentation when interaction does not justify simulation.

## 4. Image-derived contour and region art

### Mechanism

An image can be analysed ahead of time into a compact set of colour regions, each represented by a colour, contour points, centre and area. The browser then draws those regions progressively on Canvas. This creates a reveal that feels like an illustration being assembled from colour fragments without running expensive image segmentation on every visit.

### Recipe

1. Treat the source image and its usage rights as explicit inputs.
2. Perform image segmentation/region extraction offline or during a controlled build step.
3. Store region colour, contour/point data, centre and optional area metadata.
4. Sort regions by an authored reveal order: area, position, semantic group or seeded shuffle.
5. Draw at a fixed logical resolution and scale the Canvas to the viewport.
6. Reveal a bounded number of regions per frame using requestAnimationFrame.
7. Offer a static source image fallback and stop the animation when complete.

### Trade-offs

- Precomputed contour datasets can become very large; compress, quantise, simplify contours and avoid shipping unnecessary coordinates.
- The output is tied to the source image and segmentation. It is not a general-purpose procedural flower or geometry generator.
- Use Canvas paths or batched geometry if thousands of fillRect calls become expensive.
- Do not perform full-resolution pixel analysis on the main thread at page load.

## 5. Frame-sequence storytelling

### Mechanism

Use authored image sequences when the desired motion is cinematic and exact art direction matters more than real-time physical simulation. A Canvas displays the nearest available decoded frame while a single GSAP timeline maps scroll progress or playback time to a frame index.

The strongest pattern observed in the chai and Masala Market projects is a progressive loading strategy: load coarse temporal samples first, then fill intermediate frames. This makes the full action recognisable sooner and avoids a blank sequence while every frame downloads. Desktop and mobile can use different sequence dimensions or framing.

### Recipe

1. Storyboard the sequence and identify narrative chapters, hold points and content handoffs.
2. Export ordered, consistently named frames with a known frame count and dimensions.
3. Build a single timeline with named labels and one mapping from timeline time to sequence frame.
4. Load sparse frames first, then progressively request denser samples.
5. Draw the closest decoded frame when the exact target frame is not ready.
6. Preload the next chapter around the current scroll position; avoid decoding every frame at once on constrained devices.
7. Use separate mobile framing or a mobile sequence when cropping the desktop composition would break the story.
8. Keep copy and controls in semantic HTML above or beside the Canvas.
9. On reduced motion, show a coherent still or simplified sequence and preserve all content.
10. Handle missing frames, decode errors, resize, scroll refresh and page visibility.

### Performance and integrity

- Budget decoded image memory, not just compressed download size.
- Use a bounded decode queue and release references to frames that are no longer needed when the sequence is large.
- Do not assume a frame sequence is cheaper than video. Compare file size, decode cost, seeking behaviour and hosting.
- Keep scroll native. Pinned scenes must not trap users or block access to following content.
- Provide a non-animated route through the same information.

## 6. State-driven product transitions

### Mechanism

For variant sliders, use a single source of truth for the active item. Keep content, image, background, accent, accessibility label and next/previous state in the same data record. Animate outgoing and incoming layers with stable keys and a defined transition window. The active state should change predictably and remain synchronised with the visible product.

For radial or orbit-style product selectors, model each item as a stable identity assigned to a spatial slot. Rotate the slot mapping, not the product data itself. Keep the selected item explicit.

### Recipe

1. Define the product/variant data model.
2. Store one active index or stable ID.
3. Derive all visible copy, images, colours and selected indicators from that state.
4. Animate outgoing/incoming elements with presence handling and consistent timing.
5. Lock or queue repeated input during transitions; do not allow timers to desynchronise content and imagery.
6. Support keyboard, touch and labelled previous/next controls.
7. Preserve a useful static first state and do not make the slider the only route to product facts.
8. Keep product names, variant facts and purchase actions readable at mobile widths.

Do not copy timing hacks or decorative transitions from a demo without checking race conditions, state consistency, keyboard access and touch behaviour.

## 7. Live camera and image processing

### Mechanism

A camera experience combines a permission-gated media stream, a preview element, a capture state machine and an export pipeline. A Canvas can draw a captured video frame with a selected filter, then produce a still image or composed photo strip.

### Recipe

1. Explain why camera access is needed before requesting permission.
2. Request camera access only after an explicit user action.
3. Provide a clear denial, unavailable-device and permission-revoked state.
4. Stop all media tracks when leaving the experience.
5. Check video readiness and intrinsic dimensions before drawing.
6. Apply supported Canvas filters or a real geometric shader for effects such as fisheye; do not label a colour filter as a fisheye warp.
7. Use object URLs or bounded storage for captured images; avoid unbounded base64 data URLs for many high-resolution photos.
8. Make capture, retake, download and deletion explicit.
9. State whether images remain local or are uploaded; do not upload without consent.
10. Validate on mobile browsers, front/rear cameras, orientation changes and permission-denial paths.

## Shared production architecture

For complex visual systems, keep these concerns separate:

- **Creative direction:** named scene states, parameter ranges, palette and narrative beats.
- **Geometry/data:** generated or precomputed shapes, meshes, point attributes and frame assets.
- **Renderer:** Canvas, WebGL or WebGPU code that turns state into pixels.
- **Timeline:** one source of truth for time, scroll progress or interaction state.
- **Input:** pointer, touch, keyboard and accessibility controls.
- **Lifecycle:** resize, visibility, offscreen pause, context/device loss and cleanup.
- **Fallback:** static, reduced-motion or lower-quality rendering that preserves meaning.

Prefer explicit typed data contracts between layers. Avoid mixing DOM selection, simulation, camera math, timeline decisions and shader source into one unmaintainable component.

## Cross-cutting quality gates

- Provide a useful static first render before starting expensive animation.
- Respect prefers-reduced-motion and persistent-motion pause requirements.
- Pause or lower rendering when hidden/offscreen where practical.
- Cap device pixel ratio and expose quality settings for GPU-heavy scenes.
- Handle WebGL context loss and WebGPU device loss.
- Keep essential text and controls in semantic HTML.
- Support keyboard and touch; pointer-only interactions are insufficient.
- Use deterministic seeds for authored procedural output and fixed timesteps for repeatable exports.
- Keep mobile as a distinct art-direction and performance target.
- Measure frame time, memory, decode behaviour and input latency on representative devices.
- Record whether the result was source-inspected, rendered, executed, profiled or tested. Never promote an unexecuted recipe as validated.

## Source studies

See [Divyashrma18 visual systems](../references/external/divyashrma18-visual-systems.md) for exact repository paths, source observations, evidence status and licence caveats. Apply [the procedural media validation matrix](../tests/procedural-media-validation.md) before promoting a new implementation to validated. The source studies inform the mechanisms in this module; they are not code templates and their visual identities must not be copied.


## Renderer comparison for hero visuals

A hero surface or environment can define the entire visual identity. Do not select a renderer only because it is familiar or easy to write. Also do not escalate to WebGL merely to demonstrate technical range.

### When to compare

Prototype at least two plausible approaches when all are true:
- the procedural visual is a primary focal point or repeated brand motif;
- surface fidelity, lighting, deformation, transparency, depth or visual richness materially affects the concept; and
- the alternatives are feasible in the available environment.

For a simple flat illustration or bounded 2D motion, a reasoned CSS/SVG/Canvas choice is enough. For a critical hero surface, a useful comparison might be Canvas 2D versus a small fragment shader, or CSS/SVG versus Canvas where layering and texture matter.

### Comparison procedure

1. Write a visual target in observable terms: silhouette, material response, highlight shape, motion character, depth, texture scale and required interaction.
2. Build a small representative prototype in each candidate renderer. Match viewport, framing, palette, lighting intent and motion state so the comparison is fair.
3. Capture actual rendered screenshots at the same desktop and mobile dimensions. Label prototypes and viewports. If browser rendering is unavailable, compare source/technical feasibility only and mark visual comparison **NOT RUN**.
4. Score each candidate from 0–4 for visual fidelity to target, responsive control, interaction needs, accessibility/fallback, implementation complexity and measured performance. Do not let code novelty substitute for the rendered result.
5. Select the simplest renderer that meets the visual target. If the more complex renderer wins only marginally, prefer the simpler option.
6. Record the chosen renderer, rejected alternative, evidence, trade-off and fallback in the art direction/adoption record.

### Surface-specific checks

For liquid, glass, enamel, metal, steam or other material-led surfaces, assess whether the renderer can produce the needed:
- silhouette and edge definition;
- coherent key/fill reflections and contact shadows;
- roughness or highlight spread;
- translucency/refraction only when visually necessary;
- motion that follows the material rather than arbitrary noise;
- stable mobile crop and legibility over/around the surface.

A shader is justified when its view-dependent lighting, distortion, layered fields or per-pixel material response materially improves the target. It is not justified merely because the surface is called liquid. Keep the Canvas/CSS/SVG or static still fallback useful and test shader compilation/context-loss failure where applicable.
