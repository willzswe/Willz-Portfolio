import { readFileSync, existsSync } from "node:fs";
import { pageHeader } from "./page-header.mjs";
import { playgroundPage, playgroundLink } from "./playground.mjs";

const studies = JSON.parse(readFileSync(new URL("./designs.json", import.meta.url), "utf8"));
const categories = {
  branding: "Branding", campaigns: "Campaigns", events: "Events", marketing: "Marketing", print: "Print"
};

function escape(text) {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function imagePath(study, piece, small = false) {
  const file = small ? piece.file.replace(".webp", "-sm.webp") : piece.file;
  return `assets/images/design/${study.slug}/${file}`;
}

function frame(content, study) {
  const back = study ? `{{root}}design/#${study.slug}` : "{{root}}#explore";
  return `
    <main class="relative bg-mist dark:bg-graphite">
      ${pageHeader(back, study ? "Back to graphic design" : "Back to Explore")}
      ${content}
      <section class="bg-stone px-5 py-14 text-center dark:bg-panel md:py-18">
        <h2 class="text-2xl font-semibold tracking-tighter md:text-3xl">Have a design project in mind?</h2>
        <a class="pill mt-5 gap-2 px-6 py-3 text-sm" href="#message" data-panel aria-haspopup="dialog">Send a message {{icon:arrow}}</a>
      </section>
    </main>
    <script defer src="{{root}}design.js"></script>`;
}

function card(study, index) {
  const cover = study.pieces.find(piece => piece.file === study.cover);
  return `
    <li data-category="${study.category}" id="${study.slug}">
      <a href="{{root}}design/${study.slug}/" class="design-card">
        <div class="art-mount" style="--tint:${study.tint}">
          <img src="{{root}}${imagePath(study, cover, true)}" alt="" width="${cover.width}" height="${cover.height}"
            ${index < 3 ? "" : 'loading="lazy"'} decoding="async">
        </div>
        <div class="flex items-center justify-between gap-3 px-5 py-4">
          <div>
            <h3 class="text-lg font-semibold leading-tight tracking-tight">${escape(study.shortName || study.name)}</h3>
            <p class="mt-1 text-sm text-gray-600 dark:text-gray-300">${categories[study.category]} · ${study.pieces.length} designs</p>
          </div>
          <span class="case-link"><span class="sr-only">View case study</span>{{icon:arrow}}</span>
        </div>
      </a>
    </li>`;
}

function gallery() {
  const count = studies.reduce((sum, study) => sum + study.pieces.length, 0);
  const filters = Object.entries({ all: "All work", ...categories }).map(([key, label]) =>
    `<button type="button" data-filter="${key}" aria-pressed="${key === "all"}">${label}</button>`
  ).join("");
  return frame(`
    {{pen}}
    <div class="relative mx-auto w-[90%] max-w-6xl pb-14 md:pb-20">
      <section id="about" aria-label="About my design work" class="mx-auto max-w-3xl py-10 text-center md:py-14">
        <h1 class="design-heading text-balance max-sm:text-[clamp(1.625rem,8.2vw,2.25rem)] sm:text-[min(5.75vw,3rem)]">
          <span class="sm:block">I design visuals that make ideas</span>
          <span class="sm:block">impossible to ignore<span class="design-blue">.</span></span>
        </h1>
        <p class="mt-4 text-balance text-base leading-relaxed tracking-tight text-gray-700 md:text-lg dark:text-gray-300">
          <span class="md:block">Specializing in high-impact visual identity, campaign design, and promotional</span>
          <span class="md:block">media that command attention. Bridging clean graphic craftsmanship</span>
          <span class="md:block">with technical frontend problem-solving.</span>
        </p>
      </section>
      ${playgroundLink(studies, imagePath)}
      <section aria-labelledby="design-gallery-title">
        <div class="mb-6 flex flex-col items-center justify-between gap-5 text-center lg:flex-row lg:text-left">
          <div>
            <h2 id="design-gallery-title" class="text-2xl font-semibold tracking-tighter md:text-3xl">Graphic design<span class="design-blue">.</span></h2>
            <p class="mt-1 text-sm text-gray-600 dark:text-gray-300">${studies.length} case studies <span class="mx-1" aria-hidden="true">·</span> ${count} designs</p>
          </div>
          <div class="design-filters" role="group" aria-label="Filter case studies" hidden>${filters}</div>
          <p class="sr-only" role="status" id="filter-status"></p>
        </div>
        <ul class="design-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${studies.map(card).join("")}</ul>
      </section>
    </div>`);
}

function coverFirst(study) {
  return [...study.pieces].sort((a, b) => Number(b.file === study.cover) - Number(a.file === study.cover));
}

function artworks(study) {
  const pieces = coverFirst(study);
  const first = pieces[0];
  const thumbnails = pieces.map((piece, index) => `
    <a href="{{root}}${imagePath(study, piece)}" aria-current="${index === 0}" aria-label="Show design ${index + 1} of ${pieces.length}, ${escape(piece.title)}">
      <img src="{{root}}${imagePath(study, piece, true)}" alt="${escape(piece.title)}" width="${piece.width}" height="${piece.height}">
    </a>`).join("");
  const previous = '<button type="button" data-step="-1" aria-label="Previous design">{{icon:back}}</button>';
  const next = '<button type="button" data-step="1" aria-label="Next design">{{icon:back}}</button>';
  return `
    <figure class="art-showcase" aria-label="Designs for ${escape(study.name)}">
      <a class="art-mount" href="{{root}}${imagePath(study, first)}" style="--tint:${study.tint}" aria-label="Enlarge design" aria-haspopup="dialog">
        <img src="{{root}}${imagePath(study, first)}" alt="${escape(first.title)}" width="${first.width}" height="${first.height}" fetchpriority="high">
        <span class="art-expand">{{icon:expand}}</span>
      </a>
      <div class="art-thumbs">${thumbnails}</div>
      <figcaption class="art-controls" hidden>
        ${previous}<span aria-live="polite" aria-atomic="true"></span>${next}
      </figcaption>
    </figure>
    <dialog id="art-viewer" aria-label="Enlarged artwork">
      <button type="button" data-close aria-label="Close preview" autofocus>{{icon:close}}</button>
      <div class="art-preview">
        <img alt="" role="button" tabindex="0" aria-label="Toggle zoom" aria-pressed="false">
      </div>
      <div class="art-controls">${previous}<span aria-live="polite" aria-atomic="true"></span>${next}</div>
    </dialog>`;
}

function caseStudy(study, index) {
  const next = studies[(index + 1) % studies.length];
  return frame(`
    <article class="mx-auto w-[90%] max-w-6xl py-9 md:py-14">
      <div class="study-layout">
        <header>
          <p class="design-blue mb-3 text-sm font-medium">${categories[study.category]} · Case study</p>
          <h1 class="design-heading text-balance">${escape(study.name)}</h1>
          <p class="mt-4 text-pretty leading-relaxed text-gray-700 md:text-lg dark:text-gray-300">${escape(study.summary)}</p>
        </header>
        ${artworks(study)}
        <div class="study-copy">
          <dl class="flex flex-wrap gap-x-8 gap-y-4 border-y border-gray-300 py-5 text-sm dark:border-gray-600">
            <div><dt>My role</dt><dd>${escape(study.role)}</dd></div>
            <div><dt>Tools</dt><dd>${study.tools.map(escape).join(", ")}</dd></div>
          </dl>
          <h2>The brief</h2><p>${escape(study.brief)}</p>
          <h2>${escape(study.heading)}</h2><p>${escape(study.body)}</p>
          <h2>The outcome</h2><p>${escape(study.outcome)}</p>
        </div>
      </div>
      <nav aria-label="Case studies" class="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-gray-300 pt-7 dark:border-gray-600">
        <a class="design-blue flex items-center gap-2 text-sm font-medium hover:underline" href="{{root}}design/">{{icon:back}} All case studies</a>
        <a class="ml-auto flex items-center gap-3 text-right" href="{{root}}design/${next.slug}/">
          <span><span class="block text-sm text-gray-600 dark:text-gray-300">Next case study</span>
          <span class="text-lg font-semibold tracking-tight">${escape(next.shortName || next.name)}</span></span>
          <span class="pill size-11">{{icon:arrow}}</span>
        </a>
      </nav>
    </article>`, study);
}

export function designPages() {
  for (const study of studies) {
    if (!categories[study.category] || !study.pieces.some(piece => piece.file === study.cover)) {
      throw new Error("Invalid design category or cover for " + study.slug);
    }
    for (const piece of study.pieces) {
      for (const small of [false, true]) {
        const path = imagePath(study, piece, small);
        if (!existsSync(path)) throw new Error("Missing artwork: " + path);
      }
    }
  }
  const entries = studies.map((study, index) => ({
    dir: `design/${study.slug}/`, title: study.name,
    tabTitle: study.name + " | " + categories[study.category] + " Case Study",
    summary: study.summary, body: caseStudy(study, index),
    images: coverFirst(study).map(piece => ({
      src: imagePath(study, piece), alt: piece.title
    }))
  }));
  return [
    { dir: "design/", title: "Graphic Design", collection: true, body: gallery(),
      tabTitle: "Graphic Design Portfolio",
      summary: "Graphic design case studies by Atabisa Williams in Ghana, from brand identities and campus campaigns to event posters, advertising and print.",
      images: entries.map(entry => entry.images[0]) },
    playgroundPage(studies, categories, imagePath),
    ...entries
  ];
}
