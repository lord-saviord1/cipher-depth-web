# Distribution and Release Contents

## Purpose
The public development repository may contain research and maintenance material that is not appropriate for a paid or portable skill package. The distributable must be a deliberate allowlist, not a blind ZIP of the repository.

## Include in the portable skill package
- `SKILL.md`
- `README.md`
- `CHANGELOG.md`
- `core/`
- `templates/`
- `playbooks/`
- `visual-playbooks/`
- `design/`
- `capabilities/`
- `architecture/`
- `references/external/`
- `learning/`
- `tests/`
- `ROADMAP.md`
- `LICENSE` only after the maintainer has selected and approved the license.

## Exclude
- `profiles/` and all maintainer preference/profile material.
- `case-studies/` and all named internal project notes, source-review findings or security observations.
- Any private/client assets, credentials, user data, unreleased project information or conversation-derived personal notes.
- `.github/`, development-only scripts and repository administration files unless specifically needed by the target platform.
- This document and other packaging notes if they are not useful to the end-user.

## Public repository warning
Deleting a sensitive file from the current branch does not remove it from previous public Git commits, forks, cached copies or clones. If a file was exposed and needs to be removed from repository history, coordinate a history rewrite and review forks/caches. Do not claim historical removal after an ordinary delete commit.

## Licensing gate
Do not sell or distribute a paid package until the maintainer has chosen a license and the exact terms are included. A proprietary commercial licence is generally the direction to evaluate if redistribution/resale must be restricted; a permissive open-source licence allows broad reuse, including commercial reuse. The final choice must be made by the maintainer with appropriate legal review.

## Release checklist
- [ ] Build the package from this allowlist.
- [ ] Confirm no maintainer profile or internal project notes are present.
- [ ] Confirm no credentials, private assets or personal data are present.
- [ ] Include the selected licence and version.
- [ ] Validate links and archive integrity.
- [ ] Test the extracted package in a fresh AI account without conversation memory.
- [ ] Record blind-test prompts, outputs, screenshots, scores and defects.
