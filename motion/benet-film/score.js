// Bande-son du film BENET, écrite en code (aucun son téléchargé), calée sur les plans de index.html.
// node motion/benet-film/score.js sortie.wav [durée]  — ou appelée par motion/render.js.
const fs = require('fs');
const SR = 48000;

module.exports = function score(out, dur = 15) {
  const N = Math.round(SR * dur), L = new Float32Array(N), R = new Float32Array(N);
  let seed = 99; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 * 2 - 1;
  const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * (1 - Math.max(0, pan)); R[i] += v * (1 + Math.min(0, pan)); } };
  const S = t => Math.round(t * SR);

  // nappe grave : 55 Hz et quinte, filtrée, qui s'ouvre sur l'offre
  let lp = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR, fade = Math.min(1, t / .8) * Math.min(1, (dur - t) / .6);
    const duck = t > 4.2 && t < 5.7 ? .55 : 1, open = .02 + .05 * Math.min(1, Math.max(0, (t - 12) / 1.5));
    const saw = ((t * 55) % 1) * 2 - 1 + .6 * (((t * 82.41) % 1) * 2 - 1);
    lp += open * (saw - lp);
    const v = (.5 * Math.sin(2 * Math.PI * 55 * t) + .35 * lp) * .22 * fade * duck;
    add(i, v);
  }
  // grosse caisse : sinus qui plonge de 150 à 45 Hz
  function kick(t0, g = 1) { let ph = 0; for (let k = 0; k < S(.45); k++) { const t = k / SR, f = 45 + 105 * Math.exp(-t * 28); ph += 2 * Math.PI * f / SR; add(S(t0) + k, Math.sin(ph) * Math.exp(-t * 7) * .9 * g + (k < 60 ? rnd() * .3 * g : 0)); } }
  // boum : sous-grave long + souffle
  function boom(t0, g = 1) { let ph = 0, n = 0; for (let k = 0; k < S(1.6); k++) { const t = k / SR, f = 32 + 60 * Math.exp(-t * 9); ph += 2 * Math.PI * f / SR; n += .04 * (rnd() - n); add(S(t0) + k, (Math.sin(ph) * Math.exp(-t * 2.6) + n * 2.5 * Math.exp(-t * 6)) * .9 * g); } }
  // whoosh : bruit filtré dont la bande monte
  function whoosh(t0, d = .5, g = 1, pan = 0) { let lo = 0, b = 0; for (let k = 0; k < S(d); k++) { const p = k / S(d), a = .02 + .25 * p; lo += a * (rnd() - lo); b += .3 * (lo - b); add(S(t0) + k, (lo - b) * Math.sin(Math.PI * p) ** 1.5 * 3.2 * g, pan * (2 * p - 1)); } }
  // pschitt : bruit aigu, attaque nette, longue traîne (ralenti)
  function spray(t0, d) { let lo = 0; for (let k = 0; k < S(d); k++) { const t = k / SR, n = rnd(); lo += .35 * (n - lo); const hp = n - lo; add(S(t0) + k, hp * .55 * Math.min(1, t / .015) * Math.exp(-t * 1.6), .25); } }
  // crissement de la raclette : frottement + note caoutchouc qui glisse
  function squeegee(t0, d) { let lo = 0, ph = 0; for (let k = 0; k < S(d); k++) { const p = k / S(d), t = k / SR; lo += .08 * (rnd() - lo); const f = 700 + 500 * p + 25 * Math.sin(t * 2 * Math.PI * 31); ph += 2 * Math.PI * f / SR; add(S(t0) + k, (lo * 1.6 + Math.sin(ph) * .07 * Math.sin(Math.PI * p)) * Math.sin(Math.PI * p) * .8, -.6 + 1.2 * p); } }
  // scintillement : cloches aiguës
  function shimmer(t0, g = 1) { [2093, 2637, 3136, 4186, 5274].forEach((f, j) => { for (let k = 0; k < S(1.8); k++) { const t = k / SR; add(S(t0 + j * .045) + k, Math.sin(2 * Math.PI * f * t) * Math.exp(-t * (3 + j)) * .07 * g * (1 + .3 * Math.sin(t * 40)), (j % 2 ? .5 : -.5)); } }); }
  // tic : clic de carte
  function tick(t0, g = 1) { for (let k = 0; k < S(.12); k++) { const t = k / SR; add(S(t0) + k, (Math.sin(2 * Math.PI * 1800 * t) * .25 + rnd() * .15) * Math.exp(-t * 60) * g); } }
  // montée avant l'offre
  function riser(t0, d) { let lo = 0, ph = 0; for (let k = 0; k < S(d); k++) { const p = k / S(d); lo += (.02 + .3 * p) * (rnd() - lo); ph += 2 * Math.PI * (180 + 700 * p * p) / SR; add(S(t0) + k, (lo * .9 + Math.sin(ph) * .12) * p * p * .9); } }
  // charleston
  function hat(t0, g = 1) { let lo = 0; for (let k = 0; k < S(.06); k++) { const n = rnd(); lo += .5 * (n - lo); add(S(t0) + k, (n - lo) * Math.exp(-k / SR * 70) * .22 * g, .3); } }
  // accord final, chaud, qui tient
  function pad(t0, d) { [110, 138.6, 164.8, 220, 277.2].forEach((f, j) => { let lo = 0; for (let k = 0; k < S(d); k++) { const t = k / SR, saw = ((t * f) % 1) * 2 - 1; lo += .03 * (saw - lo); add(S(t0) + k, lo * .09 * Math.min(1, t / .4) * Math.min(1, (d - t) / .8), j % 2 ? .4 : -.4); } }); }

  // ---- la partition ----
  boom(0, .8); whoosh(.0, .35, .6);
  boom(1.1, 1.1); kick(1.1);
  for (let b = 2.4; b < 4.2; b += .5) { kick(b, .85); hat(b + .25); }
  whoosh(2.15, .3, .9, 1); boom(2.4, .6); shimmer(2.75, .6);
  spray(4.2, 1.5); whoosh(4.95, .85, 1.1, 1);
  boom(5.8, .9);
  for (let b = 5.8; b < 12; b += .5) { kick(b, .85); hat(b + .25, b > 8 ? 1 : .7); }
  squeegee(6.15, .95); shimmer(7.0, 1.1); whoosh(8.0, .3, .8, -1);
  [8.45, 9.45, 10.45].forEach(t => { whoosh(t - .1, .25, .6, -1); tick(t + .4); });
  riser(10.9, 1.1); boom(12, 1.2); kick(12, 1.1); pad(12, 3);
  [12.3, 12.5, 12.7].forEach(t => { tick(t + .3, 1.2); kick(t + .3, .45); }); tick(12.95, 1.4); shimmer(13.05, .9);

  // normalisation et saturation douce
  let peak = 0; for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  const gain = .9 / Math.max(peak, 1e-6);
  const buf = Buffer.alloc(44 + N * 4);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
  for (let i = 0; i < N; i++) { buf.writeInt16LE(Math.round(Math.tanh(L[i] * gain * 1.7) * 32000), 44 + i * 4); buf.writeInt16LE(Math.round(Math.tanh(R[i] * gain * 1.7) * 32000), 46 + i * 4); }
  fs.writeFileSync(out, buf);
};
if (require.main === module) module.exports(process.argv[2] || 'score.wav', +(process.argv[3] || 15));
