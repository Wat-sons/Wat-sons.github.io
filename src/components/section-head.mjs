/* components/section-head.mjs — 区块头：编号 + 中英标题 + 右侧说明 */

import { esc } from "../lib/html.mjs";
import { bi } from "../lib/i18n.mjs";

export const sectionHead = ({ num, title, titleEn, note, noteEn }) => `
  <header class="sec-head">
    <span class="sec-num" aria-hidden="true">${esc(num)}</span>
    <h2 class="sec-title"><span lang="zh-CN">${esc(title)}</span>${titleEn ? `<span class="en" lang="en">${esc(titleEn)}</span>` : ""}</h2>
    ${note ? `<p class="sec-note"${bi(note, noteEn)}>${esc(note)}</p>` : ""}
  </header>`;
