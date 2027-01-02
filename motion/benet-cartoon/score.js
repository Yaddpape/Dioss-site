// Bande-son du dessin animé BENET, écrite en code (aucun son téléchargé), calée sur index.html.
// node motion/benet-cartoon/score.js sortie.wav [durée] — ou appelée par motion/render.js.
const fs = require('fs');
const SR = 48000;

module.exports = function score(out, dur = 15) {
  const N = Math.round(SR * dur), L = new Float32Array(N), R = new Float32Array(N);
  let seed = 41; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 * 2 - 1;
  const S = t => Math.round(t * SR);
  const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * (1 - Math.max(0, pan)); R[i] += v * (1 + Math.min(0, pan)); } };
  const midi = n => 440 * Math.pow(2, (n - 69) / 12);

  // corde pincée (Karplus-Strong) : la mélodie sautillante
  function pluck(t0, note, g = .5, d = .6, pan = 0) {
    const f = midi(note), P = Math.max(2, Math.round(SR / f)), buf = new Float32Array(P);
    for (let i = 0; i < P; i++) buf[i] = rnd();
    let k = 0;
    for (let i = 0; i < S(d); i++) { const a = buf[k], b = buf[(k + 1) % P]; buf[k] = (a + b) * .497; add(S(t0) + i, a * g * Math.min(1, (S(d) - i) / 800), pan); k = (k + 1) % P; }
  }
  // basse ronde
  function bass(t0, note, d = .22, g = .5) { const f = midi(note); for (let i = 0; i < S(d); i++) { const t = i / SR; add(S(t0) + i, Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 6) * g); } }
  // grosse caisse légère et claquement
  function kick(t0, g = .7) { let ph = 0; for (let i = 0; i < S(.3); i++) { const t = i / SR; ph += 2 * Math.PI * (50 + 110 * Math.exp(-t * 30)) / SR; add(S(t0) + i, Math.sin(ph) * Math.exp(-t * 9) * g); } }
  function snap(t0, g = .35) { let lo = 0; for (let i = 0; i < S(.12); i++) { const n = rnd(); lo += .4 * (n - lo); add(S(t0) + i, (n - lo) * Math.exp(-i / SR * 40) * g, .2); } }
  // rire du méchant : voyelles « ha » sur une dent de scie filtrée qui monte et descend
  function laugh(t0, n = 6, g = .45) {
    for (let j = 0; j < n; j++) { const a = t0 + j * .19, f0 = 150 - j * 6; let lo = 0, lo2 = 0;
      for (let i = 0; i < S(.15); i++) { const t = i / SR, f = f0 * (1 + .18 * Math.sin(t * 40)), saw = ((t * f) % 1) * 2 - 1; lo += .18 * (saw - lo); lo2 += .05 * (saw - lo2); add(S(a) + i, (lo - lo2 * .6) * Math.sin(Math.PI * i / S(.15)) * g, -.3); } }
  }
  // dérapage : bruit filtré qui crisse
  function skid(t0, d) { let lo = 0, ph = 0; for (let i = 0; i < S(d); i++) { const p = i / S(d); lo += .12 * (rnd() - lo); ph += 2 * Math.PI * (1400 - 600 * p) / SR; add(S(t0) + i, (lo * 1.2 + Math.sin(ph) * .12) * Math.sin(Math.PI * p) * .8, .5 - p); } }
  // boing : ressort
  function boing(t0, g = .5) { let ph = 0; for (let i = 0; i < S(.5); i++) { const t = i / SR, f = 180 + 120 * Math.exp(-t * 6) + 40 * Math.sin(t * 60) * Math.exp(-t * 5); ph += 2 * Math.PI * f / SR; add(S(t0) + i, Math.sin(ph) * Math.exp(-t * 5) * g); } }
  // pschitt
  function spray(t0, d) { let lo = 0; for (let i = 0; i < S(d); i++) { const t = i / SR, n = rnd(); lo += .3 * (n - lo); add(S(t0) + i, (n - lo) * .5 * Math.min(1, t / .01) * Math.exp(-t * 2.2), .3); } }
  // bulles qui éclatent
  function pops(t0, d, n) { for (let j = 0; j < n; j++) { const a = t0 + (j / n) * d + (rnd() + 1) * .02, f = 500 + (rnd() + 1) * 700; for (let i = 0; i < S(.05); i++) { const t = i / SR; add(S(a) + i, Math.sin(2 * Math.PI * (f + 3000 * t) * t) * Math.exp(-t * 90) * .3, rnd() * .6); } } }
  // « non ! » : plainte aiguë qui descend
  function whine(t0, d) { let ph = 0; for (let i = 0; i < S(d); i++) { const p = i / S(d); ph += 2 * Math.PI * (520 - 260 * p + 20 * Math.sin(p * 60)) / SR; add(S(t0) + i, Math.sin(ph) * .22 * Math.sin(Math.PI * p), -.3); } }
  // coup de raclette
  function swish(t0, d) { let lo = 0, b = 0; for (let i = 0; i < S(d); i++) { const p = i / S(d); lo += (.03 + .3 * p) * (rnd() - lo); b += .3 * (lo - b); add(S(t0) + i, (lo - b) * Math.sin(Math.PI * p) * 3.4, -1 + 2 * p); } }
  // sifflet de chute
  function slide(t0, d) { let ph = 0; for (let i = 0; i < S(d); i++) { const p = i / S(d); ph += 2 * Math.PI * (1600 - 1250 * p) / SR; add(S(t0) + i, Math.sin(ph) * .22 * Math.min(1, p * 8) * (1 - p * .3), .4); } }
  // splotch : sourd et mouillé
  function splotch(t0) { let ph = 0, lo = 0; for (let i = 0; i < S(.6); i++) { const t = i / SR; ph += 2 * Math.PI * (70 + 90 * Math.exp(-t * 20)) / SR; lo += .08 * (rnd() - lo); add(S(t0) + i, (Math.sin(ph) * .9 + lo * 3) * Math.exp(-t * 7) * .8); } }
  // scintillement
  function ding(t0, g = .35) { [1568, 2093, 2637, 3136].forEach((f, j) => { for (let i = 0; i < S(1.2); i++) { const t = i / SR; add(S(t0 + j * .05) + i, Math.sin(2 * Math.PI * f * t) * Math.exp(-t * (4 + j)) * .08 * g / .35, j % 2 ? .5 : -.5); } }); }
  // pop de badge
  function pop(t0, g = .5) { for (let i = 0; i < S(.12); i++) { const t = i / SR; add(S(t0) + i, Math.sin(2 * Math.PI * (300 + 1800 * t) * t) * Math.exp(-t * 30) * g); } }
  // accord final
  function stinger(t0) { [57, 61, 64, 69, 73].forEach((n, j) => pluck(t0 + j * .03, n, .4, 1.6, j % 2 ? .4 : -.4)); }

  // ---- la partition ----
  // 0–3 s : réveil du monstre, thème inquiétant en mineur
  kick(.0, .8); boing(.35, .5);
  [[.6, 45], [.9, 48], [1.2, 50], [1.5, 51], [1.8, 50], [2.1, 48], [2.4, 45], [2.7, 44]].forEach(([t, n]) => { pluck(t, n + 12, .35, .5, -.2); bass(t, n - 12, .25, .45); });
  laugh(.75, 6); laugh(1.9, 5, .35);
  // 3–12 s : le héros arrive, thème sautillant en majeur (128 BPM ≈ 0,47 s par temps)
  skid(3.0, .5); boing(3.45, .6); kick(3.45, .9);
  const beat = .47, melody = [60, 64, 67, 72, 71, 67, 64, 67, 69, 65, 69, 72, 71, 67, 74, 72];
  for (let b = 0, t = 3.6; t < 11.7; b++, t += beat / 2) {
    if (t > 7.5 && t < 8.3) continue; // silence sous la raclette
    const n = melody[b % melody.length]; pluck(t, n + 12, .3, .35, b % 2 ? .3 : -.3);
    if (b % 2 === 0) { bass(t, (b % 8 < 4 ? 48 : 53) - 12, .22, .4); kick(t, .45); } else snap(t, .22);
  }
  spray(6.05, 1.0); pops(6.4, 1.1, 18); whine(6.7, .7);
  swish(7.5, .8); slide(8.25, .65); splotch(8.9);
  ding(9.1, .45); ding(9.7, .3);
  [9.6, 10.3, 11.0].forEach(t => pop(t, .55));
  // 12–15 s : le réel
  splotch(11.95); stinger(12.05); [12.5, 12.66, 12.82].forEach(t => pop(t, .45)); ding(13.0, .4);

  let peak = 0; for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  const gain = .9 / Math.max(peak, 1e-6);
  const buf = Buffer.alloc(44 + N * 4);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
  for (let i = 0; i < N; i++) { buf.writeInt16LE(Math.round(Math.tanh(L[i] * gain * 1.6) * 32000), 44 + i * 4); buf.writeInt16LE(Math.round(Math.tanh(R[i] * gain * 1.6) * 32000), 46 + i * 4); }
  fs.writeFileSync(out, buf);
};
if (require.main === module) module.exports(process.argv[2] || 'score.wav', +(process.argv[3] || 15));
