"use strict";

function setupDesignFilters(filters) {
  const cards = [...document.querySelectorAll(".design-grid [data-category]")];
  const buttons = [...filters.querySelectorAll("[data-filter]")];
  const status = document.getElementById("filter-status");

  function select(category) {
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === category));
    }
    for (const card of cards) card.hidden = category !== "all" && category !== card.dataset.category;
    const count = cards.filter(card => !card.hidden).length;
    status.textContent = count === 1 ? "1 case study" : count + " case studies";
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      select(filter);
      history.replaceState({ ...history.state, filter }, "");
    });
  }
  const saved = history.state?.filter;
  if (buttons.some(button => button.dataset.filter === saved)) select(saved);
  filters.hidden = false;
}

function setupArtworkGallery(figure) {
  const mount = figure.querySelector(".art-mount");
  const main = mount.querySelector("img");
  const thumbs = [...figure.querySelectorAll(".art-thumbs a")];
  const viewer = document.getElementById("art-viewer");
  const preview = viewer.querySelector("img");
  const captions = document.querySelectorAll(".art-controls span");
  let current = 0;

  function select(index) {
    current = (index + thumbs.length) % thumbs.length;
    const link = thumbs[current];
    const thumb = link.querySelector("img");
    thumbs.forEach((item, i) => item.setAttribute("aria-current", String(current === i)));
    if (mount.href !== link.href) {
      mount.href = link.href;
      main.src = link.href;
      main.alt = thumb.alt;
      main.width = Number(thumb.getAttribute("width"));
      main.height = Number(thumb.getAttribute("height"));
    }
    for (const caption of captions) caption.textContent = `${current + 1} / ${thumbs.length} · ${thumb.alt}`;
    if (viewer.open) {
      preview.setAttribute("aria-pressed", "false");
      preview.src = link.href;
      preview.alt = thumb.alt;
      preview.parentElement.scrollTo(0, 0);
    }
  }

  thumbs.forEach((thumb, index) => {
    thumb.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      select(index);
    });
  });
  mount.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    viewer.showModal();
    select(current);
  });

  for (const container of [figure, viewer]) {
    for (const button of container.querySelectorAll("[data-step]")) {
      button.addEventListener("click", () => select(current + Number(button.dataset.step)));
    }
    container.addEventListener("keydown", event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (viewer.open && preview.getAttribute("aria-pressed") === "true") return;
      event.preventDefault();
      select(current + (event.key === "ArrowLeft" ? -1 : 1));
      if (thumbs.includes(event.target)) thumbs[current].focus();
    });
  }

  figure.querySelector("figcaption").hidden = false;
  select(0);
}

const filters = document.querySelector(".design-filters");
if (filters) setupDesignFilters(filters);
const showcase = document.querySelector(".art-showcase");
if (showcase) setupArtworkGallery(showcase);
