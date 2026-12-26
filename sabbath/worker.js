// Runs Sabbath Scores on Cloudflare: the page comes from ../public/sabbath, scores from the same code as Netlify.
import scores from "./netlify/functions/scores.mjs";
export default {
  fetch: (req, env) => new URL(req.url).pathname === "/api/scores" ? scores(req) : env.ASSETS.fetch(req),
};
