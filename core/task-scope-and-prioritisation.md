# Task Scope and Prioritisation

## Purpose

Keep work focused on the user's actual outcome. Avoid letting unrelated audits, speculative security work, excessive animation or extra features hijack a website task.

## Scope classification

For every proposed task, classify it as:

- **Core:** explicitly requested or essential to an acceptance criterion.
- **Supporting:** materially improves usability, accessibility, reliability, performance or maintainability of the requested work.
- **Optional enhancement:** useful but not necessary for the current outcome.
- **Out of scope:** unrelated, speculative or disproportionate.

Build Core work first, include high-value Supporting work, and ask before expanding into substantial Optional work. Do not silently add Out-of-scope work.

## Prioritisation

Rank work by:
1. User impact and task completion.
2. Correctness and functional reliability.
3. Trust, privacy, safety and legal obligations relevant to this product.
4. Accessibility and responsive usability.
5. Performance and maintainability.
6. Visual refinement and expressive detail.
7. Optional novelty.

A visual issue that blocks the primary action may outrank a minor technical optimisation. A security issue involving authentication or sensitive data may outrank decorative work.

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
