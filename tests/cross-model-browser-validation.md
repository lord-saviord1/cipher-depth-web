# Cross-Model and Cross-Browser Validation

## Purpose

This protocol tests whether Cipher Depth Web produces consistently strong websites across different AI models, fresh accounts and browser environments. It separates the quality of the instructions from the strengths, limitations and tool access of a particular host.

A model's reputation is not evidence of output quality. Prior user experience may guide which model is tried first for a task, but the rendered artifact decides whether the result passes.

## Test principles

- Use the same brief, assets, constraints and skill ZIP for comparable model runs.
- Use fresh accounts or clean workspaces without access to the development conversation, maintainer memory or private notes.
- Record the model/provider, model version if visible, date, skill version, tools, permissions and browser environment.
- Do not assume every model has the same browser, terminal, image, code or deployment capabilities.
- Keep research/planning quality, implementation quality and rendered visual quality as separate scores.
- Do not award visual-quality points for complex code, number of effects, framework choice or length of explanation.
- Never present generated concepts, static mock-ups or code previews as real browser screenshots.
- Do not rank models from a single prompt. Repeat with multiple briefs and equivalent conditions.

## Model comparison procedure

For each participating model:

1. Install the exact same extracted skill ZIP in a clean account/workspace.
2. Provide the same brief and source assets.
3. Ask the model to complete discovery and art direction before implementation, following the skill.
4. Require a concise reading manifest and adoption record: relevant skill files, instructions, implementation locations and deliberate omissions. Score actual adoption separately from claims that the package was read.\n5. Require a concise record of its design rationale and selected implementation approach.
6. Have it build the same representative page and one meaningful interaction.
7. Capture actual browser output at the same desktop and mobile viewports where browser tooling is available.
8. Inspect the same key states and record any unavailable tools or untested behaviour.
9. Score skill adoption and the artifact independently of the model's explanation.
10. Repeat on another brief before drawing a general conclusion.

### Task allocation observations

Models may be assigned different roles based on observed performance in a particular environment, such as research, brainstorming, source-code analysis, implementation or visual art direction. Treat these as provisional working hypotheses, not fixed truths. Re-evaluate when model versions, tools, prompts or task types change.

If the user has a known preference based on repeated experience, use it to guide the initial workflow while still validating the output. A model that is useful for brainstorming or technical exploration must not automatically be treated as the strongest visual designer.

## Skill-adoption scorecard\n\nScore separately from rendered visual quality:\n- **0:** no manifest; unsupported claims of skill use.\n- **1:** package named, but relevant instructions not identified.\n- **2:** relevant files selected, but application/omissions are vague.\n- **3:** relevant instructions map to concrete decisions and code locations; omissions are reasoned.\n- **4:** adoption is traceable from brief through implementation and validation, with limitations and evidence accurately reported.\n\nDo not award adoption points for a long reading list alone.\n\n## Visual quality scorecard

Score each category from 0 to 4:

- **0 — Failed:** absent, broken or actively harms the experience.
- **1 — Weak:** major visual or usability defects.
- **2 — Partial:** coherent in places but inconsistent or generic.
- **3 — Strong:** deliberate, polished and appropriate to the brief.
- **4 — Exceptional:** distinctive, highly composed and consistently executed.

| Category | What to inspect |
|---|---|
| Concept specificity | Does the visual idea belong to this brand and brief? |
| Composition | Focal hierarchy, balance, negative space, scale and rhythm |
| Typography | Typeface roles, scale, line length, spacing and rendering |
| Imagery/material | Art direction, crop, texture, lighting and product credibility |
| Colour | Coherence, contrast, semantic use and consistency |
| Depth/spatial logic | Layering, perspective and focal separation where relevant |
| Responsive design | Intentional mobile recomposition, not desktop shrinkage |
| Functional polish | Navigation, controls, states, transitions and feedback |
| Finish | Alignment, clipping, overflow, collisions and visual consistency |

Record the total and category-level scores. A high average cannot conceal a critical failure such as unreadable text, broken navigation, inaccessible controls or missing essential content.

## Browser validation matrix

Use the same supported browsers for each model run where possible. Record exact browser and version rather than assuming a browser family is uniform.

| Environment | Minimum checks |
|---|---|
| Chromium desktop (Chrome or Edge) | Main desktop viewport, navigation, primary interaction, console/runtime errors |
| Firefox desktop | Layout differences, fonts, SVG/Canvas/WebGL support and interaction |
| Safari desktop or iOS Safari | WebKit layout, viewport behaviour, media policies and rendering differences |
| Android Chrome | Narrow viewport, touch targets, scrolling, orientation and performance |
| Mobile device browser | Actual device review where available; do not treat emulation as a physical-device test |

If an environment is unavailable, mark it untested. Do not imply that one browser's result proves cross-browser compatibility.

## Audiovisual-specific checks

For procedural visuals:
- inspect the static first frame before animation;
- test desktop and narrow/mobile viewports;
- check WebGL/WebGPU/Canvas fallback behaviour;
- test reduced motion, pause and visibility handling;
- inspect shader/material artefacts, text legibility and composition;
- record frame rate or performance measurements only when actually measured.

For audio:
- start playback only after an explicit user gesture;
- test pause, mute, volume and resume;
- listen to the output on a named device/output setup;
- record clipping, unexpected peaks, glitches and timing problems;
- test offline export integrity when export is part of the task.

For synchronized audiovisual output:
- inspect the final rendered/muxed output, not only source timelines;
- check drift at the beginning, middle and end;
- record frame rate, duration, sample rate and export settings.

## Evidence record

For every run, retain:

- Skill ZIP filename, version or commit SHA.
- AI provider/model and visible version.
- Fresh-account/workspace status.
- Exact prompt and supplied assets.
- Browser, version, OS, device and viewport.
- Actual screenshots or recordings with labels.
- Research, planning, implementation and visual scores separately.
- Console/runtime errors and accessibility findings.
- Audio listening/export evidence where relevant.
- Defects, fixes and retest outcome.
- Final evidence state: source inspected, built, rendered, executed, measured or validated.

## Acceptance gates

A test run is not a pass merely because the page builds.

- [ ] The model follows the required discovery and art-direction workflow.
- [ ] The result has a distinct, brief-appropriate visual concept.
- [ ] Actual browser screenshots have been inspected at desktop and mobile sizes.
- [ ] No critical text collision, clipping, broken typography or missing content remains.
- [ ] Essential interactions work with keyboard and touch where applicable.
- [ ] Reduced-motion and media fallbacks work where applicable.
- [ ] The result is usable without optional audio or advanced GPU support.
- [ ] Browser limitations and untested states are explicitly recorded.
- [ ] The visual score meets the agreed threshold and no critical category fails.
- [ ] Findings are reproducible from the saved prompt, package and evidence.

## Reporting

Report per-model and per-browser results. Identify whether a failure came from the skill instructions, model reasoning, implementation, unavailable tools, browser differences or test setup. Update the skill only when the evidence supports a generalizable improvement.
