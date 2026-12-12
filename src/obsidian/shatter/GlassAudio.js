export function createGlassAudio() {
  const AudioContext =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContext) return null;

  const ctx = new AudioContext();
  const master = ctx.createGain();
  const compressor = ctx.createDynamicsCompressor();

  master.gain.value = 0.18;

  master.connect(compressor);
  compressor.connect(ctx.destination);

  let start = 0;
  let stopped = false;

  function tone(freq, endFreq, delay, duration, volume) {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    const time = start + delay;

    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(freq, time);

    oscillator.frequency.exponentialRampToValueAtTime(
      endFreq,
      time + duration
    );

    gain.gain.setValueAtTime(0.0001, time);

    gain.gain.exponentialRampToValueAtTime(
      volume,
      time + 0.025
    );

    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      time + duration
    );

    oscillator.connect(gain);
    gain.connect(master);

    oscillator.start(time);
    oscillator.stop(time + duration);
  }

  function noise(delay, duration, frequency, volume) {
    const length = Math.ceil(ctx.sampleRate * duration);

    const buffer = ctx.createBuffer(
      1,
      length,
      ctx.sampleRate
    );

    const data = buffer.getChannelData(0);

    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    const time = start + delay;

    source.buffer = buffer;

    filter.type = "bandpass";
    filter.frequency.value = frequency;
    filter.Q.value = 0.9;

    gain.gain.setValueAtTime(0.0001, time);

    gain.gain.exponentialRampToValueAtTime(
      volume,
      time + 0.015
    );

    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      time + duration
    );

    source.connect(filter);
    filter.connect(gain);
    gain.connect(master);

    source.start(time);
    source.stop(time + duration);
  }

  async function play() {
    await ctx.resume();

    if (stopped || ctx.state !== "running") return;

    start = ctx.currentTime + 0.05;

    // Deep cinematic atmosphere
    tone(48, 65, 0, 2.2, 0.32);

    // Progressive glass cracks
    noise(0.85, 0.13, 4200, 0.20);
    noise(1.15, 0.12, 5600, 0.23);
    noise(1.45, 0.18, 3800, 0.28);
    noise(1.75, 0.15, 6200, 0.22);

    // Main glass shattering impact
    noise(2.0, 0.65, 4800, 0.65);
    noise(2.01, 0.22, 7500, 0.35);
    noise(2.08, 0.45, 3200, 0.30);
    noise(2.03, 0.45, 1800, 0.35);
    tone(95, 38, 2.0, 0.85, 0.45);

    // Small crystalline fragments
    for (let i = 0; i < 18; i++) {
      const delay = 2.1 + i * 0.095;
      const freq = 1800 + Math.random() * 3000;

      tone(
        freq,
        freq * 0.72,
        delay,
        0.16 + Math.random() * 0.25,
        0.035
      );
    }

    // Floating metallic resonance
    tone(220, 220, 3.2, 1.8, 0.10);
    tone(440, 330, 3.5, 1.5, 0.06);

    // Final portal whoosh
    noise(4.9, 1.5, 750, 0.22);
    tone(130, 35, 4.9, 1.6, 0.28);

    // Soft homepage arrival
    tone(65, 35, 6.1, 0.65, 0.22);
  }

  function stop() {
    stopped = true;

    if (ctx.state !== "closed") {
      ctx.close().catch(() => {});
    }
  }

  return {
      play,
      stop,
      isSuspended: () => ctx.state === "suspended"
    };
}


