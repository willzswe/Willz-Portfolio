import { writeFile } from "node:fs/promises";

const user = "heyywillz";
const api = "https://api.github.com/users/" + user;

// GitHub's public calendar provides both the intensity level on each cell
// and the exact count in a separate tooltip, linked by the cell's ID.
export function parseCalendar(html) {
  const totals = new Map();
  for (const [, id, text] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions?\b/gi)) {
    totals.set(id, text.toLowerCase() === "no" ? 0 : Number(text.replaceAll(",", "")));
  }
  const days = [];
  for (const [tag] of html.matchAll(/<td\b[^>]*data-date="[^"]+"[^>]*>/g)) {
    const date = /data-date="([\d-]+)"/.exec(tag)?.[1];
    const level = /data-level="([0-4])"/.exec(tag)?.[1];
    const count = totals.get(/\bid="([^"]+)"/.exec(tag)?.[1]);
    if (!date || !level || !Number.isSafeInteger(count)) throw Error("Missing GitHub calendar data");
    days.push({ date, count, level });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  const start = days[0]?.date;
  if (days.length < 365 || days.length > 372 || days.some(({ date }, i) =>
    Date.parse(start) + i * 86400000 !== Date.parse(date))) {
    throw Error("Incomplete GitHub contribution year");
  }
  const counts = days.map(day => day.count);
  const expected = /([\d,]+)\s+contributions?\s+in the last year/i.exec(html)?.[1];
  if (expected && counts.reduce((a, b) => a + b, 0) !== Number(expected.replaceAll(",", ""))) {
    throw Error("GitHub contribution totals disagree");
  }
  return { start, counts, levels: days.map(day => day.level).join("") };
}

async function request(url, format = "json") {
  const response = await fetch(url, {
    headers: { "User-Agent": "heyywillz-portfolio", "Accept-Language": "en" },
    signal: AbortSignal.timeout(7500)
  });
  if (!response.ok) throw Error("GitHub returned " + response.status);
  return response[format]();
}

export async function loadGitHub() {
  const page = number => request(api + "/repos?sort=pushed&per_page=100&page=" + number);
  const [profile, repos, calendar] = await Promise.all([
    request(api), page(1), request("https://github.com/users/" + user + "/contributions", "text")
  ]);
  for (let i = 2; i <= Math.ceil(profile.public_repos / 100); i++) repos.push(...await page(i));
  if (profile.login !== user || repos.length !== profile.public_repos) throw Error("Incomplete GitHub profile");
  const owned = repos.filter(repo => !repo.fork);
  return {
    repos: profile.public_repos,
    followers: profile.followers,
    stars: owned.reduce((sum, repo) => sum + repo.stargazers_count, 0),
    recent: owned.slice(0, 5).map(repo => ({
      name: repo.name, language: repo.language, stars: repo.stargazers_count, pushed: repo.pushed_at
    })),
    calendar: parseCalendar(calendar)
  };
}

if (process.argv.includes("--snapshot")) {
  const data = await loadGitHub();
  await writeFile(new URL("./github.json", import.meta.url), JSON.stringify(data) + "\n");
  console.log("Saved GitHub activity for", user, data.repos, "repos and", data.calendar.counts.length, "days");
}
