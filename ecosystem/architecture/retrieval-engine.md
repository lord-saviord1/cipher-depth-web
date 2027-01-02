# Retrieval and Intelligence Layer

**Status:** Architecture specification; implementation not started.

## Purpose

Translate a new project's brief into an explainable set of relevant knowledge, transferable mechanisms, candidate capabilities, compatible compositions and unresolved risks.

The engine supports Cipher Depth Web. It does not replace its creative authority.

## Logical components

1. Query interpreter.
2. Index manager.
3. Candidate retriever.
4. Relationship resolver.
5. Context evaluator.
6. Composition engine.
7. Evidence validator.
8. Result explainer.
9. Retrieval orchestrator.

These are logical modules, not a requirement for separate services or agents.

## Query interpretation

Extract and keep separate:
- Explicit user requirements.
- Project objectives.
- Audience and experience type.
- Creative problems.
- Technical constraints.
- Accessibility and performance constraints.
- Reasonable interpretations.
- Open questions and optional opportunities.

Never turn an inferred opportunity into a mandatory requirement.

## Retrieval routes

- Direct metadata matching: project, industry, record type, topic, status, evidence and maturity.
- Full-text matching: concepts and terminology in record content.
- Behaviour matching: find mechanisms that produce a requested behaviour even when wording differs.
- Problem matching: find prior work that addresses a similar design or engineering problem.
- Relationship expansion: follow provenance, dependencies, alternatives, conflicts and compositions.

Initial implementation should use deterministic metadata and full-text retrieval. Semantic embeddings are optional and must be evaluated before adding infrastructure.

## Ranking

Initial decision-aid weights:
- Problem relevance: 25%.
- Experience suitability: 20%.
- Context transferability: 15%.
- Evidence quality: 15%.
- Technical compatibility: 10%.
- Maturity: 10%.
- Recency and maintenance: 5%.

These are hypotheses to test, not scientific measurements. Scores must not automatically decide adoption.

Hard safeguards:
- Flag deprecated and superseded records.
- Preserve important contradictory evidence.
- Label unverified or inferred claims.
- Do not equate relevance with suitability.
- Do not let result diversity displace stronger evidence; use diversity to expose useful alternatives, not as a quota.

## Context evaluation

For each candidate, compare:
- Original project and purpose.
- Original audience and constraints.
- Observed implementation.
- Evidence and validation conditions.
- Target project's purpose and constraints.
- Directly transferable elements.
- Required adaptations.
- Non-transferable elements.
- Performance, accessibility and maintenance risks.

Output a decision such as adopt, adapt, investigate, reject or defer, with a reason. Retrieval alone never authorises adoption.

## Relationship model

Supported relationships:
- originates_from
- implements
- depends_on
- composes_with
- alternative_to
- conflicts_with
- supersedes
- informs

Markdown/YAML records are canonical. Generate relationship indexes/graphs from their metadata.

## Composition

Composition must resolve:
- Required and optional capabilities.
- Dependency closure.
- Alternatives.
- Shared resource ownership.
- Interface and event contracts.
- Conflicting camera, renderer, state, animation and input ownership.
- Performance budgets.
- Responsive and reduced-motion behaviour.
- Failure and fallback paths.

Generate more than one composition when meaningful alternatives exist. Explain trade-offs rather than declaring one automatic winner.

## Result contract

A retrieval result should include:
- Request ID and interpreted project context.
- Package versions and index revision.
- Candidate records with exact IDs and source paths.
- Relevance, confidence, evidence and maturity.
- Context-transfer assessment.
- Adopt/adapt/investigate/reject/defer recommendations and reasons.
- Dependencies and composition graph.
- Conflicts, risks and unresolved questions.
- Alternatives and rejected options.
- Provenance and timestamp.

## Caching and invalidation

Use package, index, query and composition caches only when keyed by package/schema/index versions. A changed record invalidates its index entry and affected relationship/composition results. Never serve a stale composition as current without a visible stale marker.

## Portability

The first version must work from local package files without a hosted database, proprietary AI provider or vector database. Semantic search, remote indexes and hosted services may be optional adapters.

## Evaluation

Test direct retrieval, indirect retrieval, cross-project transfer, contradictory evidence, deprecated records, missing packages, dependency traversal, conflict detection, incremental indexing and fresh-agent recovery.

Measure whether retrieved knowledge improves actual decisions and finished website outcomes, not just whether the engine returns plausible reports.
