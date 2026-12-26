# Capability Module: Motion Systems

## Select the tool by the job
- CSS transitions/keyframes: simple hover, focus, state and decorative loops.
- Web Animations API: small imperative animations without a large dependency.
- GSAP: complex timelines, coordinated sequences, scroll-linked scenes and advanced control.
- Framer Motion or Motion: React component presence, layout and gesture interactions.
- IntersectionObserver: determine when content enters/leaves the viewport; not an animation engine by itself.

Do not add a library for a two-line transition.

## Motion specification
For each motion define trigger, property, duration, easing, delay, repeat behaviour, interruption, reduced-motion alternative and performance impact. Prefer transform and opacity over properties that cause repeated layout or paint.

## Scroll-linked motion
Use sparingly. Preserve native scrolling, browser history, anchor links and focus. Never trap users in a pinned scene. Ensure the content remains available when JavaScript fails or reduced motion is enabled.

## Lifecycle
Clean up listeners, observers, timelines and animation frames. Pause offscreen and hidden-tab work. Prevent duplicate initialisation during route changes or component remounts.

## Accessibility
Respect prefers-reduced-motion. Avoid flashing and large unexpected movement. Provide pause controls for persistent nonessential animation. Ensure state changes are announced or otherwise perceivable without relying on motion.

## Validation
Test touch, keyboard, reduced motion, route changes, resize, interrupted animations, low-power devices and no-JavaScript fallback where practical.
