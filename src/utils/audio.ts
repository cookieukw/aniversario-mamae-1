// Web Audio API synthesizers for the customized birthday letter
// This guarantees zero missing asset issues, zero latency, and pure client-side magic!

let audioCtx: AudioContext | null = null;
let musicInterval: number | null = null;
let musicGainNode: GainNode | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    // Standard audio context
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

// 1. Synthesize Paper Opening / Rustle
export function playPaperOpen() {
  try {
    const ctx = getAudioContext();
    const duration = 0.5;
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Generate white noise
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noiseNode = ctx.createBufferSource();
    noiseNode.buffer = buffer;

    // Filter to make it sound like paper rustling (bandpass around 1000Hz-3000Hz)
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1500, ctx.currentTime);
    filter.Q.setValueAtTime(1.5, ctx.currentTime);

    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    noiseNode.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    noiseNode.start();
    noiseNode.stop(ctx.currentTime + duration);
  } catch (e) {
    console.warn("Audio error:", e);
  }
}

// 2. Synthesize Bell / Wind Chime (Pequeno Sino)
export function playSino() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Principal chime frequency
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator(); // harmonic
    const gainNode = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(1200, now); // Sweet bell pitch

    osc2.type = "sine";
    osc2.frequency.setValueAtTime(1200 * 1.5, now); // Perfect fifth harmonic

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.12, now + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

    osc.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(now);
    osc2.start(now);

    osc.stop(now + 1.2);
    osc2.stop(now + 1.2);
  } catch (e) {
    console.warn("Audio error:", e);
  }
}

// 3. Synthesize Heartbeat (Batida de Coração)
export function playHeartbeat() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    const playThump = (time: number, volume: number) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = "sine";
      // Deep bass thump frequency
      osc.frequency.setValueAtTime(55, time);
      osc.frequency.exponentialRampToValueAtTime(10, time + 0.15);

      gainNode.gain.setValueAtTime(0, time);
      gainNode.gain.linearRampToValueAtTime(volume, time + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.001, time + 0.2);

      // Low pass filter to keep it warm and organic
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(120, time);

      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(time);
      osc.stop(time + 0.25);
    };

    // Double beat sequence
    playThump(now, 0.6);
    playThump(now + 0.22, 0.45);
  } catch (e) {
    console.warn("Audio error:", e);
  }
}

// 4. Procedural Ambient Piano Melody (Música de Fundo)
// Play gentle notes in Db Major Pentatonic scale for absolute warm & cozy feel
const COZY_SCALE = [
  138.59, // Db3
  155.56, // Eb3
  174.61, // F3
  207.65, // Ab3
  220.00, // Bb3
  277.18, // Db4
  311.13, // Eb4
  349.23, // F4
  415.30, // Ab4
  440.00, // Bb4
  554.37, // Db5
  622.25, // Eb5
  698.46, // F5
  830.61, // Ab5
];

export function startMusic() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    if (musicInterval) {
      return; // Already playing
    }

    musicGainNode = ctx.createGain();
    // Start quiet and fade in slowly
    musicGainNode.gain.setValueAtTime(0, now);
    musicGainNode.gain.linearRampToValueAtTime(0.08, now + 3.0); // 3-second gentle fade in
    musicGainNode.connect(ctx.destination);

    let step = 0;

    // Soft melody sequence: pairs of sweet notes that evoke morning light
    const playNextNote = () => {
      if (!musicGainNode || !ctx) return;
      
      const currentTime = ctx.currentTime;
      const index1 = Math.floor(Math.random() * COZY_SCALE.length);
      const freq1 = COZY_SCALE[index1];

      // Piano-like note generator
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq1, currentTime);

      // Soft decay envelope
      gain.gain.setValueAtTime(0, currentTime);
      gain.gain.linearRampToValueAtTime(0.3, currentTime + 0.08); // soft attack
      gain.gain.exponentialRampToValueAtTime(0.0001, currentTime + 3.5); // long sustain

      // Add warmth via simple filter
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1000, currentTime);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(musicGainNode);

      osc.start(currentTime);
      osc.stop(currentTime + 4);

      // Occasional harmony (fifth, octave or third)
      if (step % 2 === 0 && Math.random() > 0.3) {
        const harmonyFreq = COZY_SCALE[(index1 + (Math.random() > 0.5 ? 3 : 4)) % COZY_SCALE.length];
        
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();

        osc2.type = "sine";
        osc2.frequency.setValueAtTime(harmonyFreq, currentTime + 0.15); // slightly delayed for authentic vintage play

        gain2.gain.setValueAtTime(0, currentTime + 0.15);
        gain2.gain.linearRampToValueAtTime(0.18, currentTime + 0.25);
        gain2.gain.exponentialRampToValueAtTime(0.0001, currentTime + 3.5);

        const filter2 = ctx.createBiquadFilter();
        filter2.type = "lowpass";
        filter2.frequency.setValueAtTime(800, currentTime);

        osc2.connect(filter2);
        filter2.connect(gain2);
        gain2.connect(musicGainNode);

        osc2.start(currentTime + 0.15);
        osc2.stop(currentTime + 4);
      }

      step++;
    };

    // Play a note immediately, then every 2.4 seconds
    playNextNote();
    musicInterval = window.setInterval(playNextNote, 2400);
  } catch (e) {
    console.warn("Could not start ambient music:", e);
  }
}

export function stopMusic() {
  if (musicInterval) {
    clearInterval(musicInterval);
    musicInterval = null;
  }
  if (musicGainNode && audioCtx) {
    try {
      const now = audioCtx.currentTime;
      // Fade out music quickly but smoothly
      musicGainNode.gain.cancelScheduledValues(now);
      musicGainNode.gain.setValueAtTime(musicGainNode.gain.value, now);
      musicGainNode.gain.linearRampToValueAtTime(0, now + 1.2);
      setTimeout(() => {
        if (musicGainNode) {
          musicGainNode.disconnect();
          musicGainNode = null;
        }
      }, 1300);
    } catch (e) {
      console.warn("Could not stop music cleanly:", e);
    }
  }
}
