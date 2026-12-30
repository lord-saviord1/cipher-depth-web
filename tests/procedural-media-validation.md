# Procedural Media Validation Matrix

## Purpose

Use this matrix when a project selects a procedural visual, audio or audiovisual capability. A source file that compiles is not proof of a usable experience. Record the target browser/device, test method, result and evidence for each applicable check.

## Evidence states

- **Source inspected:** implementation was read; no execution claim.
- **Built:** the project build completed.
- **Rendered:** an actual browser/media output was produced and viewed/listened to.
- **Executed:** interaction and runtime behaviour were exercised.
- **Measured:** frame time, memory, decode time, audio peaks or export properties were measured.
- **Validated:** the stated acceptance criteria passed on the named environment.

Never promote a technique to validated without the corresponding evidence.

## Shared visual-system checks

- [ ] A meaningful static first render exists before expensive animation starts.
- [ ] Essential copy, navigation and controls remain semantic HTML.
- [ ] Keyboard and touch users can access every essential interaction.
- [ ] prefers-reduced-motion produces a complete, understandable resting state.
- [ ] Persistent motion has the required pause/stop/hide control.
- [ ] Rendering pauses or reduces work when hidden/offscreen where practical.
- [ ] Resize, orientation and mobile viewport changes preserve composition.
- [ ] Device pixel ratio and internal render resolution have explicit limits.
- [ ] GPU/Canvas failure produces a useful fallback, not a blank hero.
- [ ] Asset rights, fonts, models and source provenance are recorded.

## Procedural environment shaders

- [ ] Camera rays, coordinate spaces and scene bounds are documented.
- [ ] Shader compilation failure and context loss are handled.
- [ ] Sample counts, noise octaves and reflection cost are bounded.
- [ ] Quality scaling is available for integrated/mobile GPUs.
- [ ] Tone mapping, gamma and colour-space assumptions are checked.
- [ ] Deterministic events reproduce from the same seed.
- [ ] Actual output is reviewed at desktop and narrow/mobile sizes.

## Parametric point geometry

- [ ] Geometry generation is deterministic from the selected seed.
- [ ] Static geometry is uploaded once when it does not change.
- [ ] Point/line/hair layers have separate, intentional depth/blending rules.
- [ ] Point density and overdraw are measured on a representative device.
- [ ] Shader animation is bounded and a static/pause state is available.
- [ ] Pointer interaction yields to touch and keyboard alternatives where needed.

## Deformable/WebGPU materials

- [ ] WebGPU API, adapter and device availability are feature-detected.
- [ ] Adapter/device failure and device.lost are handled.
- [ ] An opaque/simple renderer or static product fallback exists.
- [ ] Simulation timestep, substeps, damping and stability limits are documented.
- [ ] Rest-space material mapping remains stable under deformation.
- [ ] Back-face depth/thickness and transmission passes are checked for artifacts.
- [ ] Memory, frame time and thermal behaviour are measured on target hardware.
- [ ] No ordinary product page uses a complex simulation without a clear interaction need.

## Canvas contour and image-sequence systems

- [ ] Precomputed data size is measured and compressed/simplified where possible.
- [ ] Canvas logical dimensions and backing-store dimensions are separated.
- [ ] Sequence loading uses a bounded queue and does not decode every frame at once.
- [ ] Missing/not-yet-decoded frames have a defined fallback.
- [ ] Scroll/timeline mapping remains stable after resize and refresh.
- [ ] Mobile framing is intentionally designed rather than blindly cropped.
- [ ] Static stills preserve the story and essential content.

## Camera capture and image processing

- [ ] Camera permission is requested only after clear user action.
- [ ] Denied, unavailable and revoked permission states are handled.
- [ ] Media tracks stop when the experience is closed.
- [ ] Capture waits for video readiness and valid dimensions.
- [ ] Image data is not uploaded without explicit consent.
- [ ] Retake, download and deletion behaviour is clear.
- [ ] Mobile camera/orientation behaviour is tested.

## Procedural audio

- [ ] AudioContext is created/resumed only after a user gesture.
- [ ] Suspended/interrupted/closed context states are handled.
- [ ] Audio events are scheduled against AudioContext.currentTime or a transport.
- [ ] Gain envelopes avoid clicks and abrupt discontinuities.
- [ ] Polyphony, event density and effect tails are bounded.
- [ ] Pause, mute and volume controls work by keyboard and touch.
- [ ] No audible autoplay occurs.
- [ ] Output has been listened to on a named device/headphone/speaker setup.
- [ ] Peak level, clipping, duration and channel layout are checked.

## Offline audio and audiovisual export

- [ ] Fixed sample rate, channel count, duration, frame rate and seed are recorded.
- [ ] Audio and visual output derive from the same authored cue/timeline data.
- [ ] Frame/time/beat conversion is explicit and tested.
- [ ] Exported WAV header, PCM layout and duration are verified.
- [ ] Final muxed output is played and inspected for sync drift.
- [ ] Render failures and missing assets produce actionable errors.

## Test record

For each project, record:

- Project and selected capability.
- Browser, OS, device class and viewport.
- GPU/API support and fallback path exercised.
- Reduced-motion and keyboard/touch checks.
- Runtime/render/export measurements.
- Screenshot, recording or audio evidence location.
- Defects found and fixes made.
- Final evidence state: source inspected, built, rendered, executed, measured or validated.


## Event-coupled audiovisual checks

- [ ] A visible event and its sound counterpart share one event ID or authored cue.
- [ ] Visual and audio responses use the same event trigger and a documented timing relationship.
- [ ] Independent random systems are not presented as synchronized counterparts.
- [ ] The visual event still occurs when audio is muted, unavailable or not user-enabled.
- [ ] Event density, cooldown and audio polyphony are bounded.
- [ ] A deterministic seed or reproducible event fixture exists when repeatable testing is needed.
- [ ] Perceived alignment has been listened to on a named output device; source timestamps alone are not treated as proof.
- [ ] The test record distinguishes source inspection, execution, listening and measured latency.


## Renderer comparison checks

- [ ] The visual target is described before choosing a renderer.
- [ ] A comparison was performed when the procedural hero is central and renderer choice could materially affect fidelity.
- [ ] Candidate prototypes use matched viewport, framing, palette and motion state.
- [ ] Actual screenshots are captured and inspected when browser rendering is available.
- [ ] Visual fidelity, responsive control, fallback/accessibility, complexity and measured performance are considered separately.
- [ ] The simplest candidate that meets the target is selected; complexity is not rewarded by itself.
- [ ] If actual rendering was unavailable, visual comparison is marked NOT RUN and no visual winner is claimed.
