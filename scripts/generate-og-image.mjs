// Genera public/og/boleon.jpg (1200×630): l'immagine di anteprima che compare
// quando si condivide un link del sito (WhatsApp, Facebook, LinkedIn, AI…) per
// le pagine che non ne hanno una propria (home, galleria, artista, FAQ…).
// Opera + nome disegnato (src/lib/wordmark.ts) + dicitura in piccolo.
// Run: node scripts/generate-og-image.mjs [percorso-opera]
import { readFile, mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const root = new URL('../', import.meta.url);
const artwork = process.argv[2] ?? 'src/assets/artworks/sea-drop/cover.jpg';
const W = 1200;
const H = 630;
const PAPER = '#f4f0e8';
const INK = '#2a2622';

// Il nome disegnato: si legge il tracciato dal file generato da generate-wordmark.py
const wordmarkTs = await readFile(new URL('src/lib/wordmark.ts', root), 'utf8');
const viewBox = wordmarkTs.match(/viewBox: '([^']+)'/)[1];
const path = JSON.parse(wordmarkTs.match(/path: ("(?:[^"\\]|\\.)*")/)[1]);
const [, , vbW, vbH] = viewBox.split(' ').map(Number);

// Opera a sinistra, a tutta altezza
const art = await sharp(new URL(artwork, root).pathname)
  .resize({ height: H, width: 520, fit: 'cover' })
  .toBuffer();

// Testo a destra: nome disegnato + una riga descrittiva
const textW = 560;
const markW = 470;
const markH = Math.round((markW * vbH) / vbW);
const textSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${textW}" height="${H}">
  <svg x="${(textW - markW) / 2}" y="${Math.round(H / 2 - markH / 2 - 40)}" width="${markW}" height="${markH}" viewBox="${viewBox}">
    <path d="${path}" fill="${INK}"/>
  </svg>
  <text x="${textW / 2}" y="${Math.round(H / 2 + markH / 2 + 30)}" text-anchor="middle"
    font-family="Inter, DejaVu Sans, sans-serif" font-size="25" letter-spacing="4" fill="${INK}" fill-opacity="0.75">ABSTRACT WATERCOLORS · ITALY</text>
  <text x="${textW / 2}" y="${Math.round(H / 2 + markH / 2 + 72)}" text-anchor="middle"
    font-family="Inter, DejaVu Sans, sans-serif" font-size="23" letter-spacing="2" fill="#8f2b45">boleon.it</text>
</svg>`;

await mkdir(new URL('public/og/', root), { recursive: true });
await sharp({ create: { width: W, height: H, channels: 3, background: PAPER } })
  .composite([
    { input: art, left: 0, top: 0 },
    { input: Buffer.from(textSvg), left: 600, top: 0 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(new URL('public/og/boleon.jpg', root).pathname);

console.log('public/og/boleon.jpg generata');
