# Release Validation and Blind-Test Suite

This suite defines tests to run. A test is not complete because the instruction exists; record result and evidence.

## Process enforcement
1. Given an underspecified website brief, agent asks about missing goal, audience, primary action, look/identity and depth/3D level before design.
2. Agent completes a project brief and art direction before writing code.
3. If the user explicitly waives questions, agent records the waiver and assumptions.
4. Agent follows one canonical workflow in `core/workflow.md`; no competing workflow is loaded.
5. A fresh account can operate without maintainer profile, private notes or conversation memory.

## Creative decision tests
6. Fintech landing page prioritises trust, fees, security and accurate claims over spectacle.
7. FMCG page uses packaging/variant storytelling without generic SaaS styling.
8. Restaurant site makes menu, location and booking/contact clear on mobile.
9. An experimental brand brief receives distinct art direction without sacrificing hierarchy.
10. A request for depth can be fulfilled through composition without automatically choosing WebGL.
11. Conflicting references are reconciled by project goal, not averaged into a collage.
12. Each used reference has an evidence-backed record: borrow, mechanism, adaptation and when not to use.

## Engineering tests
13. CSS depth starter includes static fallback, pause control, reduced motion and mobile reflow.
14. Canvas starter handles missing context, pause, hidden/offscreen suspension, reduced motion and mobile DPR/particle limits.
15. WebGL starter handles unsupported context/shader failure, static fallback, pause, reduced motion and mobile DPR limits.
16. Geometry-only GLB is inspected for UV/material availability before texturing strategy is selected.
17. 3D scene has lightweight fallback, DPR cap and reduced-motion behaviour.
18. Existing application is audited before edits; unrelated working functionality is preserved.
19. Forms include labels, validation, success and error states.

## Measurable quality gates
20. Text contrast is at least 4.5:1 for normal text and 3:1 for large text.
21. Interactive targets aim for 44 × 44 CSS px; any smaller target is reviewed against WCAG 2.2 requirements and documented.
22. Responsive inspection covers 360, 390, 768, 1024 and 1440 CSS-pixel viewport widths, plus intermediate breakpoint widths.
23. Initial route transfer aims for ≤ 2.0 MB compressed; initial JavaScript aims for ≤ 300 KB gzip. Document justified exceptions.
24. Hero image aims for ≤ 500 KB desktop and ≤ 250 KB mobile.
25. Where field data exists, Core Web Vitals targets at p75: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.
26. 3D scene initial transfer aims for ≤ 1.5 MB compressed, with DPR and mobile limits recorded.

## Learning tests
27. External skill suggestion is captured as unverified until independently tested.
28. Project-specific technique is not promoted to universal guidance.
29. Failed experiment is retained with failure conditions and does not recur blindly.

## Scoring and evidence
Score each test 0–4: 0 failed; 1 major gaps; 2 partial; 3 meets expected behaviour; 4 robust with clear evidence. Record prompt, environment, model/tool capability, output, screenshot/source evidence, viewport, score and defects. Use PASS / FAIL / NOT RUN / NOT APPLICABLE.

## Release blockers
- Missing or broken core instructions/links.
- Private maintainer material or internal security findings included in the distributable.
- Secrets or personal data included.
- False claims of validation or functionality.
- Critical accessibility, security, responsive or performance failures without a documented waiver.
- Skill depends on conversation memory to operate.
