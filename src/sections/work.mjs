/* sections/work.mjs — Selected Work */

import { ghostTitle } from "../components/ghost-title.mjs";
import { sectionHead } from "../components/section-head.mjs";
import { projectCard } from "../components/project-card.mjs";
import { projectCover } from "../components/project-cover.mjs";
import { VISUALS } from "../lib/visuals.mjs";

export const work = ({ projects, cf, ctx }) => {
  const visualFor = (key) => {
    if (key === "rating") return VISUALS.rating(cf);
    return "";
  };

  const items = (projects.items ?? []).map((item) => projectCard({
    item,
    visual: item.visual === "cover" && item.cover
      ? projectCover({ cover: item.cover })
      : visualFor(item.visual),
  })).join("");

  const body = items || `<p class="work-empty">项目资料整理中。</p>`;

  return `
<section id="work" class="section has-ghost">
  ${ghostTitle("WORK")}
  <div class="wrap">
    ${sectionHead({
      num: ctx.num,
      title: "项目",
      titleEn: "Selected Work",
      note: ctx.note, noteEn: ctx.noteEn,
    })}
    <div class="work-list">${body}</div>
  </div>
</section>`;
};
