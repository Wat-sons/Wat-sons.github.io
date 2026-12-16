/* 仅索引当前页面可访问的区块、项目和站点。 */
import { esc } from "../lib/html.mjs";
import { bi } from "../lib/i18n.mjs";
import { waypointId } from "../sections/timeline.mjs";

const titles = {
  work: ["项目", "Selected Work", "作品 工作 projects"],
  competition: ["竞赛记录", "Competition", "奖项 获奖 awards contests"],
  timeline: ["路径", "Timeline", "航线 时间线 年份 flight path"],
  about: ["关于我", "About", "学习 个人简介 profile education"],
  contact: ["联系", "Contact", "邮箱 邮件 email blog github"],
};
const categories = {
  section: ["区块", "Section", "01"],
  project: ["项目", "Project", "02"],
  waypoint: ["站点", "Waypoint", "03"],
};

export const siteSearch = ({ profile, projects, metrics }) => {
  const timeline = metrics.timeline ?? {};
  const waypoints = [...(timeline.stops ?? []), timeline.next ?? {}];
  const rows = [
    ["top", "section", "首页", "Home", "首屏 introduction"],
    ...(profile.nav ?? []).map(n => [n.id, "section", ...(titles[n.id] ?? [n.label, n.label, ""])]),
    ...(projects.items ?? []).map(p => ["project-" + p.id, "project", p.titleCn ?? p.title, p.title, (p.tags ?? []).join(" ")]),
    ...waypoints.map((s, index) => {
      const title = s.year ? `${s.year} / ${s.tag}` : (s.tag ?? "NEXT");
      return [waypointId(index), "waypoint", title, title, "路径 航线 时间线 timeline flight path"];
    }),
  ];
  const items = rows.map(([id, kind, zh, en, aliases], index) => {
    const [kindZh, kindEn, code] = categories[kind];
    return `<li class="site-find-option" id="site-result-${index}" role="option" aria-selected="false"
      data-find-target="${esc(id)}" data-find-text="${esc([zh, en, aliases, id, kindZh, kindEn].join(" "))}">
      <span class="site-find-code" aria-hidden="true">${code}</span>
      <span class="site-find-name"${zh === en ? ' lang="en"' : bi(zh, en)}>${esc(zh)}</span>
      <span class="site-find-kind"${bi(kindZh, kindEn)}>${kindZh}</span>
      <span class="site-find-arrow" aria-hidden="true">↗</span>
    </li>`;
  }).join("");
  return `<dialog class="site-find" id="site-find" aria-labelledby="site-find-title" data-site-find>
    <div class="site-find-inner">
      <div class="site-find-head">
        <div>
          <p class="site-find-kicker meta" lang="en"><span></span> QUCHEN / SITE INDEX</p>
          <h2 id="site-find-title"${bi("快速跳转", "Quick jump")}>快速跳转</h2>
        </div>
        <button class="site-find-close" type="button" data-site-find-close aria-label="关闭"
          data-zh-label="关闭" data-en-label="Close">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg>
        </button>
      </div>
      <div class="site-find-query">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="8.5" cy="8.5" r="4.75"/><path d="m12.1 12.1 4.3 4.3"/></svg>
        <input type="search" role="combobox" aria-autocomplete="list" aria-controls="site-find-list" aria-expanded="true"
          aria-label="搜索区块、项目或年份" data-zh-label="搜索区块、项目或年份" data-en-label="Search sections, projects, or years"
          placeholder="搜索项目、竞赛或年份…" data-zh-placeholder="搜索项目、竞赛或年份…" data-en-placeholder="Search projects, contests, or years…"
          data-site-find-input autocomplete="off" spellcheck="false" autofocus>
      </div>
      <p class="site-find-count" role="status" data-site-find-count></p>
      <ul class="site-find-list" id="site-find-list" role="listbox" aria-label="跳转目标"
        data-zh-label="跳转目标" data-en-label="Jump targets">${items}</ul>
      <p class="site-find-empty" data-site-find-empty hidden${bi("没有匹配项，试试 2025、Codeforces 或竞赛。", "No matches. Try 2025, Codeforces, or competition.")}>没有匹配项，试试 2025、Codeforces 或竞赛。</p>
      <p class="site-find-foot" aria-hidden="true">
        <span><kbd>↑</kbd> <kbd>↓</kbd> <span${bi("选择", "Select")}>选择</span></span>
        <span><kbd>↵</kbd> <span${bi("前往", "Go")}>前往</span></span>
        <span><kbd>Esc</kbd> <span${bi("关闭", "Close")}>关闭</span></span>
      </p>
    </div>
  </dialog>`;
};
