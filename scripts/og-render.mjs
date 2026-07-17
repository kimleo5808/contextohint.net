// Render public/og-image.svg -> public/og-image.png (OG crawlers don't accept SVG)
// Requires: npm i -D @resvg/resvg-js
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const svg = readFileSync(join(ROOT, 'public', 'og-image.svg'), 'utf8');
const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } });
writeFileSync(join(ROOT, 'public', 'og-image.png'), resvg.render().asPng());
console.log('Rendered public/og-image.png');
