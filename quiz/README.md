# 刷题小站

一个以题库目录为入口的纯静态学习空间。选择题库即可开始练习、模拟考试和复盘错题。页面不依赖构建工具或外部运行时服务。

## 本地打开

可直接打开根目录的 index.html。题库、键盘操作、错题本和本地记录在 file:// 下也可以使用。

浏览器的安全规定会禁用 file:// 下的 Service Worker，因此离线缓存与安装入口需要 localhost 或 HTTPS。在项目根目录运行：

```powershell
python -m http.server 8000
```

然后访问 http://localhost:8000/。发布到 GitHub Pages 的 HTTPS 站点后也支持安装和缓存离线资源。

## 设计与资源

- 纸面色、瑞士网格、中文字排与朱红色强调构成两页共用的视觉语言。
- 首屏建筑为原创构图，使用 Polygon 的 CC0 混凝土纹理制作。
- 本地中文标题字形是思源黑体 / Noto Sans SC 子集，附 SIL Open Font License。
- 页面代码以无框架 JavaScript、CSS 与语义 HTML 编写，不需要依赖安装。

## 页面

- index.html 按 banks.json 中的注册信息动态读取题库、搜索标签和内容，并从 storageKey 显示浏览器进度。
- blockchain/index.html 是区块链刷题页。内置 100 题完整保留，继续使用原有 blockchain_mcq_100_v1 存储键。
- xisi/index.html 是习思想自测题库，共 346 题，分为 198 道单选、140 道多选和 8 道判断题，覆盖 18 个章节。支持练习、考试、错题本、DOCX/XLSX 导入和独立本地记录。
- network/index.html 是计算机网络试卷题库，共 1581 题（1205 单选、34 多选、342 判断），按 9 个章节分类。
- javaweb/index.html 是 Web 系统与技术综合题库，共 248 题：原阶段题库 187 题 + 雨课堂 6 份作业 61 题，按课程图谱的 6 个知识模块分类。题型为 73 单选、9 多选、56 判断、66 填空、19 简答、25 代码/综合。雨课堂 61 题含 46 道带平台答案与解析的客观题、15 道自评主观题（其中 9 道有平台参考要点，6 道没有官方参考答案）；多空填空题按空号顺序用分号分隔作答。
- 四个题库共用答题页面逻辑与样式，题库数据和 localStorage 键彼此独立。
- 首页和四个题库页各自提供 PWA manifest，Service Worker 按本站点作用域缓存整站静态资源。

## 导入

Excel 与 Word 均支持「题目、A、B、答案」表头，可选「题型、C–H、分类、解析、来源」，可导入单选、多选、判断题以及 2–8 个选项。JSON 题库备份还可保留填空、简答和代码/综合题。页面内置解析库，导入文件仅在本地解析，先预览再写入浏览器 localStorage。习思想题库随网站发布的 346 道题存放在 xisi/questions.js，源 Excel 无需上传，更新题库时可使用 scripts/convert-question-bank.py 重新生成。Web 系统与技术题库的 248 道题（187 阶段题 + 61 雨课堂作业）存放在 javaweb/questions.js；完整的单文件 JSON 导入版位于 `exports/Web系统与技术-题库导入.json`。

区块链题库继续使用原有 `blockchain_mcq_100_v1` 数据键。习思想题库使用独立的 `xisi_thought_346_v1` 数据键，计算机网络题库使用 `network_exam_sets_v1`，Web 系统与技术题库使用 `javaweb_stage_exercises_v1`（现含阶段题与雨课堂作业）。使用「重新开始」会清空作答和错题记录，但保留导入题目。「清除导入题目」则单独移除导入内容。

## 云同步

导航里的「云同步」提供可选的 GitHub 登录。用户用 GitHub 账号登录后，可把答题进度、错题本和导入题目同步到自己的 Secret Gist 或私有 GitHub 仓库；未登录仍只保存在当前浏览器。技术方案、OAuth 部署和冲突合并规则见 [docs/CLOUD-SYNC.md](docs/CLOUD-SYNC.md)。

## GitHub Pages

本站与个人主页共用 GitHub Pages，刷题小站部署在 `/quiz/` 子路径。将更改推送到 `main` 分支后，GitHub Pages 会发布更新。题库内容包含在仓库中的 JavaScript 数据文件里；未登录时，浏览器内的作答和导入记录保存在访客自己的设备上。
