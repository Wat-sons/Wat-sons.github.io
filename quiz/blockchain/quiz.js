let QUESTIONS = BASE_QUESTIONS.map(q => ({...q, imported:false}));
const BASE_COUNT = QUESTIONS.length;
let TOTAL = QUESTIONS.length;
const STORAGE_KEY = document.body.dataset.storageKey || "blockchain_mcq_100_v1";

const state = {
  answers: Array(TOTAL).fill(null),
  confirmed: Array(TOTAL).fill(false),
  wrongBook: [],
  current: 0,
  mode: "practice",
  filter: "全部",
  typeFilter: "all",
  wrongBookOnly: false,
  resultVisible: false,
  submitted: false
};

const $ = (id) => document.getElementById(id);
const letter = (i) => String.fromCharCode(65 + i);
let cats = [];
const selectedOptions = value => Array.isArray(value) ? value : value === null || value === undefined ? [] : [value];
const objectiveTypes = new Set(["single", "multi", "judge"]);
const openTypes = new Set(["short", "code"]);
const isOpenQuestion = q => openTypes.has(q.type);
const needsTextInput = q => q.type === "fill" || isOpenQuestion(q);
const typeHint = q => q.type === "multi" ? "多选（可选多项）"
  : q.type === "judge" ? "判断"
    : q.type === "fill" ? "填空"
      : q.type === "short" ? "简答（自评）"
        : q.type === "code" ? "代码 / 综合（自评）" : "";
const typeNames = {
  all: "全部题型", single: "单选", multi: "多选", judge: "判断",
  fill: "填空", short: "简答", code: "代码 / 综合"
};
function answersMatch(q, selected) {
  if (q.type === "fill") {
    const normalizeFillAnswer = value => String(value ?? "").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
    if (Array.isArray(q.blanks)) {
      const parts = String(selected ?? "").split(/[；;，,\n]+/).map(value => value.trim());
      if (parts.length !== q.blanks.length || parts.some(value => !value)) return false;
      return q.blanks.every((accepted, index) => {
        const given = parts[index];
        const givenNorm = normalizeFillAnswer(given);
        return accepted.some(value => {
          const targetNorm = normalizeFillAnswer(value);
          if (targetNorm) return targetNorm === givenNorm;
          // Punctuation-only answers (for example "?") disappear after
          // normalisation, so compare those literally.
          return String(value).normalize("NFKC").trim().toLowerCase() === given.normalize("NFKC").toLowerCase();
        });
      });
    }
    const given = normalizeFillAnswer(selected);
    if (!given) return false;
    const accepted = Array.isArray(q.accept) ? q.accept : [];
    return [q.answer, ...accepted].some(value => normalizeFillAnswer(value) === given);
  }
  if (q.type === "short" || q.type === "code") return !!(selected && selected.verdict === "correct");
  if (q.type !== "multi") return selected === q.answer;
  if (!Array.isArray(selected) || selected.length !== q.answer.length) return false;
  const a = [...selected].sort((x,y) => x-y), b = [...q.answer].sort((x,y) => x-y);
  return a.every((n,i) => n === b[i]);
}
function answerLabel(q) {
  if (q.type === "fill") return String(q.answer);
  if (isOpenQuestion(q)) return q.referenceUnavailable ? "见参考说明" : "见参考答案";
  if (q.type === "judge") return selectedOptions(q.answer).map(i => q.options[i]).join("、");
  return selectedOptions(q.answer).map(letter).join("、");
}

function renderQuestionFigures(q) {
  let host = document.getElementById("questionFigures");
  if (!host) {
    host = document.createElement("div");
    host.id = "questionFigures";
    host.className = "q-figures";
    $("questionText").insertAdjacentElement("afterend", host);
  }
  host.replaceChildren();
  const images = Array.isArray(q.images) ? q.images : [];
  for (const entry of images) {
    const data = typeof entry === "string"
      ? {src: entry, alt: q.imageAlt || "题目配图"}
      : {src: entry?.src, alt: entry?.alt || q.imageAlt || "题目配图"};
    if (!data.src) continue;
    const figure = document.createElement("figure");
    figure.className = "q-figure";
    const link = document.createElement("a");
    link.href = data.src;
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute("aria-label", data.alt + "（在新标签页查看大图）");
    const image = document.createElement("img");
    image.src = data.src;
    image.alt = data.alt;
    image.loading = "lazy";
    image.decoding = "async";
    const caption = document.createElement("figcaption");
    caption.textContent = data.alt + "（点击查看大图）";
    image.addEventListener("error", () => {
      caption.textContent = "配图加载失败：" + data.src;
    });
    link.append(image);
    figure.append(link, caption);
    host.append(figure);
  }
  host.hidden = host.children.length === 0;
}

function refreshCats() {
  cats = ["全部", ...Array.from(new Set(QUESTIONS.map(q => q.cat)))];
  if (!cats.includes(state.filter)) state.filter = "全部";
}

refreshCats();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      answers: state.answers,
      confirmed: state.confirmed,
      wrongBook: state.wrongBook,
      importedQuestions: QUESTIONS.slice(BASE_COUNT).map(q => ({
        cat: q.cat, type: q.type, q: q.q, options: q.options, answer: q.answer,
        accept: q.accept, blanks: q.blanks, referenceUnavailable: q.referenceUnavailable,
        explain: q.explain, source: q.source
      })),
      current: state.current,
      mode: state.mode,
      filter: state.filter,
      typeFilter: state.typeFilter,
      wrongBookOnly: state.wrongBookOnly,
      resultVisible: state.resultVisible,
      submitted: state.submitted
    }));
    $("saveWarning").hidden = true;
    return true;
  } catch (e) {
    $("saveWarning").hidden = false;
    return false;
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) { refreshCats(); return; }
    const s = JSON.parse(raw);
    if (Array.isArray(s.importedQuestions)) appendImportedQuestions(s.importedQuestions, false);
    if (Array.isArray(s.answers)) {
      const arr = Array(TOTAL).fill(null);
      for (let i = 0; i < Math.min(s.answers.length, TOTAL); i++) arr[i] = s.answers[i];
      state.answers = arr;
    }
    if (Array.isArray(s.confirmed)) state.confirmed = s.confirmed.slice(0, TOTAL).map(Boolean);
    if (Array.isArray(s.wrongBook)) {
      state.wrongBook = Array.from(new Set(s.wrongBook.filter(id => Number.isInteger(id) && id >= 1 && id <= TOTAL)));
    }
    if (Number.isInteger(s.current) && s.current >= 0 && s.current < TOTAL) state.current = s.current;
    if (s.mode === "practice" || s.mode === "exam") state.mode = s.mode;
    if (typeof s.filter === "string" && cats.includes(s.filter)) state.filter = s.filter;
    if (typeof s.typeFilter === "string" && Object.hasOwn(typeNames, s.typeFilter)) state.typeFilter = s.typeFilter;
    state.wrongBookOnly = !!s.wrongBookOnly;
    state.resultVisible = !!s.resultVisible;
    state.submitted = !!s.submitted;
  } catch (e) {
    $("saveWarning").hidden = false;
  }
  refreshCats();
}

function visibleIds() {
  return QUESTIONS.filter(q => {
    if (state.filter !== "全部" && q.cat !== state.filter) return false;
    if (state.typeFilter !== "all" && q.type !== state.typeFilter) return false;
    if (state.wrongBookOnly && !state.wrongBook.includes(q.id)) return false;
    return true;
  }).map(q => q.id - 1);
}

function isMarked(qid) {
  return state.wrongBook.includes(qid);
}

function addWrongBook(qid) {
  if (!isMarked(qid)) state.wrongBook.push(qid);
}

function removeWrongBook(qid) {
  state.wrongBook = state.wrongBook.filter(id => id !== qid);
}

function toggleWrongBook(qid) {
  if (isMarked(qid)) removeWrongBook(qid); else addWrongBook(qid);
  ensureCurrentVisible();
  saveState();
  renderAll();
}

function syncWrongBookFromAnswers() {
  QUESTIONS.forEach(q => {
    const ans = state.answers[q.id - 1];
    if (answered(q, ans) && !answersMatch(q, ans)) addWrongBook(q.id);
  });
}

// When a published answer key is corrected, questions that were only marked wrong
// because of that key should leave the wrong book once. The marker prevents us
// from deleting a later manual re-add of the same question.
function pruneCorrectedWrongBook() {
  const marker = STORAGE_KEY + "_answer_corrections_pruned_v1";
  try {
    if (localStorage.getItem(marker)) return;
    let removed = false;
    for (const q of QUESTIONS) {
      if (!q.answerCorrected || !state.wrongBook.includes(q.id)) continue;
      if (answersMatch(q, state.answers[q.id - 1])) {
        removeWrongBook(q.id);
        removed = true;
      }
    }
    localStorage.setItem(marker, "1");
    if (removed) saveState();
  } catch { /* storage unavailable: keep the wrong book untouched */ }
}

function answered(q, answer) {
  if (answer === null || answer === undefined) return false;
  if (q.type === "fill") {
    if (typeof answer !== "string" || !answer.trim()) return false;
    return state.mode === "exam" || !!state.confirmed[q.id - 1];
  }
  if (isOpenQuestion(q)) return !!(answer && (answer.verdict === "correct" || answer.verdict === "wrong"));
  if (q.type !== "multi") return true;
  return selectedOptions(answer).length > 0 && (state.mode === "exam" || state.confirmed[q.id - 1]);
}

function ensureCurrentVisible() {
  const ids = visibleIds();
  if (ids.length === 0) return;
  if (!ids.includes(state.current)) state.current = ids[0];
}

function answeredCount() {
  return QUESTIONS.reduce((n,q) => n + (answered(q, state.answers[q.id - 1]) ? 1 : 0), 0);
}

function correctCount() {
  return QUESTIONS.reduce((n, q) => {
    const answer = state.answers[q.id - 1];
    return n + (answered(q, answer) && answersMatch(q, answer) ? 1 : 0);
  }, 0);
}

function isFeedbackShown(q) {
  if (isOpenQuestion(q)) {
    if (state.mode === "exam") return state.resultVisible;
    const answer = state.answers[q.id - 1];
    return !!(answer && answer.revealed);
  }
  if (!answered(q, state.answers[q.id - 1])) return false;
  if (state.mode === "practice") return true;
  return state.resultVisible;
}

function updateToolbar() {
  const done = answeredCount();
  $("progressBar").style.width = (done / TOTAL * 100) + "%";
  $("progressText").textContent = `已答 ${done} / ${TOTAL}`;
  $("mobileProgress").textContent = $("progressText").textContent;
  const typePart = state.typeFilter === "all" ? "" : " · " + typeNames[state.typeFilter];
  $("sideProgress").textContent = `${state.wrongBookOnly ? "错题本" : state.filter}${typePart} · ${visibleIds().length} 题`;
  const importedCount = TOTAL - BASE_COUNT;
  $("bankPill").textContent = importedCount > 0
    ? `题库 ${TOTAL} 题（内置 ${BASE_COUNT} + 导入 ${importedCount}）`
    : `${TOTAL} 道题`;
  $("bankPill").textContent = document.body.dataset.bankLabel || $("bankPill").textContent;
  $("moduleCount").textContent = `${cats.length - 1} 个模块`;
  const hasSelfGraded = QUESTIONS.some(isOpenQuestion);
  $("modeHint").textContent = state.mode === "exam"
    ? (hasSelfGraded ? "提交后核对答案，主观题自评" : "提交后统一评分")
    : (hasSelfGraded ? "客观题即时判分，主观题查看参考答案后自评" : "单选/判断即时解析，多选确认后解析");
  $("modeSelect").value = state.mode;
  $("wrongBookCount").textContent = state.wrongBook.length;
  $("wrongBookBtn").setAttribute("aria-pressed", String(state.wrongBookOnly));
  $("retryWrongBtn").disabled = state.wrongBook.length === 0;
  $("submitBtn").hidden = state.mode !== "exam";
  $("resultBtn").hidden = state.mode === "exam";
  $("resultBtn").textContent = state.resultVisible ? "刷新成绩" : "查看成绩";
}

function buildFilters() {
  const box = $("filters");
  box.innerHTML = "";
  const wb = document.createElement("button");
  wb.type = "button";
  wb.className = "filter-chip" + (state.wrongBookOnly ? " active" : "");
  wb.textContent = `错题本 (${state.wrongBook.length})`;
  wb.title = "只显示已收入错题本的题目";
  wb.setAttribute("aria-pressed", String(state.wrongBookOnly));
  wb.addEventListener("click", () => applyFilter("全部", !state.wrongBookOnly));
  box.appendChild(wb);
  cats.forEach(cat => {
    const b = document.createElement("button");
    b.className = "filter-chip" + (state.filter === cat && !state.wrongBookOnly ? " active" : "");
    b.type = "button";
    b.textContent = cat;
    b.setAttribute("aria-pressed", String(state.filter === cat && !state.wrongBookOnly));
    b.addEventListener("click", () => applyFilter(cat, false));
    box.appendChild(b);
  });
  const wrap = document.createElement("label");
  wrap.className = "type-filter";
  const label = document.createElement("span");
  label.textContent = "题型";
  const select = document.createElement("select");
  select.id = "typeFilter";
  select.setAttribute("aria-label", "按题型筛选");
  for (const [value, text] of Object.entries(typeNames)) {
    if (value !== "all" && !QUESTIONS.some(q => q.type === value)) continue;
    const option = document.createElement("option");
    option.value = value;
    option.textContent = text;
    select.append(option);
  }
  select.value = state.typeFilter;
  select.addEventListener("change", () => {
    state.typeFilter = select.value;
    ensureCurrentVisible();
    saveState();
    renderAll();
    revealQuestion();
  });
  wrap.append(label, select);
  box.appendChild(wrap);
}

function buildSheet() {
  const sheet = $("sheet");
  sheet.innerHTML = "";
  const ids = visibleIds();
  ids.forEach(idx => {
    const q = QUESTIONS[idx];
    const ans = state.answers[idx];
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = q.id;
    b.dataset.idx = idx;
    b.className = "";
    if (answered(q, ans)) b.classList.add("answered");
    if (answered(q, ans) && isFeedbackShown(q)) {
      b.classList.add(answersMatch(q, ans) ? "correct" : "wrong");
    }
    if (idx === state.current) {
      b.classList.add("current");
      b.setAttribute("aria-current", "step");
    }
    const status = answered(q, ans) && isFeedbackShown(q)
      ? (answersMatch(q, ans) ? "正确" : "错误") : (answered(q, ans) ? "已答" : "未答");
    b.setAttribute("aria-label", `第 ${q.id} 题，${status}`);
    b.addEventListener("click", () => goToQuestion(idx));
    sheet.appendChild(b);
  });
}

function gradeOpenQuestion(q, verdict) {
  const index = q.id - 1;
  const previous = state.answers[index];
  const text = previous && typeof previous === "object" && typeof previous.text === "string" ? previous.text : "";
  state.answers[index] = {text, revealed: true, verdict};
  state.confirmed[index] = true;
  if (verdict === "wrong") addWrongBook(q.id);
  else removeWrongBook(q.id);
  saveState();
  renderAll();
}

function renderFeedback(q, selected) {
  if (!isFeedbackShown(q)) return null;
  const fb = document.createElement("div");
  const title = document.createElement("div");
  title.className = "title";

  if (isOpenQuestion(q)) {
    const verdict = selected && selected.verdict;
    fb.className = "feedback " + (verdict === "correct" ? "ok" : verdict === "wrong" ? "bad" : "neutral");
    title.textContent = verdict === "correct" ? "自评：答对了"
      : verdict === "wrong" ? "自评：没答对，已收入错题本" : (q.referenceUnavailable ? "暂无官方参考答案" : "参考答案");
    fb.appendChild(title);
    const label = document.createElement("div");
    label.className = "reference-label";
    label.textContent = q.referenceUnavailable ? "说明" : "参考答案";
    const reference = document.createElement("div");
    reference.className = "reference-answer";
    if (q.type === "code") reference.classList.add("code-answer");
    reference.textContent = q.answer;
    fb.append(label, reference);
    if (q.explain) {
      const rubric = document.createElement("div");
      rubric.className = "explain";
      rubric.textContent = q.explain;
      fb.appendChild(rubric);
    }
    const grades = document.createElement("div");
    grades.className = "self-grade";
    const yes = document.createElement("button");
    yes.type = "button";
    yes.className = "grade-btn correct-grade";
    yes.textContent = verdict === "correct" ? "✓ 已自评答对" : "我答对了";
    yes.setAttribute("aria-pressed", String(verdict === "correct"));
    yes.addEventListener("click", () => gradeOpenQuestion(q, "correct"));
    const no = document.createElement("button");
    no.type = "button";
    no.className = "grade-btn wrong-grade";
    no.textContent = verdict === "wrong" ? "已加入错题本" : "没答对，加入错题本";
    no.setAttribute("aria-pressed", String(verdict === "wrong"));
    no.addEventListener("click", () => gradeOpenQuestion(q, "wrong"));
    grades.append(yes, no);
    fb.appendChild(grades);
  } else {
    const correct = answersMatch(q, selected);
    fb.className = "feedback " + (correct ? "ok" : "bad");
    title.textContent = (correct ? "回答正确" : "回答错误") + " · 正确答案 " + answerLabel(q);
    fb.appendChild(title);
    if (q.explain) {
      const ex = document.createElement("div");
      ex.className = "explain";
      ex.textContent = q.explain;
      fb.appendChild(ex);
    }
  }
  const src = document.createElement("div");
  src.className = "source";
  src.textContent = q.source ? "来源 · " + q.source : "";
  fb.appendChild(src);
  return fb;
}

function applyFilter(category, wrongOnly) {
  state.filter = category;
  state.wrongBookOnly = wrongOnly;
  ensureCurrentVisible();
  saveState();
  renderAll();
  revealQuestion();
}

function revealQuestion() {
  const card = $("questionCard");
  const top = card.getBoundingClientRect().top;
  if (top < 0 || top > window.innerHeight / 2) {
    card.scrollIntoView({block: "start"});
  }
}

function goToQuestion(index) {
  if (index === undefined) return;
  state.current = index;
  saveState();
  renderAll();
  revealQuestion();
}

function moveQuestion(step) {
  const ids = visibleIds();
  const position = ids.indexOf(state.current);
  if (position >= 0) goToQuestion(ids[position + step]);
}

function selectAnswer(choice) {
  const q = QUESTIONS[state.current];
  if ($("questionArea").hidden || isFeedbackShown(q) || (state.mode === "exam" && state.resultVisible)) return;
  if (!objectiveTypes.has(q.type)) return;
  if (q.type === "multi") {
    const selected = selectedOptions(state.answers[state.current]);
    state.answers[state.current] = (selected.includes(choice) ? selected.filter(n => n !== choice) : [...selected, choice]).sort((a,b) => a-b);
    state.confirmed[state.current] = false;
    saveState();
    renderAll();
    return;
  }
  state.answers[state.current] = choice;
  state.confirmed[state.current] = true;
  if (state.mode === "practice" && !answersMatch(q, choice)) addWrongBook(q.id);
  saveState();
  renderAll();
}

function updateConfirmButton(q) {
  const confirm = $("confirmAnswer");
  if (q.type === "multi") {
    const count = selectedOptions(state.answers[state.current]).length;
    confirm.hidden = state.mode !== "practice" || state.confirmed[state.current] || count === 0;
    confirm.disabled = count === 0;
    confirm.textContent = "确认答案";
  } else if (q.type === "fill") {
    const value = state.answers[state.current];
    confirm.hidden = state.mode !== "practice" || isFeedbackShown(q);
    confirm.disabled = typeof value !== "string" || !value.trim();
    confirm.textContent = "提交答案";
  } else if (isOpenQuestion(q)) {
    confirm.hidden = state.mode !== "practice" || isFeedbackShown(q);
    confirm.disabled = false;
    confirm.textContent = q.referenceUnavailable ? "查看说明" : "查看参考答案";
  } else {
    confirm.hidden = true;
    confirm.disabled = false;
  }
}

function handleTextInput(value) {
  const index = state.current;
  const q = QUESTIONS[index];
  if (q.type === "fill") {
    state.answers[index] = value;
  } else if (isOpenQuestion(q)) {
    state.answers[index] = {text: value, revealed: false, verdict: null};
  }
  saveState();
  updateConfirmButton(q);
}

function renderQuestionSource(q) {
  let host = document.getElementById("questionSource");
  if (!host) {
    host = document.createElement("div");
    host.id = "questionSource";
    host.className = "question-source";
    $("questionText").insertAdjacentElement("beforebegin", host);
  }
  host.textContent = q.source ? "原题出处 · " + q.source : "";
  host.hidden = !q.source;
}

function renderAnswerGuide(q) {
  let host = document.getElementById("answerGuide");
  if (!host) {
    host = document.createElement("div");
    host.id = "answerGuide";
    host.className = "answer-guide";
    $("options").insertAdjacentElement("beforebegin", host);
  }
  let text = "";
  if (q.type === "fill") {
    text = Array.isArray(q.blanks) && q.blanks.length > 1
      ? `填空题（${q.blanks.length} 空）：请按空号顺序填写，用分号「；」隔开，再点「提交答案」，系统会自动判分。`
      : "填空题：在下方输入答案，再点「提交答案」，系统会自动判分。";
  } else if (q.type === "short") {
    text = q.referenceUnavailable
      ? "简答题：平台没有发布本题参考答案。请先独立作答，再点「查看说明」，按自己的完成情况自评。"
      : "简答题：先在下方文本框写下你的答案，再点「查看参考答案」；对照后点「我答对了」或「没答对，加入错题本」完成自评。";
  } else if (q.type === "code") {
    text = q.referenceUnavailable
      ? "代码 / 综合题：平台没有发布本题参考答案。请先独立完成，再点「查看说明」，按自己的完成情况自评。"
      : "代码 / 综合题：可在下方写代码或分析过程，按 Ctrl+Enter 查看参考答案，再自评。";
  }
  host.textContent = text;
  host.hidden = !text;
}

function renderQuestion() {
  const ids = visibleIds();
  const empty = ids.length === 0;
  $("questionArea").hidden = empty;
  $("emptyQuestions").hidden = !empty;
  if (empty) {
    $("emptyTitle").textContent = state.wrongBookOnly ? "错题本还是空的" : "当前分类没有题目";
    $("options").replaceChildren();
    $("feedbackSlot").replaceChildren();
    document.getElementById("questionFigures")?.replaceChildren();
    return;
  }

  const q = QUESTIONS[state.current];
  const selected = state.answers[state.current];
  const selectedSet = objectiveTypes.has(q.type) ? new Set(selectedOptions(selected)) : new Set();
  const show = isFeedbackShown(q);
  const locked = state.mode === "exam" && state.resultVisible;
  $("questionNumber").textContent = String(q.id).padStart(2, "0");
  $("questionTotal").textContent = "/ " + TOTAL;
  $("questionCategory").textContent = q.cat + (typeHint(q) ? " · " + typeHint(q) : "");
  $("questionText").textContent = q.q;
  $("questionText").classList.toggle("code-question", q.type === "code");
  renderQuestionFigures(q);
  renderQuestionSource(q);
  renderAnswerGuide(q);
  $("markBtn").textContent = isMarked(q.id) ? "★ 已在错题本" : "☆ 加入错题本";
  $("markBtn").setAttribute("aria-pressed", String(isMarked(q.id)));
  $("markBtn").title = isMarked(q.id) ? "从错题本移出" : "手动标记这道题";

  const options = $("options");
  if (needsTextInput(q)) {
    options.replaceChildren();
    options.dataset.kind = "text";
    const input = document.createElement(q.type === "fill" ? "input" : "textarea");
    input.id = "textAnswer";
    input.value = typeof selected === "string" ? selected
      : selected && typeof selected === "object" && typeof selected.text === "string" ? selected.text : "";
    input.disabled = show || locked;
    input.autocomplete = "off";
    input.spellcheck = q.type !== "code";
    input.setAttribute("aria-label", q.type === "fill" ? "填空题答案" : "主观题作答区");
    if (q.type === "fill") {
      input.type = "text";
      input.className = "text-answer";
      input.placeholder = Array.isArray(q.blanks) && q.blanks.length > 1
        ? `按空号顺序填写，用“；”隔开（共 ${q.blanks.length} 空）`
        : "输入答案，按 Enter 或点击“提交答案”";
    } else {
      input.className = "text-answer-area";
      input.rows = q.type === "code" ? 12 : 7;
      input.placeholder = q.type === "code" ? "可在此写下代码或分析过程，再查看参考答案自评…" : "先写下你的答案，再查看参考答案自评…";
    }
    input.addEventListener("input", event => handleTextInput(event.target.value));
    input.addEventListener("keydown", event => {
      if (event.isComposing) return;
      if (q.type === "fill" && event.key === "Enter") {
        event.preventDefault();
        if (!$("confirmAnswer").hidden && !$("confirmAnswer").disabled) $("confirmAnswer").click();
      } else if (isOpenQuestion(q) && event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        if (!$("confirmAnswer").hidden) $("confirmAnswer").click();
      }
    });
    options.appendChild(input);
  } else {
    // Keep choice buttons stable for keyboard focus when changing an exam answer.
    if (options.dataset.kind !== "choice" || options.children.length !== q.options.length) {
      options.replaceChildren();
      q.options.forEach((_, i) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "option";
        button.setAttribute("aria-keyshortcuts", String(i + 1));
        const key = document.createElement("span");
        key.className = "letter";
        key.textContent = letter(i);
        const text = document.createElement("span");
        text.className = "opt-text";
        button.append(key, text);
        button.addEventListener("click", () => selectAnswer(i));
        options.append(button);
      });
      options.dataset.kind = "choice";
    }
    q.options.forEach((option, i) => {
      const button = options.children[i];
      button.lastElementChild.textContent = option;
      const chosen = selectedSet.has(i);
      const correctChoice = selectedOptions(q.answer).includes(i);
      button.setAttribute("aria-pressed", String(chosen));
      button.classList.toggle("selected", chosen);
      button.classList.toggle("correct", show && correctChoice);
      button.classList.toggle("wrong", show && chosen && !correctChoice);
      button.disabled = show || locked;
    });
  }

  updateConfirmButton(q);
  const feedback = renderFeedback(q, selected);
  $("feedbackSlot").replaceChildren(...(feedback ? [feedback] : []));
  const pos = ids.indexOf(state.current);
  $("prevBtn").disabled = pos <= 0;
  $("nextBtn").disabled = pos >= ids.length - 1;
}

function renderResult() {
  $("resultPanel").hidden = !state.resultVisible;
  if (!state.resultVisible) return;
  const correct = correctCount();
  const done = answeredCount();
  $("scoreBig").innerHTML = `${correct} <small>分 / ${TOTAL}</small>`;
  $("resultStats").innerHTML =
    `<span>已答 <b>${done}</b> 题</span>` +
    `<span>正确 <b class="right-count">${correct}</b> 题</span>` +
    `<span>错误 <b class="wrong-count">${done - correct}</b> 题</span>` +
    `<span>未答 <b>${TOTAL - done}</b> 题</span>` +
    `<span>错题本 <b>${state.wrongBook.length}</b> 题</span>`;
  const byCat = Object.create(null);
  QUESTIONS.forEach(q => {
    if (!byCat[q.cat]) byCat[q.cat] = {n: 0, ok: 0};
    byCat[q.cat].n++;
    const answer = state.answers[q.id - 1];
    if (answered(q, answer) && answersMatch(q, answer)) byCat[q.cat].ok++;
  });
  $("catBreakdown").replaceChildren();
  for (const [cat, counts] of Object.entries(byCat)) {
    const item = document.createElement("span");
    const name = document.createElement("span");
    const score = document.createElement("b");
    name.textContent = cat;
    score.textContent = `${counts.ok} / ${counts.n}`;
    item.className = "cat-chip";
    item.append(name, score);
    $("catBreakdown").append(item);
  }
}

function renderAll() {
  ensureCurrentVisible();
  buildFilters();
  updateToolbar();
  buildSheet();
  renderQuestion();
  renderResult();
}

function showResult() {
  syncWrongBookFromAnswers();
  state.resultVisible = true;
  state.wrongBookOnly = false;
  saveState();
  renderAll();
  $("resultPanel").scrollIntoView({block:"start"});
}

function resetQuiz() {
  if (!confirm("确定清空所有作答记录和错题本并重新开始吗？")) return;
  state.answers = Array(TOTAL).fill(null);
  state.confirmed = Array(TOTAL).fill(false);
  state.wrongBook = [];
  state.current = 0;
  state.filter = "全部";
  state.typeFilter = "all";
  state.wrongBookOnly = false;
  state.resultVisible = false;
  state.submitted = false;
  // Imports share the storage entry. Only the dedicated import action should remove them.
  if (TOTAL > BASE_COUNT) saveState();
  else {
    try { localStorage.removeItem(STORAGE_KEY); } catch { $("saveWarning").hidden = false; }
  }
  renderAll();
}

function retryWrongBook() {
  if (state.wrongBook.length === 0) {
    alert("错题本还是空的，先答错几道题或手动标记吧。");
    return;
  }
  if (!confirm("把错题本里的题目重置为未作答，并只显示这些题开始重刷？")) return;
  state.wrongBook.forEach(id => { state.answers[id - 1] = null; state.confirmed[id - 1] = false; });
  state.resultVisible = false;
  state.submitted = false;
  state.wrongBookOnly = true;
  state.filter = "全部";
  state.current = state.wrongBook[0] - 1;
  saveState();
  renderAll();
  window.scrollTo({top: 0});
}

$("modeSelect").addEventListener("change", (e) => {
  state.mode = e.target.value;
  state.resultVisible = false;
  state.submitted = false;
  state.wrongBookOnly = false;
  saveState();
  renderAll();
});

$("resultBtn").addEventListener("click", showResult);
$("submitBtn").addEventListener("click", () => {
  const done = answeredCount();
  if (done < TOTAL) {
    const ok = confirm(`还有 ${TOTAL - done} 题未答，确定提交并评分吗？`);
    if (!ok) return;
  }
  state.submitted = true;
  showResult();
});

$("resetBtn").addEventListener("click", resetQuiz);
$("retryWrongBtn").addEventListener("click", retryWrongBook);
$("wrongOnlyBtn").addEventListener("click", () => applyFilter("全部", true));
$("hideResultBtn").addEventListener("click", () => {
  state.resultVisible = false;
  state.wrongBookOnly = false;
  saveState();
  renderAll();
});
$("wrongBookBtn").addEventListener("click", () => applyFilter("全部", !state.wrongBookOnly));
$("returnAll").addEventListener("click", () => applyFilter("全部", false));
$("markBtn").addEventListener("click", () => toggleWrongBook(QUESTIONS[state.current].id));
$("prevBtn").addEventListener("click", () => moveQuestion(-1));
$("nextBtn").addEventListener("click", () => moveQuestion(1));
$("confirmAnswer").addEventListener("click", () => {
  const q = QUESTIONS[state.current];
  const index = state.current;
  if (q.type === "multi") {
    if (!selectedOptions(state.answers[index]).length) return;
    state.confirmed[index] = true;
    if (!answersMatch(q, state.answers[index])) addWrongBook(q.id);
  } else if (q.type === "fill") {
    if (typeof state.answers[index] !== "string" || !state.answers[index].trim()) return;
    state.confirmed[index] = true;
    if (!answersMatch(q, state.answers[index])) addWrongBook(q.id);
  } else if (isOpenQuestion(q)) {
    const previous = state.answers[index];
    const text = previous && typeof previous === "object" && typeof previous.text === "string" ? previous.text : "";
    state.answers[index] = {text, revealed: true, verdict: null};
    state.confirmed[index] = true;
  } else {
    return;
  }
  saveState();
  renderAll();
});

document.addEventListener("keydown", e => {
  if (e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || e.isComposing ||
      $("importModal").open || $("questionArea").hidden ||
      e.target.closest("input, textarea, select, [contenteditable]")) return;
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    e.preventDefault();
    moveQuestion(e.key === "ArrowLeft" ? -1 : 1);
  } else if (/^[1-8]$/.test(e.key) && Number(e.key) <= (QUESTIONS[state.current]?.options?.length || 0)) {
    selectAnswer(Number(e.key) - 1);
  }
});

function handleEntry() {
  const entry = location.hash;
  if (entry !== "#import" && entry !== "#wrong-book") return;
  if (entry === "#wrong-book") {
    if ($("importModal").open) $("importModal").close();
    state.filter = "全部";
    state.wrongBookOnly = true;
    renderAll();
    revealQuestion();
  } else if (!$("importModal").open) {
    openImportModal();
  }
  // Consume the action once, but leave normal anchors such as #answerSheet alone.
  history.replaceState(null, "", location.href.split("#")[0]);
}

bindImport();
loadState();
pruneCorrectedWrongBook();
renderAll();
handleEntry();
window.addEventListener("hashchange", handleEntry);
