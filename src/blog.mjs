import { pageHeader } from "./page-header.mjs";
import { posts } from "./posts.mjs";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium", timeZone: "UTC"
});

function publicationDate(date) {
  const value = new Date(date);
  if (/^\d{4}-\d{2}$/.test(date)) {
    const month = value.toLocaleString("en-GB", { month: "long", timeZone: "UTC" });
    return `${month}, ${value.getUTCFullYear()}`;
  }
  return dateFormat.format(value);
}

function escape(text) {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

const excerpt = post => post.content.split("\n\n", 1)[0];

function metadata(post) {
  const words = post.content.trim().split(/\s+/).length;
  return `<p class="flex flex-wrap items-center gap-1 text-xs tracking-tight text-gray-600 sm:gap-x-2 sm:text-sm dark:text-gray-300">
    <time datetime="${post.date}">${publicationDate(post.date)}</time>
    <span aria-hidden="true">·</span>
    <span>${Math.ceil(words / 200)} min read</span>
  </p>`;
}

function gallery(photos) {
  const layout = photos.length === 4
    ? "grid-cols-3 sm:grid-cols-4 sm:grid-rows-3 [&>button:first-child]:col-span-3 sm:[&>button:first-child]:row-span-3 sm:[&>button:first-child]:h-full"
    : "grid-cols-2";
  return `
    <div data-post-gallery>
      <div class="grid gap-1 overflow-hidden rounded-2xl sm:gap-1.5 ${layout}">
        ${photos.map((photo, index) => `
          <button type="button" aria-haspopup="dialog"
              class="aspect-[4/3] w-full cursor-zoom-in overflow-hidden transition-opacity only:col-span-2 hover:opacity-90 focus-visible:-outline-offset-4">
            <img src="{{root}}assets/images/${photo.file}" width="${photo.width}" height="${photo.height}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}
              alt="${escape(photo.alt)}" class="size-full object-cover object-[50%_30%]">
          </button>`).join("")}
      </div>
      <dialog class="photo-viewer" aria-label="Post photos">
        <div class="col-span-3 flex items-center justify-between">
          <span class="text-sm font-medium tabular-nums" aria-live="polite" aria-atomic="true"></span>
          <button class="photo-control" type="button" data-close aria-label="Close gallery" autofocus>{{icon:close}}</button>
        </div>
        <img class="photo-slide" alt="" draggable="false">
        ${photos.length > 1 ? `
          <button type="button" class="photo-control" data-step="-1" aria-label="Previous photo">{{icon:back}}</button>
          <button type="button" class="photo-control [&>svg]:rotate-180" data-step="1" aria-label="Next photo">{{icon:back}}</button>
          <div class="photo-thumbs" role="group" aria-label="Choose a photo">
            ${photos.map((photo, index) => `
              <button type="button" aria-label="Show photo ${index + 1}">
                <img src="{{root}}assets/images/${photo.file}" alt="" class="size-full rounded-md object-cover object-[50%_30%]">
              </button>`).join("")}
          </div>` : ""}
      </dialog>
    </div>`;
}

function postPreview(post) {
  const { cover } = post;
  return `
    <li>
      <article>
        <a href="{{root}}blog/${post.slug}/" aria-labelledby="title-${post.slug}"
            class="group grid overflow-hidden rounded-4xl border-2 border-gray-200 bg-white shadow-sm transition hover:border-accent hover:shadow-lg md:grid-cols-[46%_1fr] dark:border-gray-600 dark:bg-night dark:hover:border-blue-300">
          <img src="{{root}}assets/images/${cover.file}" alt="" width="${cover.width}" height="${cover.height}"
            class="h-auto w-full self-center rounded-[inherit] p-3 md:pr-0">
          <div class="self-center p-6 pt-3 md:pt-6 lg:p-10">
            ${metadata(post)}
            <h2 id="title-${post.slug}" class="mt-4 text-pretty text-2xl font-semibold leading-tight tracking-tighter lg:text-3xl">${escape(post.title)}</h2>
            <p class="mt-3 text-pretty leading-relaxed tracking-tight text-gray-600 dark:text-gray-300">${escape(excerpt(post))}</p>
            <span class="pill mt-6 gap-2 px-5 py-2.5 text-sm group-hover:bg-accent-hover">Read article {{icon:arrow}}</span>
          </div>
        </a>
      </article>
    </li>`;
}

function article(post, index) {
  const next = posts.length > 1 ? posts[(index + 1) % posts.length] : null;
  const paragraphs = post.content.split("\n\n").map(text => `<p>${escape(text)}</p>`).join("");
  return `
    <article class="mx-auto w-[90%] max-w-[760px] pt-7 pb-14">
      <h1 class="mb-7 text-center text-balance text-3xl font-semibold leading-tight tracking-tighter sm:text-4xl md:text-[2.5rem]">${escape(post.title)}</h1>
      ${gallery([post.cover, ...(post.photos ?? [])])}
      <div class="mt-6">${metadata(post)}</div>
      <div class="post-body mb-5">
        <div id="post-${post.slug}">${paragraphs}</div>
        <button type="button" hidden data-post-toggle aria-expanded="false" aria-controls="post-${post.slug}">See more</button>
      </div>
      <nav aria-label="Blog posts" class="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-gray-300 pt-6 dark:border-gray-600">
        <a href="{{root}}blog/" class="flex min-h-11 items-center gap-2 text-sm font-medium text-accent hover:underline dark:text-blue-300">
          {{icon:back}} All posts
        </a>
        ${next ? `
          <a rel="next" href="{{root}}blog/${next.slug}/" class="group ml-auto flex min-w-0 max-w-xl items-center gap-3 text-right">
            <span>
              <span class="block text-sm text-gray-600 dark:text-gray-300">Next post</span>
              <span class="block text-pretty font-semibold tracking-tight wrap-anywhere group-hover:underline sm:text-lg">${escape(next.title)}</span>
            </span>
            <span class="pill size-11 shrink-0 group-hover:bg-accent-hover">{{icon:arrow}}</span>
          </a>` : ""}
      </nav>
    </article>`;
}

function blogPage(post, index) {
  const label = 'Blog<span class="text-accent dark:text-blue-300">.</span>';
  const titleClass = "text-3xl font-semibold tracking-tighter sm:text-4xl";
  const header = post
    ? pageHeader("{{root}}blog/", "Back to blog", "")
    : pageHeader("{{root}}#explore", "Back to Explore", `<h1 class="${titleClass}">${label}</h1>`);
  return `
    <main class="relative min-h-[85svh] bg-mist dark:bg-graphite">
      ${header}
      ${post ? article(post, index) : `
        <ol aria-label="All posts" class="mx-auto grid w-[90%] max-w-5xl gap-8 pt-9 pb-14 md:pt-12">
          ${posts.map(postPreview).join("")}
        </ol>`}
    </main>`;
}

export function blogPages() {
  const entries = posts.map((post, index) => ({
    dir: `blog/${post.slug}/`, title: post.title, post,
    summary: post.description || excerpt(post), body: blogPage(post, index),
    images: [post.cover, ...(post.photos ?? [])].map(photo => ({
      src: "assets/images/" + photo.file, alt: photo.alt
    }))
  }));
  return [
    { dir: "blog/", title: "Blog", collection: true, body: blogPage(),
      tabTitle: "Blog on Engineering and Design",
      summary: "Read Atabisa Williams’s stories about studying Computer Engineering in Ghana, learning frontend development and working as a graphic designer.",
      images: entries.map(entry => entry.images[0]) },
    ...entries
  ];
}
