import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
const posts: string[] = Array.isArray(data.posts) ? data.posts : [];
mkdirSync("/output", { recursive: true });
writeFileSync("/output/posts.json", JSON.stringify({ count: posts.length, posts }, null, 2));
console.log(`posts: ${posts.length}`);
