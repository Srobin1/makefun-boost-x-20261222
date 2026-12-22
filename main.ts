// Prints this round's Boost X entry links in the order they went live.
// Round boost-x-daily-20261222-2000, closing 03:00 on 24 Dec 2026 (Bangkok).
// Node 22, standard library only, no network access.

import { readFileSync } from "node:fs";

type EntryManifest = { posts: string[] };

const manifestPath = new URL("./POSTS.json", import.meta.url);
const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as EntryManifest;

if (!Array.isArray(manifest.posts) || manifest.posts.length === 0) {
  console.error("POSTS.json does not list any posts yet.");
  process.exit(1);
}

console.log(`Boost X entry, round of 22 Dec 2026: ${manifest.posts.length} post(s)`);
manifest.posts.forEach((post, index) => {
  console.log(`${index + 1}. ${post}`);
});
