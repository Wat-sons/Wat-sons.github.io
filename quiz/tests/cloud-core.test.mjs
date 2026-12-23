import assert from "node:assert/strict";
import test from "node:test";

import {
  base64UrlEncode,
  base64UrlDecode,
  createOAuthState,
  readOAuthState,
  isSyncedKey,
  snapshotFromLocal,
  mergeSnapshots,
  sameBankData,
  normalizeSnapshot
} from "../assets/cloud-core.js";

function snap(banks = {}, updatedAt = 1) {
  return {version: 1, updatedAt, banks};
}

function linkedQuestions(ids) {
  return ids.map(id => ({q: "导入题 " + id, type: "single", options: ["A", "B"], answer: 0, cat: "导入", explain: "", source: ""}));
}

test("base64url state round-trips Unicode return paths and passes nonce", () => {
  const encoded = createOAuthState("n-1", "/quiz/network/?local=abc");
  assert.match(encoded, /^[A-Za-z0-9_-]+$/);
  assert.deepEqual(readOAuthState(encoded), {nonce: "n-1", returnTo: "/quiz/network/?local=abc"});
  assert.equal(base64UrlDecode(base64UrlEncode("计算机 网络")), "计算机 网络");
  assert.equal(readOAuthState("not-json"), null);
});

test("first sync unions answered questions and keeps local answer on a conflict", () => {
  const local = snap({
    bank: {answers: [1, null, 2, null], confirmed: [true, false, true, false], wrongBook: [3], current: 1}
  });
  const remote = snap({
    bank: {answers: [null, 1, 4, 3], confirmed: [false, true, true, true], wrongBook: [1, 3], current: 0}
  });
  const result = mergeSnapshots(null, local, remote, 99);
  assert.deepEqual(result.banks.bank.answers, [1, 1, 2, 3]);
  assert.deepEqual(result.banks.bank.wrongBook, [1, 3]);
  assert.deepEqual(result.banks.bank.confirmed, [true, true, true, true]);
  assert.equal(result.updatedAt, 99);
});

test("three-way merge keeps each device's different progress from the shared base", () => {
  const base = snap({
    bank: {answers: [0, null, null, null], confirmed: [true, false, false, false], wrongBook: [1, 2], current: 0}
  });
  const local = snap({
    bank: {answers: [0, 1, null, null], confirmed: [true, true, false, false], wrongBook: [2], current: 1}
  });
  const remote = snap({
    bank: {answers: [0, null, 2, null], confirmed: [true, false, true, false], wrongBook: [1, 2, 3], current: 2}
  });
  const result = mergeSnapshots(base, local, remote, 2);
  assert.deepEqual(result.banks.bank.answers, [0, 1, 2, null]);
  assert.deepEqual(result.banks.bank.confirmed, [true, true, true, false]);
  assert.deepEqual(result.banks.bank.wrongBook, [2, 3]);
  assert.equal(result.banks.bank.current, 1);
});

test("three-way merge preserves removals and additions and prefers local for a true conflict", () => {
  const base = snap({bank: {answers: [1, null], wrongBook: [1, 2], mode: "practice", current: 0}});
  const local = snap({bank: {answers: [9, null], wrongBook: [2], mode: "exam", current: 1}});
  const remote = snap({bank: {answers: [3, null], wrongBook: [1, 2, 3], mode: "practice", current: 2}});
  const result = mergeSnapshots(base, local, remote, 3);
  assert.deepEqual(result.banks.bank.answers, [9, null]);
  assert.deepEqual(result.banks.bank.wrongBook, [2, 3]);
  assert.equal(result.banks.bank.mode, "exam");
  assert.equal(result.banks.bank.current, 1);
});

test("imported questions are unioned and deletions are propagated with a base snapshot", () => {
  const b = linkedQuestions([1, 2]);
  const base = snap({bank: {importedQuestions: b, answers: []}});
  const local = snap({bank: {importedQuestions: linkedQuestions([1]), answers: []}});
  const remote = snap({bank: {importedQuestions: linkedQuestions([1, 2, 3]), answers: []}});
  const result = mergeSnapshots(base, local, remote, 4);
  assert.deepEqual(result.banks.bank.importedQuestions.map(q => q.q), ["导入题 1", "导入题 3"]);
});

test("whole banks added or removed on one side are handled and unrelated config keys survive", () => {
  const base = snap({gone: {answers: [1]}, keep: {answers: [1]}});
  const local = snap({keep: {answers: [1]}});
  const remote = snap({gone: {answers: [1]}, keep: {answers: [1]}, added: {answers: [2]}});
  const result = mergeSnapshots(base, local, remote, 5);
  assert.deepEqual(Object.keys(result.banks).sort(), ["added", "keep"]);
  assert.deepEqual(result.banks.keep.answers, [1]);
});

test("snapshot collection only includes built-in and local-bank storage keys and parses JSON", () => {
  const data = new Map([
    ["blockchain_mcq_100_v1", JSON.stringify({answers: [1], wrongBook: []})],
    ["study_archive:bank:v1:abc", JSON.stringify({title: "本地题库", questions: []})],
    ["study_archive:progress:v1:abc", JSON.stringify({answers: [null]})],
    ["study_archive.cloud.auth.v1", JSON.stringify({token: "x"})],
    ["unrelated", "x"]
  ]);
  const storage = {length: data.size, key: i => [...data.keys()][i], getItem: k => data.get(k) ?? null};
  const snapshot = snapshotFromLocal(storage, ["blockchain_mcq_100_v1"], 77);
  assert.deepEqual(Object.keys(snapshot.banks).sort(), [
    "blockchain_mcq_100_v1", "study_archive:bank:v1:abc", "study_archive:progress:v1:abc"
  ]);
  assert.equal(isSyncedKey("blockchain_mcq_100_v1", ["blockchain_mcq_100_v1"]), true);
  assert.equal(isSyncedKey("study_archive.cloud.auth.v1", ["blockchain_mcq_100_v1"]), false);
  assert.equal(snapshot.updatedAt, 77);
});

test("normalization rejects malformed snapshots and sameBankData ignores timestamps", () => {
  assert.deepEqual(normalizeSnapshot(null), snap({}, 0));
  assert.deepEqual(normalizeSnapshot({banks: "wrong"}), snap({}, 0));
  assert.deepEqual(normalizeSnapshot({version: 1, updatedAt: 4, banks: {a: {x: 1}}}), snap({a: {x: 1}}, 4));
  assert.equal(sameBankData(snap({a: {x: 1}}, 1), snap({a: {x: 1}}, 99)), true);
  assert.equal(sameBankData(snap({a: {x: 1}}, 1), snap({a: {x: 2}}, 1)), false);
});
