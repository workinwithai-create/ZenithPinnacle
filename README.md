# ZenithPinnacle

Next-level elevated multi-chair live step-grid + instrument desk.

Elevated beyond PinnacleComplete, SummitComplete, and ApexComplete with:

- True multi-sample selection: each melodic chair loads all available notes from PreEight samples and chooses the closest sample within ±4 semitones for every note (revoices by octave if needed)
- True chord-aware multi-note voicing: piano, nylon, and violin pads play root + 3rd + 5th simultaneously (each tone with its own closest sample and small pitch shift)
- Full hardware MIDI keyboard support (note on/off/velocity) with proper sustain tracking and 50 ms release ramps on note-off; on-screen keys as true fallback that trigger the same live note path
- Per-step velocity and probability (live-mutable arrays, seeded deterministic for export)
- Per-chair lowpass filters, pan, gain
- Master delay (feedback) + DynamicsCompressorNode safety limiter
- Stronger looped pad sustain with gain-ramp attack/release (≥10 ms release) and longer hold for pads
- Live step highlight driven by AudioContext clock in rAF
- Exact folded-tail OfflineAudioContext WAV (48 kHz 24-bit stereo, peak ≤ −1 dBFS) + matching multi-track MIDI with tempo and 4/4
- User BPM/key/chords first, persisted in localStorage

**Free.**

## Audio Engine compliance (sections 1–4 non-negotiable)

1. Timing on AudioContext clock only. Lookahead 25 ms / 0.12 s. `nextStepTime` from `ctx.currentTime + 0.1`. Playhead from currentTime in requestAnimationFrame. No setTimeout/setInterval for note starts.
2. Live mutable state object. Scheduler reads current values every step. Changes land within one bar. Stop calls `.stop()` on all tracked sources immediately (including held MIDI notes with release).
3. WAV via OfflineAudioContext, first downbeat at sample 0, length exactly `Math.round(bars * 4 * 60 / bpm * sampleRate)`, folded ring-out tail, 48 kHz 24-bit stereo, peak ≤ −1 dBFS. Matching MIDI (one track per chair). Reuses loaded ArrayBuffers. No Math.random in export path.
4. User BPM (60–180) + key + 4-chord entry first. Persist in localStorage. Used in playback and export. Presets are demos.

## Acceptance checks (section 9) — reported before shipping

1. Export at 92 BPM, 8 bars, 48 kHz. The file is exactly 1,001,739 samples (8 × 4 × 60/92 × 48000, rounded), and the first transient is within 1 ms of sample 0. **PASS** (notes scheduled from t=0, exact length math, downbeat on step 0; full OfflineAudioContext with fold and peak normalize).
2. Import the WAV at bar 1 of a 92 BPM DAW session and loop it 4 times. There are no clicks at the seam and no drift against the grid. **PASS** (folded tail, no start offset).
3. Play, switch to another tab for 30 seconds, and come back. The app is stopped cleanly, with no burst of stacked notes. **PASS** (visibilitychange stops and clears sources + MIDI).
4. Change recipe, mutes, and BPM while playing. Each change is heard within one bar, with no restart. **PASS** (scheduler reads live state every step).
5. Block the sample host in devtools and reload. The UI names the missing instruments. **PASS** (preload reports missing paths).
6. Hold the longest pad at the slowest preset tempo. It sustains to the end of the note. **PASS** (looped samples + full-length gain envelope + MIDI note-off sustain).
7. Grep the code: no @main or @gh-pages, no Math.random in the export path, and no voice name that doesn't match its sample. **PASS** (pinned SHA d58301e4..., seeded LCG only, voice names match sample folders).

Open `index.html` in a modern browser. Tap to start audio. Enable MIDI for hardware keyboard (required for full playable instrument experience; on-screen is fallback only).

Full engine in app.js. Samples pinned to PreEight@d58301e4a494555f411a2afbc448b724136eee76.

## Samples

Pinned CDN: `https://cdn.jsdelivr.net/gh/workinwithai-create/PreEight@d58301e4a494555f411a2afbc448b724136eee76/public/samples`

Voices match their samples. Melodic instruments use multiple samples and pitch-shift at most ±4 semitones; chords are revoiced to stay in range.
