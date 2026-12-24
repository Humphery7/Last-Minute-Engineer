/** Shapes of authored content. Pure types: no logic, no imports. Every layer may depend on this file. */
export type V3 = [number, number, number];
/** A camera move: position and look-at both slide from one point to another over `seconds`. */
export interface Shot { from: V3; to: V3; lookFrom: V3; lookTo: V3; seconds: number; fov?: number }
/** Where and how a character stands in the workshop. yaw is radians; PI faces the entrance. */
export interface Stand { pos: V3; yaw: number }
/** `model` is a glTF file under public/. Characters without one appear as portraits only. */
export interface Character { id: string; name: string; title: string; colour: string; model?: string; stand?: Stand }
export interface Choice { id: string; label: string; blurb: string }
