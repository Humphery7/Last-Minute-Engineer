/** Procedural surface textures for the workshop (wood, concrete, pegboard, ESD mat). Drawn on a canvas at startup, so no image files are needed. */
import type { Scene } from "@babylonjs/core";
import { ctxTex, lcg } from "./kit";

// ---------- procedural surface textures ----------
export function woodTex(s: Scene) {
  return ctxTex(s, "wood", 1024, 512, (c, w, h) => {
    const r = lcg(7); c.fillStyle = "#97703f"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) { const y = r() * h, l = 0.45 + r() * 0.2; c.fillStyle = `hsla(${28 + r() * 8},${35 + r() * 20}%,${l * 60}%,${0.15 + r() * 0.25})`; c.fillRect(r() * w * 0.3, y, w * (0.3 + r() * 0.7), 1 + r() * 2.5); }
    c.fillStyle = "#4a3320"; for (let y = 0; y < h; y += 128) c.fillRect(0, y, w, 3);
  });
}
export function concreteTex(s: Scene) {
  return ctxTex(s, "conc", 512, 512, (c, w, h) => {
    const r = lcg(3); c.fillStyle = "#6a6d70"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { const g = 90 + r() * 50; c.fillStyle = `rgba(${g},${g},${g + 4},${0.1 + r() * 0.25})`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); }
  });
}
export function pegTex(s: Scene) {
  return ctxTex(s, "peg", 1024, 512, (c, w, h) => {
    c.fillStyle = "#a8895a"; c.fillRect(0, 0, w, h);
    for (let y = 16; y < h; y += 32) for (let x = 16; x < w; x += 32) { c.fillStyle = "#2a2118"; c.beginPath(); c.arc(x, y, 4.5, 0, 7); c.fill(); c.fillStyle = "rgba(255,240,210,.25)"; c.fillRect(x - 5, y + 5, 10, 1.5); }
  });
}
export function matTex(s: Scene) {
  return ctxTex(s, "esd", 1024, 640, (c, w, h) => {
    c.fillStyle = "#2d5c46"; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(255,255,255,.07)"; c.lineWidth = 1;
    for (let x = 0; x < w; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y < h; y += 32) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    c.fillStyle = "rgba(255,255,255,.35)"; c.font = "bold 22px system-ui"; c.fillText("ESD SAFE WORKSURFACE", 24, h - 24);
  });
}

