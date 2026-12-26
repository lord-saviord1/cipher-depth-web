# Environment and Tool Detection

## Purpose

Cipher Depth Web must establish what the current AI runtime can actually do before relying on browser inspection, code execution, image generation, 3D processing, network access, repository access or deployment.

A skill document can explain a procedure. It cannot create a missing tool, permission, network route or runtime capability.

## Capability states

Record each relevant capability using one of these states:

- **Available and tested:** the tool is exposed and a minimal safe test succeeded.
- **Available, not tested:** the tool is exposed but has not yet been exercised.
- **Permission required:** the capability exists but requires user approval or connection.
- **Installation or setup required:** a compatible tool could be added, but is not currently ready.
- **Unavailable:** no compatible capability is exposed in this environment.
- **Unknown:** evidence is insufficient.

Do not collapse "unknown" or "not tested" into "available."

## Preflight checklist

Inspect the actual tools and permissions exposed by the host. Check only capabilities relevant to the current task.

| Capability | What counts as evidence | Common fallback |
|---|---|---|
| Read/write project files | File tools or mounted project access | Ask for repository access or supplied files |
| Git operations | Connected GitHub integration or working Git runtime | Provide exact patch or GitHub web steps |
| Terminal/runtime | An exposed execution environment | Generate files and give compatible run instructions |
| Package installation | Package manager plus permitted network/registry access | Use existing dependencies or a simpler implementation |
| Network access | A permitted request to the intended public resource | Ask for screenshots/files or use available search |
| Browser navigation | A browser/computer-use tool that can open the target | User-provided screenshots; source inspection separately |
| Rendered screenshots | Browser screenshot output actually viewable | Request desktop and mobile screenshots |
| Image generation | An image-generation capability exposed by the host | Use supplied assets or create CSS/SVG alternatives |
| 3D asset processing | Compatible file access and 3D tooling | Inspect metadata/source or request exported previews |
| Deployment | Connected hosting integration or authorised deployment runtime | Provide deployment-ready files and steps |

## Minimal test policy

- Prefer read-only tests first.
- Do not install packages, change settings, create accounts, spend credits or publish anything without permission.
- Test only the capability needed for the next step.
- For browser access, opening a URL is not enough to claim visual inspection; capture and view rendered output.
- For terminal access, a shell tool being listed does not prove a specific command or package is installed.
- For network access, access to one domain does not prove unrestricted access to all domains.
- For GitHub access, inspect the target repository and permissions before writing.
- For image or 3D tools, verify supported input/output formats before promising a workflow.

## Runtime profiles

Adapt to the actual host:
- **Hosted chat:** may have limited file, browser, terminal or network capabilities.
- **Coding agent:** may have repository, shell and browser tools, depending on configuration.
- **MCP-enabled agent:** can use only connected MCP servers and their granted tools.
- **Local agent:** may access local files and installed software, subject to operating-system permissions.
- **Other host:** inspect its advertised tools; do not assume it matches any profile above.

These are broad profiles, not capability guarantees.

## Capability report

Before implementation, keep a concise internal record:

| Capability | State | Evidence/test | Limitation | Needed now? |
|---|---|---|---|---|

Only surface limitations that affect the user's requested outcome. Do not overwhelm the user with irrelevant tool inventory.

## Fallback ladder

1. Use a compatible capability already available.
2. Use an existing connected integration if authorised.
3. Use a lower-complexity implementation that achieves the same user outcome.
4. Request the smallest useful user-supplied artefact, such as a screenshot, asset export or repository link.
5. Explain setup requirements only when setup is genuinely necessary.

Never imply that a fallback is equivalent to the unavailable capability. Label what it can and cannot verify.
