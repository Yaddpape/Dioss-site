// Export image par image d'une scène motion (window.seek) en MP4 prêt pour TikTok / Reels.
// Usage : node motion/render.js <scène> <sortie.mp4> [paramètres d'URL] [--fps 30]
//   ex.  node motion/render.js benet-chrono motion/out/benet-chrono.mp4 "avant=avant.mp4&apres=apres.mp4&chrono=95"
// Les vidéos passées en paramètre se placent dans le dossier de la scène.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const fpsAt = args.indexOf('--fps');
const FPS = fpsAt >= 0 ? +args.splice(fpsAt, 2)[1] : 30;
const [scene, out, params = ''] = args;
if (!scene || !out) { console.error('Usage : node motion/render.js <scène> <sortie.mp4> [paramètres]'); process.exit(1); }

const root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.mov': 'video/quicktime', '.webm': 'video/webm' };
const server = http.createServer((req, res) => {
  const file = path.join(root, decodeURIComponent(req.url.split('?')[0]));
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
  const size = fs.statSync(file).size, type = types[path.extname(file).toLowerCase()] || 'application/octet-stream';
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
  if (m) { // les vidéos ont besoin des requêtes partielles pour se positionner
    const a = +m[1] || 0, b = m[2] ? +m[2] : size - 1;
    res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${a}-${b}/${size}`, 'Accept-Ranges': 'bytes', 'Content-Length': b - a + 1 });
    return fs.createReadStream(file, { start: a, end: b }).pipe(res);
  }
  res.writeHead(200, { 'Content-Type': type, 'Content-Length': size, 'Accept-Ranges': 'bytes' });
  fs.createReadStream(file).pipe(res);
});

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const url = `http://127.0.0.1:${server.address().port}/motion/${scene}/index.html?render&${params}`;
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('Erreur dans la page :', e.message));
  await page.goto(url);
  await page.evaluate(() => window.ready);
  const dur = await page.evaluate(() => window.DURATION);
  const frames = Math.round(dur * FPS);
  fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  // Bande-son : motion/<scène>/score.js si elle existe, sinon une piste muette (exigée par TikTok et Reels).
  const scoreJs = path.join(root, 'motion', scene, 'score.js');
  let audio = ['-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo'];
  if (fs.existsSync(scoreJs)) { const wav = path.resolve(out).replace(/\.mp4$/, '') + '.wav'; require(scoreJs)(wav, dur); audio = ['-i', wav]; }
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
    ...audio,
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-shortest',
    '-c:v', 'libx264', '-profile:v', 'high', '-crf', '18', '-pix_fmt', 'yuv420p',
    '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', path.resolve(out)], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < frames; i++) {
    await page.evaluate(t => window.seek(t), i / FPS);
    const png = await page.screenshot({ type: 'png' });
    if (!ff.stdin.write(png)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 60 === 0) process.stdout.write(`image ${i}/${frames}\r`);
  }
  ff.stdin.end();
  await new Promise((res, rej) => ff.on('close', c => (c ? rej(new Error('ffmpeg ' + c)) : res())));
  await browser.close(); server.close();
  console.log(`\n${frames} images, ${dur} s → ${out}`);
})().catch(e => { console.error(e); process.exit(1); });
