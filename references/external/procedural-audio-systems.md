# External Source Study: Procedural Audio and Audiovisual Systems

## Scope and evidence

These repositories and tools were researched as implementation references for code-generated sound and synchronized audiovisual production. The source notes below distinguish repositories whose implementation files were inspected from frameworks/docs selected as ecosystem references.

- No third-party source code, music, samples or bundled assets are copied into Cipher Depth Web by this study.
- Repository licences and third-party asset licences must be checked separately before any reuse.
- A source study is not a listening test, performance benchmark or proof that every example works in current browsers.

## Browser-native procedural synthesis

### soundy_thingy

- Source: [9x25dillon/soundy_thingy](https://github.com/9x25dillon/soundy_thingy)
- Exact location inspected: [synth.html](https://github.com/9x25dillon/soundy_thingy/blob/main/synth.html)
- Observed: self-contained browser Web Audio synthesis; no external library/build/network dependency is required for the core synth. Useful as a compact reference for a portable, offline-capable browser sound experiment.
- Reusable lesson: keep a small sound tool self-contained when the graph and DSP needs are modest.
- Evidence: source inspected; not independently listened to or benchmarked here.

### Aether-Synth

- Source: [mfh-001/Aether-Synth](https://github.com/mfh-001/Aether-Synth)
- Exact location inspected: [index.html](https://github.com/mfh-001/Aether-Synth/blob/main/index.html)
- Observed: layered Web Audio synthesis, oscillator pad voices, generated convolution reverb and OfflineAudioContext export to WAV.
- Reusable lesson: separate the live sound graph from the offline rendering/export path while reusing the same musical parameters.
- Evidence: source inspected; output quality and browser compatibility not independently validated.

### generative-music-web-audio

- Source: [pparocza/generative-music-web-audio](https://github.com/pparocza/generative-music-web-audio)
- Exact location inspected: project JavaScript synthesis/composition source.
- Observed: browser Web Audio instruments, effects and algorithmic composition logic.
- Reusable lesson: keep musical decisions and synthesis/effect routing modular rather than hardcoding one fixed song.
- Evidence: source inspected; exact file path should be rechecked before citing an individual implementation detail in a future project.

### LoopSmith

- Source: [GameDev-Toolkit/loopsmith-procedural-game-music-generator](https://github.com/GameDev-Toolkit/loopsmith-procedural-game-music-generator)
- Observed: seeded browser-based procedural game-music generation, sequencer-style composition and export targets including WAV/JSON/Godot.
- Reusable lesson: a deterministic composition model can be rendered to multiple outputs when music data is separated from the playback engine.
- Evidence: repository/source research; inspect current default branch and licence before implementation.

## Audio frameworks and live-coding environments

### Tone.js

- Source: [Tone.js](https://github.com/Tonejs/Tone.js)
- Role: higher-level Web Audio framework for synthesis, effects, scheduling and transport.
- Use when: musical timing and instrument abstractions save more complexity than the dependency adds.
- Do not use merely for a short UI sound.

### Strudel

- Source: [Strudel workshop](https://strudel.cc/workshop/getting-started/)
- Role: browser live-coding environment for algorithmic pattern music, inspired by Tidal Cycles.
- Use when: pattern composition, live coding and rapid rhythmic experimentation are central to the work.
- Do not treat its pattern language as a drop-in replacement for arbitrary Web Audio DSP.

### SuperCollider JS

- Source: [crucialfelix/supercolliderjs](https://github.com/crucialfelix/supercolliderjs)
- Role: JavaScript client for a SuperCollider server, supporting algorithmic composition, synthesis, rendering and MIDI workflows.
- Use when: a separate synthesis server and deeper DSP environment are justified.
- Runtime dependency: SuperCollider itself must be installed and available.

### music-as-code

- Source: [Janjs/music-as-code](https://github.com/Janjs/music-as-code)
- Role: agent-oriented skills and workflows for Strudel, LilyPond and SuperCollider code.
- Use as: an ecosystem reference for structured music-as-code workflows; verify the current project state and licence before depending on it.

## Audiovisual composition systems

### Opus Video Skills — Kinetic Reel and Painted Animation

- Source: [tuzhechen2005/opus-video-skills](https://github.com/tuzhechen2005/opus-video-skills)
- Exact locations inspected:
  - [kinetic-reel/template/music/score.mjs](https://github.com/tuzhechen2005/opus-video-skills/blob/main/skills/kinetic-reel/template/music/score.mjs)
  - [kinetic-reel/template/reel/cues.js](https://github.com/tuzhechen2005/opus-video-skills/blob/main/skills/kinetic-reel/template/reel/cues.js)
  - Kinetic Reel skill instructions and supporting scripts.
- Observed: a shared cue/timing model drives both procedural music and a visual renderer; the output is rendered frame-by-frame in a browser and composed/encoded with ffmpeg. Painted Animation uses p5.js and p5.brush for illustrated scenes, storyboard structure and beat-aligned motion.
- Reusable lesson: keep the cue sheet as the source of truth for both audio and visuals; render each output from the same authored timing data.
- Licence: repository states MIT; verify the exact current licence and any bundled third-party assets before reuse.
- Evidence: source inspected; do not claim independent rendering or listening tests.

### Stave

- Source: [MrityunjayBhardwaj/Stave](https://github.com/MrityunjayBhardwaj/Stave)
- Observed: browser DAW concepts combining Strudel, timeline/step/piano-roll editing, mixer workflow, p5.js/Hydra/GLSL audio-reactive visuals and WAV/stem export.
- Reusable lesson: a composition workspace can expose the same underlying musical data to playback, editing and visualisation.
- Licence: AGPL-3.0 noted in the research; treat as a strong copyleft constraint and do not copy implementation into the portable skill.
- Evidence: repository research; recheck current code and licence before any detailed implementation.

### Cymatic

- Source: [coreyepstein/cymatic](https://github.com/coreyepstein/cymatic)
- Observed: browser audio visualisation and frame-conscious offline video export using WebGPU/WebGL and audio input/buffers.
- Reusable lesson: offline rendering can be aligned to a known audio timeline rather than relying only on live playback capture.
- Evidence: repository research; inspect current source and export pipeline before implementation.

### Phase Viz

- Source: [7g3n/phase-viz](https://github.com/7g3n/phase-viz)
- Observed: Three.js/WebGL and Web Audio visualisation with video export paths.
- Reusable lesson: isolate the audio analysis interface from the renderer so the same feature data can drive multiple visual scenes.
- Evidence: repository research; inspect current implementation and dependency/licence state before reuse.

### Audio Shader Studio

- Source: [sandner-art/Audio-Shader-Studio](https://github.com/sandner-art/Audio-Shader-Studio)
- Observed: GLSL visual effects driven by audio-analysis features.
- Reusable lesson: send a compact, smoothed feature vector to shaders instead of trying to run audio analysis inside the fragment shader.
- Evidence: repository research; inspect exact feature extraction and current browser support before implementation.

### Mesmer

- Source: [chromahubz/mesmer](https://github.com/chromahubz/mesmer)
- Observed: WebGL2/GLSL, Web Audio and Tone.js in a generative music/audio-reactive visual experience.
- Reusable lesson: treat the sound engine and visual renderer as separate subsystems connected by an explicit feature/timing interface.
- Evidence: repository research; inspect current source and licence before reuse.

### viz-engine

- Source: [vucinatim/viz-engine](https://github.com/vucinatim/viz-engine)
- Observed: node-based editor for audio-driven animation with Canvas 2D and Three.js rendering options.
- Reusable lesson: visual node graphs can expose composition structure without coupling the underlying renderer to one scene.
- Evidence: repository research; inspect current source and licence before reuse.

### r0astr

- Source: [piatra-automation/r0astr](https://github.com/piatra-automation/r0astr)
- Observed: multi-instrument live-coding interface built around Strudel and a shared audio clock.
- Reusable lesson: shared clock/transport is essential when multiple instruments and visual cues must remain synchronized.
- Evidence: repository research; inspect current source and licence before reuse.

## Promotion decisions

Promote these mechanisms into the reusable skill:
1. Modular Web Audio graph with explicit voice, bus, effect and master stages.
2. AudioContext lifecycle and precise currentTime scheduling.
3. Seeded composition data separated from the audio renderer.
4. OfflineAudioContext rendering and explicit WAV encoding/verification.
5. Shared cue/timeline data for synchronized audiovisual output.
6. Smoothed audio feature extraction as a boundary between sound and visual systems.
7. User-initiated playback, conservative levels, pause/mute and silent fallback.

Keep individual songs, sounds, patches, visual identities, assets and code implementations out of the portable skill unless separately licensed or authored. Use external tools/frameworks only when their runtime and licence constraints fit the project.
