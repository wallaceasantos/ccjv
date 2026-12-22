/**
 * Gera os ícones do PWA (favicon, apple-touch-icon e ícones de instalação)
 * a partir do logo oficial da igreja (public/images/church-logo.jpg).
 *
 * Uso: node scripts/generate-church-logo-icons.mjs
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(__dirname, '..', 'public', 'images', 'church-logo.jpg');
const OUT = path.resolve(__dirname, '..', 'public');

// Cor de fundo dos ícones "maskable" (zona segura) — azul da marca #4293F0
const BG = { r: 66, g: 147, b: 240, alpha: 1 };

await mkdir(OUT, { recursive: true });

// 1. Ícones "any" (logo preenche todo o quadrado)
for (const size of [192, 512]) {
  await sharp(SRC)
    .resize(size, size, { fit: 'cover', position: 'centre' })
    .png()
    .toFile(path.join(OUT, `pwa-${size}x${size}.png`));
  console.log('Gerado: pwa-' + size + 'x' + size + '.png');
}

// 2. Ícones "maskable" (logo na zona segura ~80%, fundo azul)
for (const size of [192, 512]) {
  const pad = Math.round(size * 0.1);
  const inner = size - pad * 2;
  await sharp(SRC)
    .resize(inner, inner, { fit: 'cover', position: 'centre' })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: BG })
    .png()
    .toFile(path.join(OUT, `pwa-maskable-${size}x${size}.png`));
  console.log('Gerado: pwa-maskable-' + size + 'x' + size + '.png');
}

// 3. apple-touch-icon (180x180, iOS)
await sharp(SRC)
  .resize(180, 180, { fit: 'cover', position: 'centre' })
  .png()
  .toFile(path.join(OUT, 'apple-touch-icon.png'));
console.log('Gerado: apple-touch-icon.png');

// 4. favicon (48x48, aba do navegador)
await sharp(SRC)
  .resize(48, 48, { fit: 'cover', position: 'centre' })
  .png()
  .toFile(path.join(OUT, 'favicon.png'));
console.log('Gerado: favicon.png');

console.log('\nÍcones gerados a partir de church-logo.jpg em public/');
