// Node standard library only. Copies game/ and screenshots/ to the output
// directory and writes dossier.json describing the entry.
import { cpSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
for (const dir of ["game", "screenshots"]) {
  const src = join(here, dir);
  if (existsSync(src)) cpSync(src, join(out, dir), { recursive: true });
}
const dossier = {
  title: "Crystal Vale — Open World",
  entry: "game/index.html",
  screenshots: ["screenshots/shot-1.png", "screenshots/shot-2.png", "screenshots/shot-3.png"],
  controls: "WASD move, Shift sprint, mouse click attack",
  description:
    "A single-file offline open-world canvas game: a 4200x4200 vale with four villages, " +
    "landmarks, a lake and river, 520 trees, wandering slimes, a 12-crystal collection " +
    "quest, minimap, HUD, day/night cycle and rain.",
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2));
console.log("wrote", out);
