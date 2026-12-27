"use strict";

(() => {
  const section = document.getElementById("github");
  const endpoint = new URL("api/github", document.currentScript.src);
  const snapshot = JSON.parse(document.getElementById("gh-snapshot").textContent);
  const calendar = document.getElementById("gh-calendar");
  const dayOutput = document.getElementById("gh-day");
  const chart = section.querySelector(".gh-chart");
  const daySteps = chart.querySelectorAll("[data-day-step]");
  let days, selected;
  const dateLabel = new Intl.DateTimeFormat("en-US", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC"
  });
  const monthName = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
  const dayMs = 86400000;
  const hint = matchMedia("(hover: hover)").matches ? "Hover over a day for details" : "Tap a day for details";

  function setStat(name, value) {
    section.querySelector(`[data-stat="${name}"]`).textContent = value.toLocaleString("en-US");
  }

  function age(timestamp) {
    const days = Math.max(0, Math.floor((Date.now() - Date.parse(timestamp)) / dayMs));
    if (!days) return "today";
    if (days < 30) return days + "d ago";
    if (days < 365) return Math.floor(days / 30) + " mo ago";
    return Math.floor(days / 365) + " yr ago";
  }

  function renderProfile(data) {
    for (const key of ["repos", "stars", "followers"]) setStat(key, data[key]);
    const template = document.getElementById("gh-row");
    document.getElementById("gh-recent").replaceChildren(...data.recent.map(repo => {
      const row = template.content.cloneNode(true);
      const link = row.querySelector("a");
      link.href = "https://github.com/willzswe/" + encodeURIComponent(repo.name);
      link.title = repo.name;
      link.querySelector("b").textContent = repo.name;
      const stars = repo.stars ? repo.stars + (repo.stars === 1 ? " star" : " stars") : "";
      link.querySelector(".gh-meta").textContent = [repo.language, stars].filter(Boolean).join(" · ");
      const time = link.querySelector("time");
      time.dateTime = repo.pushed;
      time.title = "Last push on " + dateLabel.format(new Date(repo.pushed));
      time.textContent = age(repo.pushed);
      return row;
    }));
  }

  function renderCalendar({ start, counts, levels }) {
    const first = Date.parse(start);
    const offset = new Date(first).getUTCDay();
    const weeks = Math.ceil((offset + counts.length) / 7);
    const fragment = document.createDocumentFragment();
    let current = 0, longest = 0, total = 0, active = 0;
    counts.forEach((count, index) => {
      const date = new Date(first + index * dayMs);
      const week = Math.floor((offset + index) / 7) + 1;
      // A label spans four weeks. Never add extra columns past the last day.
      if (date.getUTCDate() === 1 && week + 3 <= weeks) {
        const month = document.createElement("span");
        month.setAttribute("aria-hidden", "true");
        month.textContent = monthName.format(date);
        month.style.gridColumnStart = week;
        month.style.gridRow = 1;
        fragment.append(month);
      }
      const day = document.createElement("button");
      day.type = "button";
      day.style.gridColumn = week;
      day.style.gridRow = date.getUTCDay() + 2;
      day.dataset.level = levels[index];
      day.dataset.index = index;
      day.tabIndex = -1;
      day.setAttribute("aria-label", dateLabel.format(date) + " · " + count + (count === 1 ? " contribution" : " contributions"));
      fragment.append(day);
      total += count;
      if (count) {
        active++;
        longest = Math.max(longest, ++current);
      } else if (index !== counts.length - 1) {
        // Today's streak can still continue until the day ends.
        current = 0;
      }
    });
    calendar.replaceChildren(fragment);
    days = calendar.querySelectorAll("button");
    selectDay(days.length - 1);
    dayOutput.textContent = hint;
    setStat("total", total);
    setStat("current", current + "d");
    setStat("longest", longest + "d");
    setStat("active", active);
    setStat("best", Math.max(...counts));
    section.querySelector(".gh-total").title = "Year ending " + dateLabel.format(first + (counts.length - 1) * dayMs);
  }

  function selectDay(index) {
    if (!days[index]) return;
    if (days[selected]) days[selected].tabIndex = -1;
    selected = index;
    days[index].tabIndex = 0;
    dayOutput.textContent = days[index].getAttribute("aria-label");
    for (const step of daySteps) {
      step.setAttribute("aria-disabled", String(!days[index + Number(step.dataset.dayStep)]));
    }
  }

  for (const step of daySteps) {
    step.addEventListener("click", () => selectDay(selected + Number(step.dataset.dayStep)));
  }
  calendar.addEventListener("pointerover", ({ target }) => {
    if (target.matches("button")) dayOutput.textContent = target.getAttribute("aria-label");
  });
  calendar.addEventListener("click", ({ target }) => {
    if (target.matches("button")) target.focus({ preventScroll: true });
  });
  chart.addEventListener("focusin", ({ target }) => {
    selectDay(target.dataset.index === undefined ? selected : Number(target.dataset.index));
  });
  calendar.addEventListener("pointerleave", () => {
    dayOutput.textContent = chart.contains(document.activeElement) ? days[selected].getAttribute("aria-label") : hint;
  });
  chart.addEventListener("focusout", event => {
    if (!chart.contains(event.relatedTarget)) dayOutput.textContent = hint;
  });
  calendar.addEventListener("keydown", event => {
    const next = {
      ArrowLeft: selected - 7, ArrowRight: selected + 7, ArrowUp: selected - 1,
      ArrowDown: selected + 1, Home: 0, End: days.length - 1
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    days[Math.min(Math.max(0, next), days.length - 1)].focus();
  });

  async function refresh() {
    if (location.protocol === "file:") return;
    try {
      const response = await fetch(endpoint);
      if (!response.ok || !response.headers.get("content-type")?.includes("application/json")) return;
      const data = await response.json();
      if (!data || chart.contains(document.activeElement)) return;
      if (JSON.stringify(data.recent) !== JSON.stringify(snapshot.recent) ||
          ["followers", "stars", "repos"].some(key => data[key] !== snapshot[key])) renderProfile(data);
      if (JSON.stringify(data.calendar) !== JSON.stringify(snapshot.calendar)) renderCalendar(data.calendar);
    } catch {
      // The bundled activity still works on static hosts and offline.
    }
  }

  renderProfile(snapshot);
  renderCalendar(snapshot.calendar);
  new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    refresh();
  }, { rootMargin: "250px" }).observe(section);
})();
