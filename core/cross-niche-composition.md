# Cross-Niche Composition Engine

## Purpose

Choose useful design and engineering techniques by what they accomplish, not by the industry in which they first appeared. A project may combine patterns from unrelated sectors when the combination is coherent, appropriate and evidence-led.

This module is a composition method, not a visual template and not permission to mix references indiscriminately.

## Keep the dimensions separate

Classify the project across these dimensions rather than assigning it one restrictive niche:

1. **Industry and domain:** what the organisation sells, provides or represents.
2. **Experience mode:** utility-first, trust-first, commerce-first, story-first, community-first, spatial/product-first, or a justified combination.
3. **Brand character:** the traits, emotional register and visual identity the brand needs to express.
4. **Visual language:** typography, colour, composition, imagery, material, density, contrast and spatial treatment.
5. **Interaction patterns:** navigation, discovery, comparison, configurators, storytelling, feedback, transitions and forms.
6. **Technical mechanisms:** CSS, SVG, Canvas, WebGL, Three.js/R3F, animation libraries, APIs and content systems.
7. **Conversion and trust structure:** information hierarchy, proof, risk reduction, calls to action and user journey.

A technique may be borrowed across any of these dimensions. The source industry's label must never be treated as a restriction.

## Composition procedure

### 1. Translate the brief into experience needs

Extract:
- user and business goals;
- audience knowledge and expectations;
- primary and secondary actions;
- content and product characteristics;
- trust, compliance and accessibility needs;
- emotional and brand qualities;
- device, performance, budget and maintenance constraints.

Write the needs as outcomes, not aesthetic adjectives alone. Example: "help visitors compare flavours quickly" is more actionable than "make it feel exciting."

### 2. Build a technique opportunity map

Search relevant industry playbooks, visual playbooks, design guides, external references and technical recipes. Search beyond the project's own industry.

For each candidate technique, record:
- technique and source/playbook;
- original context;
- job it performs;
- why that job matters here;
- evidence or implementation confidence;
- adaptation required;
- cost, risks and fallback.

Look for complementary roles, such as:
- trust architecture from fintech;
- editorial pacing from publishing;
- product staging from consumer hardware;
- playful interaction from entertainment;
- ingredient or flavour storytelling from food brands;
- spatial transitions from creative studios.

These are examples, not defaults.

### 3. Select by purpose

Score each candidate from 0–2 for:
- user-goal relevance;
- brand fit;
- clarity or storytelling value;
- distinctiveness;
- responsive viability;
- accessibility and performance (higher score means safer/lighter);
- implementation and maintenance fit.

Reject techniques with weak purpose or disproportionate cost. Do not select a technique just because it is visually impressive or available in a playbook.

### 4. Compose a coherent system

Define:
- one governing visual thesis;
- a stable information and trust structure;
- a restrained set of expressive devices;
- shared rules for type, colour, spacing, surfaces, motion and interaction;
- how borrowed techniques are adapted to the brand;
- what is deliberately excluded.

Prefer one or two expressive mix-ins at first. More are permitted only when each has a distinct role and the whole system remains coherent.

### 5. Test for coherence

Ask:
- Does every borrowed technique support the same brand thesis?
- Does the site still feel like one brand?
- Are visual hierarchy and primary action clear?
- Are patterns adapted rather than copied?
- Does mobile retain the idea without merely shrinking desktop?
- Can the experience work without expensive effects?
- Are accessibility, performance and maintainability acceptable?

If the answer is no, simplify or replace the conflicting technique.

## Cross-niche composition record

Complete this in the art-direction artefact:

| Need or outcome | Borrowed technique | Source context | Adaptation | Evidence/confidence | Cost or fallback |
|---|---|---|---|---|---|

## Rules

- Industry playbooks describe domain needs; they do not fence off visual or technical techniques.
- Visual playbooks describe mechanisms; they do not dictate a whole brand.
- External references are sources of evidence, not templates to clone.
- Never infer implementation technology from appearance alone.
- Do not combine libraries or effects merely because multiple playbooks mention them.
- Preserve the project's own identity and the user's explicit constraints.
- If no cross-niche borrowing improves the outcome, use the project's own domain patterns. Cross-niche composition is an option, not a quota.


## Media-resource strategy: do not let missing assets flatten the idea

A brief may call for a cinematic product story, launch film, animated explainer or immersive visual scene even when the client has supplied no usable footage, photography, sound or 3D files. Treat asset scarcity as a production constraint to solve, not a reason to default to generic stock imagery or abandon the art direction.

### 1. Inventory what actually exists
Classify supplied material as usable, incomplete, low-resolution, unlicensed, technically unsuitable or absent. Ask for missing brand-critical material only when it materially affects accuracy (for example, a real product pack, logo, ingredient claim or regulated product detail). Never fabricate factual product imagery, certifications, testimonials or claims.

### 2. Select a production route
Choose the lightest route that can deliver the intended result:

- **CSS / HTML:** typographic compositions, layered panels, simple geometry, gradients, masks and interface-native motion.
- **SVG:** bespoke marks, line art, path animation, diagrams, wipes and scalable illustration.
- **Canvas 2D:** particles, procedural textures, trails, generative drawing and lightweight interactive fields.
- **WebGL / Three.js / R3F:** custom shader atmospheres, spatial scenes, real product geometry and interactive 3D where justified.
- **Code-generated video:** use a code-driven timeline/composition system when a finished, repeatable video asset is more appropriate than a live browser scene. A Remotion-style workflow can compose typography, shapes, procedural scenes, images, timing and transitions into rendered media.
- **Procedural audio:** where the brief calls for original sound, synthesize simple tones, textures, rhythm or sound cues from code. Keep audio optional, user-initiated and controllable; never autoplay sound.
- **Image generation or commissioned capture:** use when the project needs authored photographic/illustrative material rather than a procedural visual. Confirm the tool is actually available and respect the brand's real product details.

### 3. Decide between live scene and rendered media
Use a live browser scene when user input, real-time response, responsive layout or semantic integration is essential. Use a rendered video when a deterministic cinematic sequence, broad device compatibility, predictable performance or reusable campaign asset is more valuable. A hybrid may use a short rendered film as the hero visual while keeping headings, controls, navigation and product information as real HTML.

### 4. Define the media contract
For every generated asset, specify:
- purpose, aspect ratio, duration and placement;
- source inputs and whether they are original, user-supplied, licensed or generated;
- visual style, palette, typography and motion grammar;
- audio requirements and whether silence is the default;
- output format, poster frame, responsive crops and compression target;
- captions/transcript or equivalent text when information is conveyed;
- reduced-motion/static alternative and a no-media fallback;
- rights/provenance and whether the asset can be redistributed.

### 5. Protect the experience
Do not let video replace essential text, controls or navigation. Respect reduced motion, avoid flashing, provide pause/mute controls for persistent media, load only what is needed, use poster frames, pause offscreen playback and test mobile bandwidth. Keep sound off until the visitor chooses to play it. Do not fake loading progress.

## Cross-niche composition record — media extension

Add rows for missing asset constraints and production decisions:

| Required experience | Available source material | Production route | Why this route | Output/fallback | Rights/provenance |
|---|---|---|---|---|---|

