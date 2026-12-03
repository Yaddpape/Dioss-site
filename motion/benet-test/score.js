// Bande-son du test BENET : la voix posée sur la vidéo, plus une musique et des bruitages écrits en code
// (aucun son téléchargé), calés sur index.html. La musique baisse d'elle-même quand la voix parle.
// La voix est coupée une seule fois, dans son silence à 25,58 s : 4,13 s sans voix y sont insérées pour
// « le moment où ça devient net » (accéléré, puis avant/après). Rien n'est retiré de la voix.
// node motion/benet-test/score.js sortie.wav [durée]  — ou appelée par motion/render.js.
// Voix : media/voix.wav (extraite du rush, voir README.md), ou le chemin donné dans BENET_TEST_VOIX.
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
const SPLIT = 25.58, TL = 40 / 30, WIPE0 = .55, NET = WIPE0 + .8, INS = TL + 2.8, O = SPLIT + INS;

module.exports = function score(out, dur = 40.77 + INS) {
  const N = Math.round(SR * dur), mus = bank(N), sfx = bank(N);
  let seed = 41; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 * 2 - 1;
  const S = t => Math.round(t * SR);
  const add = (b, i, v, pan = 0) => { if (i >= 0 && i < N) { b.L[i] += v * (1 - Math.max(0, pan)); b.R[i] += v * (1 + Math.min(0, pan)); } };

  // ---- instruments ----
  function kick(b, t0, g = 1) { let ph = 0; for (let k = 0; k < S(.4); k++) { const t = k / SR, f = 48 + 100 * Math.exp(-t * 30); ph += 2 * Math.PI * f / SR; add(b, S(t0) + k, Math.sin(ph) * Math.exp(-t * 8) * g); } }
  function rim(b, t0, g = 1) { let lo = 0; for (let k = 0; k < S(.09); k++) { const t = k / SR, n = rnd(); lo += .4 * (n - lo); add(b, S(t0) + k, ((n - lo) * .5 + Math.sin(2 * Math.PI * 820 * t) * .5) * Math.exp(-t * 55) * g, -.2); } }
  function shaker(b, t0, g = 1) { let lo = 0; for (let k = 0; k < S(.07); k++) { const t = k / SR, n = rnd(); lo += .55 * (n - lo); add(b, S(t0) + k, (n - lo) * Math.sin(Math.PI * Math.min(1, t / .07)) * .35 * g, .35); } }
  function bass(b, t0, f, d, g = 1) { let lo = 0; for (let k = 0; k < S(d); k++) { const t = k / SR, saw = ((t * f) % 1) * 2 - 1; lo += .06 * (saw - lo); add(b, S(t0) + k, (lo * .8 + Math.sin(2 * Math.PI * f * t) * .6) * Math.min(1, t / .01) * Math.exp(-t * 3.2) * g); } }
  function pluck(b, t0, f, g = 1, pan = 0) { for (let k = 0; k < S(.5); k++) { const t = k / SR; add(b, S(t0) + k, (Math.sin(2 * Math.PI * f * t) + .3 * Math.sin(4 * Math.PI * f * t)) * Math.exp(-t * 9) * .22 * g, pan); } }
  function boom(b, t0, g = 1) { let ph = 0, n = 0; for (let k = 0; k < S(1.4); k++) { const t = k / SR, f = 34 + 60 * Math.exp(-t * 9); ph += 2 * Math.PI * f / SR; n += .04 * (rnd() - n); add(b, S(t0) + k, (Math.sin(ph) * Math.exp(-t * 2.8) + n * 2 * Math.exp(-t * 7)) * g); } }
  function whoosh(b, t0, d = .4, g = 1, pan = 0) { let lo = 0, hb = 0; for (let k = 0; k < S(d); k++) { const p = k / S(d), a = .02 + .25 * p; lo += a * (rnd() - lo); hb += .3 * (lo - hb); add(b, S(t0) + k, (lo - hb) * Math.sin(Math.PI * p) ** 1.5 * 3 * g, pan * (2 * p - 1)); } }
  function tick(b, t0, g = 1) { for (let k = 0; k < S(.12); k++) { const t = k / SR; add(b, S(t0) + k, (Math.sin(2 * Math.PI * 1800 * t) * .25 + rnd() * .12) * Math.exp(-t * 60) * g); } }
  function thud(b, t0, g = 1) { let ph = 0, lo = 0; for (let k = 0; k < S(.35); k++) { const t = k / SR, f = 70 + 90 * Math.exp(-t * 40); ph += 2 * Math.PI * f / SR; lo += .2 * (rnd() - lo); add(b, S(t0) + k, (Math.sin(ph) * .9 + lo * 1.5 * Math.exp(-t * 30)) * Math.exp(-t * 11) * g); } }
  function squeegee(b, t0, d) { let lo = 0, ph = 0; for (let k = 0; k < S(d); k++) { const p = k / S(d), t = k / SR; lo += .08 * (rnd() - lo); const f = 700 + 500 * p + 25 * Math.sin(t * 2 * Math.PI * 31); ph += 2 * Math.PI * f / SR; add(b, S(t0) + k, (lo * 1.4 + Math.sin(ph) * .06 * Math.sin(Math.PI * p)) * Math.sin(Math.PI * p) * .7, -.6 + 1.2 * p); } }
  function shimmer(b, t0, g = 1) { [2093, 2637, 3136, 4186, 5274].forEach((f, j) => { for (let k = 0; k < S(1.6); k++) { const t = k / SR; add(b, S(t0 + j * .045) + k, Math.sin(2 * Math.PI * f * t) * Math.exp(-t * (3 + j)) * .07 * g, j % 2 ? .5 : -.5); } }); }
  function riser(b, t0, d, g = 1) { let lo = 0, hb = 0, ph = 0; for (let k = 0; k < S(d); k++) { const p = k / S(d), t = k / SR, a = .015 + .3 * p * p; lo += a * (rnd() - lo); hb += .25 * (lo - hb); ph += 2 * Math.PI * (180 + 700 * p * p) / SR; add(b, S(t0) + k, ((lo - hb) * 2.2 + Math.sin(ph) * .12) * Math.pow(p, 1.6) * Math.min(1, (d - t) / .04) * g, .4 * Math.sin(t * 5)); } }
  function pad(b, t0, d, g = 1) { [110, 130.8, 164.8, 220, 261.6].forEach((f, j) => { let lo = 0; for (let k = 0; k < S(d); k++) { const t = k / SR, saw = ((t * f) % 1) * 2 - 1; lo += .03 * (saw - lo); add(b, S(t0) + k, lo * .1 * g * Math.min(1, t / .4) * Math.min(1, (d - t) / 1.2), j % 2 ? .4 : -.4); } }); }

  // ---- la musique : groove à 104 BPM en la mineur jusqu'au logo, puis accord final ----
  const BEAT = 60 / 104, END = 37.4 + INS;
  const prog4 = [55, 55, 65.41, 73.42]; // la, la, do, ré — une mesure chacun
  const mel = [440, 523.25, 587.33, 659.25, 587.33, 523.25, 440, 392];
  for (let n = 0, t = 0; t < END - .05; n++, t = n * BEAT / 2) { // croches
    const beat = n / 2, bar = Math.floor(beat / 4), inBar = beat % 4;
    const g = t < SPLIT ? .85 : 1; // le moment net et l'offre poussent un peu plus
    if (n % 2 === 0) { if (inBar === 0 || inBar === 2) kick(mus, t, g); if (inBar === 1 || inBar === 3) rim(mus, t, .9 * g); }
    shaker(mus, t, n % 2 ? .7 : 1);
    if (n % 2 === 0 && (inBar === 0 || inBar === 1.5 || inBar === 3)) bass(mus, t, prog4[bar % 4], BEAT * .9, .9);
    if (inBar === 1.5 || inBar === 3.5) bass(mus, t, prog4[bar % 4] * 1.5, BEAT * .4, .5);
    if (t > 2.5 && n % 3 === 0) pluck(mus, t, mel[(n / 3 | 0) % mel.length], .8, (n % 6 ? .3 : -.3));
  }
  pad(mus, END, dur - END + .1, 1.5);
  kick(mus, END, 1.2);

  // ---- bruitages, calés sur les images ----
  boom(sfx, 0, .7); whoosh(sfx, 0, .3, .7);                         // ouverture : la graisse
  whoosh(sfx, 2.35, .3, .8, 1); thud(sfx, 2.5, .6);                  // « Test en direct »
  [3.0, 5.5, 17.8].forEach(t => { whoosh(sfx, t - .12, .22, .5, -1); tick(sfx, t + .05, 1); }); // étapes
  [8.0, 9.6, 11.2].forEach(t => { whoosh(sfx, t - .1, .25, .5, -1); tick(sfx, t + .2, .9); });  // bénéfices
  thud(sfx, 20.35, 1.2); boom(sfx, 20.35, .5);                       // tampon « SANS TRUCAGE »
  // le moment où ça devient net
  whoosh(sfx, SPLIT - .12, .3, 1, 1); boom(sfx, SPLIT, .8); tick(sfx, SPLIT + .12, 1); // accéléré ×5
  riser(sfx, SPLIT + .05, TL + NET - .1, .9);                        // la graisse part, ça monte jusqu'au propre
  thud(sfx, SPLIT + TL, .9); [.05, .15, .25].forEach(d => tick(sfx, SPLIT + TL + d + .15, .8)); // AVANT, les taches entourées
  squeegee(sfx, SPLIT + TL + WIPE0, .8);                                // la raclette révèle l'après
  boom(sfx, SPLIT + TL + NET, .6); shimmer(sfx, SPLIT + TL + NET - .15, 1.4); tick(sfx, SPLIT + TL + NET + .05, 1.1); // c'est net, APRÈS
  // l'offre, sur le mur propre
  whoosh(sfx, O - .15, .3, .9, 1); boom(sfx, O, .7);
  tick(sfx, O + 1.37, 1); tick(sfx, O + 1.77, 1.1); thud(sfx, O + 2.02, .8); // prix
  thud(sfx, O + 2.47, .7); tick(sfx, O + 2.77, .7);                  // macaron, validité
  whoosh(sfx, O + 3.32, .25, .6, -1); tick(sfx, O + 3.52, 1);        // bandeau
  whoosh(sfx, O + 4.87, .25, .6, 1); tick(sfx, O + 5.07, 1);         // WhatsApp
  boom(sfx, END, .9); shimmer(sfx, END + .3, 1.1);                   // logo

  // ---- mixage : la voix d'abord, la musique s'efface sous elle ----
  const tmp = path.resolve(out).replace(/\.wav$/, '');
  writeWav(tmp + '.musique.wav', mus.L, mus.R, .9 / peak(mus));
  writeWav(tmp + '.bruitages.wav', sfx.L, sfx.R, .9 / peak(sfx));
  const voix = process.env.BENET_TEST_VOIX || path.join(__dirname, 'media', 'voix.wav');
  if (!fs.existsSync(voix)) throw new Error('Voix introuvable : ' + voix + ' (voir README.md)');
  const F = '0.015', fmt = 'aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo';
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', voix, '-i', tmp + '.musique.wav', '-i', tmp + '.bruitages.wav', '-filter_complex',
    // la voix : jusqu'à SPLIT, INS secondes de silence, puis la suite (fondus de 15 ms à la coupe)
    '[0:a]aresample=48000,' + fmt + ',asplit=2[va][vb];' +
    '[va]atrim=0:' + SPLIT + ',afade=t=out:st=' + (SPLIT - .015).toFixed(3) + ':d=' + F + '[v1];' +
    '[vb]atrim=start=' + SPLIT + ',asetpts=PTS-STARTPTS,afade=t=in:d=' + F + '[v2];' +
    'aevalsrc=0|0:s=48000:d=' + INS.toFixed(4) + ',' + fmt + '[v0];' +
    '[v1][v0][v2]concat=n=3:v=0:a=1,atrim=0:' + dur.toFixed(4) + ',apad=whole_dur=' + dur.toFixed(4) + ',asplit=2[v][sc];' +
    '[1:a]volume=3.0[m];[m][sc]sidechaincompress=threshold=0.06:ratio=2.5:attack=25:release=450:makeup=1[md];' +
    '[2:a]volume=0.45[s];' +
    '[v][md][s]amix=inputs=3:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[out]',
    '-map', '[out]', '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', out]);
  if (!process.env.GARDER) { fs.unlinkSync(tmp + '.musique.wav'); fs.unlinkSync(tmp + '.bruitages.wav'); }
};
if (require.main === module) module.exports(process.argv[2] || 'score.wav', +(process.argv[3] || 40.77 + INS));
