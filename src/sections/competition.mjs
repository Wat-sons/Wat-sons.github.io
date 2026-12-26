/* sections/competition.mjs — 竞赛
   主张：大数字 + 小文字。数字本身是视觉元素。
   图形素材是真实 rating 曲线（来自 src/data/cf.json），不是示意图。 */

import { ghostTitle } from "../components/ghost-title.mjs";
import { bi } from "../lib/i18n.mjs";
import { sectionHead } from "../components/section-head.mjs";
import { awardRow } from "../components/award-row.mjs";
import { esc } from "../lib/html.mjs";
import { VISUALS } from "../lib/visuals.mjs";
import { tag, textLink } from "../components/pill.mjs";

export const competition = ({ competitions, contests, cf, ctx }) => {
  const levels = competitions.levels ?? {};

  // 保留已约定的获奖顺序，浏览时可以切换为最新优先。
  const awards = [...(competitions.awards ?? [])]
    .sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const years = [...new Set(awards.map((a) => String(a.date).slice(0, 4)))].reverse();

  // 等级 / 成绩 / 详情的英文**查表得来**，不是逐条硬写：表在 competitions.json 的
  // stageEn / resultEn / extraEn 里，一个中文值对一个英文值 —— 同一个词在不同奖项上不会翻得不一样。
  const stageEn = competitions.stageEn ?? {};
  const resultEn = competitions.resultEn ?? {};
  const extraEn = competitions.extraEn ?? {};
  const rows = awards
    .map((a) => awardRow({
      a: { ...a, stageEn: stageEn[a.stage], resultEn: resultEn[a.result], extraEn: extraEn[a.extra] },
      tone: `tone-${levels[a.level]?.tone ?? "blue"}`,
    }))
    .join("");

  const certNames = awards.flatMap((a) => (a.certs ?? []).map((n) => ({ n, a })));
  const certBlock = certNames.length ? `
    <details class="award-more">
      <summary class="pill"${bi(`证书清单 · ${certNames.length}`, `Certificates · ${certNames.length}`)}>证书清单 · ${certNames.length}</summary>
      <ul class="cert-items">${certNames.map(({ n, a }) =>
        `<li><span class="award-name">${esc(n)}</span><span class="award-meta">${esc(a.title)}</span></li>`).join("")}</ul>
    </details>` : "";

  // The training record lives here, not in Selected Work: it is a competition
  // practice profile with its real Codeforces rating chart, not a project.
  const training = contests?.training;
  const trainingBlock = training ? `
    <div class="cp-panel reveal" data-training-log>
      <div class="cp-copy">
        <p class="meta accent cp-kicker">${esc(training.kicker ?? "TRAINING LOG")}</p>
        <h3 class="work-title cp-title">${esc(training.title)}</h3>
        <p class="work-title-cn cn">${esc(training.titleCn)}</p>
        <p class="work-desc"${bi(training.desc, training.descEn)}>${esc(training.desc)}</p>
        <div class="work-tags">${(training.tags ?? []).map((t) => tag(t)).join("")}</div>
        <div class="work-links">${(training.links ?? []).map((l) => textLink({
          href: l.url,
          label: l.label,
          labelEn: l.labelEn,
          ico: l.ico ?? "",
        })).join("")}</div>
      </div>
      <div class="cp-chart" aria-label="Codeforces 公开评分历史" data-zh-label="Codeforces 公开评分历史" data-en-label="Public Codeforces rating history">${VISUALS.rating(cf)}</div>
    </div>` : "";

  return `
<section id="competition" class="section has-ghost">
  ${ghostTitle("COMPETITION")}
  <div class="wrap">
    ${sectionHead({
      num: ctx.num,
      title: "竞赛",
      titleEn: "Competition Record",
      note: ctx.note, noteEn: ctx.noteEn,
    })}
    ${trainingBlock}

    <div class="award-panel" data-award-panel>
      <div class="award-toolbar" data-award-controls hidden>
        <div class="award-years" role="group" aria-label="按年份筛选" data-zh-label="按年份筛选" data-en-label="Filter by year">
          <button type="button" class="award-filter" data-award-filter="all" aria-pressed="true" aria-controls="award-list"${bi("全部年份", "All years")}>全部年份</button>
          ${years.map((y) => `<button type="button" class="award-filter" data-award-filter="${esc(y)}" aria-pressed="false" aria-controls="award-list">${esc(y)}</button>`).join("")}
        </div>
        <div class="award-tools">
          <button type="button" class="award-filter award-sort" data-award-sort aria-pressed="false" aria-controls="award-list">
            <span aria-hidden="true">⇅</span><span${bi("最新优先", "Newest first")}>最新优先</span>
          </button>
          <div class="award-search">
            <label class="sr-only" for="award-query"${bi("搜索奖项", "Search awards")}>搜索奖项</label>
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="8.2" cy="8.2" r="4.9"/><path d="m12 12 4 4" stroke-linecap="round"/></svg>
            <input type="search" id="award-query" placeholder="搜索赛事或奖项" data-zh-placeholder="搜索赛事或奖项" data-en-placeholder="Search contests or awards" aria-controls="award-list">
          </div>
        </div>
      </div>
      <p class="award-count meta" data-award-count role="status" hidden></p>
      <ul class="award-list" id="award-list">${rows}</ul>
      <div class="award-empty" data-award-empty hidden>
        <p${bi("没有符合筛选条件的奖项。", "No awards match the current filters.")}>没有符合筛选条件的奖项。</p>
        <button class="award-filter" type="button" data-award-reset${bi("清除筛选", "Clear filters")}>清除筛选</button>
      </div>
    </div>
    ${certBlock}
  </div>
</section>`;
};
