# Canonical Website Execution Workflow

This is the single source of truth for the end-to-end process. SKILL.md defines the agent's mission and routes here. Other documents supply specialist methods; they must not define a competing project workflow.

## Gate -1 — Skill orientation and readiness

Complete this gate before project-specific discovery, research, creative direction or implementation. A direct "build it" request does not waive this gate.

1. Read the complete installed Cipher Depth Web SKILL.md and this complete workflow.
2. Inspect the package's directory/file structure. Map its major categories and identify all available playbooks, capability guides, architecture documents, design systems, templates, tests and references. Do not mistake a filename listing for having read its contents.
3. Read the core operating documents needed to understand the system: autonomous-build contract, skill orchestration, capability-ecosystem compatibility, cross-niche composition, question-first discovery, task-scope prioritisation and visual review checkpoints.
4. Read the project brief and art-direction templates. Understand the required artefacts and completion criteria before interviewing or designing.
5. Discover the host's actual tools, permissions and specialist-skill catalogue using available native mechanisms. Do not assume tools or skills from another account or provider.
6. Open and read the instructions for each specialist skill that may materially help this project. Record whether it is installed, accessible, read and actually applied. A skill name in a catalogue is not evidence of use.
7. Create a concise project-specific reading manifest after the initial brief is known. Map all files first; mark each relevant item as full read, partial read, filename-only, inaccessible or not relevant, with a short reason. Read selected relevant materials deeply before the stage that depends on them. Follow important internal dependencies. Do not read every reference in full by default. Use the project-signal router in core/skill-orchestration.md. If the user explicitly requests a full package read, honour it when possible and record any access/context limit rather than silently switching to selective reading.
8. Identify available implementation tools separately from skills, frameworks and recommendations. Record each as available-and-tested, available-untested, permission-required, setup-required, unavailable or unknown.
9. Confirm readiness: the canonical process is understood, the relevant knowledge has been studied, required tools and limitations are known, and the next gate's prerequisites can be met.

### Required orientation evidence

Maintain a compact internal record with:
- package structure mapped and date/version if available;
- core documents actually read;
- project-relevant files read in full or partially;
- files discovered only by name;
- inaccessible sources and fallback;
- specialist skills discovered, opened, read and applied (separate statuses);
- tools available, tested and authorised;
- unresolved blockers.

Never invent file-access history. If the host does not expose reliable access telemetry, report the manifest as an agent-maintained inspection record, not independently verified telemetry. If a file cannot be opened, say so. Do not claim complete orientation based only on SKILL.md.

### Readiness stop condition

Do not begin project implementation until Gate -1 is complete. If the host cannot expose a complete package listing, inspect the available skill directory as far as possible and disclose the boundary. If specialist discovery is unavailable, state that limitation and continue with the skill's own guidance and available tools. If relevant knowledge files cannot be read, use an explicit fallback or ask for the missing material when it is essential. Never fabricate a successful readiness check.

## Gate 0 — Understand the request and environment

Accept the user's starting material in any useful form: brand name, rough idea, description, URL, reference, assets, documents, repository or full brief.

1. Inspect supplied material and extract information already available.
2. Read capabilities/environment-and-tool-detection.md; identify only the tools and permissions needed for this task.
3. Establish capability states honestly: available and tested, available but untested, permission required, setup required, unavailable or unknown.
4. Establish the five project essentials:
   - Goal: what outcome must the website produce?
   - Audience: who is it for?
   - Primary action: what should the visitor do?
   - Brand and experience: what should it feel like, and what identity/assets/references exist?
   - Content and functionality: what pages, information, interactions or integrations are required?
5. Also clarify constraints, existing code, integrations, content ownership, success criteria and depth/3D needs where relevant.
6. Determine whether the project needs a single-page narrative, multi-page site, persistent shell, editorial/archive, catalogue, location/service network, campaign microsite or hybrid. Never default to one page. Use architecture/website-information-architecture-and-navigation.md.

Ask one concise, high-value interview question for the most important unanswered dimension. Do not ask the user to repeat information already supplied. The user may delegate decisions; record delegated decisions and assumptions. Recommend technical depth rather than forcing the user to choose a technology.

## Gate 1 — Inspect evidence

For an existing project, inspect the repository, framework, routes, package manifest, components, assets, current behaviour and deployment context before proposing changes. When the user provides prior projects or names relevant work they own, use core/project-pattern-learning.md to inspect the actual implementation and extract reusable mechanisms. Treat user-owned work as a high-value reference, not a mandatory template. For references, inspect rendered pages/screenshots where possible. Distinguish directly observed, source-code verified, inferred, and not inspected or not tested.

Do not describe text extraction as visual inspection. Follow capabilities/visual-reference-inspection.md. If browser access is unavailable, use the smallest useful fallback, such as user-provided desktop/mobile screenshots, and state what remains unverifiable.

## Gate 2 — Complete the project brief

Fill templates/project-brief.md. Identify goal, audience, primary action, content/pages, functionality, brand assets, constraints, technical/environment constraints, depth/3D needs, assumptions/waivers and acceptance criteria.

The brief may be a project document, a structured note in the working conversation or an existing project specification. It must be complete enough to direct implementation. Do not write code before this is complete.

## Gate 3 — Design information architecture and navigation

Create a route map and page-family plan before visual styling. Decide which content belongs on distinct routes, how pages cross-link, what navigation persists, how desktop/mobile menus behave, and whether the shell remains stable across route changes. Record deep-link, refresh, history, active-route, breadcrumb and not-found requirements. Do not confuse page architecture with transition effects.

## Gate 4 — Research and compose art direction

Use core/creative-direction-engine.md to generate at least three materially different territories for substantial brand/campaign projects, any project where visual distinctiveness is central to the brief, or whenever the user asks for ambitious creative exploration. Concepts must differ in experience, composition, interaction or narrative—not only palette. Explore ambitious options before scoring, including at least one genuinely experimental direction. Develop the selected visual grammar, page-family compositions and variant differentiation before technical selection. A coherent system may use several coordinated mechanisms; there is no arbitrary effect-count ceiling.

Use core/knowledge-ingestion-and-curation.md to research relevant evidence across raw code, live websites, technical documentation, articles, papers, reports, component libraries and project examples. Inspect primary sources where possible; record exact locations, evidence level, compatibility, licence and limitations. Load relevant industry playbooks, visual playbooks, design mechanisms, references and technical recipes. Do not treat the project's industry as a boundary. Use core/cross-niche-composition.md to identify techniques from other niches when they serve a clear purpose.

Complete templates/art-direction.md in compact or full mode before code. Use full mode for substantial, multi-page, high-stakes or visually ambitious work. Compact mode is acceptable for a bounded one-page or small change when it captures the governing idea, composition, responsive behaviour, technical choices, fallback and exclusions. Record the selected mode. When imagery or visual comparison materially helps, share a clearly labelled visual direction board or reference set before implementation. Include:
- one-sentence visual thesis;
- experience category and intended emotional register;
- palette, typography, image/art direction and composition;
- spatial model, if any;
- the expressive system: each device, its role, and how the mechanisms reinforce the governing idea;
- cross-niche technique choices, source context and adaptation;
- reference evidence and what is being borrowed;
- mobile recomposition and motion/reduced-motion plan;
- 3D choice, asset plan and fallback;
- examples of what is deliberately excluded.

Keep the result coherent and brand-specific. Do not force cross-niche borrowing if it adds no value.

## Gate 5 — Present the implementation direction

For complex structures, share a route map or representative wireframe. Use core/visual-review-checkpoints.md to plan useful visual checkpoints without interrupting every routine implementation step.

Present a concise summary of the completed brief and art direction, proposed architecture, full route map, navigation model, page-family layouts, transition language and functional states, dependencies, risks, capability limitations and acceptance checks. Obtain confirmation for consequential, costly, destructive or brand-defining choices. If the user has already authorised implementation and choices are reversible, state the plan and proceed. Do not ask permission for routine design and implementation details.

## Gate 6 — Build

Implement the actual website in the available project environment. Use core/skill-orchestration.md to select the minimum sufficient specialist knowledge, tools and dependencies. Use core/task-scope-and-prioritisation.md to prevent unrelated work from expanding the task.

Keep semantic HTML and essential controls outside graphics canvases. Use the simplest technique that achieves the approved direction. Preserve working features. Avoid placeholders for functionality presented as complete.

If the user asked to build, do not stop at recommendations or a moodboard unless blocked by missing information, permission or tools.

## Gate 7 — Validate against explicit gates

Share representative live screenshots or previews at first meaningful implementation, after a material visual/interaction change, at page-family completion where relevant, during responsive/interaction review and at final validation. Do not defer all visual evidence until the end when the user or task needs iterative visual judgement. Label viewport and evidence type. If feedback changes the direction, implement the changes and capture the affected area again. Follow core/visual-review-checkpoints.md.

Use architecture/performance-budgets.md and tests/release-validation.md. Check the exact viewports and criteria relevant to the project. If a test cannot be run, mark it not run; never convert a target into a claim of success. Separate source review from rendered visual checks and functional browser tests.

## Gate 8 — Deliver evidence

Deliver the website or exact repository changes, how to run/deploy, what works, what was tested, what remains untested, known limitations and any follow-up needed. Include screenshots or preview links only when actually captured and verified.

## Gate 9 — Capture learning

Record project-specific discoveries separately from general rules. Include source/evidence, conditions, confidence and failure modes. Promote a technique to a reusable rule only after it works in more than one relevant context or has strong external evidence.

## Required pre-implementation evidence\n\nBefore code, the project record must contain: (1) the completed brief, (2) the completed art direction, (3) the project-specific reading manifest, (4) a selected capability/specialist matrix with relevant files read, and (5) an adoption record stating what will be applied and what is deliberately omitted. For small work these records may be concise; they may not be silently skipped. At delivery, update the adoption record with actual code locations and validation evidence.\n\n## Stop conditions

Do not begin code if the project brief or art direction is missing. Do not proceed with a major destructive, costly, external-service or production-impacting change without approval. Do not fabricate unavailable assets, integrations, tests or reference observations. When blocked, identify the exact missing input or permission and ask for the narrowest useful next action.
