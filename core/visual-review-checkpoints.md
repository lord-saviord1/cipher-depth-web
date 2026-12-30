# Visual Review and Checkpoint Protocol

## Purpose

A website is a visual and functional product. The agent should share visual evidence at useful stages, not wait until the end and not overwhelm the user with constant screenshots.

The review loop is repeatable: prepare a meaningful checkpoint, share the image or live preview, collect feedback, update the direction or implementation, and show the revised result.

## Checkpoint stages

### 1. Reference and visual direction
Before implementation, share a concise visual direction board when imagery materially helps the decision. It may include inspected reference screenshots, generated concept images, typography/palette studies or annotated composition examples. Label source images and distinguish references from generated concepts. Do not present a moodboard as a finished design.

### 2. Structure and layout
Share low-fidelity wireframes, route maps or page-family layout captures when the information architecture is complex or when layout choices materially affect the result. Include desktop and mobile compositions where they differ.

### 3. First visual implementation
Once the first meaningful page or shared shell exists, share a real screenshot or working preview. Prefer a representative page that demonstrates the visual system, navigation, type, imagery and main interaction. State the viewport and whether the image is a live capture, generated concept or mock-up.

### 4. Page-family coverage
As additional routes or page families are implemented, share representative screenshots showing how those pages differ while retaining the same system. Do not send every near-identical route unless it reveals a meaningful issue.

### 5. Responsive and interaction review
Share desktop and mobile captures of the same key journey when the layouts or interactions differ. Include open menus, transitions, forms, galleries, product states or other important interactions as stills, short recordings or live previews when supported.

### 6. Final validation
Share the final key-page screenshots and verified preview/deployment link where available. Include the tested viewport, browser/device context and any remaining untested states.

## Feedback loop

At each checkpoint:
1. State what the image demonstrates and what it does not demonstrate.
2. Ask for feedback only when the choice is consequential or the user has asked to review it.
3. Translate feedback into explicit changes, not vague acknowledgements.
4. Implement the changes and capture the affected area again.
5. Keep a short decision record so earlier approved choices are not accidentally undone.
6. If the user delegates visual decisions, make a reasoned choice and continue; still share meaningful evidence at the next checkpoint.

## Image integrity

- Never fabricate a screenshot of a working site.
- Label generated imagery and conceptual mock-ups as such.
- Do not imply a static image proves interaction, responsiveness or functionality.
- Preserve original image aspect ratio where possible and annotate crops when useful.
- Do not upload private, unreleased or client material to external services without permission.
- If screenshot capture is unavailable, state that and use the best honest alternative: user-provided captures, a preview link, or a clearly labelled design mock-up.

## Avoid review fatigue

Use checkpoints at meaningful decision boundaries, not every small code change. The agent should keep routine implementation moving and show the user the next useful evidence without requiring approval for every minor detail.

## Concept checkpoint quality gate

A direction board is not automatically a useful visual checkpoint. For substantial creative projects, the checkpoint must let the user compare actual compositions and understand how the proposed experience behaves.

Before implementation, show:
- at least three materially different creative territories when the project warrants concept exploration;
- a composed homepage view for each territory, not just abstract mood imagery;
- one representative interior/product/detail composition for the recommended direction;
- a mobile composition that demonstrates intentional recomposition;
- concise annotations for focal hierarchy, navigation, product/content placement and primary action;
- a technical feasibility note distinguishing intended live interaction from static concept art.

A concept board should be specific enough to evaluate layout, scale, typography, imagery/material, depth, atmosphere and brand character. Avoid generic moodboards made only of colours, font samples and unrelated inspiration images.

### Render and inspection evidence

Use precise evidence labels:
- **Generated concept:** an AI-generated illustration or composition, not a rendered website.
- **Static wireframe/mock-up:** a composed design representation with no functioning interaction.
- **Rendered prototype:** a running implementation captured from the actual browser/runtime.
- **Live preview:** a running, accessible build with the stated routes and interactions.

For any generated artifact, state whether it was opened and visually inspected. If the host can render it, inspect the rendered result before presenting it as a reviewed checkpoint. If it cannot, say so and do not claim visual quality was verified. For a running implementation, capture the actual viewport and inspect hierarchy, typography, crop, spacing, overflow, legibility and visible defects before asking the user to approve it.

Do not substitute an uninspected generated sketch for the visual checkpoint required by the project. Do not call a direction approved when the user has not approved it.


## Model-neutral visual evaluation

The choice of AI model is a workflow decision, not a visual-quality guarantee. A model may be more useful for research, brainstorming, code analysis or implementation in a particular environment; treat these assignments as provisional and based on observed results. When comparing models, use equivalent briefs, assets, skill packages and browser conditions. Judge the actual rendered website using the visual scorecard and evidence protocol in [cross-model and cross-browser validation](../tests/cross-model-browser-validation.md). Do not reward source-code complexity, effect count or confident explanations in place of composition, typography, imagery, responsive quality and functional polish. A user's repeated experience with a model may guide the initial choice, but the rendered result remains the acceptance criterion.
