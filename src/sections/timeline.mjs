/* sections/timeline.mjs — 四个阶段共用一条路线，正文直接生成。 */

import { esc } from "../lib/html.mjs";
import { ghostTitle } from "../components/ghost-title.mjs";
import { bi } from "../lib/i18n.mjs";
import { sectionHead } from "../components/section-head.mjs";

export const waypointId = (index) => `waypoint-${index + 1}`;

const jumps = {
  about: ["看看我在学什么", "See what I study"],
  competition: ["查看竞赛记录", "Browse contest records"],
  work: ["探索项目与评分", "Explore projects and ratings"],
  contact: ["和我聊聊", "Get in touch"],
};

const log = (s, id) => {
  if (!s.log) return "";
  const jump = Object.hasOwn(jumps, s.jump) ? jumps[s.jump] : null;
  return `<details class="tl-log" id="${id}-log" name="waypoint-notes" data-waypoint-log>
    <summary>
      <span class="tl-log-more"${bi("查看站点记录", "View waypoint notes")}>查看站点记录</span>
      <span class="tl-log-less"${bi("收起站点记录", "Hide waypoint notes")}>收起站点记录</span>
      <span class="tl-log-icon" aria-hidden="true"></span>
    </summary>
    <div class="tl-log-body">
      <p${bi(s.log, s.logEn)}>${esc(s.log)}</p>
      ${jump ? `<a href="#${esc(s.jump)}"><span${bi(...jump)}>${esc(jump[0])}</span><span aria-hidden="true">↗</span></a>` : ""}
    </div>
  </details>`;
};

const stop = (s, index, { next = false, latest = false } = {}) => `
  <li class="tl-stop${next ? " is-next" : latest ? " is-latest" : ""}" id="${waypointId(index)}" data-tl-stop>
    <span class="tl-pin">
      <span class="tl-node" aria-hidden="true" data-tl-node></span>
      ${s.log ? `<button class="tl-pick" type="button" data-waypoint-pick hidden tabindex="-1" aria-expanded="false"
        aria-controls="${waypointId(index)}-log" aria-label="${esc(next ? (s.tag ?? "NEXT") : s.year)}"></button>` : ""}
    </span>
    <div class="tl-body">
      <div class="tl-stamp" lang="en">
        <span class="tl-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
        <span class="tl-tag">${next ? "OUTBOUND" : esc(s.tag)}</span>
      </div>
      ${next ? `<h3 class="tl-year" lang="en">${esc(s.tag ?? "NEXT")}</h3>` : `<h3 class="tl-year">${esc(s.year)}</h3>`}
      ${next
        ? `<p class="tl-line"${bi(s.line, s.lineEn)}>${esc(s.line ?? "")}</p>`
        : (s.lines ?? []).map((t, j) => `<p class="tl-line"${bi(t, s.linesEn?.[j])}>${esc(t)}</p>`).join("")}
      ${(s.miles ?? s.keys)?.length
        ? `<ul class="tl-miles">${(s.miles ?? s.keys).map((m) => `<li lang="en">${esc(m)}</li>`).join("")}</ul>`
        : ""}
      ${log(s, waypointId(index))}
    </div>
  </li>`;

export const timeline = ({ metrics, ctx }) => {
  const tl = metrics.timeline ?? {};
  const stops = tl.stops ?? [];
  const count = String(stops.length + 1).padStart(2, "0");
  return `
<section id="timeline" class="section has-ghost">
  ${ghostTitle("PATH SO FAR")}
  <div class="wrap">
    ${sectionHead({ num: ctx.num, title: "路径", titleEn: "Path so far", note: tl.range })}
    <p class="tl-intro"${bi(tl.intro, tl.introEn)}>${esc(tl.intro ?? "")}</p>
    <div class="tl-frame" style="--tl-columns:${stops.length + 1}">
      <p class="tl-caption meta" lang="en" aria-hidden="true"><span>FLIGHT PATH</span><span>${count} WAYPOINTS</span></p>
      <ol class="tl-track" role="list" data-tl-track>
        ${stops.map((s, i) => stop(s, i, { latest: i === stops.length - 1 })).join("")}
        ${stop(tl.next ?? {}, stops.length, { next: true })}
      </ol>
      <svg class="tl-svg" aria-hidden="true" preserveAspectRatio="none">
        <path class="tl-trail"/>
        <path class="tl-path" d=""/>
        <path class="tl-future"/>
        <path class="tl-signal" pathLength="1"/>
      </svg>
    </div>
  </div>
</section>`;
};
