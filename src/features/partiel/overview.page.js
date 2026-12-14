import { ring } from "../../core/components/ring.js";
import { esc } from "../../core/utils/dom.js";
import { daysUntil, fmtLong } from "../../core/utils/format.js";
import { MATS, QUESTIONS } from "./partiel.data.js";
import { buildSessions, deadlineOf } from "./planning.utils.js";
import { loadCoursState, loadDone, loadEvalNote } from "./partiel.store.js";
import { COURS, loadCours } from "./cours.registry.js";
import * as L from "./cours.logic.js";
import { sessionHref } from "./session.page.js";

// Vue d'ensemble : un tableau de bord construit à partir de TON travail dans l'onglet Matières
// (lectures, contrôles de compréhension, exercices, évaluations blanches), des échéances du calendrier
// et des sessions du planning. Rien ici ne se note à la main : tout vient de ce que tu fais dans les cours.
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fd = new Intl.DateTimeFormat("fr-FR", { weekday: "short", day: "numeric", month: "short" });
const fh = (n) => String(n).replace(".", ",");
const when = (d) => { const n = daysUntil(d); return n === 0 ? "aujourd'hui" : n === 1 ? "demain" : n < 0 ? "passé" : `dans ${n} jours`; };
const tone = (n) => (n <= 2 ? "ko" : n <= 6 ? "wa" : "gr");
const bar = (v, c) => `<div class="bar" style="margin-top:4px"><i style="width:${Math.max(0, Math.min(100, v))}%;${c ? `background:${c}` : ""}"></i></div>`;
const chipScore = (v) => (v === null || v === undefined ? `<span class="chip gr">—</span>` : `<span class="chip ${v >= 80 ? "ok" : v >= 50 ? "wa" : "ko"}">${v}/100</span>`);
const coursHref = (m, id) => `#/partiel/matieres/${m}/${id}`;
const stateOf = (id) => ({ ...L.newState(), ...(loadCoursState(id) || {}) });
const avg = (a) => { const v = a.filter((x) => x !== null && x !== undefined); return v.length ? Math.round(v.reduce((s, x) => s + x, 0) / v.length) : null; };

// Avancement d'un cours : moyenne de trois parts (lectures faites, compréhension, exercices), chacune sur 100.
const courseProgress = (course, st) => Math.round((100 * ((Math.min(st.reads, L.MAX_READS) / L.MAX_READS) + (L.comprehension(course, st) ?? 0) / 100 + (L.exerciseScore(course, st) ?? 0) / 100)) / 3);

// Avancement d'une matière : charge ses cours (contenu en base ou dans le dépôt) et agrège.
async function progressOf(m) {
  const rows = [];
  for (const x of COURS[m]) {
    if (!x.load) { rows.push({ x, finished: false, prog: 0, comp: null, ex: null, started: false }); continue; }
    const course = await loadCours(m, x.id), st = stateOf(x.id);
    rows.push({ x, finished: L.courseFinished(course, st), prog: courseProgress(course, st), comp: L.comprehension(course, st), ex: L.exerciseScore(course, st), started: st.reads > 0 || Object.keys(st.a).length > 0 || Object.keys(st.ex).length > 0 });
  }
  const finished = rows.filter((r) => r.finished).length, started = rows.filter((r) => r.started && !r.finished).length;
  return { rows, finished, started, n: rows.length, pct: Math.round(rows.reduce((a, r) => a + r.prog, 0) / rows.length), comp: avg(rows.map((r) => r.comp)), ex: avg(rows.map((r) => r.ex)), next: rows.find((r) => !r.finished) || null, evals: [1, 2, 3].map((n) => loadEvalNote(m, n)) };
}

export function controlCenter() {
  const now = new Date(), today = iso(now), nowMin = now.getHours() * 60 + now.getMinutes();
  const st = loadDone(), { sessions } = buildSessions();
  const isDone = (s) => !!st[s.id];
  const isPast = (s) => s.iso < today || (s.iso === today && s.e <= nowMin);
  const next = sessions.find((s) => !isDone(s) && !isPast(s));
  const exams = Object.keys(MATS).map((m) => ({ m, d: deadlineOf(m) })).filter((x) => x.d && daysUntil(x.d) >= 0).sort((a, b) => a.d.localeCompare(b.d));
  const nextExam = exams[0];
  const order = [...exams.map((x) => x.m), ...Object.keys(MATS).filter((m) => !exams.some((x) => x.m === m))]; // contrôles à venir d'abord, par date

  // ── 1. Bandeau : prochain contrôle (l'avancement de sa matière est rempli après chargement)
  const hero = `<div class="card" style="display:flex;gap:22px;align-items:center;flex-wrap:wrap;border-left:4px solid ${nextExam ? MATS[nextExam.m].c : "var(--line)"}">
    <div id="ov-hero-ring" style="min-width:96px"></div>
    <div style="flex:1;min-width:240px"><div class="muted tiny">Prochain contrôle</div>
      <div style="font-weight:800;font-size:1.35rem;margin:2px 0">${nextExam ? `${esc(MATS[nextExam.m].nom)} <span class="chip ${tone(daysUntil(nextExam.d))}">${when(nextExam.d)}</span>` : "Plus de contrôle avant le 5 janvier"}</div>
      <div class="muted">${nextExam ? esc(fmtLong(nextExam.d)) : ""}<span id="ov-hero-sub"></span></div></div>
    <div id="ov-hero-cta"></div></div>`;

  // ── 2. Cartes par matière (squelette, rempli après chargement des cours)
  const card = (m) => {
    const c = MATS[m].c, ex = exams.find((x) => x.m === m);
    return `<div class="card" style="border-top:3px solid ${c};${ex ? "" : "opacity:.75"}" id="ov-${m}">
      <div class="row" style="gap:12px;align-items:center"><div class="ov-ring" style="min-width:72px"></div><div style="flex:1;min-width:0"><b style="color:${c}">${esc(MATS[m].nom)}</b>
        <div class="tiny muted">${ex ? `${esc(fd.format(new Date(ex.d + "T00:00")).replace(".", ""))} · <span class="chip ${tone(daysUntil(ex.d))}">${when(ex.d)}</span>` : "contrôle passé ou après le 5 janvier"}</div></div></div>
      <div class="ov-body tiny muted" style="margin-top:12px">Chargement…</div></div>`;
  };

  const html = `${hero}
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;margin-top:12px">${order.map(card).join("")}</div>
    <details class="card" style="margin-top:16px"><summary style="cursor:pointer"><b>À surveiller</b> <span class="muted tiny">· hors de ton contrôle</span></summary><ul style="margin:10px 0 0;padding-left:18px;display:grid;gap:6px">${QUESTIONS.map((q) => `<li>${esc(q)}</li>`).join("")}</ul></details>`;

  const after = async () => {
    const res = {};
    for (const m of order) {
      try { res[m] = await progressOf(m); } catch (e) { continue; }
      const root = document.querySelector(`#ov-${m}`); if (!root) continue;
      const r = res[m], c = MATS[m].c;
      root.querySelector(".ov-ring").innerHTML = ring(r.pct, c);
      const evalsTxt = r.evals.map((n, i) => `<span class="chip ${n === null ? "gr" : n >= 14 ? "ok" : n >= 10 ? "wa" : "ko"}">Éval ${i + 1} ${n === null ? "—" : n + "/20"}</span>`).join(" ");
      const body = root.querySelector(".ov-body");
      body.className = "ov-body tiny"; body.style.marginTop = "12px";
      body.innerHTML = `<div class="row" style="justify-content:space-between"><span>Cours finis</span><b>${r.finished}/${r.n}${r.started ? ` <span class="muted" style="font-weight:400">· ${r.started} en cours</span>` : ""}</b></div>${bar((100 * r.finished) / r.n, c)}
        <div class="row" style="justify-content:space-between;margin-top:10px"><span>Compréhension (moyenne)</span>${chipScore(r.comp)}</div>
        <div class="row" style="justify-content:space-between;margin-top:6px"><span>Exercices (moyenne)</span>${chipScore(r.ex)}</div>
        <div class="row" style="gap:6px;margin-top:10px;flex-wrap:wrap">${evalsTxt}</div>
        <div class="row" style="gap:6px;margin-top:12px;flex-wrap:wrap">${r.next ? `<a class="btn sm pri" href="${coursHref(m, r.next.x.id)}">${r.started || r.finished ? "Continuer" : "Commencer"} : ${esc(r.next.x.titre)}</a>` : `<span class="chip ok">Tous les cours sont finis</span>`}<a class="btn sm" href="#/partiel/matieres/${m}">Matière</a></div>`;
    }
    // Bandeau : avancement de la matière du prochain contrôle
    const hm0 = nextExam && res[nextExam.m];
    if (hm0) {
      document.querySelector("#ov-hero-ring").innerHTML = ring(hm0.pct, MATS[nextExam.m].c);
      document.querySelector("#ov-hero-sub").textContent = ` · Avancement : ${hm0.pct} % (${hm0.finished}/${hm0.n} cours finis)`;
      if (hm0.next) document.querySelector("#ov-hero-cta").innerHTML = `<a class="btn pri" href="${coursHref(nextExam.m, hm0.next.x.id)}">Continuer le cours →</a>`;
    } else if (next) document.querySelector("#ov-hero-cta").innerHTML = `<a class="btn pri" href="${sessionHref(next.id)}">Prochaine session →</a>`;
  };
  return { html, after };
}
