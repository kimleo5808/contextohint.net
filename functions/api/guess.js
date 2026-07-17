// Cloudflare Pages Function: CORS proxy for the Contexto similarity API.
// GET /api/guess?game=1398&word=desktop  ->  {distance, lemma, word}
export async function onRequestGet({ request }) {
  const url = new URL(request.url);
  const game = url.searchParams.get('game');
  const word = (url.searchParams.get('word') || '').trim().toLowerCase();

  if (!/^\d{1,5}$/.test(game || '') || !/^[a-z][a-z-]{0,29}$/.test(word)) {
    return json({ error: 'invalid parameters' }, 400);
  }

  const upstream = `https://api.contexto.me/machado/en/game/${game}/${encodeURIComponent(word)}`;
  const res = await fetch(upstream, {
    headers: { 'user-agent': 'Mozilla/5.0 (contextohint.net word tester)' },
    cf: { cacheTtl: 86400, cacheEverything: true },
  });

  if (!res.ok) return json({ error: 'word not found' }, res.status === 404 ? 404 : 502);
  const data = await res.json();
  return json(data, 200, 86400);
}

function json(obj, status = 200, maxAge = 0) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'content-type': 'application/json',
      'access-control-allow-origin': '*',
      ...(maxAge ? { 'cache-control': `public, max-age=${maxAge}` } : {}),
    },
  });
}
