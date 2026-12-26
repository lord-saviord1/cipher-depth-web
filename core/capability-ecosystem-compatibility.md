# Capability Ecosystem Compatibility

## Purpose

Cipher Depth Web must remain useful when installed in different AI accounts, agent products and workspaces. Users may have different skills, plugins, MCP servers, browser tools, image generators, code runtimes and permissions. The core skill must not depend on one person's setup or on one external catalogue.

## Core rule

Cipher Depth Web owns the end-to-end website process. Other skills and tools are optional specialists or execution providers. The skill must discover what exists in the current host, use only what materially helps, and continue with an honest fallback when a capability is missing.

A skill is not a tool:
- A skill can provide instructions, methods, checklists or domain knowledge.
- A tool can perform an action such as browsing, reading files, rendering media, editing a repository or deploying.
- A plugin/MCP connector can expose external actions or data, subject to connection and permission.
- A framework or library is an implementation dependency, not an AI capability by itself.

## Capability taxonomy

Use this as a discovery map, not a list of mandatory installs.

| Capability family | Typical tasks | Possible execution providers |
|---|---|---|
| Discovery and research | Brief analysis, market/context research, reference research | Built-in reasoning, web search, browser, specialist research skill |
| Visual design | Art direction, typography, layout, brand systems | Core skill, design-system skill, image generation, design app connector |
| Content | UX writing, product storytelling, SEO, editorial structure | Core skill, writing/content skill, CMS tools |
| Frontend engineering | Components, routing, state, responsive UI | Code runtime, repository tools, framework documentation |
| Motion and interaction | Transitions, loaders, hover/click effects, scroll scenes | Native CSS/SVG/JS, animation libraries, Canvas/WebGL/Three.js |
| Procedural media | Generated graphics, video, audio and motion chapters | Canvas, WebGL, Remotion-like renderer, Web Audio, media tools |
| 3D and product assets | GLB/GLTF inspection, model preparation, configurators | Three.js/R3F, 3D editor, conversion/compression tools |
| Accessibility and quality | Keyboard, screen reader, reduced motion, contrast, responsive tests | Accessibility skill, browser automation, audit tools |
| Performance | Bundle/media budgets, runtime profiling | Browser devtools, Lighthouse-like tools, build analysis |
| Data and backend | Forms, authentication, search, APIs, persistence | Backend skill, database/API connectors, code runtime |
| Commerce and integrations | Checkout, CRM, email, analytics, booking | Relevant connected services and authorised plugins |
| Delivery | Git, hosting, CI/CD, domain and deployment | GitHub connector, terminal, hosting integration |

## Discovery procedure

1. Identify the current host and how it exposes skills, tools and integrations.
2. Inspect only the capability families required by the current brief.
3. Distinguish installed, discoverable, connected, authorised, compatible, tested and unavailable.
4. Read a specialist skill's actual instructions before relying on it. Do not infer its contents from its name.
5. Check for overlapping or conflicting specialist instructions.
6. Select the smallest useful combination and assign clear responsibilities.
7. Verify the actual execution provider before promising a result.
8. Record a fallback for every required capability.
9. Continue with the core skill when a specialist is absent, using simpler native techniques where possible.
10. Ask the user before connecting, installing, spending credits, granting access, publishing or deploying.

## Capability composition

For each task, create a small internal map:

| Requirement | Knowledge needed | Action needed | Available provider | State | Fallback |
|---|---|---|---|---|---|

Examples:
- A page needs a custom intro. The motion recipe may be available as knowledge, but the agent still needs a code editor/runtime to implement and a browser to verify it.
- A page needs original imagery. An image-generation skill is not enough if the actual image tool is unavailable; use supplied assets or an SVG/CSS treatment instead.
- A page needs a rendered film. A Remotion tutorial does not prove that rendering is possible in the current environment; verify runtime, package access and export path first.
- A page needs a live 3D configurator. A Three.js skill is not a substitute for GLB access, a compatible renderer and device testing.

## Learning from skill catalogues

Large skill directories can reveal capability categories that a portable agent should understand: design, UI components, animation, loaders, shaders, accessibility, SEO, testing, backend, data, productivity and integrations.

Use catalogues such as Claude Directory as taxonomy and discovery references only. Do not copy their skill files, project source, prompts, templates, assets or bundled dependencies. Inspect each catalogue's licence and per-project notices before any reuse. Do not assume every account has the same catalogue or that a listed skill is installed.

The goal is not to duplicate every skill. Cipher Depth Web should know enough to:
- recognise when a specialist would materially help;
- describe the missing capability accurately;
- use an available equivalent if authorised;
- avoid unnecessary dependencies;
- proceed with a clear fallback when no specialist exists.

## Portability requirements

- The skill must work without previous conversation memory or maintainer-specific context.
- No single external skill, marketplace, plugin, browser or runtime is mandatory.
- All core decisions and fallback procedures must be documented inside the portable package.
- Tool names and versions must be discovered from the current host, not hard-coded from another user's account.
- Do not claim installation, connection, execution or test success without evidence.
- Keep provider-specific instructions in adapters or capability modules rather than contaminating the core workflow.

## Acceptance tests

- Install the skill in a host with no specialist skills and verify that it can still complete a simple website task.
- Install it in a host with several overlapping skills and verify that it chooses only relevant specialists.
- Test a host with no browser, no image generation, no 3D tool and no media renderer; verify honest fallbacks.
- Test a host with browser and code execution but no image generation; verify that it can use SVG/CSS/Canvas or supplied media.
- Test that the agent asks permission before connecting services, installing dependencies or deploying.
- Test that the skill works without access to Claude Directory or any external skill catalogue.
