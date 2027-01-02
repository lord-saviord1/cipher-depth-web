# GitHub Automation and Release Governance

**Status:** Workflow architecture designed; GitHub Actions not yet implemented.

## Proposed workflows

1. `validate.yml` — repository structure, metadata, links, duplicate IDs and required package files.
2. `knowledge-quality.yml` — evidence, confidence, provenance, relationships, duplicates and contradictions.
3. `compatibility.yml` — schema compatibility, optional companion behaviour and standalone skill checks.
4. `build-packages.yml` — reproducible package archives, manifests and checksums.
5. `release.yml` — approved/tagged release, release notes and compatibility manifest.
6. `knowledge-review.yml` — AI-assisted suggestions only; no silent canonical edits.

## Change-aware execution

- Skill-only changes run skill structure and regression checks.
- Knowledge-only changes run metadata, provenance and relationship checks.
- Capability changes run capability schema and adapter checks.
- Integration changes run cross-package compatibility tests.
- Workflow changes receive workflow validation.
- All changes run relevant cross-package checks before release.

## Security

- Use least-privilege workflow permissions.
- Keep pull-request validation read-only where possible.
- Pin third-party Actions to verified commit SHAs.
- Do not expose secrets to untrusted fork code.
- AI review must not directly rewrite canonical records.
- Protect release environments and require approval for publication.
- Never commit API keys, private project data or user credentials.

## Versioning

Packages may have independent semantic versions. Ecosystem snapshots record a compatible set of package versions and schema versions.

Illustrative release assets:
- `cipher-depth-web-X.Y.Z.zip`
- `creative-knowledge-base-X.Y.Z.zip`
- `capability-library-X.Y.Z.zip`
- `ecosystem-X.Y.Z-manifest.json`
- `SHA256SUMS.txt`

These names are examples, not current releases.

## Release requirements

- Reproducible build.
- Valid manifests and checksums.
- No missing internal references.
- Licence and attribution review.
- Privacy and secret scan.
- Fresh-account/host portability checks.
- Package compatibility validation.
- Explicit changelog and known limitations.

## Current limitation

The repository currently has an existing skill at its root. A final monorepo migration and package-specific workflows must wait until source archives and package boundaries have been reconciled. Do not install workflows based on an assumed future directory layout.
