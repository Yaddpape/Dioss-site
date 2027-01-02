// Bande-son des vœux 2027 : musique et bruitages écrits en code (aucun son téléchargé), calés sur index.html.
// Look A, posé : nappe chaude et clochettes à 84 BPM, un pied doux après la révélation de 2027,
// la raclette qui passe, des scintillements sur les étincelles, de petits feux d'artifice, un accord final.
// node motion/voeux-2027/score.js sortie.wav [durée]  — ou appelée par motion/render.js.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const SR = 48000;
const DUR = 17.5, F1 = 5.2, F2 = 11.2, B0 = .5, BD = 1.9;   // mêmes valeurs que dans index.html

function writeWav(file, L, R, gain) {
  const N = L.length, buf = Buffer.alloc(44 + N * 4);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
  for (let i = 0; i < N; i++) { buf.writeInt16LE(Math.round(Math.tanh(L[i] * gain) * 32000), 44 + i * 4); buf.writeInt16LE(Math.round(Math.tanh(R[i] * gain) * 32000), 46 + i * 4); }
  fs.writeFileSync(file, buf);
}

module.exports = function score(out, dur = DUR) {
  const N = Math.round(SR * dur), L = new Float32Array(N), R = new Float32Array(N);
  let seed = 41; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 * 2 - 1;
  const S = t => Math.round(t * SR);
  const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * (1 - Math.max(0, pan)); R[i] += v * (1 + Math.min(0, pan)); } };

  function pad(t0, d, fr, g = 1) { fr.forEach((f, j) => { let lo = 0; for (let k = 0; k < S(d); k++) { const t = k / SR, saw = ((t * f * (1 + (j % 2 ? .002 : -.002))) % 1) * 2 - 1; lo += .02 * (saw - lo);
    add(S(t0) + k, (lo * .5 + Math.sin(2 * Math.PI * f * t) * .25) * .12 * g * Math.min(1, t / .8) * Math.min(1, (d - t) / 1.0), j % 2 ? .45 : -.45); } }); }
  function bell(t0, f, g = 1, pan = 0) { for (let k = 0; k < S(2.2); k++) { const t = k / SR;
    add(S(t0) + k, (Math.sin(2 * Math.PI * f * t) + .45 * Math.sin(2 * Math.PI * f * 2.76 * t) * Math.exp(-t * 4) + .2 * Math.sin(2 * Math.PI * f * 5.4 * t) * Math.exp(-t * 8)) * Math.exp(-t * 2.2) * .12 * g, pan); } }
  function bass(t0, f, d, g = 1) { for (let k = 0; k < S(d); k++) { const t = k / SR; add(S(t0) + k, Math.sin(2 * Math.PI * f * t) * Math.min(1, t / .02) * Math.exp(-t * 1.6) * .5 * g); } }
  function kick(t0, g = 1) { let ph = 0; for (let k = 0; k < S(.4); k++) { const t = k / SR, f = 46 + 80 * Math.exp(-t * 30); ph += 2 * Math.PI * f / SR; add(S(t0) + k, Math.sin(ph) * Math.exp(-t * 9) * .8 * g); } }
  function shaker(t0, g = 1) { let lo = 0; for (let k = 0; k < S(.08); k++) { const t = k / SR, n = rnd(); lo += .6 * (n - lo); add(S(t0) + k, (n - lo) * Math.exp(-t * 50) * .12 * g, .3); } }
  function squeegee(t0, d) { let lo = 0, ph = 0; for (let k = 0; k < S(d); k++) { const p = k / S(d), t = k / SR; lo += .06 * (rnd() - lo); const f = 600 + 500 * p; ph += 2 * Math.PI * f / SR;
    add(S(t0) + k, (lo * 1.2 + Math.sin(ph) * .05) * Math.sin(Math.PI * p) ** 1.5 * .6, -.7 + 1.4 * p); } }
  function shimmer(t0, g = 1) { [2349, 2960, 3520, 4699].forEach((f, j) => { for (let k = 0; k < S(1.4); k++) { const t = k / SR; add(S(t0 + j * .05) + k, Math.sin(2 * Math.PI * f * t) * Math.exp(-t * (3 + j)) * .05 * g, j % 2 ? .5 : -.5); } }); }
  function firework(t0, pan) { // un « pop » sourd puis une pluie de crépitements qui s'éteint
    let ph = 0; for (let k = 0; k < S(.3); k++) { const t = k / SR, f = 90 + 120 * Math.exp(-t * 25); ph += 2 * Math.PI * f / SR; add(S(t0) + k, Math.sin(ph) * Math.exp(-t * 14) * .35, pan); }
    for (let i = 0; i < 38; i++) { const tc = t0 + .08 + Math.pow((rnd() + 1) / 2, 1.4) * 1.3, g = .25 * (1 - (tc - t0) / 1.5);
      for (let k = 0; k < S(.012); k++) add(S(tc) + k, rnd() * Math.exp(-k / SR * 400) * g, pan + rnd() * .3); }
  }
  function whoosh(t0, d, g = 1) { let lo = 0, hb = 0; for (let k = 0; k < S(d); k++) { const p = k / S(d); lo += (.02 + .2 * p) * (rnd() - lo); hb += .3 * (lo - hb); add(S(t0) + k, (lo - hb) * Math.sin(Math.PI * p) ** 1.5 * 1.6 * g, 2 * p - 1); } }

  // ---- la musique : ré majeur, ré – si mineur – sol – la, une mesure par accord ----
  const BEAT = 60 / 84, BAR = 4 * BEAT;
  const CH = [[146.8, 185, 220, 293.7], [123.5, 146.8, 185, 246.9], [98, 146.8, 196, 246.9], [110, 138.6, 164.8, 220]];
  const ROOT = [73.4, 61.7, 49, 55];
  const ARP = [[587.3, 740, 880, 740], [493.9, 587.3, 740, 587.3], [392, 493.9, 587.3, 784], [440, 554.4, 659.3, 880]];
  for (let b = 0, t = 0; t < dur - 1.5; b++, t = b * BAR) {
    const ch = b % 4; pad(t, BAR + .6, CH[ch], 1);
    if (t >= B0 + BD - .1) bass(t, ROOT[ch], BAR, .9);
    for (let i = 0; i < 8; i++) { const tb = t + i * BEAT / 2; if (tb < B0 + BD || tb > dur - 1.6) continue;
      if (i % 2 === 0) bell(tb, ARP[ch][(i / 2) % 4], i === 0 ? 1 : .7, i % 4 ? .35 : -.35);
      shaker(tb, i % 2 ? 1 : .6); if (i === 0 || i === 4) kick(tb, .7); }
  }
  // la fin : l'accord de ré tenu, une clochette haute
  pad(dur - 2.2, 2.3, [146.8, 220, 293.7, 370, 440], 1.3); bell(dur - 2.2, 1174.7, 1.2); bass(dur - 2.2, 73.4, 2.2, .9);

  // ---- bruitages, calés sur les images ----
  squeegee(B0, BD); shimmer(B0 + BD - .1, 1.2); bell(B0 + BD, 1174.7, 1.1);   // la raclette révèle 2027
  [1.7, 2.0, 2.25].forEach(t => shimmer(t, .6));                               // étincelles
  [[3.0, -.5], [3.6, .5], [4.3, 0]].forEach(([t, p]) => firework(t, p));        // feux d'artifice
  whoosh(F1 - .2, .8, .6);                                                      // la gamme
  [6.0, 6.45, 6.9, 7.35, 7.8].forEach((t, i) => bell(t, [1174.7, 1318.5, 1480, 1568, 1760][i], .6, -.6 + .3 * i));
  shimmer(9.3, 1);                                                              // le reflet
  whoosh(F2 - .2, .8, .6); shimmer(F2 + .4, 1);                                 // logo
  shimmer(F2 + 2.4, .8);
  [[F2 + 3.0, -.5], [F2 + 3.8, .5], [F2 + 4.6, 0]].forEach(([t, p]) => firework(t, p));

  let pk = 1e-6; for (let i = 0; i < N; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
  const tmp = path.resolve(out).replace(/\.wav$/, '') + '.brut.wav';
  writeWav(tmp, L, R, .9 / pk);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', tmp, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000', '-t', dur.toFixed(3), '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', out]);
  fs.unlinkSync(tmp);
};
if (require.main === module) module.exports(process.argv[2] || 'score.wav', +(process.argv[3] || DUR));
