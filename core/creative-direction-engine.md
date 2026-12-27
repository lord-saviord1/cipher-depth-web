# Creative Direction Engine

## Purpose

Generate a distinctive visual concept before selecting effects or writing code. This engine is deliberately divergent first, convergent second: explore ambitious, structurally different ideas, then choose the strongest coherent direction for the brief and available environment.

Creative ambition is not measured by the number of effects, libraries or 3D objects. It is measured by the strength of the governing idea, the specificity of the visual world, the quality of its composition and the way the experience makes the product or story memorable.

## 1. Read the brief for creative tensions

Extract:
- the product's physical, sensory, cultural and functional qualities;
- what the audience should feel, understand, explore and do;
- the emotional contrast or tension that could make the experience distinctive;
- what the brand must remain recognisable for;
- what content and conversion tasks must stay clear;
- available assets, missing assets and factual constraints;
- technical, device, accessibility, time and maintenance boundaries.

Look for productive tensions: cold product / warm social ritual; precision / spontaneity; natural material / engineered form; everyday purchase / extraordinary presentation; quiet brand / kinetic product. These are concept seeds, not predetermined art directions.

## 2. Generate territories, not palette variations

Before committing, create at least three materially different creative territories for a substantial brand or campaign site, any project where visual distinctiveness is central to the brief, or whenever the user explicitly requests ambitious creative exploration. Each must differ in at least three of these dimensions:
- central metaphor or narrative;
- composition and spatial model;
- visual grammar (type, image, material, illustration, light);
- visitor interaction and navigation;
- pacing and motion;
- media/rendering approach;
- relationship between product, content and environment.

Changing only colour, font or background does not create a new direction.

For each territory write:
1. Name and one-sentence thesis.
2. The visitor's experience, in sequence.
3. Hero composition described spatially (focal subject, scale, foreground, middle ground, background, copy plane, action).
4. How core pages and product variants express the idea.
5. Distinctive interaction and transition behaviour.
6. Candidate media and technical mechanisms, including a lower-cost route.
7. Why it fits the brand and audience.
8. Risks, assumptions and what must be verified.

Do not make every concept a homepage hero with a different background. Consider an editorial index, interactive atlas, product theatre, split narrative, immersive chapter sequence, tactile catalogue, generative environment, campaign world or hybrid architecture when appropriate.

## 3. Explore before scoring

Do not use the scorecard as a creativity filter at the beginning. First produce the strongest plausible ideas, including at least one direction that is more experimental than the safest option. Then test them against user goals, brand fit, clarity, feasibility, accessibility, performance and maintenance.

Do not reject an ambitious idea merely because it uses several coordinated techniques. Ask whether the techniques form one visual grammar and each has a clear role. A multi-part system can be coherent; a small number of unrelated effects can still be clutter.

## 4. Compose a visual grammar

For the selected territory define:
- governing metaphor and narrative arc;
- visual primitives (forms, lines, grids, symbols, textures, materials);
- typography roles, scale contrast and type behaviour;
- palette roles, light source and colour relationships;
- image/illustration/3D language and camera logic;
- depth layers and stable reading plane;
- interaction vocabulary and state changes;
- motion grammar: timing, easing, rhythm, pauses, transitions;
- audio policy, if sound adds meaning;
- page-family variations and shared brand anchors.

Make the system specific enough that another designer could create a new page without inventing a different aesthetic. Do not use generic adjectives ("premium", "modern", "immersive") as substitutes for concrete visual decisions.

## 5. Give variants and pages their own art direction

For product families, define:
- shared brand invariants: mark, type roles, layout grammar, product silhouette, navigation and recurring motif;
- variant variables: colour, material, lighting, motion energy, imagery, sound texture and narrative;
- recognition rules so a variant remains part of the same brand;
- page-family rules so the homepage, product detail, location finder and enquiry flow do not become identical compositions.

A variant world must be recognisable from more than a colour swap. Change its atmosphere, composition, material, rhythm or interaction while retaining brand anchors.

## 6. Translate the concept into a scene and page system

Use core/scene-intelligence.md for spatial construction and architecture/website-information-architecture-and-navigation.md for route structure. Define:
- what the visitor sees first and why;
- how attention moves through the page;
- how the scene hands off to the next content/action;
- what remains stable while the visual environment changes;
- how the concept adapts to mobile rather than merely shrinking;
- how direct links, navigation and task flows remain obvious.

An intro, preloader or elaborate transition is justified only if it contributes to the narrative. Never make visitors complete an experience before reaching essential information or actions.

## 7. Technical selection follows the visual requirement

Translate each visual behaviour into its simplest credible implementation:
- semantic HTML/CSS for content, layout, controls and ordinary interaction;
- SVG for authored vector systems, paths, diagrams and masks;
- Canvas 2D for procedural drawing, particles, trails and large decorative fields;
- CSS/Web Animations/native scroll timelines for suitable interface and scroll motion;
- GSAP or another animation system for coordinated timelines, complex sequencing or state choreography when justified;
- Three.js/R3F for actual 3D geometry, cameras, materials, product exploration and spatial scenes;
- raw WebGL/WebGPU for custom GPU effects when the scene genuinely needs them;
- rendered video for deterministic cinematic sequences that do not need live interaction;
- procedural audio only when sound contributes meaning and remains opt-in.

Do not choose a technology before describing the visual behaviour it must create. For every advanced choice, state why a simpler medium is insufficient, required tools/assets, runtime cost, fallback and validation plan. Verify actual tool and package availability.

## 8. Visual checkpoint quality

A creative checkpoint should show the idea, not merely name it. For a substantial project, present:
- three differentiated direction boards or concept compositions;
- a selected homepage composition;
- at least one representative interior/product-page composition;
- a mobile recomposition of the selected direction;
- the visual grammar and technical concept behind the images.

Label generated concept art, static wireframes, rendered browser captures and live prototypes accurately. A generated concept image is not a screenshot of a functioning website.

If an image/artifact has not been rendered and visually inspected, say so. Never call it reviewed, polished or approved. For an implementation checkpoint, capture the actual running site and inspect the image at the stated viewport. Correct obvious composition, hierarchy, crop, typography and overflow defects before asking for approval.

## 9. Choose and explain

Compare the territories using:
- distinctiveness and brand specificity;
- strength of visitor experience and narrative;
- clarity of primary actions and content;
- ability to support all important page families;
- mobile recomposition;
- technical feasibility and asset availability;
- accessibility, performance and maintenance.

Recommend one direction and explain why it wins. State the assumptions that need confirmation. Preserve a viable alternative if the user wants to change course.

## 10. Anti-patterns

- Three concepts that differ only by palette or font.
- Generic moodboards with no actual page composition.
- Effects selected because they are available or fashionable.
- A 3D hero that obscures the product or delays the visitor.
- A single visual trick repeated on every route.
- A desktop scene scaled down without mobile redesign.
- Sound that autoplays or carries essential information.
- Placeholder product names, ingredients, prices, claims or locations presented as facts.
- Treating a concept render as proof of browser behaviour.
- Asking the user to art-direct every detail instead of making informed recommendations.

## Output contract

The art-direction document must contain the selected territory, rejected alternatives and reasons, visual grammar, page-family compositions, variant differentiation rules, technical mapping, media/asset plan, responsive recomposition, motion/audio behaviour, assumptions and acceptance checks.