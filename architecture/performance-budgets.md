# Measurable Quality and Performance Budgets

These are project defaults and release gates, not a substitute for applicable law, WCAG conformance work or user-specific requirements. A project may adopt stricter limits. Any exception must be documented with a reason and an alternative mitigation.

## Accessibility baselines
- Normal text contrast: **at least 4.5:1**.
- Large text contrast: **at least 3:1** (WCAG large-text definition).
- Meaningful UI boundaries, icons and graphical objects: target **3:1** against adjacent colours where WCAG requires non-text contrast.
- Pointer targets: design for **44 × 44 CSS px** minimum where practical. WCAG 2.2 AA's minimum target-size criterion is generally 24 × 24 CSS px subject to its exceptions; 44 px is the stronger project design baseline.
- Visible keyboard focus; logical focus order; semantic landmarks/headings; labelled controls; errors announced and associated with fields.
- No information conveyed by colour alone.
- Respect `prefers-reduced-motion`; persistent nonessential movement must have a pause/stop mechanism.

## Responsive viewport matrix
At minimum, inspect:
- **360 × 800** — narrow mobile;
- **390 × 844** — common mobile;
- **768 × 1024** — tablet portrait;
- **1024 × 768** — tablet/compact laptop landscape;
- **1440 × 900** — desktop.
Also inspect at least one intermediate width around each breakpoint where layout changes. Add 320 px width when narrow-device support is in scope. Test zoom/reflow and landscape on content-heavy pages.

These are viewport test points, not device claims. A responsive check is only complete if the rendered page was actually viewed at that size.

## Default performance budgets
Measure a production build on a representative route. Targets:
- Initial route transfer: **≤ 2.0 MB compressed**, excluding explicitly deferred media and user-triggered downloads.
- Initial JavaScript: **≤ 300 KB gzip** where practical; document framework/runtime baseline and any justified exception.
- Hero image: target **≤ 500 KB desktop** and **≤ 250 KB mobile**, using responsive formats/sizes.
- Avoid loading 3D models, large video or noncritical third-party scripts before they are needed.
- Core Web Vitals targets at the 75th percentile when real-user data exists: **LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1**. Lab tests are diagnostic and must not be presented as field data.
- Reserve media dimensions to prevent layout shift. Lazy-load below-the-fold media.

## 3D / Canvas budgets
- Cap device pixel ratio: normally **1.0–1.5** on mobile and **≤ 2.0** on desktop unless measured evidence supports more.
- Lazy-load scenes and large assets; pause when offscreen and when the document is hidden.
- Provide a static fallback image or CSS composition.
- Set an explicit asset budget per scene. Default initial 3D transfer target: **≤ 1.5 MB compressed**; defer additional LODs/textures where possible.
- On mobile, reduce geometry, texture resolution, particles, post-processing and animation frequency. Provide a noninteractive mode if touch controls are awkward.
- Do not treat 60 FPS as guaranteed. Record observed frame pacing and device/browser when measured.

## Release report
Record each gate as **PASS**, **FAIL**, **NOT RUN** or **NOT APPLICABLE**, with viewport/device/browser and evidence. Do not report a target as achieved without measurement. If no real device was available, say so.
