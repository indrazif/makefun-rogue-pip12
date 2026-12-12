// Tiny WebAudio synth: card swish, hit thud, block clink, the end-turn gong and a win fanfare.
let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  return ctx;
}

function tone(freq, dur, { type = 'sine', gain = 0.12, slide = 0, delay = 0 } = {}) {
  const ac = ensure();
  if (!ac || muted) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator(), g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0); osc.stop(t0 + dur + 0.02);
}

export const sfx = {
  card: () => tone(660, 0.12, { type: 'triangle', slide: 400, gain: 0.08 }),
  hit: () => { tone(140, 0.18, { type: 'square', slide: -80, gain: 0.1 }); tone(90, 0.25, { gain: 0.12 }); },
  block: () => tone(1200, 0.1, { type: 'triangle', gain: 0.06 }),
  gong: () => { tone(196, 1.2, { gain: 0.16 }); tone(392, 0.9, { gain: 0.05, delay: 0.01 }); },
  pick: () => tone(880, 0.15, { type: 'triangle', gain: 0.07 }),
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, { type: 'triangle', gain: 0.08, delay: i * 0.12 })),
  lose: () => [392, 330, 262].forEach((f, i) => tone(f, 0.4, { gain: 0.08, delay: i * 0.18 })),
};

export function toggleMute() { muted = !muted; return muted; }
export function unlockAudio() { const ac = ensure(); if (ac && ac.state === 'suspended') ac.resume(); }
