/** First screen. The 3D workshop orbits slowly behind it. */
import { AMBER, MUTED, INK, btn, btnPrimary } from "../theme";
export default function TitleScreen({ savedName, onNew, onContinue }: { savedName: string | null; onNew(): void; onContinue(): void }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(6,7,9,0.88) 0%, rgba(6,7,9,0.45) 55%, rgba(6,7,9,0.1) 100%)", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 8vw", color: INK, font: "14px/1.5 system-ui" }}>
      <div style={{ color: AMBER, letterSpacing: 4, fontSize: 12, textTransform: "uppercase" }}>An engineering career</div>
      <h1 style={{ font: "700 clamp(36px,6vw,72px)/1.05 Georgia, 'Times New Roman', serif", margin: "10px 0 6px" }}>The Last Minute<br />Engineer</h1>
      <div style={{ color: MUTED, marginBottom: 28 }}>Working title. Chapter 1: Foundations.</div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button style={btnPrimary} onClick={onNew}>New career</button>
        {savedName && <button style={btn} onClick={onContinue}>Continue as {savedName}</button>}
      </div>
    </div>
  );
}
