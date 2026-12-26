# Starter: Raw WebGL Animated Surface

This minimal WebGL2 example draws a procedural animated field. It demonstrates context setup, shader compilation, resize, a pause control and a static fallback. It is decorative, not a substitute for semantic content or a product model.

## HTML
```html
<section class="gpu-panel">
  <div class="gpu-panel__fallback" aria-hidden="true"></div>
  <canvas class="gpu-panel__canvas" aria-hidden="true"></canvas>
  <div class="gpu-panel__content">
    <h2>Built around possibility</h2>
    <p>Keep essential information in HTML, outside the GPU canvas.</p>
    <button class="gpu-panel__toggle" type="button" aria-pressed="false">Pause animation</button>
  </div>
</section>
```

## CSS
```css
.gpu-panel { position: relative; min-height: 30rem; overflow: hidden; background: #111827; color: white; }
.gpu-panel__fallback, .gpu-panel__canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.gpu-panel__fallback { background: radial-gradient(ellipse at 65% 45%, #315b78, #111827 68%); }
.gpu-panel__canvas { display: block; }
.gpu-panel__content { position: relative; z-index: 1; max-width: 40rem; padding: clamp(2rem, 6vw, 5rem); }
.gpu-panel__toggle { min-width: 44px; min-height: 44px; }
@media (max-width: 600px) { .gpu-panel { min-height: 23rem; } }
```

## JavaScript
```js
const root = document.querySelector(".gpu-panel");
const canvas = root?.querySelector("canvas");
const button = root?.querySelector("button");
const fallback = root?.querySelector(".gpu-panel__fallback");
const gl = canvas?.getContext("webgl2", { alpha: false, antialias: false });
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (root && canvas && gl) {
  const vertexSource = `#version 300 es
  const vec2 positions[3] = vec2[3](
    vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0)
  );
  void main() { gl_Position = vec4(positions[gl_VertexID], 0.0, 1.0); }`;

  const fragmentSource = `#version 300 es
  precision highp float;
  uniform vec2 u_resolution;
  uniform float u_time;
  out vec4 outColor;
  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    float wave = 0.5 + 0.5 * sin(uv.x * 5.0 + uv.y * 3.0 + u_time);
    vec3 a = vec3(0.035, 0.07, 0.12);
    vec3 b = vec3(0.12, 0.34, 0.43);
    outColor = vec4(mix(a, b, wave * 0.65), 1.0);
  }`;

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source); gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader); throw new Error(message);
    }
    return shader;
  }

  let program, raf = 0, paused = reduceMotion.matches, startAt = performance.now();
  try {
    program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vertexSource));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragmentSource));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const resolution = gl.getUniformLocation(program, "u_resolution");
    const time = gl.getUniformLocation(program, "u_time");
    const mobile = matchMedia("(max-width: 600px)");

    function resize() {
      const rect = root.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, mobile.matches ? 1 : 1.25);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    function frame(now) {
      gl.uniform1f(time, (now - startAt) * 0.00025);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    }
    function stop() { cancelAnimationFrame(raf); raf = 0; }
    function start() { if (!paused && !document.hidden && !raf) raf = requestAnimationFrame(frame); }
    function setPaused(value) {
      paused = value; stop();
      button.setAttribute("aria-pressed", String(paused));
      button.textContent = paused ? "Play animation" : "Pause animation";
      start();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(root);
    const visibility = () => document.hidden ? stop() : start();
    document.addEventListener("visibilitychange", visibility);
    const intersection = new IntersectionObserver(([entry]) => entry.isIntersecting ? start() : stop());
    intersection.observe(root);
    button.addEventListener("click", () => setPaused(!paused));
    reduceMotion.addEventListener?.("change", e => setPaused(e.matches));
    resize();
    fallback.hidden = true;
    setPaused(paused);
  } catch (error) {
    console.error("WebGL scene unavailable; using CSS fallback.", error);
    canvas.hidden = true;
    button.disabled = true;
  }
} else if (canvas) {
  canvas.hidden = true;
  if (button) button.disabled = true;
}
```

## Production notes
- This is a WebGL2-only starter. If WebGL2 is unavailable or shader compilation fails, the CSS fallback remains visible.
- In production, retain references to observers/listeners and dispose them when the component unmounts; handle `webglcontextlost` and restoration explicitly.
- Mobile DPR is capped at 1.0; desktop at 1.25. Reduce shader complexity or disable the scene on low-power devices.
- The canvas is decorative. Essential controls, copy and navigation stay in HTML.
- Test actual mobile GPUs and browsers. A successful shader compile on desktop is not proof of mobile support.
