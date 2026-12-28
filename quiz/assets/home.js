const $ = id => document.getElementById(id);

// The same fallback as the original site also works when opened via file://.
const FALLBACK_BANKS = {
  "siteName": "刷题小站",
  "tagline": "选择题库，开始刷题",
  "banks": [
    {
      "id": "blockchain",
      "title": "区块链期末刷题",
      "subtitle": "100 道选择题 · 错题本 · 可导入新题",
      "description": "覆盖区块链概述、密码学、比特币、网络、共识、以太坊、应用七大模块，支持练习、考试、错题本和 DOCX/XLSX 导入。",
      "url": "./blockchain/",
      "badge": "100 题",
      "tags": [
        "选择题",
        "错题本",
        "PWA",
        "DOCX/XLSX 导入"
      ],
      "storageKey": "blockchain_mcq_100_v1",
      "status": "active"
    },
    {
      "id": "xisi-thought",
      "title": "习思想自测题库",
      "subtitle": "346 道题 · 章节自测",
      "description": "2026 版自测题库，覆盖导论与第一至第十七章，包含单选、多选和判断题。支持练习、考试、错题本和 DOCX/XLSX 导入。",
      "url": "./xisi/",
      "badge": "346 题",
      "tags": [
        "习思想",
        "单选题",
        "多选题",
        "判断题",
        "错题本",
        "PWA",
        "DOCX/XLSX 导入"
      ],
      "storageKey": "xisi_thought_346_v1",
      "status": "active"
    },
    {
      "id": "network-exam",
      "title": "计算机网络试卷",
      "subtitle": "1581 道客观题 · 9 个章节",
      "description": "整理自《计算机网络》试卷 PDF：83 套试卷，1581 道不重复的单选题、多选题和判断题，覆盖 9 个章节，支持练习、考试和错题本。",
      "url": "./network/",
      "badge": "1581 题",
      "tags": [
        "计算机网络",
        "单选题",
        "多选题",
        "判断题",
        "错题本",
        "PWA"
      ],
      "storageKey": "network_exam_sets_v1",
      "status": "active"
    },
    {
      "id": "javaweb-stage",
      "title": "Web系统与技术",
      "subtitle": "187 道题 · 6 个知识模块",
      "description": "Web 系统与技术阶段题库：53 单选、4 多选、45 判断、56 填空、16 简答、13 代码/综合，覆盖网页开发基础、Web 应用构建与部署、Servlet、会话、JSP 与数据库编程。",
      "url": "./javaweb/",
      "badge": "187 题",
      "tags": [
        "Web系统与技术",
        "JavaWeb",
        "单选",
        "多选",
        "判断",
        "填空",
        "简答",
        "编程",
        "错题本",
        "PWA"
      ],
      "storageKey": "javaweb_stage_exercises_v1",
      "status": "active"
    },
    {
      "id": "javaweb-homework",
      "title": "Web系统与技术 · 雨课堂作业",
      "subtitle": "61 道作业原题 · 6 份作业",
      "description": "雨课堂 6 份作业共 61 题：46 道客观题带平台答案与解析，15 道主观题自评。覆盖网页开发基础、CSS、Servlet、会话、数据库编程和综合练习。",
      "url": "./javaweb-homework/",
      "badge": "61 题",
      "tags": [
        "Web系统与技术",
        "雨课堂",
        "作业题",
        "单选",
        "多选",
        "判断",
        "填空",
        "简答",
        "代码 / 综合",
        "错题本",
        "PWA"
      ],
      "storageKey": "javaweb_homework_61_v1",
      "status": "active"
    }
  ]
};

let banksData = FALLBACK_BANKS;
const available = bank => bank.status !== "coming" && bank.url;
const tagsOf = bank => Array.isArray(bank.tags) ? bank.tags : [];
const canImport = bank => tagsOf(bank).some(tag => /导入|xlsx|docx/i.test(tag));

function readProgress(bank) {
  let saved = {};
  if (bank.storageKey) {
    try {
      saved = JSON.parse(localStorage.getItem(bank.storageKey)) || {};
    } catch { /* Storage can be blocked or unavailable. */ }
  }
  const answers = Array.isArray(saved.answers) ? saved.answers : [];
  const imported = Array.isArray(saved.importedQuestions) ? saved.importedQuestions.length : 0;
  const done = answers.filter((answer, i) => {
    if (Array.isArray(answer)) return answer.length && (saved.mode === "exam" || saved.confirmed?.[i]);
    if (answer && typeof answer === "object") return answer.verdict === "correct" || answer.verdict === "wrong";
    return answer !== null && answer !== undefined;
  }).length;
  const wrong = Array.isArray(saved.wrongBook) ? saved.wrongBook.length : 0;
  const count = Number(String(bank.badge || "").match(/\d+/)?.[0]);
  const total = count ? count + imported : answers.length;
  return { done, wrong, total, submitted: saved.submitted };
}

function destination(bank, action = "") {
  const url = new URL(bank.url, location.href);
  if (url.protocol === "file:" && url.pathname.endsWith("/")) url.pathname += "index.html";
  if (action) url.hash = action;
  return url.href;
}

function renderBank(bank, index) {
  const row = $("bankTemplate").content.firstElementChild.cloneNode(true);
  const find = selector => row.querySelector(selector);
  const { done, wrong, total, submitted } = readProgress(bank);
  const title = bank.title || "未命名题库";
  const count = total ? total + " Questions" : bank.badge;
  const progress = total ? Math.min(100, Math.round(100 * done / total)) : 0;
  find(".bank-number").textContent = String(index + 1).padStart(2, "0");
  find("h3").textContent = title;
  find(".bank-code").textContent = [bank.id?.replace(/[-_]/g, " "), count].filter(Boolean).join("  /  ");
  find(".description").textContent = bank.description || bank.subtitle || "";
  for (const tag of tagsOf(bank)) {
    const item = document.createElement("li");
    item.textContent = tag;
    find(".tags").append(item);
  }

  find(".bank-status").hidden = !bank.storageKey || !available(bank);
  find(".percentage").textContent = total ? progress + "%" : "";
  find(".track").hidden = !total;
  find(".track i").style.width = progress + "%";
  find(".done").textContent = total ? `已答 ${done} / ${total} 题` : `已答 ${done} 题`;
  find(".marked").textContent = `错题本 ${wrong} 题`;

  const link = find(".enter");
  let label = "即将上线";
  if (available(bank)) {
    label = submitted || (total && done >= total) ? "回顾练习" : done ? "继续练习" : "开始练习";
    link.href = destination(bank);
  } else {
    link.setAttribute("aria-disabled", "true");
  }
  link.querySelector("span").textContent = label;
  link.setAttribute("aria-label", label + "，" + title);
  return row;
}

function renderBanks() {
  const filterText = $("searchInput").value;
  const q = filterText.trim().toLowerCase();
  const rows = document.createDocumentFragment();
  banksData.banks.forEach((bank, index) => {
    const hay = [bank.title, bank.subtitle, bank.description, ...tagsOf(bank)].join(" ").toLowerCase();
    if (!q || hay.includes(q)) rows.append(renderBank(bank, index));
  });
  const count = rows.childElementCount;
  $("bankGrid").replaceChildren(rows);
  $("bankCount").textContent = `${q ? "匹配" : "共"} ${count} 个题库`;
  $("empty").hidden = count !== 0;
  $("emptyMessage").textContent = q ? "没有匹配的题库，试试其他名称或标签。" : "暂时还没有题库。";
  $("resetSearch").hidden = !q;
  $("clearSearch").hidden = !filterText;
  $("openImport").hidden = !banksData.banks.some(bank => available(bank) && canImport(bank));
}

async function loadBanks() {
  if (location.protocol !== "file:") {
    try {
      const resp = await fetch("./banks.json", { cache: "no-store" });
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      const data = await resp.json();
      if (Array.isArray(data?.banks)) banksData = data;
    } catch {
      banksData = FALLBACK_BANKS;
    }
  }
  $("siteName").textContent = banksData.siteName || FALLBACK_BANKS.siteName;
  document.title = $("siteName").textContent + " · 题库";
  renderBanks();
}

function chooseBank(action) {
  const importing = action === "import";
  const banks = banksData.banks.filter(bank => available(bank) && (!importing || canImport(bank)));
  if (banks.length === 1) {
    location.assign(destination(banks[0], action));
    return;
  }
  $("chooserTitle").textContent = importing ? "导入题目" : "错题本";
  $("chooserText").textContent = !banks.length ? "当前没有可用的题库。" :
    importing ? "选择要追加题目的题库。" : "选择要复习的题库。";
  $("chooserList").replaceChildren();
  for (const bank of banks) {
    const link = document.createElement("a");
    link.href = destination(bank, action);
    link.textContent = bank.title;
    const meta = document.createElement("span");
    meta.textContent = importing ? "导入 ↗" : readProgress(bank).wrong + " 题 ↗";
    link.append(meta);
    $("chooserList").append(link);
  }
  $("chooser").showModal();
}

function clearSearch() {
  $("searchInput").value = "";
  renderBanks();
  $("searchInput").focus();
}

$("openWrong").addEventListener("click", () => chooseBank("wrong-book"));
$("openImport").addEventListener("click", () => chooseBank("import"));
$("openAbout").addEventListener("click", () => $("about").showModal());
$("searchInput").addEventListener("input", renderBanks);
$("clearSearch").addEventListener("click", clearSearch);
$("resetSearch").addEventListener("click", clearSearch);
$("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  $("searchInput").blur();
  $("banks").scrollIntoView({block: "start"});
});
document.addEventListener("keydown", event => {
  if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey ||
      document.querySelector("dialog[open]")) return;
  if (event.key === "Escape" && event.target === $("searchInput")) {
    event.preventDefault();
    if ($("searchInput").value) clearSearch();
    else $("searchInput").blur();
  }
  if (event.key !== "/" || event.target.closest("input, textarea, select, [contenteditable]")) return;
  event.preventDefault();
  $("searchInput").focus();
  $("searchInput").select();
});
window.addEventListener("pageshow", event => { if (event.persisted) renderBanks(); });
window.addEventListener("storage", renderBanks);
loadBanks();
