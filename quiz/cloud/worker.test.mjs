import assert from "node:assert/strict";
import test from "node:test";

import worker, {handleRequest} from "./worker.mjs";
import {createOAuthState, readOAuthState} from "../assets/cloud-core.js";

const env = {
  GITHUB_CLIENT_ID: "cid-test",
  GITHUB_CLIENT_SECRET: "secret-test",
  APP_URL: "https://wat-sons.github.io/quiz/"
};
const workerBase = "https://study-archive-auth.example.workers.dev";

test("worker exposes a health route and the default export handles requests", async () => {
  const response = await worker.fetch(new Request(workerBase + "/health"), env, {fetch: async () => { throw new Error("offline"); }});
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {ok: true});
});

test("login builds a GitHub authorization redirect with the requested safe scope", async () => {
  const state = createOAuthState("nonce-1", "/quiz/network/");
  const response = await handleRequest(new Request(workerBase + "/login?scope=gist&state=" + encodeURIComponent(state)), env);
  assert.equal(response.status, 302);
  const target = new URL(response.headers.get("location"));
  assert.equal(target.origin + target.pathname, "https://github.com/login/oauth/authorize");
  assert.equal(target.searchParams.get("client_id"), "cid-test");
  assert.equal(target.searchParams.get("redirect_uri"), workerBase + "/callback");
  assert.equal(target.searchParams.get("scope"), "gist");
  assert.equal(target.searchParams.get("state"), state);
  assert.equal(target.searchParams.get("allow_signup"), "true");

  const repo = await handleRequest(new Request(workerBase + "/login?scope=gist%20repo&state=" + encodeURIComponent(state)), env);
  assert.equal(new URL(repo.headers.get("location")).searchParams.get("scope"), "gist repo");

  const injection = await handleRequest(new Request(workerBase + "/login?scope=admin%3Aorg&state=" + encodeURIComponent(state)), env);
  assert.equal(new URL(injection.headers.get("location")).searchParams.get("scope"), "gist");
});

test("login rejects missing or malformed state instead of accepting an arbitrary callback", async () => {
  const missing = await handleRequest(new Request(workerBase + "/login"), env);
  assert.equal(missing.status, 400);
  const malformed = await handleRequest(new Request(workerBase + "/login?state=bad"), env);
  assert.equal(malformed.status, 400);
});

test("callback exchanges the code server-side and returns the token only in the URL fragment", async () => {
  const state = createOAuthState("nonce-2", "/quiz/network/?local=abc");
  let tokenCall = null;
  const fakeFetch = async (url, init) => {
    tokenCall = {url, init};
    return new Response(JSON.stringify({access_token: "gho_test_token", scope: "gist"}), {
      status: 200, headers: {"content-type": "application/json"}
    });
  };
  const response = await handleRequest(
    new Request(workerBase + "/callback?code=abc123&state=" + encodeURIComponent(state)), env, {fetch: fakeFetch}
  );
  assert.equal(response.status, 302);
  assert.equal(true, tokenCall.url.startsWith("https://github.com/login/oauth/access_token"));
  const posted = new URLSearchParams(tokenCall.init.body);
  assert.equal(posted.get("client_id"), "cid-test");
  assert.equal(posted.get("client_secret"), "secret-test");
  assert.equal(posted.get("code"), "abc123");
  assert.equal(posted.get("redirect_uri"), workerBase + "/callback");

  const location = new URL(response.headers.get("location"));
  assert.equal(location.origin + location.pathname + location.search, "https://wat-sons.github.io/quiz/network/?local=abc");
  assert.equal(location.searchParams.get("cloud-access-token"), null);
  assert.ok(location.hash.startsWith("#cloud-auth="));
  const payload = JSON.parse(decodeURIComponent(location.hash.slice("#cloud-auth=".length)));
  assert.deepEqual(payload, {token: "gho_test_token", scope: "gist", state});
  assert.equal(readOAuthState(payload.state).returnTo, "/quiz/network/?local=abc");
});

test("callback falls back to the app root for return paths outside this quiz", async () => {
  const state = createOAuthState("nonce-3", "/other/project/");
  const response = await handleRequest(
    new Request(workerBase + "/callback?code=x&state=" + encodeURIComponent(state)), env,
    {fetch: async () => new Response(JSON.stringify({access_token: "tok", scope: "gist"}), {headers: {"content-type": "application/json"}})}
  );
  const location = new URL(response.headers.get("location"));
  assert.equal(location.origin + location.pathname, "https://wat-sons.github.io/quiz/");
  assert.ok(location.hash.startsWith("#cloud-auth="));
});

test("callback reports an OAuth denial without trying to exchange a missing code", async () => {
  const state = createOAuthState("nonce-4", "/quiz/");
  let called = false;
  const response = await handleRequest(
    new Request(workerBase + "/callback?error=access_denied&state=" + encodeURIComponent(state)), env,
    {fetch: async () => { called = true; return new Response("{}"); }}
  );
  assert.equal(called, false);
  assert.equal(response.status, 302);
  const location = new URL(response.headers.get("location"));
  assert.equal(location.origin + location.pathname, "https://wat-sons.github.io/quiz/");
  assert.equal(location.hash, "#cloud-error=access_denied");
});

test("an unsuccessful token exchange is reported as an error, not a token", async () => {
  const state = createOAuthState("nonce-5", "/quiz/");
  const response = await handleRequest(
    new Request(workerBase + "/callback?code=bad&state=" + encodeURIComponent(state)), env,
    {fetch: async () => new Response(JSON.stringify({error: "bad_verification_code"}), {headers: {"content-type": "application/json"}})}
  );
  assert.equal(response.status, 302);
  const location = new URL(response.headers.get("location"));
  assert.equal(location.hash, "#cloud-error=bad_verification_code");
  assert.equal(location.hash.includes("token"), false);
});

test("callback refuses malformed state even when the code is present", async () => {
  const response = await handleRequest(
    new Request(workerBase + "/callback?code=abc&state=bad"), env,
    {fetch: async () => { throw new Error("must not exchange"); }}
  );
  assert.equal(response.status, 400);
});
