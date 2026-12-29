# Code-Generated Audiovisual Production

## Purpose

Create original motion and media when a project needs a distinctive visual story but the client has not supplied enough usable footage, photography, sound or 3D material. The goal is not to imitate one reference. It is to give the agent a practical production vocabulary: procedural scenes, authored motion chapters, code-composed video and optional original sound.

This capability is optional. It must be selected because it solves a real communication or art-direction problem, not because the tools are impressive. For implementation-specific visual architectures, use [procedural visual systems](procedural-visual-systems.md); for browser DSP, deterministic composition and offline audio export, use [procedural audio systems](procedural-audio-systems.md). This document remains the cross-media production strategy and shared-timeline guide.

## Creative grammar

Build an original visual system from the coordinated ingredients the concept needs. The system may be restrained or richly layered; coherence, purpose and production quality matter more than ingredient count:

- **Timing:** one timeline, shared durations, beat divisions, pauses, chapter boundaries and transition windows.
- **Motion:** reusable easing, interpolation, spring response, stagger rules and motion intensity.
- **Composition:** typography, scale, grids, masks, geometric forms, panels, negative space and focal hierarchy.
- **Material:** grain, blur, displacement, liquid fields, glow, line work, particles, texture and depth.
- **Generative logic:** deterministic seeds, bounded randomness and repeatable parameters.
- **Sound:** optional synthesized tones, pulses, ambience or rhythmic cues that support the visual sequence without becoming essential to understanding it.
- **Narrative:** each chapter communicates one idea and hands off clearly to the next.

The code-generated showreel approach in [Opus in Motion](https://github.com/pulkitxm/opus-in-motion) is a useful systems reference: central timing, shared motion helpers, modular scenes and distinct chapters. Study its structure and outcomes; independently author Cipher Depth Web implementations. Verify exact licensing before reusing any code, assets or bundled media.

## Choose the right output

| Output | Use when | Typical implementation |
|---|---|---|
| Live procedural website scene | Visitors need to interact, explore, configure or respond in real time | HTML/CSS/SVG, Canvas 2D, WebGL, Three.js/R3F |
| Rendered code-generated video | The scene is cinematic and deterministic, or needs to be reused as a campaign asset | Remotion-style composition, SVG/Canvas/Three.js scene rendered to video |
| Hybrid media-led page | A cinematic sequence adds atmosphere but information and controls must remain usable | Video or animated canvas as a layer; semantic HTML for content and controls |
| Procedural audio | The brief needs original sound cues or a custom audio identity | Web Audio API or a suitable code-audio renderer |
| Generated/captured imagery | The concept needs authored photographic or illustrative source material | Available image-generation capability, client assets or commissioned capture |

Do not force a live WebGL scene where a short rendered video is more robust. Do not render a video when a lightweight CSS/SVG interaction is clearer and easier to maintain.

## Production workflow

1. **Define the communication job.** Identify the message, audience, emotional register, placement and desired action. A hero film, product explainer, transition interlude and background atmosphere are different deliverables.
2. **Audit source material.** Inspect supplied logos, product files, photography, copy, brand rules, audio and rights. Mark each as usable, incomplete, unsuitable, missing or unlicensed.
3. **Choose the production route.** Compare CSS/SVG, Canvas, WebGL/3D, rendered video, procedural sound and image generation against quality, runtime, tool availability, time, performance and maintainability.
4. **Create a visual treatment.** Specify composition, typography, palette, motion grammar, texture, scene progression, duration and sound policy before implementation.
5. **Build modular scenes.** Keep chapters independent, share timing and easing tokens, use deterministic seeds and isolate expensive rendering.
6. **Render and review.** If a render tool is available, produce a review output and inspect the actual result. Otherwise, be explicit that only source-level construction has occurred.
7. **Integrate responsively.** Choose crops and aspect ratios deliberately; keep text and controls as HTML; provide poster frames and low-bandwidth alternatives.
8. **Validate and document.** Check output format, compression, playback, captions/transcript where needed, reduced motion, pause/mute, mobile layout, rights and fallbacks.

## Capability and tool preflight

Before promising an output, establish whether the current environment can:

- author or edit the required source files;
- run the relevant framework/build tool;
- render video or export frames;
- generate or render audio;
- inspect the output in a browser or media player;
- access the required image-generation or 3D tools;
- store, package and deliver the resulting media.

If a capability is unavailable, choose a supported route or explain the limitation. Do not claim to have rendered, heard, viewed or tested a media asset unless that happened.

## Timeline and scene architecture

A production should define a single source of truth for time:

- total duration and frame rate;
- chapter start/end frames;
- transition windows and hold durations;
- shared easing and interpolation functions;
- named impact points or beats;
- deterministic random seed;
- per-scene quality settings;
- audio cue start/end and fade envelopes.

Each scene should declare its inputs, output dimensions, timing range, resource budget and fallback. Avoid multiple competing animation clocks unless there is a clear reason.

## Procedural visual techniques

Possible original techniques include:

- kinetic type and variable-weight typography;
- SVG path drawing, morphs and mask transitions;
- geometric systems, grids and modular panels;
- deterministic particle fields and image flocks;
- canvas trails, noise fields and generative linework;
- shader-based liquid, displacement, grain and light;
- 3D objects, camera paths, product stages and spatial typography;
- layered cut-paper or collage compositions;
- audio-reactive motion, when sound is intentionally part of the experience.

Select and coordinate the techniques the sequence needs; avoid unrelated effects and redundant mechanisms. Randomness must be bounded and seeded so renders are repeatable.

## Audio rules

- Sound is optional and never required to understand navigation or essential information.
- Never autoplay audible sound. Start only after a clear user action.
- Provide pause, mute and volume controls where playback exists.
- Use captions or a transcript when speech or meaningful audio conveys information.
- Avoid excessive volume changes, startling cues and continuous sound loops by default.
- Provide a silent version and do not make the experience feel broken when audio is unavailable.

## Web integration and performance

- Use a poster image and lazy loading for video that is not immediately visible.
- Keep essential copy, labels, calls to action and navigation in semantic HTML.
- Respect `prefers-reduced-motion`; provide a static poster or reduced-motion sequence.
- Pause playback and rendering when hidden or offscreen where practical.
- Avoid high-resolution continuous GPU effects on low-power devices.
- Provide responsive crops or alternate compositions rather than blindly scaling a wide video.
- Use a clear fallback if WebGL, video decoding or audio is unavailable.
- Do not use a loading percentage unless it reflects actual progress.

## Rights and provenance

For every input and output, record whether it is user-supplied, original, generated, commissioned, licensed or third-party. Check licences for fonts, textures, models, samples, sound libraries, plugins and code. Permission to study a repository does not automatically grant rights to redistribute its assets. Keep provenance with the project.

## Acceptance checklist

- [ ] The media has a clear communication purpose.
- [ ] The production route fits the runtime and available tools.
- [ ] Timing, easing and scene boundaries are centrally defined.
- [ ] Procedural randomness is deterministic.
- [ ] The visual language is original and coherent with the brand.
- [ ] Essential content and controls remain accessible outside the media.
- [ ] Audio is opt-in, controllable and nonessential.
- [ ] Reduced-motion, static and low-bandwidth fallbacks exist.
- [ ] Mobile crops, performance and playback have been reviewed.
- [ ] Rights and provenance are recorded.
- [ ] Claims about rendering and testing match what was actually done.
