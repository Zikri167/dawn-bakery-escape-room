// Procedural WebAudio sounds, composed for this game. No audio files.
let ctx = null;
function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur = 0.16, type = 'sine', gain = 0.14, slideTo = null, delay = 0) {
  try {
    const a = ac();
    const t0 = a.currentTime + delay;
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(a.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.02);
  } catch { /* sound is decoration; never break the game */ }
}
export const sfx = {
  click: () => tone(660, 0.07, 'triangle', 0.08),
  pick: () => { tone(880, 0.1, 'triangle', 0.12); tone(1320, 0.14, 'triangle', 0.1, null, 0.07); },
  key: () => { tone(1560, 0.09, 'square', 0.05); tone(2090, 0.16, 'square', 0.04, null, 0.08); },
  unlock: () => { tone(520, 0.12, 'triangle', 0.16); tone(780, 0.12, 'triangle', 0.16, null, 0.1); tone(1040, 0.24, 'triangle', 0.16, null, 0.2); },
  wrong: () => tone(170, 0.3, 'sawtooth', 0.1, 120),
  beep: () => tone(990, 0.08, 'square', 0.05),
  meow: () => tone(720, 0.42, 'sine', 0.16, 430),
  stir: () => tone(300, 0.25, 'sine', 0.1, 520),
  crank: () => { tone(240, 0.1, 'square', 0.07); tone(320, 0.1, 'square', 0.07, null, 0.09); },
  win: () => [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.34, 'triangle', 0.16, null, i * 0.13)),
};
