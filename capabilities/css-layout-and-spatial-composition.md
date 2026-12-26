# Capability Module: CSS Layout and Spatial Composition

## Scope
Use CSS for the majority of responsive layout, visual depth and interface motion. It is usually cheaper, more accessible and easier to maintain than a rendering engine.

## Layout primitives
- Grid for two-dimensional relationships, editorial asymmetry, dashboards and product layouts.
- Flexbox for one-dimensional alignment and wrapping.
- Container queries when a component's layout depends on its own available width.
- Logical properties for writing-direction resilience.
- Fluid type and spacing with clamp() and bounded scales.
- Sticky positioning only when it preserves orientation and does not obstruct content.

## Spatial CSS
Use perspective and transform-style for deliberate 3D relationships. Define a coherent transform origin and perspective distance. Keep text readable and avoid transforming large reading surfaces. Use pseudo-elements for layered surfaces and decorative depth where semantics are unnecessary.

## Visual layering
Create a documented layer scale for page background, content, sticky navigation, overlays, dialogs and tooltips. Avoid arbitrary z-index escalation. Establish stacking contexts intentionally; transforms, opacity and positioned elements can create new contexts.

## Responsive behaviour
Use intrinsic sizing, minmax(), min-width:0, flexible media and content-driven breakpoints. Test long strings, translated labels, dynamic content and browser zoom. Avoid fixed heights for text sections.

## Common failures
- Horizontal overflow from fixed widths or unbroken text.
- Sticky elements hidden behind other stacking contexts.
- Clipped focus rings due to overflow hidden.
- Transformed text becoming blurry or hard to read.
- Layout shifts from images without dimensions.
- Mobile viewport assumptions that fail with browser chrome or virtual keyboards.

## Acceptance checks
Keyboard focus remains visible; no unintended horizontal scrolling; content reflows at 200% zoom; overlays stack correctly; long content does not clip; responsive layouts are tested at intermediate widths.
