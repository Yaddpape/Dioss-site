// Bande-son du spot ULTRA : musique et bruitages écrits en code (aucun son téléchargé), calés sur index.html,
// plus de vrais sons du rush : « C'est parti ! » du testeur, le versement, l'éponge, le frottage, le chiffon.
// La musique baisse d'elle-même quand le testeur parle.
// node motion/ultra-test/score.js sortie.wav [durée]  — ou appelée par motion/render.js.
// Son du rush : media/voix.wav (extrait du rush, voir README.md), ou le chemin donné dans ULTRA_TEST_SON.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const SR = 48000;

function writeWav(file, L, R, gain) {
  const N = L.length, buf = Buffer.alloc(44 + N * 4);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
  for (let i = 0; i < N; i++) { buf.writeInt16LE(Math.round(Math.tanh(L[i] * gain) * 32000), 44 + i * 4); buf.writeInt16LE(Math.round(Math.tanh(R[i] * gain) * 32000), 46 + i * 4); }
  fs.writeFileSync(file, buf);
}
function bank(N) { return { L: new Float32Array(N), R: new Float32Array(N) }; }
const peak = b => { let p = 1e-6; for (let i = 0; i < b.L.length; i++) p = Math.max(p, Math.abs(b.L[i]), Math.abs(b.R[i])); return p; };

// Mêmes valeurs que dans index.html.
const PR = 1.5, S1 = 4.5, S2 = 6.1, S3 = 7.3, S3B = 9.1, S4 = 10.1, PF = 11.6, SEC = 16.0, OF = 18.8, EN = 27.6, DUR = 30.5;
const WIPE0 = 1.1, WIPE = .8, NET = PF + WIPE0 + WIPE;
const TAP1 = OF + 5.3, TAP2 = OF + 7.6, TAP3 = EN + 1.3;
// Vrais sons du rush : [début dans la vidéo, fin, seconde du rush, volume]
const VOIX = [PR, S1, 0.4, 7.0];                       // « C'est parti ! » (pris bas sur le téléphone : remonté)
const AMB = [[S1, S2, 17.4, 1.1], [S2, S3, 49.6, 1.2], [S3, S3B, 27.9, 1.0], [S4, PF, 76.6, .45]];

module.exports = function score(out, dur = DUR) {
  const N = Math.round(SR * dur), mus = bank(N), sfx = bank(N);
  let seed = 23; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 * 2 - 1;
  const S = t => Math.round(t * SR);
  const add = (b, i, v, pan = 0) => { if (i >= 0 && i < N) { b.L[i] += v * (1 - Math.max(0, pan)); b.R[i] += v * (1 + Math.min(0, pan)); } };

  // ---- instruments ----
  function kick(b, t0, g = 1) { let ph = 0; for (let k = 0; k < S(.4); k++) { const t = k / SR, f = 50 + 110 * Math.exp(-t * 32); ph += 2 * Math.PI * f / SR; add(b, S(t0) + k, Math.sin(ph) * Math.exp(-t * 8) * g); } }
  function clap(b, t0, g = 1) { let lo = 0; [0, .012, .024].forEach(d => { for (let k = 0; k < S(.12); k++) { const t = k / SR, n = rnd(); lo += .5 * (n - lo); add(b, S(t0 + d) + k, (n - lo) * Math.exp(-t * (d ? 60 : 22)) * .55 * g, .1); } }); }
  function hat(b, t0, g = 1, open = false) { let lo = 0; for (let k = 0; k < S(open ? .18 : .05); k++) { const t = k / SR, n = rnd(); lo += .7 * (n - lo); add(b, S(t0) + k, (n - lo) * Math.exp(-t * (open ? 18 : 70)) * .32 * g, .35); } }
  function bass(b, t0, f, d, g = 1) { let lo = 0; for (let k = 0; k < S(d); k++) { const t = k / SR, saw = ((t * f) % 1) * 2 - 1; lo += .07 * (saw - lo); add(b, S(t0) + k, (lo * .8 + Math.sin(2 * Math.PI * f * t) * .6) * Math.min(1, t / .008) * Math.exp(-t * 3.5) * g); } }
  function pluck(b, t0, f, g = 1, pan = 0) { for (let k = 0; k < S(.45); k++) { const t = k / SR; add(b, S(t0) + k, (Math.sin(2 * Math.PI * f * t) + .35 * Math.sin(4 * Math.PI * f * t) + .12 * Math.sin(6 * Math.PI * f * t)) * Math.exp(-t * 10) * .2 * g, pan); } }
  function stab(b, t0, fs, d, g = 1) { fs.forEach((f, j) => { let lo = 0; for (let k = 0; k < S(d); k++) { const t = k / SR, saw = ((t * f * (1 + (j % 2 ? .003 : -.003))) % 1) * 2 - 1; lo += .09 * (saw - lo); add(b, S(t0) + k, lo * .09 * g * Math.min(1, t / .01) * Math.exp(-t * 5), j % 2 ? .45 : -.45); } }); }
  function boom(b, t0, g = 1) { let ph = 0, n = 0; for (let k = 0; k < S(1.4); k++) { const t = k / SR, f = 34 + 60 * Math.exp(-t * 9); ph += 2 * Math.PI * f / SR; n += .04 * (rnd() - n); add(b, S(t0) + k, (Math.sin(ph) * Math.exp(-t * 2.8) + n * 2 * Math.exp(-t * 7)) * g); } }
  function whoosh(b, t0, d = .4, g = 1, pan = 0) { let lo = 0, hb = 0; for (let k = 0; k < S(d); k++) { const p = k / S(d), a = .02 + .25 * p; lo += a * (rnd() - lo); hb += .3 * (lo - hb); add(b, S(t0) + k, (lo - hb) * Math.sin(Math.PI * p) ** 1.5 * 3 * g, pan * (2 * p - 1)); } }
  function tick(b, t0, g = 1) { for (let k = 0; k < S(.12); k++) { const t = k / SR; add(b, S(t0) + k, (Math.sin(2 * Math.PI * 1800 * t) * .25 + rnd() * .12) * Math.exp(-t * 60) * g); } }
  function thud(b, t0, g = 1) { let ph = 0, lo = 0; for (let k = 0; k < S(.35); k++) { const t = k / SR, f = 70 + 90 * Math.exp(-t * 40); ph += 2 * Math.PI * f / SR; lo += .2 * (rnd() - lo); add(b, S(t0) + k, (Math.sin(ph) * .9 + lo * 1.5 * Math.exp(-t * 30)) * Math.exp(-t * 11) * g); } }
  function squeegee(b, t0, d) { let lo = 0, ph = 0; for (let k = 0; k < S(d); k++) { const p = k / S(d), t = k / SR; lo += .08 * (rnd() - lo); const f = 700 + 500 * p + 25 * Math.sin(t * 2 * Math.PI * 31); ph += 2 * Math.PI * f / SR; add(b, S(t0) + k, (lo * 1.4 + Math.sin(ph) * .06 * Math.sin(Math.PI * p)) * Math.sin(Math.PI * p) * .7, -.6 + 1.2 * p); } }
  function shimmer(b, t0, g = 1) { [2093, 2637, 3136, 4186, 5274].forEach((f, j) => { for (let k = 0; k < S(1.6); k++) { const t = k / SR; add(b, S(t0 + j * .045) + k, Math.sin(2 * Math.PI * f * t) * Math.exp(-t * (3 + j)) * .07 * g, j % 2 ? .5 : -.5); } }); }
  function riser(b, t0, d, g = 1) { let lo = 0, hb = 0, ph = 0; for (let k = 0; k < S(d); k++) { const p = k / S(d), t = k / SR, a = .015 + .3 * p * p; lo += a * (rnd() - lo); hb += .25 * (lo - hb); ph += 2 * Math.PI * (180 + 700 * p * p) / SR; add(b, S(t0) + k, ((lo - hb) * 2.2 + Math.sin(ph) * .12) * Math.pow(p, 1.6) * Math.min(1, (d - t) / .04) * g, .4 * Math.sin(t * 5)); } }
  function ding(b, t0, g = 1) { [1318.5, 1975.5, 2637].forEach((f, j) => { for (let k = 0; k < S(.9); k++) { const t = k / SR; add(b, S(t0 + j * .03) + k, Math.sin(2 * Math.PI * f * t) * Math.exp(-t * (5 + 2 * j)) * .16 * g, j ? .3 : -.3); } }); }
  function click(b, t0, g = 1) { for (let k = 0; k < S(.05); k++) { const t = k / SR; add(b, S(t0) + k, (Math.sin(2 * Math.PI * 2600 * t) * .5 + rnd() * .3) * Math.exp(-t * 120) * g); } thud(b, t0 + .01, .5 * g); }
  function pad(b, t0, d, fs, g = 1) { fs.forEach((f, j) => { let lo = 0; for (let k = 0; k < S(d); k++) { const t = k / SR, saw = ((t * f) % 1) * 2 - 1; lo += .03 * (saw - lo); add(b, S(t0) + k, lo * .1 * g * Math.min(1, t / .4) * Math.min(1, (d - t) / 1.2), j % 2 ? .4 : -.4); } }); }

  // ---- la musique : groove à 116 BPM en ré mineur ; il se coupe avant la raclette et repart sur le propre ----
  const BEAT = 60 / 116;
  const roots = [73.42, 58.27, 87.31, 65.41];                 // ré, si bémol, fa, do
  const chords = [[293.7, 349.2, 440], [233.1, 293.7, 349.2], [349.2, 440, 523.3], [261.6, 329.6, 392]];
  const mel = [587.3, 698.5, 659.3, 587.3, 523.3, 587.3, 440, 523.3];
  const quiet = t => (t >= PF + WIPE0 - .5 && t < NET) || t >= EN + .05; // le silence qui prépare « c'est net »
  for (let n = 0, t = PR; t < EN; n++, t = PR + n * BEAT / 2) {     // croches, à partir du testeur
    if (quiet(t)) continue;
    const beat = n / 2, bar = Math.floor(beat / 4), inBar = beat % 4, hot = t >= OF ? 1.1 : 1;
    if (n % 2 === 0) { if (inBar === 0 || inBar === 2) kick(mus, t, hot); if (inBar === 1 || inBar === 3) clap(mus, t, .8 * hot); }
    hat(mus, t, n % 2 ? .9 : .55, n % 8 === 7);
    if (n % 2 === 0 && (inBar === 0 || inBar === 2.5 || inBar === 3)) bass(mus, t, roots[bar % 4], BEAT * .8, .9);
    if (n % 2 === 1 && inBar === 1.5) bass(mus, t, roots[bar % 4] * 2, BEAT * .4, .45);
    if (inBar === 0 && n % 2 === 0) stab(mus, t, chords[bar % 4], BEAT * 1.6, t >= OF ? 1.2 : .8);
    if (t >= OF && n % 3 === 0) pluck(mus, t, mel[(n / 3 | 0) % mel.length], .9, (n % 6 ? .3 : -.3));
  }
  kick(mus, NET, 1.2); stab(mus, NET, chords[0], 1.0, 1.3);
  pad(mus, EN, dur - EN + .1, [146.8, 174.6, 220, 293.7, 349.2], 1.6); kick(mus, EN, 1.2);

  // ---- bruitages, calés sur les images ----
  boom(sfx, 0, .8); whoosh(sfx, 0, .3, .7); tick(sfx, .3, .9);            // accroche, le calcaire entouré
  whoosh(sfx, PR - .15, .3, .9, 1); thud(sfx, PR, .7);                     // le testeur
  [S1, S2, S3, S4].forEach(t => { whoosh(sfx, t - .12, .22, .55, -1); tick(sfx, t + .05, 1); }); // étapes
  whoosh(sfx, S3B - .05, .18, .7, 1); tick(sfx, S3B + .05, .8);           // accéléré
  whoosh(sfx, PF - .15, .3, .9, 1); thud(sfx, PF, .8);                     // avant / après
  [.15, .27, .39].forEach(d => tick(sfx, PF + d + .2, .8));                // le calcaire entouré
  riser(sfx, PF + .3, WIPE0 - .3, .9);
  squeegee(sfx, PF + WIPE0, WIPE);                                         // la raclette révèle l'après
  boom(sfx, NET, .7); shimmer(sfx, NET - .15, 1.4); tick(sfx, NET + .05, 1.1);
  whoosh(sfx, SEC - .15, .3, .8, -1); thud(sfx, SEC, .6);                  // sécurité
  [.35, .65, .95, 1.25].forEach(d => { thud(sfx, SEC + d + .05, .55); tick(sfx, SEC + d + .1, .6); });
  whoosh(sfx, OF - .2, .35, 1, 1); boom(sfx, OF, .9); shimmer(sfx, OF + .4, 1.1); // l'offre
  [.9, 1.15, 1.4, 1.65].forEach(d => tick(sfx, OF + d + .1, .8));
  thud(sfx, OF + 2.95, .8); ding(sfx, OF + 3.0, .9); thud(sfx, OF + 3.2, .8); ding(sfx, OF + 3.25, 1); // prix
  whoosh(sfx, OF + 3.5, .25, .6, -1); tick(sfx, OF + 3.7, 1);             // bandeau
  thud(sfx, OF + 4.35, .9); whoosh(sfx, OF + 4.2, .25, .6, 1);            // « J'ACHÈTE »
  [TAP1, TAP2, TAP3].forEach(t => { click(sfx, t + .1, 1.1); ding(sfx, t + .14, .55); });
  boom(sfx, EN, .9); shimmer(sfx, EN + .3, 1.1);                           // logo

  // ---- mixage ----
  const tmp = path.resolve(out).replace(/\.wav$/, '');
  writeWav(tmp + '.musique.wav', mus.L, mus.R, .9 / peak(mus));
  writeWav(tmp + '.bruitages.wav', sfx.L, sfx.R, .9 / peak(sfx));
  const son = process.env.ULTRA_TEST_SON || path.join(__dirname, 'media', 'voix.wav');
  if (!fs.existsSync(son)) throw new Error('Son du rush introuvable : ' + son + ' (voir README.md)');
  const fmt = 'aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo';
  // chaque morceau du rush : découpé, fondu de 20 ms, puis posé à sa place dans la vidéo
  const piece = (lab, [a, b, r, g]) => '[' + lab + ']atrim=' + r.toFixed(3) + ':' + (r + b - a).toFixed(3) + ',asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st=' +
    (b - a - .02).toFixed(3) + ':d=0.02,volume=' + g + ',adelay=' + Math.round(a * 1000) + '|' + Math.round(a * 1000) + ',apad=whole_dur=' + dur.toFixed(3);
  const labs = AMB.map((_, i) => 'a' + i);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', son, '-i', tmp + '.musique.wav', '-i', tmp + '.bruitages.wav', '-filter_complex',
    '[0:a]aresample=48000,' + fmt + ',asplit=' + (AMB.length + 1) + '[v]' + labs.map(l => '[' + l + ']').join('') + ';' +
    piece('v', VOIX) + ',highpass=f=110,acompressor=threshold=0.1:ratio=3:attack=5:release=120,asplit=2[vx][sc];' +
    AMB.map((p, i) => piece(labs[i], p) + '[b' + i + ']').join(';') + ';' +
    AMB.map((_, i) => '[b' + i + ']').join('') + 'amix=inputs=' + AMB.length + ':duration=first:normalize=0[amb];' +
    '[1:a]volume=1.1[m];[m][sc]sidechaincompress=threshold=0.05:ratio=3:attack=20:release=400:makeup=1[md];' +
    '[2:a]volume=0.55[s];' +
    '[vx][amb][md][s]amix=inputs=4:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[out]',
    '-map', '[out]', '-t', dur.toFixed(3), '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', out]);
  if (!process.env.GARDER) { fs.unlinkSync(tmp + '.musique.wav'); fs.unlinkSync(tmp + '.bruitages.wav'); }
};
if (require.main === module) module.exports(process.argv[2] || 'score.wav', +(process.argv[3] || DUR));
