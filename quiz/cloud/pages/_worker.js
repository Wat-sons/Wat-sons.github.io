// Cloudflare Pages Functions entry point. `pages.dev` is reachable from the
// author's network, unlike the blocked workers.dev hostname. The OAuth logic
// stays in ../worker.mjs; this wrapper only supplies public defaults for the
// Pages direct-upload deployment.
import worker from "../worker.mjs";

const PUBLIC_DEFAULTS = {
  GITHUB_CLIENT_ID: "Ov23lisPy2hxlOPtxjnZ",
  APP_URL: "https://wat-sons.github.io/quiz/"
};

export default {
  fetch(request, env, ctx) {
    return worker.fetch(request, {...PUBLIC_DEFAULTS, ...env}, ctx);
  }
};
