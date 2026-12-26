# Internal Project Case Studies and Engineering Lessons

These are condensed notes from earlier repository/source reviews. They are not claims that every project was production-ready. Where a limitation is recorded, preserve it when using the example.

## TAG — 3D consumer product experience
Next.js with React Three Fiber, Three.js, Drei and Lenis; custom asset preparation and multiple GLB levels. The reviewed GLBs contained POSITION/NORMAL/TEXCOORD_0; high, medium and low geometry variants existed, with medium/low used by the loader. Lesson: real product geometry and mobile LOD matter; do not substitute decorative approximations for the actual asset. Original FBX/source product images were absent from the inspected repository snapshot.

## Razzl — 3D beverage brand
Next.js + R3F/Three.js/Drei. The reviewed GLB was approximately 951 KB, one mesh, 26,402 vertices and 52,800 triangles, with POSITION/NORMAL but no UVs or embedded textures. A custom shader maps the label cylindrically from object position; liquid/cap and effects are procedural. Lesson: inspect asset attributes before assuming a conventional textured workflow; shader-driven art direction can be powerful but must be tuned and tested.

## Jochebed's Touch — botanical WebGL experience
Raw WebGL, custom shader programs and buffers, procedural botanical scene, Canvas 2D ASCII intro, scroll reveals/pinned scenes, palette/pointer interaction, reduced-motion support and no-WebGL fallback. Lesson: raw WebGL can be appropriate for a bespoke visual system, provided graceful degradation and accessible alternatives exist.

## Penova — service website
Next.js service site with Canvas 2D particle depth field, CSS perspective/translateZ, pointer interaction, IntersectionObserver, reduced motion, hidden-tab suspension and DPR caps. Lesson: atmospheric depth does not require WebGL; disciplined Canvas/CSS can be lighter.

## Project NODE — academic infrastructure
Offline-first academic system with Express/SQLite/JWT, PWA/service worker, local-network considerations, academic content, alias/fuzzy search, QR chunked transfer and BM25-style tutor functionality. Review identified fallback JWT secret and weak demo password minimum; hardening is required before production claims.

## LASU Connect — student community
Socket.IO messaging, channels/posts/follows/votes/moderation, JWT/bcrypt, event/free-ticket routes, QR tickets, rate limits, membership checks, Cloudinary and email. Paid event flows, verified badges, boosting and advertising were not implemented in inspected routes. Lesson: distinguish roadmap from shipped features.

## GITC 2026 — registration/check-in
Supabase/Postgres, Edge Functions, RLS, QR registration/check-in/email. Static source review identified potential race conditions in capacity reservation and check-in updates; tests were not executed. Lesson: transactional correctness is essential for scarce capacity.

## Zenith Offline Proof
TweetNaCl Ed25519 signed receipts, offline verification, expiry/duplicate/replay checks, chained logs and reconciliation; prototype with synthetic-data risk model, not production bank integration.

## CipherStream
Express/MongoDB, Monnify payments/webhooks, subscriptions/entitlements and Flutter video player. A freeAccessMode bypass existed in the reviewed source; do not describe paid access as production-secure without further validation.

## Cipher PR Admin and Cipher Audit
Admin: Next API/MongoDB CMS, roles, sessions/JWT, bcrypt, login lockout, scheduled publishing and Cloudinary. Audit: browser JSON-LD heuristics, Search Console CSV and AI explanations via user-supplied Anthropic key; not a complete Schema.org validator or Google OAuth SaaS.

## Cipher PR web family
Vanta.NET/Three.js ambient network, Zdog pseudo-3D, Vanilla Tilt, GSAP/ScrollTrigger, Canvas/pointer lighting. Some effects were duplicated across sites; reusable functions included initInteractive3D, initBoot, initNavTransition and FacetFX. Lesson: consolidate proven effects into documented reusable modules only after testing dependencies and behaviour.

## QuestVerse
React/TypeScript photo-quest prototype with geolocation, file camera input/image compression, IndexedDB, local pins and CSV export; optional Supabase. Map page was a placeholder in inspected version.

## Full Midnight Shutdown
Paystack checkout, HMAC webhook, Supabase ticket records, ticket/gate codes, Resend and admin check-in. Lesson: verify webhook signatures, idempotency, duplicate check-in prevention and clear reconciliation.

## Static/hospitality and association projects
MASSA-LASU was a static association site with placeholder login/forms and PDF links. African Garden Lodge was a static multi-page hospitality site with Bootstrap, gallery/lightbox, Formspree/WhatsApp and no booking engine. Lesson: do not imply a form or booking system is functional unless the backend and end-to-end flow are verified.

## Evidence caveat
These notes reflect prior source reviews and repository snapshots. Re-open current repositories before reusing implementation details; code may have changed. The Fintava Pay work (Finstore, Loma Bank, Cardex) and affiliated speedmap.io work are experience context, not code-grounded case studies in this repository set.
