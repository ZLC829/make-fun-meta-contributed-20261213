// Contributed meta entry, 2026-12-13.
// Validates BOUNTY.json and copies it to the output folder, where the
// house reads it and counts the entry fees paid itself.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";

const manifest = JSON.parse(
  readFileSync(new URL("./BOUNTY.json", import.meta.url), "utf8"),
);

if (!Array.isArray(manifest.bounties) || manifest.bounties.length === 0) {
  throw new Error("BOUNTY.json must name at least one bounty");
}

for (const url of manifest.bounties) {
  if (!url.startsWith("https://make.fun/bounty/")) {
    throw new Error(`not a make.fun bounty url: ${url}`);
  }
}

const outputDir = existsSync("/output")
  ? "/output"
  : new URL("./out/", import.meta.url);
mkdirSync(outputDir, { recursive: true });
const outputFile = existsSync("/output")
  ? "/output/BOUNTY.json"
  : new URL("./out/BOUNTY.json", import.meta.url);
writeFileSync(outputFile, JSON.stringify(manifest, null, 2) + "\n");
for (const url of manifest.bounties) {
  console.log(`counted bounty: ${url}`);
}
console.log(`total bounties named: ${manifest.bounties.length}`);
