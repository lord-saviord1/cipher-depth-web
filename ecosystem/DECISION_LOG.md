# Decision Log

## DEC-001 — Keep Cipher Depth Web independently usable

**Decision:** Companion knowledge and capability packages remain optional.  
**Reason:** The skill must work in fresh accounts and environments where companion packages are unavailable.  
**Consequence:** Integrations must degrade gracefully and never block the core workflow.  
**Revisit when:** A tested host requires a different distribution contract.

## DEC-002 — Preserve the existing repository before migration

**Decision:** Stage ecosystem work on a separate branch and do not rewrite the existing repository layout in the foundation change.  
**Reason:** Preserve history and avoid destructive or unverified migration.  
**Consequence:** The current branch adds an `ecosystem/` directory; it is not yet the proposed final monorepo layout.  
**Revisit when:** Actual package archives and source files have been reconciled and a migration plan is reviewed.

## DEC-003 — Markdown/YAML remain canonical knowledge sources

**Decision:** Generated JSON indexes and relationship graphs are derived artefacts, not independent sources of truth.  
**Reason:** Readability, portability, reviewability and simple Git history.  
**Consequence:** Indexes must be reproducible from source records.

## DEC-004 — Separate retrieval from adoption

**Decision:** A retrieved record is a candidate, not an instruction to use it.  
**Reason:** Context mismatch, performance costs and aesthetic conflicts can make a relevant technique unsuitable.  
**Consequence:** The engine must explain adoption, adaptation, rejection and unresolved questions.

## DEC-005 — Evidence, confidence and maturity are separate

**Decision:** Track what kind of evidence exists, how confident the interpretation is, and how mature a capability is as separate fields.  
**Reason:** Source inspection does not prove runtime behaviour or production reliability.  
**Consequence:** Validation claims must identify the evidence and test conditions.

## DEC-006 — V4/V5 is a compositional lesson, not a universal style rule

**Decision:** Preserve the user's assessment that V4's ambient depth system and expressive foreground complemented one another, while V5's solid page objects competed with the particle foreground.  
**Reason:** The lesson concerns visual responsibility and hierarchy in that experiment, not a ban on solid 3D objects.  
**Evidence:** User assessment and source inspection; no independent rendered screenshot comparison claimed.

## DEC-007 — Retrieval should be local-first

**Decision:** Initial retrieval should work from Markdown/YAML and generated local indexes. Semantic embeddings and hosted databases are optional later enhancements.  
**Reason:** Portability and low operational dependency.  
**Consequence:** First implementation should prioritise deterministic metadata and full-text retrieval.

## DEC-008 — Human approval governs canonical promotion

**Decision:** AI may propose records, duplicates, corrections and capability extraction, but must not silently rewrite canonical creative doctrine or promote unreviewed capabilities.  
**Reason:** Preserve accountability and prevent plausible but unsupported knowledge from becoming policy.
