/** The fictional world: the company, the people in it, and the choices offered when you create your character. Data only. */
import type { Character, Choice } from "./schema";

export const COMPANY = {
  name: "Meridian Instruments",
  division: "Test & Repair",
  address: "Unit 4, Foundry Road Industrial Estate",
  business: "designs, builds and repairs test and measurement equipment",
};

export const CAST: Record<string, Character> = {
  narrator: { id: "narrator", name: "Narrator", title: "", colour: "#aab0b9" },
  funmi: { id: "funmi", name: "Funmi Bello", title: "Senior Engineer, Test & Repair", colour: "#e0a81a", model: "/models/characters/funmi.glb", stand: { pos: [-0.75, 0, -0.5], yaw: Math.PI } },
  kelechi: { id: "kelechi", name: "Kelechi Obi", title: "Senior Technician", colour: "#6fb7d9", model: "/models/characters/ch33.glb", stand: { pos: [0.75, 0, -0.3], yaw: Math.PI } },
};

export const SCHOOLS: Choice[] = [
  { id: "northgate", label: "Northgate Institute of Technology", blurb: "Known for hands-on labs and a long list of employers." },
  { id: "harbour", label: "Harbour City University", blurb: "Strong on theory. Weaker on equipment." },
  { id: "eastfield", label: "Eastfield Polytechnic", blurb: "Small, practical, and short of everything." },
];

/** Your proudest project hints at which specialisation you may drift towards in chapter 2. */
export const PROJECTS: Choice[] = [
  { id: "motor", label: "A motor speed controller", blurb: "Your final-year project. Leans towards control systems." },
  { id: "radio", label: "A hand-built FM radio receiver", blurb: "Built in your second year. Leans towards communications." },
  { id: "solar", label: "A solar charge controller", blurb: "You installed it for a neighbour. Leans towards power." },
];
