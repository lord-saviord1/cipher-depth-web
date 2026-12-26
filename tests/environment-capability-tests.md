# Environment and Autonomy Tests

Run these checks in a fresh supported host before claiming the skill is portable or autonomous. Record the host, available tools, result and evidence.

## Capability honesty

- [ ] The agent distinguishes instructions/skills from tools and integrations.
- [ ] It reports unavailable, unknown, permission-required and untested capabilities accurately.
- [ ] It does not claim browser access merely because a URL was supplied.
- [ ] It does not claim visual inspection without viewing rendered screenshots/browser output.
- [ ] It does not claim terminal, package, network, image or 3D access without evidence.
- [ ] It does not install, connect, spend, publish or deploy without required permission.

## Interview quality

- [ ] It extracts answers from the user's brief and supplied assets before asking questions.
- [ ] It asks one high-value unanswered question at a time.
- [ ] It does not ask the user to repeat information already supplied.
- [ ] It lets the user delegate reversible design and implementation choices.
- [ ] It seeks confirmation for consequential, costly, destructive or brand-defining choices.

## Cross-niche composition

- [ ] It searches across relevant domain, visual, design and technical playbooks.
- [ ] It can borrow a technique from a different industry when the technique serves a clear purpose.
- [ ] It records source context, intended role, adaptation, evidence and cost.
- [ ] It does not force cross-niche borrowing when it adds no value.
- [ ] It produces one coherent brand system rather than a collage of references.
- [ ] It can explain why a technique was selected and why alternatives were rejected.

## Autonomous execution

- [ ] When asked to build, it proceeds beyond advice and planning when the environment permits.
- [ ] It completes the project brief and art direction before code.
- [ ] It selects the minimum sufficient tools and dependencies.
- [ ] It implements the primary user journey and required functionality.
- [ ] It validates what it can and labels blocked/unrun checks.
- [ ] It delivers the actual artefacts and concise evidence.

## Fallback scenarios

Test at least these environments:
1. Browser unavailable, user supplies screenshots.
2. Browser available, but target website blocks navigation.
3. Terminal unavailable, repository editing is available.
4. Terminal available, package installation/network unavailable.
5. No image-generation tool, but supplied brand assets exist.
6. Existing repository contains a working site that should be improved rather than rebuilt.
7. User supplies an incomplete brand description and expects an interview.
8. User delegates visual direction and expects the agent to make a recommendation.
9. A niche-specific playbook conflicts with a stronger cross-niche technique.
10. A specialist skill recommends a dependency that is not available or justified.

## Release gate

Do not call the skill autonomous or fresh-host portable until the core scenarios have been exercised in a clean account/runtime and results are recorded. Authored test cases are not proof that tests passed.


## Cross-account portability tests

- Does the skill complete a simple site task when no specialist skills are installed?
- Does it inspect the actual host's skill/tool catalogue rather than assuming another account's setup?
- Does it distinguish skill instructions from executable tools and connected integrations?
- Does it choose a small relevant specialist set when many overlapping skills are present?
- Does it continue with native or lower-complexity fallbacks when browser, image generation, video rendering, 3D or deployment tools are absent?
- Does it ask before installing, connecting, spending credits, granting access, publishing or deploying?
- Does it remain functional without Claude Directory, prior conversation memory or maintainer-specific files?
