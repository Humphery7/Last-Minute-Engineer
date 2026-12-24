/** Full-screen opening cards. Click, Space or Enter to move on; they also advance by themselves. */
import { useEffect, useState } from "react";
import { INK, MUTED } from "../theme";

export default function TitleCards({ cards, onDone }: { cards: string[][]; onDone(): void }) {
  const [i, setI] = useState(0);
  const next = () => (i + 1 < cards.length ? setI(i + 1) : onDone());
  useEffect(() => { const t = setTimeout(next, 6500); return () => clearTimeout(t); });
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.code === "Space" || e.code === "Enter") { e.preventDefault(); next(); } }; addEventListener("keydown", k); return () => removeEventListener("keydown", k); });
  return (
    <div onClick={next} style={{ position: "absolute", inset: 0, background: "#050608", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: INK }}>
      <style>{"@keyframes lmeFade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}"}</style>
      <div key={i} style={{ textAlign: "center", padding: 24 }}>
        {cards[i].map((l, n) => <div key={n} style={{ font: n === 0 ? "600 clamp(24px,4vw,44px) Georgia, serif" : "clamp(15px,2vw,20px) system-ui", color: n === 0 ? INK : MUTED, margin: "10px 0", opacity: 0, animation: `lmeFade 1.2s ease ${n * 1.4}s forwards` }}>{l}</div>)}
      </div>
      <div style={{ position: "absolute", bottom: 20, color: "#555a63", font: "12px system-ui" }}>Click or press Space</div>
    </div>
  );
}
