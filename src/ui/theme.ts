/** Shared look for every overlay: one place to change colours and panel styles. */
import type { CSSProperties } from "react";
export const AMBER = "#e0a81a", MUTED = "#aab0b9", INK = "#f2efe4";
export const glass: CSSProperties = { position: "absolute", background: "rgba(14,16,19,0.74)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, color: INK, font: "12px/1.35 system-ui, sans-serif", backdropFilter: "blur(6px)" };
export const key: CSSProperties = { display: "inline-block", minWidth: 16, padding: "0 5px", margin: "0 1px", textAlign: "center", borderRadius: 4, background: "#2a2d33", border: "1px solid #4a4f58", borderBottomWidth: 2, font: "600 11px/1.5 system-ui" };
export const btn: CSSProperties = { background: "#1b1f26", color: INK, border: "1px solid #3a3f48", borderRadius: 6, padding: "7px 16px", font: "14px system-ui", cursor: "pointer" };
export const btnPrimary: CSSProperties = { ...btn, background: AMBER, color: "#14120a", borderColor: AMBER, fontWeight: 600 };
export const overlay: CSSProperties = { position: "absolute", inset: 0, background: "rgba(5,6,8,0.62)", display: "flex", alignItems: "center", justifyContent: "center", color: INK, font: "14px/1.45 system-ui" };
export const card: CSSProperties = { background: "#0f1115", border: "1px solid #3a3f48", borderRadius: 12, padding: 18, width: "min(440px,92vw)" };
