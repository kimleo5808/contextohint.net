// Backfill all historical Contexto answers (#0 .. today) into src/data/answers.json
// Usage: node scripts/backfill.mjs [--from N] [--to N]
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src', 'data', 'answers.json');
const API = 'https://api.contexto.me/machado/en';

// Game #0 was 2022-09-18; game number = days since epoch date (UTC)
const EPOCH = Date.UTC(2022, 8, 18);
export const todayGameNumber = () =>
  Math.floor((Date.now() - EPOCH) / 86400000);

const dateForGame = (n) => {
  const d = new Date(EPOCH + n * 86400000);
  return d.toISOString().slice(0, 10);
};

const args = process.argv.slice(2);
const argVal = (flag) => {
  const i = args.indexOf(flag);
  return i >= 0 ? Number(args[i + 1]) : undefined;
};

async function fetchAnswer(n, attempt = 0) {
  try {
    const res = await fetch(`${API}/giveup/${n}`, {
      headers: { 'user-agent': 'Mozilla/5.0 (contextohint.net archive builder)' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const j = await res.json();
    return { n, word: j.word, lemma: j.lemma, date: dateForGame(n) };
  } catch (e) {
    if (attempt < 3) {
      await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
      return fetchAnswer(n, attempt + 1);
    }
    console.error(`  #${n} failed: ${e.message}`);
    return null;
  }
}

async function main() {
  const existing = existsSync(OUT)
    ? JSON.parse(readFileSync(OUT, 'utf8'))
    : {};
  const from = argVal('--from') ?? 0;
  const to = argVal('--to') ?? todayGameNumber();

  const todo = [];
  for (let n = from; n <= to; n++) if (!existing[n]) todo.push(n);
  console.log(`Backfilling ${todo.length} games (#${from}–#${to})…`);

  const CONCURRENCY = 8;
  let done = 0;
  for (let i = 0; i < todo.length; i += CONCURRENCY) {
    const batch = todo.slice(i, i + CONCURRENCY);
    const results = await Promise.all(batch.map((n) => fetchAnswer(n)));
    for (const r of results) {
      if (r) existing[r.n] = { word: r.word, lemma: r.lemma, date: r.date };
    }
    done += batch.length;
    if (done % 80 < CONCURRENCY) {
      console.log(`  ${done}/${todo.length}`);
      mkdirSync(dirname(OUT), { recursive: true });
      writeFileSync(OUT, JSON.stringify(existing));
    }
    await new Promise((r) => setTimeout(r, 250));
  }

  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, JSON.stringify(existing));
  const count = Object.keys(existing).length;
  console.log(`Done. ${count} answers in ${OUT}`);
}

main();
