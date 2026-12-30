# Capability Module: Procedural Audio Systems

## Purpose

Compose original sound with code when a project needs an audio identity, adaptive ambience, interface cues, generative music or synchronized audiovisual output. Prefer a short, purposeful sound system over an always-running soundtrack.

This module covers browser-native Web Audio, deterministic composition, layered synthesis, offline rendering and code-driven audiovisual timelines. It complements capabilities/code-generated-audiovisual-production.md, which owns the overall media strategy and shared visual/audio timeline.

## Choose the audio architecture

| Approach | Use when | Strength | Cost / constraint |
|---|---|---|---|
| Web Audio API directly | Small custom synths, ambience, interaction cues, lightweight browser audio | Native, dependency-free, flexible | Requires careful scheduling, graph lifecycle and DSP knowledge |
| Tone.js | Musical timing, synths, effects, transport and structured sequencing | Higher-level musical abstractions | Adds a library and its API conventions |
| Strudel | Pattern-based live coding and algorithmic rhythm | Compact expressive pattern language | Best suited to live-coded/pattern-led music, not every bespoke DSP task |
| OfflineAudioContext | Deterministic export or pre-rendered audio | Renders without real-time playback | Memory/render duration and export encoding must be managed |
| SuperCollider with JS tooling | Advanced synthesis, algorithmic composition and server-side rendering | Deep synthesis language and mature DSP model | Requires a separate SuperCollider runtime/server |
| Pre-rendered audio asset | Fixed sound with no need for adaptive synthesis | Predictable and often simplest | Less interactive; asset rights and loading still matter |

Choose based on the sound's job, not novelty. A click cue may need only a short oscillator envelope. A procedural music score may need a sequencer, layers and a shared transport. A cinematic site may need one rendered track rather than a live synth.

## 1. Browser audio graph

### Core architecture

Treat the audio graph as a signal-processing pipeline:

**Sources → voices/instruments → per-voice shaping → buses → master processing → destination**

Common source nodes:
- OscillatorNode for pitched periodic signals.
- AudioBufferSourceNode for sampled or pre-rendered material.
- Noise buffers or generated buffers for noise-based textures.
- ConstantSourceNode for control signals and modulation.

Common processing nodes:
- BiquadFilterNode for frequency shaping.
- GainNode for envelopes, mixing and master level.
- StereoPannerNode or spatial panning nodes where justified.
- DelayNode for echoes.
- ConvolverNode for impulse-response reverb.
- AnalyserNode for visualisation or metering.

Keep the graph modular. Each instrument should expose a small parameter interface rather than reaching into unrelated nodes.

### Reliable lifecycle

1. Create or resume AudioContext only after an explicit user gesture.
2. Handle suspended, interrupted and closed context states.
3. Build reusable buses and effects once; do not create an unbounded graph on every interaction.
4. Schedule note starts/stops against AudioContext.currentTime rather than chaining imprecise setTimeout calls.
5. Use gain automation for attack, decay, sustain and release; avoid abrupt discontinuities that cause clicks.
6. Stop and disconnect one-shot nodes after use.
7. Close the context when the experience is genuinely finished and will not be resumed.
8. Respect page visibility and user pause/mute state.

Never autoplay audible sound. The default experience must be silent until the visitor opts in.

## 2. Layered synthesis and ambience

A useful procedural ambience can be assembled from independent layers with separate roles:
- low-frequency foundation or drone;
- slowly changing harmonic pad;
- sparse melodic or bell-like events;
- noise texture filtered into air, wind or surface detail;
- delay/reverb send;
- optional transient or rhythmic layer.

Each layer should have its own gain envelope, filter range, modulation speed and density. A single master control should make the whole mix quieter without changing the balance.

### Modulation

Use slow low-frequency oscillators or scheduled automation to move filter cutoff, oscillator detune, pan and layer gain. Keep modulation bounded and avoid abrupt parameter jumps. Prefer exponential or smooth curves where they match the parameter's perceptual scale.

### Reverb

A ConvolverNode can use a generated or supplied impulse response. If generating one, control its duration, decay profile and channel layout. Reuse the convolver rather than rebuilding it per note. A short algorithmic delay or filtered feedback network may be cheaper for a subtle space.

### Design controls

Expose meaningful controls such as mood, density, brightness, movement and intensity. Map them to bounded DSP parameters with clear defaults. Do not expose raw values that can create silence, clipping or unpleasant extremes.

## 3. Deterministic procedural composition

For generative music, separate composition decisions from audio rendering.

A composition model should define:
- tempo and meter;
- a bounded scale or pitch set;
- rhythmic subdivision;
- note/event probabilities;
- instrument/voice assignment;
- velocity and duration ranges;
- phrase/chapter boundaries;
- random seed;
- automation and effects.

Use a seeded PRNG for note choices, variations and event placement when repeatable output matters. Keep the composition data independent from the renderer so it can be tested, inspected, exported or rendered by another backend.

Use a musical clock/transport for beat-aligned events. Schedule ahead by a small look-ahead window using AudioContext.currentTime; do not rely on JavaScript timers as the clock. If visuals share the music, derive both from one timeline or transport.

## 4. Offline rendering and export

Use OfflineAudioContext when the user needs a downloadable composition, deterministic preview or media asset.

Workflow:
1. Define sample rate, channel count and exact duration.
2. Build the same instrument/effect graph used for live playback, with offline-compatible nodes.
3. Schedule every event at an absolute audio time.
4. Render with startRendering().
5. Convert the resulting AudioBuffer to the requested format.
6. For WAV, write the RIFF/WAVE header and PCM samples with correct channel interleaving, sample rate, bit depth and byte lengths.
7. Verify duration, channel count, peak level and clipping before delivery.

Do not claim a file has been exported unless the renderer and file creation actually succeeded. Keep a preview path separate from the export path.

## 5. Shared audiovisual timeline

When music and visuals belong to one authored piece, define one composition timeline:
- frame rate and frame count;
- BPM and beats per bar;
- scene/chapter start and end;
- named cue points;
- audio event start, duration and fade;
- transition windows;
- deterministic seed.

Convert between seconds, frames and beats through explicit helper functions. Avoid independent clocks that drift. For frame-perfect output, use fixed timesteps for visual rendering and schedule audio from the same authored timeline. Render and inspect the final muxed output; matching source timestamps alone does not prove sync.

The Opus video-skills kinetic-reel architecture is a useful reference: cue definitions coordinate the visual renderer and procedural score, which are then composed into one output. See the source ledger for the exact files studied.

## 6. Audio-reactive visuals

When a visual responds to audio, choose features that serve the art direction:
- smoothed amplitude envelope for overall energy;
- low/mid/high band energy for broad frequency regions;
- transient/onset detection for rhythmic accents;
- beat or bar phase for deliberate synchronized changes.

Use AnalyserNode or an offline analysis pass. Smooth and normalise values before applying them to scale, opacity, geometry or shader uniforms. Do not map raw waveform values directly to every visual property; this often produces jitter and visual noise.

Keep the visual intelligible without sound. Audio-reactive behaviour must have a static or manually controlled fallback.

## 7. Interaction, safety and accessibility

- Start audible playback only after a clear user action.
- Provide obvious play/pause, mute and volume controls.
- Start at a conservative level; avoid sudden loud transients or large automatic gain changes.
- Do not make sound the only way to understand state or feedback.
- Provide a silent mode and preserve the experience when audio is unavailable.
- Avoid looping sound indefinitely without an obvious stop control.
- Make sound effects optional and avoid using them for every hover or focus event.
- Keep keyboard and touch access to all audio controls.
- Do not use autoplay with sound, including on route changes.

## Performance and validation

- Reuse buses, effects and decoded buffers.
- Bound polyphony, event density and effect tails.
- Avoid creating new oscillators or buffers every animation frame.
- Suspend or stop unnecessary audio when paused or hidden, subject to user expectations.
- Test browser autoplay policies, mobile audio-context resume, Bluetooth/output changes and interruption/resume.
- Check peak level, clipping, channel layout, duration and export integrity.
- Listen to the rendered output; source inspection is not an audio quality test.
- Record the browser, device, sample rate and validation performed.

## Source studies

See [procedural audio and audiovisual systems](../references/external/procedural-audio-systems.md) for source paths and evidence boundaries. Apply [the procedural media validation matrix](../tests/procedural-media-validation.md) before calling a browser synth or export workflow validated. Study architecture and DSP concepts; independently author Cipher Depth Web implementations and verify library licences before reuse.


## Event-coupled audiovisual interaction

When a visible interaction has a sound counterpart, model it as one authored event rather than two loosely related random systems.

### Event contract

Give each event a stable name or ID and define:
- trigger and state preconditions;
- visual response (position, scale, intensity, duration and easing);
- audio response (voice/sample, envelope, gain range, duration and variation);
- shared event time or timeline position;
- deterministic seed/variation where reproducibility matters;
- cooldown/polyphony limit;
- behaviour when sound is muted, unavailable or not yet enabled.

Example event record (illustrative schema, not a required library):

~~~js
const event = {
  id: "bubble-pop",
  at: audioContext.currentTime,
  seed: 1847,
  visual: { x: 0.62, y: 0.41, radius: 0.018, duration: 260 },
  audio: { voice: "soft-pop", gain: 0.12, duration: 90 }
};
~~~

The visual and audio layers consume the same event identity and timing. Do not independently randomise visible bubbles and sound pops and then imply they correspond.

### Browser interaction pattern

- Trigger both responses from the same user/system event handler or shared event queue.
- If audio has not been enabled by a user gesture, show the visual response without sound; do not delay or suppress the interaction.
- If sound is muted, keep the visual event unchanged.
- Use AudioContext scheduling for the sound onset; use a shared monotonic/timeline timestamp for visual scheduling and account for the audio clock offset where tight sync matters.
- Bound event density and avoid stacking transients into harsh or clipped output.
- Make deterministic seeds available for reproducible visual review and tests.
- Test perceived alignment by listening to the rendered interaction, not merely by checking timestamps in source.

This pattern is appropriate for a bubble burst, stir, pour, tap, chime, product click or other meaningful event. It is not a reason to add sound to every animation.
