let pendingImport = [];

function normalizeText(v) {
  return String(v ?? "").trim();
}

function parseAnswer(raw, options, type = "single") {
  let s = normalizeText(raw);
  if (!s) return -1;
  s = s.replace(/[Ａ-Ｈａ-ｈ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xFEE0)).toUpperCase();
  s = s.replace(/^(?:答案|正确答案)\s*[:：]?\s*/, "").trim();
  s = s.replace(/^([A-H]+)\s*[（(]第[一二三四五六七八\d]+空[）)]$/, "$1");
  if (type === "judge" || (options.length === 2 && !/^[A-H]$/.test(s))) {
    const yes = /^(对|正确|是|√|✓|TRUE|T)$/i;
    const no = /^(错|错误|否|×|✗|FALSE|F)$/i;
    if (yes.test(s)) return yes.test(options[1]) ? 1 : 0;
    if (no.test(s)) return no.test(options[0]) ? 0 : 1;
  }
  const letterTokens = s.match(/[A-H]/g);
  if (letterTokens && letterTokens.join("") === s.replace(/[\s,，、及和与&+;；/|]/g, "")) {
    const indices = [...new Set(letterTokens.map(ch => ch.charCodeAt(0) - 65))];
    if (indices.every(i => i < options.length)) return type === "multi" || indices.length > 1 ? indices : indices[0];
  }
  const numberTokens = s.match(/\d+/g);
  if (numberTokens && numberTokens.join("") === s.replace(/[\s,，、及和与&+;；/|]/g, "")) {
    const indices = [...new Set(numberTokens.map(n => Number(n) - 1))];
    if (indices.every(i => i >= 0 && i < options.length)) return type === "multi" || indices.length > 1 ? indices : indices[0];
  }
  const exact = options.findIndex(o => normalizeText(o) === normalizeText(raw));
  return exact;
}

function normalizeQuestionData(item) {
  if (!item || typeof item !== "object") return null;
  const q = normalizeText(item.q ?? item.question ?? item["题目"]);
  const rawType = normalizeText(item.type ?? item["题型"] ?? item["类型"]);
  const type = /多选|multi/i.test(rawType) ? "multi"
    : /判断|judge/i.test(rawType) ? "judge"
      : /填空|fill/i.test(rawType) ? "fill"
        : /简答|问答|short|essay/i.test(rawType) ? "short"
          : /代码|编程|综合|code/i.test(rawType) ? "code" : "single";
  const normalizedMeta = {
    cat: normalizeText(item.cat ?? item["分类"] ?? item["模块"] ?? item["章节"]) || "导入",
    explain: normalizeText(item.explain ?? item["解析"] ?? item["说明"]),
    source: normalizeText(item.source ?? item["来源"] ?? item["出处"]) || "导入"
  };
  if (item.referenceUnavailable === true) normalizedMeta.referenceUnavailable = true;
  let rawAnswer = item.answer ?? item["答案"];
  if (type === "fill") {
    const answer = Array.isArray(rawAnswer) ? normalizeText(rawAnswer[0]) : normalizeText(rawAnswer);
    if (!q || !answer) return null;
    const accepts = Array.isArray(item.accept) ? item.accept.map(normalizeText) : [];
    if (Array.isArray(rawAnswer)) accepts.push(...rawAnswer.slice(1).map(normalizeText));
    const result = {...normalizedMeta, type, q, answer};
    const filtered = [...new Set(accepts.filter(Boolean))];
    if (filtered.length) result.accept = filtered;
    if (Array.isArray(item.blanks)) {
      const blanks = item.blanks.map(values => Array.isArray(values) ? values.map(normalizeText).filter(Boolean) : []);
      if (blanks.length && blanks.every(values => values.length)) result.blanks = blanks;
    }
    return result;
  }
  if (type === "short" || type === "code") {
    const answer = normalizeText(rawAnswer);
    if (!q || !answer) return null;
    return {...normalizedMeta, type, q, answer};
  }
  let opts = item.options || Array.from({length: 8}, (_, i) => item[String.fromCharCode(65 + i)] ?? item[`选项${String.fromCharCode(65 + i)}`]);
  if (!Array.isArray(opts)) return null;
  opts = opts.map(o => normalizeText(o));
  while (opts.length && !opts.at(-1)) opts.pop();
  let ans = rawAnswer;
  if (type === "judge" && !opts.length) opts = ["对", "错"];
  if (!q || opts.length < 2 || opts.length > 8 || opts.some(o => !o)) return null;
  if (typeof ans === "string") ans = parseAnswer(ans, opts, type);
  const validAnswer = Array.isArray(ans)
    ? ans.length > 0 && ans.every(i => Number.isInteger(i) && i >= 0 && i < opts.length)
    : Number.isInteger(ans) && ans >= 0 && ans < opts.length;
  if (!validAnswer || (type === "judge" && (opts.length !== 2 || Array.isArray(ans)))) return null;
  if (type === "multi" && !Array.isArray(ans)) ans = [ans];
  if (Array.isArray(ans)) ans = [...new Set(ans)];
  const resolvedType = type === "judge" ? "judge" : type === "multi" || Array.isArray(ans) ? "multi" : "single";
  return {
    ...normalizedMeta,
    type: resolvedType,
    q,
    options: opts,
    answer: ans,
  };
}

function questionKey(q) {
  const options = Array.isArray(q.options) ? q.options.map(o => o.trim()).join("\n") : "";
  return q.q.trim() + "\n" + options;
}

function appendImportedQuestions(list, persist = true) {
  if (!Array.isArray(list)) return 0;
  const before = QUESTIONS.length;
  list.forEach(item => {
    const q = normalizeQuestionData(item);
    if (!q) return;
    QUESTIONS.push({...q, id: QUESTIONS.length + 1, imported: true});
  });
  const added = QUESTIONS.length - before;
  if (!added) return 0;
  TOTAL = QUESTIONS.length;
  while (state.answers.length < TOTAL) state.answers.push(null);
  while (state.confirmed.length < TOTAL) state.confirmed.push(false);
  if (state.answers.length > TOTAL) state.answers.length = TOTAL;
  refreshCats();
  if (persist) saveState();
  return added;
}

function buildQuestionFromRaw(raw, label) {
  const q = normalizeText(raw.q);
  const options = (raw.options || []).map(o => normalizeText(o));
  while (options.length && !options.at(-1)) options.pop();
  if (!q) return {error: `${label}：缺少题干`};
  const type = raw.type || "single";
  if (type === "judge" && !options.length) options.push("对", "错");
  if (options.length < 2 || options.length > 8 || options.some(o => !o)) {
    return {error: `${label}：请填写 2–8 个连续且完整的选项`};
  }
  const question = normalizeQuestionData({...raw, q, type, options});
  if (!question) return {error: label + "：答案无法识别（单选填 A–H 或 1–8，多选填多个选项，判断填 对/错）"};
  return {question};
}

function pushParsedQuestion(raw, label, parsed, errors, seen) {
  const res = buildQuestionFromRaw(raw, label);
  if (res.error) { errors.push(res.error); return; }
  const key = questionKey(res.question);
  if (seen.has(key)) { errors.push(`${label}：文件内重复题目，已跳过`); return; }
  seen.add(key);
  parsed.push(res.question);
}

function headerNorm(v) {
  return normalizeText(v).toLowerCase().replace(/\s+/g, "").replace(/[：:（）()]/g, "");
}

// Self-test workbooks store every option in a single multiline cell.
function splitOptions(text) {
  const result = [];
  for (const line of text.split(/\r?\n|\s+(?=[A-H][.、．)）:：]\s*)/i)) {
    if (!line.trim()) continue;
    const match = line.trim().match(/^([A-H])[.、．)）:：]\s*(.+)$/i);
    if (!match || match[1].toUpperCase().charCodeAt(0) !== 65 + result.length) return null;
    result.push(match[2].trim());
  }
  return result;
}

function cleanExamText(text) {
  return text.replace(/\s*[（(]\s*(?:\d+\.\d+|\d+\s*分)\s*[）)]\s*$/, "")
    .replace(/\s+/g, " ").replace(/([\u3400-\u9fff]) (?=[\u3400-\u9fff])/g, "$1").trim();
}

function parseRows(rows, label, parsed, errors, seen) {
  if (!Array.isArray(rows) || !rows.length) return;
  let headerIndex = -1;
  for (let i = 0; i < Math.min(rows.length, 10); i++) {
    const hdr = (rows[i] || []).map(headerNorm);
    const hasQ = hdr.some(h => /题目|题干|问题|question/.test(h));
    const hasAns = hdr.some(h => /答案|answer|key/.test(h));
    if (hasQ && hasAns) { headerIndex = i; break; }
  }
  if (headerIndex < 0) {
    errors.push(label + "：未找到包含「题目」和「答案」的表头");
    return;
  }
  const hdr = (rows[headerIndex] || []).map(headerNorm);
  const findCol = (pred) => hdr.findIndex(pred);
  const qCol = findCol(h => /题目|题干|问题|question/.test(h));
  const typeCol = findCol(h => /题型|类型|type/.test(h));
  const optionsCol = findCol(h => /^(?:选项|全部选项|选项内容|options)$/.test(h));
  const examCol = findCol(h => h === "考试");
  const optCols = Array.from({length: 8}, (_, i) => {
    const ch = String.fromCharCode(97 + i);
    return findCol(h => h === ch || h === `选项${ch}` || h === `${ch}选项` || h === `选项${i + 1}`);
  });
  const ansCol = findCol(h => /答案|answer|key/.test(h));
  const expCol = findCol(h => /解析|说明|解释|explanation/.test(h));
  const catCol = findCol(h => /分类|模块|类别|章节|category/.test(h));
  const srcCol = findCol(h => /来源|出处|source/.test(h));
  const cell = (row, c) => c >= 0 ? normalizeText(row && row[c]) : "";
  for (let i = headerIndex + 1; i < rows.length; i++) {
    const row = rows[i] || [];
    if (!row.some(v => normalizeText(v))) continue;
    const kind = cell(row, typeCol);
    const type = /多选|multi/i.test(kind) ? "multi" : /判断|judge/i.test(kind) ? "judge" : "single";
    const combined = cell(row, optionsCol);
    const options = combined ? splitOptions(combined) : optCols.map(c => cell(row, c));
    if (!options) {
      errors.push(label + " 第" + (i + 1) + "行：请将选项从 A. 开始依次分行填写");
      continue;
    }
    const chapter = cell(row, examCol).replace(/^[^|｜]*[|｜]/, "").trim();
    const raw = {
      q: cell(row, qCol),
      options, type,
      answer: cell(row, ansCol),
      explain: cell(row, expCol),
      cat: cell(row, catCol) || chapter || "导入",
      source: cell(row, srcCol) || `${label} 第${i + 1}行`
    };
    if (examCol >= 0 && optionsCol >= 0) {
      raw.q = cleanExamText(raw.q);
      raw.options = options.map(option => cleanExamText(option.replace(/\s+习近平新时代中国特色社会主义思想概论\s*\/.*$/, "")));
      raw.explain = cleanExamText(raw.explain);
    }
    pushParsedQuestion(raw, `${label} 第${i + 1}行`, parsed, errors, seen);
  }
}

function parseDocxLines(lines, parsed, errors, seen) {
  let cur = null;
  const newCur = () => ({q: "", options: Array(8).fill(""), answer: "", explain: "", cat: "", source: "", type: "single"});
  const finalize = () => {
    if (!cur) return;
    pushParsedQuestion(cur, "Word 段落", parsed, errors, seen);
    cur = null;
  };
  for (let i = 0; i < lines.length; i++) {
    const line = normalizeText(lines[i]);
    if (!line) continue;
    if (/^示例\s*\d+\s*[:：]?$/.test(line) ||
        /^区块链题目导入模板/.test(line) ||
        /^说明\s*[:：]/.test(line)) continue;
    if (line.includes("|") || line.includes("｜")) {
      const parts = line.split(/[|｜]/).map(p => p.trim());
      if (parts.length >= 7) {
        finalize();
        pushParsedQuestion({
          q: parts[0],
          options: parts.slice(1, 5),
          answer: parts[5],
          explain: parts[6] || "",
          cat: parts[7] || "导入",
          source: parts[8] || "Word 导入"
        }, `Word 第${i + 1}行`, parsed, errors, seen);
        continue;
      }
    }
    const om = line.match(/^[（(]?\s*([A-Ha-h])\s*[）).、．:：]\s*(.+)$/);
    if (om) {
      if (!cur) cur = newCur();
      cur.options[om[1].toUpperCase().charCodeAt(0) - 65] = om[2].trim();
      continue;
    }
    const tm = line.match(/^(?:题型|类型)\s*[:：]\s*(.+)$/);
    if (tm) { if (!cur) cur = newCur(); cur.type = /多选/.test(tm[1]) ? "multi" : /判断/.test(tm[1]) ? "judge" : "single"; continue; }
    const am = line.match(/^(?:正确)?答案\s*[:：]?\s*(.+)$/);
    if (am) { if (!cur) cur = newCur(); cur.answer = am[1].trim(); continue; }
    const em = line.match(/^(?:解析|说明|解释)\s*[:：]?\s*(.*)$/);
    if (em) { if (!cur) cur = newCur(); cur.explain = em[1].trim(); continue; }
    const cm = line.match(/^(?:分类|模块|类别|章节)\s*[:：]?\s*(.*)$/);
    if (cm) { if (!cur) cur = newCur(); cur.cat = cm[1].trim(); continue; }
    const sm = line.match(/^(?:来源|出处)\s*[:：]?\s*(.*)$/);
    if (sm) { if (!cur) cur = newCur(); cur.source = sm[1].trim(); continue; }
    const qm = line.match(/^(?:\d+\s*[.、．)）]\s*|第\s*\d+\s*题\s*[:：]?\s*|题目\s*[:：]\s*)(.+)$/);
    if (qm) { finalize(); cur = newCur(); cur.q = qm[1].trim(); continue; }
    if (!cur) { cur = newCur(); cur.q = line; continue; }
    if (cur.options.every(o => !o) && !cur.answer) {
      cur.q += (cur.q ? " " : "") + line;
    } else {
      cur.explain += (cur.explain ? " " : "") + line;
    }
  }
  finalize();
}

async function parseExcelFile(file) {
  if (typeof XLSX === "undefined") throw new Error("Excel 解析库未加载");
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, {type: "array"});
  const parsed = [], errors = [], seen = new Set();
  for (const name of wb.SheetNames) {
    if (name === "场次汇总" && wb.SheetNames.includes("全部题目")) continue;
    const ws = wb.Sheets[name];
    const rows = XLSX.utils.sheet_to_json(ws, {header: 1, defval: "", raw: false});
    parseRows(rows, `工作表「${name}」`, parsed, errors, seen);
  }
  return {parsed, errors};
}

async function parseDocxFile(file) {
  if (typeof mammoth === "undefined") throw new Error("Word 解析库未加载");
  const buf = await file.arrayBuffer();
  const result = await mammoth.convertToHtml({arrayBuffer: buf});
  const doc = new DOMParser().parseFromString(result.value, "text/html");
  const parsed = [], errors = [], seen = new Set();
  doc.querySelectorAll("table").forEach((table, ti) => {
    const rows = Array.from(table.rows).map(row =>
      Array.from(row.cells).map(cell => cell.textContent.trim())
    );
    parseRows(rows, `Word 表格${ti + 1}`, parsed, errors, seen);
  });
  const lines = [];
  doc.querySelectorAll("p, li").forEach(el => {
    if (el.closest("table")) return;
    const t = normalizeText(el.textContent);
    if (t) lines.push(t);
  });
  parseDocxLines(lines, parsed, errors, seen);
  return {parsed, errors};
}

// Old single-page quizzes contain a JSON array. Never run their scripts or
// insert the document into the page, even when the file came from this site.
async function readQuestionFile(file) {
  const ext = file.name.split(".").pop().toLowerCase();
  if (ext === "docx") return parseDocxFile(file);
  if (ext === "xlsx" || ext === "xls") return parseExcelFile(file);
  if (!["json", "html", "htm"].includes(ext)) {
    throw new Error("请选择 Excel、Word、JSON 或旧版 HTML 题库。");
  }
  const text = (await file.text()).trim();
  const data = ext === "json" ? text : text.match(/\b(?:const|let|var)\s+BASE_QUESTIONS\s*=\s*(\[[\s\S]*?\])\s*;/)?.[1];
  if (!data) throw new Error("未找到 BASE_QUESTIONS 数组。仅支持含内嵌题目数据的旧版刷题页。");
  let bank;
  try { bank = JSON.parse(data); }
  catch { throw new Error("题库数据不是有效的 JSON，请检查文件内容。"); }
  const rows = Array.isArray(bank) ? bank : bank?.questions;
  if (!Array.isArray(rows)) throw new Error("需要题目数组或包含 questions 数组的题库文件。");
  const parsed = [], errors = [], seen = new Set();
  rows.forEach((item, index) => {
    const question = normalizeQuestionData(item);
    const label = "第 " + (index + 1) + " 题";
    if (!question) errors.push(label + "：题干、选项或答案无效");
    else {
      const key = questionKey(question);
      if (seen.has(key)) errors.push(`${label}：文件内重复题目，已跳过`);
      else { seen.add(key); parsed.push(question); }
    }
  });
  return {parsed, errors, title: typeof bank.title === "string" ? bank.title : ""};
}

function setImportStatus(kind, text) {
  const el = $("importStatus");
  el.className = "import-status" + (kind ? " " + kind : "");
  el.textContent = text;
}

function renderImportPreview(list) {
  const box = $("importPreview");
  box.innerHTML = "";
  if (!list.length) return;
  const title = document.createElement("div");
  const bold = document.createElement("b");
  bold.textContent = "预览：";
  title.appendChild(bold);
  title.appendChild(document.createTextNode(`前 ${Math.min(list.length, 3)} 题（共 ${list.length} 题待导入）`));
  box.appendChild(title);
  list.slice(0, 3).forEach((q, i) => {
    const item = document.createElement("div");
    item.className = "preview-item";
    const qline = document.createElement("div");
    qline.textContent = `${i + 1}. ${q.q}`;
    const meta = document.createElement("div");
    meta.className = "preview-meta";
    const answer = q.type === "fill" ? q.answer
      : q.type === "short" || q.type === "code" ? "见参考答案"
        : Array.isArray(q.answer) ? q.answer.map(i => String.fromCharCode(65 + i)).join("、")
          : q.type === "judge" ? q.options[q.answer] : String.fromCharCode(65 + q.answer);
    const typeLabel = {multi: "多选", judge: "判断", fill: "填空", short: "简答", code: "代码/综合", single: "单选"}[q.type] || q.type;
    meta.textContent = `${typeLabel} · 答案：${answer} · 分类：${q.cat}`;
    item.appendChild(qline); item.appendChild(meta);
    box.appendChild(item);
  });
}

async function handleImportFile(file) {
  pendingImport = [];
  $("importConfirm").disabled = true;
  $("importPreview").innerHTML = "";
  $("importSummary").textContent = "";
  if (!file) { setImportStatus("", "请选择 .xlsx / .xls / .docx / .json 文件。"); return; }
  const ext = (file.name.split(".").pop() || "").toLowerCase();
  if (!["xlsx", "xls", "docx", "json"].includes(ext)) {
    setImportStatus("bad", "不支持的文件类型，请选择 .xlsx、.xls、.docx 或 .json。");
    return;
  }
  setImportStatus("", "正在解析文件，请稍候……");
  try {
    const res = await readQuestionFile(file);
    if ($("importFile").files[0] !== file || !$("importModal").open) return;
    const existing = new Set(QUESTIONS.map(questionKey));
    const unique = [];
    res.parsed.forEach(q => {
      const key = questionKey(q);
      if (existing.has(key)) {
        res.errors.push(`已存在相同题目，已跳过：${q.q.slice(0, 30)}`);
      } else {
        existing.add(key);
        unique.push(q);
      }
    });
    pendingImport = unique;
    if (!unique.length) {
      setImportStatus("bad", `没有解析到可导入的新题目。\n${res.errors.slice(0, 8).join("\n")}`);
      $("importSummary").textContent = `解析到 ${res.parsed.length} 题，均无法导入或已存在。`;
      return;
    }
    let text = `解析完成：共 ${res.parsed.length} 题，可导入 ${unique.length} 题。请先在下面预览，确认后点击“确认导入”。`;
    if (res.errors.length) text += `\n有 ${res.errors.length} 条问题（仅显示前 6 条）：\n` + res.errors.slice(0, 6).join("\n");
    setImportStatus(res.errors.length ? "" : "ok", text);
    renderImportPreview(unique);
    $("importConfirm").disabled = false;
    $("importSummary").textContent = `文件：${file.name} · 可导入 ${unique.length} 题`;
  } catch (err) {
    if ($("importFile").files[0] !== file || !$("importModal").open) return;
    setImportStatus("bad", "解析失败：" + (err && err.message ? err.message : String(err)));
  }
}

function openImportModal() {
  pendingImport = [];
  $("importFile").value = "";
  $("importConfirm").disabled = true;
  $("importPreview").innerHTML = "";
  $("importSummary").textContent = "";
  setImportStatus("", "支持 .docx / .xlsx / .xls / .json 文件");
  $("importModal").showModal();
  $("importModal").scrollTop = 0;
}

function confirmImport() {
  if (!pendingImport.length) return;
  const before = QUESTIONS.length;
  const added = appendImportedQuestions(pendingImport, false);
  if (!added) {
    setImportStatus("bad", "没有导入任何题目。");
    return;
  }
  state.filter = "全部";
  state.wrongBookOnly = false;
  state.current = before;
  state.resultVisible = false;
  state.submitted = false;
  if (!saveState()) {
    setImportStatus("bad", "题目已加入当前页面，但浏览器本地存储空间不足，刷新后可能丢失。请清理浏览器数据或减少导入题目。");
  } else {
    setImportStatus("ok", `成功导入 ${added} 题，当前题库共 ${TOTAL} 题。`);
  }
  pendingImport = [];
  $("importConfirm").disabled = true;
  $("importFile").value = "";
  $("importPreview").innerHTML = "";
  $("importSummary").textContent = `原题 ${BASE_COUNT} 题 + 追加 ${TOTAL - BASE_COUNT} 题 = ${TOTAL} 题`;
  renderAll();
}

function clearImportedQuestions() {
  if (QUESTIONS.length <= BASE_COUNT) {
    setImportStatus("", "当前没有追加的题目。");
    return;
  }
  if (!confirm(`确定清除追加的 ${TOTAL - BASE_COUNT} 道题及其作答和错题记录吗？原题库的 ${BASE_COUNT} 道题会保留。`)) return;
  QUESTIONS = QUESTIONS.slice(0, BASE_COUNT);
  TOTAL = QUESTIONS.length;
  state.answers = state.answers.slice(0, TOTAL);
  state.confirmed = state.confirmed.slice(0, TOTAL);
  while (state.answers.length < TOTAL) state.answers.push(null);
  state.wrongBook = state.wrongBook.filter(id => id <= TOTAL);
  if (state.current >= TOTAL) state.current = 0;
  state.filter = "全部";
  state.wrongBookOnly = false;
  state.resultVisible = false;
  state.submitted = false;
  refreshCats();
  saveState();
  pendingImport = [];
  $("importConfirm").disabled = true;
  $("importFile").value = "";
  $("importPreview").innerHTML = "";
  setImportStatus("ok", `已清除导入题目，当前题库恢复为 ${TOTAL} 题。`);
  $("importSummary").textContent = "";
  renderAll();
}

function bindImport() {
  $("importBtn").addEventListener("click", openImportModal);
  $("importFile").addEventListener("change", e => handleImportFile(e.target.files[0]));
  $("importConfirm").addEventListener("click", confirmImport);
  $("importClear").addEventListener("click", clearImportedQuestions);
}
