// Pure helpers for the optional Study Archive cloud sync.
// This file is an ES module: it is loaded by cloud.js in the browser and by
// node:test during offline verification. It never reads/writes localStorage.

export const CLOUD_VERSION = 1;
export const SYNCED_PREFIXES = ["study_archive:bank:v1:", "study_archive:progress:v1:"];

export function base64UrlEncode(text) {
  const bytes = new TextEncoder().encode(String(text));
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

export function base64UrlDecode(value) {
  const text = String(value).replace(/-/g, "+").replace(/_/g, "/");
  const padded = text + "=".repeat((4 - text.length % 4) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, ch => ch.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function createOAuthState(nonce, returnTo) {
  return base64UrlEncode(JSON.stringify({nonce: String(nonce), returnTo: String(returnTo || "/")}));
}

export function readOAuthState(value) {
  if (typeof value !== "string" || !value) return null;
  try {
    const data = JSON.parse(base64UrlDecode(value));
    if (!data || typeof data.nonce !== "string" || typeof data.returnTo !== "string") return null;
    if (!data.returnTo.startsWith("/") || data.returnTo.startsWith("//")) return null;
    return {nonce: data.nonce, returnTo: data.returnTo};
  } catch {
    return null;
  }
}

export function isSyncedKey(key, builtinKeys = []) {
  if (typeof key !== "string") return false;
  if (SYNCED_PREFIXES.some(prefix => key.startsWith(prefix))) return true;
  return Array.isArray(builtinKeys) ? builtinKeys.includes(key) : builtinKeys instanceof Set && builtinKeys.has(key);
}

export function emptySnapshot() {
  return {version: CLOUD_VERSION, updatedAt: 0, banks: {}};
}

export function normalizeSnapshot(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return emptySnapshot();
  const source = value.banks && typeof value.banks === "object" && !Array.isArray(value.banks) ? value.banks : {};
  const banks = {};
  for (const [key, state] of Object.entries(source)) banks[key] = cloneJson(state);
  return {
    version: CLOUD_VERSION,
    updatedAt: Number.isFinite(value.updatedAt) ? Number(value.updatedAt) : 0,
    banks
  };
}

export function snapshotFromLocal(storage, builtinKeys = [], now = Date.now()) {
  const banks = {};
  const count = Number(storage?.length) || 0;
  for (let i = 0; i < count; i++) {
    const key = storage.key(i);
    if (!isSyncedKey(key, builtinKeys)) continue;
    try {
      const raw = storage.getItem(key);
      if (raw !== null) banks[key] = JSON.parse(raw);
    } catch {
      // A corrupt unrelated entry must not block the rest of the snapshot.
    }
  }
  return {version: CLOUD_VERSION, updatedAt: now, banks};
}

function cloneJson(value) {
  if (value === undefined) return undefined;
  return JSON.parse(JSON.stringify(value));
}

export function stableStringify(value) {
  if (value === undefined) return "undefined";
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) {
    return "[" + value.map(item => item === undefined ? "null" : stableStringify(item)).join(",") + "]";
  }
  const keys = Object.keys(value).sort();
  return "{" + keys.map(key => JSON.stringify(key) + ":" + stableStringify(value[key])).join(",") + "}";
}

function sameValue(a, b) {
  return stableStringify(a) === stableStringify(b);
}

export function sameBankData(a, b) {
  return stableStringify(a?.banks || {}) === stableStringify(b?.banks || {});
}

function hasOwn(object, key) {
  return object != null && Object.prototype.hasOwnProperty.call(object, key);
}

function indexedValue(array, index, fallback) {
  return Array.isArray(array) && index < array.length && array[index] !== undefined ? array[index] : fallback;
}

function mergeIndexedArray(baseArray, localArray, remoteArray, fallback) {
  const length = Math.max(
    Array.isArray(baseArray) ? baseArray.length : 0,
    Array.isArray(localArray) ? localArray.length : 0,
    Array.isArray(remoteArray) ? remoteArray.length : 0
  );
  const result = [];
  for (let i = 0; i < length; i++) {
    const b = indexedValue(baseArray, i, fallback);
    const l = indexedValue(localArray, i, fallback);
    const r = indexedValue(remoteArray, i, fallback);
    let value;
    if (sameValue(l, r)) value = l;
    else if (sameValue(l, b)) value = r;
    else if (sameValue(r, b)) value = l;
    else value = l;
    result.push(cloneJson(value === undefined ? null : value));
  }
  return result;
}

function mergeKeyedArray(baseArray, localArray, remoteArray, keyOf) {
  const maps = [baseArray, localArray, remoteArray].map(list => {
    const map = new Map();
    if (Array.isArray(list)) for (const item of list) map.set(keyOf(item), item);
    return map;
  });
  const [baseMap, localMap, remoteMap] = maps;
  const orderedKeys = [];
  const seen = new Set();
  for (const map of [localMap, remoteMap, baseMap]) {
    for (const key of map.keys()) {
      if (!seen.has(key)) {
        seen.add(key);
        orderedKeys.push(key);
      }
    }
  }
  const result = [];
  for (const key of orderedKeys) {
    const hasBase = baseMap.has(key);
    const hasLocal = localMap.has(key);
    const hasRemote = remoteMap.has(key);
    let include;
    if (hasLocal && hasRemote) include = true;
    else if (hasLocal === hasRemote) include = false;
    else if (hasLocal === hasBase) include = hasRemote;
    else if (hasRemote === hasBase) include = hasLocal;
    else include = hasLocal;
    if (include) result.push(cloneJson(hasLocal ? localMap.get(key) : remoteMap.get(key)));
  }
  return result;
}

function mergeBankState(baseState, localState, remoteState) {
  if (!localState || typeof localState !== "object" || Array.isArray(localState) ||
      !remoteState || typeof remoteState !== "object" || Array.isArray(remoteState)) {
    if (sameValue(localState, remoteState)) return cloneJson(localState);
    if (sameValue(localState, baseState)) return cloneJson(remoteState);
    if (sameValue(remoteState, baseState)) return cloneJson(localState);
    return cloneJson(localState);
  }
  const base = baseState && typeof baseState === "object" && !Array.isArray(baseState) ? baseState : {};
  const keys = [];
  const seen = new Set();
  for (const object of [localState, remoteState, base]) {
    for (const key of Object.keys(object)) {
      if (!seen.has(key)) {
        seen.add(key);
        keys.push(key);
      }
    }
  }
  const out = {};
  for (const key of keys) {
    const b = hasOwn(base, key) ? base[key] : undefined;
    const l = hasOwn(localState, key) ? localState[key] : undefined;
    const r = hasOwn(remoteState, key) ? remoteState[key] : undefined;
    let value;
    if (key === "answers") value = mergeIndexedArray(b, l, r, null);
    else if (key === "confirmed") value = mergeIndexedArray(b, l, r, false);
    else if (key === "wrongBook") {
      value = mergeKeyedArray(b, l, r, item => String(item)).map(Number).sort((a, c) => a - c);
    } else if (key === "importedQuestions") {
      value = mergeKeyedArray(b, l, r, item => stableStringify(item));
    } else if (Array.isArray(l) || Array.isArray(r) || Array.isArray(b)) {
      value = mergeIndexedArray(b, l, r, null);
    } else {
      if (sameValue(l, r)) value = l;
      else if (sameValue(l, b)) value = r;
      else if (sameValue(r, b)) value = l;
      else value = l;
    }
    if (value !== undefined) out[key] = cloneJson(value);
  }
  return out;
}

/**
 * Three-way merge. `base` is the last successfully shared snapshot on this
 * device (or null before the first sync). A value changed on only one side
 * wins; a genuine conflict prefers the local answer. Additions and removals
 * for whole banks, wrong-book ids and appended questions follow the same rule.
 */
export function mergeSnapshots(base, local, remote, now = Date.now()) {
  const baseBanks = base?.banks && typeof base.banks === "object" ? base.banks : {};
  const localBanks = local?.banks && typeof local.banks === "object" ? local.banks : {};
  const remoteBanks = remote?.banks && typeof remote.banks === "object" ? remote.banks : {};
  const keys = [];
  const seen = new Set();
  for (const object of [localBanks, remoteBanks, baseBanks]) {
    for (const key of Object.keys(object)) {
      if (!seen.has(key)) {
        seen.add(key);
        keys.push(key);
      }
    }
  }
  const banks = {};
  for (const key of keys) {
    const hasBase = hasOwn(baseBanks, key);
    const hasLocal = hasOwn(localBanks, key);
    const hasRemote = hasOwn(remoteBanks, key);
    if (hasLocal && hasRemote) {
      banks[key] = mergeBankState(baseBanks[key], localBanks[key], remoteBanks[key]);
    } else if (hasLocal) {
      if (hasBase && sameValue(localBanks[key], baseBanks[key])) continue; // remote deletion
      banks[key] = cloneJson(localBanks[key]); // local addition or conflicting edit
    } else if (hasRemote) {
      if (hasBase && sameValue(remoteBanks[key], baseBanks[key])) continue; // local deletion
      banks[key] = cloneJson(remoteBanks[key]); // remote addition or conflicting edit
    }
  }
  return {version: CLOUD_VERSION, updatedAt: now, banks};
}
