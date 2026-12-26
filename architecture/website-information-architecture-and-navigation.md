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

## 9. Experimental structural patterns

Use these when the content and audience support exploration. They are structural choices, not merely animation effects.

- **Gateway / intro route:** a short branded entry experience that leads into the main site. Use only when the entry itself adds meaning; provide a clear enter/skip path, direct route access and a remembered/accessible way to bypass repeat intros.
- **Choose-your-path homepage:** visitors select a role, interest, product family or journey, and the site adapts the next route or content set. Keep the choices understandable and provide a way back/change path.
- **Split-screen dual narrative:** two audiences, products, stories or opposing ideas have parallel visual tracks that can be explored independently or compared.
- **Chapter / story map:** a sequence of chapters with a persistent progress/navigation rail and distinct page or section compositions. Each chapter should remain linkable where possible.
- **Interactive atlas / map:** content is organised spatially (locations, collections, projects, knowledge or product families). Always provide an equivalent list/search route; do not make a canvas the only way to navigate.
- **Persistent text + changing visual stage:** one side holds a sticky description while the other side scrolls through visual panels, updating the active item and progress marker. On mobile, convert to a sequential stack or controlled carousel.
- **Layered product explorer:** product variants, ingredients, components, use cases or technical layers are explored through linked subviews rather than a single long product page.
- **Index as the primary interface:** a typographic, searchable, filterable or spatial index is the homepage; detail pages open from it. Useful for portfolios, archives and catalogues.
- **Multi-scene campaign world:** a hub connects several distinct visual environments or campaign chapters. Shared navigation and brand tokens make the experience coherent without forcing every page into one layout.
- **Content-as-interface:** the navigation is embedded in the material itself—editorial contents, product labels, diagrams, timelines, dossiers or annotated imagery. Retain conventional accessible links and headings as the underlying structure.

For every experimental structure, define orientation, wayfinding, route semantics, keyboard/touch alternatives, deep links and a conventional fallback. Ingenuity must not turn into a puzzle that hides essential information or conversion actions.

## 10. Route map example

A hybrid consumer brand could use:
- / — expressive brand introduction and primary routes
- /products — catalogue/index
- /products/[slug] — product detail and variants
- /ingredients — ingredient archive
- /journal — editorial index
- /journal/[slug] — article detail
- /about — brand story and provenance
- /stockists — location/service finder
- /contact — contact and support

A product platform might instead use a persistent shell with /overview, /workspace, /reports, /integrations, /help and /settings. These are illustrative patterns, not prescribed routes.
