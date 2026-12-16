/* sections/hero.mjs — 简介、快捷入口、轨道插画与关键数据。 */

import { esc } from "../lib/html.mjs";
import { bi } from "../lib/i18n.mjs";
import { statBlock } from "../components/stat-block.mjs";

export const hero = ({ profile, metrics }) => {
  const h = profile.hero;

  const lines = h.headline.map((line, i) => {
    const inner = i === h.markLine ? `<span class="mark">${esc(line)}</span>` : esc(line);
    return `<span class="reveal-line"><span>${inner}</span></span>`;
  }).join("");

  const stats = (metrics.hero ?? [])
    .map((s, i) => statBlock({ ...s, plain: i !== 1 }))
    .join("");

  return `
<section id="top" class="hero">
  <div class="wrap">
    <div class="hero-layout">
      <div class="hero-main">
        <p class="eyebrow hero-kicker" lang="en"><span aria-hidden="true"></span>${esc(h.eyebrow)}</p>
        <h1 class="display" lang="en">${lines}</h1>
        <p class="lead"${bi(h.lead, h.leadEn)}>${esc(h.lead)}</p>
        <div class="hero-actions">
          <a class="pill is-solid hero-primary" href="#work"><span${bi("查看项目", "View work")}>查看项目</span><span aria-hidden="true">↘</span></a>
          <a class="pill hero-secondary" href="#competition"><span${bi("竞赛记录", "Competition record")}>竞赛记录</span><span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div class="hero-visual" aria-hidden="true"><div class="hero-scenery"></div></div>
    </div>

    <div class="hero-stats">${stats}</div>
  </div>
</section>`;
};
