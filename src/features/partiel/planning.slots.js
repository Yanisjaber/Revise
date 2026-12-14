import { CUTOFF } from "./partiel.data.js";

// Créneaux saisis à la main : « Je ne peux pas réviser » (kind "no") ou « Je peux réviser » (kind "yes").
// Si un jour a au moins un créneau « je peux », les sessions de ce jour ne vont QUE dedans.
// rep : "once" | "daily" (chaque jour jusqu'au CUTOFF, à partir de la date) | "weekly" (même jour de la semaine).
// Stockage : voir partiel.store.js (navigateur + base Supabase).
import { toMin } from "../edt/edt.utils.js";
import { addSlot, loadDone, loadFrozen, loadSlots, removeSlot as dropSlot, unfreezeSessions } from "./partiel.store.js";
export { addSlot, loadSlots };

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

// Supprimer une zone supprime aussi les sessions (déjà figées, non terminées) qui étaient dedans et qu'aucune autre zone ne couvre.
export function removeSlot(id) {
  const slot = loadSlots().find((x) => x.id === id);
  if (!slot) { dropSlot(id); return; }
  const done = loadDone(), rest = loadSlots().filter((x) => x.id !== id);
  const inside = (f, list) => slotsOn(f.iso, list).some((x) => x.kind === "yes" && f.s >= toMin(x.s) && f.e <= toMin(x.e));
  const gone = loadFrozen().filter((f) => !done[f.id] && inside(f, [slot]) && !inside(f, rest)).map((f) => f.id);
  dropSlot(id); unfreezeSessions(gone);
}
