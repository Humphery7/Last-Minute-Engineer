/** Enforces docs/ARCHITECTURE.md: each layer may only import from the layers listed here, and some layers may not use React or Babylon. */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve, dirname, relative, sep } from "node:path";

const SRC = resolve("src");
const ALLOWED: Record<string, string[]> = {
  content: ["content"], simulation: ["simulation"], story: ["story"],
  game: ["game", "content", "simulation"],
  scene3d: ["scene3d", "content"],
  ui: ["ui", "game", "story", "content"],
  app: ["app", "game", "story", "content", "simulation", "scene3d", "ui"],
};
const NO_REACT = ["content", "simulation", "story", "game", "scene3d"], NO_BABYLON = ["content", "simulation", "story", "game", "ui"];

const files: string[] = [];
const walk = (d: string) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : /\.(ts|tsx)$/.test(f) && files.push(p); } };
walk(SRC);
const layerOf = (p: string) => { const seg = relative(SRC, p).split(sep)[0]; return seg.includes(".") ? "app" : seg; }; // src/main.tsx counts as app

let bad = 0;
for (const f of files) {
  const layer = layerOf(f), src = readFileSync(f, "utf8");
  if (!ALLOWED[layer]) { console.log(`UNKNOWN LAYER  ${relative(SRC, f)}`); bad++; continue; }
  for (const m of src.matchAll(/from\s+["']([^"']+)["']/g)) {
    const spec = m[1];
    if (spec.startsWith(".")) {
      const target = layerOf(resolve(dirname(f), spec));
      if (!ALLOWED[layer].includes(target)) { console.log(`FORBIDDEN      ${relative(SRC, f)} imports ${target}/ (${spec})`); bad++; }
    } else {
      if (NO_REACT.includes(layer) && /^react(-dom)?(\/|$)/.test(spec)) { console.log(`FORBIDDEN      ${relative(SRC, f)} uses React, not allowed in ${layer}/`); bad++; }
      if (NO_BABYLON.includes(layer) && spec.startsWith("@babylonjs")) { console.log(`FORBIDDEN      ${relative(SRC, f)} uses Babylon.js, not allowed in ${layer}/`); bad++; }
    }
  }
}
console.log(bad ? `\n${bad} architecture violation(s).` : `Architecture OK: ${files.length} files follow the layer rules.`);
process.exit(bad ? 1 : 0);
