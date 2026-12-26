# Capability Module: Three.js and React Three Fiber

## Choose the abstraction
Three.js is suitable for imperative scene control. React Three Fiber (R3F) is useful when the scene belongs in a React component tree and declarative lifecycle helps. Do not mix imperative mutation and React state without a clear ownership model.

## Scene architecture
Separate asset loading, scene composition, camera, lighting, interaction, post-processing and fallback. Use Suspense/loading boundaries where appropriate. Keep DOM interface controls outside the canvas where possible.

## Camera and composition
Set camera position, field of view, near/far planes and target intentionally. Check framing at portrait and landscape aspect ratios. Keep product proportions accurate. Use contact shadows and ground planes where they help establish scale.

## Asset handling
Inspect geometry attributes and materials before choosing a shader or texture strategy. Verify UVs exist before expecting image textures to map correctly. Use compressed textures/geometry where supported and sensible. Cache shared assets carefully; dispose resources when ownership ends.

## React lifecycle
Avoid recreating heavy objects on every render. Keep frame-loop work minimal. Use refs for mutable per-frame values rather than triggering React renders each frame. Clean up listeners and custom resources. Watch for route transitions and Strict Mode double-mount behaviour.

## Interaction
Use raycasting and pointer events only where meaningful. Support touch equivalents and avoid tiny 3D-only targets. Keep essential actions in accessible DOM controls.

## Performance
Cap DPR; use LOD and instancing when appropriate; reduce draw calls and shader complexity; lazy-load scenes; pause offscreen; avoid unnecessary post-processing. Provide a static fallback and respect reduced motion.

## Validation
Check geometry, UVs, materials, camera clipping, shadows, transparency, mobile GPU cost, resize, touch, keyboard alternatives, loading failures and fallback.
