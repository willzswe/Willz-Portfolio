import { loadGitHub } from "../src/github-data.mjs";

// Share one refresh across visitors. A failed refresh leaves the rendered
// snapshot in place and retries later instead of showing empty statistics.
let cached;
let refreshAt = 0;

export default async function github(_req, res) {
  if (Date.now() >= refreshAt) {
    cached = loadGitHub().catch(error => {
      console.warn("GitHub refresh skipped.", error.message);
      refreshAt = Date.now() + 300000;
      return null;
    });
    refreshAt = Date.now() + 3600000;
  }
  const data = await cached;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", data
    ? "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400"
    : "public, max-age=300");
  res.end(JSON.stringify(data));
}
