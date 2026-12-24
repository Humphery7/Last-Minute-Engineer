import { useState, type CSSProperties } from "react";
import { PARTS, FitPart } from "../../content/chapter1/mission1.circuit";
import { DIAGNOSES, GameState, Review } from "../../game/mission1";
import type { Line } from "../../story/dialogue";

export type Tab = "Mail" | "Chat" | "Schematic" | "Datasheets" | "Report";
export const TABS: Tab[] = ["Mail", "Chat", "Schematic", "Datasheets", "Report"];
const AMBER = "#e0a81a", muted = "#aab0b9";
const box: CSSProperties = { background: "#171a1f", border: "1px solid #2c3038", borderRadius: 8, padding: "10px 14px" };
const th: CSSProperties = { textAlign: "left", padding: "4px 10px", color: AMBER, fontWeight: 500 }, td: CSSProperties = { padding: "4px 10px", borderTop: "1px solid #2c3038" };
const btn: CSSProperties = { background: "#1b1f26", color: "#f2efe4", border: "1px solid #3a3f48", borderRadius: 6, padding: "5px 12px", font: "13px system-ui", cursor: "pointer" };

export interface LaptopProps {
  tab: Tab; setTab(t: Tab): void; onClose(): void; game: GameState;
  chat: (Line | { speaker: "You"; text: string })[]; choices: string[]; onChoice(i: number): void; onAsk(): void;
  playerName: string; review: Review | null; onSubmit(diag: string): void; onRetry(): void;
}

function Schematic() {
  const t = { fill: "#e8e6dc", fontSize: 13, fontFamily: "system-ui" } as const, l = { stroke: "#e8e6dc", strokeWidth: 1.6, fill: "none" } as const;
  return (
    <svg viewBox="0 0 700 310" width="100%" role="img" aria-label="PSU-5V schematic">
      <g {...l}><path d="M40 90H120" /><path d="M120 76V104L146 90Z" /><path d="M146 76V104" /><path d="M146 90H250" /><rect x="250" y="62" width="110" height="56" /><path d="M360 90H470" />
        <path d="M470 90V128" /><path d="M470 90H590V128" /><path d="M470 150V205" /><path d="M590 150V205" /><path d="M200 90V0" strokeDasharray="0" /><path d="M40 205H700" /><path d="M305 118V205" />
        <rect x="452" y="128" width="36" height="22" /><rect x="572" y="128" width="36" height="22" /></g>
      <text {...t} x="30" y="76">J1  +12 V</text><text {...t} x="116" y="66">D1</text><text {...t} x="186" y="80">TP2</text><text {...t} x="60" y="106">TP1</text>
      <text {...t} x="268" y="86">U1 REG-5</text><text {...t} x="268" y="106">5 V linear</text><text {...t} x="390" y="82">TP3  +5 V</text>
      <text {...t} x="438" y="170">R3 20 Ω</text><text {...t} x="548" y="170">R4 330 Ω + LED1</text><text {...t} x="600" y="226">TP4  GND</text>
      <text {...t} x="40" y="262">Input: 12 V DC.  Load: R3 plus the LED branch, about 260 mA in total.</text>
      <text {...t} x="40" y="284" fill="#aab0b9">Measure with the black probe on TP4 and the red probe on the point under test.</text>
    </svg>
  );
}

export default function Laptop(p: LaptopProps) {
  const [diag, setDiag] = useState(""), g = p.game;
  const body = (() => {
    if (p.tab === "Mail") return (
      <div style={box}><div style={{ color: muted, fontSize: 12 }}>From: Funmi Bello &lt;f.bello@meridian.example&gt;<br />To: {p.playerName}<br />Subject: WO-0001  Returned PSU-5V board, no output</div>
        <p style={{ lineHeight: 1.6 }}>Hi {p.playerName},</p><p style={{ lineHeight: 1.6 }}>A customer returned a PSU-5V board. It should turn 12 V in into a regulated 5 V and light LED1. They report no output at all.</p>
        <p style={{ lineHeight: 1.6 }}>Please find the fault, repair it with a part that suits the job, and verify the board under load. Then file a short report on the Report tab. I will review it.</p><p>Funmi</p></div>);
    if (p.tab === "Chat") return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {p.chat.map((m, i) => <div key={i} style={{ ...box, alignSelf: m.speaker === "You" ? "flex-end" : "flex-start", maxWidth: "80%", background: m.speaker === "You" ? "#2a2410" : "#171a1f" }}><div style={{ fontSize: 11, color: AMBER }}>{m.speaker}</div>{m.text}</div>)}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 4 }}>{p.choices.length ? p.choices.map((c, i) => <button key={i} onClick={() => p.onChoice(i)} style={btn}>{c}</button>) : <button style={btn} onClick={p.onAsk}>Message Funmi</button>}</div>
        <div style={{ color: muted, fontSize: 12 }}>Asking for a hint costs reputation.</div></div>);
    if (p.tab === "Schematic") return <div style={box}><Schematic /></div>;
    if (p.tab === "Datasheets") return (
      <div style={{ display: "grid", gap: 12 }}>
        <div style={box}><b>U1 REG-5, linear regulator</b><table style={{ width: "100%", marginTop: 6, borderCollapse: "collapse" }}><tbody>
          {[["Output voltage", "5.0 V \u00B1 2 %"], ["Dropout voltage", "2 V typ."], ["Output current", "1 A max"], ["Input voltage", "7 V to 35 V"]].map(r => <tr key={r[0]}><td style={td}>{r[0]}</td><td style={td}>{r[1]}</td></tr>)}</tbody></table></div>
        <div style={box}><b>Diodes in stores</b><table style={{ width: "100%", marginTop: 6, borderCollapse: "collapse" }}><thead><tr><th style={th}>Part</th><th style={th}>Max current</th><th style={th}>Reverse voltage</th><th style={th}>Drop at 250 mA</th></tr></thead><tbody>
          {[["1N5819 Schottky", "1 A", "40 V", "about 0.35 V"], ["1N5408 rectifier", "3 A", "1000 V", "about 0.8 V"], ["1N4148 signal diode", "0.2 A", "100 V", "about 1 V"]].map(r => <tr key={r[0]}>{r.map((c, i) => <td key={i} style={td}>{c}</td>)}</tr>)}</tbody></table></div></div>);
    if (p.review) { const r = p.review, c = r.tone === "good" ? "#7bd88f" : r.tone === "mixed" ? AMBER : "#ff8a80"; return (
      <div style={{ display: "grid", gap: 10 }}>
        <div style={{ ...box, borderColor: c }}><div style={{ color: c, fontWeight: 600 }}>{r.outcome}</div><div style={{ color: muted, fontSize: 12 }}>Reputation {r.repDelta >= 0 ? "+" : ""}{r.repDelta}, now {g.reputation}</div></div>
        {([["What you did", r.did], ["What the data showed", r.data], ["What a competent engineer would have checked", r.expected]] as [string, string[]][]).map(([h, l]) => <div key={h} style={box}><div style={{ color: AMBER, fontSize: 12, textTransform: "uppercase", letterSpacing: 1 }}>{h}</div><ul style={{ margin: "6px 0 0", paddingLeft: 18, lineHeight: 1.55 }}>{l.map((x, i) => <li key={i}>{x}</li>)}</ul></div>)}
        {r.tone !== "good" && <button style={btn} onClick={p.onRetry}>Reset the board and try again</button>}</div>); }
    return (
      <div style={{ display: "grid", gap: 10 }}>
        <div style={box}><b>Evidence log</b><div style={{ color: muted, fontSize: 12, margin: "4px 0 6px" }}>Recorded automatically from your meter readings.</div>
          {g.log.length ? <ul style={{ margin: 0, paddingLeft: 18 }}>{g.log.map((e, i) => <li key={i}>{e.red} to {e.black}: {e.v.toFixed(3)} V{e.afterFit ? "  (after repair)" : ""}</li>)}</ul> : <div style={{ color: muted }}>No readings yet. Pick up the probes and measure.</div>}</div>
        <div style={box}><b>Repair applied</b><div>{g.fitted ? PARTS[g.fitted as FitPart].name + " at D1" : "None yet. Click D1 on the board to replace it."}</div></div>
        <div style={box}><b>Root cause</b>{DIAGNOSES.map(d => <label key={d.id} style={{ display: "block", padding: "3px 0", cursor: "pointer" }}><input type="radio" name="dx" checked={diag === d.id} onChange={() => setDiag(d.id)} /> {d.text}</label>)}
          <button disabled={!diag || !g.fitted} onClick={() => p.onSubmit(diag)} style={{ ...btn, marginTop: 8, opacity: !diag || !g.fitted ? 0.45 : 1 }}>Submit report</button>
          {!g.fitted && <div style={{ color: muted, fontSize: 12, marginTop: 4 }}>Repair the board first.</div>}</div></div>);
  })();
  return (
    <div style={{ position: "absolute", inset: 0, background: "rgba(5,6,8,0.62)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: "min(900px,94vw)", height: "min(620px,88vh)", background: "#0f1115", border: "1px solid #3a3f48", borderRadius: 12, color: "#f2efe4", font: "14px/1.45 system-ui,sans-serif", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "8px 10px", borderBottom: "1px solid #2c3038" }}>
          {TABS.map(t => <button key={t} onClick={() => p.setTab(t)} style={{ ...btn, background: p.tab === t ? "#2a2410" : "transparent", borderColor: p.tab === t ? AMBER : "transparent" }}>{t}</button>)}
          <span style={{ flex: 1 }} /><span style={{ color: muted, fontSize: 12 }}>Tab or Esc to close</span><button onClick={p.onClose} style={btn} aria-label="Close laptop">✕</button></div>
        <div style={{ padding: 14, overflowY: "auto", flex: 1 }}>{body}</div></div></div>);
}
