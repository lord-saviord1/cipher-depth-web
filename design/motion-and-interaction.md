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
Respect `prefers-reduced-motion`. Avoid flashing, excessive scale/rotation, scroll hijacking and motion that delays access to content. Provide pause/stop for persistent nonessential movement where appropriate.

## Engineering guidance
Prefer CSS transitions for simple state changes. Use GSAP or a similar timeline library when sequencing complexity justifies it. Use IntersectionObserver for reveal triggers. Pause expensive loops when offscreen or tab-hidden. Avoid layout-thrashing animation; prefer transform and opacity where suitable. Test touch devices and keyboard focus.
