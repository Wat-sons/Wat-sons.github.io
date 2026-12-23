import assert from "node:assert/strict";
import test from "node:test";

import {GitHubError, RepositoryStore, GistStore} from "../assets/cloud-api.js";

const snapshot = {version: 1, updatedAt: 123, banks: {main: {answers: [1, null], wrongBook: [2]}}};
const b64 = value => Buffer.from(value, "utf8").toString("base64");
const jsonResponse = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: {"content-type": "application/json"}
});

test("GistStore creates a secret gist once and PATCHes it afterwards", async () => {
  const calls = [];
  const fakeFetch = async (url, init = {}) => {
    calls.push({url: String(url), method: init.method || "GET", body: init.body ? JSON.parse(init.body) : null});
    if (String(url).includes("/gists?")) return jsonResponse([]);
    if (String(url) === "https://api.github.com/gists" && init.method === "POST") {
      return jsonResponse({id: "gist-1", html_url: "https://gist.github.com/gist-1"}, 201);
    }
    if (String(url) === "https://api.github.com/gists/gist-1" && init.method === "PATCH") {
      return jsonResponse({id: "gist-1"});
    }
    throw new Error("unexpected " + url);
  };
  const store = new GistStore({token: "tok", fetchImpl: fakeFetch, description: "study-archive-quiz-progress-v1", filename: "study-archive-progress.json"});
  assert.equal(await store.save(snapshot), "gist-1");
  const createCall = calls.find(call => call.method === "POST");
  assert.equal(createCall.body.public, false);
  assert.equal(createCall.body.description, "study-archive-quiz-progress-v1");
  assert.deepEqual(JSON.parse(createCall.body.files["study-archive-progress.json"].content), snapshot);
  assert.equal(await store.save(snapshot), "gist-1");
  assert.equal(calls.filter(call => call.method === "PATCH").length, 1);
});

test("GistStore finds an existing sync gist by description and reads its content", async () => {
  const fakeFetch = async (url, init = {}) => {
    if (String(url).includes("/gists?")) {
      return jsonResponse([{id: "other", description: "other", files: {"x.json": {}}}, {
        id: "gist-1", description: "study-archive-quiz-progress-v1",
        files: {"study-archive-progress.json": {content: JSON.stringify(snapshot), truncated: false}}
      }]);
    }
    if (String(url) === "https://api.github.com/gists/gist-1") {
      return jsonResponse({id: "gist-1", files: {"study-archive-progress.json": {content: JSON.stringify(snapshot), truncated: false}}});
    }
    throw new Error("unexpected " + url);
  };
  const store = new GistStore({token: "tok", fetchImpl: fakeFetch, description: "study-archive-quiz-progress-v1", filename: "study-archive-progress.json"});
  assert.deepEqual(await store.load(), snapshot);
  assert.equal(store.gistId, "gist-1");
});

test("RepositoryStore creates a private repo, writes its file and reads it back", async () => {
  const calls = [];
  let stored = null;
  let sha = null;
  const fakeFetch = async (url, init = {}) => {
    const u = String(url);
    const method = init.method || "GET";
    calls.push({url: u, method, body: init.body ? JSON.parse(init.body) : null});
    if (u === "https://api.github.com/repos/octocat/study-archive-quiz-save" && method === "GET") {
      return jsonResponse({message: "Not Found"}, 404);
    }
    if (u === "https://api.github.com/user/repos" && method === "POST") {
      return jsonResponse({name: "study-archive-quiz-save", private: true, default_branch: "main", owner: {login: "octocat"}}, 201);
    }
    if (u.endsWith("/contents/study-archive-progress.json") && method === "GET") {
      if (stored === null) return jsonResponse({message: "Not Found"}, 404);
      return jsonResponse({content: b64(stored), sha, encoding: "base64"});
    }
    if (u.endsWith("/contents/study-archive-progress.json") && method === "PUT") {
      const body = JSON.parse(init.body);
      assert.equal(body.sha ?? null, sha);
      stored = Buffer.from(body.content, "base64").toString("utf8");
      sha = "sha-2";
      return jsonResponse({content: {sha}, commit: {sha: "commit-1"}}, 200);
    }
    throw new Error("unexpected " + method + " " + u);
  };
  const store = new RepositoryStore({
    token: "tok", fetchImpl: fakeFetch, owner: "octocat",
    repoName: "study-archive-quiz-save", filename: "study-archive-progress.json"
  });
  assert.equal(await store.load(), null);
  const createCall = calls.find(call => call.url === "https://api.github.com/user/repos");
  assert.deepEqual(createCall.body, {
    name: "study-archive-quiz-save", description: "刷题小站云端存档（私有）", private: true, auto_init: true
  });
  assert.equal(await store.save(snapshot), "sha-2");
  assert.deepEqual(JSON.parse(stored), snapshot);
  assert.deepEqual(await store.load(), snapshot);
  assert.equal(calls.filter(call => call.method === "PUT").length, 1);
});

test("a 401 from GitHub is surfaced with its HTTP status", async () => {
  const store = new GistStore({
    token: "bad", description: "x", filename: "y.json",
    fetchImpl: async () => jsonResponse({message: "Bad credentials"}, 401)
  });
  await assert.rejects(() => store.load(), error => {
    assert.ok(error instanceof GitHubError);
    assert.equal(error.status, 401);
    return true;
  });
});
