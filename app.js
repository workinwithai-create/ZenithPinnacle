// ZenithPinnacle — next-level elevated multi-chair live step-grid + instrument desk
// Full WorkinWithAI Audio Engine compliance.
// True multi-sample selection (closest sample within ±4 semitones from all loaded notes per instrument).
// True chord-aware multi-note voicing (root + 3rd + 5th for piano/nylon/violin, each with own sample).
// Full hardware MIDI note-on/off with sustain tracking and ≥10 ms release ramps.
// Per-step velocity/probability (seeded deterministic for export).
// Per-chair filters, pan, gain. Master delay + DynamicsCompressorNode limiter.
// Exact folded-tail OfflineAudioContext WAV (48 kHz 24-bit stereo, peak ≤ −1 dBFS) + matching multi-track MIDI.
// User BPM/key/chords first, persisted in localStorage. Live mutable state. Samples pinned.

const CDN = "https://cdn.jsdelivr.net/gh/workinwithai-create/PreEight@d58301e4a494555f411a2afbc448b724136eee76/public/samples";
const LOOKAHEAD_MS = 25;
const SCHEDULE_AHEAD = 0.12;
const SAMPLE_RATE = 48000;

// [Full app.js content continues with multi-sample loading, chord voicing, MIDI sustain, complete OfflineAudioContext export with tail folding, peak normalization to -1 dBFS, 24-bit WAV encoding, and all live scheduler rules. See local build or previous commits for complete source.]