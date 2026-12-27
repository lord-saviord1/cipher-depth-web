# Motion Accessibility Review

## Purpose

Use this review whenever a project includes scroll-linked movement, page or section transitions, animated reveals, persistent decorative motion, pointer-reactive effects, Canvas/WebGL scenes, video-led sequences or animated navigation.

This is a design-and-validation procedure, not a claim that a checklist or automated score can certify accessibility. Apply it proportionally: a static editorial page does not need a GPU-motion audit, while a site built around full-screen transitions needs deeper review.

## 1. Establish a readable resting state

- Essential text, navigation, controls and meaningful imagery must remain available when animation does not run.
- Do not make opacity-zero or visibility-hidden content depend on a scroll timeline, JavaScript callback, animation library or successful media load to become readable.
- Keep semantic content in HTML. Canvas, SVG filters and WebGL may enhance presentation but must not become the only source of essential information or controls.
- Check no-JavaScript, unsupported-feature, failed-media, print and direct-route states where relevant.
- Ensure focusable elements are not visually hidden, clipped or placed in an unexpected tab sequence while waiting for an animation.

## 2. Honour reduced-motion preferences end to end

Check every motion system, not only CSS:

- CSS keyframes, transitions and scroll-driven timelines.
- JavaScript and Web Animations API sequences.
- GSAP, Framer Motion or other installed animation libraries.
- View Transition API callbacks and pseudo-elements.
- Canvas, WebGL/WebGPU render loops, video and Lottie.

A reduced-motion path should remove or substantially replace non-essential movement, not merely shorten a long animation. Preserve content, hierarchy and navigation. For route changes, prefer immediate navigation or a restrained non-spatial change when motion is reduced. Test the actual cascade and runtime behaviour; the presence of a media query alone proves nothing.

Where the design needs a motion-intensity control, make it discoverable, keyboard-operable, clearly labelled and effective across the scenes it claims to govern.

## 3. Review user control and timing

- Identify motion that starts automatically, repeats, or continues alongside other content.
- For WCAG 2.2.2, check whether moving, blinking or scrolling content starts automatically, lasts more than five seconds and appears alongside other content; when all conditions apply and no exception does, provide a pause, stop or hide mechanism. The control must work with keyboard and touch.
- A reduced-motion preference does not replace a pause control when WCAG 2.2.2 applies: visitors who have not enabled that operating-system preference still need a way to stop qualifying motion.
- WCAG 2.3.3 is a separate Level AAA criterion for disabling non-essential motion animation triggered by interaction. Evaluate it against the chosen conformance target; do not confuse it with the Level A pause/stop/hide requirement.
- Do not treat a scroll-driven animation as automatically equivalent to a time-driven autoplay loop; inspect whether it starts automatically, how long it runs, whether it is presented alongside other content, and how the user controls it.
- Avoid indefinite decorative loops when a static state communicates the same information.
- Do not make users chase a moving control or wait for an animation to finish before they can navigate.

Check the relevant WCAG criteria individually. WCAG 2.2.2 (Pause, Stop, Hide) and WCAG 2.3.3 (Animation from Interactions) address different situations and conformance levels. Do not label one as a substitute for the other.

## 4. Inspect movement magnitude and flashing separately

- Review large-area translation, parallax, zoom, rotation, repeated oscillation and rapid flashing.
- Consider the size of the moving region, contrast, frequency, duration, distance, user control and whether the motion is triggered by interaction.
- Test the actual rendered scene at realistic viewport sizes and on target devices.
- Do not treat a configurable heuristic threshold or an automated oscillation proxy as a WCAG flashing analysis. Where flashing may be present, assess the applicable WCAG 2.3.1 requirements using an appropriate method.
- Offer a static or restrained alternative for motion that is not essential.

## 5. Preserve navigation, focus and interaction

For route and section transitions:

- Keep links and controls operable; transition overlays must not intercept clicks or trap pointer input.
- Move focus to the new route's meaningful heading or main region when appropriate, and restore focus sensibly when returning.
- Preserve browser history, direct URLs, back/forward behaviour and expected scroll position.
- Ensure focus indicators remain visible around clipped, masked, transformed or overflow-hidden elements.
- Do not rely on hover alone. Provide keyboard and touch equivalents.
- Do not hijack wheel, touch or keyboard scrolling to force a visual sequence.
- Make transitions cancellable or safely handle rapid repeated navigation and loading failures.

## 6. Budget rendering and runtime work

- Prefer native browser features and CSS for simple effects; use Canvas or GPU rendering only when the scene justifies it.
- Bound particle counts, texture sizes, render resolution, device pixel ratio and concurrent scenes.
- Pause or reduce non-essential rendering when the scene is hidden, offscreen or idle.
- Handle missing WebGL/WebGPU support and context loss with a useful static fallback.
- Profile interaction responsiveness and frame behaviour on representative mobile hardware. Do not infer performance from a desktop preview alone.

## 7. Required manual test matrix

Run the relevant checks for the project; record exclusions and reasons.

| Test | What to verify |
|---|---|
| Reduced motion enabled | Content remains visible; non-essential movement is removed or replaced |
| Keyboard only | All navigation, controls and motion settings work; focus remains visible |
| Touch | No hover-only behaviour; gestures do not block ordinary page scrolling |
| Direct route and browser history | Routes load directly; back/forward and transition cancellation work |
| JavaScript or media failure | Essential content remains readable and usable |
| Narrow viewport | Layout is recomposed, not merely scaled down; no clipped controls |
| Representative mobile device | Rendering and input remain responsive |
| Screen reader spot-check | Labels, headings, state changes and route changes are understandable |
| Pause/stop controls | Controls govern the motion they claim to control |
| Focus during transitions | No invisible focus target, lost focus or blocked interaction |

## 8. Automated audit: useful evidence, not a verdict

A static or headless audit can help locate suspicious CSS patterns, but it may miss:

- Motion created in external JavaScript bundles or animation libraries.
- Cross-origin stylesheets whose CSSOM is inaccessible.
- Later scroll positions, route changes, pointer states and interaction sequences.
- Runtime effects whose behaviour cannot be inferred from CSS alone.
- Context-specific false positives, such as a legitimate below-the-fold control or a selector architecture the tool cannot understand.

Use automated findings as leads for human verification. Do not use a numeric score as the sole release gate or claim that a clean report means the site is accessible. Pair automated checks with the manual matrix above and record which routes, viewports, preferences and interactions were actually tested.

## 9. Evidence record

For each meaningful motion system, record:

- Route/component and purpose of the motion.
- Trigger type: automatic, scroll-driven, pointer, keyboard, touch, route or user action.
- Rendering mechanism and relevant source files.
- Reduced-motion behaviour and static fallback.
- Pause/stop control, if applicable.
- Keyboard, touch, focus and history behaviour.
- Viewports/devices and test conditions.
- Automated findings, false positives, known blind spots and manual decisions.
- Evidence status: designed, source-inspected, implemented, executed or validated.

## Research source and limitations

This review was informed by the public [css-scroll-driven/scroll-a11y-audit](https://github.com/css-scroll-driven/scroll-a11y-audit) repository. Inspected source files include:

- `src/engine.js` — injected-context rule engine and finding aggregation.
- `src/animation-model.js` — CSS/keyframe model and motion measurements.
- `src/rules/reduced-motion-still-animates.js` — checks whether reduced-motion overrides actually neutralise animation and survive the cascade.
- `src/rules/content-only-revealed-by-animation.js` — checks content that relies on animation to become visible.
- `src/rules/motion-exceeds-safe-thresholds.js` — configurable heuristic checks for movement magnitude and oscillation.
- `src/rules/no-pause-mechanism.js` — heuristic search for controls governing long-running loops.
- `tests/rules.test.mjs` — unit tests for rule behaviour.

The repository declares MIT licensing. This skill records the observed design of the checks and their limitations; it does not bundle or copy the project's source code. The source project's own README explicitly notes that JavaScript-driven motion, inaccessible external stylesheets and later runtime states can escape its audit. Keep that limitation visible whenever this research informs a decision.

Related primary guidance: [WCAG 2.2.2 Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide), [WCAG 2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions), [WCAG 2.3.1 Three Flashes or Below Threshold](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold), [Google Chrome Modern Web Guidance — Motion](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/motion), and [MDN View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API).
