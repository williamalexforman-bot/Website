// Runs Sabbath Scores on Cloudflare. The page is built into the Worker; scores use the same code as Netlify.
import scores from "./netlify/functions/scores.mjs";
import page from "../public/sabbath/index.html";
export default {
  fetch(req) {
    const { pathname } = new URL(req.url);
    if (pathname === "/api/scores") return scores(req);
    if (pathname !== "/" && pathname !== "/index.html") return new Response("Not found", { status: 404 });
    return new Response(page, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache" } });
  },
};
