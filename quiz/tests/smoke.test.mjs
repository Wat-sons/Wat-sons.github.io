import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const file = name => join(root, name);
const json = async name => JSON.parse(await readFile(file(name), "utf8"));

test("original 100 questions and every answer stay unchanged", async () => {
  const current = await readFile(file("blockchain/questions.js"), "utf8");
  const result = current.match(/const BASE_QUESTIONS = (\[[\s\S]*?\]);/);
  assert.ok(result, "question array must remain present");
  const questions = JSON.parse(result[1]);
  assert.equal(questions.length, 100);
  assert.equal(
    createHash("sha256").update(JSON.stringify(questions)).digest("hex"),
    "60bee1c87b4538b54d1c97f593a02848c849f02f23dc69bebd3ed58883d6e2f4"
  );
});

test("the imported question-bank schema and original answer range remain valid", async () => {
  const source = await readFile(file("blockchain/questions.js"), "utf8");
  const match = source.match(/const BASE_QUESTIONS = (\[[\s\S]*?\]);/);
  assert.ok(match);
  const questions = JSON.parse(match[1]);
  const ids = new Set();
  const categories = new Set();
  for (const [index, q] of questions.entries()) {
    assert.equal(q.id, index + 1);
    assert.equal(ids.has(q.id), false);
    ids.add(q.id);
    assert.equal(typeof q.q, "string");
    assert.ok(q.q.length > 0);
    assert.equal(q.options.length, 4);
    assert.ok(q.options.every(option => typeof option === "string" && option.length));
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4);
    assert.ok(q.cat && q.explain);
    categories.add(q.cat);
  }
  assert.equal(categories.size, 7);
});

test("the multi-bank registry resolves all built-in quiz routes", async () => {
  const banks = await json("banks.json");
  assert.equal(banks.siteName, "刷题小站");
  assert.deepEqual(
    banks.banks.map(({ id, storageKey, url, status }) => ({ id, storageKey, url, status })),
    [
      { id: "blockchain", storageKey: "blockchain_mcq_100_v1", url: "./blockchain/", status: "active" },
      { id: "xisi-thought", storageKey: "xisi_thought_346_v1", url: "./xisi/", status: "active" },
      { id: "network-exam", storageKey: "network_exam_sets_v1", url: "./network/", status: "active" },
      { id: "javaweb-stage", storageKey: "javaweb_stage_exercises_v1", url: "./javaweb/", status: "active" },
      { id: "javaweb-homework", storageKey: "javaweb_homework_61_v1", url: "./javaweb-homework/", status: "active" }
    ]
  );
  const home = await readFile(file("assets/home.js"), "utf8");
  const fallback = home.match(/const FALLBACK_BANKS = (\{[\s\S]*?\n\};)/)?.[1];
  assert.ok(fallback);
  const fallbackBanks = vm.runInNewContext(`(${fallback.slice(0, -1)})`);
  assert.deepEqual(JSON.parse(JSON.stringify(fallbackBanks.banks.map(({ id, url }) => ({ id, url })))), [
    { id: "blockchain", url: "./blockchain/" },
    { id: "xisi-thought", url: "./xisi/" },
    { id: "network-exam", url: "./network/" },
    { id: "javaweb-stage", url: "./javaweb/" },
    { id: "javaweb-homework", url: "./javaweb-homework/" }
  ]);
});

test("all app entries have valid installation manifests and PNG icons", async () => {
  for (const [folder, manifestFile] of [["", "manifest.webmanifest"], ["blockchain/", "blockchain/manifest.webmanifest"], ["", "xisi/manifest.webmanifest"], ["", "network/manifest.webmanifest"], ["", "javaweb/manifest.webmanifest"], ["", "javaweb-homework/manifest.webmanifest"]]) {
    const manifest = await json(manifestFile);
    assert.equal(manifest.theme_color, "#F0EEE7");
    assert.equal(manifest.start_url, "./");
    assert.ok(manifest.name);
    for (const size of [192, 512]) {
      assert.ok(manifest.icons.some(icon => icon.sizes === size + "x" + size));
      const signature = await readFile(file(folder + "icon-" + size + ".png"));
      assert.deepEqual([...signature.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
    }
  }
});

test("all UI assets and the local question templates are present", async () => {
  const names = [
    "assets/site.css", "assets/site.js", "assets/home.css", "assets/home.js",
    "assets/mark.svg", "assets/ascent.webp", "assets/noto-display.woff2", "assets/noto-OFL.txt",
    "assets/cloud-core.js", "assets/cloud-api.js", "assets/cloud.js", "assets/cloud.css",
    "blockchain/index.html", "blockchain/quiz.css", "blockchain/quiz.js",
    "blockchain/questions.js", "blockchain/import.js",
    "blockchain/vendor/mammoth.browser.min.js", "blockchain/vendor/xlsx.full.min.js",
    "blockchain/templates/题目导入模板.docx", "blockchain/templates/题目导入模板.xlsx",
    "xisi/index.html", "xisi/questions.js", "xisi/manifest.webmanifest", "xisi/sw.js",
    "network/index.html", "network/questions.js", "network/manifest.webmanifest", "network/sw.js",
    "javaweb/index.html", "javaweb/questions.js", "javaweb/manifest.webmanifest", "javaweb/sw.js",
    "javaweb/import-report.json", "exports/Web系统与技术-题库导入.json",
    "javaweb-homework/index.html", "javaweb-homework/questions.js",
    "javaweb-homework/manifest.webmanifest", "javaweb-homework/sw.js",
    "javaweb-homework/import-report.json", "javaweb-homework/images/comprehensive-practice.jpg",
    "cloud/worker.mjs", "cloud/wrangler.toml", "cloud/pages/_worker.js"
  ];
  for (const name of names) assert.ok((await stat(file(name))).size > 0, name);
  for (const ext of ["docx", "xlsx"]) {
    const template = await readFile(file("blockchain/templates/题目导入模板." + ext));
    assert.deepEqual([...template.subarray(0, 4)], [80, 75, 3, 4]);
  }
});

test("offline updates only touch this site's caches, preserving unrelated apps", async () => {
  const worker = await readFile(file("assets/offline.js"), "utf8");
  assert.match(worker, /const prefix = "quiz-hub:" \+ root\.pathname \+ ":"/);
  assert.match(worker, /key\.startsWith\(prefix\) && key !== version/);
  assert.match(worker, /await cache\.addAll\(missing/);
  assert.match(worker, /"xisi\/questions\.js"/);
  assert.match(worker, /"network\/questions\.js"/);
  assert.match(worker, /"javaweb\/questions\.js"/);
  assert.match(worker, /"javaweb-homework\/questions\.js"/);
  assert.match(worker, /"assets\/cloud\.js"/);
  assert.match(worker, /const version = prefix \+ "paper-11"/);
  assert.doesNotMatch(worker, /caches\.keys\(\)\.then\(keys =>\s*Promise\.all\(keys\.map/);
  const rootWorker = await readFile(file("sw.js"), "utf8");
  const quizWorker = await readFile(file("blockchain/sw.js"), "utf8");
  assert.match(rootWorker, /importScripts\("\.\/assets\/offline\.js"\)/);
  assert.match(quizWorker, /importScripts\("\.\.\/assets\/offline\.js"\)/);
});

test("import/reset keep the original local-storage format and treat imported text as text", async () => {
  const app = await readFile(file("blockchain/quiz.js"), "utf8");
  const loader = await readFile(file("blockchain/import.js"), "utf8");
  assert.match(app, /dataset\.storageKey \|\| "blockchain_mcq_100_v1"/);
  assert.match(app, /importedQuestions: QUESTIONS\.slice\(BASE_COUNT\)/);
  assert.match(app, /cat: q\.cat, type: q\.type/);
  assert.match(app, /name\.textContent = cat/);
  assert.match(loader, /答案|answer/);
  assert.match(loader, /parseDocxFile/);
  assert.match(loader, /parseExcelFile/);
  assert.match(loader, /function bindImport/);
  assert.match(app, /bindImport\(\)/);
});

test("DOCX/XLSX question import accepts single, multiple, judge, and up to eight options", async () => {
  const source = await readFile(file("blockchain/import.js"), "utf8");
  const api = vm.runInNewContext(`(() => { ${source}\nreturn {parseRows, parseDocxLines, normalizeQuestionData}; })()`);
  const parsed = [], errors = [], seen = new Set();
  api.parseRows([
    ["题型", "题目", "A", "B", "C", "D", "E", "F", "G", "H", "答案"],
    ["单选题", "单选题干", "甲", "乙", "", "", "", "", "", "", "B"],
    ["多选题", "多选题干", "甲", "乙", "丙", "丁", "", "", "", "", "A、C"],
    ["判断题", "判断题干", "", "", "", "", "", "", "", "", "对"],
    ["单选题", "八选项题干", "甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "H"]
  ], "test", parsed, errors, seen);
  assert.deepEqual(errors, []);
  const portable = JSON.parse(JSON.stringify(parsed));
  assert.deepEqual(portable.map(q => q.type), ["single", "multi", "judge", "single"]);
  assert.deepEqual(portable.map(q => q.answer), [1, [0, 2], 0, 7]);
  assert.deepEqual(portable[2].options, ["对", "错"]);
  assert.equal(portable[3].options.length, 8);

  const wordQuestions = [], wordErrors = [];
  api.parseDocxLines([
    "1. Word 多选题干", "题型：多选题", "A. 选项甲", "B. 选项乙", "C. 选项丙", "答案：A、C",
    "2. Word 判断题干", "题型：判断题", "答案：错"
  ], wordQuestions, wordErrors, new Set());
  assert.deepEqual(wordErrors, []);
  const wordPortable = JSON.parse(JSON.stringify(wordQuestions));
  assert.deepEqual(wordPortable.map(q => q.type), ["multi", "judge"]);
  assert.deepEqual(wordPortable.map(q => q.answer), [[0, 2], 1]);
  const restored = JSON.parse(JSON.stringify([
    api.normalizeQuestionData({q: "已保存多选题", type: "multi", options: ["甲", "乙", "丙"], answer: [0, 2]}),
    api.normalizeQuestionData({q: "已保存判断题", type: "judge", options: ["对", "错"], answer: 1})
  ]));
  assert.deepEqual(restored.map(q => q.type), ["multi", "judge"]);
});

test("the updated Xisi question bank imports all three question types with valid answers", async () => {
  const source = await readFile(file("xisi/questions.js"), "utf8");
  const match = source.match(/const BASE_QUESTIONS = (\[[\s\S]*?\]);/);
  assert.ok(match);
  const questions = JSON.parse(match[1]);
  assert.equal(questions.length, 346);
  assert.deepEqual(
    Object.fromEntries(["single", "multi", "judge"].map(type => [type, questions.filter(q => q.type === type).length])),
    { single: 198, multi: 140, judge: 8 }
  );
  for (const [index, q] of questions.entries()) {
    assert.equal(q.id, index + 1);
    assert.ok(q.cat && q.q && q.source);
    assert.ok(q.options.length >= 2 && q.options.every(Boolean));
    const valid = Number.isInteger(q.answer)
      ? q.answer >= 0 && q.answer < q.options.length
      : Array.isArray(q.answer) && q.answer.length > 0 && q.answer.every(n => Number.isInteger(n) && n >= 0 && n < q.options.length);
    assert.ok(valid, `invalid answer on question ${q.id}`);
    if (q.type === "multi") assert.ok(Array.isArray(q.answer));
    else assert.ok(Number.isInteger(q.answer));
    if (q.type === "judge") assert.deepEqual(q.options, ["对", "错"]);
  }

  const quiz = await readFile(file("blockchain/quiz.js"), "utf8");
  const fn = quiz.match(/function answersMatch\(q, selected\) \{[\s\S]*?\n\}/)?.[0];
  assert.ok(fn);
  const answersMatch = vm.runInNewContext(`(${fn})`);
  assert.equal(answersMatch({ type: "single", answer: 2 }, 2), true);
  assert.equal(answersMatch({ type: "judge", answer: 0 }, 1), false);
  assert.equal(answersMatch({ type: "multi", answer: [0, 2, 4] }, [4, 0, 2]), true);
  assert.equal(answersMatch({ type: "multi", answer: [0, 2, 4] }, [0, 2]), false);
});

test("the network exam bank has the expected deduplicated question mix", async () => {
  const source = await readFile(file("network/questions.js"), "utf8");
  const match = source.match(/const BASE_QUESTIONS = (\[[\s\S]*?\]);/);
  assert.ok(match);
  const questions = JSON.parse(match[1]);
  assert.equal(questions.length, 1581);
  assert.deepEqual(
    Object.fromEntries(["single", "multi", "judge"].map(type => [type, questions.filter(q => q.type === type).length])),
    { single: 1205, multi: 34, judge: 342 }
  );
  assert.equal(new Set(questions.map(q => q.cat)).size, 9);
  const keys = new Set();
  for (const [index, q] of questions.entries()) {
    assert.equal(q.id, index + 1);
    assert.ok(q.cat && q.q && q.explain && q.source);
    assert.ok(q.options.length >= 2 && q.options.length <= 8 && q.options.every(Boolean));
    const valid = Number.isInteger(q.answer)
      ? q.answer >= 0 && q.answer < q.options.length
      : Array.isArray(q.answer) && q.answer.length > 1 && q.answer.every(n => Number.isInteger(n) && n >= 0 && n < q.options.length);
    assert.ok(valid, `invalid answer on question ${q.id}`);
    if (q.type === "multi") assert.ok(Array.isArray(q.answer));
    else assert.ok(Number.isInteger(q.answer));
    if (q.type === "judge") assert.deepEqual(q.options, ["对", "错"]);
    const key = q.q.replace(/\s+/g, "") + "\n" + [...q.options].map(o => o.replace(/\s+/g, "")).sort().join("\n");
    assert.equal(keys.has(key), false, `duplicate question ${q.id}`);
    keys.add(key);
  }
});

test("every quiz page loads the cloud module and points at the reachable OAuth relay", async () => {
  for (const [page, src] of [
    ["index.html", "assets/cloud.js"],
    ["blockchain/index.html", "../assets/cloud.js"],
    ["xisi/index.html", "../assets/cloud.js"],
    ["network/index.html", "../assets/cloud.js"],
    ["javaweb/index.html", "../assets/cloud.js"],
    ["javaweb-homework/index.html", "../assets/cloud.js"]
  ]) {
    const html = await readFile(file(page), "utf8");
    assert.ok(html.includes('type="module" src="' + src + '"'), page);
  }
  const cloud = await readFile(file("assets/cloud.js"), "utf8");
  assert.match(cloud, /clientId: "Ov23lisPy2hxlOPtxjnZ"/);
  assert.match(cloud, /workerUrl: "https:\/\/study-archive-auth-pages\.pages\.dev"/);
  assert.match(cloud, /"javaweb_stage_exercises_v1"/);
  assert.match(cloud, /"javaweb_homework_61_v1"/);
  assert.doesNotMatch(cloud, /study-archive-auth\.2673052046\.workers\.dev/);
  const worker = await readFile(file("cloud/worker.mjs"), "utf8");
  assert.match(worker, /client_secret: env\.GITHUB_CLIENT_SECRET/);
});

test("the network figure questions reference shipped, valid PNG images", async () => {
  const source = await readFile(file("network/questions.js"), "utf8");
  const match = source.match(/const BASE_QUESTIONS = (\[[\s\S]*?\]);/);
  assert.ok(match);
  const questions = JSON.parse(match[1]);
  const expected = new Map([
    [287, "q287.png"], [518, "q518.png"], [938, "q938.png"], [944, "q938.png"],
    [951, "q951.png"], [959, "q959.png"], [967, "q967.png"],
    [1562, "q1562.png"], [1575, "q1575.png"]
  ]);
  const referenced = new Set();
  for (const q of questions.filter(item => Array.isArray(item.images) && item.images.length)) {
    assert.ok(expected.has(q.id), `unexpected figure question ${q.id}`);
    assert.deepEqual(q.images, ["./network-images/" + expected.get(q.id)]);
    assert.ok(q.imageAlt);
    referenced.add(expected.get(q.id));
  }
  assert.equal(referenced.size, 8);
  for (const name of referenced) {
    const bytes = await readFile(file("network/network-images/" + name));
    assert.ok(bytes.length > 1000, name);
    assert.deepEqual([...bytes.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  }
  const app = await readFile(file("blockchain/quiz.js"), "utf8");
  assert.match(app, /function renderQuestionFigures\(q\)/);
  assert.match(app, /questionText"\)\.insertAdjacentElement\("afterend", host\)/);
  const css = await readFile(file("blockchain/quiz.css"), "utf8");
  assert.match(css, /\.q-figure img/);
});

test("the audited network answer corrections are applied", async () => {
  const source = await readFile(file("network/questions.js"), "utf8");
  const match = source.match(/const BASE_QUESTIONS = (\[[\s\S]*?\]);/);
  assert.ok(match);
  const questions = JSON.parse(match[1]);
  const expected = {
    64: 1, 298: 0, 418: 0, 438: 1, 491: 2, 492: 1, 536: 3, 537: 1,
    557: 0, 628: 3, 700: [0, 1, 3], 755: 0, 1268: 3, 1290: 0, 1359: 0,
    1003: 1, 1032: 2, 1045: 0, 1047: 1, 1049: 1, 1050: 3, 1096: 1,
    1101: 1, 1104: 0, 1112: 3, 1119: 3, 1124: 0, 1367: 0, 1461: 1, 384: 2
  };
  for (const [id, answer] of Object.entries(expected)) {
    assert.deepEqual(questions[Number(id) - 1].answer, answer, `answer for #${id}`);
    assert.match(questions[Number(id) - 1].explain, /答案订正：/, `note for #${id}`);
  }
});

test("the JavaWeb bank contains six modules and all six question types", async () => {
  const source = await readFile(file("javaweb/questions.js"), "utf8");
  const match = source.match(/const BASE_QUESTIONS = (\[[\s\S]*?\]);/);
  assert.ok(match);
  const questions = JSON.parse(match[1]);
  assert.equal(questions.length, 187);
  assert.deepEqual(
    Object.fromEntries(["single", "multi", "judge", "fill", "short", "code"].map(type => [type, questions.filter(q => q.type === type).length])),
    { single: 53, multi: 4, judge: 45, fill: 56, short: 16, code: 13 }
  );
  assert.deepEqual(
    Object.fromEntries([...new Set(questions.map(q => q.cat))].map(cat => [cat, questions.filter(q => q.cat === cat).length])),
    {
      "第1章 网页开发基础": 29,
      "第2章 Web应用构建与部署基础": 45,
      "第3章 Servlet": 33,
      "第4章 会话及会话技术": 24,
      "第5章 JSP": 33,
      "第9章 数据库编程": 23,
    }
  );
  const keys = new Set();
  for (const [index, q] of questions.entries()) {
    assert.equal(q.id, index + 1);
    assert.ok(q.cat && q.q && q.source);
    assert.equal(typeof q.explain, "string");
    const key = q.type + "\n" + q.q.replace(/\s+/g, "");
    assert.equal(keys.has(key), false, `duplicate question ${q.id}`);
    keys.add(key);
    if (["single", "multi", "judge"].includes(q.type)) {
      assert.ok(q.options.length >= 2 && q.options.every(Boolean));
      if (q.type === "multi") {
        assert.ok(Array.isArray(q.answer) && q.answer.length > 1);
        assert.ok(q.answer.every(i => Number.isInteger(i) && i >= 0 && i < q.options.length));
      } else {
        assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length);
      }
      if (q.type === "judge") assert.deepEqual(q.options, ["对", "错"]);
    } else if (q.type === "fill") {
      assert.ok(q.q.includes("____"));
      assert.ok(typeof q.answer === "string" && q.answer.length > 0);
      if (q.accept) assert.ok(Array.isArray(q.accept) && q.accept.every(Boolean));
    } else {
      assert.equal(q.options, undefined);
      assert.ok(typeof q.answer === "string" && q.answer.length > 20);
    }
  }

  const corrected = questions.find(q => q.source.includes("第6章选择第3题"));
  assert.equal(corrected.cat, "第5章 JSP");
  assert.equal(corrected.options[corrected.answer], "java.lang.Throwable");
  const code = questions.find(q => q.type === "code" && q.source.includes("第28题"));
  assert.match(code.q, /var arr = \["cv", "nlp", "asr"\];/);
  assert.match(code.answer, /ReferenceError/);

  const report = await json("javaweb/import-report.json");
  assert.equal(report.finalCount, 187);
  assert.equal(report.duplicatesRemoved, 9);
  const backup = await json("exports/Web系统与技术-题库导入.json");
  assert.equal(backup.title, "Web系统与技术 · 阶段题库");
  assert.equal(backup.questions.length, 187);
});

test("the JavaWeb homework bank preserves six assignments, official objective keys and self-graded projects", async () => {
  const source = await readFile(file("javaweb-homework/questions.js"), "utf8");
  const match = source.match(/const BASE_QUESTIONS = (\[[\s\S]*?\]);/);
  assert.ok(match);
  const questions = JSON.parse(match[1]);
  assert.equal(questions.length, 61);
  assert.deepEqual(
    Object.fromEntries(["single", "multi", "judge", "fill", "short", "code"].map(type => [type, questions.filter(q => q.type === type).length])),
    { single: 20, multi: 5, judge: 11, fill: 10, short: 3, code: 12 }
  );
  assert.deepEqual(
    Object.fromEntries([...new Set(questions.map(q => q.cat))].map(cat => [cat, questions.filter(q => q.cat === cat).length])),
    {
      "网页开发基础知识点1-6练习": 2,
      "CSS练习": 1,
      "第三章 servlet知识点练习": 2,
      "第4章 会话及会话技术 测试题": 28,
      "数据库编程": 27,
      "综合练习": 1,
    }
  );
  for (const [index, q] of questions.entries()) {
    assert.equal(q.id, index + 1);
    assert.ok(q.cat && q.q && q.source);
    assert.ok(q.answer !== undefined && q.answer !== null && q.answer !== "");
    if (["single", "multi", "judge"].includes(q.type)) {
      assert.ok(q.options.length >= 2);
      if (q.type === "multi") {
        assert.ok(Array.isArray(q.answer) && q.answer.length > 1);
        assert.ok(q.answer.every(i => Number.isInteger(i) && i >= 0 && i < q.options.length));
      } else {
        assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length);
      }
      if (q.type === "judge") assert.deepEqual(q.options, ["对", "错"]);
    } else if (q.type === "fill") {
      assert.ok(Array.isArray(q.blanks) && q.blanks.length > 0);
      assert.ok(q.blanks.every(values => Array.isArray(values) && values.length > 0));
      assert.equal(q.answer, q.blanks.map(values => values[0]).join("；"));
    }
  }
  assert.equal(questions.filter(q => q.type === "fill" && q.blanks.length > 1).length, 6);
  assert.equal(questions.filter(q => q.type === "short" || q.type === "code").length, 15);
  assert.equal(questions.filter(q => q.referenceUnavailable).length, 6);
  for (const q of questions.filter(item => ["short", "code"].includes(item.type))) {
    assert.ok(q.answer.length > 10);
    if (!q.referenceUnavailable) assert.ok(q.answer.length > 80);
  }
  assert.equal(questions[60].cat, "综合练习");
  assert.equal(questions[60].type, "code");
  assert.deepEqual(questions[60].images, ["./images/comprehensive-practice.jpg"]);
  assert.ok(questions[60].imageAlt);
  assert.ok((await stat(file("javaweb-homework/images/comprehensive-practice.jpg"))).size > 10000);
  assert.match(questions[60].q, /服装数据后台管理/);
  assert.ok(questions.some(q => q.referenceUnavailable && /平台未提供官方参考答案/.test(q.answer)));
  const report = await json("javaweb-homework/import-report.json");
  assert.equal(report.questionCount, 61);
  assert.equal(report.objectiveWithPlatformAnswer, 46);
  assert.equal(report.subjectiveWithPlatformReference, 9);
  assert.equal(report.subjectiveWithoutPlatformReference, 6);
});

test("fill answers ignore punctuation/case and written questions use self-grading", async () => {
  const quiz = await readFile(file("blockchain/quiz.js"), "utf8");
  const fn = quiz.match(/function answersMatch\(q, selected\) \{[\s\S]*?\n\}/)?.[0];
  assert.ok(fn);
  const answersMatch = vm.runInNewContext(`(${fn})`);
  assert.equal(answersMatch({ type: "fill", answer: "<jsp:useBean>" }, "jsp:usebean"), true);
  assert.equal(answersMatch({ type: "fill", answer: "响应体", accept: ["响应正文"] }, "响应正文"), true);
  assert.equal(answersMatch({ type: "fill", answer: "src" }, "SRC属性"), false);
  assert.equal(answersMatch({ type: "short", answer: "参考答案" }, { verdict: "correct", text: "我的答案" }), true);
  assert.equal(answersMatch({ type: "code", answer: "参考答案" }, { verdict: "wrong", text: "我的代码" }), false);
  assert.equal(answersMatch({ type: "short", answer: "参考答案" }, null), false);
  const multiBlank = { type: "fill", answer: "获取连接；处理结果", blanks: [["获取连接"], ["处理结果"]] };
  assert.equal(answersMatch(multiBlank, "获取连接; 处理结果"), true);
  assert.equal(answersMatch(multiBlank, "获取连接，处理结果"), true);
  assert.equal(answersMatch(multiBlank, "处理结果"), false);
  assert.equal(answersMatch(multiBlank, "获取连接；处理结果；多写一个"), false);
  const punctuationBlank = { type: "fill", answer: "?；拼接", blanks: [["?"], ["拼接"]] };
  assert.equal(answersMatch(punctuationBlank, "?；拼接"), true);
  assert.equal(answersMatch(punctuationBlank, "拼接"), false);
});

test("the quiz UI labels source numbers and guides written-answer questions", async () => {
  const quiz = await readFile(file("blockchain/quiz.js"), "utf8");
  assert.match(quiz, /function renderQuestionSource\(q\)/);
  assert.match(quiz, /原题出处 · /);
  assert.match(quiz, /function renderAnswerGuide\(q\)/);
  assert.match(quiz, /简答题：先在下方文本框写下你的答案/);
  assert.match(quiz, /查看参考答案.*没答对，加入错题本/);
  assert.match(quiz, /select\.id = "typeFilter"/);
  assert.match(quiz, /if \(state\.typeFilter !== "all" && q\.type !== state\.typeFilter\) return false;/);
  assert.match(quiz, /暂无官方参考答案/);
  assert.match(quiz, /q\.referenceUnavailable \? "查看说明" : "查看参考答案"/);
  const css = await readFile(file("blockchain/quiz.css"), "utf8");
  assert.match(css, /\.question-source/);
  assert.match(css, /\.answer-guide/);
  assert.match(css, /\.type-filter select/);
  const report = await json("javaweb/import-report.json");
  assert.equal(report.knowledgeGraphUpdate.changedNodes, 13);
  assert.equal(report.knowledgeGraphUpdate.topologyChanged, false);
});
