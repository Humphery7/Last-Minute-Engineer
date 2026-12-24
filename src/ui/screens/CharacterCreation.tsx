/** Who are you? A name, where you studied, and what you are proudest of. Both choices colour the story that follows. */
import { useState } from "react";
import { SCHOOLS, PROJECTS } from "../../content/world";
import type { PlayerProfile } from "../../game/profile";
import { AMBER, MUTED, INK, btn, btnPrimary } from "../theme";

export default function CharacterCreation({ onBegin, onBack }: { onBegin(p: PlayerProfile): void; onBack(): void }) {
  const [name, setName] = useState(""), [school, setSchool] = useState(SCHOOLS[0].id), [project, setProject] = useState(PROJECTS[0].id);
  const pick = (on: boolean) => ({ display: "block", textAlign: "left" as const, width: "100%", padding: "9px 12px", marginBottom: 6, borderRadius: 8, cursor: "pointer", color: INK, font: "14px system-ui", background: on ? "#2a2410" : "#171a1f", border: `1px solid ${on ? AMBER : "#2c3038"}` });
  const ok = name.trim().length > 0;
  return (
    <div style={{ position: "absolute", inset: 0, background: "rgba(5,6,8,0.78)", display: "flex", alignItems: "center", justifyContent: "center", color: INK, font: "14px/1.45 system-ui", overflowY: "auto" }}>
      <div style={{ width: "min(560px,94vw)", padding: 20 }}>
        <div style={{ color: AMBER, letterSpacing: 3, fontSize: 12, textTransform: "uppercase" }}>New career</div>
        <h2 style={{ font: "600 28px Georgia, serif", margin: "4px 0 16px" }}>Who are you?</h2>
        <label style={{ display: "block", marginBottom: 14 }}>Your name
          <input value={name} onChange={e => setName(e.target.value.slice(0, 24))} placeholder="Type your name" autoFocus
            style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: 6, padding: "9px 12px", borderRadius: 8, border: "1px solid #3a3f48", background: "#171a1f", color: INK, font: "16px system-ui" }} /></label>
        <div style={{ marginBottom: 6 }}>Where did you study?</div>
        {SCHOOLS.map(s => <button key={s.id} style={pick(school === s.id)} onClick={() => setSchool(s.id)}><b>{s.label}</b><div style={{ color: MUTED, fontSize: 12 }}>{s.blurb}</div></button>)}
        <div style={{ margin: "12px 0 6px" }}>What are you proudest of?</div>
        {PROJECTS.map(s => <button key={s.id} style={pick(project === s.id)} onClick={() => setProject(s.id)}><b>{s.label}</b><div style={{ color: MUTED, fontSize: 12 }}>{s.blurb}</div></button>)}
        <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
          <button style={{ ...btnPrimary, opacity: ok ? 1 : 0.45 }} disabled={!ok} onClick={() => onBegin({ name: name.trim(), schoolId: school, projectId: project })}>Begin</button>
          <button style={btn} onClick={onBack}>Back</button>
        </div>
      </div>
    </div>
  );
}
