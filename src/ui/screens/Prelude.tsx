/** The day-one scene: black bars, one line of dialogue at a time, camera shots triggered by the ink. */
import { useCallback, useEffect, useRef, useState } from "react";
import type { Dialogue, Line } from "../../story/dialogue";
import type { Shot } from "../../content/schema";
import { CAST } from "../../content/world";
import { AMBER, MUTED, INK, btn } from "../theme";

interface Props { dialogue: Dialogue; shots: Record<string, Shot>; playShot(s: Shot): Promise<void>; onDone(): void }
export default function Prelude({ dialogue, shots, playShot, onDone }: Props) {
  const [line, setLine] = useState<Line | null>(null), [choices, setChoices] = useState<string[]>([]), started = useRef(false);
  const step = useCallback(() => {
    const l = dialogue.next();
    if (l) {
      setLine(l); setChoices([]);
      const tag = l.tags.find(t => t.startsWith("shot:")), shot = tag ? shots[tag.slice(5).trim()] : undefined;
      if (shot) void playShot(shot);
    } else if (dialogue.choices.length) setChoices(dialogue.choices);
    else onDone();
  }, [dialogue, shots, playShot, onDone]);
  useEffect(() => { if (!started.current) { started.current = true; step(); } }, [step]);
  useEffect(() => { const k = (e: KeyboardEvent) => { if ((e.code === "Space" || e.code === "Enter") && !choices.length) { e.preventDefault(); step(); } }; addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, [step, choices.length]);
  const who = line ? Object.values(CAST).find(c => c.name === line.speaker) ?? CAST.narrator : CAST.narrator;
  const bar = { position: "absolute" as const, left: 0, right: 0, height: "9vh", background: "#000" };
  return (
    <div onClick={() => { if (!choices.length) step(); }} style={{ position: "absolute", inset: 0, color: INK, font: "15px/1.55 system-ui", cursor: choices.length ? "default" : "pointer" }}>
      <div style={{ ...bar, top: 0 }} /><div style={{ ...bar, bottom: 0 }} />
      <button style={{ ...btn, position: "absolute", top: "10vh", right: 16, padding: "4px 12px", fontSize: 12, opacity: 0.8 }} onClick={e => { e.stopPropagation(); onDone(); }}>Skip</button>
      {line && (
        <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", bottom: "11vh", width: "min(820px,92vw)", background: "rgba(8,9,12,0.82)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "14px 18px", display: "flex", gap: 14, backdropFilter: "blur(6px)" }}>
          <div style={{ flex: "0 0 46px", height: 46, borderRadius: 23, background: who.colour + "33", border: `2px solid ${who.colour}`, display: "flex", alignItems: "center", justifyContent: "center", font: "600 16px system-ui", color: who.colour }}>{who.name.split(" ").map(w => w[0]).join("").slice(0, 2)}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, letterSpacing: 1, textTransform: "uppercase", color: who.colour }}>{who.name}{who.title && <span style={{ color: MUTED, textTransform: "none", letterSpacing: 0 }}>  ·  {who.title}</span>}</div>
            <div style={{ marginTop: 3 }}>{line.text}</div>
            {choices.length > 0
              ? <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10 }}>{choices.map((c, i) => <button key={i} style={{ ...btn, borderColor: AMBER }} onClick={e => { e.stopPropagation(); dialogue.choose(i); setChoices([]); step(); }}>{c}</button>)}</div>
              : <div style={{ color: "#6b717b", fontSize: 11, marginTop: 6 }}>Click or press Space</div>}
          </div>
        </div>)}
    </div>
  );
}
