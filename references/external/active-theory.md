# Active Theory — Immersive Environments and Portfolio Navigation

**Primary URL:** https://activetheory.net/  
**Evidence reviewed:** Active Theory v5 and v5-era portfolio interviews; current homepage text was JavaScript-gated in the text inspection, so this is a historically documented mechanism analysis, not a claim that the current page is identical.  
**Evidence sources:** [Communication Arts — Active Theory v5](https://www.commarts.com/webpicks/active-theory-1), [Communication Arts — Active Theory newer portfolio](https://www.commarts.com/webpicks/active-theory-2), [The Webby Awards — Active Theory v5](https://www.webbyawards.com/crafted-with-code/active-theory/).

## What was observed or documented
- The v5 portfolio was built around real-time environments users could switch between.
- The environments drew from places connected to the studio and its history.
- A large screen inside the environment made the studio's work visible rather than letting the environment become the entire point.
- Navigation offered a direct route to work and contact; the later documented portfolio used a scroll-responsive pill navigation and AI-assisted project discovery.
- Active Theory described WebGL and its internal JavaScript framework as core technology for v5/ATv5.

## What to borrow
- **Environment as brand narrative:** a spatial scene can express the organisation's identity and history.
- **A focal content surface:** place actual work, product or information inside the immersive environment so the scene supports communication.
- **Audience-aware navigation:** creative exploration can coexist with direct routes for visitors who simply need work examples or contact.
- **Progressive revelation:** change the environment when the visitor has a meaningful reason to explore, not as an arbitrary effect.

## How it works (documented vs inferred)
- Documented: real-time environment switching, WebGL implementation, central screen, filters and a direct work/contact route.
- Inferred design principle: the central screen creates a stable information anchor within a changing environment. Treat this as an interpretation, not a source-code claim about exact DOM or scene architecture.

## When not to use it
- Do not use a full-screen immersive environment for a simple service, banking, booking or information site where users need immediate task completion.
- Avoid it when the project has no meaningful spatial story, lacks suitable assets, or cannot afford performance/accessibility testing.
- Do not copy the studio's specific environments, navigation or visual identity.
- Do not hide the work, pricing, contact route or essential copy behind exploration.

## Implementation guidance
Start with a static scene composition or a small Three.js/R3F stage. Add WebGL only when the concept requires real-time spatial rendering. Keep semantic navigation and content in the DOM. Provide a direct "View work" / "Contact" path, reduced-motion mode, pause control for persistent movement and a static fallback.

Tags: immersive portfolio; WebGL; environmental storytelling; navigation; central focal surface; high-cost expressive reference.
