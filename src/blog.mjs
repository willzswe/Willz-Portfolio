import { pageHeader } from "./page-header.mjs";
import { posts } from "./posts.mjs";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium", timeZone: "UTC"
});

function escape(text) {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function excerpt(post) {
  return escape(post.content.split("\n\n", 1)[0]);
}

function metadata(post) {
  const words = post.content.trim().split(/\s+/).length;
  return `<p class="flex flex-wrap items-center gap-1 text-xs tracking-tight text-gray-600 sm:gap-x-2 sm:text-sm dark:text-gray-300">
    <span class="font-medium text-accent dark:text-blue-300">${escape(post.category)}</span>
    <span aria-hidden="true">·</span>
    <time datetime="${post.date}">${dateFormat.format(new Date(post.date))}</time>
    <span aria-hidden="true">·</span>
    <span>${Math.ceil(words / 200)} min read</span>
  </p>`;
}

function card(post) {
  const { cover } = post;
  return `
    <article>
      <a href="{{root}}blog/${post.slug}/" aria-labelledby="title-${post.slug}"
          class="group grid overflow-hidden rounded-4xl border-2 border-gray-200 bg-white shadow-sm transition hover:border-accent hover:shadow-lg md:grid-cols-[46%_1fr] dark:border-gray-600 dark:bg-night dark:hover:border-blue-300">
        <img src="{{root}}assets/images/${cover.file}" alt="" width="${cover.width}" height="${cover.height}"
          class="h-auto w-full self-center rounded-[inherit] p-3 md:pr-0">
        <div class="self-center p-6 pt-3 md:pt-6 lg:p-10">
          ${metadata(post)}
          <h2 id="title-${post.slug}" class="mt-4 text-pretty text-2xl font-semibold leading-tight tracking-tighter lg:text-3xl">${escape(post.title)}</h2>
          <p class="mt-3 text-pretty leading-relaxed tracking-tight text-gray-600 dark:text-gray-300">${excerpt(post)}</p>
          <span class="pill mt-6 gap-2 px-5 py-2.5 text-sm group-hover:bg-accent-hover">Read article {{icon:arrow}}</span>
        </div>
      </a>
    </article>`;
}

function index() {
  return `
    <main class="relative min-h-[85svh] bg-mist dark:bg-graphite">
      ${pageHeader("{{root}}#explore", "Back to Explore")}
      {{pen}}
      <div class="relative mx-auto w-[90%] max-w-5xl pb-16 md:pb-24">
        <h1 class="py-10 text-center text-4xl font-semibold tracking-tighter md:py-14 md:text-5xl">Blog<span class="text-accent dark:text-blue-300">.</span></h1>
        <div class="grid gap-8">${posts.map(card).join("")}</div>
      </div>
    </main>`;
}

function gallery(photos) {
  return `
    <div class="grid w-full grid-cols-2 gap-2 sm:gap-3 md:sticky md:top-[10svh] md:col-start-1 md:row-span-2 md:row-start-1 md:max-w-[104svh] md:justify-self-center">
      ${photos.map(photo => `
        <a href="{{root}}assets/images/${photo.file}" target="_blank" rel="noopener"
            class="aspect-[4/3] overflow-hidden rounded-2xl transition-opacity only:col-span-2 hover:opacity-90 xl:rounded-3xl">
          <img src="{{root}}assets/images/${photo.file}" width="${photo.width}" height="${photo.height}"
            alt="${escape(photo.alt)}" class="size-full object-cover object-[50%_30%]">
        </a>`).join("")}
    </div>`;
}

function article(post) {
  const paragraphs = post.content.split("\n\n").map(text => `<p>${escape(text)}</p>`).join("");
  return `
    <main>
      <div class="bg-mist pb-6 md:pb-10 dark:bg-graphite">${pageHeader("{{root}}blog/", "Back to blog")}</div>
      <article class="mx-auto grid w-[90%] max-w-2xl items-start gap-8 py-10 md:max-w-7xl md:grid-cols-2 md:gap-x-[5%] md:py-16">
        <header class="text-center md:col-start-2 md:text-left">
          <h1 class="text-balance text-[clamp(1.875rem,3.4vw,3rem)] font-semibold leading-[1.15] tracking-tighter">${escape(post.title)}</h1>
          <div class="mt-5 [&>p]:justify-center md:[&>p]:justify-start">${metadata(post)}</div>
        </header>
        ${gallery([post.cover, ...(post.photos ?? [])])}
        <div class="md:col-start-2">
          <div class="post-body">${paragraphs}</div>
          <nav aria-label="Article links" class="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-gray-300 pt-6 text-sm font-medium tracking-tight text-accent dark:border-gray-600 dark:text-blue-300">
            <a href="{{root}}blog/" class="flex items-center gap-2 hover:underline">{{icon:back}} Back to blog</a>
            ${post.original ? `<a class="flex items-center gap-2 hover:underline" href="${escape(post.original)}" target="_blank" rel="noopener noreferrer">Original post on LinkedIn {{icon:arrow}}</a>` : ""}
          </nav>
        </div>
      </article>
    </main>`;
}

export function blogPages() {
  return [
    { dir: "blog/", title: "Blog", summary: "Atabisa Williams writes about student life, graphic design and software engineering.", body: index() },
    ...posts.map(post => ({
      dir: `blog/${post.slug}/`, title: escape(post.title), summary: excerpt(post), body: article(post)
    }))
  ];
}
