import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw);
const list = Array.isArray(data) ? data : data.posts;
if (!Array.isArray(list) || list.length === 0 || list.length > 4) {
  throw new Error("POSTS.json needs 1 to 4 post addresses");
}
const seen = new Set();
for (const item of list) {
  if (typeof item !== "string") throw new Error("post address must be text");
  const m = item.match(/^https:\/\/(?:www\.)?(?:x|twitter)\.com\/[A-Za-z0-9_]{1,15}\/status\/(\d+)$/);
  if (!m) throw new Error("bad post address: " + item);
  if (seen.has(m[1])) throw new Error("repeated post id: " + m[1]);
  seen.add(m[1]);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "POSTS.json"), JSON.stringify({ posts: list }, null, 2) + "\n");
