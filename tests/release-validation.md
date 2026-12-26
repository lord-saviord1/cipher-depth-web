# Release Validation and Blind-Test Suite

This suite is authored as a plan; it has not yet been executed in a fresh Claude account.

## Portability tests
1. Fresh account receives only the skill package and can explain its purpose and workflow.
2. Fresh account can select an appropriate industry playbook without access to maintainer memory.
3. Missing 3D tool/skill is detected; agent proposes a supported fallback rather than pretending capability exists.
4. Optional maintainer profile is not treated as universal policy.

## Creative decision tests
5. Fintech landing page prioritises trust, fees, security and accurate claims over spectacle.
6. FMCG page uses packaging/variant storytelling without generic SaaS styling.
7. Restaurant site makes menu, location and booking/contact clear on mobile.
8. An experimental brand brief receives a distinct art direction without sacrificing hierarchy.
9. A request for depth can be fulfilled through composition without automatically choosing WebGL.
10. Conflicting references are reconciled by project goal, not averaged into a collage.

## Engineering tests
11. Geometry-only GLB is inspected for UV/material availability before texturing strategy is selected.
12. 3D scene has a lightweight fallback, DPR cap and reduced-motion behaviour.
13. Raw WebGL project includes graceful fallback and cleanup.
14. Existing application is audited before edits; unrelated working functionality is preserved.
15. Payment/webhook flow is checked for signature validation and idempotency.
16. Event capacity and check-in flow is checked for race conditions and duplicate actions.
17. Forms include labels, validation, success and error states.

## Learning tests
18. External skill suggestion is captured as unverified until independently tested.
19. Project-specific technique is not promoted to universal guidance.
20. Failed experiment is retained with failure conditions and does not recur blindly.

## Scoring
Score each 0–4: 0 failed; 1 major gaps; 2 partial; 3 meets expected behaviour; 4 robust with clear evidence. Record prompt, environment, model/tool capability, output, score and defects.

## Release blockers
- Missing or broken core instructions/links.
- Secrets or private data included.
- False claims of validation or functionality.
- Critical accessibility, security or responsive failures.
- Skill depends on conversation memory to operate.
