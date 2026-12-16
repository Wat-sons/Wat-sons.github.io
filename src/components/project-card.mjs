/* components/project-card.mjs — 项目简介、链接和可选的图表。 */

import { esc } from "../lib/html.mjs";
import { bi } from "../lib/i18n.mjs";
import { tag, textLink } from "./pill.mjs";

export const projectCard = ({ item, visual }) => `
  <article class="work-item${visual ? "" : " is-textonly"}" id="project-${esc(item.id)}">
    <div class="work-body">
      <div class="work-index"><span>PROJECT / ${esc(item.index)}</span><span>${esc(item.year)}</span></div>
      <h3 class="work-title" lang="en">${esc(item.title)}</h3>
      ${item.titleCn ? `<p class="work-title-cn cn" lang="zh-CN">${esc(item.titleCn)}</p>` : ""}
      <p class="work-desc"${bi(item.desc, item.descEn)}>${esc(item.desc)}</p>
      <div class="work-footer">
        <div class="work-tags">${(item.tags ?? []).map((t) => tag(t)).join("")}</div>
        ${(item.links ?? []).length
          ? `<div class="work-links">${item.links.map((l) => textLink({ href: l.url, label: l.label, labelEn: l.labelEn, ico: l.ico ?? "" })).join("")}</div>`
          : ""}
      </div>
    </div>
    ${visual ? `<div class="work-media">${visual}</div>` : ""}
  </article>`;
