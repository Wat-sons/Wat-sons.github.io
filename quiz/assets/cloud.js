import {
  mergeSnapshots, snapshotFromLocal, normalizeSnapshot, sameBankData,
  createOAuthState, isSyncedKey
} from "./cloud-core.js";
import {
  GitHubClient, GitHubError, getGitHubViewer, GistStore, RepositoryStore
} from "./cloud-api.js";

const CONFIG = Object.assign({
  clientId: "Ov23lisPy2hxlOPtxjnZ",
  workerUrl: "https://study-archive-auth-pages.pages.dev",
  gistDescription: "study-archive-quiz-progress-v1",
  gistFilename: "study-archive-progress.json",
  repoName: "study-archive-quiz-save",
  repoFilename: "study-archive-progress.json",
  authKey: "study_archive.cloud.auth.v1",
  baseKey: "study_archive.cloud.base.v1",
  oauthKey: "study_archive.cloud.oauth.v1",
  reloadKey: "study_archive.cloud.reload.v1"
}, globalThis.QUIZ_CLOUD_CONFIG || {});

const ROOT = new URL("../", import.meta.url);
const DEFAULT_BUILTIN_KEYS = ["blockchain_mcq_100_v1", "xisi_thought_346_v1", "network_exam_sets_v1", "javaweb_stage_exercises_v1", "javaweb_homework_61_v1"];
const builtinKeys = new Set(DEFAULT_BUILTIN_KEYS);
const nativeSetItem = Storage.prototype.setItem;
const nativeRemoveItem = Storage.prototype.removeItem;

let auth = readJson(localStorage, CONFIG.authKey);
let base = readBase();
let busy = false;
let dirty = false;
let lastError = "";
let offline = false;
let queued = false;
let activeSync = null;
let syncTimer = 0;
let visibilityCheckedAt = 0;
let suppressStorageEvents = false;
let cloudButton = null;
let dialog = null;
let styleInstalled = false;

function hasOwn(object, key) {
  return object != null && Object.prototype.hasOwnProperty.call(object, key);
}

function readJson(storage, key) {
  try { return JSON.parse(storage.getItem(key)); } catch { return null; }
}

function writeAuth() {
  if (auth) nativeSetItem.call(localStorage, CONFIG.authKey, JSON.stringify(auth));
  else nativeRemoveItem.call(localStorage, CONFIG.authKey);
}

function readBase() {
  if (!auth) return null;
  try {
    const saved = JSON.parse(localStorage.getItem(CONFIG.baseKey));
    if (!saved || saved.login !== auth.login || saved.mode !== auth.mode) return null;
    return saved.snapshot ? normalizeSnapshot(saved.snapshot) : null;
  } catch {
    return null;
  }
}

function writeBase(snapshot) {
  if (!auth) return;
  nativeSetItem.call(localStorage, CONFIG.baseKey, JSON.stringify({
    login: auth.login, mode: auth.mode, snapshot
  }));
}

function clearBase() {
  base = null;
  nativeRemoveItem.call(localStorage, CONFIG.baseKey);
}

function hasScope(name) {
  return auth && String(auth.scope || "").split(/[ ,]+/).includes(name);
}

function installStyle() {
  if (styleInstalled) return;
  styleInstalled = true;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = new URL("cloud.css", import.meta.url).href;
  document.head.append(link);
}

function setButtonLabel() {
  if (!cloudButton) return;
  let text = "云同步";
  if (auth) {
    if (busy) text = "同步中…";
    else if (lastError) text = "重试云同步";
    else if (offline) text = "离线待同步";
    else if (dirty || !auth.lastSyncAt) text = "待同步";
    else text = "已同步";
  }
  cloudButton.textContent = text;
  cloudButton.dataset.state = !auth ? "signed-out" : busy ? "busy" : lastError ? "error" : offline ? "offline" : dirty || !auth.lastSyncAt ? "dirty" : "ok";
  cloudButton.setAttribute("aria-label", auth
    ? `云同步：${auth.login || "已登录"}，${text}`
    : "打开云同步并登录 GitHub");
  cloudButton.title = auth
    ? "点击管理云同步"
    : "使用 GitHub 账号登录，跨设备同步刷题进度";
}

function refreshDialog() {
  if (!dialog) return;
  const body = dialog.querySelector(".cloud-body");
  if (!body) return;
  body.replaceChildren();

  const p = (className, text) => {
    const node = document.createElement("p");
    if (className) node.className = className;
    node.textContent = text;
    return node;
  };
  const button = (className, action, text) => {
    const node = document.createElement("button");
    node.type = "button";
    node.className = className;
    node.dataset.cloudAction = action;
    node.textContent = text;
    return node;
  };
  const group = (...nodes) => {
    const node = document.createElement("div");
    node.className = "cloud-actions";
    for (const child of nodes) if (child) node.append(child);
    return node;
  };

  const lead = p("cloud-lead", auth
    ? "用 GitHub 账号作为你的刷题小站账号。答题进度和错题本会同步到你的 GitHub。"
    : "用 GitHub 账号登录后，可在多个设备同步答题进度、错题本和导入题目。未登录时，进度仍然只保存在本机。");
  body.append(lead);

  if (lastError) body.append(p("cloud-error", lastError));
  if (offline) body.append(p("cloud-message", "当前离线，进度已保存在本机；联网后会自动同步。"));

  if (!auth) {
    body.append(p("cloud-note", "普通登录只申请 gist 权限。Gist 是 GitHub 的不公开列出存储，知道链接的人仍可读取；请勿在存档中放隐私信息。"));
    body.append(group(
      button("action", "login-gist", "使用 GitHub 账号登录"),
      button("btn", "login-repo", "改用私有仓库登录")
    ));
    body.append(p("cloud-note", "选择私有仓库会额外申请 repo 权限，存档会放在你名下的私有仓库中，只有你本人可读。"));
    return;
  }

  const account = p("cloud-account", `GitHub：@${auth.login}`);
  const where = auth.mode === "repo"
    ? `私有仓库：${auth.login}/${auth.repoName || CONFIG.repoName}`
    : "Secret Gist（不公开列出，知道链接的人可读）";
  const when = auth.lastSyncAt ? new Date(auth.lastSyncAt).toLocaleString("zh-CN", {hour12: false}) : "尚未同步";
  body.append(account);
  body.append(p("cloud-note", `存档位置：${where}`));
  body.append(p("cloud-note", `最近同步：${when}`));
  body.append(p("cloud-note", `${busy ? "正在同步" : dirty ? "本机有改动，稍后自动同步" : "本机与云端已对齐"}。`));
  body.append(group(
    button("action", "sync", busy ? "正在同步…" : "立即同步"),
    button("btn", "logout", "退出登录")
  ));

  if (auth.mode === "gist") {
    body.append(p("cloud-note", "切换到私有仓库时，GitHub 会再次请求授权并创建或连接一个只有你本人可读的私有仓库；可随时切回 Gist。"));
    body.append(button("btn", "switch-repo", "改用私有仓库存档"));
  } else {
    body.append(p("cloud-note", "当前使用私有仓库。你也可以改用 Secret Gist；记住 Gist 不是真正私有。"));
    body.append(button("btn", "switch-gist", "改用 Secret Gist"));
  }
  body.append(p("cloud-note", "退出登录不会删除本机进度；在公共电脑上使用后请自行清理本机记录。"));
}

function openDialog() {
  if (!dialog) return;
  refreshDialog();
  if (!dialog.open) {
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }
  dialog.scrollTop = 0;
}

function closeDialog() {
  if (!dialog) return;
  if (dialog.open && typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
}

function mountUI() {
  const nav = document.getElementById("navigation") || document.querySelector(".site-header nav");
  if (nav) {
    cloudButton = document.createElement("button");
    cloudButton.type = "button";
    cloudButton.id = "cloudSyncButton";
    cloudButton.className = "nav-link cloud-nav";
    cloudButton.addEventListener("click", openDialog);
    const repository = nav.querySelector(".repository");
    if (repository) nav.insertBefore(cloudButton, repository);
    else nav.append(cloudButton);
    setButtonLabel();
  }

  dialog = document.createElement("dialog");
  dialog.id = "cloudDialog";
  dialog.setAttribute("aria-labelledby", "cloudTitle");
  dialog.innerHTML = [
    '<div class="dialog-inner cloud-dialog">',
    '  <div class="dialog-heading">',
    '    <h2 id="cloudTitle">云同步</h2>',
    '    <button class="close" type="button" data-cloud-close aria-label="关闭">×</button>',
    '  </div>',
    '  <div class="cloud-body"></div>',
    '</div>'
  ].join("\n");
  document.body.append(dialog);
  dialog.querySelector("[data-cloud-close]").addEventListener("click", closeDialog);
  dialog.addEventListener("click", event => {
    if (event.target === dialog) closeDialog();
    const target = event.target.closest("[data-cloud-action]");
    if (!target) return;
    const action = target.dataset.cloudAction;
    if (action === "login-gist") startLogin("gist");
    else if (action === "login-repo") startLogin("repo");
    else if (action === "sync") {
      if (busy) return;
      dialog.querySelector("[data-cloud-action='sync']")?.setAttribute("disabled", "disabled");
      syncNow();
    } else if (action === "logout") logout();
    else if (action === "switch-repo") switchMode("repo");
    else if (action === "switch-gist") switchMode("gist");
  });
  refreshDialog();
}

function mountIfNeeded() {
  if (dialog) return;
  mountUI();
}

function setButtonsDisabled(disabled) {
  if (!dialog) return;
  const button = dialog.querySelector("[data-cloud-action='sync']");
  if (button) button.disabled = disabled;
}

function showAuthError(message) {
  lastError = message;
  setButtonLabel();
  mountIfNeeded();
  if (!dialog.open) openDialog();
  else refreshDialog();
}

function randomNonce() {
  if (globalThis.crypto?.randomUUID) return crypto.randomUUID();
  return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
}

function startLogin(mode) {
  if (location.protocol === "file:") {
    showAuthError("云同步需要通过 https 或本地服务打开页面，不能直接用 file:// 登录。");
    return;
  }
  if (!CONFIG.clientId || !CONFIG.workerUrl) {
    showAuthError("云同步还没配置完成：缺少 GitHub OAuth Client ID 或回调地址。");
    return;
  }
  const returnTo = location.pathname + location.search;
  const nonce = randomNonce();
  const state = createOAuthState(nonce, returnTo);
  sessionStorage.setItem(CONFIG.oauthKey, JSON.stringify({
    state, nonce, returnTo, mode: mode === "repo" ? "repo" : "gist", startedAt: Date.now()
  }));
  const worker = String(CONFIG.workerUrl).replace(/\/+$/, "");
  const scope = mode === "repo" ? "gist repo" : "gist";
  location.href = `${worker}/login?state=${encodeURIComponent(state)}&scope=${encodeURIComponent(scope)}`;
}

async function consumeAuthFragment() {
  const raw = location.hash.startsWith("#cloud-") ? location.hash.slice(1) : "";
  if (!raw) return false;
  const params = new URLSearchParams(raw);
  let consumed = false;
  let hasAuth = false;
  let payload = null;
  if (params.has("cloud-auth")) {
    hasAuth = true;
    try { payload = JSON.parse(params.get("cloud-auth")); } catch { payload = null; }
  } else if (params.has("cloud-error")) {
    const code = params.get("cloud-error") || "oauth_failed";
    lastError = code === "access_denied" ? "已取消 GitHub 授权。" : "GitHub 登录未完成，请重试。";
    consumed = true;
  }
  if (!hasAuth && !consumed) return false;
  history.replaceState(null, "", location.pathname + location.search);
  if (!hasAuth) {
    sessionStorage.removeItem(CONFIG.oauthKey);
    showAuthError(lastError);
    return true;
  }

  let pending = null;
  try { pending = JSON.parse(sessionStorage.getItem(CONFIG.oauthKey) || "null"); } catch { /* invalid */ }
  sessionStorage.removeItem(CONFIG.oauthKey);
  if (!payload || typeof payload.token !== "string" || !pending || pending.state !== payload.state) {
    showAuthError("GitHub 登录校验失败，请重新点击登录。");
    return true;
  }

  try {
    const viewer = await getGitHubViewer(new GitHubClient(payload.token));
    const previous = auth;
    const sameUser = previous && previous.login === viewer.login;
    auth = {
      token: payload.token,
      scope: payload.scope || "",
      login: viewer.login,
      name: viewer.name || viewer.login,
      mode: pending.mode === "repo" ? "repo" : "gist",
      gistId: sameUser ? previous.gistId || null : null,
      repoName: sameUser ? previous.repoName || null : null,
      lastSyncAt: 0
    };
    base = null;
    nativeRemoveItem.call(localStorage, CONFIG.baseKey);
    writeAuth();
    lastError = "";
  } catch (error) {
    showAuthError(githubErrorMessage(error, "GitHub 登录验证失败，请重试。"));
    return true;
  }
  return true;
}

function githubErrorMessage(error, fallback) {
  if (error instanceof GitHubError) {
    if (error.status === 401) return "GitHub 登录已失效，请重新登录。";
    if (error.status === 403) {
      const detail = String(error.message || "").replace(/\s+/g, " ").trim();
      if (/rate limit|secondary/i.test(detail)) {
        return "GitHub 触发了频率限制（403），请等几分钟后再点「立即同步」。本机进度不受影响。";
      }
      return "GitHub 拒绝访问（403）" + (detail ? "：" + detail.slice(0, 180) : "：可能是权限不足。");
    }
    if (error.status === 404) return "GitHub 上找不到对应的云存档，或当前登录没有 repo 权限。";
    if (error.status === 409) return "云端存档刚被其他设备更新，请再点一次「立即同步」。";
  }
  if (error instanceof TypeError) return "无法连接 GitHub；本机进度不受影响，稍后会自动重试。";
  return error?.message || fallback || "云同步遇到错误，本机进度不受影响。";
}

function makeStore() {
  if (auth.mode === "repo") {
    return new RepositoryStore({
      token: auth.token,
      owner: auth.login,
      repoName: auth.repoName || CONFIG.repoName,
      filename: CONFIG.repoFilename
    });
  }
  return new GistStore({
    token: auth.token,
    description: CONFIG.gistDescription,
    filename: CONFIG.gistFilename,
    gistId: auth.gistId || null
  });
}

function applySnapshot(snapshot) {
  let changed = false;
  suppressStorageEvents = true;
  try {
    const keys = new Set();
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (isSyncedKey(key, builtinKeys)) keys.add(key);
    }
    for (const key of Object.keys(snapshot.banks || {})) keys.add(key);
    for (const key of keys) {
      if (!isSyncedKey(key, builtinKeys) && !hasOwn(snapshot.banks, key)) continue;
      if (!hasOwn(snapshot.banks, key)) {
        if (localStorage.getItem(key) !== null) {
          nativeRemoveItem.call(localStorage, key);
          changed = true;
        }
        continue;
      }
      const next = JSON.stringify(snapshot.banks[key]);
      let current = null;
      try { current = JSON.stringify(JSON.parse(localStorage.getItem(key))); } catch { current = localStorage.getItem(key); }
      if (current !== next) {
        nativeSetItem.call(localStorage, key, next);
        changed = true;
      }
    }
  } finally {
    suppressStorageEvents = false;
  }
  return changed;
}

function reloadAfterMerge() {
  try {
    const last = Number(sessionStorage.getItem(CONFIG.reloadKey)) || 0;
    if (Date.now() - last < 4000) return;
    sessionStorage.setItem(CONFIG.reloadKey, String(Date.now()));
  } catch { /* Ignore storage restrictions. */ }
  location.reload();
}

async function performSync() {
  if (!auth) return;
  busy = true;
  lastError = "";
  offline = false;
  setButtonLabel();
  refreshDialog();
  let shouldReload = false;
  try {
    const store = makeStore();
    const remoteRaw = await store.load();
    const remote = remoteRaw ? normalizeSnapshot(remoteRaw) : null;
    const local = snapshotFromLocal(localStorage, builtinKeys, Date.now());
    const merged = mergeSnapshots(base, local, remote, Date.now());
    const changedLocal = applySnapshot(merged);
    const shouldSave = remote ? !sameBankData(remote, merged) : Object.keys(merged.banks).length > 0;
    if (shouldSave) await store.save(merged);
    base = merged;
    writeBase(base);
    if (store.gistId && auth.mode === "gist") auth.gistId = store.gistId;
    if (store.repo?.name && auth.mode === "repo") auth.repoName = store.repo.name;
    auth.lastSyncAt = Date.now();
    writeAuth();
    dirty = false;
    busy = false;
    shouldReload = changedLocal;
  } catch (error) {
    busy = false;
    console.error("Study Archive cloud sync failed", error);
    lastError = githubErrorMessage(error, "云同步失败，本机进度不受影响。");
    if (error instanceof GitHubError && error.status === 401) {
      auth = null;
      clearBase();
      writeAuth();
    }
  } finally {
    busy = false;
    setButtonLabel();
    if (dialog?.open || dialog) refreshDialog();
    if (shouldReload) reloadAfterMerge();
  }
}

function syncNow() {
  if (!auth) return Promise.resolve();
  if (activeSync) {
    queued = true;
    return activeSync;
  }
  if (navigator.onLine === false) {
    offline = true;
    setButtonLabel();
    refreshDialog();
    return Promise.resolve();
  }
  activeSync = (async () => {
    do {
      queued = false;
      await performSync();
    } while (queued && auth);
  })().finally(() => {
    activeSync = null;
  });
  return activeSync;
}

function scheduleSync(delay = 1400) {
  if (!auth) return;
  dirty = true;
  setButtonLabel();
  refreshDialog();
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => { syncTimer = 0; syncNow(); }, delay);
}

function logout() {
  if (!window.confirm("确定退出 GitHub 云同步吗？本机保存的作答进度会保留。")) return;
  auth = null;
  base = null;
  lastError = "";
  offline = false;
  dirty = false;
  clearTimeout(syncTimer);
  nativeRemoveItem.call(localStorage, CONFIG.authKey);
  nativeRemoveItem.call(localStorage, CONFIG.baseKey);
  setButtonLabel();
  refreshDialog();
}

function switchMode(mode) {
  if (!auth) return;
  if (mode === auth.mode) return;
  if (mode === "repo" && !hasScope("repo")) return startLogin("repo");
  if (mode === "gist" && !hasScope("gist")) return startLogin("gist");
  auth.mode = mode;
  auth.lastSyncAt = 0;
  base = null;
  nativeRemoveItem.call(localStorage, CONFIG.baseKey);
  writeAuth();
  lastError = "";
  closeDialog();
  setTimeout(() => { syncNow(); }, 0);
}

function handleLocalChange(key) {
  if (suppressStorageEvents || !auth) return;
  if (!isSyncedKey(key, builtinKeys)) return;
  scheduleSync();
}

function installStorageHooks() {
  Storage.prototype.setItem = function(key, value) {
    const before = this === window.localStorage ? this.getItem(key) : null;
    nativeSetItem.call(this, key, value);
    if (this === window.localStorage && before !== String(value)) handleLocalChange(key);
  };
  Storage.prototype.removeItem = function(key) {
    const before = this === window.localStorage ? this.getItem(key) : null;
    nativeRemoveItem.call(this, key);
    if (this === window.localStorage && before !== null) handleLocalChange(key);
  };
}

function bindLifecycle() {
  window.addEventListener("online", () => {
    offline = false;
    lastError = "";
    setButtonLabel();
    if (auth) syncNow();
  });
  window.addEventListener("offline", () => {
    offline = true;
    setButtonLabel();
    refreshDialog();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible" || !auth || busy) return;
    if (Date.now() - visibilityCheckedAt < 30000) return;
    visibilityCheckedAt = Date.now();
    syncNow();
  });
  window.addEventListener("storage", event => {
    if (event.key !== CONFIG.authKey) return;
    let next = null;
    if (event.newValue) {
      try { next = JSON.parse(event.newValue); } catch { return; }
    }
    if (!next) {
      auth = null;
      base = null;
      dirty = false;
      lastError = "";
      setButtonLabel();
      refreshDialog();
      return;
    }
    if (!auth || next.login !== auth.login || next.token !== auth.token || next.mode !== auth.mode) {
      auth = next;
      base = readBase();
      dirty = false;
      lastError = "";
    } else {
      // lastSyncAt changes on every successful sync. Updating it in memory avoids
      // the old reload-on-auth-change loop when two quiz tabs are open.
      auth.lastSyncAt = next.lastSyncAt;
      auth.gistId = next.gistId || auth.gistId;
      auth.repoName = next.repoName || auth.repoName;
      auth.scope = next.scope || auth.scope;
    }
    setButtonLabel();
    refreshDialog();
  });
}

async function refreshBuiltinKeys() {
  try {
    const response = await fetch(new URL("banks.json", ROOT), {cache: "no-store"});
    if (response.ok) {
      const data = await response.json();
      for (const bank of data.banks || []) {
        if (bank?.storageKey) builtinKeys.add(bank.storageKey);
      }
    }
  } catch { /* Offline / file://: keep the known keys. */ }
  const current = document.body?.dataset?.storageKey;
  if (current) builtinKeys.add(current);
}

async function init() {
  installStyle();
  await refreshBuiltinKeys();
  installStorageHooks();
  mountUI();
  bindLifecycle();
  await consumeAuthFragment();
  if (auth) await syncNow();
  setButtonLabel();
  refreshDialog();
}

init().catch(error => {
  console.error("Study Archive cloud init failed", error);
  lastError = "云同步初始化失败，本机题库不受影响。";
  mountIfNeeded();
  setButtonLabel();
});
