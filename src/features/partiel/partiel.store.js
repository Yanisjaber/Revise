import { commit, state } from "../../core/services/store.js";

// Stockage de l'onglet Partiel, dans la zone « partiel » de l'état de l'app : elle est enregistrée dans le navigateur
// ET synchronisée dans la base Supabase (table `state`, une ligne par utilisateur) dès que tu es connecté. Une ligne
// de la zone = une entrée { v, ts } (la plus récente gagne à la fusion) ; une suppression laisse une entrée { del: true }.
//   done:<id session>   -> 1                    session terminée
//   rate:<id compétence> -> 0..3                note de compétence (Maîtrise et bilan de session)
//   slot:<id>           -> { kind, date, s, e, rep, label }   créneau « je peux / je ne peux pas réviser »
//   lx:<id exercice>    -> "ok" | "redo"        exercices de Math1-bases2
const area = () => state.partiel || (state.partiel = {});
const live = (prefix) => Object.entries(area()).filter(([k, e]) => k.startsWith(prefix) && e && !e.del).map(([k, e]) => [k.slice(prefix.length), e.v]);
const put = (key, v, ts = Date.now()) => { area()[key] = { v, ts }; };
const drop = (key) => { area()[key] = { v: null, del: true, ts: Date.now() }; };
const flush = () => commit();

export const loadDone = () => Object.fromEntries(live("done:"));
export function setDone(id, on) { if (on) put("done:" + id, 1); else drop("done:" + id); flush(); }

export const loadRatings = () => Object.fromEntries(live("rate:"));
export function setRating(id, v) { if (v === null || v === undefined) drop("rate:" + id); else put("rate:" + id, v); flush(); }

export const loadLx = () => Object.fromEntries(live("lx:"));
export function setLx(id, v) { put("lx:" + id, v); flush(); }

export const loadSlots = () => live("slot:").map(([id, v]) => ({ ...v, id })).sort((a, b) => (a.date + a.s).localeCompare(b.date + b.s));
export function addSlot(slot) { const id = "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); put("slot:" + id, { ...slot }); flush(); return id; }
export function removeSlot(id) { drop("slot:" + id); flush(); }

// ── Reprise des données déjà saisies dans ce navigateur (ancienne version : stockage local seulement).
// Importées une seule fois par appareil avec une date très ancienne (ts = 1) : si la base contient déjà une version
// plus récente de la même entrée, c'est elle qui l'emporte ; sinon l'entrée locale est conservée puis envoyée à la base.
const LEGACY_FLAG = "revise.partiel.migre";
export function migrateLegacy() {
  let fait = false;
  try { fait = localStorage.getItem(LEGACY_FLAG) === "1"; } catch (e) { return 0; }
  if (fait) return 0;
  const lire = (k, def) => { try { return JSON.parse(localStorage.getItem(k) || "null") ?? def; } catch (e) { return def; } };
  let n = 0;
  const ajouter = (key, v) => { if (!(key in area())) { put(key, v, 1); n++; } };
  Object.entries(lire("revise.partiel.v1", {})).forEach(([id, v]) => { if (v && id.startsWith("r:")) ajouter("done:" + id, 1); });
  Object.entries(lire("revise.maitrise.v1", {})).forEach(([id, v]) => { if (typeof v === "number") ajouter("rate:" + id, v); });
  Object.entries(lire("revise.bases2.exos.v1", {})).forEach(([id, v]) => { if (v) ajouter("lx:" + id, v); });
  (lire("revise.planning.slots.v1", []) || []).forEach((x) => { if (x && x.id) ajouter("slot:" + x.id, { kind: x.kind, date: x.date, s: x.s, e: x.e, rep: x.rep, label: x.label || "" }); });
  try { localStorage.setItem(LEGACY_FLAG, "1"); } catch (e) {}
  if (n) flush();
  return n;
}
