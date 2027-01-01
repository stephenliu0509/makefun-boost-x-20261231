import { readFileSync, mkdirSync, writeFileSync } from "node:fs";

// Entry program: hand the house the list of X posts from POSTS.json.
// The output directory can be overridden for local runs.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
const postUrl = /^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/;
const posts = Array.isArray(data.posts)
  ? data.posts.filter(
      (p): p is string => typeof p === "string" && postUrl.test(p),
    )
  : [];
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/POSTS.json`, JSON.stringify({ posts }, null, 2) + "\n");
console.log(`handed in ${posts.length} post(s)`);
