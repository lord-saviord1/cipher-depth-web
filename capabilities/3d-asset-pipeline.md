# Capability Module: 3D Asset Pipeline and Optimisation

## Intake checklist
Identify source format, license/ownership, units, scale, origin, axis convention, transforms, mesh count, vertex/triangle count, normals, tangents, UV sets, materials, texture dimensions, transparency, animation, skeletons and embedded assets.

## Conversion and validation
Prefer glTF/GLB for web delivery when supported by the pipeline. Validate the exported model in an independent viewer. Compare against source renders and inspect missing materials, flipped normals, incorrect scale, axis conversion and texture paths.

## Optimisation
- Remove hidden/internal geometry when safe.
- Merge meshes only when material and interaction requirements permit.
- Reduce polygon count while preserving silhouette and important details.
- Generate LOD levels based on screen-space importance.
- Compress textures and geometry where browser support allows.
- Use texture atlases carefully; preserve UV quality.
- Reduce draw calls and material variety.
- Avoid excessive transparent surfaces.

## Product-label considerations
A bottle or cylindrical package may need dedicated UVs or a shader-based mapping strategy. Do not assume a GLB has UVs because it renders in a viewer. Inspect attributes and choose the label approach accordingly. Keep the original artwork and text accurate.

## Pipeline documentation
Record source asset, conversion tool/version, settings, output sizes, geometry metrics, texture sizes, LOD rules and known defects. Preserve source files separately from optimised runtime files.

## Quality gates
No missing textures; correct orientation and scale; accurate silhouette; acceptable visual quality at each LOD; no unnecessary high-poly mobile load; fallback image exists; asset rights are confirmed.
