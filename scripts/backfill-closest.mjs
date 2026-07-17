// Backfill top-5 closest words for every historical game -> src/data/closest.json
// Usage: node scripts/backfill-closest.mjs [--top 5]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DATA = join(ROOT, 'src', 'data');
const OUT = join(DATA, 'closest.json');
const API = 'https://api.contexto.me/machado/en';
const UA = { 'user-agent': 'Mozilla/5.0 (contextohint.net archive builder)' };

const args = process.argv.slice(2);
const topIdx = args.indexOf('--top');
const TOP = topIdx >= 0 ? Number(args[topIdx + 1]) : 5;

const answers = JSON.parse(readFileSync(join(DATA, 'answers.json'), 'utf8'));
const existing = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : {};

async function tip(n, d, attempt = 0) {
  try {
    const res = await fetch(`${API}/tip/${n}/${d}`, { headers: UA });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()).word;
  } catch (e) {
    if (attempt < 3) {
      await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
      return tip(n, d, attempt + 1);
    }
    return null;
  }
}

async function fetchGame(n) {
  const words = [];
  for (let d = 1; d <= TOP; d++) {
    const w = await tip(n, d);
    if (w) words.push(w);
  }
  return words;
}

async function main() {
  const ids = Object.keys(answers)
    .map(Number)
    .filter((n) => !existing[n] || existing[n].length < TOP)
    .sort((a, b) => b - a); // newest first: most-visited pages get data soonest

  console.log(`Fetching top-${TOP} closest words for ${ids.length} games…`);
  const CONCURRENCY = 6;
  let done = 0;
  for (let i = 0; i < ids.length; i += CONCURRENCY) {
    const batch = ids.slice(i, i + CONCURRENCY);
    const results = await Promise.all(batch.map(async (n) => [n, await fetchGame(n)]));
    for (const [n, words] of results) {
      if (words.length) existing[n] = words;
    }
    done += batch.length;
    if (done % 60 < CONCURRENCY) {
      console.log(`  ${done}/${ids.length}`);
      writeFileSync(OUT, JSON.stringify(existing));
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  writeFileSync(OUT, JSON.stringify(existing));
  console.log(`Done. ${Object.keys(existing).length} games in closest.json`);
}

main();
