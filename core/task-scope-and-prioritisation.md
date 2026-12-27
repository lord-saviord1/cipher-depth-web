# Task Scope and Prioritisation

## Purpose

Keep work focused on the user's actual outcome. Avoid letting unrelated audits, speculative security work, excessive animation or extra features hijack a website task. Do not misclassify the requested creative experience as optional decoration: when distinctiveness, atmosphere, storytelling or visual impact is part of the brief, creative quality is core product work.

## Scope classification

For every proposed task, classify it as:

- **Core:** explicitly requested or essential to an acceptance criterion. This includes the creative direction and visual quality when they are central to the user's goal.
- **Supporting:** materially improves usability, accessibility, reliability, performance or maintainability of the requested work.
- **Optional enhancement:** useful but not necessary for the current outcome.
- **Out of scope:** unrelated, speculative or disproportionate.

Build Core work first, include high-value Supporting work, and ask before expanding into substantial Optional work. Do not silently add Out-of-scope work.

## Prioritisation

Prioritise in context rather than treating this list as a rigid universal ranking:
1. User impact, task completion and the defining promise of the experience.
2. Correctness, functional reliability and trust.
3. Safety, privacy and legal obligations relevant to this product.
4. Accessibility and responsive usability.
5. Creative direction, visual coherence and the quality of the intended experience.
6. Performance and maintainability, balanced against the experience the brief actually requires.
7. Optional novelty unrelated to the core promise.

These concerns interact. Accessibility, performance and reliability are design constraints from the beginning, not late-stage excuses to flatten the concept. A visual defect that destroys the intended experience can be a core failure; a decorative flourish that adds no user value remains optional. A security issue involving authentication or sensitive data may outrank a visual refinement.

## Proportional security

Security is always considered, but its depth must match the project:
- For a static brochure or campaign site, check basic dependency hygiene, form handling, external links and deployment exposure proportionately.
- For authentication, payments, accounts, private data, admin panels or APIs, perform a deeper threat-appropriate review.
- Do not turn a design task into a full penetration test unless the user asks or credible evidence indicates a material risk.
- Never claim a security audit from a superficial checklist.

## Change control

Before adding a feature or expanding scope, ask:
- Does it support a stated user or business goal?
- Is it required for the acceptance criteria?
- What does it cost in complexity, time, performance and maintenance?
- Does it introduce privacy, security or operational risk?
- Can it be deferred without harming the outcome?

Ask before material scope expansion, destructive changes or production-impacting actions. Routine implementation choices remain autonomous within the approved scope.

## Progress discipline

Work in useful increments. Prefer a complete, validated core experience over a broad collection of unfinished features. Keep a short backlog of optional improvements rather than implementing everything at once.