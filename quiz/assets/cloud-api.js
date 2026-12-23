// GitHub REST helpers for optional cloud sync. Tokens are supplied by the
// caller and only sent to api.github.com (or, when a truncated Gist needs its
// raw URL, to that GitHub-provided raw URL).

const API_ROOT = "https://api.github.com";
export const MAX_SNAPSHOT_BYTES = 900 * 1024;

export class GitHubError extends Error {
  constructor(status, message, data = null) {
    super(message || ("GitHub API " + status));
    this.name = "GitHubError";
    this.status = status;
    this.data = data;
  }
}

export class GitHubClient {
  constructor(token, fetchImpl = globalThis.fetch) {
    this.token = token;
    this.fetchImpl = fetchImpl;
  }

  async request(path, {method = "GET", body} = {}) {
    const headers = {
      accept: "application/vnd.github+json",
      authorization: "Bearer " + this.token,
      "x-github-api-version": "2022-11-28"
    };
    const init = {method, headers};
    if (body !== undefined) {
      headers["content-type"] = "application/json";
      init.body = JSON.stringify(body);
    }
    const target = path.startsWith("http") ? path : API_ROOT + path;
    // `window.fetch` must be called with the window as receiver; calling it as
    // a method of this object throws "Illegal invocation".
    const response = await this.fetchImpl.call(globalThis, target, init);
    let data = null;
    const text = await response.text();
    if (text) {
      try { data = JSON.parse(text); } catch { data = text; }
    }
    if (!response.ok) {
      throw new GitHubError(response.status, data?.message || ("GitHub API " + response.status), data);
    }
    return data;
  }
}

export async function getGitHubViewer(client) {
  return client.request("/user");
}

function checkSnapshotSize(text) {
  if (new TextEncoder().encode(text).byteLength > MAX_SNAPSHOT_BYTES) {
    throw new Error("云端存档超过 900 KB，暂时无法上传；本机进度仍已保存。");
  }
}

function decodeBase64Utf8(value) {
  const binary = atob(String(value).replace(/\s+/g, ""));
  const bytes = Uint8Array.from(binary, ch => ch.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function encodeBase64Utf8(value) {
  const bytes = new TextEncoder().encode(String(value));
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

export class GistStore {
  constructor({token, fetchImpl = globalThis.fetch, description, filename, gistId = null}) {
    this.client = new GitHubClient(token, fetchImpl);
    this.fetchImpl = fetchImpl;
    this.description = description;
    this.filename = filename;
    this.gistId = gistId || null;
  }

  async findExisting() {
    for (let page = 1; page <= 5; page++) {
      const gists = await this.client.request(`/gists?per_page=100&page=${page}`);
      if (!Array.isArray(gists) || !gists.length) return null;
      const found = gists.find(gist =>
        gist.description === this.description && gist.files && Object.prototype.hasOwnProperty.call(gist.files, this.filename)
      );
      if (found) return found.id;
      if (gists.length < 100) return null;
    }
    return null;
  }

  async ensureId() {
    if (this.gistId) return this.gistId;
    this.gistId = await this.findExisting();
    return this.gistId;
  }

  async load() {
    const id = await this.ensureId();
    if (!id) return null;
    let gist;
    try {
      gist = await this.client.request("/gists/" + encodeURIComponent(id));
    } catch (error) {
      if (error instanceof GitHubError && error.status === 404) {
        this.gistId = null;
        return null;
      }
      throw error;
    }
    const file = gist.files?.[this.filename];
    if (!file) return null;
    let content = file.content;
    if (file.truncated && file.raw_url) {
      const rawResponse = await this.fetchImpl.call(globalThis, file.raw_url);
      if (!rawResponse.ok) throw new GitHubError(rawResponse.status, "无法读取 Gist 原始存档");
      content = await rawResponse.text();
    }
    if (!content) return null;
    try {
      return JSON.parse(content);
    } catch {
      throw new Error("Gist 中的云端存档不是有效 JSON，已停止同步。");
    }
  }

  async save(snapshot) {
    const content = JSON.stringify(snapshot, null, 2);
    checkSnapshotSize(content);
    let id = await this.ensureId();
    if (id) {
      try {
        await this.client.request("/gists/" + encodeURIComponent(id), {
          method: "PATCH",
          body: {description: this.description, files: {[this.filename]: {content}}}
        });
        return id;
      } catch (error) {
        if (!(error instanceof GitHubError) || error.status !== 404) throw error;
        this.gistId = null;
      }
    }
    const created = await this.client.request("/gists", {
      method: "POST",
      body: {
        description: this.description,
        public: false,
        files: {[this.filename]: {content}}
      }
    });
    this.gistId = created.id;
    return this.gistId;
  }
}

export class RepositoryStore {
  constructor({token, fetchImpl = globalThis.fetch, owner, repoName, filename}) {
    this.client = new GitHubClient(token, fetchImpl);
    this.owner = owner;
    this.repoName = repoName;
    this.filename = filename;
    this.repo = null;
    this.sha = null;
    this.loaded = false;
  }

  async ensureRepo() {
    if (this.repo) return this.repo;
    const names = [this.repoName, this.repoName + "-private", this.repoName + "-2", this.repoName + "-3"];
    for (const name of names) {
      try {
        const info = await this.client.request(`/repos/${encodeURIComponent(this.owner)}/${encodeURIComponent(name)}`);
        if (info.private) {
          this.repo = {owner: info.owner?.login || this.owner, name: info.name || name};
          return this.repo;
        }
        continue; // A public repo with this name is never used for private saves.
      } catch (error) {
        if (!(error instanceof GitHubError) || error.status !== 404) throw error;
        try {
          const created = await this.client.request("/user/repos", {
            method: "POST",
            body: {
              name,
              description: "刷题小站云端存档（私有）",
              private: true,
              auto_init: true
            }
          });
          this.repo = {owner: created.owner?.login || this.owner, name: created.name || name};
          return this.repo;
        } catch (createError) {
          if (createError instanceof GitHubError && createError.status === 422) continue;
          throw createError;
        }
      }
    }
    throw new Error("无法创建私有存档仓库，请确认已授予 repo 权限。");
  }

  contentPath() {
    return `/repos/${encodeURIComponent(this.repo.owner)}/${encodeURIComponent(this.repo.name)}/contents/${encodeURIComponent(this.filename)}`;
  }

  async load() {
    await this.ensureRepo();
    let file;
    try {
      file = await this.client.request(this.contentPath());
    } catch (error) {
      if (error instanceof GitHubError && error.status === 404) {
        this.sha = null;
        this.loaded = true;
        return null;
      }
      throw error;
    }
    if (!file || Array.isArray(file)) throw new Error("私有仓库中的存档路径不是文件。");
    this.sha = file.sha || null;
    this.loaded = true;
    if (!file.content) {
      throw new Error("私有仓库中的存档文件过大，无法通过 Contents API 读取。");
    }
    const content = decodeBase64Utf8(file.content);
    try {
      return JSON.parse(content);
    } catch {
      throw new Error("私有仓库中的云端存档不是有效 JSON，已停止同步。");
    }
  }

  async save(snapshot) {
    await this.ensureRepo();
    if (!this.loaded) await this.load();
    const content = JSON.stringify(snapshot, null, 2);
    checkSnapshotSize(content);
    const body = {
      message: "Sync Study Archive quiz progress",
      content: encodeBase64Utf8(content)
    };
    if (this.sha) body.sha = this.sha;
    const result = await this.client.request(this.contentPath(), {method: "PUT", body});
    this.sha = result?.content?.sha || this.sha;
    return this.sha;
  }
}
