# Recovery Guide

Use this file when continuing the ecosystem work in a new conversation, account or agent.

## What this project is

Cipher Depth is a portable creative-engineering system for building and improving websites with strong information hierarchy and distinctive, project-specific creative direction.

The ecosystem has five cooperating components:

1. Cipher Depth Web — core skill and creative decision authority.
2. Creative Knowledge Base — evidence-backed project and experiment learning.
3. Capability Library — reusable technical capability specifications.
4. Retrieval and Intelligence Layer — problem-first retrieval and composition.
5. Continuity and Recovery System — project-state and provenance preservation.

## Read in this order

1. Existing root `SKILL.md`.
2. Existing root `core/workflow.md`.
3. `ecosystem/README.md`.
4. `ecosystem/PROJECT_LEDGER.md`.
5. `ecosystem/DECISION_LOG.md`.
6. `ecosystem/RECORD_REGISTER.yaml`.
7. Relevant architecture and governance documents linked from the ecosystem README.

## Non-negotiable constraints

- Do not treat conversation summaries as complete source records.
- Do not claim a record has been imported unless its file exists and is registered.
- Do not claim visual, runtime, accessibility or performance validation without evidence.
- Do not replace the user's creative direction with a generic template.
- Do not automatically adopt retrieved techniques.
- Do not rewrite or relocate existing skill files as part of unrelated work.
- Keep companion packages optional.
- Preserve uncertainty, rejected alternatives and decision history.

## Current state

The branch `ecosystem-foundation-2027-01` contains an initial architecture and project-control foundation under `ecosystem/`.

It does not yet contain:
- A complete import of the earlier Creative Knowledge Base archive.
- The fully populated Capability Library.
- An implemented retrieval engine.
- A Learning and Evolution Engine implementation.
- GitHub Actions workflows.
- A completed history-preserving monorepo migration.

## Resume point

First reconcile the actual previously compiled Creative Knowledge Base archive against the record register. Import complete source files where available; label any reconstruction. Then continue the Capability Library and retrieval implementation.

## GitHub state

The existing repository's `main` branch is the preserved baseline. Work is staged on `ecosystem-foundation-2027-01`. Review the branch diff before merging.
