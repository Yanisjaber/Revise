import { esc } from "../../core/utils/dom.js";
import { fmtLong } from "../../core/utils/format.js";
import { MATS, MODES } from "./partiel.data.js";
import { findCours } from "./cours.registry.js";
import { loadDone, loadRun } from "./partiel.store.js";
import { buildSessions, hm } from "./planning.utils.js";
import { startRun } from "./run.js";

// Page d'une session prévue au planning : ce qu'il y a à travailler, et le bouton qui lance la session (chrono global
// affiché en haut de toutes les pages Partiel ; on le termine avec « Terminer » dans le bandeau).
export const sessionHref = (id) => `#/partiel/session/${encodeURIComponent(id)}`;

const target = (S) => {
  const base = `#/partiel/matieres/${S.m}`;
  if (S.mode === 3) return { href: base, label: "Ouvrir les évaluations blanches" };
  const sec = S.mode === 0 ? "cours" : S.mode === 1 ? "exercices" : "comprehension";
  return { href: S.cid ? `${base}/${S.cid}/${sec}` : base, label: S.mode === 0 ? "le cours" : S.mode === 1 ? "les exercices" : "les contrôles de compréhension" };
};

export function sessionPage(id) {
  const S = buildSessions().sessions.find((x) => x.id === id);
  if (!S) return { html: `<div class="crumbs"><a href="#/partiel/planning">Planning</a> › Session</div><div class="empty">Cette session n'existe plus (le planning a changé depuis). <a href="#/partiel/planning">Retour au planning</a></div>` };
  const mat = MATS[S.m], minutes = S.e - S.s, done = !!loadDone()[S.id], go = target(S), run = loadRun();
  const course = S.cid ? findCours(S.m, S.cid) : null;
  const btn = done ? `<span class="chip gr">✓ Session terminée</span> <a class="btn" href="#/partiel/realise">Voir le réalisé</a>`
    : run ? (run.sid === S.id ? `<span class="chip">● En cours — le chrono est dans le bandeau en haut</span>` : `<span class="muted">Une autre session est déjà en cours : termine-la d'abord.</span>`)
    : `<button class="btn pri" id="sess-go">▶ Démarrer la session</button>`;
  const html = `<div class="crumbs"><a href="#/partiel/planning">Planning</a> › Session</div>
    <h2 style="margin:0;color:${mat.c}">${esc(mat.nom)} — ${esc(S.topic)}</h2>
    <div class="muted">${esc(fmtLong(S.iso))} · ${hm(S.s)} – ${hm(S.e)} · ${minutes} min · ${esc(MODES[S.mode] || "révision libre")}${S.pass >= MODES.length ? ` (tour ${S.pass + 1})` : ""}</div>
    <div class="card" style="margin:18px 0;border-top:3px solid ${mat.c}">
      <p style="margin-top:0">À faire : <b>${esc(MODES[S.mode] || "réviser")}</b>${course ? ` — cours « ${esc(course.titre)} »` : ""}.</p>
      <div class="row" style="gap:10px;flex-wrap:wrap;align-items:center">${btn}</div></div>`;
  const after = () => {
    document.getElementById("sess-go")?.addEventListener("click", () => { startRun({ m: S.m, cid: S.cid, topic: S.topic, sid: S.id, mode: S.mode }); location.hash = go.href; });
  };
  return { html, after };
}
