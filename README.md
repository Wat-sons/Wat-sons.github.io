# quchen · 个人主页

> 线上：<https://wat-sons.github.io/> · 离线单文件：`npm run single` → `dist/quchen-homepage.html`

Minimal / Editorial 风格的 AI & Algorithms 个人作品集。
数据驱动、零运行时依赖，字体和插画均随站点托管。

---

## ⚠️ 这个仓库是公开的 —— 改之前先读

本目录就是公开仓库 `Wat-sons.github.io` 的工作区。硬性要求：

1. **不出现真实姓名、学号、手机号、身份证号**。对外统一用 `quchen`。
2. **不放任何证书图片、扫描件、成绩单**。证书只以「名称」形式出现在
   `src/data/competitions.json` 的 `certs` 字段，渲染成纯文字折叠清单。
3. **别用证书原始文件名**（里面带真名）。`vault` 字段只是指向私有仓库的记账路径，从不参与渲染。
4. **不公开**：加权成绩 / 专业排名 / 相关课程；训练量统计与相关仓库链接；非本人的项目。
5. 证书原件、简历、含个人信息的 PDF → 只进私有仓库 `awards`（本地 `awards-repo/`，已 gitignore）。

> ⚠️ `src/data/*.json` 本身也是公开可下载的（`https://wat-sons.github.io/src/data/cf.json`）。
> **「页面上不显示」不等于「不公开」——数据必须一起删。**

以上由 `npm run check` 的**隐私闸门**自动校验，分两级：
**HARD**（会渲染进页面或作为数据发布 → 命中即阻断推送）、**SOFT**（工具与文档提到规则 → 只提示）。

> 背景：这个项目曾经把 29 张证书图片推上过公开仓库。删文件不够 —— force push 之后
> 旧 commit 里的图仍能用 SHA 从 GitHub API 下载。当时只能把旧仓库改名+转私有再重建公开仓库。
> 所以现在从源头堵。

---

## 技术栈

**没有任何框架、没有任何构建工具依赖。** Node 只用来在构建期拼字符串。

| 层 | 方案 | 理由 |
|---|---|---|
| 页面 | 构建期渲染的静态 HTML | 首屏不依赖 JS，SEO 与国内访问都最稳 |
| 样式 | 手写分层 CSS（8 个文件按序拼接） | 相比 Tailwind 省一个构建步骤和一份体积 |
| 行为 | 单个 `src/scripts/main.js` | 只做 CSS 做不到的事 |
| 动效 | CSS transition/animation + IntersectionObserver + 少量 rAF | 只动 `transform`/`opacity`，不触发 layout |
| 字体 | 自托管 Space Grotesk Variable（Latin 子集，21.8 KB） | 不引 Google Fonts——国内不稳 |
| 视觉 | 构建期生成的内联 SVG | 真实数据画出来的图，比 stock 图有辨识度 |

---

## 目录

```
.
├── index.html               ← 构建产物（别手改）
├── assets/
│   ├── style.css            ← 由 src/styles/*.css 拼接而成
│   ├── app.js               ← 由 src/scripts/main.js 拷贝而来
│   ├── favicon.svg
│   ├── fonts/space-grotesk-latin-var.woff2
│   └── projects/            ← 项目区真实截图封面（webp，白名单）
├── src/
│   ├── build.mjs            构建入口：数据 → HTML，拼 CSS，拷 JS
│   ├── lib/
│   │   ├── html.mjs         转义 / 拼接工具
│   │   └── visuals.mjs      构建期 SVG：Codeforces 历史评分图
│   ├── components/          ghost-title · section-head · project-card · project-cover
│   │                        stat-block · award-row · rail · pill
│   ├── sections/            topbar · hero · work · competition
│   │                        timeline · about · contact · footer
│   ├── data/                ★ 内容唯一事实来源（改内容只动这里）
│   │   ├── profile.json     身份、导航、Hero 文案、自述、技能、教育、校园
│   │   ├── metrics.json     首屏数据 / 时间线
│   │   ├── projects.json    项目（visual：cover / rating / none，无图自动退成通栏文字）
│   │   ├── research.json    ⚠️ 当前不参与渲染（科研方向区块已下线，数据保留待恢复）
│   │   ├── competitions.json 奖项 + 证书名称（默认按 date 升序，可切换最新优先）
│   │   ├── contests.json    CF handles 与更新日志
│   │   └── cf.json          ← tools/sync.mjs 自动生成，别手改
│   ├── styles/              tokens · base · typography · layout
│   │                        sections · motion · print
│   └── scripts/main.js      运行时行为
├── tools/
│   ├── sync.mjs             刷新 src/data/cf.json（Codeforces 公开 API）
│   ├── check.mjs            发布前自检 + 分级隐私闸门
│   ├── serve.mjs            本地预览（默认 5174）
│   ├── fullshot.mjs         CDP 截图（无头 Chrome 的 --window-size 在 Windows 会被钳到 485px）
│   ├── verify.mjs           浏览器回归：响应式布局、交互、隐私、打印、离线
│   └── build-single.mjs     打包成单个自包含 HTML（含内联字体）
├── publish.ps1              构建 → 自检 → 建仓 → 推送 → 开 Pages
├── .gitignore               ★ 挡着 awards-repo/ 等敏感目录
└── awards-repo/             ← 私有仓库 awards 的工作区（已 gitignore）
```

---

## 命令

```bash
npm run build      # src/data/*.json → index.html（+ 拼 CSS / 拷 JS）
npm run check      # 自检 + 隐私闸门（不通过就别推）
npm run page       # build + check
npm run verify     # 浏览器回归（先启动本地预览并生成单文件）
npm run single     # 生成 dist/quchen-homepage.html（内联字体和插画，离线可看）
npm run serve      # http://127.0.0.1:5174/
npm run sync       # 刷新 Codeforces 战绩
```

发布：

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force   # 若被拦
.\publish.ps1 -Token ghp_xxxx
```

Token 在 <https://github.com/settings/tokens/new?scopes=repo,workflow&description=quchen-homepage>
勾 `repo` + `workflow`，**用完立刻撤销**。脚本先跑 build + check，隐私闸门不过就直接中止。

---

## 设计与交互

- 页眉放大镜和 `Ctrl K` / `⌘ K` 打开站内跳转，可搜区块、项目或年份。交互参考 [shadcn/ui Command](https://ui.shadcn.com/docs/components/command)。
- 路径的航点可以展开记录，再跳到相应区块。叙事布局参考 [Relume Timeline Cloneable](https://webflow.com/made-in-webflow/website/relume-timeline-cloneable)。
- Codeforces 图表可悬停或点击查看场次，也可用下方滑杆逐场浏览。读数方式参考 [Chart.js Tooltip](https://www.chartjs.org/docs/latest/configuration/tooltip.html)。

- 首屏保留 quchen 头像、轨道插画和主色，提供项目和竞赛的直达入口。四个成绩数字直接显示最终值。
- 奖项默认从早到晚排列，可以切换最新优先。年份和关键词可以一起使用。无 JavaScript 时保留完整清单。
- 项目区 6 张卡：`WAT—SONS / LAB`、Flightly、Study Archive、Deal Radar、Lab Experiments、Data-Driven Homepage（这座主页本身作为第 06 张自述卡保留）。正式项目封面是从线上页面真实截取的 5 张 WebP（`assets/projects/`），不重画界面；封面点击直达真实页面，文字区另给真实入口、源码与案卷链接。
- **Competitive Programming 已从项目区移到 02 竞赛区**，作为训练记录 `training` 展示；Codeforces 评分图也一起移到竞赛区。两个账号以实线和虚线区分，可以突出其中一条曲线，峰值始终显示。
- 时间线在宽屏上横向排列，在窄屏上改为纵向。正文在构建期生成，浏览器按节点位置绘制连线。
- 移动菜单支持 Tab、Escape 和焦点返回。关闭 JavaScript 时，移动导航也能直接使用普通锚点。
- 桌面开场动画在每个标签页首次访问时播放，可用键盘或点击跳过。移动端、减少动效、慢加载和直接访问区块时会直接呈现正文。

## 项目区更新（2026-12）

- `projects.json` 的 `visual` 支持 `cover`（真实截图封面）、`rating`（Codeforces 曲线）与 `none`（通栏文字）；当前项目卡只使用 `cover` 与 `none`——rating 图由 02 竞赛区的 `contests.json → training` 直接渲染。`cover` 需提供 `src / alt / altEn / href`，`check.mjs` 会校验截图文件存在且位于白名单。
- 5 张封面来自主站真实采集：`flighty.webp` 为 2026-12-24 的 **AERIAL JOURNAL / AERO Vol. 02.1** 新版，`wat-sons-lab.webp` 于 2026-12-26 重截（同步最新 Flightly 封面）；`study-archive.webp`、`deal-radar.webp`、`lab-bench.webp` 为 2026-12-20 采集。`wat-sons-lab.webp` 只截取 Selected Works 的首屏范围，不含未列入本页的项目。
- `verify.mjs` 校验 5 张封面加载、无空图位、无未获准本地位图；`tools/build-single.mjs` 会把封面内联成 data URI，离线单文件仍然完整。
- 沿用原有隐私闸门：已要求下线的项目、训练量统计与相关链接仍不进入个人主页；原有 `GONE` / `OFFLINE` 校验不变。

### 其它区块刷新（2026-12-26）

- **Hero**：eyebrow 补入 `Independent Systems`；lead 改为「能上线、能被点开、能被检验的项目与工具」。
- **About**：新增第三段，讲 2026 年如何把真实页面、来源与边界整理成案卷；Currently 的 `Building` 改为列出 `WAT—SONS / LAB`、Flightly、Study Archive、Deal Radar 与实验台；技能补入 TypeScript、React / Vite、GitHub Actions、SQLite，并补齐英文标签。
- **Timeline 2026 · BUILD**：由「把评分和竞赛记录整理进站点」更新为今年的项目与队长经历；三个 milestone 改为 `LAB / Flightly / Deal Radar`。
- 数据 `updatedAt` 更新为 `2026-12-26`；**没有新增未经核实的奖项或 rating 数据**：奖项仍为 23 条（竞赛 20 + 认证 3），Codeforces 峰值 2089、牛客 2225、CCF-CSP 355 保持不变。

## QUCHEN 标识系统

三层身份，**刻意不共用同一张图** —— 换了竞赛头像也不会动摇网站品牌：

| 层 | 代表 | 实现 | 用在哪 |
|---|---|---|---|
| **Avatar** | 这是我 | 二次元头像（原图裁头部） | 导航左上角 |
| **Mark** | 我的品牌 | `Q + Path` 抽象几何 | 页脚、favicon |
| **Logo** | 我的品牌 | Mark + `quchen` 文字 | 独立文件（OG / 分享） |

`Q` 的尾部不是普通一撇，而是一小段**带节点的路径** —— 和 Preloader「算法找路」、
Timeline「PATH SO FAR」里的 node 是同一个符号。整站的叙事因此闭环：

```
LOADING   PATH FOUND      算法找到了路
HERO      AI · ALGORITHMS · BUILDING
TIMELINE  PATH SO FAR     我走过的路
CONTACT   THE PATH CONTINUES
```

**颜色不写死**：`build.mjs` 从 `tokens.css` 里读出 `--accent` 注入 SVG，
改令牌时 logo / favicon 跟着变，不会两处各写一份。

| 决定 | 原因 |
|---|---|
| 头像不加 border / glow / shadow / 装饰框 | 它是全站唯一的彩色元素，本身够抢眼；再加壳子就从"签名"变成"装饰" |
| 头像裁到「脸占满圆」而不是「全身」 | 32px 下只有脸能认出来。试过三档，最紧的那档把头饰切掉了，最终取中间档 |
| favicon 用 `Q + Path` 而不是头像 | 需求 §8。16px 下画一张脸只会糊成一团；几何标识才立得住 |
| favicon 的 PNG 用 Pillow 手画，不引 cairosvg | 形状只有「环 + 曲线 + 点」，手画准确且不给构建加重依赖。生成后提交，构建期不需要 Python。改几何要重跑 `python tools/make-icons.py` |
| 位图白名单从 1 条扩到 5 条 | **精确路径**，不是"允许 png/webp"。没被引用的 `avatar-square.webp` 故意不列 —— 进公开仓库的应该只有线上真正用到的东西 |

## 证书编号不公开

证书编号本身是**个人标识** —— 拿到编号可以在主办方系统里查到具体的人。
所以它既不进 `src/data/*.json`，也不该出现在注释、README 或提交信息里
（写进注释等于换个地方重新发布一次）。

`check.mjs` 有硬断言：`src/data/*.json` 里出现
`3-4 位数字 + 2-5 位大写字母 + 2-4 位数字` 的组合即阻断推送。

**踩过的坑**：核验证书时顺手把编号写进了 award 的 `extra` 字段，
并且只改了源数据、忘了构建产物 `index.html` 也在仓库里 ——
结果编号散落在 15 个历史提交中，最后靠 `git filter-branch` 重写历史才清干净。
**核验归核验，发布归发布。**

## 品牌标记：为什么 favicon 和页脚用的不是同一个

2026-10 加入品牌字形 `屈臣`（`Wat-sons` → Watsons → 屈臣氏 的音译笔名）。
经过实测，两个标记**分工使用**：

**2026-10 用户决定：favicon 也用屈臣字形**（此前是 Q + Path）。实测数据如下，留档备查：

| 尺寸 | 屈臣字形 | 旧 Q + Path |
|---|---|---|
| **16px**（浏览器标签） | ❌ 糊成一团，认不出是哪个字 | ✅ 清楚 |
| **32px** | ⚠️ 能认出是「屈」，笔画开始粘连 | ✅ 清楚 |
| **48px 以上** | ✅ 清楚，印章质感 | ✅ 清楚 |

补救措施：favicon 里把字形**放大填充到 82%**（原来是 Q 环占 44%），
尽量多给笔画几个像素。16px 下仍然不可读 —— 这是笔画密度的硬限制，不是实现问题。
**如果哪天想换回**：把 `src/lib/brand.mjs` 的 `faviconSvg()` 恢复成环形+路径的版本即可。

其余用途分工不变：

| 用途 | 用哪个 |
|---|---|
| **favicon / apple-touch-icon** | **屈臣字形**（16–180px） |
| **页脚 / 分享 banner**（≥40px） | **屈臣字形**，`currentColor` 随主题（亮底黑墨 / 暗底白墨） |
| **Timeline node / Loading TARGET** | 仍是环形+节点，Q+Path 的叙事线保留 |

这不是折中 —— 成体系的品牌本来就是 wordmark 与 app icon 分开的。

**源文件位置**：手写源在 `src/brand/quchen-glyph.svg`（构建期拷到 `assets/brand/` 并内联进页脚）。
想换成 A 方案（Q 与屈融合的那个），把 `src/brand/quchen-glyph-a.svg` 的内容覆盖过去即可。

**注意**：这两个 SVG 是**位图自动描摹**出来的（路径点是整数坐标逐点走，不是贝塞尔曲线）。
表现为放大后有「墨迹毛边」—— 在印章语境下这是优点，但代价是不能改笔画粗细、不能做极简单线版本。

**Q + Path 的叙事线保留不动**：Timeline 的 node、Loading 里的 TARGET 仍是同一个环形+节点符号，
「PATH FOUND → PATH SO FAR → THE PATH CONTINUES」这条线没有被新字形打断。

## 页脚上线计时（SITE AGE）

**不是「服务器在线时长」** —— 静态站没有常驻进程，这个数字是**从首次发布那一刻起的墙钟时间**，
不能当可用性指标。页面 `title` 属性和代码注释里都写明了这一点。

### 改上线日期

只改一个地方 —— `src/data/profile.json`：

```json
"site": { "launchedAt": "2026-10-01T13:43:21Z" }
```

- 格式必须是**带时区的 ISO 8601**（`Z` 或 `+08:00`）。写 `2026-10-01` 会被当成 UTC 零点。
- 填 `null` 或删掉这一项 → 页脚整块自动消失，其它内容不受影响。
- 改完 `npm run build` 即可，不用动任何 JS/CSS。

**当前值的依据**（不是猜的）：GitHub Pages builds API 显示首次构建成功于
`2026-10-01T13:43:21Z`（北京时间 21:43:21），仓库创建于同日 `13:42:31Z`。
取「首次构建成功」而不是「仓库创建」—— 前者才是站点真正可访问的时刻。

### 计时逻辑

| 关注点 | 做法 |
|---|---|
| 基准 | 构建期把 `launchedAt` 注入 `data-since` 属性，**页面里不写死任何数字** |
| 计算 | 每秒用 `Date.now() − since` **现算绝对值**，不是每秒 +1 —— 不会累积漂移 |
| 后台/前台 | `visibilitychange` 切后台就 `clearInterval` 停表，回前台先补算再继续（挂起期间浏览器会把定时器节流到分钟级，靠这个事件纠正） |
| 清理 | `pagehide` 停止计时，`pageshow` 恢复 |
| 抖动 | `font-variant-numeric: tabular-nums` + 等宽字体，每秒刷新宽度不变 |
| 降级 | 日期非法 → JS `el.remove()`；无 JS → CSS 用 `html.js .site-age` 门控，整块不显示，不会挂着 `--:--:--` |
| 动效 | 只有一颗 12s 绕一圈的轨道节点；`prefers-reduced-motion` 下停 |

## 页面与数据

修改正文、项目、奖项或时间线后，运行 npm run page 更新静态页面和检查公开内容。评分记录来自本地 cf.json 的同步快照。日期接受 YYYY-MM 或 YYYY-MM-DD，按已知精度填写。

刷题小站部署在 `/quiz/` 子路径，源码与静态资源保存在 `quiz/` 目录。更改子站时，使用其项目目录运行 `node --test tests/smoke.test.mjs`；根目录 `npm run page` 仍负责生成并检查个人主页。刷题小站的题目数据随站点公开，答题进度及用户导入的题目留在各自浏览器中。

### 恢复「科研方向」区块

```
1. 把 _archive/v2-sections/research.mjs 拷回 src/sections/
2. 在 src/build.mjs 里 import 并注册该区块（注意后续区块的编号要顺延）
3. 在 src/data/profile.json 的 nav 里加回 { "id": "research", "label": "Research" }
4. 在 src/data/research.json 里给每个方向补 note
```
