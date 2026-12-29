# Capability Module: Canvas 2D Graphics

For advanced Canvas patterns such as precomputed contour reveals, image-sequence playback and capture/export workflows, see [procedural visual systems](procedural-visual-systems.md). This module remains the low-level Canvas lifecycle and performance foundation.

## Appropriate uses
Particles, generative textures, ambient networks, custom charts when native SVG is unsuitable, image processing and lightweight visual atmospheres. Prefer HTML/SVG for interface elements and text.

## Architecture
Separate scene state, drawing, input and lifecycle. Use requestAnimationFrame for rendering. Resize the backing store for device pixel ratio but cap DPR to control cost. Keep CSS dimensions separate from canvas pixel dimensions.

## Performance
- Reuse objects; avoid per-frame allocations.
- Limit particle count and expensive compositing.
- Avoid unnecessary full-canvas clears if a controlled trail is intended.
- Pause when document is hidden or canvas is offscreen.
- Use OffscreenCanvas only when browser support and complexity justify it.
- Avoid expensive pixel reads on every frame.

## Interaction
Map pointer coordinates through the canvas bounding rectangle and account for scale. Support touch and pointer cancellation. Do not make essential controls canvas-only.

## Accessibility and fallback
Canvas content is not inherently accessible. Provide equivalent semantic HTML, descriptions or controls. Respect reduced motion and offer a static fallback. Handle context/initialisation failure.

## Validation
Test resize, DPR, orientation, tab visibility, offscreen pause, pointer/touch, reduced motion, CPU/GPU use and fallback. Measure rather than guessing.
