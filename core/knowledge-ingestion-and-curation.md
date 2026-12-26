# Knowledge Ingestion and Curation

## Purpose

Cipher Depth Web learns from more than code repositories. Useful evidence can come from raw source code, live websites, technical documentation, research papers, engineering reports, design articles, component libraries, browser standards, project postmortems and completed website work.

The objective is not to collect links. It is to turn reliable evidence into knowledge the agent can find, understand, select, adapt, implement and validate.

## Accepted source families

| Source family | What to inspect | What it can establish |
|---|---|---|
| Raw source code | Components, styles, scripts, shaders, assets, routing, configuration, commits | Actual implementation mechanisms, dependencies and architecture |
| Live websites | Desktop/mobile render, page hierarchy, interactions, navigation, loading and failure states | Visible experience and user journey; not the hidden implementation |
| Technical documentation | API contracts, framework docs, browser support, examples, migration notes | Correct usage, compatibility and constraints |
| Research papers and engineering reports | Method, experiments, datasets, measured outcomes, limitations | Evidence-backed principles and technical trade-offs |
| Design/development articles | Walkthroughs, demos, code, author reasoning, comparisons | Reproducible techniques and implementation approaches |
| Component/library catalogues | Component behaviour, APIs, licence, dependencies, maintenance | Candidate building blocks; not automatic endorsement |
| User-owned projects | Source, assets, route structure, screenshots, outcomes | Project-specific mechanisms and lessons, subject to ownership/privacy |
| Runtime experiments | Actual browser output, device tests, profiling, accessibility checks | Whether an implementation works under recorded conditions |

## Intake record

Every candidate source receives a record with:
- Stable source title and direct URL.
- Source family and author/maintainer when known.
- Publication/update date and access date when relevant.
- Exact repository path, article section, paper page, API section or demo route.
- What was actually inspected: metadata, tree, raw source, rendered page, screenshot, execution or measured test.
- Main claims and mechanisms, separated from interpretation.
- Dependencies, prerequisites, compatibility and licence/asset notes.
- Evidence confidence, known limitations and open questions.
- Candidate tags: industry, site architecture, page family, interaction, transition class, material, rendering method, accessibility, performance and device context.

## Research procedure

1. Start with the project question or capability gap; do not browse aimlessly.
2. Search more than one source family when the topic warrants it. For a motion technique, for example, compare a live example, implementation source, relevant API documentation and an independent technical explanation.
3. Prefer primary sources for implementation facts: original code, official docs, author demos, original papers and project maintainers.
4. Use secondary articles for explanation and comparison, not as sole proof of browser support or security claims.
5. Inspect the exact section/file that supports each finding. Do not treat a repository tree, search snippet or article title as a source-code inspection.
6. Separate observation, author claim, measured result, inference and recommendation.
7. Check publication date and current compatibility where APIs, libraries or browser behaviour may have changed.
8. Record counterexamples, failure cases and conditions where a technique should not be used.
9. Do not copy source code, assets or distinctive brand expression into Cipher Depth Web unless the applicable licence/permission and attribution requirements have been verified.
10. Convert useful findings into an implementation recipe and test brief; retain the source record even when the technique is rejected.

## From source to usable capability

A research finding is not yet a skill capability. Promotion follows this chain:

**Source → evidence note → mechanism model → decision rule → implementation recipe → test brief → validated capability.**

Each stage must be labelled:
- **Observed:** directly visible in a page, source or document.
- **Explained:** the source author documents how it works.
- **Inferred:** a plausible mechanism not directly confirmed.
- **Implemented:** a fresh implementation exists.
- **Executed:** the implementation was run in a recorded environment.
- **Validated:** defined checks passed with evidence.

Do not skip labels. A source-inspected idea is not a tested capability.

## Relevance and quality gate

Before adding a file to the reusable library, answer:
1. What question or capability does this file help the agent solve?
2. Is this information already covered elsewhere?
3. Is the material reliable, current and specific enough?
4. Is it general guidance, a source record, an experiment, or project-specific context?
5. Which workflow stage should load it?
6. What should the agent do differently after reading it?
7. What tests would show that it works?

If these questions have no useful answer, do not add another standalone file. Update the existing canonical document or leave the finding in a research backlog.

## Library organisation

- Core workflow and decision rules belong in `core/`.
- Repeatable implementation techniques belong in `capabilities/`.
- Visual principles and art direction belong in `design/` or `visual-playbooks/`.
- Industry-specific visitor journeys and content needs belong in `playbooks/`.
- Architecture and route structure belong in `architecture/`.
- External source analysis belongs in `references/external/`.
- Project-specific lessons belong in a clearly separated private/project area and must not silently enter the portable package.
- Testable acceptance criteria belong in `tests/`.

Keep one canonical home for each rule. Other documents should link to it rather than copy large blocks of the same guidance.

## Loading and portability

The downloadable skill may contain a broad curated library, but the agent must not load every file into every task. Use the index and workflow triggers to load only the relevant modules. This keeps context focused while preserving the full knowledge set for later tasks.

No required capability may depend on a private chat, maintainer memory, a particular account, a hidden file, or an unavailable external skill. The package must explain its own terms, decisions, fallbacks and source references.

## Maintenance

- Add new evidence to an existing source record when it belongs there.
- Update the index whenever a new source or capability is added.
- Resolve duplicates and broken links.
- Keep experiments labelled experimental until validated.
- Preserve failed experiments with their failure conditions.
- Review stale APIs and compatibility claims.
- Run link, structure, package and fresh-host checks after significant changes.
- Do not automatically rewrite core rules from a single new source.
