/** Pop-ups over the bench: choosing a replacement part, and the "it overheated" notice. */
import { useState } from "react";
import { PARTS, FitPart } from "../../content/chapter1/mission1.circuit";
import { AMBER, MUTED, btn, card, overlay } from "../theme";

export function PartModal({ onFit, onCancel }: { onFit(p: FitPart): void; onCancel(): void }) {
  const [pick, setPick] = useState<FitPart>("1N5819");
  return (
    <div style={overlay}><div style={card}>
      <div style={{ color: AMBER, fontSize: 12, textTransform: "uppercase", letterSpacing: 1 }}>Replace D1</div>
      <div style={{ color: MUTED, margin: "4px 0 10px" }}>Power is isolated. Choose a part from stores. The datasheet tab on your laptop lists the ratings.</div>
      {(Object.keys(PARTS) as FitPart[]).map(k => <label key={k} style={{ display: "block", padding: "5px 0", cursor: "pointer" }}><input type="radio" name="part" checked={pick === k} onChange={() => setPick(k)} /> <b>{PARTS[k].name}</b><div style={{ color: MUTED, marginLeft: 22, fontSize: 12 }}>{PARTS[k].blurb}</div></label>)}
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}><button style={btn} onClick={() => onFit(pick)}>Solder it in</button><button style={btn} onClick={onCancel}>Cancel</button></div>
    </div></div>
  );
}

export function FailModal({ reason, onReview }: { reason: string | null; onReview(): void }) {
  return (
    <div style={overlay}><div style={{ ...card, borderColor: "#ff8a80" }}>
      <div style={{ color: "#ff8a80", fontWeight: 600 }}>The replacement overheated</div><p>{reason}. Smoke is rising from the board.</p>
      <button style={btn} onClick={onReview}>Open the incident review</button>
    </div></div>
  );
}
