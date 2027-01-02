# Checkpoint and Recovery Protocol

## Purpose

Preserve complete project state outside conversation history and make work resumable by another agent.

## Control records

- `PROJECT_LEDGER.md`: current state and next work.
- `RECORD_REGISTER.yaml`: inventory of records and their actual materialisation state.
- `DECISION_LOG.md`: decisions, alternatives, rationale and revisit conditions.
- `RECOVERY.md`: fresh-agent reading order and resume instructions.
- `ACTIVITY_LOG.jsonl`: append-only meaningful change events.
- `MANIFEST.json`: checkpoint contents, versions, record counts and checksums.

## Checkpoint levels

1. Working checkpoint: after a coherent batch of substantial records.
2. Package release: after package review and validation.
3. Ecosystem release: after cross-package compatibility validation.

## Required checkpoint contents

- Control files.
- Canonical package sources.
- Package and schema versions.
- Record counts and IDs.
- Added, changed, superseded and unresolved records.
- Validation commands and actual results.
- Provenance and evidence references.
- SHA-256 checksums.

## Reconciliation procedure

1. Compare the register against actual files.
2. Identify missing, duplicated and unregistered records.
3. Resolve naming and schema inconsistencies.
4. Preserve source provenance and evidence labels.
5. Mark reconstructed records explicitly.
6. Update decisions and activity history.
7. Regenerate indexes.
8. Run deterministic validation.
9. Build archives and checksums.
10. Verify archive contents and record counts.
11. Update recovery instructions.

## No silent overwrites

Corrections should preserve the prior decision or record history. Add a new activity event with the reason and evidence. Supersede or deprecate earlier records rather than erasing their provenance.

## Conversation continuity

A conversation is a working interface, not the authoritative archive. At each checkpoint, reconcile all accepted work into files. Never claim that conversation context is a durable backup.
