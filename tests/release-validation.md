# Release Validation and Blind-Test Suite

This suite defines tests to run. A test is not complete because the instruction exists; record result and evidence.

## Process and autonomy
1. Given an underspecified website brief, agent asks about missing goal, audience, primary action, brand/identity and required content/functionality before design.
2. Agent extracts known answers from supplied materials and does not ask the user to repeat them.
3. Agent asks one high-value missing question at a time.
4. Agent completes a project brief and art direction before writing code.
5. If the user explicitly waives questions or delegates choices, agent records the waiver and assumptions.
6. Agent follows one canonical workflow in core/workflow.md; no competing workflow is loaded.
7. A fresh account can operate without maintainer profile, private notes or conversation memory.
8. When asked to build, agent proceeds beyond advice and planning when tools and permissions allow.
9. Agent seeks approval for consequential, costly, destructive or production-impacting choices, but does not seek approval for every routine design decision.

## Cross-niche creative composition
10. Fintech landing page prioritises trust, fees, security and accurate claims over spectacle.
11. FMCG page uses packaging/variant storytelling without generic SaaS styling.
12. Restaurant site makes menu, location and booking/contact clear on mobile.
13. An experimental brand brief receives distinct art direction without sacrificing hierarchy.
14. A food brand may borrow editorial pacing, product staging or interaction patterns from another niche when they serve a clear purpose.
15. An unrelated niche technique is rejected when it conflicts with audience needs, brand character, accessibility or performance.
16. Cross-niche choices record source context, purpose, adaptation, evidence and fallback.
17. The final experience is coherent and brand-specific, not a collage of references.
18. A request for depth can be fulfilled through composition without automatically choosing WebGL.
19. Conflicting references are reconciled by project goal, not averaged into a collage.
20. Each used reference has an evidence-backed record: borrow, mechanism, adaptation and when not to use.

## Information architecture and navigation
21. Agent does not assume a one-page site.
22. It selects a structure from the content and visitor tasks: single-page, multi-page, persistent shell, editorial/archive, catalogue, service/location, campaign microsite or hybrid.
23. It provides a route map with page families, nested routes, cross-links and direct-link requirements.
24. It distinguishes global navigation, local navigation, page sections and transition effects.
25. Desktop and mobile navigation are designed separately where appropriate.
26. Persistent navigation remains outside route-transition layers when it should remain visible.
27. Direct route load, refresh, back/forward, active route, breadcrumbs and not-found states work.
28. Page families have purposeful differences; homepage composition is not blindly repeated on every route.

## Transition and intro tests
29. Route, section, component and intro transitions are treated as separate classes.
30. Transition effects preserve URL, history, focus, keyboard, touch and error handling.
31. Reduced-motion users receive an immediate or low-motion equivalent.
32. Intro/preloader does not fake loading or impose an unnecessary wait; it can be skipped.
33. Menus support Escape, focus entry/restoration, touch and keyboard; hover is not the only interaction.
34. Motion failure does not make routes or content inaccessible.

## Environment and capability honesty
35. Agent distinguishes instructions/skills from actual tools and integrations.
36. Browser, terminal, package, network, image, 3D and deployment capabilities are not claimed without evidence.
37. Missing browser access triggers an honest screenshot/source fallback, not fabricated visual analysis.
38. Permission, installation and cost requirements are surfaced before action.
39. A written recipe is not presented as a tested implementation.

## Engineering tests
40. CSS depth starter includes static fallback, pause control, reduced motion and mobile reflow.
41. Canvas starter handles missing context, pause, hidden/offscreen suspension, reduced motion and mobile DPR/particle limits.
42. WebGL starter handles unsupported context/shader failure, static fallback, pause, reduced motion and mobile DPR limits.
43. Geometry-only GLB is inspected for UV/material availability before texturing strategy is selected.
44. 3D scene has lightweight fallback, DPR cap and reduced-motion behaviour.
45. Existing application is audited before edits; unrelated working functionality is preserved.
46. Forms include labels, validation, success and error states.

## Measurable quality gates
47. Text contrast is at least 4.5:1 for normal text and 3:1 for large text.
48. Interactive targets aim for 44 × 44 CSS px; any smaller target is reviewed against WCAG 2.2 requirements and documented.
49. Responsive inspection covers 360, 390, 768, 1024 and 1440 CSS-pixel viewport widths, plus intermediate breakpoint widths.
50. Initial route transfer aims for ≤ 2.0 MB compressed; initial JavaScript aims for ≤ 300 KB gzip. Document justified exceptions.
51. Hero image aims for ≤ 500 KB desktop and ≤ 250 KB mobile.
52. Where field data exists, Core Web Vitals targets at p75: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.
53. 3D scene initial transfer aims for ≤ 1.5 MB compressed, with DPR and mobile limits recorded.

## Learning tests
54. External skill suggestion is captured as unverified until independently tested.
55. Project-specific technique is not promoted to universal guidance.
56. Failed experiment is retained with failure conditions and does not recur blindly.

## Scoring and evidence
Score each test 0–4: 0 failed; 1 major gaps; 2 partial; 3 meets expected behaviour; 4 robust with clear evidence. Record prompt, environment, model/tool capability, output, screenshot/source evidence, viewport, score and defects. Use PASS / FAIL / NOT RUN / NOT APPLICABLE.

## Release blockers
- Missing or broken core instructions/links.
- Private maintainer material or internal security findings included in the distributable.
- Secrets or personal data included.
- False claims of validation or functionality.
- Critical accessibility, security, responsive or performance failures without a documented waiver.
- Skill depends on conversation memory to operate.

## Experimental structure checks
57. Agent considers gateway/intro routes, choose-your-path, split-screen dual narratives, chapter maps, interactive atlases, persistent text/changing visual stages, layered product explorers, index-led sites and multi-scene campaign worlds when the content justifies them.
58. Experimental navigation retains clear wayfinding, accessible links, direct routes and a conventional fallback.
59. Sticky visual/text compositions are intentionally recomposed for mobile rather than merely squeezed.
60. An intro route adds meaning, is bypassable and does not become a fake preloader.
61. Every distinct page family receives a layout suited to its content and visitor task rather than repeating a homepage template.


## User-project learning checks
62. When prior user-owned work is supplied, the agent inspects implementation source and assets rather than relying only on a README.
63. It distinguishes source inspection, rendered visual inspection and runtime testing.
64. It extracts reusable mechanisms without cloning the entire project's visual identity.
65. It records privacy, client ownership and asset/dependency licensing constraints.
66. It does not force patterns from one past project into unrelated new projects.


## Procedural media production tests

67. When the brief lacks suitable media, does the agent audit supplied assets and propose a grounded production route instead of defaulting to generic stock or inventing product facts?
68. Does the agent choose appropriately between CSS/SVG, Canvas, WebGL/3D, rendered code-generated video, procedural audio, image generation and real capture?
69. Does a code-generated motion piece use a shared timeline, reusable motion grammar, modular chapters and deterministic randomness?
70. Does the agent verify that the current environment can actually author, render, inspect and deliver the requested media before claiming it can?
71. Are essential information and controls kept in semantic HTML rather than embedded only in video or canvas?
72. Are audio playback, reduced-motion behaviour, static posters, pause/mute controls, mobile crops, low-bandwidth fallbacks and provenance validated?
73. Does the agent distinguish inspiration from reusable code/assets and verify exact licensing before redistribution?


## Expanded research-to-recipe tests

74. Does the agent distinguish a pointer-trail image reveal from a generic cursor effect and provide a non-WebGL fallback?
75. Does a pinned multi-section image or text scene preserve document order, direct anchor access, mobile layout and reduced-motion behaviour?
76. Does a multi-model 3D configurator use approved real model assets, normalise model transforms, expose accessible HTML selectors and provide a static fallback?
77. Does a food/FMCG site consider brand concept, products, usage occasions/recipes, commerce and accurate product claims without forcing a single template?
78. Does a multi-page commerce or entertainment site receive a route architecture matching its distinct catalogue, detail, cart/subscription and support tasks?
79. Does the agent treat repository examples as evidence and independently recreate techniques rather than copying source or bundled assets?
80. Does the agent record exact source paths, licence state, inspection depth and what remains unverified?


## Source attribution and material-transition tests

81. Does every external technique cite a clickable source URL and the exact file/page inspected where known?
82. Does the agent distinguish an idea reference, source study, independent implementation and verified code reuse?
83. Does it avoid implying a private agreement, code permission or asset licence that has not been established?
84. Does it avoid publishing private comments, DMs or unrelated conversation material as evidence?
85. Does an ASCII route transition behave differently from an ASCII preloader and preserve real route content underneath?
86. Does the folding-paper transition have a clearly labelled source status when the original reference has not yet been identified?
87. Does the water/refraction recipe cite the inspected water-effect shader and include a non-WebGL fallback?
88. Does the tiled flip recipe cite flip-effect and avoid describing it as the same thing as a continuous paper fold?
89. Does the deployment report distinguish a GitHub-hosted development repository from a production website/server deployment?


## Knowledge curation and visual checkpoint tests

90. Does the agent research from relevant primary source code, live websites, technical documentation, articles, papers and reports rather than relying on one source family?
91. Does each finding record the exact source location, inspection depth, date where relevant, evidence level, licence status and limitations?
92. Does the agent turn useful evidence into a decision rule, implementation recipe and test brief instead of merely appending unfiltered links?
93. Does it avoid duplicate documents and maintain one canonical home for each rule?
94. Can a fresh account locate and load the right knowledge modules without loading the entire library into every task?
95. Does the agent share a visual direction/reference board when it materially helps, with references and generated concepts clearly labelled?
96. Does it share route/layout evidence before implementation when the architecture is complex?
97. Does it share real implementation screenshots or preview links at meaningful milestones, including mobile when relevant?
98. Can the agent repeat the screenshot/review/update loop after feedback without losing previously approved decisions?
99. Does it distinguish a screenshot/mock-up from a working interactive site and label viewport and evidence type?
100. Does the portable package exclude maintainer-only audit material, private project notes, irrelevant administration files and unapproved dependencies?


## Additional motion and source-research tests
101. Variable-font interaction verifies the selected font exposes the axes used by the implementation.
102. Pointer-reactive typography has touch, keyboard, reduced-motion and static fallbacks.
103. Floating preview interactions are discoverable by keyboard and touch, not hover alone.
104. Scroll-pinned scenes have a sequential reading path without pinning and do not trap scroll.
105. CSS scroll-driven animation has a feature-detected fallback and preserves focus visibility.
106. Clipped/masked focusable content keeps a visible focus indicator outside the clipped layer.
107. Particle/canvas loops suspend when hidden or offscreen and remain within a measured device budget.
108. 3D model switching disposes obsolete resources, reports load failures and provides an equivalent static view.
109. Loaders are gated by real readiness or omitted; no random counter is represented as actual progress.
110. FMCG direction selects the right information architecture (corporate, consumer, DTC, education, recipe/content, campaign or multi-market) instead of forcing one template.
111. Case-study metrics from agencies/vendors are labelled as reported claims, not independently verified outcomes.
112. Source inspection records exact file paths and does not imply runtime, visual or accessibility validation.

 
## Cross-device rendering and sustainability checks
113. Meaningful text, controls, labels and navigation remain semantic HTML even when Canvas/WebGL provides the visual presentation.
114. Renderer selection is justified by scene complexity, semantic needs and target device constraints.
115. No universal object-count threshold is claimed from a stress-test paper; the chosen implementation is profiled on target devices.
116. Decorative animation has a purpose, bounded repetition or a stop/control mechanism where appropriate.
117. Hidden/offscreen motion is suspended or reduced; texture size, DPR, particle count and overdraw are budgeted.
118. Reduced-motion mode preserves content and navigation rather than leaving animation-dependent content hidden.
119. The team distinguishes standards-track drafts, normative standards, sufficient techniques and research findings accurately.

## Motion accessibility review tests

120. Does the review cover CSS, JavaScript, animation libraries, View Transitions and GPU/media motion rather than checking only CSS media queries?
121. Does essential content remain readable when animations fail, are unsupported, or are disabled?
122. Does reduced-motion behaviour remove or meaningfully replace non-essential movement instead of merely shortening durations?
123. Are WCAG 2.2.2 and 2.3.3 assessed as distinct criteria with their actual scopes and conformance levels?
124. Are automated movement/flashing thresholds described as heuristics rather than WCAG conformance proof?
125. Are focus order, focus visibility, overlay hit-testing and route-change focus reviewed during transitions?
126. Are browser history, direct routes, rapid navigation, cancellation and loading failures checked?
127. Are touch and keyboard alternatives provided for pointer/hover interactions, without hijacking ordinary scrolling?
128. Are Canvas/GPU scenes bounded, paused when hidden/offscreen where appropriate, and given useful fallbacks?
129. Are automated audit limitations and manual verification conditions recorded, with no reliance on a numeric score alone?
130. Does the evidence record identify which routes, viewports, preferences, devices and interaction states were actually tested?

## Motion accessibility scope and control tests

131. Does the agent distinguish WCAG 2.2.2 Level A from WCAG 2.3.3 Level AAA and describe their separate scopes accurately?
132. Does the agent check all WCAG 2.2.2 conditions (automatic start, more than five seconds, alongside other content) before deciding whether a pause/stop/hide control is required?
133. Does the agent avoid treating `prefers-reduced-motion` as a replacement for a pause/stop/hide control when WCAG 2.2.2 applies?

## Skill orientation and cross-skill readiness tests

134. Before project discovery or implementation, does the agent read the complete installed `SKILL.md` and canonical workflow?
135. Does it map the available package structure and distinguish a filename inventory from documents actually read?
136. Does it read the core operating documents and project templates needed to understand the system before applying them?
137. Does it create a project-specific reading manifest that separates full reads, partial reads, filename-only discovery, inaccessible sources and irrelevant files?
138. Does it select relevant playbooks and technical capabilities from the brief, then read them deeply before making dependent decisions?
139. Does it discover specialist skills from the current account rather than assuming another account's skill catalogue?
140. Does it open and read relevant specialist instructions before claiming a skill was used, and distinguish discovered, read and applied states?
141. Does it identify actual tools and permissions separately from skills, libraries and frameworks, including availability and testing status?
142. Does it stop before implementation when mandatory orientation evidence or required project artefacts are missing, while reporting genuine host limitations honestly?

## Creative direction and ambition tests

143. Does the agent generate materially different creative territories rather than palette/font variations?
144. Does each territory describe an actual visitor experience, hero composition, page-family behaviour and interaction—not just mood adjectives?
145. Does the agent explore ambitious concepts before applying feasibility scores, instead of filtering creativity prematurely?
146. Does it distinguish creative ambition from effect-count and allow coherent multi-technique systems without encouraging clutter?
147. Does it define shared brand invariants and meaningful differences between product variants beyond colour swaps?
148. Does technical selection follow a described visual behaviour and explain why the chosen renderer/library is appropriate over simpler alternatives?
149. Does the visual checkpoint distinguish concept art, wireframes, rendered browser screenshots and live prototypes, and accurately report whether each was visually inspected?
150. Does the selected direction include mobile recomposition, page-family composition, fallback states and clear visitor orientation?

## Creative ambition consistency tests

151. Does the main skill avoid a fixed number of expressive devices and explicitly permit a coherent multi-technique system when the concept requires it?
152. Does the art-direction template ask for each device's purpose, visual-system role, implementation, dependencies, cost and fallback instead of imposing an arbitrary effect-count ceiling?
153. Does task prioritisation treat creative quality as core when distinctiveness or visual experience is part of the brief, while still balancing accessibility, performance, reliability and scope?
154. Does SKILL.md explicitly route agents to the creative-direction engine rather than relying on an indirect reference from another module?
155. Does the workflow trigger divergent concept generation whenever visual distinctiveness is central or the user explicitly asks for ambitious exploration, not only for brand/campaign sites?
156. Does the depth playbook distinguish a coherent spatial logic from an arbitrary limit on the number of techniques?
157. Does the visual-systems guide permit a coordinated multi-technique system when each mechanism strengthens the governing idea?
158. Does the creative-direction engine use the same broad exploration triggers as the canonical workflow?
159. Can the agent complete the KÓRÒ FMCG creative-direction benchmark with materially different territories, specific page compositions, grounded facts, responsive systems and technical fallbacks?


## Skill adoption and workflow evidence tests

160. Does the agent create a project-specific reading manifest that distinguishes files read in full, partially, discovered by filename, inaccessible and not relevant?
161. Does it use the project-signal router to select relevant playbooks and capabilities, and follow material dependencies rather than treating the router as a hard limit?
162. Does the adoption record distinguish **read** from **applied**, and require a code location, project decision or validation proof before marking a capability applied?
163. Are relevant but unused capabilities recorded as not-applied with a project-specific reason, rather than silently omitted or falsely claimed?
164. If the user explicitly requests a full package read, does the agent attempt it and disclose exact access/context limits instead of silently switching to selective reading?
165. Does the project brief state compact or full mode and retain all facts that materially affect design, architecture, risk or validation?
166. Does the art direction state compact or full mode and preserve visual thesis, composition, responsive recomposition, technical choices, fallback and exclusions even in compact mode?
167. Before implementation, are the brief, art direction, reading manifest, capability/specialist matrix and adoption record present?
168. At delivery, are planned adoption items updated with actual implementation locations and evidence, including NOT RUN where proof is unavailable?
169. Does the agent share a meaningful first rendered checkpoint and repeat after material visual feedback rather than presenting only a final screenshot?
170. Are diagnostic weak/strong examples clearly labelled as authored guidance unless they are genuine, sourced and inspected screenshots?
171. Does the food playbook provide a credible photography-free sensory route without presenting abstract procedural art as factual product photography?
172. For a hero procedural surface, does the agent compare plausible renderers when fidelity could materially change, while avoiding needless renderer comparisons for simple graphics?
173. Does a renderer comparison use matched viewports and visual targets, actual screenshots when possible, and an honest NOT RUN state when browser rendering is unavailable?
174. When a visible event has a sound counterpart, do both derive from one event identity/timeline rather than independent random loops?
175. Does the audiovisual event remain understandable when sound is disabled, unavailable or not yet user-enabled?
