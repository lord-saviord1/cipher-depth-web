# Capability Module: Frontend Performance and Validation

## Performance budgets
Set a project-appropriate budget for initial JavaScript, images, fonts, third-party scripts, animation loops and 3D assets. Do not use one universal threshold for every product; record the reason for the budget.

## Measurement
Use browser performance tools and Lighthouse or equivalent audits when available. Measure Core Web Vitals in real user conditions when possible. Distinguish lab measurements from field data. Record device, browser, network and build.

## Common optimisations
- Serve responsive modern image formats with explicit dimensions.
- Lazy-load below-fold images and heavy scenes.
- Preload only critical fonts/assets.
- Split code at meaningful route/component boundaries.
- Avoid unnecessary dependencies and third-party scripts.
- Pause animations when hidden/offscreen.
- Reduce layout shift and expensive re-rendering.
- Cache static assets with appropriate versioning.

## Visual regression
Capture consistent desktop and mobile screenshots. Compare layout, crop, typography, spacing, overflow, overlays and responsive transitions. Keep viewport and browser consistent for comparison.

## Test layers
Static checks → unit/component tests → integration tests → end-to-end journeys → manual visual/accessibility review → production smoke test. Run only what is available and report what was not run.

## Release report
Record build/version, commit, environment, routes tested, devices/viewports, test commands and results, known defects, accessibility/performance findings and rollback path. Never claim a check passed if it was not executed.
