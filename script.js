"use strict";

const root = document.documentElement;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const themeButtons = document.querySelectorAll(".theme-switch");

function applyTheme(dark) {
  root.classList.toggle("dark", dark);
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root)
    .getPropertyValue(dark ? "--color-night" : "--color-mist").trim();
  for (const button of themeButtons) button.setAttribute("aria-checked", String(dark));
}

applyTheme(root.classList.contains("dark"));
for (const button of themeButtons) {
  button.addEventListener("click", () => {
    const dark = !root.classList.contains("dark");
    applyTheme(dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Keep the theme for the current page if the browser blocks storage.
    }
  });
}

window.addEventListener("storage", event => {
  if (event.key === "theme") applyTheme(event.newValue !== "light");
});
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const postPreviewClass = "line-clamp-10";
for (const toggle of document.querySelectorAll("[data-post-toggle]")) {
  const content = document.getElementById(toggle.getAttribute("aria-controls"));
  let expanded = false;

  function updatePreview() {
    // Measure the actual preview so short posts can span multiple paragraphs.
    content.classList.add(postPreviewClass);
    toggle.hidden = content.scrollHeight <= content.clientHeight + 1;
    if (toggle.hidden || expanded) content.classList.remove(postPreviewClass);
  }

  updatePreview();
  document.fonts.ready.then(updatePreview);
  window.addEventListener("resize", updatePreview);
  toggle.addEventListener("click", () => {
    expanded = !expanded;
    content.classList.toggle(postPreviewClass, !expanded);
    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.textContent = expanded ? "See less" : "See more";
    if (!expanded && toggle.getBoundingClientRect().top < 0) {
      toggle.closest("article").scrollIntoView({ block: "start", behavior: "instant" });
    }
  });
}

function setupPostGallery(gallery) {
  const viewer = gallery.querySelector("dialog");
  const slide = viewer.querySelector(".photo-slide");
  const count = viewer.querySelector("[aria-live]");
  const photos = gallery.querySelectorAll('[aria-haspopup="dialog"]');
  const thumbs = viewer.querySelectorAll(".photo-thumbs button");
  let current = 0;

  function select(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current].querySelector("img");
    slide.src = photo.src;
    slide.alt = photo.alt;
    count.textContent = `${current + 1} / ${photos.length}`;
    thumbs.forEach((thumb, i) => thumb.setAttribute("aria-current", String(i === current)));
  }

  photos.forEach((button, index) => {
    button.addEventListener("click", () => {
      select(index);
      viewer.showModal();
    });
  });
  thumbs.forEach((thumb, index) => thumb.addEventListener("click", () => select(index)));
  for (const button of viewer.querySelectorAll("[data-step]")) {
    button.addEventListener("click", () => select(current + Number(button.dataset.step)));
  }
  viewer.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    select(current + (event.key === "ArrowLeft" ? -1 : 1));
    if (event.target.closest(".photo-thumbs")) thumbs[current].focus();
  });

  let startX;
  slide.addEventListener("pointerdown", event => {
    if (!event.isPrimary) return;
    startX = event.clientX;
    slide.setPointerCapture(event.pointerId);
  });
  slide.addEventListener("pointerup", event => {
    if (!slide.hasPointerCapture(event.pointerId)) return;
    const distance = event.clientX - startX;
    if (Math.abs(distance) > 45) select(current + (distance < 0 ? 1 : -1));
  });
}

for (const gallery of document.querySelectorAll("[data-post-gallery]")) setupPostGallery(gallery);

// Keep the built pages usable when opened from disk as well as on a web server.
if (location.protocol === "file:") {
  for (const link of document.querySelectorAll("a[href]")) {
    if (link.protocol === "file:" && link.pathname.endsWith("/")) link.pathname += "index.html";
  }
}

const back = document.querySelector("[data-back]");
if (back && document.referrer && new URL(document.referrer).origin === location.origin) {
  back.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || history.length < 2) return;
    event.preventDefault();
    history.back();
  });
}

for (const dialog of document.querySelectorAll("dialog")) {
  dialog.querySelector("[data-close]")?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const { left, top, right, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      dialog.close();
    }
  });
}

function setupNavigation() {
  const menu = document.getElementById("menu");
  const opener = document.getElementById("menu-open");
  opener.addEventListener("click", () => {
    menu.showModal();
    opener.setAttribute("aria-expanded", "true");
  });
  menu.addEventListener("close", () => opener.setAttribute("aria-expanded", "false"));
  menu.querySelector("nav").addEventListener("click", event => {
    if (event.target.closest("a")) menu.close();
  });
  matchMedia("(min-width: 48rem)").addEventListener("change", event => {
    if (event.matches) menu.close();
  });

  const links = [...document.querySelectorAll("[data-nav]")];
  const sections = [...document.querySelectorAll(".nav-pill [data-nav]")].map(link => document.querySelector(link.hash));
  let active;
  function highlight() {
    const section = sections.findLast(item => item.getBoundingClientRect().top <= innerHeight * .35) || sections[0];
    if (section === active) return;
    active = section;
    for (const link of links) {
      if (link.hash === "#" + section.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  highlight();
  window.addEventListener("scroll", highlight, { passive: true });
  window.addEventListener("resize", highlight);
}

function setupReveals() {
  document.querySelectorAll(".hero-title span").forEach((span, i) => {
    span.style.setProperty("--order", i);
  });
  if (reducedMotion.matches || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(entries => {
    let order = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (reducedMotion.matches) continue;
      const startTransform = entry.target.classList.contains("project-card")
        ? "translateY(55px)"
        : "perspective(1200px) translateY(55px) rotateX(12deg)";
      entry.target.animate([
        { opacity: 0, transform: startTransform },
        { opacity: 1, transform: "none" }
      ], { duration: 700, delay: order++ * 100, easing: "cubic-bezier(.2,.75,.25,1)", fill: "backwards" });
    }
  }, { rootMargin: "0px 0px -4% 0px" });
  document.querySelectorAll("[data-reveal]").forEach(el => observer.observe(el));
}

// Scroll a second, hidden-from-assistive-technology set past the first for a seamless loop.
// Retain native horizontal scrolling on touch screens and with reduced motion.
function setupReviews(viewport) {
  const track = viewport.firstElementChild;
  const originals = [...track.children];
  const copies = originals.map(card => {
    const copy = card.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    return copy;
  });
  const hovering = matchMedia("(hover: hover)");
  let animation;
  let onscreen = false;
  let lastTime = 0;
  let fraction = 0;
  let loopWidth;
  function measure() {
    loopWidth = copies[0].offsetLeft - originals[0].offsetLeft;
  }
  function tick(now) {
    const elapsed = Math.min(now - lastTime, 60);
    lastTime = now;
    fraction += elapsed * .05;
    viewport.scrollLeft = (viewport.scrollLeft + Math.floor(fraction)) % loopWidth;
    fraction %= 1;
    animation = requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(animation);
    if (reducedMotion.matches || !onscreen || viewport.matches(":focus-within") ||
        (hovering.matches && viewport.matches(":hover"))) return;
    lastTime = performance.now();
    animation = requestAnimationFrame(tick);
  }
  function configure() {
    if (reducedMotion.matches) copies.forEach(copy => copy.remove());
    else track.append(...copies);
    measure();
    update();
  }
  new ResizeObserver(measure).observe(track);
  new IntersectionObserver(([entry]) => {
    onscreen = entry.isIntersecting;
    update();
  }).observe(viewport);
  for (const type of ["mouseenter", "mouseleave", "focus", "blur"]) viewport.addEventListener(type, update);
  reducedMotion.addEventListener("change", configure);
  configure();
}

function setupZoom(preview) {
  const box = preview.parentElement;
  // Focus the viewport on long pages so the browser doesn't center the entire image.
  const control = preview.closest('[role="button"]');
  function toggleZoom() {
    const zoom = control.getAttribute("aria-pressed") !== "true";
    const position = control === box ? box.scrollTop / box.scrollHeight : null;
    control.setAttribute("aria-pressed", String(zoom));
    const top = position === null ? (box.scrollHeight - box.clientHeight) / 2 : box.scrollHeight * position;
    box.scrollTo((box.scrollWidth - box.clientWidth) / 2, top);
  }
  preview.addEventListener("click", toggleZoom);
  control.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleZoom();
    }
  });
  box.addEventListener("click", event => {
    if (event.target === box) preview.closest("dialog").close();
  });
}

function setupViewer(viewer) {
  const preview = viewer.querySelector("img");
  const enlarge = document.getElementById("enlarge");
  enlarge.addEventListener("click", () => {
    preview.src = enlarge.querySelector("img").src;
    viewer.querySelector("[aria-pressed]").setAttribute("aria-pressed", "false");
    viewer.showModal();
    preview.parentElement.scrollTo(0, 0);
  });
}

function openPanel() {
  const id = location.hash.slice(1);
  for (const panel of document.querySelectorAll(".panel")) {
    if (panel.id === id) panel.showModal();
    else if (panel.open) panel.close();
  }
}
for (const trigger of document.querySelectorAll("[data-panel]")) {
  trigger.addEventListener("click", event => {
    if (trigger.hash && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
    event.preventDefault();
    const id = trigger.getAttribute("aria-controls") || trigger.hash.slice(1);
    document.getElementById(id).showModal();
  });
}
window.addEventListener("hashchange", openPanel);
for (const panel of document.querySelectorAll(".panel")) {
  panel.addEventListener("close", () => {
    if (location.hash === "#" + panel.id) history.replaceState(null, "", location.pathname + location.search);
  });
}

function setupContactForm(form) {
  const { name, email, topic, subject, message } = form.elements;
  const recipient = form.querySelector("#contact-email").href;
  const preview = form.querySelector(".draft-preview");
  const draftSubject = form.querySelector("#draft-subject");
  const draftBody = form.querySelector("#draft-body");
  const status = preview.querySelector('[role="status"]');

  function updateDraft() {
    const choice = topic.selectedOptions[0];
    const sender = name.value.trim() || "[Your name]";
    const address = email.value.trim() || "[Your email]";
    const details = message.value.trim() || "[Your message]";
    subject.placeholder = choice.label;
    message.placeholder = choice.dataset.prompt;
    draftSubject.textContent = subject.value.trim() || `${choice.label} | ${sender}`;
    draftBody.textContent = [
      "Hi Atabisa,",
      choice.dataset.intro,
      details,
      `Thanks,\n${sender}\n${address}`
    ].join("\n\n");
    status.textContent = "";
  }

  function prepareDraft() {
    name.setCustomValidity(name.value.trim() ? "" : "Enter your name.");
    message.setCustomValidity(message.value.trim() ? "" : "Enter a message.");
    if (!form.reportValidity()) return false;
    updateDraft();
    return true;
  }

  form.addEventListener("input", event => {
    event.target.setCustomValidity("");
    updateDraft();
  });
  preview.addEventListener("toggle", updateDraft);
  updateDraft();

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!prepareDraft()) return;
    const title = encodeURIComponent(draftSubject.textContent);
    const body = encodeURIComponent(draftBody.textContent.replace(/\n/g, "\r\n"));
    location.href = `${recipient}?subject=${title}&body=${body}`;
  });

  preview.querySelector("#copy-draft").addEventListener("click", async () => {
    if (!prepareDraft()) return;
    try {
      await navigator.clipboard.writeText(draftBody.textContent);
      status.textContent = "Copied";
    } catch {
      status.textContent = "Select the message above to copy it manually.";
    }
  });
}

const contactForm = document.getElementById("contactForm");
if (contactForm) setupContactForm(contactForm);
if (document.getElementById("menu")) setupNavigation();
for (const preview of document.querySelectorAll("#viewer img, #art-viewer img")) setupZoom(preview);
if (document.getElementById("viewer")) setupViewer(document.getElementById("viewer"));
const reviews = document.querySelector(".reviews");
if (reviews) setupReviews(reviews);
setupReveals();
openPanel();
