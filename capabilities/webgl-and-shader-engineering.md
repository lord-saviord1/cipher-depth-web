# Capability Module: WebGL and Shader Engineering

For higher-level procedural scene patterns—including ray-integrated environments, parametric point geometry and shader-driven material studies—see [procedural visual systems](procedural-visual-systems.md). This module remains the low-level WebGL engineering foundation.

## When raw WebGL is justified
Use it for bespoke GPU rendering, custom shader fields, procedural scenes or effects that a higher-level library cannot deliver efficiently. Prefer CSS, SVG, Canvas or Three.js when they satisfy the requirement with lower maintenance cost.

## Core concepts
Understand WebGL context creation, buffers, attributes, uniforms, shaders, textures, framebuffers, blending, depth testing, coordinate spaces and GPU resource lifetime. Treat shader inputs and asset attributes as explicit contracts.

## Shader workflow
1. Start with a minimal known-good shader and a single primitive.
2. Add coordinate transforms and camera model.
3. Introduce material/light calculations.
4. Add textures and verify UV mapping.
5. Add effects one at a time.
6. Profile fragment complexity and overdraw.
7. Add resize, cleanup, reduced-motion and fallback behaviour.

## Reliability
Handle context creation failure and context loss. Release buffers, textures, programs and framebuffers. Avoid assuming a high-end GPU or WebGL availability. Do not rely on shader compilation succeeding on every device; surface a fallback.

## Visual integrity
Check colour space, gamma, tone mapping assumptions, normals, winding, transparency, depth sorting and precision. Procedural label mapping may require object-space or local-space assumptions; validate against the real geometry.

## Accessibility and fallback
The rendered canvas should not be the only route to information or action. Provide semantic HTML equivalents and a static product image/illustration fallback.

## Validation
Test multiple browsers, integrated/mobile GPUs, context loss, resize, pixel ratio, thermal/performance behaviour, reduced motion and no-WebGL state.
