# Capability Module: Practical 3D Examples and Recipes

These examples are implementation starting points, not mandatory patterns. Confirm the project's framework and installed package versions before using them. Use a real supplied product model when accuracy matters; do not replace it with a generic primitive and imply it is the actual product.

## Recipe 1 — React Three Fiber product stage

Use when a product model materially benefits from a controlled 3D presentation. Keep essential product information and actions in accessible HTML outside the canvas.

Dependencies: `three`, `@react-three/fiber`, `@react-three/drei`.

```jsx
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, OrbitControls, useGLTF } from "@react-three/drei";
import { Suspense } from "react";

function ProductModel({ url }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={1} position={[0, -0.8, 0]} />;
}

export function ProductStage({ modelUrl }) {
  return (
    <section className="product-stage" aria-label="Interactive product view">
      <div className="product-stage__canvas">
        <Canvas
          camera={{ position: [0, 0.4, 4.5], fov: 34 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.7} />
            <directionalLight position={[3, 4, 5]} intensity={2} />
            <ProductModel url={modelUrl} />
            <Environment preset="studio" />
            <ContactShadows position={[0, -0.82, 0]} opacity={0.35} scale={5} blur={2.5} />
          </Suspense>
          <OrbitControls
            enablePan={false}
            minDistance={3.5}
            maxDistance={6}
            minPolarAngle={Math.PI * 0.32}
            maxPolarAngle={Math.PI * 0.68}
          />
        </Canvas>
      </div>
      <p className="product-stage__hint">Drag to inspect the product</p>
    </section>
  );
}
```

Implementation notes:
- Replace the model URL with a verified GLB/GLTF asset; confirm licensing and ownership.
- Inspect mesh names, scale, orientation, materials, UVs, normals and texture paths before styling.
- Add a poster image or static product image while loading and when WebGL is unavailable.
- Provide buttons for key views if free rotation is not usable on touch devices.
- Keep product name, price, variants, specifications and purchase action in semantic DOM.

## Recipe 2 — CSS scene depth without WebGL

Use for layered editorial/product compositions where real 3D interaction is unnecessary.

```html
<div class="scene">
  <div class="scene__glow" aria-hidden="true"></div>
  <p class="scene__eyebrow">A considered object</p>
  <img class="scene__product" src="/images/product.webp" alt="Product name" />
  <span class="scene__orbit" aria-hidden="true"></span>
</div>
```

```css
.scene {
  position: relative;
  isolation: isolate;
  min-height: 34rem;
  display: grid;
  place-items: center;
  overflow: clip;
  perspective: 1000px;
  background: var(--scene-background);
}
.scene__glow {
  position: absolute;
  z-index: -1;
  width: min(72vw, 34rem);
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, var(--scene-accent), transparent 68%);
  filter: blur(18px);
  opacity: .45;
}
.scene__product {
  width: min(68%, 27rem);
  max-height: 28rem;
  object-fit: contain;
  transform: rotateY(-9deg) translateZ(35px);
  filter: drop-shadow(0 2rem 2rem rgb(0 0 0 / .18));
}
.scene__orbit {
  position: absolute;
  width: min(82%, 34rem);
  aspect-ratio: 1;
  border: 1px solid currentColor;
  border-radius: 50%;
  transform: rotateX(68deg) translateZ(-20px);
  opacity: .35;
  pointer-events: none;
}
@media (prefers-reduced-motion: reduce) {
  .scene__product { transform: none; }
}
```

This is layered CSS composition, not a real 3D model. Use it when it achieves the desired result with lower cost and better mobile reliability.

## Recipe 3 — Raw Three.js scene lifecycle

Use when the project needs imperative scene control outside React. Mount one renderer per scene, handle resize, and dispose resources when the component is removed.

```js
import * as THREE from "three";

export function mountScene(host) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0.5, 4);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  host.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x334455, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(3, 4, 5);
  scene.add(key);

  const geometry = new THREE.TorusKnotGeometry(0.72, 0.22, 120, 16);
  const material = new THREE.MeshStandardMaterial({
    color: 0x6c8cff,
    roughness: 0.32,
    metalness: 0.35
  });
  const object = new THREE.Mesh(geometry, material);
  scene.add(object);

  let frame = 0;
  let width = 0;
  let height = 0;

  function resize() {
    width = host.clientWidth;
    height = host.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();

  function render() {
    frame = requestAnimationFrame(render);
    object.rotation.y += 0.002;
    renderer.render(scene, camera);
  }
  render();

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
```

This procedural knot is a scene-architecture demonstration, not a product model. Replace it with a verified asset when product fidelity is required. In production, also handle WebGL context loss, visibility pause/resume and asset-loading failures.

## Recipe 4 — Shader label mapping: inspect before choosing

A shader-driven cylindrical label can be useful when a model has no usable UVs, but it is not a universal shortcut. First inspect geometry attributes. If UVs exist and are correct, a conventional texture is usually simpler.

For a cylindrical object, a shader can derive an angle from local/object position:

```glsl
vec2 cylindricalUv(vec3 p) {
  float angle = atan(p.z, p.x);
  float u = angle / 6.28318530718 + 0.5;
  float v = p.y;
  return vec2(u, v);
}
```

This is only the coordinate mapping idea. A complete implementation must account for object orientation, bounding dimensions, seam placement, texture color space, repeat/clamp settings, label aspect ratio and material integration. Validate against the actual model from multiple angles. Do not use this method to fabricate accurate product text or packaging details.

## Recipe 5 — Split-orbit composition

A split orbit can create depth around a central product without requiring a fully interactive 3D scene:
- Draw the rear orbit segment behind the product.
- Place the product image/model in its own layer.
- Draw the front orbit segment above the product.
- Keep each layer independently positioned and responsive.
- Use SVG paths or CSS transforms for predictable, lightweight rendering.
- Treat the orbit as decoration; never let it cover labels, controls or product information.

## Production checklist
- Does the project genuinely benefit from 3D?
- Is the asset real, licensed and visually accurate?
- Have geometry, UVs, normals, materials and texture sizes been inspected?
- Is the camera composed for desktop and mobile?
- Is DPR capped and the model/texture budget appropriate?
- Are animation loops paused when offscreen or hidden?
- Is there a reduced-motion path and a non-WebGL fallback?
- Can keyboard and touch users access equivalent information and actions?
- Are loading, error and context-loss states handled?
- Has the scene been checked on a real mobile device or clearly marked as untested?


## Recipe 6 — Multi-model product configurator

Use when a catalogue contains several real 3D models and visitors need to switch between them in one persistent stage.

Architecture:
- Keep the selector and product facts in semantic HTML.
- Store each model's asset URL, scale, position, orientation and optional material/environment preset in a data map.
- Load only the selected model where possible; show a useful loading state and preserve the previous selection if a new asset fails.
- Normalise model scale, pivot, orientation and material response during asset preparation rather than relying on scattered arbitrary scale values.
- Keep camera controls constrained to useful inspection angles; avoid allowing the model to disappear from view.
- Dispose geometries, materials and textures when replacing models.
- Provide a static product image, accessible selector and clear product name/description when WebGL is unavailable.

Source studies:
- [Animmaster/3D-Cars](https://github.com/Animmaster/3D-Cars): multiple GLB assets selected through a React Three Fiber scene, with environment lighting and contact shadows.
- [Animmaster/CustomWheels](https://github.com/Animmaster/CustomWheels): model selection and environment preset switching with Valtio state.

These are reference implementations, not production-ready code to transplant. Validate the rights and technical quality of every supplied GLB.
