// Daily pipeline: fetch today's Contexto answer + closest words,
// generate layered hints, write src/data/today.json and append answers.json.
// Optional: set ANTHROPIC_API_KEY to get LLM-written hints & narrative;
// otherwise a deterministic template generator is used.
// Idempotent: re-running for a puzzle that is already written exits without
// touching the data files, so the safety-retry crons cost nothing and never
// rewrite published hints. Pass --force to regenerate anyway.
// Usage: node scripts/daily-update.mjs [--game N] [--force]
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DATA = join(ROOT, 'src', 'data');
const API = 'https://api.contexto.me/machado/en';
const EPOCH = Date.UTC(2022, 8, 18);

const todayGameNumber = () => Math.floor((Date.now() - EPOCH) / 86400000);
const dateForGame = (n) => new Date(EPOCH + n * 86400000).toISOString().slice(0, 10);

const args = process.argv.slice(2);
const gameArg = args.indexOf('--game');
const N = gameArg >= 0 ? Number(args[gameArg + 1]) : todayGameNumber();
const FORCE = args.includes('--force');

const UA = { 'user-agent': 'Mozilla/5.0 (contextohint.net daily builder)' };

async function getJSON(url, attempt = 0) {
  try {
    const res = await fetch(url, { headers: UA });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (e) {
    if (attempt < 4) {
      await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)));
      return getJSON(url, attempt + 1);
    }
    throw e;
  }
}

function templateHints(word, closest) {
  const upper = word.toUpperCase();
  const themed = closest.slice(2, 5).map((w) => `“${w}”`).join(', ');
  const related = closest.slice(5, 10).map((w) => `“${w}”`).join(', ');
  return {
    h1: `Think about the semantic neighborhood of ${themed}. Today's word lives among them — it names something you interact with in that same world.`,
    h2: `The answer is a single word of ${word.length} letters. It is a common noun you have almost certainly used this week.`,
    h3: `The word starts with the letter “${upper[0]}”.`,
    h4: `Words the AI ranks very close to the answer include ${related}. The answer is the concept that ties them together.`,
    h5: `It begins with “${upper.slice(0, 2)}” and ends with “${upper.slice(-1)}”. Say the closest words out loud — the answer should click.`,
  };
}

function templateNarrative(word, closest) {
  const c = closest;
  return (
    `My first guesses wandered everywhere before the rankings pulled me toward “${c[4] ?? c[0]}” ` +
    `and then “${c[1]}”. Once “${c[0]}” lit up green near the top, the pattern snapped into place — ` +
    `a few guesses later the board went dark green. If you're circling the same territory, ` +
    `the hints below will walk you there one nudge at a time, no spoilers until you ask for them.`
  );
}

function templateWhy(word, closest) {
  return (
    `“${word.toUpperCase()}” sits at the center of a tight semantic cluster — the AI ranks ` +
    `“${closest[0]}” and “${closest[1]}” as its nearest neighbors, so players who found that ` +
    `territory early likely finished fast. The trap is approaching it from a literal or physical ` +
    `direction: the vector space rewards the everyday, functional sense of the word, not its ` +
    `figurative uses. If your guesses hovered in the hundreds, you were probably in a related ` +
    `field but circling the wrong sense.`
  );
}

async function llmGenerate(word, closest, n, date) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return null;
  try {
    const prompt = `You write the daily page for contextohint.net, a Contexto puzzle helper site.
Today's Contexto puzzle is #${n} (${date}). The secret answer is "${word}". The 10 closest words by semantic rank are: ${closest.join(', ')}.

Return strict JSON with keys:
- "h1".."h5": five progressive hints (h1 vaguest: category/theme, h2: length+part of speech, h3: first letter, h4: related words NOT in the top-10 list, h5: nearly-spoiler with first two letters + last letter). Each 1-2 sentences. Never state the answer.
- "narrative": 60-90 word first-person account of solving today's puzzle, mentioning 2-3 wrong directions by name, spoiler-free, warm and specific.
- "why": 80-120 words explaining why "${word}" was easy/hard, what directions misled players, referencing the closest words.
- "difficulty": integer 1-5 (5 = hardest) judged from how guessable the word is.`;
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-5',
        max_tokens: 1500,
        messages: [{ role: 'user', content: prompt }],
      }),
    });
    if (!res.ok) throw new Error(`LLM HTTP ${res.status}`);
    const j = await res.json();
    const text = j.content?.[0]?.text ?? '';
    const match = text.match(/\{[\s\S]*\}/);
    return match ? JSON.parse(match[0]) : null;
  } catch (e) {
    console.error(`LLM generation failed (${e.message}); falling back to templates.`);
    return null;
  }
}

const readJSON = (path, fallback) =>
  existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : fallback;

// True when every data file already holds a complete record for puzzle N.
function alreadyWritten(n) {
  const today = readJSON(join(DATA, 'today.json'), null);
  if (today?.n !== n || !today.word || !today.hints?.h5) return false;
  if (!readJSON(join(DATA, 'answers.json'), {})[n]?.word) return false;
  return (readJSON(join(DATA, 'closest.json'), {})[n] ?? []).length >= 5;
}

async function main() {
  const date = dateForGame(N);

  if (!FORCE && alreadyWritten(N)) {
    console.log(`Contexto #${N} (${date}) is already written — nothing to do.`);
    return;
  }

  console.log(`Building daily data for Contexto #${N} (${date})…`);

  const giveup = await getJSON(`${API}/giveup/${N}`);
  const word = giveup.word;

  const closest = [];
  for (let i = 1; i <= 10; i++) {
    const tip = await getJSON(`${API}/tip/${N}/${i}`);
    closest.push(tip.word);
    await new Promise((r) => setTimeout(r, 200));
  }
  console.log(`Answer: ${word} | closest: ${closest.join(', ')}`);

  const llm = await llmGenerate(word, closest, N, date);
  const hints = llm
    ? { h1: llm.h1, h2: llm.h2, h3: llm.h3, h4: llm.h4, h5: llm.h5 }
    : templateHints(word, closest);

  const today = {
    n: N,
    date,
    word,
    closest,
    hints,
    narrative: llm?.narrative ?? templateNarrative(word, closest),
    why: llm?.why ?? templateWhy(word, closest),
    difficulty: llm?.difficulty ?? 3,
    generatedAt: new Date().toISOString(),
  };

  mkdirSync(DATA, { recursive: true });
  writeFileSync(join(DATA, 'today.json'), JSON.stringify(today, null, 2));

  // append to archive
  const answersPath = join(DATA, 'answers.json');
  const answers = readJSON(answersPath, {});
  answers[N] = { word, lemma: giveup.lemma, date };
  writeFileSync(answersPath, JSON.stringify(answers));

  // top-5 closest words feed the per-game analysis pages
  const closestPath = join(DATA, 'closest.json');
  const closestAll = readJSON(closestPath, {});
  closestAll[N] = closest.slice(0, 5);
  writeFileSync(closestPath, JSON.stringify(closestAll));

  console.log('Wrote src/data/today.json, updated answers.json and closest.json');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
