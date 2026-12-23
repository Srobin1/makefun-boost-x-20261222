// Entry printer for the 22 December 2026 Boost X round on make.fun.
// Reads the manifest next to this file and lists every quote post link.
// Runs on Node 22 with only the standard library and no network calls.

import { readFileSync } from "node:fs";

const here = new URL(".", import.meta.url);
const raw = readFileSync(new URL("POSTS.json", here), "utf8");
const manifest = JSON.parse(raw) as { posts?: unknown };

const posts = Array.isArray(manifest.posts) ? manifest.posts : [];
const links = posts.filter((value): value is string => typeof value === "string");

if (links.length === 0) {
  console.error("No post links found in POSTS.json.");
  process.exit(1);
}

console.log(`make.fun Boost X, 22 Dec 2026 round: ${links.length} linked post(s)`);
for (const [index, link] of links.entries()) {
  console.log(`post ${index + 1}: ${link}`);
}
console.log("Round closes 03:00 on 24 Dec 2026, Asia/Bangkok.");
