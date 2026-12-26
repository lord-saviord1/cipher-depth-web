# Starter: Canvas 2D Ambient Field

Use Canvas for lightweight particles, texture or ambient movement. The canvas is decorative; meaningful text and controls remain in HTML.

## HTML
```html
<section class="ambient-panel">
  <canvas class="ambient-panel__canvas" aria-hidden="true"></canvas>
  <div class="ambient-panel__content">
    <h2>Ideas in motion</h2>
    <p>The message remains available even if Canvas is unsupported.</p>
    <button class="ambient-panel__toggle" type="button" aria-pressed="false">Pause animation</button>
  </div>
</section>
```

## CSS
```css
.ambient-panel { position: relative; min-height: 28rem; overflow: hidden; background: #111b2a; color: white; }
.ambient-panel__canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.ambient-panel__content { position: relative; z-index: 1; max-width: 40rem; padding: clamp(2rem, 6vw, 5rem); }
.ambient-panel__toggle { min-width: 44px; min-height: 44px; }
@media (max-width: 600px) { .ambient-panel { min-height: 22rem; } }
```

## JavaScript
```js
const panel = document.querySelector(".ambient-panel");
const canvas = panel?.querySelector("canvas");
const toggle = panel?.querySelector(".ambient-panel__toggle");
const ctx = canvas?.getContext("2d");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (ctx && canvas && panel) {
  let width = 0, height = 0, raf = 0, paused = reduceMotion.matches;
  let particles = [];
  const mobile = window.matchMedia("(max-width: 600px)");
  const count = () => mobile.matches ? 18 : 42;

  function resize() {
    const rect = panel.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, mobile.matches ? 1 : 1.5);
    width = Math.max(1, rect.width); height = Math.max(1, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({ length: count() }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
      r: 1 + Math.random() * 2
    }));
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(150, 210, 220, .55)";
      ctx.fill();
    }
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(150, 210, 220, .55)"; ctx.fill();
    }
    raf = requestAnimationFrame(tick);
  }

  function stop() { cancelAnimationFrame(raf); raf = 0; }
  function start() { if (!paused && !document.hidden && !raf) tick(); }
  function setPaused(value) {
    paused = value; stop();
    toggle?.setAttribute("aria-pressed", String(paused));
    if (toggle) toggle.textContent = paused ? "Play animation" : "Pause animation";
    start();
  }

  const observer = new IntersectionObserver(([entry]) => entry.isIntersecting ? start() : stop());
  observer.observe(panel);
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(panel);
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  toggle?.addEventListener("click", () => setPaused(!paused));
  reduceMotion.addEventListener?.("change", e => setPaused(e.matches));
  resize();
  setPaused(paused);
}
```

## Fallback and mobile limits
If `getContext("2d")` returns null, the panel's background and HTML content still work. For a stronger fallback, provide a static CSS gradient or image. This starter caps DPR and uses fewer particles on narrow screens. Keep particle counts modest; never draw essential text into the canvas. Test resizing, hidden-tab pause, offscreen pause, reduced motion and touch-device performance.
