/* components/project-cover.mjs — 真实项目截图封面。
   只展示线上页面真实截取（assets/projects/*.webp），不画替代界面；
   截图来自主站 2026.12.20 的真实采集合集。 */

import { esc } from "../lib/html.mjs";
import { bi } from "../lib/i18n.mjs";

const ARROW = `<svg class="arrow" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="none"
  stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5"/></svg>`;

export const projectCover = ({ cover }) => {
  const alt = cover.alt ?? "";
  const altEn = cover.altEn ?? alt;
  const label = cover.label ?? "打开真实页面";
  const labelEn = cover.labelEn ?? "Open live page";
  return `
  <figure class="work-cover" data-work-cover>
    <a class="work-cover-link" href="${esc(cover.href)}" target="_blank" rel="noopener" data-cover-link>
      <span class="work-cover-frame">
        <span class="work-cover-bar" aria-hidden="true">
          <span class="work-cover-dots"><i></i><i></i><i></i></span>
          <span class="work-cover-url">${esc(cover.urlLabel ?? "")}</span>
          <span class="work-cover-tag">REAL CAPTURE</span>
        </span>
        <img class="work-cover-img" src="${esc(cover.src)}" width="${Number(cover.width) || 1440}" height="${Number(cover.height) || 1000}"
          loading="lazy" decoding="async" alt="${esc(alt)}"
          data-zh-alt="${esc(alt)}" data-en-alt="${esc(altEn)}">
        <span class="work-cover-open"><span${bi(label, labelEn)}>${esc(label)}</span>${ARROW}</span>
      </span>
    </a>
    <figcaption class="work-cover-cap"><span>${esc(cover.caption ?? "REAL CAPTURE")}</span><span>${esc(cover.meta ?? "2026.12.20")}</span></figcaption>
  </figure>`;
};
