/**
 * Gera os ícones do PWA (PNG) a partir de um SVG vetorial.
 * Uso: node scripts/generate-pwa-icons.mjs
 *
 * Cores da marca (src/index.css):
 *  - heavenly-blue: hsl(212 85% 60%) => #4293F0
 *  - golden-accent: hsl(45 95% 65%)  => #FAD051
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, '..', 'public');

// Ícone "any" (cantos arredondados, transparentes nas bordas)
const anySvg = (size) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#4293F0"/>
      <stop offset="100%" stop-color="#1e3a8a"/>
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${Math.round(size * 0.22)}" fill="url(#bg)"/>
  <g fill="#FAD051">
    <rect x="${Math.round(size * 0.42)}" y="${Math.round(size * 0.22)}" width="${Math.round(size * 0.16)}" height="${Math.round(size * 0.56)}" rx="${Math.round(size * 0.035)}"/>
    <rect x="${Math.round(size * 0.25)}" y="${Math.round(size * 0.34)}" width="${Math.round(size * 0.5)}" height="${Math.round(size * 0.16)}" rx="${Math.round(size * 0.035)}"/>
  </g>
</svg>`;

// Ícone "maskable" (fundo full-bleed e cruz dentro da zona segura de ~80%)
const maskableSvg = (size) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#4293F0"/>
      <stop offset="100%" stop-color="#1e3a8a"/>
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" fill="url(#bg)"/>
  <g fill="#FAD051">
    <rect x="${Math.round(size * 0.4)}" y="${Math.round(size * 0.28)}" width="${Math.round(size * 0.2)}" height="${Math.round(size * 0.44)}" rx="${Math.round(size * 0.04)}"/>
    <rect x="${Math.round(size * 0.28)}" y="${Math.round(size * 0.38)}" width="${Math.round(size * 0.44)}" height="${Math.round(size * 0.2)}" rx="${Math.round(size * 0.04)}"/>
  </g>
</svg>`;

const targets = [
  { name: 'pwa-192x192.png', size: 192, svg: anySvg },
  { name: 'pwa-512x512.png', size: 512, svg: anySvg },
  { name: 'pwa-maskable-192x192.png', size: 192, svg: maskableSvg },
  { name: 'pwa-maskable-512x512.png', size: 512, svg: maskableSvg },
  { name: 'apple-touch-icon.png', size: 180, svg: anySvg },
];

await mkdir(OUT, { recursive: true });

for (const t of targets) {
  const buffer = Buffer.from(t.svg(t.size));
  await sharp(buffer).resize(t.size, t.size).png().toFile(path.join(OUT, t.name));
  console.log('Gerado:', t.name);
}

console.log('Ícones PWA gerados em public/');
