/**
 * Otimiza as imagens dos líderes (leader*.jpg em public/images).
 * Redimensiona para no máximo 800px e recompacta em JPEG (mozjpeg, quality 82).
 * Uso: node scripts/optimize-leader-images.mjs
 */
import sharp from 'sharp';
import { readdirSync, statSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ASSETS = path.resolve(__dirname, '..', 'public', 'images');

const files = readdirSync(ASSETS).filter((f) => /^leader.*\.jpg$/i.test(f));

const fmt = (n) => (n / 1024 / 1024).toFixed(2) + ' MB';

let totalAntes = 0;
let totalDepois = 0;

for (const file of files) {
  const input = path.join(ASSETS, file);
  const tmp = input + '.tmp';
  try {
    const before = statSync(input).size;
    totalAntes += before;

    const meta = await sharp(input).metadata();

    const buffer = await sharp(input)
      .resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true, progressive: true })
      .toBuffer();

    // Escreve num arquivo temporário e depois substitui o original (atômico)
    writeFileSync(tmp, buffer);
    try {
      renameSync(tmp, input);
    } catch {
      // Fallback: renomeação falhou, copia por cima
      writeFileSync(input, buffer);
      unlinkSync(tmp);
    }

    const after = statSync(input).size;
    totalDepois += after;

    console.log(`${file}: ${meta.width}x${meta.height} | ${fmt(before)} -> ${fmt(after)}`);
  } catch (e) {
    console.error(`Falha ao processar ${file}:`, e.message);
  }
}

console.log('---');
console.log(`Total: ${fmt(totalAntes)} -> ${fmt(totalDepois)} (${((1 - totalDepois / totalAntes) * 100).toFixed(1)}% menor)`);
