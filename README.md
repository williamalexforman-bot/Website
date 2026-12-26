# California State Roleplay website

Live at https://california-staterp.netlify.app

- `public/` holds the site: one page with the public homepage, the application forms (`#apply-<form>`) and the staff panel.
- `public/sabbath/` is Sabbath Scores, a separate hands-free scoreboard at `/sabbath/`. It is one self-contained file that reads ESPN's public score feed from the browser. Add `?date=YYYYMMDD` to view a past day.
- `sabbath/` runs Sabbath Scores as its own site, live at https://sabbath-scores.californiastaterp.workers.dev (Cloudflare Worker `sabbath-scores`; deploy with `npx wrangler deploy` from that folder). Its `/api/scores` fetches ESPN for browsers that cannot reach it directly.
- `server/core.js` holds the server logic: Discord sign-in, panel data rules, the ER:LC API, Claude and the bot inbox (`POST /api/bot/ingest`).
- `netlify/functions/app.mjs` runs it on Netlify, with data in Netlify Blobs (`server/blobstore.js`).
- `worker/index.js` and `wrangler.toml` run it on Cloudflare instead (optional).
- `DEPLOY.md` explains the setup.
