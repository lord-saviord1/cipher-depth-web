# Question-First Discovery

This document supplies the interview prompts. The mandatory sequence and stop conditions live in `core/workflow.md`.

## Five essentials that must be known before design
1. **Goal:** What should the website achieve for the organisation/product?
2. **Audience:** Who is it for, and what do they need?
3. **Primary action:** What is the most important thing a visitor should do?
4. **Look and identity:** What should it feel like? What brand assets, visual constraints, references or dislikes should guide it?
5. **Depth / 3D level:** Should the experience be flat, use CSS depth, use Canvas, include a real Three.js/R3F scene, use custom WebGL, or should the agent recommend the lightest suitable option?

If any essential is not answered by the brief, current project evidence or an explicit user delegation, ask before designing. Do not replace a missing answer with an unapproved assumption.

## Adaptive interview
- Ask conversationally, one high-impact question at a time when possible.
- Avoid asking the user to repeat information already provided.
- If the answer implies several additional requirements, ask the next necessary question.
- For complex builds, also clarify pages/content, functional requirements, existing code, integrations, technical constraints, deadline, accessibility, performance and deployment.
- If the user delegates a decision, record the delegation and the selected decision in the project brief.
- If the user explicitly waives the interview, record the waiver and proceed with clearly labelled assumptions.

## Depth / 3D explanation
Use language the user can choose from:
- **Flat:** normal HTML/CSS/SVG; no spatial effects required.
- **CSS depth:** layered images, perspective, overlap and transforms; no real-time 3D model.
- **Canvas:** custom 2D drawing, particles or generative visuals.
- **Three.js / React Three Fiber:** actual 3D objects, cameras, materials and interaction.
- **Raw WebGL:** custom GPU rendering and shaders; higher engineering cost.
- **Recommend for me:** explain the trade-offs and recommend the simplest option that achieves the goal.

Do not suggest 3D just to sound advanced. Ask whether the user wants it, then explain when it would add real value.

## Discovery completion
The project brief must state the answers to all five essentials, plus open questions and any explicit waivers. The art direction must translate those answers into a concrete visual system. Neither design nor code begins before both are complete.
