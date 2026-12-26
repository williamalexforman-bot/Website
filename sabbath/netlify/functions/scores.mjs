// Fetches ESPN's public score feed for the Sabbath Scores page, for browsers that can't reach it directly.
// Only the scoreboard and box score addresses the page uses are allowed.
const PATHS = new Set(["baseball/mlb", "basketball/nba", "hockey/nhl", "football/nfl", "football/college-football", "basketball/mens-college-basketball"]);
const RULES = { scoreboard: { dates: /^\d{8}$/, groups: /^\d{1,3}$/, limit: /^\d{1,3}$/ }, summary: { event: /^\d{1,12}$/ } };
const reply = (body, status, cache) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": cache } });

export default async req => {
  const q = new URL(req.url).searchParams, kind = q.get("kind"), rules = Object.hasOwn(RULES, kind) ? RULES[kind] : null;
  if (!rules || !PATHS.has(q.get("path"))) return reply({ error: "Not allowed" }, 400, "no-store");
  const out = new URLSearchParams();
  for (const [k, re] of Object.entries(rules)) if (q.has(k)) { if (!re.test(q.get(k))) return reply({ error: "Not allowed" }, 400, "no-store"); out.set(k, q.get(k)); }
  try {
    const r = await fetch(`https://site.api.espn.com/apis/site/v2/sports/${q.get("path")}/${kind}?${out}`, { signal: AbortSignal.timeout(9000) });
    if (!r.ok) return reply({ error: `ESPN answered ${r.status}` }, 502, "no-store");
    const j = await r.json();
    // The page only needs the box score from a summary, which is otherwise very large.
    return reply(kind === "summary" ? { boxscore: { players: j.boxscore?.players, teams: j.boxscore?.teams } } : { events: j.events }, 200, "public, max-age=0, s-maxage=15");
  } catch { return reply({ error: "ESPN could not be reached" }, 502, "no-store"); }
};
export const config = { path: "/api/scores" };
