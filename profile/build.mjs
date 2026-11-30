import { readFileSync, writeFileSync } from "node:fs";
import { hero, listening, project, PROJECTS, setCoverImageData, setRyokuLogoData, footerBanner } from "./artwork.mjs";

const dir = new URL("./", import.meta.url);
setCoverImageData(readFileSync(new URL("wiped-out-cover.png", dir)).toString("base64"));
setRyokuLogoData(readFileSync(new URL("ryoku-logo.png", dir)).toString("base64"));
const listeningOnly = process.argv.includes("--listening-only");
let state = { status: "idle" };
try {
  state = JSON.parse(readFileSync(new URL("now.json", dir), "utf8"));
} catch {
  state = { status: "idle" };
}
for (const theme of ["dark", "light"]) {
  writeFileSync(new URL("listening-" + theme + ".svg", dir), listening(theme, state));
  if (listeningOnly) continue;
  writeFileSync(new URL("cover-" + theme + ".svg", dir), hero(theme));
  for (const link of ["ryoku", "discord"]) {
    writeFileSync(new URL("footer-" + link + "-" + theme + ".svg", dir), footerBanner(theme, link));
  }
  PROJECTS.forEach((_, index) => {
    writeFileSync(new URL("press-" + (index + 1) + "-" + theme + ".svg", dir), project(theme, index));
  });
}
