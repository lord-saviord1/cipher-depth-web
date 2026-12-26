# Motion and Interaction Design

Motion should explain state, hierarchy, continuity or spatial relationships. Every animated element needs a purpose and a static fallback.

## Interaction patterns
- Hover/focus feedback: reveal affordances without hiding essential information.
- Magnetic/cursor effects: desktop enhancement only; never replace clear pointer targets.
- Pinned sections: use for a coherent sequence, not to trap scrolling.
- Mask wipes and page transitions: preserve orientation, browser history and focus.
- Parallax: subtle, bounded and disabled/reduced when requested by user preferences.
- Image trails/particles: decorative, performance-budgeted and never behind essential text if contrast suffers.
- Forms: visible labels, inline validation, clear success/error states and keyboard operation.

## Motion accessibility
Respect `prefers-reduced-motion`. Persistent nonessential movement must have a pause/stop mechanism. Avoid flashing, excessive scale/rotation, scroll hijacking and motion that delays access to content. Do not make essential information appear only after an animation completes.

## Engineering guidance
Prefer CSS transitions for simple state changes. Use GSAP or a similar timeline library when sequencing complexity justifies it. Use IntersectionObserver for reveal triggers. Pause expensive loops when offscreen or tab-hidden. Avoid layout-thrashing animation; prefer transform and opacity where suitable. Test touch devices and keyboard focus.

## Good vs poor examples
**Good:** a product gently floats, has a visible pause control, stops when the page is hidden, becomes static under reduced-motion preference and is replaced by a composed still on small/low-power devices.

**Poor:** a full-page scroll animation prevents normal scrolling, the visitor cannot stop it, text moves while being read and the mobile GPU struggles.

**Good:** a button transition confirms the state change immediately and preserves keyboard focus.

**Poor:** a cursor effect imitates a button but has no accessible name, hit target or keyboard operation.


## Route and page-level motion

Treat route transitions, section choreography, component state changes and intro/preloader sequences as separate design decisions. A persistent site shell can remain stable while route content changes. Use design/page-transition-systems.md for motion contracts and capabilities/motion-pattern-cookbook.md for implementation patterns. Never let motion replace usable navigation, semantic page structure or browser history.
