# 刷题小站 · GitHub 云同步

未登录时，刷题小站仍和以前一样只使用浏览器 `localStorage`。点导航里的「云同步」后，用户可以用自己的 GitHub 账号登录，把答题进度、错题本、导入题目和本地题库定义同步到自己的 GitHub。没有自建账号密码体系，GitHub 账号就是用户账号。

## 用户看到的两种存档位置

- **Secret Gist**（普通登录，申请 `gist` 权限）：自动查找或新建描述为 `study-archive-quiz-progress-v1` 的 Gist，文件为 `study-archive-progress.json`。GitHub 的 Secret Gist 只是“不公开列出”，知道链接的人仍可读取，界面上必须保留这个提示。
- **私有 GitHub 仓库**（额外申请 `repo` 权限）：自动创建或连接 `study-archive-quiz-save` 私有仓库，保存 `study-archive-progress.json`。如果同名仓库是公开的，会换一个带后缀的私有仓库名称，绝不会写进公开仓库。

两种位置二选一，可在云同步对话框里切换。切换时先断开旧存档的基线，下一次同步会拿本机进度与新的云端存档重新合并。

## 登录流程

1. 页面在 `sessionStorage` 保存随机 `state` 和当前页面路径，然后跳到 Cloudflare Pages Function 的 `/login?state=…&scope=…`。
2. 回调服务把用户送到 GitHub OAuth。
3. GitHub 回调 `https://study-archive-auth-pages.pages.dev/callback?code=…&state=…`。
4. Pages Function 用 **GITHUB_CLIENT_SECRET**（Cloudflare Secret，不入库）换 access token，再带用户回刷题页的 `#cloud-auth=…` URL 片段。
5. 前端校验 `state`、调用 `GET /user` 获取 GitHub 登录名，把 token 存在当前浏览器，并把 hash 从地址栏移除。

为什么需要 Pages Function：刷题小站是 GitHub Pages 纯静态站，不能在前端保存 OAuth client secret，GitHub 的换 token 接口也不允许浏览器直接跨域调用。

> `workers.dev` 在当前网络被阻断，因此线上使用 `study-archive-auth-pages.pages.dev`（Cloudflare Pages），不是 `workers.dev`。

## 同步与冲突

同步文件是一个带版本号的 JSON 快照：

```json
{
  "version": 1,
  "updatedAt": 1797989217596,
  "banks": {
    "network_exam_sets_v1": {"answers": [], "confirmed": [], "wrongBook": []}
  }
}
```

- 浏览器里当前的数据是快照；`study_archive.cloud.base.v1` 存上一次成功同步的基线，用于三方合并。
- 每个题库的 `answers`、`confirmed` 按题号做三方合并：只有一端改动就取那一端；两端改同一题时取本机。`wrongBook` 和 `importedQuestions` 按成员合并，能传播增加与删除。整个题库的新增/删除也按同样规则处理。
- 拉取后先写回本机，再上传合并结果；上传成功后保存新基线并更新「最近同步」。失败时本机进度不受影响。
- 本地相关存储变化会把按钮标为「待同步」，约 1.4 秒后自动推送；也可在对话框中点「立即同步」。联网、30 秒后回到页面时也会尝试拉取一次。
- `study_archive:bank:v1:*` 和 `study_archive:progress:v1:*`（新首页的本地题库）也同步；`study_archive.cloud.*` 只存登录与同步元数据，不会进云快照。

## 文件

- `assets/cloud-core.js`：快照结构、base64url OAuth state、三方合并，纯函数、可单测。
- `assets/cloud-api.js`：GitHub REST 客户端、Gist / 私有仓库读写。
- `assets/cloud.js`：浏览器侧的登录、按钮、对话框、同步调度与离线恢复。
- `assets/cloud.css`：云同步按钮与对话框样式。
- `cloud/worker.mjs`：OAuth 回调的核心代码。
- `cloud/pages/_worker.js`：Cloudflare Pages Functions 入口，给核心代码补上公开变量默认值。
- `cloud/wrangler.toml`、`cloud/package.json`：Pages 项目部署配置。
- 测试：`tests/cloud-core.test.mjs`、`tests/cloud-api.test.mjs`、`cloud/worker.test.mjs`。

## 部署

已有 Cloudflare Pages 项目 `study-archive-auth-pages`，公开地址：

- `https://study-archive-auth-pages.pages.dev`
- GitHub OAuth App 的 **Authorization callback URL** 必须精确等于 `https://study-archive-auth-pages.pages.dev/callback`。

更新 Pages 部署：

```powershell
cd quiz/cloud
npm install
npx wrangler login
npm run deploy
```

只需在本地或 CI 保留的 Cloudflare Secret（首次或换 client secret 后设置一次）：

```powershell
npx wrangler pages secret put GITHUB_CLIENT_SECRET --project-name study-archive-auth-pages
```

本地的 `cloud/.dev.vars` 已被 `cloud/.gitignore` 忽略，绝不能提交。公开配置在 `assets/cloud.js`（OAuth Client ID ~ 公开）和 `cloud/pages/_worker.js`（默认 APP_URL / Client ID），真正保密的只有 Cloudflare 上的 `GITHUB_CLIENT_SECRET`。

## 已知边界

- GitHub token 存在当前浏览器的 `localStorage`；退出登录会清除 token 和同步基线，不删除本机作答进度。公共电脑上使用后应自行清理本机记录。
- Secret Gist 不是真正私有；需要私密存档时切到私有仓库模式，必须额外同意 `repo` 权限。
- `repo` 权限范围较大；普通 Gist 登录只申请 `gist`，不想给 `repo` 的用户可以一直只用 Gist。
- 首版冲突处理偏向本机（同一题两端同时改成不同答案时取本机）；不同题、新增错题和删除错题可自动合并。
- 当前页面在拉取到其他设备的差异后会刷新一次以展示合并后的进度。

## 本地验证

```powershell
node --test quiz/tests/cloud-core.test.mjs quiz/tests/cloud-api.test.mjs quiz/cloud/worker.test.mjs quiz/tests/smoke.test.mjs
```

前端端到端验证可在无头 Chrome 中拦截 `api.github.com`，先 seed `study_archive.cloud.auth.v1`，打开 `/quiz/`，确认合并后的 `localStorage`、按钮状态和 `PATCH /gists/:id` 请求。真实 OAuth 登录需 GitHub 浏览器会话。
