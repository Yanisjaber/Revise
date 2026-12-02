import { D } from "../../core/services/app-data.js";
import { edtOf, toMin } from "../edt/edt.utils.js";
import { freezeSessions, loadDone, loadFrozen } from "./partiel.store.js";
import { CUTOFF, FIRST_DAY, MODES, START_DAY, PROGRAMMES, SAVOIRS, TOPIC_SEANCES, WORKLOAD } from "./partiel.data.js";
import { BASES2 } from "./bases2.content.js";
import { slotsOn } from "./planning.slots.js";

// Génère TOUTES les sessions de révision : on remplit chaque jour, de 8h15 à 22h, dans les trous de
// l'emploi du temps (jamais sur un cours, marge de 15 min), hors pause repas, hors contrôles, hors
// créneaux « je ne peux pas » (et seulement dans les « je peux » quand il y en a).
// Sessions de 1h30 en général, jusqu'à 2h si besoin, 15 min de pause entre deux, plus courtes si le trou est petit.
// La matière de chaque session est choisie par tourniquet pondéré par la charge de travail (WORKLOAD, nombre de séances au programme) ; une matière n'est plus révisée après son contrôle. Rien ici ne dépend de tes notes
// de maîtrise ni de tes cases cochées : le planning reste identique tant que l'EDT et tes créneaux ne changent pas.
export const DAY_START = 8 * 60 + 15, DAY_END = 22 * 60;
export const LUNCH = [12 * 60, 13 * 60 + 30]; // pause repas, tous les jours : 12h-13h30
const MARGIN = 15, BREAK = 15, MIN_SESSION = 30, PREFERRED = 90, MAX_SESSION = 120;
const MAX_DAY_MIN = 13 * 60; // plafond de révision par jour : 13 h = pratiquement toute la plage 8h15-22h (hors repas et pauses), les soirs sont remplis (on garde les premières sessions si jamais le plafond est atteint)

export const hm = (min) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
const addDays = (iso, n) => { const [y, m, d] = iso.split("-").map(Number); const t = new Date(y, m - 1, d + n); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`; };
const diffDays = (a, b) => Math.round((new Date(b + "T00:00") - new Date(a + "T00:00")) / 864e5);

// Créneaux occupés d'un jour : [début, fin] en minutes. Un cours annulé libère son créneau.
export function busyOf(iso, events = edtOf(iso)) {
  const out = [];
  for (const e of events) if (!e.cancelled && e.s && e.e) out.push([toMin(e.s) - MARGIN, toMin(e.e) + MARGIN]);
  const mine = slotsOn(iso);
  for (const x of mine) if (x.kind === "no") out.push([toMin(x.s), toMin(x.e)]);
  const yes = mine.filter((x) => x.kind === "yes").map((x) => [toMin(x.s), toMin(x.e)]).sort((a, b) => a[0] - b[0]);
  if (yes.length) { let cur = 0; for (const [ys, ye] of yes) { if (ys > cur) out.push([cur, ys]); cur = Math.max(cur, ye); } out.push([cur, 24 * 60]); }
  out.push(LUNCH);
  return out.sort((a, b) => a[0] - b[0]);
}

export function freeWindows(iso, events, dayEnd = DAY_END) {
  const wins = []; let cur = DAY_START;
  for (const [s, e] of busyOf(iso, events)) {
    if (s > cur) wins.push([cur, Math.min(s, dayEnd)]);
    cur = Math.max(cur, e);
  }
  if (cur < dayEnd) wins.push([cur, dayEnd]);
  return wins.filter(([s, e]) => e - s >= MIN_SESSION);
}

// Découpe un trou en sessions : 1h30 de préférence, jusqu'à 2h si ça évite de couper un trou en deux
// morceaux courts, moins si le trou est petit ; 15 min de pause entre deux sessions.
// On teste 1, 2, 3… sessions et on garde la découpe la plus proche de 1h30 (dépasser 1h30 coûte un peu plus cher que raccourcir).
export function blocksOf([ws, we]) {
  const L = we - ws;
  if (L < MIN_SESSION) return [];
  let best = null;
  for (let n = 1; n <= 12; n++) {
    const size = Math.floor((L - (n - 1) * BREAK) / n / 5) * 5;
    if (size < MIN_SESSION || size > MAX_SESSION) continue;
    const cost = size <= PREFERRED ? PREFERRED - size : (size - PREFERRED) * 1.5;
    if (!best || cost < best.cost) best = { n, size, cost };
  }
  if (!best) return [];
  const out = []; let t = ws;
  for (let i = 0; i < best.n; i++) { out.push([t, t + best.size]); t += best.size + BREAK; }
  return out;
}

const FALLBACK_DEADLINE = { bas: "2026-12-07", sn: "2026-12-07", bases2: "2026-12-09", calc1: "2026-12-14", algo1: "2026-12-17" };

// Créneaux de l'EDT marqués « contrôle continu » (case CC du créneau) pour une matière : ce sont les vrais horaires.
const ccSlots = (m) => (D.edt?.events || []).filter((e) => e.cc && !e.cancelled && e.m === m && e.d >= "2026-12-01" && e.d <= CUTOFF);

// Jour du contrôle : calendrier de l'app + créneaux CC de l'EDT ; le plus tôt l'emporte.
export function deadlineOf(m) {
  const ds = (D.cal?.evenements || []).filter((e) => e.matiere === m && e.date >= "2026-12-01" && e.date <= CUTOFF).map((e) => e.date);
  ccSlots(m).forEach((e) => ds.push(e.d));
  return ds.length ? ds.sort()[0] : FALLBACK_DEADLINE[m];
}
// Thèmes à tourner pour chaque matière : groupes de SAVOIRS, sinon le programme (ex. Math1-bases2).
const topicsOf = (m) => {
  const g = SAVOIRS[m] || [];
  if (g.length >= 4) return g.map((x) => x.g.replace(/\s*\([^)]*\)\s*$/, "")); // assez de groupes : un thème par groupe
  if (g.length) return g.flatMap((x) => x.items); // peu de groupes (ex. Sciences du numérique) : un thème par point
  return PROGRAMMES[m].contenu;
};

const dayBefore = (iso, n = 1) => addDays(iso, -n);
// Le thème a-t-il au moins une séance rédigée dans l'app ? (sinon la session n'a pas de cours à afficher)
const hasContent = (m, topic) => m === "bases2" ? !!BASES2.cours[topic] : (TOPIC_SEANCES[`${m}:${topic}`] || []).some((sid) => { const x = D.content?.[m]?.seances?.find((q) => q.id === sid); return !!(x && x.contenu && x.contenu.replace(/<[^>]+>/g, "").trim()); });

// Répartition « intelligente » :
//  - on fabrique d'abord TOUS les trous (sessions) de la période, puis on décide quelle matière va dans chacun ;
//  - chaque matière a un besoin en heures proportionnel à son contenu (WORKLOAD) ;
//  - à chaque trou on prend la matière dont le besoin restant pèse le plus sur le temps qu'il lui reste avant son
//    contrôle (besoin restant / temps disponible restant) : elle monte donc en puissance à l'approche du contrôle ;
//  - le jour du contrôle d'une matière : AUCUNE révision de cette matière ; après : plus du tout ;
//  - la veille on ne fait que QCM + cartes, l'avant-veille des exercices (pas de nouveau cours) ;
//  - pas deux sessions d'affilée de la même matière, 3 au plus par jour et par matière ;
//  - quand tous les besoins sont couverts, le temps restant se partage selon le contenu.
export function buildSessions(getEvents = edtOf) {
  const mats = Object.keys(PROGRAMMES);
  const dl = Object.fromEntries(mats.map((m) => [m, deadlineOf(m)]));
  const examDays = new Set(Object.values(dl));
  const earlyCC = (iso2) => mats.some((m) => ccSlots(m).some((e) => e.d === iso2 && toMin(e.s) < 10 * 60));
  const dayEndOf = (iso2) => { const nx = addDays(iso2, 1); return earlyCC(nx) ? 21 * 60 : examDays.has(nx) ? 21 * 60 + 30 : DAY_END; }; // veille de contrôle : on se couche plus tôt
  // Le passé n'est JAMAIS recalculé : une session dont l'heure de fin est passée est figée dans la base (zone « partiel »,
  // clés plan:*) et ne bouge plus quand une date ou l'EDT change. On génère seulement APRÈS la dernière session figée ;
  // les sessions figées servent de point de départ (heures faites, thème atteint, sessions du jour déjà placées).
  const now = new Date(), pad = (n) => String(n).padStart(2, "0");
  const todayIso = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`, nowMin = now.getHours() * 60 + now.getMinutes();
  const isPast = (x) => x.iso < todayIso || (x.iso === todayIso && x.e <= nowMin);
  const frozen = loadFrozen();
  const frozenIds = new Set(frozen.map((x) => x.id));
  const last = frozen.reduce((a, x) => (!a || x.iso > a.iso || (x.iso === a.iso && x.e > a.e) ? x : a), null);
  const frozenMin = {}; frozen.forEach((x) => { frozenMin[x.iso] = (frozenMin[x.iso] || 0) + (x.e - x.s); });
  const blocks = [];
  for (let iso = last && last.iso > FIRST_DAY ? last.iso : FIRST_DAY; iso <= CUTOFF; iso = addDays(iso, 1)) {
    let total = frozenMin[iso] || 0;
    for (const win of freeWindows(iso, getEvents(iso), dayEndOf(iso))) for (const [s, e] of blocksOf(win)) { if (last && iso === last.iso && s < last.e) continue; if (total + (e - s) > MAX_DAY_MIN) continue; total += e - s; blocks.push({ iso, s, e, len: e - s }); }
  }
  const can = (m, b) => b.iso >= (START_DAY[m] || FIRST_DAY) && b.iso < dl[m];
  const avail = Object.fromEntries(mats.map((m) => { const a = new Array(blocks.length + 1).fill(0); for (let i = blocks.length - 1; i >= 0; i--) a[i] = a[i + 1] + (can(m, blocks[i]) ? blocks[i].len : 0); return [m, a]; }));
  // Nombre de trous encore utilisables par matière (pour garantir qu'on voit chaque thème au moins une fois).
  const nBlocks = Object.fromEntries(mats.map((m) => { const a = new Array(blocks.length + 1).fill(0); for (let i = blocks.length - 1; i >= 0; i--) a[i] = a[i + 1] + (can(m, blocks[i]) ? 1 : 0); return [m, a]; }));
  const totW = mats.reduce((a, m) => a + WORKLOAD[m], 0);
  // Besoin en minutes de chaque matière = H x charge de travail, avec H le plus grand possible QUI RESTE FAISABLE :
  // pour chaque date de contrôle D, le besoin total des matières qui passent au plus tard à D doit tenir dans les
  // sessions disponibles avant D. (Sinon la matière au contrôle le plus tardif se fait manger par les autres.)
  const dates = [...new Set(mats.map((m) => dl[m]))];
  const H = Math.min(...dates.map((D2) => {
    const group = mats.filter((m) => dl[m] <= D2), w = group.reduce((a, m) => a + WORKLOAD[m], 0);
    const capD = blocks.filter((b) => b.iso < D2 && group.some((m) => can(m, b))).reduce((a, b) => a + b.len, 0);
    return capD / w;
  }));
  // Plancher : assez de temps pour voir CHAQUE thème au moins une fois (une session par thème) avant le contrôle.
  const need = Object.fromEntries(mats.map((m) => [m, Math.min(Math.max(H * WORKLOAD[m], topicsOf(m).length * 90), avail[m][0])]));
  const done = Object.fromEntries(mats.map((m) => [m, 0])), cursor = Object.fromEntries(mats.map((m) => [m, 0]));
  // Seules les sessions réellement terminées (case « Terminer la session ») comptent comme faites : une session passée mais ratée reste à rattraper (même thème, même besoin).
  const doneIds = loadDone();
  frozen.forEach((x) => { if (doneIds[x.id] && done[x.m] !== undefined) { done[x.m] += x.e - x.s; cursor[x.m]++; } });
  const sessions = [...frozen]; let prev = null, day = null, perDay = {};
  blocks.forEach((b, i) => {
    if (b.iso !== day) { day = b.iso; perDay = {}; prev = null; }
    const cand = mats.filter((m) => can(m, b));
    if (!cand.length) return;
    const score = (m) => {
      const rem = Math.max(0, need[m] - done[m]);
      let v = rem > 0 ? rem / Math.max(30, avail[m][i]) : (0.02 * WORKLOAD[m]) / totW; // besoin couvert : simple part du contenu
      const unseen = topicsOf(m).length - Math.min(cursor[m], topicsOf(m).length); // thèmes pas encore vus au moins une fois
      if (unseen > 0) v = Math.max(v, (4 * unseen) / Math.max(1, nBlocks[m][i]));        // de plus en plus urgent quand il reste peu de trous
      if (m === prev) v -= 0.2;
      if ((perDay[m] || 0) >= 3) v -= 0.6;
      return v;
    };
    const pick = cand.reduce((best, m) => (score(m) > score(best) ? m : best), cand[0]);
    done[pick] += b.len; perDay[pick] = (perDay[pick] || 0) + 1; prev = pick;
    const topics = topicsOf(pick), n = cursor[pick]++, pass = Math.floor(n / topics.length);
    const natural = Math.min(pass, MODES.length - 1);
    const mode = pass === 0 ? natural : b.iso === dayBefore(dl[pick]) ? 2 : b.iso === dayBefore(dl[pick], 2) ? 1 : natural; // veille : QCM + cartes ; avant-veille : exercices (jamais sur un thème pas encore relu)
    const label = pass < MODES.length || mode !== natural ? MODES[mode] : `révision libre (tour ${pass + 1})`;
    sessions.push({ id: `r:${b.iso}:${hm(b.s)}:${pick}`, noContent: !hasContent(pick, topics[n % topics.length]), iso: b.iso, s: b.s, e: b.e, m: pick, topic: topics[n % topics.length], pass, mode, t: `${topics[n % topics.length]} — ${label}` });
  });
  freezeSessions(sessions.filter((x) => !frozenIds.has(x.id) && isPast(x)));
  return { sessions, left: [] };
}
