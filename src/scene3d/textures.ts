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
    c.fillStyle = "#263544"; c.fillRect(0, 0, w, h);
    for (let y = 16; y < h; y += 32) for (let x = 16; x < w; x += 32) { c.fillStyle = "#0c1420"; c.beginPath(); c.arc(x, y, 2.3, 0, 7); c.fill(); c.fillStyle = "rgba(255,240,210,.25)"; c.fillRect(x - 2, y + 3, 4, 1.5); }
  });
}
// Twin peaks from docs/visuals/sg2/symbol.svg. All other workshop graphics are procedural.
export function peaks(c: CanvasRenderingContext2D, x: number, y: number, scale: number) {
  c.save(); c.translate(x, y); c.scale(scale, scale);
  c.fillStyle = "#00c5be";
  c.fill(new Path2D("M0 64 50 0 79 36 108 0 158 64H135L108 28 79 64 50 28 23 64Z"));
  c.restore();
}

export function matTex(s: Scene) {
  return ctxTex(s, "esd", 2048, 1200, (c, w, h) => {
    c.fillStyle = "#163e49"; c.fillRect(0, 0, w, h);
    const random = lcg(12);
    c.fillStyle = "#c2eced18";
    for (let i = 0; i < 90000; i++) c.fillRect(random()*w, random()*h, 1, 1);
    for (let i = 0; i <= 100; i++) {
      const x = 24 + i * 20;
      c.fillStyle = i % 5 ? "#99e2de19" : "#99e2de40";
      c.fillRect(x, 24, 1, h-48);
      if (i < 58) c.fillRect(24, x, w-48, 1);
      c.fillStyle = "#9cc6c8";
      c.fillRect(x, 24, 2, i%5 ? 8 : 16);
      if (!(i%5)) { c.font = "15px monospace"; c.fillText(String(i), x+4, 44); }
    }
    c.strokeStyle = "#83b0b4"; c.lineWidth = 2; c.strokeRect(24,24,w-48,h-48);
    for(let x=124;x<w;x+=200) for(let y=124;y<h;y+=200) {
      c.fillRect(x-6,y,13,1); c.fillRect(x,y-6,1,13);
    }
    c.fillStyle = "#102e39"; c.fillRect(390, 66, 465, 76);
    peaks(c, 412, 85, .56); c.fillStyle = "#c1dee1"; c.font = "bold 29px system-ui";
    c.fillText("MERIDIAN    /    ESD  03", 520, 114);
    c.font = "bold 23px monospace"; c.fillText("STATIC CONTROL AREA    +    BENCH 03", 1180, 1090);
    // Soft contact shading under the fixed PCB.
    c.shadowBlur = 18; c.shadowColor = "#000"; c.fillStyle = "#102125";
    c.fillRect(1110, 340, 484, 254);
  });
}
