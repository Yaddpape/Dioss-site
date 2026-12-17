// Bande-son de « Monsieur DIOSS recrute », écrite en code (aucun son téléchargé).
// Groove afro-pop à 120 BPM (marimba, log drum, claps, shaker) et bruitages calés sur les plans.
// Les temps viennent de l'objet T de index.html : une seule source pour l'image et le son.
// La voix off, si elle existe, est lue dans media/voix.wav ou media/voix.mp3 (hors dépôt) et posée à VOIX_A ;
// la musique baisse automatiquement sous la voix.
// node motion/recrutement-agents/score.js sortie.wav [durée]  — ou appelée par motion/render.js.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const SR = 48000;
const VOIX_A = .25; // la voix commence à 0,25 s

function readT() {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  const m = /var T = (\{[\s\S]*?\});/.exec(html);
  return (0, eval)('(' + m[1].replace(/\/\/[^\n]*/g, '') + ')');
}

function voice(N) {
  const f = ['voix.wav', 'voix.mp3'].map(n => path.join(__dirname, 'media', n)).find(fs.existsSync);
  if (!f) return null;
  const raw = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', f, '-f', 'f32le', '-ac', '2', '-ar', String(SR), '-'], { maxBuffer: 1 << 28 });
  const n = raw.length / 8, L = new Float32Array(N), R = new Float32Array(N), off = Math.round(VOIX_A * SR);
  for (let i = 0; i < n && i + off < N; i++) { L[i + off] = raw.readFloatLE(i * 8); R[i + off] = raw.readFloatLE(i * 8 + 4); }
  console.log(`voix off : ${path.basename(f)}, ${(n / SR).toFixed(2)} s`);
  return { L, R, f };
}

module.exports = function score(out, dur = 20) {
  const T = readT();
  const N = Math.round(SR * dur), L = new Float32Array(N), R = new Float32Array(N);
  let seed = 41; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 * 2 - 1;
  const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * (1 - Math.max(0, pan)); R[i] += v * (1 + Math.min(0, pan)); } };
  const S = t => Math.round(t * SR);

  // ---- instruments ----
  function marimba(t0, f, g = 1, pan = 0) { for (let k = 0; k < S(.7); k++) { const t = k / SR; add(S(t0) + k, (Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 7) + .28 * Math.sin(2 * Math.PI * 4 * f * t) * Math.exp(-t * 24) + .08 * Math.sin(2 * Math.PI * 9.9 * f * t) * Math.exp(-t * 45)) * .16 * g * Math.min(1, t / .002), pan); } }
  function logdrum(t0, f, g = 1) { let ph = 0; for (let k = 0; k < S(.55); k++) { const t = k / SR, fr = f * (1 + .45 * Math.exp(-t * 35)); ph += 2 * Math.PI * fr / SR; add(S(t0) + k, (Math.sin(ph) + .3 * Math.sin(2 * ph)) * Math.exp(-t * 5.5) * .42 * g * Math.min(1, t / .003)); } }
  function kick(t0, g = 1) { let ph = 0; for (let k = 0; k < S(.4); k++) { const t = k / SR, f = 48 + 100 * Math.exp(-t * 30); ph += 2 * Math.PI * f / SR; add(S(t0) + k, Math.sin(ph) * Math.exp(-t * 8) * .8 * g + (k < 50 ? rnd() * .25 * g : 0)); } }
  function clap(t0, g = 1) { [0, .011, .022].forEach((o, j) => { let lo = 0; for (let k = 0; k < S(j === 2 ? .18 : .02); k++) { const n = rnd(); lo += .25 * (n - lo); add(S(t0 + o) + k, (n - lo) * Math.exp(-k / SR * (j === 2 ? 22 : 120)) * .5 * g, .1); } }); }
  function shaker(t0, g = 1) { let lo = 0; for (let k = 0; k < S(.07); k++) { const n = rnd(); lo += .55 * (n - lo); const t = k / SR; add(S(t0) + k, (n - lo) * Math.min(1, t / .012) * Math.exp(-t * 55) * .16 * g, -.35); } }
  function boom(t0, g = 1) { let ph = 0, n = 0; for (let k = 0; k < S(1.5); k++) { const t = k / SR, f = 34 + 60 * Math.exp(-t * 9); ph += 2 * Math.PI * f / SR; n += .04 * (rnd() - n); add(S(t0) + k, (Math.sin(ph) * Math.exp(-t * 2.8) + n * 2.2 * Math.exp(-t * 6)) * .85 * g); } }
  function whoosh(t0, d = .45, g = 1, pan = 0) { let lo = 0, b = 0; for (let k = 0; k < S(d); k++) { const p = k / S(d), a = .02 + .25 * p; lo += a * (rnd() - lo); b += .3 * (lo - b); add(S(t0) + k, (lo - b) * Math.sin(Math.PI * p) ** 1.5 * 3 * g, pan * (2 * p - 1)); } }
  function squeegee(t0, d) { let lo = 0, ph = 0; for (let k = 0; k < S(d); k++) { const p = k / S(d), t = k / SR; lo += .08 * (rnd() - lo); const f = 700 + 500 * p + 25 * Math.sin(t * 2 * Math.PI * 31); ph += 2 * Math.PI * f / SR; add(S(t0) + k, (lo * 1.5 + Math.sin(ph) * .07 * Math.sin(Math.PI * p)) * Math.sin(Math.PI * p) * .75, -.6 + 1.2 * p); } }
  function shimmer(t0, g = 1) { [2093, 2637, 3136, 4186, 5274].forEach((f, j) => { for (let k = 0; k < S(1.6); k++) { const t = k / SR; add(S(t0 + j * .045) + k, Math.sin(2 * Math.PI * f * t) * Math.exp(-t * (3 + j)) * .06 * g, (j % 2 ? .5 : -.5)); } }); }
  function tick(t0, g = 1) { for (let k = 0; k < S(.12); k++) { const t = k / SR; add(S(t0) + k, (Math.sin(2 * Math.PI * 1800 * t) * .25 + rnd() * .12) * Math.exp(-t * 60) * g); } }
  function pop(t0, f = 660, g = 1) { let ph = 0; for (let k = 0; k < S(.16); k++) { const t = k / SR, fr = f * (1 + 1.2 * Math.exp(-t * 40)); ph += 2 * Math.PI * fr / SR; add(S(t0) + k, Math.sin(ph) * Math.exp(-t * 26) * .3 * g); } }
  function riser(t0, d) { let lo = 0, ph = 0; for (let k = 0; k < S(d); k++) { const p = k / S(d); lo += (.02 + .3 * p) * (rnd() - lo); ph += 2 * Math.PI * (200 + 700 * p * p) / SR; add(S(t0) + k, (lo * .8 + Math.sin(ph) * .1) * p * p * .8); } }
  function pad(t0, d, notes, g = 1) { notes.forEach((f, j) => { let lo = 0; for (let k = 0; k < S(d); k++) { const t = k / SR, saw = ((t * f * (1 + (j % 2 ? .003 : -.003))) % 1) * 2 - 1; lo += .025 * (saw - lo); add(S(t0) + k, lo * .08 * g * Math.min(1, t / .5) * Math.min(1, (d - t) / 1.2), j % 2 ? .4 : -.4); } }); }

  // ---- harmonie : sol, mi mineur, do, ré (2 s par accord) ----
  const CH = [
    { root: 98, notes: [392, 493.9, 587.3, 784] },
    { root: 82.4, notes: [329.6, 392, 493.9, 659.3] },
    { root: 65.4, notes: [329.6, 392, 523.3, 659.3] },
    { root: 73.4, notes: [370, 440, 587.3, 740] }
  ];
  const MOTIF = [[0, 2], [3, 1], [6, 3], [8, 2], [10, 1], [12, 3], [14, 2]]; // [double croche, note de l'accord]
  const LOG = [0, 3, 10];
  const stop = T.fin; // le groove s'arrête net sur la signature
  for (let bar = 0; bar * 2 < stop; bar++) {
    const c = CH[bar % 4], b0 = bar * 2;
    for (let s = 0; s < 16; s++) {
      const t = b0 + s * .125; if (t >= stop - .02) break;
      if (s === 0 || s === 6 || s === 8) kick(t, s === 0 ? 1 : .8);
      if (s === 4 || s === 12) clap(t, .9);
      shaker(t, s % 4 === 2 ? 1 : .55);
      if (LOG.includes(s)) logdrum(t, c.root * (s === 10 ? 1.5 : 1), s === 0 ? 1 : .7);
    }
    MOTIF.forEach(([s, n], j) => { const t = b0 + s * .125; if (t < stop - .02 && t > .4) marimba(t, c.notes[n], j % 3 === 0 ? 1 : .75, j % 2 ? .35 : -.35); });
  }
  pad(.4, stop - .2, [196, 246.9, 293.7], .8);

  // ---- bruitages, sur les plans ----
  boom(0, .9); whoosh(0, .3, .5); kick(T.titre, 1);
  boom(T.recrute, 1.1); kick(T.recrute, 1.1); clap(T.recrute, 1.2); shimmer(T.recrute + .05, .9);
  whoosh(T.poste - .2, .3, .7, 1); pop(T.poste + .12, 520); pop(T.dakar, 600); pop(T.hommes, 700); pop(T.femmes, 780);
  whoosh(T.missions - .25, .35, .9, -1); boom(T.missions, .5);
  squeegee(T.m2, .9); shimmer(T.m2 + .6, .8);
  squeegee(T.m3, .9); shimmer(T.m3 + .6, .8); pop(T.safe, 620);
  whoosh(T.profil - .25, .35, .9, 1); boom(T.profil, .5);
  T.rows.forEach((a, j) => { tick(a + .05, 1.1); pop(a + .12, 600 + j * 70, .8); });
  whoosh(T.cand - .25, .35, .9, -1); boom(T.cand, .55);
  pop(T.wa, 520, 1.1);
  [0, 1, 2, 3].forEach(j => tick(T.num + j * .16, 1.3)); boom(T.num + .45, .7); shimmer(T.num + .5, .7);
  pop(T.obj, 640);
  riser(T.fin - 1.1, 1.05);
  boom(T.fin, 1.2); kick(T.fin, 1.1); clap(T.fin, 1);
  [392, 493.9, 587.3, 784, 987.8].forEach((f, j) => marimba(T.fin + .05 + j * .09, f, 1.1, j % 2 ? .4 : -.4));
  pad(T.fin, dur - T.fin, [98, 196, 246.9, 293.7, 392], 1.2);
  shimmer(T.fin + .3, 1); pop(T.fin + .25, 560);
  pop(T.fin + .7, 470, 1.2); kick(T.fin + .7, .6); // macaron « Rejoins l'équipe ! »

  // ---- mixage : musique normalisée, baissée sous la voix ----
  let peak = 0; for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  const V = voice(N);
  let mg = (V ? .42 : .9) / Math.max(peak, 1e-6);
  const fade = i => Math.min(1, (N - i) / S(.5));
  const oL = new Float32Array(N), oR = new Float32Array(N);
  if (V) {
    let vp = 0; for (let i = 0; i < N; i++) vp = Math.max(vp, Math.abs(V.L[i]), Math.abs(V.R[i]));
    const vg = .92 / Math.max(vp, 1e-6);
    let env = 0; const att = 1 - Math.exp(-1 / (SR * .01)), rel = 1 - Math.exp(-1 / (SR * .3));
    for (let i = 0; i < N; i++) {
      const lv = Math.max(Math.abs(V.L[i]), Math.abs(V.R[i])) * vg;
      env += (lv > env ? att : rel) * (lv - env);
      const duck = 1 - .55 * Math.min(1, env * 3);
      oL[i] = V.L[i] * vg + L[i] * mg * duck * fade(i);
      oR[i] = V.R[i] * vg + R[i] * mg * duck * fade(i);
    }
  } else for (let i = 0; i < N; i++) { oL[i] = L[i] * mg * fade(i); oR[i] = R[i] * mg * fade(i); }

  const buf = Buffer.alloc(44 + N * 4);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
  for (let i = 0; i < N; i++) { buf.writeInt16LE(Math.round(Math.tanh(oL[i] * 1.2) * 32000), 44 + i * 4); buf.writeInt16LE(Math.round(Math.tanh(oR[i] * 1.2) * 32000), 46 + i * 4); }
  fs.writeFileSync(out, buf);
};
if (require.main === module) module.exports(process.argv[2] || 'score.wav', +(process.argv[3] || 20));
