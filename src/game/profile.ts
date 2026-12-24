/** Who the player is, and saving that between visits (browser storage; later this syncs to the server). */
export interface PlayerProfile { name: string; schoolId: string; projectId: string }
const KEY = "lme.profile.v1";
export const loadProfile = (): PlayerProfile | null => { try { const s = localStorage.getItem(KEY); return s ? (JSON.parse(s) as PlayerProfile) : null; } catch { return null; } };
export const saveProfile = (p: PlayerProfile) => { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* storage unavailable: play on without saving */ } };
