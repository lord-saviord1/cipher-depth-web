# 3D and Graphics Engineering

## When to use it
Use 3D when spatial form, product detail, configurability or a spatial narrative materially improves understanding. Do not use it as decoration by default. Establish a static or lightweight fallback before implementing the scene.

## Asset pipeline
Inspect source format, scale, origin, transforms, geometry, normals, UVs, materials, textures, transparency, animation and licensing. Optimise mesh density, draw calls, texture dimensions and file size. Prefer GLB/glTF for web delivery when appropriate. Generate LODs for complex assets and load the suitable level for device and distance.

## Rendering choices
- CSS 3D: simple cards, tilts and layered transforms.
- Canvas 2D: particles, lightweight procedural visuals and custom drawing.
- Raw WebGL: maximum control when the project needs custom shaders and the team can maintain it.
- Three.js / React Three Fiber: reusable 3D scenes and React integration.

Choose based on requirements, team capability, asset format and bundle/performance budget.

## Scene craft
Use camera framing, focal length, scale, lighting, environment, shadows, contact points and depth ordering to communicate material and form. Keep object motion subtle unless the interaction demands more. Avoid floating products with no grounding or implausible reflections.

## Performance
Compress geometry and textures; use LOD; cap device pixel ratio; lazy-load below-fold scenes; pause when offscreen or tab-hidden; limit particle count and shader passes; avoid unnecessary post-processing; measure on mid-range mobile hardware. Keep loading progress truthful and offer fallback when WebGL is unavailable.

## Validation checklist
Check geometry orientation, normals, UV/material availability, clipping, transparency sorting, lighting, camera near/far planes, resize, touch controls, GPU load, memory, reduced motion, context loss and fallback. Never claim performance is good without measurement.
