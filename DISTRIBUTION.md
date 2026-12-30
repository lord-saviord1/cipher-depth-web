# Portable Skill Package — Inclusion and Exclusion Rules

## Purpose

The GitHub development repository is the working workshop. The downloadable skill is a clean, self-contained set of instructions and curated knowledge for another AI account.

Do not ZIP the entire repository. Build the package from this exact allowlist. A broad research library can live in the development repository while the agent loads only the modules relevant to each project.

## Package root

The extracted folder must have `SKILL.md` at its root so a supported host can identify the skill. Do not nest the skill under an unrelated project folder.

## Include

- `README.md`
- `SKILL.md`
- `architecture/architecture-and-stack-selection.md`
- `architecture/performance-budgets.md`
- `architecture/responsive-accessibility-quality.md`
- `architecture/website-information-architecture-and-navigation.md`
- `capabilities/3d-asset-pipeline.md`
- `capabilities/3d-examples-and-recipes.md`
- `capabilities/3d-graphics-engineering.md`
- `capabilities/README.md`
- `capabilities/canvas-2d-graphics.md`
- `capabilities/canvas-2d-starter.md`
- `capabilities/code-generated-audiovisual-production.md`
- `capabilities/procedural-audio-systems.md`
- `capabilities/procedural-visual-systems.md`
- `capabilities/css-depth-starter.md`
- `capabilities/css-layout-and-spatial-composition.md`
- `capabilities/environment-and-tool-detection.md`
- `capabilities/frontend-performance-and-validation.md`
- `capabilities/interaction-engineering.md`
- `capabilities/motion-pattern-cookbook.md`
- `capabilities/motion-systems.md`
- `capabilities/threejs-and-react-three-fiber.md`
- `capabilities/visual-reference-inspection.md`
- `capabilities/webgl-and-shader-engineering.md`
- `capabilities/webgl-starter.md`
- `core/autonomous-build-contract.md`
- `core/capability-ecosystem-compatibility.md`
- `core/creative-direction-engine.md`
- `core/cross-niche-composition.md`
- `core/knowledge-ingestion-and-curation.md`
- `core/operating-principles.md`
- `core/project-pattern-learning.md`
- `core/question-first-discovery.md`
- `core/scene-intelligence.md`
- `core/skill-orchestration.md`
- `core/task-scope-and-prioritisation.md`
- `core/visual-review-checkpoints.md`
- `core/workflow.md`
- `design/motion-accessibility-audit.md`
- `design/motion-and-interaction.md`
- `design/page-transition-systems.md`
- `design/reference-selection.md`
- `design/visual-systems.md`
- `learning/learning-engine.md`
- `playbooks/industry-playbooks.md`
- `references/external/README.md`
- `references/external/active-theory.md`
- `references/external/and-walsh.md`
- `references/external/backdoor-ai.md`
- `references/external/mschf.md`
- `references/external/opensource-motion-and-ui-research.md`
- `references/external/procedural-audio-systems.md`
- `references/external/divyashrma18-visual-systems.md`
- `references/external/wework.md`
- `references/external/wild-plus.md`
- `references/source-attribution-and-provenance.md`
- `templates/art-direction.md`
- `templates/project-brief.md`
- `tests/creative-direction-stress-test.md`
- `tests/environment-capability-tests.md`
- `tests/fresh-account-blind-test.md`
- `tests/release-validation.md`
- `tests/procedural-media-validation.md`
- `tests/cross-model-browser-validation.md`
- `visual-playbooks/README.md`
- `visual-playbooks/depth-and-layering.md`
- `visual-playbooks/editorial-and-experimental.md`
- `visual-playbooks/education-and-community.md`
- `visual-playbooks/fintech-and-banking.md`
- `visual-playbooks/fmcg-and-consumer-brand.md`
- `visual-playbooks/food-and-beverage.md`
- `visual-playbooks/hospitality-and-places.md`
- `visual-playbooks/product-commerce-and-retail.md`
- `visual-playbooks/saas-and-digital-products.md`

## Exclude

- `CHANGELOG.md`, `ROADMAP.md`, `CONTRIBUTING.md`, `DISTRIBUTION.md` and `.github/` — repository maintenance material.
- `references/external/animmaster-repository-inventory.md` — research-audit bookkeeping; useful in the development repository, not needed by a user installing the skill.
- Any `profiles/`, `case-studies/`, maintainer preference/profile material or private project notes.
- Private/client assets, credentials, personal data, unreleased project information and conversation-derived notes.
- Raw third-party source files, bundled assets or unrelated downloaded skills.
- Any tool, plugin, account connection, API key or dependency that is not explicitly part of the skill's own documented requirements.

## Portability requirements

- The skill must operate without prior conversation history, maintainer memory or private project context.
- All essential decisions, terminology, fallbacks and operating instructions must be inside the package.
- External sources are references, not runtime dependencies. The skill must still work if a reference website is unavailable.
- No other skill, marketplace, plugin, account or AI provider is mandatory.
- The skill may recommend optional tools, but it must discover what is actually available in the receiving host and ask before installation or connection.
- A technique being documented does not mean the receiving account has the tools to execute it. Capability checks and fallbacks remain mandatory.
- Do not include unrelated skills or general-purpose app bundles. Cipher Depth Web is one website design-and-engineering skill.

## Licence and release gate

- Select and approve the licence for Cipher Depth Web itself before distribution.
- Verify third-party source, font, image, video, audio, model and dependency licences individually. Do not treat public visibility as permission to reuse.
- Keep idea attribution, source study, independent implementation and verified code reuse distinct.
- Do not distribute a paid package until the exact terms are included and the extracted package has passed fresh-account blind testing.

## Package validation

- [ ] Build only from the allowlist above.
- [ ] Confirm `SKILL.md` is at the extracted root.
- [ ] Confirm every internal link resolves within the package or to an intentional external source.
- [ ] Confirm no excluded inventory, maintainer notes, private material, credentials or unrelated files are present.
- [ ] Confirm no required step depends on memory or hidden files.
- [ ] Validate archive integrity after extraction.
- [ ] Install in a fresh AI account with no prior conversation context.
- [ ] Test with different tool availability and verify fallbacks.
- [ ] Record blind-test prompts, outputs, screenshots, scores and defects.

## Public repository warning

Deleting a sensitive file from the current branch does not remove it from previous public Git commits, forks, cached copies or clones. If a file was exposed and needs to be removed from repository history, coordinate a history rewrite and review forks/caches. Do not claim historical removal after an ordinary delete commit.
