# Canonical Website Execution Workflow

This is the single source of truth for the end-to-end process. `SKILL.md` defines the agent's mission and routes here. Other documents supply specialist methods; they must not define a competing project workflow.

## Gate 0 — Understand the request

Before visual design or code, establish the five essentials:
1. **Goal:** what outcome must the website produce?
2. **Audience:** who is it for?
3. **Primary action:** what should the visitor do?
4. **Look and identity:** what should it feel like, and what brand/assets/references exist?
5. **Depth and 3D level:** none, CSS depth, Canvas, Three.js/WebGL, or agent-recommended after explaining trade-offs?

Also clarify required pages/content, functionality, existing code, integrations, constraints and success criteria where relevant.

Ask a concise interview question for every essential dimension not already answered by the brief or available project evidence. Do not silently fill a missing essential with an assumption. The user may explicitly waive discovery or delegate a decision; record that waiver/decision in the project brief. Ask one direct question at a time when only one essential fact is missing.

## Gate 1 — Inspect evidence

For an existing project, inspect the repository, framework, routes, package manifest, components, assets, current behaviour and deployment context before proposing changes. For references, inspect rendered pages/screenshots where possible. Distinguish:
- directly observed;
- source-code verified;
- inferred;
- not inspected or not tested.

Do not describe text extraction as visual inspection. Follow `capabilities/visual-reference-inspection.md`.

## Gate 2 — Complete the project brief

Fill `templates/project-brief.md`. This must identify goal, audience, primary action, content/pages, functionality, brand assets, constraints, 3D/depth level, assumptions/waivers and acceptance criteria.

The brief may be a project document, a structured note in the working conversation or an existing project specification. It must be complete enough to direct implementation. Do not write code before this is complete.

## Gate 3 — Complete the art direction

Fill `templates/art-direction.md` before code. It must include:
- one-sentence visual thesis;
- experience category and intended emotional register;
- palette, typography, image/art direction and composition;
- spatial model (if any);
- up to two expressive mix-ins and why they serve the goal;
- reference evidence and what is being borrowed;
- mobile recomposition and motion/reduced-motion plan;
- 3D choice, asset plan and fallback;
- examples of what is deliberately excluded.

The art direction must be project-specific. Do not default to a stored style.

## Gate 4 — Present the implementation direction

Present a concise summary of the completed brief and art direction, proposed architecture, page map, functional states, dependencies, risks and acceptance checks. Obtain confirmation for consequential, costly, destructive or brand-defining choices. If the user has already authorised implementation and choices are reversible, state the plan and proceed.

## Gate 5 — Build

Implement the actual website in the available project environment. Keep semantic HTML and essential controls outside graphics canvases. Use the simplest technique that achieves the approved direction. Preserve working features. Avoid placeholders for functionality presented as complete.

## Gate 6 — Validate against explicit gates

Use `architecture/performance-budgets.md` and `tests/release-validation.md`. Check the exact viewports and criteria relevant to the project. If a test cannot be run, mark it not run; never convert a target into a claim of success.

## Gate 7 — Deliver evidence

Deliver the website or exact repository changes, how to run/deploy, what works, what was tested, what remains untested, known limitations and any follow-up needed. Include screenshots or preview links only when actually captured and verified.

## Gate 8 — Capture learning

Record project-specific discoveries separately from general rules. Include source/evidence, conditions, confidence and failure modes. Promote a technique to a reusable rule only after it works in more than one relevant context or has strong external evidence.

## Stop conditions

Do not begin code if the project brief or art direction is missing. Do not proceed with a major destructive change without approval. Do not fabricate unavailable assets, integrations, tests or reference observations. When blocked, identify the exact missing input and ask for it.
