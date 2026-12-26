# Animmaster Repository Research Inventory

**Owner:** [Animmaster](https://github.com/Animmaster)  
**Purpose:** Track coverage of the friend's public repository collection used as a source of motion, interaction, site-architecture and creative-engineering research.

## Count discrepancy — search results are not the full account

- A GitHub profile snapshot available during this research showed **90** in the repository tab. That snapshot was cached/stale, so it is not a verified live total.
- The GitHub repository search connector returned **86** results for `user:Animmaster`. Adding `fork:true` returned the same 86.
- Therefore **86 is the number surfaced by that search query, not a verified complete account inventory**. The profile snapshot itself showed a larger count, and the current live total may be higher still.
- The repository search endpoint is not a reliable substitute for the account's full paginated repository listing. The four-item difference between the cached profile count and search result is unresolved.
- This snapshot accounts for all 86 search results: 78 repositories are listed in the main source-inspection index, seven additional repositories were subsequently source/HTML-inspected, and one result is withheld from content inspection for age-suitability. That gives 85 source/HTML-inspected results and one withheld result. This is not a full code audit of all files in those repositories.

## Coverage definitions

- **Selected source inspected:** at least one relevant source file, README or HTML page was read. This does not mean every file was reviewed.
- **Tree-only:** repository tree/metadata was inspected, but source behaviour has not yet been analysed.
- **Limited inspection:** a source file was present but only part of a compiled bundle, embedded data or page shell was examined.
- **Withheld:** one result was not opened or analysed because it appeared unsuitable for a teen research session. Its name and URL are intentionally not reproduced here.

## Selected source/HTML inspected (85 surfaced repositories)

- `3D-CARDS`
- `3D-Cars`
- `3d-scroll-effect`
- `AidEasy`
- `AnimeV`
- `ARK`
- `aww_Hafex`
- `Blur-Slider`
- `bounce-hover`
- `Circular-Gallery`
- `Cornelia`
- `Creative-Clutter`
- `CRISMATH_GIFT`
- `curve-gallary`
- `CustomWheels`
- `cyber-menu`
- `Dexter-Morgan-Portfolio`
- `Dive-in-effect`
- `docs`
- `Dynamic-font-weight`
- `Flatter`
- `FlexUI`
- `flip-effect`
- `floating-videos`
- `Furniking`
- `FURROW-rebuild`
- `Gabriel-Contassot-Scroll-Animation`
- `GAMELAND`
- `GRADIENT`
- `Grid-Motion`
- `gsap-flip-effect`
- `gsap-hover-effect`
- `Headphones`
- `hero-animation`
- `hidden-marquee`
- `Image-Flock`
- `Insane-PRELOADER`
- `Ironhill-section-rebuild`
- `ITcompany`
- `LandingPage-Reveal`
- `LandoNorris-Effect`
- `LeoParpeix-Scroll-Animation-`
- `mask-image-hover`
- `Mat-Voyce-Scroll-Animation`
- `online_shop`
- `Parallax-website`
- `Particle-logo-simulation`
- `portfolio-hover-effect`
- `Sakura-Effect`
- `Scroll-Animation-WonJyou`
- `Scroll-Effect`
- `scroll-section-animation`
- `shader-gallary`
- `shop.co`
- `Show-case-effect`
- `site-DigAgancy`
- `site-gloria`
- `site-Hounter`
- `site-Meestup`
- `site-podcast`
- `site-Themebaue`
- `site-unixstudio`
- `Smooth-scroll-Slider`
- `Smooth-slider`
- `space-bg`
- `SPLICE`
- `StreamVibe`
- `SVG-Page-transition`
- `text-animation`
- `trxlv`
- `Valentin-GIFT`
- `water-effect`
- `Webgl-sexsy-Slider`
- `Webgl-Shader-for-BG`
- `Webgl-Shaders`
- `Wildsoul`
- `words-preloader`
- `YourBank`

### Limited-inspection notes

- `FURROW-rebuild`: HTML/README and media tree inspected; repository identifies itself as a recreation of another studio's award-winning site. Treat as a structural/media study only; do not reproduce its identity or assets.
- `Cornelia`: HTML shell, asset tree and selected script inspected.
- `Mat-Voyce-Scroll-Animation`: source file contains a very large embedded base64 image; review was limited and that embedded image was not decoded.
- Several template-site JavaScript files are generated/compiled bundles. They were inspected for selected structure and interaction patterns, not treated as clean reusable source modules.
- Source inspection does not imply live visual inspection, browser execution, performance measurement or accessibility testing.

Additional repositories moved from tree-only to source/HTML inspection in the final pass:
- `Dragon-Scroll-Effect`
- `Obys-clone`
- `Show-case`
- `Samurai`
- `Draggable-menu`
- `Circular-Effect`
- `SOS`

None of the 85 age-appropriate search results remain tree-only. Their inspection depth remains selective and is documented in the research notes.

## Research principles and provenance

The repositories below are cited as research references. This document makes no claim about private agreements, special permissions or rights to reuse their source code. A repository being publicly viewable does not by itself establish permission to copy or redistribute its code or bundled materials. Record the exact source and licence status before any reuse.

For every technique promoted into Cipher Depth Web:
1. Record the repository and exact source path.
2. Describe the observed mechanism and the user-facing job it performs.
3. State clearly whether the technique was independently reimplemented, whether source code was reused, or whether reuse rights were separately verified. Do not imply code reuse or permission when neither has been established.
4. Verify rights for every font, image, model, sound, video, library and dependency.
5. Add accessibility, responsive, performance and fallback requirements.
6. Keep evidence labels honest: source-inspected, visually-inspected, executed, tested or inferred.

## Next audit steps

1. Reconcile the 86 search results with the profile's full paginated repository listing; the connector's current search results do not settle the account-wide total.
2. Revisit limited inspections and inspect additional relevant files rather than assuming a single script explains the whole project.
3. Continue classifying site builds by domain and page architecture, especially FMCG/food, commerce, travel, entertainment, architecture, events, community and creator tools.
4. Add source links and exact file paths to every technique record. Do not publish private comments, personal conversations or assumptions about agreements.
5. Record code-reuse status separately from idea attribution and licence status.
