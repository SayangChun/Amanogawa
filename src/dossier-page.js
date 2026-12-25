import { saya } from "./data/saya.js";
import { dossier, dossierSources } from "./data/saya-dossier.js";
import {
  esc,
  initStarfield,
  bindHeader,
  renderSiteHeader,
  renderSiteFooter,
  bindReveal,
} from "./shared.js";

const app = document.querySelector("#app");
const SPOILER_KEY = "amanogawa-dossier-spoilers";

const srcRefs = (ids = []) =>
  ids.length
    ? `<span class="src-refs" aria-label="资料来源">${ids
        .map(
          (id) =>
            `<a class="src-ref" href="#source-${id}" title="${esc(
              dossierSources.find((s) => s.id === id)?.label || `来源 ${id}`,
            )}">[${id}]</a>`,
        )
        .join("")}</span>`
    : "";

const spoilerFlag = () => `<span class="spoiler-flag">剧透</span>`;

const toc = [
  { id: "d-profile", label: "基本档案" },
  { id: "d-symbols", label: "姓名与象征" },
  { id: "d-personality", label: "性格全解" },
  { id: "d-family", label: "家庭背景" },
  { id: "d-relations", label: "人际关系" },
  { id: "d-timeline", label: "成长经历" },
  { id: "d-daily", label: "兴趣与日常" },
  { id: "d-works", label: "作品与评价" },
  { id: "d-sources", label: "资料来源" },
];

const sectionHead = (num, eyebrow, title, desc) => `
  <div class="section-head">
    <div>
      <p class="eyebrow"><span class="dossier-num">${num}</span> ${esc(eyebrow)}</p>
      <h2>${esc(title)}</h2>
      ${desc ? `<p class="section-desc">${esc(desc)}</p>` : ""}
    </div>
  </div>
`;

const renderHero = () => `
  <section class="archive-hero dossier-hero">
    <div class="archive-hero-copy">
      <p class="eyebrow">
        <span class="dot blue"></span>
        Complete Dossier
        <span class="dot amber"></span>
      </p>
      <h1>天之川沙夜 · 完整人物志</h1>
      <p class="archive-lede">
        把目前公开能查到的关于她的一切，收进这一页：从生日、异色瞳与姓名隐喻，到性格的两面、
        <strong>具体家庭背景</strong>、人际关系、按时间顺序梳理的成长经历，以及本篇与两部 Fan Disc 的结局。
        每条信息尽量附来源编号，官方设定与百科 / 玩家考据分开标注。
      </p>
      <div class="dossier-hero-actions">
        <button type="button" class="btn btn-primary" id="spoiler-toggle" aria-pressed="false">
          隐藏剧透段落
        </button>
        <a class="btn btn-ghost" href="./quotes.html">读她的星笺</a>
        <a class="btn btn-ghost" href="./gallery.html">看她的图集</a>
      </div>
      <p class="dossier-spoiler-note">
        本页默认展开全部内容（含个人线、FD / IF 结局剧透）。点上方按钮可一键折叠所有标有「剧透」的段落。
      </p>
      <div class="archive-stats">
        ${dossier.highlights
          .map(
            (h) => `
          <div class="stat-pill">
            <span>${esc(h.value)}</span>${esc(h.label)}${h.sub ? ` · ${esc(h.sub)}` : ""}
          </div>
        `,
          )
          .join("")}
      </div>
    </div>
    <aside class="archive-hero-side glass dossier-side">
      <p class="label">Dossier Index</p>
      <nav class="dossier-index" aria-label="人物志目录">
        ${toc
          .map(
            (t, i) => `
          <a href="#${t.id}">
            <span class="dossier-index-num">${String(i + 1).padStart(2, "0")}</span>
            <span>${esc(t.label)}</span>
          </a>
        `,
          )
          .join("")}
      </nav>
      <div class="dossier-side-foot">
        <p>资料整理自 ${dossierSources.length} 处公开来源</p>
        <a class="btn btn-ghost" href="#d-sources">查看来源与口径说明</a>
      </div>
    </aside>
  </section>
`;

const renderProfile = () => `
  <section class="section" id="d-profile">
    ${sectionHead("01", "Profile", "基本档案", "把散落在官方介绍与数据库中的参数，完整拼成一张表。")}
    <div class="glass dossier-table-wrap">
      <dl class="dossier-table">
        ${dossier.profiles
          .map(
            (p) => `
          <div class="dossier-row">
            <dt>${esc(p.k)}</dt>
            <dd>${esc(p.v)}${srcRefs(p.src)}</dd>
          </div>
        `,
          )
          .join("")}
      </dl>
    </div>
    <p class="dossier-original">
      官方介绍原文（日文）：「濃い青と黄色みがかったオレンジの、左右で違う色の瞳・オッドアイを持つ少女。成績優秀でまじめ、一見しっかり者のようだが、それは頑張って演じている姿。本当の彼女はどこか抜けていて、放っておけないところがある。」${srcRefs([1, 2])}
    </p>
  </section>
`;

const renderSymbols = () => `
  <section class="section" id="d-symbols">
    ${sectionHead("02", "Names & Symbols", "姓名、称号与象征", "她的名字、眼睛与外号背后，都连着同一片星空。")}
    <div class="dossier-card-grid dossier-symbols">
      ${dossier.symbols
        .map(
          (s) => `
        <article class="glass dossier-card">
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.body)}${srcRefs(s.src)}</p>
        </article>
      `,
        )
        .join("")}
    </div>
  </section>
`;

const renderPersonality = () => `
  <section class="section" id="d-personality">
    ${sectionHead("03", "Personality", "性格全解", "「认真可靠的优等生」只是她努力演出来的模样。")}
    <div class="glass dossier-quote-panel">
      <p class="dossier-panel-label">官方表述 · 现在</p>
      ${dossier.personality.official.map((t) => `<p>${esc(t)}</p>`).join("")}
      ${srcRefs(dossier.personality.officialSrc)}
    </div>
    <div class="dossier-card-grid dossier-personality">
      ${dossier.personality.facets
        .map(
          (f) => `
        <article class="glass dossier-card">
          <h3>${esc(f.title)}</h3>
          <p>${esc(f.body)}${srcRefs(f.src)}</p>
        </article>
      `,
        )
        .join("")}
    </div>
  </section>
`;

const renderFamily = () => `
  <section class="section" id="d-family">
    ${sectionHead("04", "Family Background", "家庭背景", "官方介绍几乎没有正面写她的家，但剧情与考据留下了相当具体的轮廓。")}
    <p class="dossier-lead">${esc(dossier.family.lead)}</p>
    <div class="dossier-family-grid">
      ${dossier.family.members
        .map(
          (m) => `
        <article class="glass dossier-card dossier-member">
          <span class="dossier-member-role">${esc(m.role)}</span>
          <h3>${esc(m.title)}</h3>
          <p>${esc(m.body)}${srcRefs(m.src)}</p>
        </article>
      `,
        )
        .join("")}
    </div>
    <div class="dossier-card-grid dossier-family-extra">
      ${dossier.family.extra
        .map(
          (e) => `
        <article class="glass dossier-card${e.spoiler ? " is-spoiler" : ""}">
          ${e.spoiler ? spoilerFlag() : ""}
          <h3>${esc(e.title)}</h3>
          <p>${esc(e.body)}${srcRefs(e.src)}</p>
        </article>
      `,
        )
        .join("")}
    </div>
  </section>
`;

const renderRelations = () => `
  <section class="section" id="d-relations">
    ${sectionHead("05", "Relationships", "人际关系", "围绕在她身边的每一个人，几乎都参与了她的人生转折。")}
    <div class="dossier-relations">
      ${dossier.relations
        .map(
          (r) => `
        <article class="glass dossier-card dossier-relation${r.spoiler ? " is-spoiler" : ""}">
          <div class="dossier-relation-head">
            <h3>${esc(r.name)}</h3>
            ${r.spoiler ? spoilerFlag() : ""}
          </div>
          <p class="dossier-relation-tag">${esc(r.tag)}</p>
          <p>${esc(r.body)}${srcRefs(r.src)}</p>
        </article>
      `,
        )
        .join("")}
    </div>
  </section>
`;

const renderTimeline = () => `
  <section class="section" id="d-timeline">
    ${sectionHead("06", "Life & Story", "成长经历 · 时间轴", "按时间顺序而非剧情呈现顺序排列，从转学那天一直写到多年以后。")}
    <div class="dossier-timeline">
      ${dossier.timeline
        .map(
          (t, i) => `
        <article class="dossier-timeline-item">
          <div class="dossier-timeline-marker" aria-hidden="true"><span></span></div>
          <div class="glass dossier-timeline-card${t.spoiler ? " is-spoiler" : ""}">
            <div class="dossier-timeline-meta">
              <span class="dossier-era">${esc(t.era)}</span>
              ${t.spoiler ? spoilerFlag() : ""}
            </div>
            <h3>${esc(t.title)}</h3>
            <p>${esc(t.body)}${srcRefs(t.src)}</p>
          </div>
        </article>
      `,
        )
        .join("")}
    </div>
  </section>
`;

const renderDaily = () => `
  <section class="section" id="d-daily">
    ${sectionHead("07", "Daily Life", "兴趣、习惯与日常", "把宏大的星空放一放，看看她一天里那些很小的事。")}
    <div class="dossier-card-grid dossier-daily">
      ${dossier.daily
        .map(
          (d) => `
        <article class="glass dossier-card${d.spoiler ? " is-spoiler" : ""}">
          ${d.spoiler ? spoilerFlag() : ""}
          <h3>${esc(d.title)}</h3>
          <p>${esc(d.body)}${srcRefs(d.src)}</p>
        </article>
      `,
        )
        .join("")}
    </div>
  </section>
`;

const renderWorks = () => `
  <section class="section" id="d-works">
    ${sectionHead("08", "Works & Reception", "作品、荣誉与评价", "她所属的作品，以及玩家与评论如何看待这个角色。")}
    <div class="dossier-works-layout">
      <div class="glass dossier-panel">
        <p class="dossier-panel-label">登场作品</p>
        <ul class="dossier-clean-list">
          ${dossier.works.releases
            .map((r) => `<li><strong>${esc(r.name)}</strong><span>${esc(r.note)}</span></li>`)
            .join("")}
        </ul>
        <p class="dossier-staff">${esc(dossier.works.staff)}</p>
      </div>
      <div class="glass dossier-panel">
        <p class="dossier-panel-label">荣誉与解锁</p>
        <ul class="dossier-clean-list">
          ${dossier.works.awards
            .map(
              (a) =>
                `<li><strong>${esc(a.title)}</strong><span>${esc(a.body)}${srcRefs(a.src)}</span></li>`,
            )
            .join("")}
        </ul>
      </div>
    </div>
    <div class="glass dossier-panel dossier-reviews">
      <p class="dossier-panel-label">角色评价摘录${srcRefs(dossier.works.reviewSrc)}</p>
      ${dossier.works.reviews.map((r) => `<p>${esc(r)}</p>`).join("")}
    </div>
  </section>
`;

const renderSources = () => `
  <section class="section" id="d-sources">
    ${sectionHead("09", "Sources & Notes", "资料来源与口径说明", "正文中的 [1] [2] 对应下列来源，点击可回到出处。")}
    <div class="glass dossier-panel">
      <ol class="dossier-source-list">
        ${dossierSources
          .map(
            (s) => `
          <li id="source-${s.id}">
            <a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} ↗</a>
            <span>${esc(s.detail)}</span>
          </li>
        `,
          )
          .join("")}
      </ol>
    </div>
    <div class="glass dossier-panel dossier-caveats">
      <p class="dossier-panel-label">考据口径与已知分歧</p>
      <ul>
        ${dossier.caveats.map((c) => `<li>${esc(c)}</li>`).join("")}
      </ul>
    </div>
    <p class="dossier-disclaimer">
      本页为个人同人向资料整理，仅汇总公开可查的角色信息，版权归 PULLTOP 及原作者所有。
      详情可能随版本、译本与二手整理而略有出入；如发现更准确的原文，欢迎补充进
      <code>src/data/saya-dossier.js</code>。
    </p>
  </section>
`;

function renderPage() {
  const showSpoilers = localStorage.getItem(SPOILER_KEY) !== "hidden";
  app.innerHTML = `
    ${renderSiteHeader({ active: "dossier", base: "." })}
    <main class="page dossier-page${showSpoilers ? "" : " hide-spoilers"}">
      ${renderHero()}
      ${renderProfile()}
      ${renderSymbols()}
      ${renderPersonality()}
      ${renderFamily()}
      ${renderRelations()}
      ${renderTimeline()}
      ${renderDaily()}
      ${renderWorks()}
      ${renderSources()}
    </main>
    ${renderSiteFooter(saya)}
  `;
}

function boot() {
  renderPage();
  initStarfield();
  bindHeader("dossier");
  bindReveal(app);

  const btn = document.querySelector("#spoiler-toggle");
  const page = document.querySelector(".dossier-page");
  const syncBtn = () => {
    const hidden = page?.classList.contains("hide-spoilers");
    if (!btn) return;
    btn.textContent = hidden ? "显示剧透段落" : "隐藏剧透段落";
    btn.setAttribute("aria-pressed", String(Boolean(hidden)));
  };
  syncBtn();

  btn?.addEventListener("click", () => {
    const hidden = page.classList.toggle("hide-spoilers");
    localStorage.setItem(SPOILER_KEY, hidden ? "hidden" : "show");
    syncBtn();
  });
}

boot();
