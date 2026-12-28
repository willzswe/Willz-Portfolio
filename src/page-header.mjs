export function profileLink({ isAuthor = false } = {}) {
  return `<a class="flex items-center gap-2 text-sm font-medium tracking-tight sm:text-base" href="{{home}}"${isAuthor ? ' rel="author"' : ""}>
      <img src="{{root}}assets/images/avatar.webp" class="size-8 rounded-full" width="32" height="32" alt="">
      {{author}}
    </a>`;
}

export function pageHeader(back, label, center = profileLink()) {
  return `<header class="relative z-1 mx-auto flex items-center justify-between px-4 pt-6 md:w-[95%] md:px-6 md:pt-10">
    <a class="back" href="${back}" aria-label="${label}">{{icon:back}}</a>
    ${center}
    {{switch}}
  </header>`;
}
