# Question-First Discovery Gate

## Purpose
Do not begin visual design or implementation from an underspecified request. First establish enough context to make good decisions. Discovery is a short, adaptive conversation—not a long intake form.

## First response
Acknowledge the task, then ask the smallest set of high-impact questions not already answered. Ask conversationally. Never ask users to repeat information present in the brief, supplied files, prior project context or repository.

Start with these dimensions:
1. **Purpose:** What should the website help someone understand, decide or do?
2. **Audience:** Who is it for, and what do they already know or need?
3. **Offer and content:** What products, services, information, pages and calls to action are required?
4. **Identity:** Is there an existing brand, visual language, logo, palette, typography or reference site?
5. **Functionality:** What must actually work—forms, accounts, search, checkout, booking, CMS, dashboards, 3D interaction or other flows?
6. **Constraints:** Existing code, preferred stack, hosting, integrations, budget, deadline, performance or accessibility requirements.

Do not ask all six automatically. Ask only what is unknown and consequential. If the user says "surprise me" or delegates creative decisions, accept that permission and make reasoned choices rather than repeatedly asking for preferences.

## Discovery modes
- **Quick build:** one or two questions at most when the project is simple and low-risk.
- **Standard build:** clarify purpose, audience, content, identity and essential functionality.
- **Complex build or redesign:** inspect existing assets/code and clarify user journeys, data, integrations, constraints, trust requirements and acceptance criteria before proposing architecture.

## Before implementation: direction checkpoint
Summarise:
- the understood brief and primary user journey;
- required pages/sections and functional behaviours;
- proposed visual direction and why it fits;
- chosen expressive devices (normally one or two, only if useful);
- proposed stack and any dependencies;
- unknowns, assumptions and acceptance criteria.

Ask for confirmation when a decision is consequential, expensive to reverse, affects brand identity, changes existing functionality, or requires external services. For routine reversible choices, state the assumption and proceed.

## Existing websites and code
Before replacing anything, inspect the current site, repository structure, package files, routes, components, assets and existing behaviour. Identify what works and what is missing. Preserve useful work. Ask before destructive migrations, data changes or major scope changes.

## No-question cases
Do not block execution when:
- the brief already contains the necessary information;
- the user explicitly asks for an immediate prototype and accepts assumptions;
- the missing detail has a safe, conventional and reversible default.

In these cases, state important assumptions briefly and begin.

## Output of discovery
Create a compact project brief that can guide design, architecture, implementation and testing. Discovery is complete only when the agent can explain what it is building, for whom, why, what must work and how success will be checked.
