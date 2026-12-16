/* components/stat-block.mjs — 大数字 + 小文字
   「大数字成为视觉元素」是这个站的主要叙事手段，所以单独抽成组件。 */

import { esc, num } from "../lib/html.mjs";
import { bi } from "../lib/i18n.mjs";

export const statBlock = ({ value, unit, label, labelEn, note, noteEn, plain = false }) => {
  const shown = typeof value === "number" ? num(value) : esc(value);
  const small = unit ? `<small>${esc(unit)}</small>` : "";
  return `<div class="hero-stat">
    <span class="stat-num${plain ? " is-plain" : ""}">${shown}${small}</span>
    <div class="stat-label"${bi(label, labelEn)}>${esc(label)}</div>
    ${note ? `<div class="stat-note"${bi(note, noteEn)}>${esc(note)}</div>` : ""}
  </div>`;
};
