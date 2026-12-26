# Website Information Architecture and Navigation Intelligence

## Purpose
Choose the right site structure for the product, not the easiest structure for implementation. A website is not assumed to be a one-page landing page. Page count, route hierarchy, navigation persistence, menu behaviour, content relationships and transition language are deliberate product and art-direction decisions.

## 1. Diagnose the information shape
Map audiences and their tasks; content entities; user journeys and decision stages; content volume, update frequency and ownership; trust/legal/operational information; conversion actions; and relationships that should be navigable, searchable, filterable or contextual.

Decide whether each content group needs its own URL, a section within a page, a reusable template, a modal/task flow or a separate application area. Do not turn every item into a page, and do not compress distinct tasks into one long page merely to reduce route count.

## 2. Structural patterns
Patterns are composable. Select one primary architecture and useful secondary patterns.

- **Single-page narrative:** anchored sections for focused campaigns, compact portfolios and one sequential conversion journey. Risks include excessive scrolling, weak deep links and poor growth.
- **Multi-page brand site:** homepage plus distinct About, Product/Service, Work, Journal, FAQ, Contact or other routes. Use when visitors have different needs, content needs depth or search indexing matters.
- **Persistent shell / app-like site:** shared top bar, side rail or shell around multiple routes. Use for dashboards, portals, knowledge libraries and products.
- **Editorial / archive:** index pages, categories, collections, long-form articles, issue/chapter pages and related stories.
- **Product catalogue / commerce:** collections, filters, product detail routes, variants, comparison, cart and checkout.
- **Location / service network:** service or location index, individual detail pages, availability/booking paths and local contact details.
- **Campaign microsite / experience:** distinct campaign route or microsite with a clear relationship to the parent brand.
- **Hybrid / progressive architecture:** expressive homepage, conventional content pages, interactive tools and editorial content together.

## 3. Navigation system
Choose per context: persistent top nav; sticky nav that changes density/contrast on scroll; static header; side rail; full-screen overlay; side drawer; dropdown/mega-menu; contextual local nav; mobile bottom nav; split utility/primary nav; or a minimal homepage nav with richer interior navigation.

Specify desktop/mobile behaviour, sticky/fixed/static state, open/close/dismissal, active route/section, keyboard operation, focus order, Escape handling, focus restoration, touch targets, URL/history behaviour, reduced-motion behaviour and fallback if JavaScript fails.

Do not make a menu clever but difficult to use. Motion must not delay the destination, trap focus or break browser back/forward.

## 4. Route map
Identify global routes, nested routes, dynamic content routes, utility routes (search, cart, account, booking, error), cross-links, breadcrumbs and routes intentionally omitted from global navigation but reachable contextually.

Use stable URLs. Support direct load, refresh, browser history, deep links, canonical URLs and not-found handling. Do not fake a multi-page site by swapping innerHTML into one route unless explicitly building a small prototype.

## 5. Separate architecture from transition language
A persistent header can remain fixed while page content transitions. A full-screen menu can open independently of route transitions. A multi-page site can use no transition. A single-page experience can use section reveals.

Decide separately: information architecture; navigation behaviour; page composition; route/section transition language.

## 6. Page families
Pages need not share identical section sequences:
- Homepage: strongest brand introduction and route discovery.
- Category/index: scan, filter, compare or browse.
- Detail: focused story, evidence, media and action.
- Editorial: readable long-form hierarchy and related content.
- Utility/task: minimal friction and clear completion states.
- Contact/conversion: clear expectations, accessible form and confirmation.

Share design tokens, typography and navigation while allowing page-specific composition, pacing, colour emphasis and media treatment. Do not clone the homepage hero onto every interior page.

## 7. Choose with evidence
Score candidate structures 1–5 for visitor-task fit, content clarity, growth, deep-link/search needs, mobile usability, accessibility, performance/implementation cost and brand/storytelling opportunity. Document why the selected structure wins and which alternatives were rejected. Ask rather than invent a sitemap when requirements are unknown.

## Acceptance checks
- Every important visitor task has a clear route or section.
- Distinct content groups are not unnecessarily buried in one page.
- Every route has a user or operational purpose.
- Global routes are reachable and current route is indicated.
- Direct URL load, refresh, history and deep links work.
- Menus support keyboard, touch, Escape and focus management.
- Desktop and mobile navigation are intentionally designed.
- Shared shell is consistent while page layouts can vary.
- Navigation works with reduced motion and without transition animation.
- Titles, headings, landmarks and links describe their purpose.
- Critical content is not available only through hover or animation.

## Related research
- https://github.com/Animmaster/SVG-Page-transition
- https://github.com/Animmaster/cyber-menu
- https://github.com/pulkitxm/opus-in-motion
- https://github.com/pulkitxm/claude-directory

These are source-inspected references, not blanket endorsements or permission to copy code/assets. See references/external/opensource-motion-and-ui-research.md.