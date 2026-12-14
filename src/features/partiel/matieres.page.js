import { esc } from "../../core/utils/dom.js";
import { renderMath } from "../../core/utils/math.js";
import { MATS } from "./partiel.data.js";
import { COURS, findCours, loadCours, loadEvals } from "./cours.registry.js";
import * as L from "./cours.logic.js";
import { loadCoursState, saveCoursState, loadEvalNote, setEvalNote } from "./partiel.store.js";

// Onglet « Matières » : chaque matière est découpée en cours (calc1 5, bases2 3, algo1 4, bas 5, sn 7).
// Un cours = 1) le cours (avec « savoir faire »), 2) trois contrôles de compréhension, 3) s'exercer (un exemple
// rédigé puis des exercices notés). Quand tous les cours d'une matière sont finis : 3 évaluations blanches de 1h30.
export const coursHref = (m, id, sec = "") => `#/partiel/matieres/${m}/${id}${sec ? "/" + sec : ""}`;
const stateOf = (id) => ({ ...L.newState(), ...(loadCoursState(id) || {}) });
const pill = (txt, cls = "") => `<span class="chip ${cls}">${txt}</span>`;
const scoreChip = (v, label) => (v === null || v === undefined ? pill(`${label} —`, "gr") : pill(`${label} ${v}/100`, v >= 80 ? "ok" : v >= 50 ? "wa" : "ko"));

// Statut d'un cours pour les listes (ne charge pas le contenu : seulement l'état enregistré).
const summary = (id) => { const st = stateOf(id); return { st, reads: st.reads, answered: Object.keys(st.a).length, exAnswered: Object.keys(st.ex).length }; };

// ── Liste des matières ──
export function matieresPage() {
  const cards = Object.keys(COURS).map((m) => {
    const c = MATS[m].c, list = COURS[m], ready = list.filter((x) => x.load).length;
    const fait = list.filter((x) => Object.keys(stateOf(x.id).ex).length > 0).length;
    return `<a class="card" href="#/partiel/matieres/${m}" style="border-top:3px solid ${c};text-decoration:none;color:inherit;display:block">
      <b style="color:${c}">${esc(MATS[m].nom)}</b>
      <div class="muted" style="margin-top:8px">${list.length} cours · ${ready} rédigé${ready > 1 ? "s" : ""}</div>
      <div class="small" style="margin-top:6px">${fait ? `${fait} cours commencé${fait > 1 ? "s" : ""} côté exercices` : "Pas encore commencé"}</div></a>`;
  });
  return { html: `<p class="muted">Chaque matière est découpée en cours. Un cours = le cours, 3 contrôles de compréhension, puis des exercices. À la fin de la matière : 3 évaluations blanches de 1h30.</p><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(230px,1fr))">${cards.join("")}</div>` };
}

// ── Une matière : ses cours et ses évaluations ──
export function matierePage(m) {
  if (!COURS[m]) return { html: `<p>Matière inconnue. <a href="#/partiel/matieres">Retour</a></p>` };
  const c = MATS[m].c;
  const rows = COURS[m].map((x, i) => {
    const { st } = summary(x.id);
    if (!x.load) return `<div class="card" style="opacity:.6"><b>${i + 1}. ${esc(x.titre)}</b> ${pill("à venir", "gr")}</div>`;
    return `<a class="card" href="${coursHref(m, x.id)}" style="text-decoration:none;color:inherit;display:block;margin-bottom:10px">
      <div class="row" style="justify-content:space-between"><b>${i + 1}. ${esc(x.titre)}</b>${pill(`lecture ${st.reads}/${L.MAX_READS}`, st.reads ? "" : "gr")}</div>
      <div class="row" style="margin-top:8px" id="st-${x.id}" data-cid="${x.id}"></div></a>`;
  });
  return {
    html: `<p><a href="#/partiel/matieres">← Matières</a></p><h2 style="color:${c}">${esc(MATS[m].nom)}</h2>
      <div class="grid">${rows.join("")}</div><h3 style="margin-top:24px">Évaluations blanches (1h30)</h3><div id="evals-box" class="muted">Chargement…</div>`,
    after: async () => {
      let allDone = true;
      for (const x of COURS[m]) {
        const el = document.getElementById("st-" + x.id);
        if (!x.load) { allDone = false; continue; }
        const course = await loadCours(m, x.id), st = stateOf(x.id);
        if (!L.courseFinished(course, st)) allDone = false;
        if (el) el.innerHTML = scoreChip(L.comprehension(course, st), "Compréhension") + scoreChip(L.exerciseScore(course, st), "Exercices");
      }
      const box = document.getElementById("evals-box"); if (!box) return;
      const evals = await loadEvals(m);
      const cards = Array.from({ length: Math.max(3, (evals && evals.length) || 0) }, (_, i) => i + 1).map((n) => {
        const note = loadEvalNote(m, n), ev = evals && evals[n - 1];
        const state = !evals ? ["à venir", "gr"] : !allDone ? ["verrouillée", "gr"] : note !== null ? [`${note}/20`, note >= 14 ? "ok" : note >= 10 ? "wa" : "ko"] : ["disponible", ""];
        const ok = evals && allDone;
        return `<${ok ? `a href="#/partiel/matieres/${m}/eval/${n}"` : "div"} class="card" style="${ok ? "text-decoration:none;color:inherit;" : "opacity:.6;"}display:block"><b>Évaluation ${n}</b> ${pill(state[0], state[1])}<div class="small muted" style="margin-top:6px">${ev ? esc(ev.titre) : "1h30, sans correction"}</div></${ok ? "a" : "div"}>`;
      });
      box.className = ""; box.innerHTML = `${allDone ? "" : `<p class="small muted">Elles se débloquent quand chaque cours de la matière a au moins 60 % de ses exercices faits et une note d'exercice d'au moins ${L.MIN_EXO}/100.</p>`}<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))">${cards.join("")}</div>`;
    },
  };
}

// ── Un cours ──
const SECTIONS = [["cours", "1 · Cours"], ["comprehension", "2 · Compréhension"], ["exercices", "3 · S'exercer"]];
const ui = { last: null, open: new Set(), hints: new Set(), cor: new Set() }; // dernière réponse donnée (pour afficher la correction avant la question suivante)

export function coursPage(m, cid, sec = "cours") {
  const meta = findCours(m, cid);
  if (!meta) return { html: `<p>Cours inconnu. <a href="#/partiel/matieres/${m}">Retour</a></p>` };
  return {
    html: `<div id="cours-root" class="muted">Chargement du cours…</div>`,
    after: async () => {
      const root = document.getElementById("cours-root"); if (!root) return;
      const course = await loadCours(m, cid);
      if (!course) { root.innerHTML = `<p><a href="#/partiel/matieres/${m}">← ${esc(MATS[m].nom)}</a></p><h2>${esc(meta.titre)}</h2><p class="muted">Ce cours n'est pas encore rédigé.</p>`; return; }
      let st = stateOf(cid);
      const save = () => { saveCoursState(cid, st); draw(); };
      const draw = () => { const y = window.scrollY; root.className = ""; root.innerHTML = view(m, course, st, sec); renderMath(root); if (sec === "cours") window.scrollTo(0, y); };
      root.addEventListener("toggle", (e) => { const d = e.target; if (d.dataset && d.dataset.ex) (d.open ? ui.open.add(d.dataset.ex) : ui.open.delete(d.dataset.ex)); else if (d.dataset && d.dataset.cor) (d.open ? ui.cor.add(d.dataset.cor) : ui.cor.delete(d.dataset.cor)); }, true);
      root.onclick = (e) => {
        const b = e.target.closest("[data-act]"); if (!b) return;
        const act = b.dataset.act;
        if (act === "hint") { e.preventDefault(); const id = b.dataset.e; if (ui.hints.has(id)) ui.hints.delete(id); else { ui.hints.add(id); ui.open.add(id); } draw(); return; }
        if (act === "read") { if (st.reads < L.MAX_READS) { st = { ...st, reads: st.reads + 1 }; save(); } }
        else if (act === "ans") {
          const q = course.controles.find((x) => x.id === b.dataset.q), n = +b.dataset.n, pick = +b.dataset.pick;
          const arr = (st.a[q.id] || []).slice(); arr[n - 1] = pick === q.r; st = { ...st, a: { ...st.a, [q.id]: arr } };
          ui.last = { q: q.id, n, pick }; save();
        }
        else if (act === "next") { ui.last = null; draw(); }
        else if (act === "note") { const v = parseFloat(document.getElementById("note-" + b.dataset.e).value); if (!Number.isNaN(v) && v >= 0 && v <= 10) { st = { ...st, ex: { ...st.ex, [b.dataset.e]: { n: Math.round(v * 2) / 2 } } }; save(); } }
        else if (act === "copy") {
          const ex = course.exos.find((x) => x.id === b.dataset.e); if (!ex) return;
          const txt = promptIA(ex), done = () => { const l = b.textContent; b.textContent = "Copié ✓"; setTimeout(() => { b.textContent = l; }, 1800); };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, () => window.prompt("Copie ce texte :", txt));
          else window.prompt("Copie ce texte :", txt);
        }
        else if (act === "unnote") { const ex = { ...st.ex }; delete ex[b.dataset.e]; st = { ...st, ex }; save(); }
      };
      draw();
    },
  };
}

function stepTabs(m, course, st, sec) {
  const cOk = [1, 2, 3].every((n) => ["done", "skipped"].includes(L.controleState(course, st, n)));
  const locked = { comprehension: st.reads < 1, exercices: !cOk };
  return `<div class="tabs" role="tablist">${SECTIONS.map(([k, l]) => locked[k]
    ? `<a role="tab" style="opacity:.45;cursor:not-allowed" title="${k === "comprehension" ? "Lis le cours une première fois" : "Termine les 3 contrôles de compréhension"}">🔒 ${l}</a>`
    : `<a role="tab" href="${coursHref(m, course.id, k === "cours" ? "" : k)}" class="${sec === k ? "on" : ""}">${l}</a>`).join("")}</div>`;
}

function view(m, course, st, sec) {
  const head = `<p><a href="#/partiel/matieres/${m}">← ${esc(MATS[m].nom)}</a></p><h2 style="color:${MATS[m].c}">${esc(course.titre)}</h2>
    <div class="row" style="margin-bottom:6px">${pill(`lecture ${st.reads}/${L.MAX_READS}`, st.reads ? "" : "gr")}${scoreChip(L.comprehension(course, st), "Compréhension")}${scoreChip(L.exerciseScore(course, st), "Exercices")}</div>`;
  const cOk = [1, 2, 3].every((n) => ["done", "skipped"].includes(L.controleState(course, st, n)));
  let body;
  if (sec === "comprehension" && st.reads >= 1) body = comprehensionView(course, st);
  else if (sec === "exercices" && cOk) body = exercicesView(course, st);
  else body = theorieView(course, st);
  return head + stepTabs(m, course, st, sec) + body;
}

function theorieView(course, st) {
  const li = (a) => a.map((x) => `<li>${x}</li>`).join("");
  const cards = (course.objectifs || course.savoirFaire) ? `<div class="cours-obj">
    ${(course.objectifs || []).length ? `<div class="go"><b class="t">🎯 À la fin de ce cours, tu sauras</b><ul>${li(course.objectifs)}</ul></div>` : ""}
    ${(course.savoirFaire || []).length ? `<div class="pre"><b class="t">🧰 Savoir-faire à maîtriser avant de lire</b><ul>${li(course.savoirFaire)}</ul></div>` : ""}
  </div>` : "";
  const nextLabel = st.reads === 0 ? "J'ai lu le cours (1re lecture)" : `J'ai relu le cours (relecture ${st.reads})`;
  const hint = st.reads >= L.MAX_READS ? "Les 3 lectures sont faites." : st.reads === 0 ? "Après ta lecture, le contrôle de compréhension 1 se débloque." : `Le contrôle ${st.reads + 1} se débloque après la prochaine relecture.`;
  return `${course.duree ? `<p class="small muted" style="margin:6px 0 0">⏱ ${course.duree}</p>` : ""}${cards}
    <article class="prose cours-doc" id="doc">${course.cours}</article>
    <div class="card" style="margin-top:28px"><div class="row" style="justify-content:space-between"><div><b>Lectures : ${st.reads}/${L.MAX_READS}</b><div class="small muted">${hint}</div></div>
    <button class="btn pri" data-act="read" ${st.reads >= L.MAX_READS ? "disabled" : ""}>${nextLabel}</button></div></div>`;
}

// Texte brut d'un morceau de HTML (les formules restent en LaTeX \( … \)), pour le coller dans une IA.
function htmlToText(h) {
  const d = document.createElement("div");
  d.innerHTML = String(h).replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|li|div|h\d|tr)>/gi, "$&\n").replace(/<li[^>]*>/gi, "- ");
  return d.textContent.replace(/\n{3,}/g, "\n\n").trim();
}
function promptIA(e) {
  return `Tu es un correcteur bienveillant mais exigeant. Voici un exercice, son corrigé de référence et ma réponse. Compare ma réponse au corrigé et donne-moi une note sur 10 (résultat juste, démarche complète, rédaction rigoureuse), puis explique en quelques lignes mes erreurs ou oublis. Termine par « NOTE : x/10 ».

# Énoncé
${htmlToText(e.enonce)}

# Corrigé de référence
${htmlToText(e.corrige)}

# Ma réponse
(colle ici ta réponse, ou joins une photo de ta copie)`;
}

const LET = "ABCDEFGH";
function comprehensionView(course, st) {
  const blocks = [1, 2, 3].map((n) => {
    const s = L.controleState(course, st, n), qs = L.roundQuestions(course, st, n);
    const title = `<b>Contrôle de compréhension ${n}</b>`;
    if (s === "locked-read") return `<div class="card" style="opacity:.65">${title} ${pill("🔒 verrouillé", "gr")}<div class="small muted">Relis le cours (lecture ${n}) pour le débloquer.</div></div>`;
    if (s === "locked-prev") return `<div class="card" style="opacity:.65">${title} ${pill("🔒 verrouillé", "gr")}<div class="small muted">Termine d'abord le contrôle ${n - 1}.</div></div>`;
    if (s === "skipped") return `<div class="card">${title} ${pill("sauté", "ok")}<div class="small muted">Tout était juste au contrôle précédent : rien à reprendre.</div></div>`;
    if (s === "done") { const good = qs.filter((q) => st.a[q.id][n - 1] === true).length; return `<div class="card">${title} ${pill(`${good}/${qs.length} justes`, good === qs.length ? "ok" : "wa")}${n < L.MAX_READS && good < qs.length ? `<div class="small muted">Les ${qs.length - good} questions ratées ou inconnues sont reprises au contrôle ${n + 1}.</div>` : ""}</div>`; }
    // contrôle ouvert : une question à la fois
    const last = ui.last && ui.last.n === n && qs.find((q) => q.id === ui.last.q);
    const q = last || qs.find((x) => (st.a[x.id] || [])[n - 1] === undefined);
    const idx = qs.indexOf(q) + 1;
    const fb = last ? (() => { const ok = last && ui.last.pick === q.r; return `<div class="card" style="margin-top:10px;border-left:4px solid var(--${ok ? "ok" : "ko"}, #c00)"><b>${ok ? "Juste." : ui.last.pick === -1 ? "Pas connu : c'est noté pour le contrôle suivant." : "Faux."}</b> Réponse : <b>${LET[q.r]}</b>. <div class="prose" style="margin-top:6px">${q.e}</div><div style="margin-top:10px"><button class="btn pri" data-act="next">Continuer</button></div></div>`; })() : "";
    const choices = q.c.map((t, i) => `<button class="btn" style="display:block;width:100%;text-align:left;margin:6px 0" data-act="ans" data-q="${q.id}" data-n="${n}" data-pick="${i}" ${last ? "disabled" : ""}><b>${LET[i]}.</b> ${t}</button>`).join("");
    return `<div class="card" style="border:2px solid var(--acc)">${title} ${pill(`question ${idx}/${qs.length}`)}<div class="prose" style="margin:10px 0">${q.q}</div>${choices}
      <button class="btn ghost sm" data-act="ans" data-q="${q.id}" data-n="${n}" data-pick="-1" ${last ? "disabled" : ""}>Je ne sais pas</button>${fb}</div>`;
  });
  const sc = L.comprehension(course, st);
  return `<div class="grid" style="margin-top:14px"><div class="card"><b>Score de compréhension : ${sc === null ? "—" : sc + "/100"}</b><div class="small muted">Juste au contrôle 1 = 100 % de la question, au contrôle 2 = 60 %, au contrôle 3 = 30 %, jamais juste = 0.</div></div>${blocks.join("")}</div>`;
}

function exercicesView(course, st) {
  const ex = course.exemple ? `<div class="card" style="border-left:4px solid var(--ok);margin:14px 0"><b>Exemple rédigé : ${course.exemple.titre}</b><div class="prose" style="margin-top:8px">${course.exemple.enonce}</div>
    <details open style="margin-top:8px"><summary><b>Comment rédiger</b></summary><div class="prose cours-doc">${course.exemple.corrige}</div></details></div>` : "";
  const list = (course.exos || []).map((e, i) => {
    const g = st.ex[e.id], nt = L.noteOf(g);
    const hintOn = ui.hints.has(e.id);
    return `<details class="card" data-ex="${e.id}" ${ui.open.has(e.id) ? "open" : ""} style="margin:10px 0"><summary style="cursor:pointer">${e.indice ? `<button class="btn sm" style="float:right;min-width:34px;font-weight:700" data-act="hint" data-e="${e.id}" title="${hintOn ? "Masquer l'indice" : "Afficher l'indice"}" aria-label="Indice" aria-expanded="${hintOn}">${hintOn ? "−" : "+"}</button>` : ""}<b>Exercice ${i + 1} : ${e.titre}</b> ${e.source ? pill(e.source, "") : pill("entraînement", "gr")} ${nt === undefined ? pill("à faire", "gr") : pill(`${nt}/10`, nt >= 7 ? "ok" : nt >= 5 ? "wa" : "ko")}</summary>
      <div class="prose" style="margin-top:8px">${e.enonce}</div>
      ${e.indice && hintOn ? `<div class="card" style="margin:8px 0;border-left:4px solid var(--acc)"><b class="small">💡 Indice</b><div class="prose">${e.indice}</div></div>` : ""}
      <details data-cor="${e.id}" ${ui.cor.has(e.id) ? "open" : ""}><summary>Voir le corrigé (cherche d'abord seul)</summary><div class="prose">${e.corrige}</div></details>
      <div class="row" style="margin-top:10px;align-items:center;flex-wrap:wrap"><span class="small muted">Ma note sur 10 (après comparaison avec le corrigé) :</span><input type="number" min="0" max="10" step="0.5" id="note-${e.id}" value="${nt ?? ""}" style="width:80px"><button class="btn sm pri" data-act="note" data-e="${e.id}">Enregistrer</button><button class="btn sm" data-act="copy" data-e="${e.id}" title="Copie l'énoncé, le corrigé et une consigne de notation, à coller dans une IA avec ta réponse">📋 Copier pour l'IA</button>${nt !== undefined ? `${pill(`${nt}/10`, nt >= 7 ? "ok" : nt >= 5 ? "wa" : "ko")}<button class="btn ghost sm" data-act="unnote" data-e="${e.id}">Effacer</button>` : ""}</div></details>`;
  }).join("");
  const sc = L.exerciseScore(course, st), n = L.exosAnswered(course, st), tot = (course.exos || []).length;
  return `${ex}<div class="card"><b>Note d'exercice : ${sc === null ? `— (${n}/${tot} faits)` : sc + "/100"}</b><div class="small muted">Tu notes chaque exercice sur 10 après l'avoir comparé au corrigé (toi-même ou avec une IA) ; la note du cours est la moyenne ramenée sur 100. Les exercices pas encore notés comptent 0. Il faut, pour chaque cours, avoir fait au moins ${L.minDone(course)} exercice(s) sur ${tot} et avoir au moins ${L.MIN_EXO}/100 : c'est ce qui débloque les évaluations blanches de la matière.</div></div>${list}`;
}

// ── Évaluation blanche (par matière) : sujet, chrono 1h30, note /20 saisie à la main ──
const EVAL_MIN = 90;
export function evalPage(m, n) {
  return {
    html: `<div id="eval-root" class="muted">Chargement…</div>`,
    after: async () => {
      const root = document.getElementById("eval-root"); if (!root) return;
      const evals = await loadEvals(m), ev = evals && evals[n - 1];
      const back = `<p><a href="#/partiel/matieres/${m}">← ${esc(MATS[m].nom)}</a></p>`;
      if (!ev) { root.innerHTML = `${back}<p class="muted">Ce sujet n'est pas encore rédigé.</p>`; return; }
      const key = `revise.eval.${m}.${n}.start`;
      let tick = null;
      const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
      const draw = () => {
        const start = +localStorage.getItem(key) || 0, note = loadEvalNote(m, n);
        const left = start ? Math.max(0, EVAL_MIN * 60 - Math.floor((Date.now() - start) / 1000)) : EVAL_MIN * 60;
        root.className = "";
        root.innerHTML = `${back}<h2 style="color:${MATS[m].c}">Évaluation ${n} · ${esc(ev.titre)}</h2>
          <div class="card" style="position:sticky;top:8px;z-index:5"><div class="row" style="justify-content:space-between">
            <div><b>Temps : <span id="chrono" style="font-variant-numeric:tabular-nums">${fmt(left)}</span></b> <span class="small muted">(1h30, sans correction)</span></div>
            <div class="row">${start ? `<button class="btn sm" data-act="stop">Arrêter le chrono</button>` : `<button class="btn pri" data-act="start">Commencer l'évaluation</button>`}${ev.pdf ? `<a class="btn sm" href="${ev.pdf}" target="_blank" rel="noopener">Sujet en PDF</a>` : ""}</div></div></div>
          ${start ? `<div class="prose" style="margin-top:14px">${ev.html}</div>` : `<p class="muted" style="margin-top:14px">Le sujet s'affiche quand tu démarres le chrono. Rends-le à un enseignant pour le faire corriger, puis note ici ta note.</p>`}
          <div class="card" style="margin-top:18px"><b>Ma note (sur 20)</b> ${note !== null ? pill(`${note}/20`, note >= 14 ? "ok" : note >= 10 ? "wa" : "ko") : ""}${note !== null && ev.pdf ? ` <a class="btn sm" href="${ev.pdf.replace("-eval-", "-corrige-")}" target="_blank" rel="noopener">Corrigé (PDF)</a>` : ""}
            <div class="row" style="margin-top:8px"><input id="note-in" type="number" min="0" max="20" step="0.5" value="${note ?? ""}" style="width:90px"><button class="btn sm" data-act="note">Enregistrer</button>${note !== null ? `<button class="btn ghost sm" data-act="clear">Effacer</button>` : ""}</div>
            <div class="small muted" style="margin-top:6px">À remplir quand le professeur a corrigé ta copie.</div></div>`;
        renderMath(root);
        clearInterval(tick);
        if (start) tick = setInterval(() => { const c = document.getElementById("chrono"); if (!c) return clearInterval(tick); const l = Math.max(0, EVAL_MIN * 60 - Math.floor((Date.now() - start) / 1000)); c.textContent = fmt(l); if (l === 0) { c.style.color = "var(--ko, #c00)"; clearInterval(tick); } }, 1000);
      };
      root.onclick = (e) => {
        const b = e.target.closest("[data-act]"); if (!b) return;
        if (b.dataset.act === "start") { localStorage.setItem(key, String(Date.now())); draw(); }
        else if (b.dataset.act === "stop") { localStorage.removeItem(key); draw(); }
        else if (b.dataset.act === "note") { const v = parseFloat(document.getElementById("note-in").value); if (!Number.isNaN(v) && v >= 0 && v <= 20) { setEvalNote(m, n, v); draw(); } }
        else if (b.dataset.act === "clear") { setEvalNote(m, n, null); draw(); }
      };
      draw();
    },
  };
}
