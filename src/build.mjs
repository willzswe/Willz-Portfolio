import { readFileSync, writeFileSync, mkdirSync, cpSync } from "node:fs";
import { projects } from "./projects.mjs";
import { designPages } from "./design.mjs";
import { blogPages } from "./blog.mjs";
import { profileLink } from "./page-header.mjs";
import { icon } from "./icons.mjs";
import { author, bio, profiles, pageHead, crawlFiles } from "./seo.mjs";

const template = name => readFileSync(new URL(`./${name}.html`, import.meta.url), "utf8");
const layout = template("layout");
const github = template("github");
const explore = template("explore");
const contact = template("contact");
const snapshot = readFileSync(new URL("./github.json", import.meta.url), "utf8")
  .trim().replaceAll("<", "\\u003c");
const experience = template("experience");
const footer = template("footer");

const avatar = '<span class="avatar mobile-avatar"><img src="assets/images/avatar.webp" alt="Atabisa Williams" width="48" height="48"></span>';
const themeSwitch = `<button class="theme-switch" type="button" aria-label="Dark mode" role="switch" aria-checked="true">
  <span>{{icon:sun}}{{icon:moon}}</span>
</button>`;
const nav = [
  ["Home", "hero"], ["About", "about"], ["Projects", "projects"], ["Testimonial", "testimonial"]
].map(([label, id]) => `<a href="#${id}" data-nav${id === "hero" ? ' aria-current="location"' : ""}>${label}</a>`).join("\n") +
  '<a class="resume-link" href="assets/Williams%20Atabisa%20CV.pdf" download>Resume</a>';

const skills = {
  "HTML5": "html", "CSS3": "css3", "JavaScript": "javascript", "Tailwind CSS": "tailwind",
  "React.js": "react", "Python": "python", "Java": "java", "PostgreSQL": "postgresql", "Git": "git", "GitHub": "github",
  "Figma": "figma", "Photoshop": "photoshop"
};
const toolIcons = { ...skills, Vercel: "vercel" };
function skill(label, detail = false) {
  const size = detail ? 16 : 24;
  const logo = toolIcons[label];
  const invert = logo === "github" || logo === "vercel" ? " dark:invert" : "";
  const image = logo ? `<img src="{{root}}assets/images/${logo}.webp" width="${size}" height="${size}" alt="" class="object-contain${invert}" loading="lazy">` : "";
  return `<li class="${detail ? "tool" : "skill"}">${image}${label}</li>`;
}

const records = [
  ["2026", "BSc. Computer Engineering", "University of Energy and Natural Resources", "Education", "Jan 2023 – Sep 2026"],
  ["2026", "Chairperson", "Skills Enhancement and Entrepreneurship Committee, LNUGS UENR", "Leadership", "Jan – Sep 2026"],
  ["2026", "AWS Certified Cloud Practitioner", "AmaliTech · AWS re/Start", "Certification"],
  ["2025", "UENR Coding Club Organizer", "AmaliTech", "Leadership"],
  ["2025", "Frontend Developer Intern", "Old Tafo Municipal Assembly", "Internship", "Oct – Nov 2025"],
  ["2025", "1st Deputy Chairperson", "Editorial Board, ACES UENR", "Leadership", "Jan – Sep 2025"],
  ["2025", "Frontend Developer", "Skopirok Migration Services", "Work", "Apr – May 2025"]
].map(([year, title, organization, category, period = year]) => `
  <li>
    <span class="record-date" title="${period}"><span aria-hidden="true">${year}</span><span class="sr-only">${period}</span></span>
    <div class="record-copy">
      <h3 class="font-semibold leading-tight tracking-tight">${title}</h3>
      <p class="mt-1 text-balance text-sm tracking-tight text-gray-600 dark:text-gray-300">${organization}</p>
    </div>
    <span class="record-category">${category}</span>
  </li>`).join("");

const reviews = [
  ["Eshun Kingsley", "Founder at Ecode Labs", "I’ve had the chance to see Williams grow as a developer, and I truly admire his dedication.", "He consistently delivers on time and writes clean, reliable code."],
  ["Mr. Solomon", "CEO at Skopirok Migration", "Williams brought real value through his development expertise.", "He delivered on time and produced results that were both effective and professional."],
  ["Ms. Agyemang Victoria", "Principal at Integrity Montessori", "With remarkable generosity, Williams designed our school website voluntarily", "and delivered a landing page that is elegant, functional, and impressive."],
  ["Osei-Yaw Agyei", "Financial Secretary at BIOSSA, UENR", "Williams has been a great support to our association.", "He designed flyers that were creative, engaging, and always delivered on time. His work brought real value to our events."]
].map(([name, role, start, end]) => {
  const initials = name.replace(/^M[rs]\. /, "").split(" ").map(word => word[0]).join("");
  return `
    <figure class="review-card">
      <blockquote><strong class="font-semibold">“${start}</strong> ${end}”</blockquote>
      <div class="review-stars" aria-hidden="true">${icon("star").repeat(5)}</div>
      <figcaption class="flex items-center gap-3">
        <span class="initials" aria-hidden="true">${initials}</span>
        <div><p class="text-[15px] font-semibold">${name}</p><p class="mt-1 text-xs tracking-tight">${role}</p></div>
      </figcaption>
    </figure>`;
}).join("");

function projectCover(project) {
  const images = "{{root}}assets/images/";
  if (project.screenshot) {
    return `<img${project.fullPage ? ' class="full-page"' : ""} src="${images}${project.screenshot}" alt="" loading="lazy">`;
  }
  return `<div><img src="${images}${project.slug}-800.webp"
          srcset="${images}${project.slug}-800.webp 800w, ${images}${project.slug}-2200.webp 2200w"
          sizes="(max-width: 450px) 200vw, 880px" width="800" height="560" alt="" loading="lazy"></div>`;
}

function grid(featured) {
  const heading = featured ? "h3" : "h2";
  const items = featured ? projects.slice(0, 3) : projects;
  const columns = items.length <= 2 ? "mx-auto max-w-[824px]"
    : items.length === 4 ? "mx-auto max-w-[824px] xl:max-w-none xl:grid-cols-4"
    : items.length >= 5 ? "lg:grid-cols-3 2xl:grid-cols-4" : "lg:grid-cols-3";
  const more = items.length < projects.length ? `
      <div class="mt-6 flex flex-wrap items-center justify-between gap-3 font-medium">
        <p class="tracking-tighter">See more projects?</p>
        <a class="pill group gap-2 px-4 py-2" href="projects/">View All {{icon:arrow}}</a>
      </div>` : "";
  return `<div class="project-grid mt-6 grid gap-6 md:grid-cols-2 ${columns}">
  ${items.map(project => `
    <a class="project-card" href="{{root}}projects/${project.slug}/" data-reveal>
      <div class="project-cover cover-${project.slug}">
        ${projectCover(project)}
      </div>
      <div class="px-4 pb-4 pt-3">
        <div class="flex items-center justify-between gap-2">
          <${heading} class="text-lg font-semibold tracking-tight">${project.title}</${heading}>
          <span class="whitespace-nowrap text-xs text-gray-500">${project.date}</span>
        </div>
        <p class="mt-2 text-sm text-pretty text-gray-700">${project.cardDescription ?? project.summary}</p>
      </div>
    </a>`).join("")}
  </div>${more}`;
}

function projectStory(project, header, image) {
  const study = project.caseStudy;
  if (!study) {
    return `${header}
      <div class="py-4">
        <h2 class="text-xl font-semibold tracking-tighter">Project description</h2>
        ${project.description.map(text => `<p class="mt-2 text-gray-800 dark:text-gray-300">${text}</p>`).join("")}
      </div>
      ${image}`;
  }

  const sections = [
    ["Overview", study.overview],
    ["The Brief", study.brief],
    ["The Problem", study.problem],
    ["Development Process", study.process],
    ["The Outcome", study.outcome]
  ];
  const rows = sections.map(([title, text], index) => {
    const paragraphs = Array.isArray(text) ? text : [text];
    return `<section class="grid gap-2 py-5">
            <h2 class="flex items-baseline gap-3 text-xl font-semibold tracking-tight">
              <span class="text-sm tabular-nums text-accent dark:text-blue-400">0${index + 1}.</span> ${title}
            </h2>
            <div class="max-w-[82ch] space-y-3 text-pretty leading-relaxed tracking-tight text-gray-800 dark:text-gray-300">
              ${paragraphs.map(paragraph => `<p>${paragraph}</p>`).join("")}
            </div>
          </section>`;
  });
  const [overview, ...details] = rows;
  return `<div class="study-layout gap-y-0">
        <div>
          ${header}
          <div class="mt-4 border-t border-gray-300 dark:border-gray-700">
            ${overview}
          </div>
        </div>
        ${image}
        <div class="divide-y divide-gray-300 border-y border-gray-300 dark:divide-gray-700 dark:border-gray-700">
          ${details.join("\n          ")}
        </div>
      </div>`;
}

function projectPage(project, preview) {
  const subject = encodeURIComponent(`Repository request for ${project.title}`);
  const dimensions = project.fullPage ? ` width="${project.fullPage.width}" height="${project.fullPage.height}"` : "";
  const zoom = ' tabindex="0" role="button" aria-label="Toggle zoom" aria-pressed="false"';
  const header = `<div class="flex items-center justify-between gap-4 md:pb-2">
        <h1 class="text-2xl font-semibold tracking-tighter">${project.title}</h1>
        <p class="text-sm md:text-xl whitespace-nowrap text-gray-700 dark:text-gray-300">${project.date}</p>
      </div>
      <div class="flex items-start flex-col ${project.caseStudy ? "" : "lg:flex-row lg:items-center "}justify-between gap-4 mt-4">
        <p class="text-xl text-gray-800 dark:text-gray-300">${project.summary}</p>
        <div class="flex flex-wrap gap-2 items-center">
          <h2 class="text-xl font-semibold tracking-tight">Tools</h2>
          <ul class="flex flex-wrap gap-2">${project.tools.map(label => skill(label, true)).join("")}</ul>
        </div>
      </div>
      <div class="flex flex-wrap gap-3 text-xl tracking-tight py-4">
        <h2 class="font-semibold">Role</h2>
        <p class="border-l border-gray-400 pl-3 text-gray-800 dark:text-gray-300">${project.role}</p>
      </div>
      <div class="flex flex-wrap gap-3">
        ${project.demo ? `<a class="pill group px-5 py-2 gap-2" target="_blank" rel="noopener noreferrer" href="${project.demo}">Live site {{icon:arrow}}</a>` : ""}
        <button type="button" class="pill px-5 py-2 gap-2" data-panel aria-haspopup="dialog" aria-controls="repository-note">GitHub {{icon:github}}</button>
      </div>`;
  const imageLabel = project.caseStudy ? `View full image of ${project.title}` : `Enlarge ${project.title} preview`;
  const image = `<button class="w-full cursor-zoom-in${project.caseStudy ? " project-preview" : ""}" id="enlarge" aria-label="${imageLabel}" aria-haspopup="dialog">
        <img src="{{root}}${preview}"${dimensions} class="w-full" alt="${project.imageAlt}" fetchpriority="high">${project.caseStudy ? `
        <span class="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-accent shadow-lg">{{icon:expand}} View full image</span>` : ""}
      </button>`;
  return `
    <article class="project-detail mx-auto w-[90%] max-w-[1600px] min-h-screen py-12">
      ${projectStory(project, header, image)}
    </article>
    <dialog id="repository-note" class="panel max-w-sm text-center" aria-labelledby="repository-title">
      <button type="button" class="absolute right-3 top-3" aria-label="Close repository note" data-close>{{icon:close}}</button>
      <div class="flex justify-center [&>svg]:size-10">{{icon:github}}</div>
      <h2 id="repository-title" class="mt-4 text-balance text-xl font-semibold leading-tight tracking-tight">Project repository available upon request.</h2>
      <a class="pill mt-5 gap-2 px-5 py-2.5 text-sm" href="mailto:atabisa.swe@gmail.com?subject=${subject}">Request by email {{icon:arrow}}</a>
    </dialog>
    <dialog id="viewer"${project.fullPage ? ' class="full-page"' : ""} aria-label="${project.title} preview">
      <button class="absolute top-3 right-3 p-2 z-10 bg-white shadow rounded-full text-black" aria-label="Close preview" data-close>{{icon:close}}</button>
      <div class="overflow-auto h-full"${project.fullPage ? zoom : ""}><img alt="${project.imageAlt}" class="cursor-zoom-in"${project.fullPage ? "" : zoom}></div>
    </dialog>`;
}

function inner(body, { list = false } = {}) {
  return `
    <main class="relative">
      <div class="bg-mist dark:bg-graphite">
        <div class="sticky top-0 bg-inherit pt-10 pb-3 -mb-3 z-30 mx-auto flex items-center justify-between px-4 md:w-[95%] md:px-6">
          <a href="${list ? "../#projects" : "../"}" data-back aria-label="Go back" class="back">{{icon:back}}</a>
          ${list ? profileLink() : ""}{{switch}}
        </div>
        ${body}
      </div>
      ${list ? experience : ""}
      ${github}${explore}${contact}
    </main>`;
}

const pen = `<svg class="pen pen-gallery hidden lg:block" viewBox="0 0 233 336" aria-hidden="true">
    <path d="M247 42 215 10Q206 2 197 10L148 59 51 95Q45 97 44 105L6.5 329.5 242 290M148 59l92 92M7 329l112-113"/>
    <circle cx="142" cy="194" r="32.5"/>
  </svg>`;
const gallery = inner(`
  <span class="projects-corner hidden lg:block" aria-hidden="true"></span>
  <section class="mx-auto w-[90%] max-w-[1800px] pb-10 min-h-screen">
    <h1 class="py-10 md:py-14 text-center font-semibold md:text-4xl text-2xl tracking-tight" data-reveal>
      Selected web projects.
    </h1>
    ${grid(false)}
  </section>`, { list: true });

const projectPages = projects.map(project => {
  const preview = "assets/images/" + (project.screenshot ?? `${project.slug}-2200.webp`);
  return {
    dir: `projects/${project.slug}/`, title: project.title,
    tabTitle: project.title + " | Web Development",
    summary: project.seoDescription || project.summary,
    images: [{ src: preview, alt: project.imageAlt }],
    body: inner(projectPage(project, preview))
  };
});

const pages = [
  {
    dir: "", title: `${author} | Frontend Software Engineer & Graphic Designer`,
    summary: `${bio} Explore his accessible web apps, brand identities and campaign designs.`,
    images: [
      {
        src: "assets/images/portfolio-dark.jpg", type: "image/jpeg", width: 1280, height: 672,
        alt: "Atabisa Williams’s portfolio homepage in dark mode, with his portrait and introduction as a frontend software engineer and graphic designer."
      },
      { src: "assets/images/portrait.webp", alt: "Atabisa Williams" }
    ],
    body: template("home")
  },
  {
    dir: "projects/", title: "Web Development Projects", collection: true,
    summary: "Explore frontend projects by Atabisa Williams, including Collins Plumbing Services, Kwaku Woods Photography and a church livestream platform.",
    images: projectPages.map(page => page.images[0]), body: gallery
  },
  ...projectPages, ...designPages(), ...blogPages()
];

function writePage(page) {
  const { dir, body } = page;
  const root = "../".repeat(dir.split("/").filter(Boolean).length);
  const fields = {
    ...profiles, author, body, root, home: root || "./", footer: page.fullscreen ? "" : footer,
    nav, mobileAvatar: avatar, switch: themeSwitch,
    skills: Object.keys(skills).map(label => skill(label)).join("\n"), featured: grid(true),
    experience, records, reviews, github, explore, contact, snapshot, pen
  };
  function render(markup) {
    return markup.replace(/{{([\w:]+)}}/g, (_, key) => {
      if (key === "seo") return pageHead(page, pages);
      if (key.startsWith("icon:")) return icon(key.slice(5));
      if (!(key in fields)) throw new Error("Unknown template variable " + key);
      return render(fields[key]);
    });
  }
  const html = render(layout).replace(/[ \t]+$/gm, "");
  for (const folder of outputFolders) {
    mkdirSync(folder + dir, { recursive: true });
    writeFileSync(folder + dir + "index.html", html);
  }
}

const outputFolders = ["./", "public/"];
for (const page of pages) writePage(page);
for (const [name, content] of Object.entries(crawlFiles(pages))) {
  for (const folder of outputFolders) writeFileSync(folder + name, content);
}

// Only the optimized assets and the runtime files go into the deployment.
for (const path of ["script.js", "github.js", "design.js", "playground.js", "dist/output.css", "assets/images", "assets/fonts", "assets/Williams Atabisa CV.pdf"]) {
  cpSync(path, "public/" + path, { recursive: true });
}
