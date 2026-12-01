import { CUTOFF } from "./partiel.data.js";

// Créneaux saisis à la main : « Je ne peux pas réviser » (kind "no") ou « Je peux réviser » (kind "yes").
// Si un jour a au moins un créneau « je peux », les sessions de ce jour ne vont QUE dedans.
// rep : "once" | "daily" (chaque jour jusqu'au CUTOFF, à partir de la date) | "weekly" (même jour de la semaine).
const KEY = "revise.planning.slots.v1";
export const loadSlots = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } };
const saveSlots = (a) => { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} };

export function addSlot(slot) { const a = loadSlots(); a.push({ ...slot, id: "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5) }); saveSlots(a); }
export function removeSlot(id) { saveSlots(loadSlots().filter((x) => x.id !== id)); }

const dow = (iso) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d).getDay(); };

// Créneaux qui s'appliquent à un jour donné.
export function slotsOn(iso, all = loadSlots()) {
  return all.filter((x) => {
    if (iso > CUTOFF) return false;
    if (x.rep === "daily") return iso >= x.date;
    if (x.rep === "weekly") return iso >= x.date && dow(iso) === dow(x.date);
    return x.date === iso;
  });
}
