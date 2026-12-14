import { commit, state } from "../../core/services/store.js";

// Stockage de l'onglet Partiel, dans la zone « partiel » de l'état de l'app : elle est enregistrée dans le navigateur
// ET synchronisée dans la base Supabase (table `state`, une ligne par utilisateur) dès que tu es connecté. Une ligne
// de la zone = une entrée { v, ts } (la plus récente gagne à la fusion) ; une suppression laisse une entrée { del: true }.
//   done:<id session>   -> 1                    session terminée
//   slot:<id>           -> { kind, date, s, e, rep, label }   créneau « je peux / je ne peux pas réviser »
//   plan2:<id session>   -> { iso, s, e, m, topic, pass, mode, t, noContent }   session de planning DÉJÀ PASSÉE, figée (jamais recalculée)
//   time:<id session>   -> secondes réellement travaillées (chrono de la page session)
//   run:cur             -> { m, cid, topic, sid, mode, t0, acc, since, snap }   session de révision EN COURS (chrono global, voir run.js)
//   log:<id>            -> { m, cid, topic, sid, t0, t1, sec, did }             session TERMINÉE : durée réelle + ce qui a été fait
//   lx:<id exercice>    -> "ok" | "redo"        exercices de Math1-bases2
const area = () => state.partiel || (state.partiel = {});
const live = (prefix) => Object.entries(area()).filter(([k, e]) => k.startsWith(prefix) && e && !e.del).map(([k, e]) => [k.slice(prefix.length), e.v]);
const put = (key, v, ts = Date.now()) => { area()[key] = { v, ts }; };
const drop = (key) => { area()[key] = { v: null, del: true, ts: Date.now() }; };
const flush = () => commit();

export const loadDone = () => Object.fromEntries(live("done:"));
export function setDone(id, on) { if (on) put("done:" + id, 1); else drop("done:" + id); flush(); }

export const loadTimes = () => Object.fromEntries(live("time:"));
export function setTime(id, sec) { put("time:" + id, Math.max(0, Math.round(sec))); flush(); }

export const loadRun = () => { const e = area()["run:cur"]; return e && !e.del ? e.v : null; };
export function setRun(v) { if (v) put("run:cur", v); else drop("run:cur"); flush(); }
export const snapCours = () => Object.fromEntries(live("cours:").map(([id, v]) => [id, JSON.parse(JSON.stringify(v))]));
export const loadLogs = () => live("log:").map(([id, v]) => ({ ...v, id })).sort((a, b) => a.t0 - b.t0);
export function addLog(v) { const id = "l" + Date.now().toString(36); put("log:" + id, v); flush(); return id; }
export function removeLog(id) { drop("log:" + id); flush(); }

export const loadFrozen = () => live("plan2:").map(([id, v]) => ({ ...v, id })).sort((a, b) => (a.iso + String(a.s).padStart(4, "0")).localeCompare(b.iso + String(b.s).padStart(4, "0")));
export function freezeSessions(list) { let n = 0; list.forEach((x) => { const k = "plan2:" + x.id; if (!(k in area())) { const { id, ...rest } = x; put(k, rest); n++; } }); if (n) flush(); return n; }

export function unfreezeSessions(ids) { ids.forEach((id) => drop("plan2:" + id)); if (ids.length) flush(); }

export const loadLx = () => Object.fromEntries(live("lx:"));
export function setLx(id, v) { put("lx:" + id, v); flush(); }

export const loadSlots = () => live("slot:").map(([id, v]) => ({ ...v, id })).sort((a, b) => (a.date + a.s).localeCompare(b.date + b.s));
export function addSlot(slot) { const id = "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); put("slot:" + id, { ...slot }); flush(); return id; }
export function removeSlot(id) { drop("slot:" + id); flush(); }

// ── Remise à zéro unique (demande de Yanis, 2026-12-14) : toutes les sessions de révision existantes (figées, anciennes
// ou cochées « faites ») sont supprimées, puisqu'aucune n'avait été faite. Le drapeau empêche de recommencer ensuite.
export function resetSessionsOnce() {
  const FLAG = "flag:reset-sessions-1";
  if (FLAG in area()) return 0;
  let n = 0;
  Object.keys(area()).forEach((k) => { if ((k.startsWith("plan:") || k.startsWith("plan2:") || k.startsWith("done:") || k.startsWith("time:")) && !area()[k].del) { drop(k); n++; } });
  put(FLAG, 1); flush();
  return n;
}

// ── Reprise des données déjà saisies dans ce navigateur (ancienne version : stockage local seulement).
// Les anciennes clés ne sont jamais effacées ; à chaque chargement on importe seulement ce qui MANQUE dans la zone
// (clé absente, même pas sous forme de suppression), avec une date très ancienne (ts = 1) : si la base contient déjà
// une version plus récente de la même entrée, c'est elle qui l'emporte. Pas de drapeau « déjà fait » : une reprise
// notée faite alors que le navigateur n'avait pas conservé le résultat (ancien fichier en cache) ne perd plus rien.
export function migrateLegacy() {
  const lire = (k, def) => { try { return JSON.parse(localStorage.getItem(k) || "null") ?? def; } catch (e) { return def; } };
  let n = 0;
  const ajouter = (key, v) => { if (!(key in area())) { put(key, v, 1); n++; } };
  Object.entries(lire("revise.partiel.v1", {})).forEach(([id, v]) => { if (v && id.startsWith("r:")) ajouter("done:" + id, 1); });
  Object.entries(lire("revise.bases2.exos.v1", {})).forEach(([id, v]) => { if (v) ajouter("lx:" + id, v); });
  (lire("revise.planning.slots.v1", []) || []).forEach((x) => { if (x && x.id) ajouter("slot:" + x.id, { kind: x.kind, date: x.date, s: x.s, e: x.e, rep: x.rep, label: x.label || "" }); });
  if (n) flush();
  return n;
}

// ── Onglet « Matières » (cours refaits par thème) ──
//   cours:<id cours>    -> { reads, a: {question: [r1,r2,r3]}, ex: {exercice: 0|1|2} }   progression d'un cours (voir cours.logic.js)
//   eval:<matière>:<n>  -> { note: 0..20 }                                               note d'une évaluation blanche (saisie à la main)
export const loadCoursState = (id) => { const e = area()["cours:" + id]; return e && !e.del && e.v ? e.v : null; };
export function saveCoursState(id, st) { put("cours:" + id, st); flush(); }
export const loadEvalNote = (m, n) => { const e = area()[`eval:${m}:${n}`]; return e && !e.del && e.v ? e.v.note : null; };
export function setEvalNote(m, n, note) { if (note === null || note === undefined) drop(`eval:${m}:${n}`); else put(`eval:${m}:${n}`, { note }); flush(); }
