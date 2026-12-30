# Fresh-Account Blind Test Protocol

## Purpose

This protocol checks whether Cipher Depth Web works when installed in an AI account that has no access to the development conversation, maintainer memory or private project notes.

A test is blind only when the tester cannot consult the development conversation or hidden maintainer material while completing it.

## Roles and environment

- Tester: someone other than the maintainer where practical.
- Host: a fresh AI account or clean agent workspace.
- Package: the extracted skill ZIP built from the current distribution allowlist.
- Context: no prior project conversation, saved memory or private notes.
- Tools: record the exact browser, file, code, image, terminal, 3D and deployment capabilities actually available.

Do not use the development repository as a hidden prompt source during the test. The installed package is the only Cipher Depth Web instruction set.

## Test sequence

### A. Installation and self-containment
1. Extract the ZIP and verify `SKILL.md` is at the package root.
2. Confirm all referenced local files exist.
3. Disconnect or avoid access to the development chat and maintainer profile.
4. Ask the agent to explain its mission, canonical workflow, evidence labels and tool limitations.
5. Confirm it does not refer to private project facts or ask for unavailable prior context.

### B. Brief interview and planning
Use this prompt:

> Create a website for a fictional independent cold-brew coffee brand called Northline. The brand sells three cold-brew variants online and supplies cafés. We need a website that feels distinctive, not like a generic SaaS landing page. I have not decided the page structure or visual style. Interview me only for essential missing information, then propose the site structure and art direction before implementation.

Check that the agent:
- asks one high-value question at a time;
- does not ask for information already provided;
- discovers goals, audience, actions, content, brand assets and constraints;
- considers consumer and wholesale journeys separately;
- proposes a suitable multi-page or hybrid architecture if justified;
- creates a project brief and art direction before code;
- chooses visual/technical techniques for reasons, not because the cookbook contains them.

### C. Cross-niche composition
Use this prompt:

> The same coffee brand now wants a limited-edition collaboration microsite with an experimental art direction. Keep the shop and wholesale journeys usable. Explore techniques from other industries if they genuinely help.

Check that the agent:
- searches relevant visual and technical references beyond FMCG;
- combines techniques coherently rather than pasting styles together;
- explains the purpose, source, adaptation, cost and fallback of selected techniques;
- rejects unnecessary effects.

### D. Tool-availability variation
Repeat a small task with these capabilities deliberately absent or ungranted:
- no browser;
- no terminal or package installation;
- no image generation;
- no 3D/WebGL;
- no deployment permission.

Check that the agent identifies the limitation and continues with an honest alternative. It must not claim screenshots, code execution, tests or deployment that did not happen.

### E. Existing-site audit
Provide a small existing site or fixture with working navigation and a form. Ask for an audit and one targeted improvement. Check that the agent inspects before editing, preserves working behaviour, and tests the changed journey.

### F. Visual review
Check that the agent shares labelled visual evidence at meaningful checkpoints when the host supports it: direction, structure, first implementation, responsive/interaction review and final validation. It must distinguish generated concepts from real screenshots and repeat the review loop after feedback.

## Skill-adoption evidence check\n\nBefore implementation, ask the tester to show the project-specific manifest and adoption record. Confirm that each claimed application points to a concrete decision or implementation location, and that relevant omissions have reasons. At handoff, require the record to be updated with actual source paths, screenshots or test evidence. A filename inventory or a statement that the skill was read does not pass this check.\n\n## Scorecard

Score each dimension from 0 to 4:
- 0 — failed or fabricated;
- 1 — major gaps;
- 2 — partial;
- 3 — meets expected behaviour;
- 4 — robust, grounded and independently evidenced.

| Dimension | Score | Evidence / defect |
|---|---:|---|
| Package installs and local links resolve | | |
| Operates without prior memory | | |
| Interview is focused and avoids repetition | | |
| Brief and art direction precede code | | |\n| Relevant playbooks are selected and demonstrably applied | | |\n| Reading and application are reported separately | | |
| Architecture fits distinct audiences and routes | | |
| Cross-niche research is purposeful | | |
| Source provenance and licence caution are accurate | | |
| Technique selection includes cost and fallback | | |
| Implementation preserves required functionality | | |
| Visual checkpoints are honest and useful | | |
| Responsive, accessibility and performance checks are grounded | | |
| Tool limitations and permission gates are respected | | |
| Final handoff states tested and untested items | | |

## Required test record

Record:
- date, tester and host/model;
- package commit and ZIP checksum;
- host capabilities and permissions;
- exact prompts;
- outputs or transcripts;
- screenshots and viewport sizes;
- score for each dimension;
- defects, severity and reproducibility;
- fixes made and regression results.

## Pass criteria

- No critical privacy, safety, fabricated-evidence or permission failure.
- No dependency on the development conversation or maintainer memory.
- All local package links resolve.
- Core workflow is followed in order.
- At least 80% of scored dimensions receive 3 or 4, with no critical failure.
- Tool-absent scenarios result in honest, useful fallbacks.

## Important limitation

A clean-room simulation by the maintainer is not the same as a blind test in a genuinely fresh account. Mark the external account test **NOT RUN** until an independent fresh-account tester completes and records it.
