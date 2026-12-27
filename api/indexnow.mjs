import { createHash } from "node:crypto";

// Serve the IndexNow proof at /<key>.txt without publishing the key in Git.
const fingerprint = "293647cc4dfab81338cce40b3c5e2def7d58d27f382b2495bde079bfb7ff96ae";

export default function indexnow(req, res) {
  const key = req.query.key;
  if (typeof key !== "string" || !/^[a-f0-9]{32}$/.test(key) ||
      createHash("sha256").update(key).digest("hex") !== fingerprint) {
    res.statusCode = 404;
    return res.end();
  }
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("X-Robots-Tag", "noindex");
  res.end(key);
}
