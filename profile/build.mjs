import { readFileSync, writeFileSync } from "node:fs";
import { cover, listening, project, PROJECTS } from "./artwork.mjs";

const root = new URL("./", import.meta.url);
let now = { status: "idle" };
try {
  now = JSON.parse(readFileSync(new URL("now.json", root), "utf8"));
} catch {
  // A missing or invalid status falls back to an empty record.
}

const onlyListening = process.argv.includes("--listening-only");

for (const theme of ["dark", "light"]) {
  writeFileSync(new URL("listening-" + theme + ".svg", root), listening(theme, now));
  if (onlyListening) continue;
  writeFileSync(new URL("cover-" + theme + ".svg", root), cover(theme));
  PROJECTS.forEach((_, index) => {
    writeFileSync(new URL("press-" + (index + 1) + "-" + theme + ".svg", root), project(theme, index));
  });
}
