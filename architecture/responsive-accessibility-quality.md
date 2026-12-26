# Responsive, Accessibility and Quality Engineering

Use this guide with `architecture/performance-budgets.md`, which defines the measurable project baselines.

## Accessibility
Use semantic landmarks and heading order; labels for controls; keyboard navigation; visible focus; sufficient text and non-text contrast; meaningful alt text; accessible names; and clear validation messages. Do not communicate status by colour alone. Provide semantic HTML equivalents for Canvas/WebGL content and keep essential actions outside the canvas.

## Responsive behaviour
Recompose, do not merely shrink. Test navigation, long labels, image crops, overlapping layers, sticky elements, forms, tables, dialogs, orientation and browser zoom. Use the viewport matrix in the performance-budget document, plus intermediate widths around breakpoints.

## Performance
Measure production output where possible. Optimise images, defer noncritical media, reduce JavaScript, avoid unnecessary third-party scripts, reserve layout space, minimise layout shift and measure real page metrics when available. Apply explicit budgets to 3D assets, Canvas particle counts and animation lifecycle.

## Functional QA
Test all links, navigation, CTAs, forms, validation, persistence, authentication boundaries, loading/error/empty/success states, browser back/forward and network failure. Record exactly what was tested, where and with what result.

## Good vs poor implementation
**Good:** a mobile navigation has a keyboard-operable trigger, clear expanded state, focus handling and a sensible close action; the page still works when animation is disabled.

**Poor:** a menu opens only on hover, focus is invisible, the hero text is baked into a canvas, and the mobile layout clips the CTA.

**Good:** a product scene has an accurate static image fallback, semantic product details and a real pause control.

**Poor:** a full-screen WebGL scene is the only way to read product information or reach the purchase action.
