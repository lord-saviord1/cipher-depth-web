# Source Attribution and Provenance

## Purpose

Every external technique in Cipher Depth Web should be traceable. The record should help the maintainer understand where an idea came from, what was actually inspected and whether the resulting implementation reuses code or is independently authored.

## Required fields for each reference

- Technique: short, descriptive name.
- Source: clickable repository, article, demo or asset URL.
- Exact location: file path, page, section, commit or timestamp where available.
- Observed mechanism: what the source actually does, stated narrowly.
- Evidence level: catalogue-only, metadata/tree inspected, source inspected, live visual inspected, executed, or tested.
- Licence status: exact repository/file/asset licence, unknown, or not applicable.
- Code reuse status: not reused; independently reimplemented; source code reused under a verified licence/permission; or unresolved.
- Asset provenance: source and licence for images, video, audio, fonts, models and other bundled materials.
- Adaptation: what changed for the target project.
- Validation: responsive, accessibility, performance and browser checks actually completed.

## Attribution rules

1. Link to the original source whenever it is known.
2. Cite the exact file path or page that supports the observation; do not cite an entire repository when a more precise location is available.
3. Keep idea attribution separate from source-code reuse.
4. Keep public availability separate from licence and permission.
5. Never claim a private agreement or permission unless it has been explicitly established and is relevant to the use.
6. Never imply Cipher Depth Web copied a person's code when it only studied or independently recreated the technique.
7. Never imply independent authorship if source code was actually reused.
8. Do not publish private comments, DMs, personal conversations, credentials or unrelated maintainer information as evidence.
9. If a visual reference was described but its original source was not identified, record it as source not yet identified; do not invent a repository link.
10. For third-party libraries and assets, record their own licences separately from the demo repository's licence.

## Suggested entry format

    ### Technique name
    - Source: [Repository or reference](URL)
    - Exact location: path/to/file.ext
    - Observed mechanism: ...
    - Evidence: source inspected; runtime not tested
    - Licence: ...
    - Code reuse: independently reimplemented / not reused / verified reuse / unresolved
    - Adaptation: ...
    - Validation: ...

## Status vocabulary

- Idea reference: a concept or visual direction was observed; no source code reuse is implied.
- Source study: source files were read to understand a mechanism; no reuse is implied.
- Independent implementation: a new implementation was authored based on the general technique.
- Verified reuse: source code was reused and the applicable licence or explicit permission was checked and recorded.
- Unresolved: the source, licence, permission or implementation provenance needs clarification.

This ledger is a record of evidence, not a substitute for legal advice.
