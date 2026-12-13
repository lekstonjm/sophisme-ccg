// Petits sons synthétisés (WebAudio), aucun fichier externe.
import { state } from './state.js';

let ctx;
function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type = 'square', vol = 0.05, when = 0) {
  if (state.muted) return;
  try {
    const c = ac(), t = c.currentTime + when;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur);
  } catch (e) { /* audio indisponible */ }
}
export const sfx = {
  blip: (pitch = 200) => tone(pitch + Math.random() * 20, 0.04, 'square', 0.025),
  shout: () => { tone(220, 0.25, 'sawtooth', 0.07); tone(330, 0.25, 'sawtooth', 0.05, 0.02); tone(440, 0.3, 'square', 0.04, 0.05); },
  hit: () => { tone(120, 0.18, 'sawtooth', 0.08); tone(60, 0.25, 'square', 0.06, 0.03); },
  block: () => tone(800, 0.08, 'triangle', 0.06),
  heal: () => { tone(523, 0.1, 'triangle', 0.05); tone(659, 0.12, 'triangle', 0.05, 0.08); },
  draw: () => tone(660, 0.05, 'triangle', 0.04),
  coin: () => { tone(988, 0.06, 'square', 0.04); tone(1319, 0.15, 'square', 0.04, 0.06); },
  reveal: r => { const f = { C: 440, PC: 554, R: 659, L: 880 }[r] || 440; tone(f, 0.12, 'triangle', 0.06); if (r === 'L' || r === 'R') { tone(f * 1.25, 0.2, 'triangle', 0.05, 0.1); tone(f * 1.5, 0.3, 'triangle', 0.05, 0.2); } },
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.25, 'square', 0.04, i * 0.12)),
  lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0.3, 'triangle', 0.05, i * 0.15)),
  click: () => tone(500, 0.03, 'square', 0.02),
};
