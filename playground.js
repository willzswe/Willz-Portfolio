"use strict";

(() => {
  const space = document.querySelector(".play-space");
  const wall = space.querySelector(".play-wall");
  const layer = wall.querySelector(".play-layer");
  const cursor = space.querySelector(".play-cursor");
  const motion = document.getElementById("play-motion");
  const filters = [...space.querySelectorAll("[data-group]")];
  const viewer = space.querySelector(".play-view");
  const stage = viewer.querySelector(".play-stage");
  const artwork = JSON.parse(document.getElementById("play-art").textContent);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const ease = "cubic-bezier(.22, 1, .36, 1)";
  const wrap = (value, size) => ((value % size) + size) % size;

  let collection = artwork;
  let tiles = [];
  let width, height, size, pitch, span;
  let x = 0, y = 0, vx = 0, vy = 0;
  let paused = reduce.matches;
  let idleSince = 0, lastTick = 0, frame = 0;
  let drag = null, switching = false, centre = null;
  let generation = 0;

  // Assign every piece to a column. Stagger the starts and give each column
  // enough extra height for even its tallest poster to wrap outside the frame.
  function layout() {
    width = wall.clientWidth;
    height = wall.clientHeight;
    const small = width <= 760;
    const gap = small ? 12 : 20;
    size = small ? 150 : Math.round(Math.min(300, Math.max(200, width * .165)));
    pitch = size + gap;
    // Interleave studies, then cycle whole columns. Even when only five print
    // pieces are selected, neighbouring columns never share the same artwork.
    const order = collection.map((_, i) => i).sort((a, b) => collection[a].wallOrder - collection[b].wallOrder);
    const across = Math.ceil(width / pitch) + 1;
    const rows = Math.max(3, Math.round(height / (size * 1.2)));
    const distinct = Math.min(across, order.length, Math.max(2, Math.floor(order.length / rows)));
    const columnCount = Math.ceil(across / distinct) * distinct;
    span = pitch * columnCount;
    const fragment = document.createDocumentFragment();
    tiles = [];
    for (let col = 0; col < columnCount; col++) {
      const column = [];
      let length = 0, tallest = 0;
      const append = index => {
        const item = collection[index];
        const h = Math.round(size / item.ratio);
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "play-tile";
        tile.tabIndex = -1;
        tile.hidden = true;
        tile.dataset.index = index;
        tile.setAttribute("aria-label", "View " + item.title);
        tile.setAttribute("aria-haspopup", "dialog");
        tile.style.width = size + "px";
        tile.style.height = h + "px";
        fragment.append(tile);
        column.push({ tile, index, h, left: col * pitch, top: length });
        tallest = Math.max(tallest, h);
        length += h + gap;
      };
      const start = col % distinct;
      let cycleHeight = 0;
      do {
        for (let i = start; i < order.length; i += distinct) append(order[i]);
        cycleHeight ||= length;
      } while (length < height + tallest + gap);
      const stagger = Math.round((start * .43 % 1) * pitch + Math.floor(col / distinct) * cycleHeight / 2);
      for (const cell of column) {
        cell.top -= stagger;
        cell.period = length;
        tiles.push(cell);
      }
    }
    layer.replaceChildren(fragment);
    x = (width - size) / 2 - Math.floor(columnCount / 2) * pitch;
    y = 0;
    vx = vy = 0;
    draw();
  }

  function draw() {
    let nearest = Infinity;
    for (const cell of tiles) {
      const { tile, index, h } = cell;
      const left = wrap(cell.left + x + pitch, span) - pitch;
      const top = wrap(cell.top + y + h, cell.period) - h;
      const outside = left >= width || left + pitch <= 0 || top >= height || top + h <= 0;
      if (tile.hidden !== outside) tile.hidden = outside;
      if (outside) continue;
      if (!tile.firstChild) {
        const img = new Image();
        img.alt = "";
        img.draggable = false;
        img.decoding = "async";
        img.src = collection[index].thumb;
        tile.append(img);
      }
      tile.style.transform = "translate3d(" + left + "px," + top + "px,0)";
      cell.distance = Math.hypot(left + size / 2 - width / 2, top + h / 2 - height / 2);
      if (cell.distance < nearest) {
        centre = cell;
        nearest = cell.distance;
      }
    }
  }

  function requestTick() {
    if (frame || document.hidden || viewer.open || switching || drag) return;
    frame = requestAnimationFrame(tick);
  }

  function tick(now) {
    frame = 0;
    if (document.hidden || viewer.open || switching || drag) return;
    const dt = Math.min((now - lastTick) / 1000, .05);
    lastTick = now;
    const drift = !paused && now - idleSince > 1200;
    const blend = 1 - Math.exp(-(drift ? 1.25 : 3.3) * dt);
    vx += ((drift ? -14 : 0) - vx) * blend;
    vy += ((drift ? -22 : 0) - vy) * blend;
    if (paused && Math.abs(vx) + Math.abs(vy) < .5) return;
    x += vx * dt;
    y += vy * dt;
    draw();
    requestTick();
  }

  function setPaused(value) {
    paused = value;
    motion.classList.toggle("paused", paused);
    motion.title = paused ? "Resume motion" : "Pause motion";
    motion.setAttribute("aria-label", motion.title);
    vx = vy = 0;
    requestTick();
  }

  // Wait only for posters that are actually on screen before the radial reveal.
  async function populate(group, first = false) {
    const version = ++generation;
    switching = true;
    layer.style.opacity = "0";
    if (!first && !reduce.matches) await new Promise(done => setTimeout(done, 250));
    if (version !== generation) return;
    collection = artwork.filter(item => group === "all" || item.group === group);
    layout();
    const ready = tiles.filter(cell => !cell.tile.hidden).map(cell => cell.tile.firstChild.decode());
    await Promise.race([Promise.allSettled(ready), new Promise(done => setTimeout(done, 1000))]);
    if (version !== generation) return;
    if (width !== wall.clientWidth || height !== wall.clientHeight) layout();
    if (!reduce.matches) {
      for (const { tile, distance } of tiles) {
        if (tile.hidden) continue;
        tile.firstChild.animate([{opacity: 0, transform: "translateY(40px)"}, {opacity: 1, transform: "none"}],
          { duration: 900, delay: distance * .7, easing: ease, fill: "backwards" });
      }
    }
    layer.style.opacity = "1";
    switching = false;
    requestTick();
  }

  for (const button of filters) {
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-pressed") === "true") return;
      filters.forEach(other => other.setAttribute("aria-pressed", String(other === button)));
      populate(button.dataset.group);
    });
  }
  motion.addEventListener("click", () => setPaused(!paused));
  reduce.addEventListener("change", () => setPaused(reduce.matches));
  document.addEventListener("visibilitychange", requestTick);

  wall.addEventListener("pointerdown", e => {
    if (!e.isPrimary || e.button !== 0 || switching) return;
    wall.setPointerCapture(e.pointerId);
    const target = e.target.closest(".play-tile");
    drag = { id: e.pointerId, target, x: e.clientX, y: e.clientY, time: e.timeStamp, distance: 0 };
    vx = vy = 0;
    wall.classList.add("is-panning");
    cursor.classList.remove("is-active");
  });
  wall.addEventListener("pointermove", e => {
    if (!drag) {
      if (e.pointerType === "mouse") {
        cursor.style.setProperty("--pointer-x", e.clientX + "px");
        cursor.style.setProperty("--pointer-y", e.clientY + "px");
        cursor.classList.add("is-active");
      }
      return;
    }
    if (e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    const time = Math.max(8, e.timeStamp - drag.time);
    drag.distance += Math.hypot(dx, dy);
    x += dx;
    y += dy;
    vx = vx * .4 + dx / time * 600;
    vy = vy * .4 + dy / time * 600;
    drag.x = e.clientX;
    drag.y = e.clientY;
    drag.time = e.timeStamp;
    draw();
  });
  function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const { target, time, distance } = drag;
    drag = null;
    idleSince = performance.now();
    wall.classList.remove("is-panning");
    if (paused || reduce.matches || e.timeStamp - time > 100) vx = vy = 0;
    if (target && distance < 6 && e.type === "pointerup") openPreview(Number(target.dataset.index));
    else requestTick();
  }
  wall.addEventListener("pointerup", release);
  wall.addEventListener("lostpointercapture", release);
  wall.addEventListener("pointercancel", release);
  wall.addEventListener("click", e => {
    const tile = e.target.closest(".play-tile");
    if (tile && !e.detail && !switching) openPreview(Number(tile.dataset.index));
  });
  wall.addEventListener("wheel", e => {
    if (e.ctrlKey) return;
    e.preventDefault();
    const units = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? height : 1;
    x -= units * e.deltaX;
    y -= units * e.deltaY;
    vx = vy = 0;
    idleSince = performance.now();
    draw();
    requestTick();
  }, { passive: false });

  let current, closing = false, touch;
  function showDesign(direction) {
    current = wrap(current + direction, collection.length);
    const item = collection[current];
    viewer.querySelector("h2").textContent = item.title;
    const link = viewer.querySelector("a");
    link.href = item.caseUrl + (location.protocol === "file:" ? "index.html" : "");
    link.setAttribute("aria-label", "View case study for " + item.studio);
    link.querySelector("span").textContent = item.studio + " · " + item.category;
    const previous = stage.lastElementChild;
    const img = new Image();
    img.alt = item.title;
    img.draggable = false;
    img.style.setProperty("--ratio", item.ratio);
    img.src = item.thumb;
    const large = new Image();
    large.onload = () => { if (img.isConnected) img.src = large.src; };
    large.src = item.full;
    if (reduce.matches || !direction) stage.replaceChildren(img);
    else {
      stage.replaceChildren(previous, img);
      previous.animate([{opacity: 1}, {opacity: 0, transform: "translateX(" + -60 * direction + "px)"}],
        {duration: 260, easing: "ease-in"}).onfinish = () => previous.remove();
      img.animate([{opacity: 0, transform: "translateX(" + 80 * direction + "px)"}, {opacity: 1, transform: "none"}],
        {duration: 520, easing: ease});
    }
  }
  function openPreview(index) {
    if (viewer.open || switching) return;
    current = index;
    vx = vy = 0;
    cursor.classList.remove("is-active");
    showDesign(0);
    viewer.showModal();
    if (!reduce.matches) viewer.animate([{opacity: 0}, {opacity: 1}], {duration: 260, easing: "ease-out"});
  }
  function closePreview() {
    if (closing) return;
    closing = true;
    if (reduce.matches) viewer.close();
    else viewer.animate([{opacity: 1}, {opacity: 0}], {duration: 200, easing: "ease-in"}).onfinish = () => viewer.close();
  }
  viewer.addEventListener("cancel", e => { e.preventDefault(); closePreview(); });
  viewer.addEventListener("close", () => {
    closing = false;
    stage.replaceChildren();
    wall.focus({preventScroll: true});
    idleSince = performance.now();
    requestTick();
  });
  viewer.querySelector("header button").addEventListener("click", closePreview);
  viewer.querySelectorAll("[data-move]").forEach(button =>
    button.addEventListener("click", () => showDesign(Number(button.dataset.move))));
  stage.addEventListener("pointerdown", e => {
    stage.setPointerCapture(e.pointerId);
    touch = { x: e.clientX, y: e.clientY, background: e.target === stage };
  });
  stage.addEventListener("pointerup", e => {
    if (!touch) return;
    const dx = e.clientX - touch.x;
    if (Math.abs(dx) > 50) showDesign(dx < 0 ? 1 : -1);
    else if (touch.background && Math.hypot(dx,e.clientY - touch.y) < 6) closePreview();
    touch = null;
  });

  const menu = document.getElementById("play-menu");
  const links = document.getElementById("play-links");
  function setMenu(open) {
    links.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    if (open) links.querySelector("a").focus({ preventScroll: true });
  }
  menu.addEventListener("click", () => setMenu(!links.classList.contains("open")));
  links.addEventListener("click", () => setMenu(false));
  document.addEventListener("pointerdown", e => {
    if (!menu.contains(e.target) && !links.contains(e.target)) setMenu(false);
  });
  document.addEventListener("keydown", e => {
    if (viewer.open) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        showDesign(e.key === "ArrowLeft" ? -1 : 1);
      }
      return;
    }
    if (e.key === "Escape") {
      if (links.classList.contains("open")) { setMenu(false); menu.focus(); }
      else space.querySelector(".play-exit").click();
      return;
    }
    if (e.key === "Enter" && e.target === wall && centre) {
      e.preventDefault();
      openPreview(centre.index);
      return;
    }
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    const dx = Number(e.key === "ArrowLeft") - Number(e.key === "ArrowRight");
    const dy = Number(e.key === "ArrowUp") - Number(e.key === "ArrowDown");
    if (!dx && !dy) return;
    e.preventDefault();
    idleSince = performance.now();
    if (paused || reduce.matches) {
      x += dx * pitch;
      y += dy * pitch;
      draw();
    } else {
      vx = dx * 900;
      vy = dy * 900;
      requestTick();
    }
  });

  new ResizeObserver(() => {
    if (!switching && (width !== wall.clientWidth || height !== wall.clientHeight)) layout();
  }).observe(wall);
  setPaused(paused);
  populate("all", true);
})();
