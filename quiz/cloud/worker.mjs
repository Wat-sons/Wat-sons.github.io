// Study Archive OAuth relay for GitHub Pages.
//
// The static site cannot keep an OAuth client secret or exchange a code by
// itself. This Cloudflare Worker only swaps a one-time GitHub code for a user
// token, then sends the user straight back to the quiz page. It never stores
// user profiles, tokens or progress.
//
// Routes:
//   GET /login?state=<base64url-json>&scope=gist|repo
//   GET /callback?code=...&state=...
//   GET /health
//
// Environment:
//   GITHUB_CLIENT_ID      (plain var, public)
//   GITHUB_CLIENT_SECRET  (secret; set with `wrangler secret put`)
//   APP_URL               (plain var; https://wat-sons.github.io/quiz/)

import {readOAuthState} from "../assets/cloud-core.js";

const AUTHORIZE_URL = "https://github.com/login/oauth/authorize";
const TOKEN_URL = "https://github.com/login/oauth/access_token";
const DEFAULT_APP_URL = "https://wat-sons.github.io/quiz/";

function json(value, status = 200, extra = {}) {
  return new Response(JSON.stringify(value), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extra
    }
  });
}

function redirect(location) {
  return new Response(null, {
    status: 302,
    headers: {
      location,
      "cache-control": "no-store",
      "referrer-policy": "no-referrer"
    }
  });
}

function appUrl(env) {
  try {
    return new URL(env.APP_URL || DEFAULT_APP_URL);
  } catch {
    return new URL(DEFAULT_APP_URL);
  }
}

function returnTarget(env, stateParam) {
  const app = appUrl(env);
  const parsed = readOAuthState(stateParam);
  if (!parsed) return {parsed: null, url: new URL(app.href)};
  try {
    const target = new URL(parsed.returnTo, app.origin);
    if (target.origin !== app.origin || !target.pathname.startsWith(app.pathname)) {
      return {parsed, url: new URL(app.href)};
    }
    return {parsed, url: target};
  } catch {
    return {parsed, url: new URL(app.href)};
  }
}

function withFragment(target, name, value) {
  const base = target.href.split("#")[0];
  return base + "#" + name + "=" + encodeURIComponent(value);
}

function errorRedirect(env, stateParam, code) {
  const target = returnTarget(env, stateParam).url;
  return redirect(withFragment(target, "cloud-error", code || "oauth_failed"));
}

function normalizeScope(requested) {
  return requested === "repo" || requested === "gist repo" ? "gist repo" : "gist";
}

export async function handleRequest(request, env, deps = {}) {
  const fetchImpl = deps.fetch || globalThis.fetch;
  const url = new URL(request.url);

  if (request.method !== "GET") return json({error: "method_not_allowed"}, 405);

  if (url.pathname === "/health") return json({ok: true});

  if (url.pathname === "/login") {
    if (!env.GITHUB_CLIENT_ID) return json({error: "missing_client_id"}, 500);
    const stateParam = url.searchParams.get("state") || "";
    if (!readOAuthState(stateParam)) return json({error: "invalid_state"}, 400);

    const callback = new URL("/callback", url).href;
    const authorize = new URL(AUTHORIZE_URL);
    authorize.searchParams.set("client_id", env.GITHUB_CLIENT_ID);
    authorize.searchParams.set("redirect_uri", callback);
    authorize.searchParams.set("scope", normalizeScope(url.searchParams.get("scope")));
    authorize.searchParams.set("state", stateParam);
    authorize.searchParams.set("allow_signup", "true");
    return redirect(authorize.href);
  }

  if (url.pathname === "/callback") {
    if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
      return json({error: "oauth_not_configured"}, 500);
    }
    const stateParam = url.searchParams.get("state") || "";
    if (!readOAuthState(stateParam)) return json({error: "invalid_state"}, 400);

    const githubError = url.searchParams.get("error");
    if (githubError) return errorRedirect(env, stateParam, githubError);
    const code = url.searchParams.get("code") || "";
    if (!code) return errorRedirect(env, stateParam, "missing_code");

    const callback = new URL("/callback", url).href;
    const tokenBody = new URLSearchParams({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: callback
    });

    let data;
    try {
      const tokenResponse = await fetchImpl(TOKEN_URL, {
        method: "POST",
        headers: {
          accept: "application/json",
          "content-type": "application/x-www-form-urlencoded",
          "user-agent": "study-archive-oauth-relay/1.0"
        },
        body: tokenBody.toString()
      });
      data = await tokenResponse.json();
    } catch {
      return errorRedirect(env, stateParam, "token_exchange_failed");
    }
    if (!data || !data.access_token) {
      return errorRedirect(env, stateParam, data?.error || "token_exchange_failed");
    }

    const target = returnTarget(env, stateParam).url;
    const payload = {
      token: data.access_token,
      scope: data.scope || "",
      state: stateParam
    };
    return redirect(withFragment(target, "cloud-auth", JSON.stringify(payload)));
  }

  return json({name: "Study Archive OAuth relay", endpoints: ["/login", "/callback", "/health"]});
}

export default {
  fetch(request, env, ctx) {
    return handleRequest(request, env);
  }
};
