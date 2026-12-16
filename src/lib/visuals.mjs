/* lib/visuals.mjs — Codeforces 公开数据的构建期图表。 */
import { esc, num } from "./html.mjs";
import { bi } from "./i18n.mjs";

export function rating(cf) {
  const handles = (cf?.codeforces?.handles ?? []).map((handle) => ({
    ...handle,
    points: (handle.ratingHistory ?? [])
      .map((p) => ({ t: Date.parse(p.at), rating: p.rating }))
      .filter((p) => Number.isFinite(p.t) && Number.isFinite(p.rating))
      .sort((a, b) => a.t - b.t),
  })).filter((handle) => handle.points.length > 1);
  if (!handles.length) return "";

  const all = handles.flatMap((handle) => handle.points);
  const t0 = Math.min(...all.map((p) => p.t));
  const t1 = Math.max(...all.map((p) => p.t));
  const topRating = Math.max(2400, Math.ceil(Math.max(...all.map((p) => p.rating)) / 600) * 600);
  const left = 47, right = 501, top = 17, bottom = 187;
  const x = (t) => left + (t - t0) / (t1 - t0 || 1) * (right - left);
  const y = (r) => bottom - r / topRating * (bottom - top);

  const grid = Array.from({ length: 5 }, (_, i) => {
    const value = topRating * i / 4;
    const pos = y(value);
    return `<line class="grid-line" x1="${left}" x2="${right}" y1="${pos}" y2="${pos}"/>
      <text class="axis" x="${left - 10}" y="${pos + 4}" text-anchor="end">${value}</text>`;
  }).join("");
  const axis = [t0, t0 + (t1 - t0) / 2, t1].map((t, i) =>
    `<text class="axis" x="${x(t)}" y="213" text-anchor="${["start", "middle", "end"][i]}">${new Date(t).toISOString().slice(0, 7)}</text>`
  ).join("");
  const series = handles.map((handle, i) => {
    const path = handle.points.map((p, j) => (j ? "L " : "M ") + x(p.t).toFixed(1) + " " + y(p.rating).toFixed(1)).join(" ");
    const peak = handle.points.reduce((max, p) => p.rating > max.rating ? p : max);
    const rounds = handle.points.map((p) => [p.t, p.rating, +x(p.t).toFixed(1), +y(p.rating).toFixed(1)]);
    return `
    <g class="chart-series" data-rating-series="${i}" data-rating-handle="${esc(handle.handle)}" data-rating-rounds="${esc(JSON.stringify(rounds))}">
      <path class="series series-${i}" d="${path}"/>
      <circle class="chart-peak" cx="${x(peak.t).toFixed(1)}" cy="${y(peak.rating).toFixed(1)}" r="4"/>
    </g>`;
  }).join("");
  const account = (handle, i) => `
    <li class="rating-account" data-rating-account="${i}">
      <span class="rating-key" aria-hidden="true"></span>
      <span class="rating-handle" lang="en">@${esc(handle.handle)}</span>
      <strong>${num(handle.maxRating)}</strong>
    </li>`;
  const choices = handles.map((handle, i) =>
    `<button class="rating-choice" type="button" data-rating-choice="${i}" aria-controls="rating-chart" aria-pressed="false">@${esc(handle.handle)}</button>`
  ).join("");
  const labelEn = "Codeforces rating history";
  const labelZh = "Codeforces 评分历史";

  return `
<figure class="rating-figure" data-rating>
  <figcaption class="rating-heading">
    <span lang="en">CODEFORCES RATING</span>
    <span${bi("各账号历史最高", "Peak by account")}>各账号历史最高</span>
  </figcaption>
  <ul class="rating-accounts">${handles.map(account).join("")}</ul>
  <svg class="chart" id="rating-chart" viewBox="0 0 513 224" role="img"
    aria-label="${labelZh}" data-zh-label="${labelZh}" data-en-label="${labelEn}"
    data-plot-bounds="${left} ${right} ${top} ${bottom}">
    ${grid}${series}${axis}
    <g class="chart-cursor" data-rating-cursor aria-hidden="true" visibility="hidden">
      <path class="chart-guide" data-rating-guide/>
      <circle class="chart-dot" data-rating-dot r="5"/>
    </g>
  </svg>
  ${handles.length > 1 ? `<div class="rating-switch" data-rating-controls role="group" aria-label="突出显示账号曲线"
    data-zh-label="突出显示账号曲线" data-en-label="Highlight an account" hidden>
    <span${bi("突出曲线", "Highlight")}>突出曲线</span>${choices}
  </div>` : ""}
  <div class="rating-inspector" data-rating-inspector hidden>
    <div class="rating-readout">
      <div>
        <span class="rating-inspector-kicker" lang="en">ROUND / <time data-rating-date></time></span>
        <p class="rating-inspector-handle" lang="en" data-rating-inspector-handle></p>
      </div>
      <div class="rating-inspector-score">
        <strong data-rating-value></strong><span data-rating-delta></span>
      </div>
    </div>
    <label class="rating-inspector-label" for="rating-round"${bi("拖动滑杆或点击曲线，查看每场评分", "Drag the slider or tap the chart to explore rounds")}>拖动滑杆或点击曲线，查看每场评分</label>
    <input class="rating-range" type="range" min="0" step="1" id="rating-round" data-rating-range>
  </div>
</figure>`;
}

export const VISUALS = { rating };
