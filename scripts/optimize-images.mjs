/**
 * Otimiza as imagens de public/images.
 * - JPEG: redimensiona (máx. 1600px) e recompacta (mozjpeg, quality 80).
 * - PNG: converte para WebP (quality 82, preserva transparência) e remove o .png.
 * Ignora leader*.jpg (já otimizados) e church-logo (logo).
 * Uso: node scripts/optimize-images.mjs
 */
import sharp from 'sharp';
import { readdirSync, statSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ASSETS = path.resolve(__dirname, '..', 'public', 'images');

const MAX = 1600;
const EXCLUIR = /^leader.*\.jpg$|^church-logo\./i;

const files = readdirSync(ASSETS).filter((f) => /\.(jpg|jpeg|png)$/i.test(f) && !EXCLUIR.test(f));

const fmt = (n) => (n / 1024).toFixed(1) + ' KB';

let totalAntes = 0;
let totalDepois = 0;
const convertidos = [];

for (const file of files) {
  const input = path.join(ASSETS, file);
  try {
    const before = statSync(input).size;
    totalAntes += before;

    const meta = await sharp(input).metadata();
    const isPng = /\.png$/i.test(file);

    let pipeline = sharp(input).resize({
      width: MAX,
      height: MAX,
      fit: 'inside',
      withoutEnlargement: true,
    });

    pipeline = isPng
      ? pipeline.webp({ quality: 82 })
      : pipeline.jpeg({ quality: 80, mozjpeg: true, progressive: true });

    const buffer = await pipeline.toBuffer();

    const outputFile = isPng ? input.replace(/\.png$/i, '.webp') : input;
    if (isPng) convertidos.push(file);

    const tmp = outputFile + '.tmp';
    writeFileSync(tmp, buffer);
    try {
      renameSync(tmp, outputFile);
    } catch {
      writeFileSync(outputFile, buffer);
      unlinkSync(tmp);
    }

    if (isPng) unlinkSync(input);

    const after = statSync(outputFile).size;
    totalDepois += after;

    console.log(`${file} -> ${path.basename(outputFile)} | ${meta.width}x${meta.height} | ${fmt(before)} -> ${fmt(after)}`);
  } catch (e) {
    console.error(`Falha em ${file}:`, e.message);
  }
}

console.log('---');
console.log(`Total: ${fmt(totalAntes)} -> ${fmt(totalDepois)} (${((1 - totalDepois / totalAntes) * 100).toFixed(1)}% menor)`);
if (convertidos.length) {
  console.log('Convertidos de PNG para WebP (atualizar imports):', convertidos.join(', '));
}
