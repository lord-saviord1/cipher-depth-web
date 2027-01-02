# Cipher Depth Ecosystem

**Status: architecture foundation in progress.**

This directory records the proposed companion ecosystem around Cipher Depth Web. It is intentionally being added without rewriting or relocating the existing skill repository.

## Components

1. **Cipher Depth Web** — the portable creative-engineering skill and creative decision authority. It remains independently usable.
2. **Creative Knowledge Base** — curated project investigations, experiments, mechanisms, principles, decisions and evidence.
3. **Capability Library** — reusable technical abilities, specifications, adapters and validation procedures.
4. **Retrieval and Intelligence Layer** — problem-first retrieval, context comparison, relationship traversal and explainable capability composition.
5. **Continuity and Recovery System** — project ledger, record register, decision history, activity journal and verified checkpoints.

The first three are knowledge/skill packages. Retrieval and continuity are supporting systems. None should become a mandatory dependency of the standalone skill.

## Preservation and migration policy

- The existing repository root remains untouched as the current Cipher Depth Web package.
- Companion architecture is staged under `ecosystem/` on a separate branch.
- No existing source files are deleted, renamed or relocated by this foundation change.
- This branch is not a monorepo migration and does not claim that the companion packages are fully populated.
- A later migration must preserve Git history and verify every source record and asset before changing package layout.
- Conversation summaries are not substitutes for complete source records. Reconstructed content must be labelled as reconstructed.

## Current implementation state

| Component | State |
|---|---|
| Cipher Depth Web | Existing repository package |
| Creative Knowledge Base | Earlier archives were produced; full source archive is not present in this working session and has not been imported here |
| Capability Library | Architecture and initial catalogue specified; package not yet populated |
| Retrieval Engine | Architecture specified; implementation not started |
| Continuity system | Initial control-file specification staged here |
| GitHub automation | Designed; workflows not yet implemented |

## Start here

- [Project ledger](PROJECT_LEDGER.md)
- [Record register](RECORD_REGISTER.yaml)
- [Decision log](DECISION_LOG.md)
- [Recovery guide](RECOVERY.md)
- [Retrieval architecture](architecture/retrieval-engine.md)
- [Capability composition](architecture/capability-composition.md)
- [Checkpoint protocol](governance/checkpoint-protocol.md)

## Evidence discipline

Use these evidence labels distinctly:
- `source-observed`: source code or assets directly inspected.
- `behaviour-observed`: behaviour directly observed in a running implementation.
- `visually-observed`: rendered output directly inspected.
- `user-assessed`: explicit user feedback.
- `inferred`: interpretation or hypothesis.
- `unverified`: not yet checked.

Never claim browser validation, runtime testing, performance benchmarking or visual inspection unless it actually happened.
