import { profileLink } from "./page-header.mjs";

const groups = { all: "All", branding: "Branding", social: "Social media", print: "Print" };

export function playgroundLink(studies, imagePath) {
  // Reuse images the case study cards already need.
  const covers = studies.map(study => imagePath(study, { file: study.cover }, true));
  const strips = [[8, 5, 0], [4, 9, 13], [3, 0, 14], [10, 1, 8], [6, 12, 7]];
  return `
    <section id="playground" aria-labelledby="playground-heading" class="play-launch">
      <div>
        <h2 id="playground-heading" class="text-2xl font-semibold tracking-tighter md:text-3xl">Playground<span class="design-blue">.</span></h2>
        <a class="pill gap-2 px-3 py-3 text-xs sm:px-5 sm:text-sm" href="playground/">Open playground {{icon:arrow}}</a>
      </div>
      <div class="play-strips" aria-hidden="true">
        ${strips.map(strip => `<div>${strip.map(i =>
          `<img src="{{root}}${covers[i % covers.length]}" loading="lazy" alt="">`
        ).join("")}</div>`).join("")}
      </div>
    </section>`;
}

export function playgroundPage(studies, categories, imagePath) {
  const art = studies.flatMap(study => study.pieces.map((piece, index) => ({
    title: piece.title,
    studio: study.shortName || study.name,
    category: categories[study.category],
    wallOrder: (index + .5) / study.pieces.length,
    group: ["branding", "print"].includes(study.category) ? study.category : "social",
    caseUrl: `../${study.slug}/`,
    thumb: "{{root}}" + imagePath(study, piece, true),
    full: "{{root}}" + imagePath(study, piece),
    ratio: piece.width / piece.height
  })));
  const filters = Object.entries(groups).map(([key, label]) => {
    const total = key === "all" ? art.length : art.filter(item => item.group === key).length;
    return total ? `<button type="button" data-group="${key}" aria-pressed="${key === "all"}">${label} <span>${total}</span></button>` : "";
  }).join("");
  const links = [
    ["About", "{{root}}#about"], ["Designs", "../"], ["Playground", "./"]
  ];
  const preview = studies[0];
  return {
    dir: "design/playground/", title: "Design Playground", fullscreen: true,
    summary: `Explore ${art.length} designs by Atabisa Williams on an interactive wall of brand identities, social media artwork and print designs.`,
    images: [{ src: imagePath(preview, { file: preview.cover }), alt: preview.name }],
    body: `
      <div class="play-space">
        <header class="play-bar">
          <div id="play-links">
            <nav aria-label="Portfolio">
              ${links.map(([name, path]) => `<a href="${path}"${path === "./" ? ' aria-current="page"' : ''}><span data-label="${name}">${name}</span></a>`).join("")}
            </nav>
            <a class="pill play-mobile-resume" href="{{root}}assets/Williams%20Atabisa%20CV.pdf" download>View resume</a>
          </div>
          ${profileLink({ isAuthor: true })}
          <div class="play-actions">
            <button type="button" id="play-motion" aria-label="Pause motion" title="Pause motion">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zm8 0h4v16h-4z"/><path d="M6 3l15 9-15 9z"/></svg>
            </button>
            {{switch}}
            <a class="pill" href="{{root}}assets/Williams%20Atabisa%20CV.pdf" download>View resume</a>
            <button type="button" id="play-menu" aria-controls="play-links" aria-expanded="false" aria-label="Menu">{{icon:menu}}{{icon:close}}</button>
          </div>
        </header>
        <main class="play-wall" tabindex="0" aria-label="Design wall. Drag, scroll or use the arrow keys to move. Press Enter to view the centre design.">
          <div class="play-layer"></div>
          <noscript><a href="../">View the graphic design collection</a></noscript>
        </main>
        <a class="play-exit play-round" href="../#playground" aria-label="Close playground" title="Back to graphic design">{{icon:close}}</a>
        <div class="play-dock">
          <div class="play-intro">
            <h1>Playground</h1><p>Drag or scroll to explore. Select a design to see it up close.</p>
          </div>
          <div class="play-filters" role="group" aria-label="Filter designs">${filters}</div>
        </div>
        <span class="play-cursor" aria-hidden="true">View</span>
        <dialog class="play-view" aria-label="Design preview">
          <header>
            <div aria-live="polite">
              <h2></h2><a href="../"><span></span> {{icon:arrow}}</a>
            </div>
            <button type="button" class="play-round" aria-label="Close preview" autofocus>{{icon:close}}</button>
          </header>
          <div class="play-stage"></div>
          <div class="play-steps">
            <button type="button" class="play-round" aria-label="Previous design" data-move="-1">{{icon:back}}</button>
            <button type="button" class="play-round" aria-label="Next design" data-move="1">{{icon:back}}</button>
          </div>
        </dialog>
      </div>
      <script type="application/json" id="play-art">${JSON.stringify(art).replaceAll("<", "\\u003c")}</script>
      <script defer src="{{root}}playground.js"></script>`
  };
}
