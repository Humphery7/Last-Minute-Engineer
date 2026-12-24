/** On-screen furniture while you work at the bench: status chip, task checklist, controls panel, hover hint, error line. */
import { glass, key, AMBER } from "../theme";

export interface Step { done: boolean; text: string }
interface Props { fps: number; low: boolean; state: string; reputation: number; hint: string; err: string; steps: Step[]; title: string; showControls: boolean; hidden: boolean }
const Row = ({ k, t }: { k: string[]; t: string }) => (<div style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "1px 0" }}><span>{k.map(x => <span key={x} style={key}>{x}</span>)}</span><span style={{ opacity: 0.8 }}>{t}</span></div>);

export default function Hud(p: Props) {
  const next = p.steps.findIndex(s => !s.done);
  return (
    <>
      <div style={{ position: "absolute", left: "50%", top: "50%", width: 4, height: 4, marginLeft: -2, marginTop: -2, borderRadius: 2, background: "#f2efe488", pointerEvents: "none" }} />
      {p.hint && !p.hidden && <div style={{ ...glass, left: "50%", bottom: 22, transform: "translateX(-50%)", padding: "5px 12px", pointerEvents: "none", fontSize: 13 }}>{p.hint}</div>}
      {p.err && <div style={{ ...glass, left: 12, top: 165, padding: "6px 12px", color: "#ff8a80", maxWidth: "60%" }}>{p.err}</div>}
      {p.showControls && <div style={{ ...glass, right: 12, bottom: 12, padding: "4px 10px", pointerEvents: "none" }}>{p.fps} fps · {p.low ? "low" : "high"} · {p.state} · reputation {p.reputation}</div>}
      <div style={{ ...glass, left: 16, top: 14, padding: "10px 14px", width: 262, background: "#101b2ce6", borderLeft: "3px solid #00c5be", borderRadius: 4, pointerEvents: "none" }}>
        <div style={{ fontSize: 10, letterSpacing: 1, textTransform: "uppercase", color: AMBER }}>{p.title}</div>
        {p.steps.map((s, i) => (p.showControls || i === next || (next < 0 && i === p.steps.length - 1)) && <div key={i} style={{ display: "flex", gap: 6, padding: "1px 0", opacity: s.done || i === next ? 1 : 0.5, fontWeight: i === next ? 600 : 400 }}><span style={{ color: s.done ? "#7bd88f" : i === next ? AMBER : "#777", width: 10 }}>{s.done ? "✓" : i === next ? "▶" : "○"}</span>{s.text}</div>)}
      </div>
      {p.showControls ? (
        <div style={{ ...glass, right: 12, top: 10, padding: "6px 10px", width: 178 }}>
          <Row k={["W", "A", "S", "D"]} t="walk" /><Row k={["Drag"]} t="look" /><Row k={["Click"]} t="pick up / place" /><Row k={["Esc"]} t="put down" /><Row k={["Tab"]} t="laptop" /><Row k={["F"]} t="close-up" /><Row k={["H"]} t="hide this" />
        </div>
      ) : <div style={{ ...glass, right: 12, top: 10, padding: "3px 9px", pointerEvents: "none" }}><span style={key}>F</span> bench  ·  <span style={key}>H</span> controls</div>}
    </>
  );
}
