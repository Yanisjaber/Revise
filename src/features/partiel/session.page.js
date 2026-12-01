import { C } from "../../core/services/app-data.js";
import { state } from "../../core/services/store.js";
import { esc } from "../../core/utils/dom.js";
import { fmtLong } from "../../core/utils/format.js";
import { renderMath } from "../../core/utils/math.js";
import { codeBlockHtml, bindExos, expectedAnswersHtml, texteBlockHtml } from "../exercices/exercices.components.js";
import { resolveHtml } from "../files/files.js";
import { seanceHasContent } from "../edt/edt.utils.js";
import { routerState } from "../../routing/router.store.js";
import { BASES2 } from "./bases2.content.js";
import { MATS, MODES, RATES, SAVOIRS, SESSION_ONLY, TOPIC_SEANCES } from "./partiel.data.js";
import { idOf, load as loadMaitrise, save as saveMaitrise, slug } from "./maitrise.page.js";
import { buildSessions, hm } from "./planning.utils.js";

// Page d'une session de révision : tout ce qu'il faut pour le créneau est ICI (cours, exercices avec
// corrigé, QCM, cartes), puis un bilan de compétences à noter (mêmes notes que l'onglet Maîtrise).
// Contenu piochés dans l'app d'après la correspondance thème -> séances (TOPIC_SEANCES) ; à chaque
// tour d'un même thème on avance dans les listes pour ne pas refaire les mêmes questions.
const DONE_KEY = "revise.partiel.v1";
const loadDone = () => { try { return JSON.parse(localStorage.getItem(DONE_KEY) || "{}"); } catch (e) { return {}; } };
const saveDone = (s) => { try { localStorage.setItem(DONE_KEY, JSON.stringify(s)); } catch (e) {} };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const rotate = (a, k) => (a.length ? [...a.slice(k % a.length), ...a.slice(0, k % a.length)] : a);
const letters = "ABCDEFGH";
export const sessionHref = (id) => `#/partiel/session/${encodeURIComponent(id)}`;

// Compétences à valider pour une session : les points du groupe (ou le point lui-même) dans SAVOIRS.
export function competencesOf(s) {
  const groups = SAVOIRS[s.m]?.length ? SAVOIRS[s.m] : SESSION_ONLY[s.m] || [];
  const strip = (t) => t.replace(/\s*\([^)]*\)\s*$/, "");
  const g = groups.find((x) => strip(x.g) === s.topic);
  if (g) return g.items.map((t) => ({ id: idOf(s.m, g.g, t), label: t }));
  for (const x of groups) if (x.items.includes(s.topic)) return [{ id: idOf(s.m, x.g, s.topic), label: s.topic }];
  return [{ id: `${s.m}:partiel:${slug(s.topic)}`, label: s.topic }]; // matière sans liste de compétences (ex. Math1-bases2)
}

const exoNum = (e) => { const m = /exercice\s+(\d+)/i.exec(e.titre || ""); return m ? +m[1] : Infinity; };

function exoBlock(e) {
  const st = state.exos[e.id]?.v, isCode = e.type === "code", isTexte = e.type === "texte", isAuto = isCode || isTexte;
  return `<details class="card" style="margin:10px 0" id="${e.id}"><summary style="cursor:pointer"><b>${e.titre}</b> <span class="chip" title="difficulté">${"★".repeat(+e.difficulte || 1)}${"·".repeat(3 - (+e.difficulte || 1))}</span>${e.officiel ? ' <span class="chip">Officiel</span>' : ""}${st === "ok" ? ' <span class="chip ok">réussi</span>' : st === "redo" ? ' <span class="chip wa">à refaire</span>' : ""}</summary>
    <div class="prose" style="margin-top:.5em">${e.enonce}</div>
    ${e.indice ? `<details><summary>Indice</summary><div class="prose">${e.indice}</div></details>` : ""}
    ${isCode ? codeBlockHtml(e) : isTexte ? texteBlockHtml(e, true) : ""}
    <details><summary>Voir le corrigé</summary>${expectedAnswersHtml(e)}<div class="prose">${e.corrige}</div>${isAuto ? "" : `<div class="row" style="margin-top:12px"><span class="small muted">Alors ?</span><button class="btn sm" data-a="exo" data-id="${e.id}" data-v="ok">Je l'avais</button><button class="btn sm" data-a="exo" data-id="${e.id}" data-v="redo">À refaire</button></div>`}</details></details>`;
}

// Exercice de Math1-bases2 (contenu fourni par Yanis, pas dans l'app) : état « je l'avais / à refaire » gardé dans le navigateur.
const LX_KEY = "revise.bases2.exos.v1";
const loadLx = () => { try { return JSON.parse(localStorage.getItem(LX_KEY) || "{}"); } catch (e) { return {}; } };
const lxChip = (v) => (v === "ok" ? ` <span class="chip ok">réussi</span>` : v === "redo" ? ` <span class="chip wa">à refaire</span>` : "");
function localExoBlock(e) {
  const st = loadLx()[e.id];
  return `<details class="card" style="margin:10px 0" id="${e.id}"><summary style="cursor:pointer"><b>${e.titre}</b> <span class="chip" title="difficulté">${"★".repeat(e.difficulte)}${"·".repeat(3 - e.difficulte)}</span> <span class="chip gr">${esc(e.source)}</span><span data-lxst="${e.id}">${lxChip(st)}</span></summary>
    <div class="prose" style="margin-top:.5em">${e.enonce}</div>
    <details><summary>Voir le corrigé</summary><div class="prose">${e.corrige}</div><div class="tiny muted">Corrigé rédigé par Claude (les feuilles n'en contiennent pas).</div>
    <div class="row" style="margin-top:12px"><span class="small muted">Alors ?</span><button class="btn sm" data-lx="ok" data-id="${e.id}">Je l'avais</button><button class="btn sm" data-lx="redo" data-id="${e.id}">À refaire</button></div></details></details>`;
}

function qcmBlock(q, n) {
  const multi = q.type === "multiple";
  return `<div class="card" style="margin:10px 0" data-qcm="${esc(q.id)}" data-rep="${esc(JSON.stringify(q.rep))}" data-multi="${multi ? 1 : 0}">
    <div class="tiny muted">Question ${n}${multi ? " · plusieurs réponses possibles" : ""}</div>
    <div class="qtext prose" style="margin:6px 0 10px">${q.q}</div>
    <div style="display:grid;gap:8px">${q.choix.map((c, i) => `<button type="button" class="choice" data-sq="${esc(q.id)}" data-i="${i}" aria-checked="false"><span class="k">${letters[i]}</span><span>${c}</span></button>`).join("")}</div>
    ${multi ? `<div class="row" style="margin-top:10px"><button class="btn sm pri" data-sv="${esc(q.id)}">Valider</button></div>` : ""}
    <div class="expl prose" data-expl="${esc(q.id)}" hidden style="margin-top:10px">${q.expl || ""}</div></div>`;
}

function cardBlock(f, n) {
  return `<div class="card" style="margin:8px 0"><div class="tiny muted">Carte ${n}</div><div class="prose" style="margin:4px 0 8px"><b>${f.recto}</b></div>
    <button class="btn sm" data-fcshow="${esc(f.id)}">Voir la réponse</button><div class="prose" data-fcback="${esc(f.id)}" hidden style="margin-top:8px">${f.verso}</div></div>`;
}

export function sessionPage(id) {
  const all = buildSessions().sessions, S = all.find((x) => x.id === id);
  if (!S) return { html: `<div class="crumbs"><a href="#/partiel/planning">Planning</a> › Session</div><div class="empty">Cette session n'existe plus (le planning a changé depuis). <a href="#/partiel/planning">Retour au planning</a></div>` };
  const m = S.m, mat = MATS[m], minutes = S.e - S.s, c = C(m);
  const ids = TOPIC_SEANCES[`${m}:${S.topic}`] || [];
  const sean = c ? ids.map((sid) => c.seances.find((x) => x.id === sid)).filter(Boolean) : [];
  const off = S.pass || 0;
  const nEx = clamp(Math.round((minutes * 0.45) / 15), 1, 8), nQ = clamp(Math.round((minutes * 0.2) / 1.5), 4, 20), nF = clamp(Math.round((minutes * 0.1) / 0.5), 6, 24);
  const local = m === "bases2" ? BASES2 : null; // Math1-bases2 : contenu fourni par Yanis, pas celui de l'app
  const exos = local ? rotate(local.exos.filter((e) => e.topic === S.topic), off * nEx).slice(0, nEx) : rotate((c?.exercices || []).filter((e) => ids.includes(e.seance)).sort((a, b) => ((b.officiel ? 1 : 0) - (a.officiel ? 1 : 0)) || (exoNum(a) - exoNum(b))), off * nEx).slice(0, nEx);
  const qcms = local ? rotate(local.qcm.filter((x) => x.topic === S.topic), off * nQ).slice(0, nQ) : rotate((c?.qcm || []).filter((q) => ids.includes(q.seance)), off * nQ).slice(0, nQ);
  const cards = local ? rotate(local.cards.filter((x) => x.topic === S.topic), off * nF).slice(0, nF) : rotate((c?.flashcards || []).filter((f) => ids.includes(f.seance)), off * nF).slice(0, nF);
  const comps = competencesOf(S), rated = loadMaitrise();
  const done = !!loadDone()[S.id];
  const mode = S.mode, open = { cours: mode === 0, exos: mode === 1 || mode === 3, qcm: mode === 2 || mode === 3, cartes: mode === 2 };
  const none = (what) => `<div class="empty" style="text-align:left">Pas encore de ${what} pour ce thème dans l'app. Envoie-moi le cours et je le charge ; en attendant, passe directement au bilan ci-dessous.</div>`;

  const sec = (key, title, mins, count, body) => `<details class="card" style="margin:14px 0" ${open[key] ? "open" : ""} data-sec="${key}"><summary style="cursor:pointer;font-weight:700;font-size:1.05rem">${title} <span class="chip gr">~${mins} min</span> <span class="chip gr">${count}</span></summary><div style="margin-top:10px">${body}</div></details>`;
  const localCourse = local && local.cours[S.topic] ? `<details style="margin:8px 0" ${open.cours ? "open" : ""}><summary><b>Chapitre : ${esc(S.topic)}</b></summary><div class="prose" style="margin-top:8px">${local.cours[S.topic]}</div><div class="tiny muted" style="margin-top:6px">Source : cours et notes de cours fournis (PDF).</div></details>` : "";
  const courseBody = localCourse || sean.filter(seanceHasContent).map((s) => `<details style="margin:8px 0" ${open.cours ? "open" : ""}><summary><b>${esc(s.type)} ${esc(s.numero)}</b> — ${s.titre}</summary><div class="prose" style="margin-top:8px">${resolveHtml(s.contenu)}</div><div class="tiny" style="margin-top:6px"><a href="#/c/${m}/${s.id}">Ouvrir la séance seule</a></div></details>`).join("");
  const blocks = {
    cours: sec("cours", "Cours", Math.round(minutes * 0.25), local ? (localCourse ? "1 chapitre" : "0 chapitre") : `${sean.filter(seanceHasContent).length} séance(s)`, courseBody || none("cours rédigé")),
    exos: sec("exos", "Exercices", Math.round(minutes * 0.45), `${exos.length} exercice(s)`, exos.map(local ? localExoBlock : exoBlock).join("") || none("exercice")),
    qcm: sec("qcm", "QCM", Math.round(minutes * 0.2), `${qcms.length} question(s)`, qcms.length ? `<div class="tiny muted" id="qcm-score">0 / ${qcms.length} réussies</div>${qcms.map((q, i) => qcmBlock(q, i + 1)).join("")}` : none("QCM")),
    cartes: sec("cartes", "Cartes de révision", Math.round(minutes * 0.1), `${cards.length} carte(s)`, cards.map((f, i) => cardBlock(f, i + 1)).join("") || none("carte")),
  };
  const order = mode === 1 ? ["exos", "cours", "qcm", "cartes"] : mode === 2 ? ["qcm", "cartes", "cours", "exos"] : mode === 3 ? ["exos", "qcm", "cours", "cartes"] : ["cours", "exos", "qcm", "cartes"];

  const bilan = `<div class="card" style="margin:18px 0;border-top:3px solid ${mat.c}"><h2 style="margin-top:0">Bilan : ${comps.length} compétence${comps.length > 1 ? "s" : ""} à valider</h2>
    <p class="muted tiny" style="margin-top:-6px">Pour chacune : est-ce que tu sais la faire, maintenant ? Ces notes alimentent ton score dans l'onglet Maîtrise.</p>
    <div style="display:grid;gap:10px">${comps.map((k) => `<div class="row" style="justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><span>${esc(k.label)}</span><span class="row" style="gap:4px">${RATES.map((r) => `<button class="btn${rated[k.id] === r.v ? " pri" : ""}" style="padding:3px 10px;font-size:.78rem" data-cp="${esc(k.id)}" data-v="${r.v}" aria-pressed="${rated[k.id] === r.v}">${r.t}</button>`).join("")}</span></div>`).join("")}</div>
    <div class="row" style="margin-top:16px;gap:10px;align-items:center"><button class="btn pri" id="sess-finish">${done ? "✓ Session terminée — retour au planning" : "Terminer la session"}</button><span class="tiny muted" id="sess-rated"></span></div></div>`;

  const html = `<div class="crumbs"><a href="#/partiel/planning">Planning</a> › Session</div>
    <div class="row" style="justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap"><div><h2 style="margin:0;color:${mat.c}">${esc(mat.nom)} — ${esc(S.topic)}</h2>
      <div class="muted">${esc(fmtLong(S.iso))} · ${hm(S.s)} – ${hm(S.e)} · ${minutes} min · ${esc(MODES[mode] || "révision libre")}${S.pass >= MODES.length ? ` (tour ${S.pass + 1})` : ""}</div></div>
      <div class="card" style="padding:8px 14px;text-align:center"><div class="tiny muted">Chrono</div><div id="sess-timer" style="font-weight:800;font-size:1.3rem">${minutes}:00</div><div class="row" style="gap:6px;justify-content:center"><button class="btn sm" id="sess-start">Démarrer</button></div></div></div>
    ${order.map((k) => blocks[k]).join("")}${bilan}`;

  const after = (el) => {
    const root = el || document;
    renderMath(root); bindExos(root);
    root.querySelectorAll("details").forEach((d) => d.addEventListener("toggle", () => d.open && renderMath(d)));
    // QCM : correction immédiate, entraînement sans trace (comme le mode entraînement de l'app)
    const reveal = (card) => {
      const rep = JSON.parse(card.dataset.rep), sel = new Set([...card.querySelectorAll("[data-sq][aria-checked=true]")].map((b) => +b.dataset.i));
      card.querySelectorAll("[data-sq]").forEach((b) => { const i = +b.dataset.i, g = rep.includes(i), s = sel.has(i); b.classList.add(g && s ? "good" : g ? "miss" : s ? "bad" : "x"); b.disabled = true; });
      const ok = sel.size === rep.length && rep.every((r) => sel.has(r));
      card.dataset.done = ok ? "ok" : "ko";
      card.querySelector("[data-expl]").hidden = false; renderMath(card);
      const sv = card.querySelector("[data-sv]"); if (sv) sv.hidden = true;
      const n = root.querySelectorAll("[data-qcm][data-done=ok]").length, sc = root.querySelector("#qcm-score");
      if (sc) sc.textContent = `${n} / ${qcms.length} réussies`;
    };
    root.querySelectorAll("[data-sq]").forEach((b) => b.addEventListener("click", () => {
      const card = b.closest("[data-qcm]"); if (card.dataset.done) return;
      if (card.dataset.multi === "1") b.setAttribute("aria-checked", b.getAttribute("aria-checked") === "true" ? "false" : "true"), b.classList.toggle("sel");
      else { b.setAttribute("aria-checked", "true"); reveal(card); }
    }));
    root.querySelectorAll("[data-sv]").forEach((b) => b.addEventListener("click", () => reveal(b.closest("[data-qcm]"))));
    root.querySelectorAll("[data-lx]").forEach((b) => b.addEventListener("click", () => {
      const st2 = loadLx(), v = b.dataset.lx; st2[b.dataset.id] = v;
      try { localStorage.setItem(LX_KEY, JSON.stringify(st2)); } catch (e) {}
      const t = root.querySelector(`[data-lxst="${b.dataset.id}"]`); if (t) t.innerHTML = lxChip(v);
    }));
    root.querySelectorAll("[data-fcshow]").forEach((b) => b.addEventListener("click", () => { root.querySelector(`[data-fcback="${b.dataset.fcshow}"]`).hidden = false; b.hidden = true; renderMath(root); }));
    // Bilan de compétences
    const upd = () => { const r = loadMaitrise(), n = comps.filter((k) => r[k.id] !== undefined).length; const t = root.querySelector("#sess-rated"); if (t) t.textContent = `${n}/${comps.length} compétences notées`; };
    upd();
    root.querySelectorAll("[data-cp]").forEach((b) => b.addEventListener("click", () => {
      const r = loadMaitrise(), v = +b.dataset.v, id2 = b.dataset.cp;
      if (r[id2] === v) delete r[id2]; else r[id2] = v;
      saveMaitrise(r);
      root.querySelectorAll(`[data-cp="${id2}"]`).forEach((x) => { const on = r[id2] === +x.dataset.v; x.classList.toggle("pri", on); x.setAttribute("aria-pressed", String(on)); });
      upd();
    }));
    root.querySelector("#sess-finish")?.addEventListener("click", () => { const d = loadDone(); d[S.id] = 1; saveDone(d); location.hash = "#/partiel/planning"; });
    // Chrono : compte à rebours de la durée du créneau
    let left = minutes * 60, t = null;
    const show = () => { const el2 = root.querySelector("#sess-timer"); if (el2) el2.textContent = `${Math.floor(Math.abs(left) / 60)}:${String(Math.abs(left) % 60).padStart(2, "0")}${left < 0 ? " (dépassé)" : ""}`; };
    root.querySelector("#sess-start")?.addEventListener("click", (ev) => {
      if (t) { clearInterval(t); t = null; ev.target.textContent = "Reprendre"; return; }
      ev.target.textContent = "Pause"; t = setInterval(() => { left--; show(); }, 1000);
    });
    routerState.cleanup = () => { if (t) clearInterval(t); };
  };
  return { html, after };
}
