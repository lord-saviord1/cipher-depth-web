# Starter: CSS Depth Scene

A low-cost layered scene for a product, object or editorial hero. This is CSS perspective and layering—not a 3D model or WebGL scene.

## HTML
```html
<section class="depth-scene" aria-labelledby="depth-title">
  <div class="depth-scene__glow" aria-hidden="true"></div>
  <span class="depth-scene__ring" aria-hidden="true"></span>
  <div class="depth-scene__content">
    <p class="depth-scene__eyebrow">OBJECT / 001</p>
    <h1 id="depth-title">Made to be noticed.</h1>
    <p>A clear product statement remains readable outside the decorative scene.</p>
    <a class="depth-scene__cta" href="#details">Explore details</a>
  </div>
  <img class="depth-scene__object" src="/images/product.webp" alt="Product name" />
  <button class="depth-scene__pause" type="button" aria-pressed="false">
    Pause motion
  </button>
</section>
```

## CSS
```css
.depth-scene {
  --scene-accent: #8bd9c8;
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(16rem, 0.9fr);
  align-items: center;
  min-height: 38rem;
  overflow: clip;
  padding: clamp(1.5rem, 6vw, 6rem);
  perspective: 1000px;
  background: #101b28;
  color: #fff;
}
.depth-scene__content { position: relative; z-index: 3; max-width: 38rem; }
.depth-scene__glow {
  position: absolute; z-index: -1; right: 5%; top: 10%;
  width: min(55vw, 38rem); aspect-ratio: 1; border-radius: 50%;
  background: radial-gradient(circle, var(--scene-accent), transparent 68%);
  filter: blur(22px); opacity: .32;
}
.depth-scene__ring {
  position: absolute; z-index: 0; right: 6%; top: 12%;
  width: min(50vw, 34rem); aspect-ratio: 1; border: 1px solid #ffffff55;
  border-radius: 50%; transform: rotateX(65deg) rotateZ(-15deg);
}
.depth-scene__object {
  position: relative; z-index: 2; justify-self: center;
  width: min(100%, 28rem); max-height: 31rem; object-fit: contain;
  filter: drop-shadow(0 2rem 2rem #0008);
  animation: object-drift 7s ease-in-out infinite;
}
.depth-scene__pause {
  position: absolute; z-index: 4; right: 1rem; bottom: 1rem;
  min-width: 44px; min-height: 44px;
}
.depth-scene__cta { display: inline-flex; min-height: 44px; align-items: center; }
@keyframes object-drift {
  0%, 100% { transform: translateY(0) rotateY(-8deg); }
  50% { transform: translateY(-12px) rotateY(5deg); }
}
.depth-scene[data-paused="true"] .depth-scene__object { animation-play-state: paused; }
@media (max-width: 700px) {
  .depth-scene { grid-template-columns: 1fr; min-height: auto; gap: 1rem; }
  .depth-scene__object { width: min(72vw, 20rem); max-height: 22rem; }
  .depth-scene__ring { width: 75vw; right: 0; top: 42%; }
  .depth-scene__glow { width: 85vw; top: 35%; right: -10%; }
}
@media (prefers-reduced-motion: reduce) {
  .depth-scene__object { animation: none; transform: none; }
}
```

## JavaScript
```js
const scene = document.querySelector(".depth-scene");
const pauseButton = scene?.querySelector(".depth-scene__pause");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setPaused(paused) {
  scene?.setAttribute("data-paused", String(paused));
  pauseButton?.setAttribute("aria-pressed", String(paused));
  if (pauseButton) pauseButton.textContent = paused ? "Play motion" : "Pause motion";
}

pauseButton?.addEventListener("click", () => {
  const paused = scene?.getAttribute("data-paused") !== "true";
  setPaused(paused);
});

if (reducedMotion.matches) setPaused(true);
reducedMotion.addEventListener?.("change", event => setPaused(event.matches));
```

## Fallback and limits
The image and copy are the experience. If animation fails, CSS is disabled or reduced motion is preferred, the static composition remains complete. On mobile, stack the content, reduce object size and remove excessive perspective. Use real product imagery with correct alt text. Do not use this to imply the visitor can rotate or inspect a real 3D model.
