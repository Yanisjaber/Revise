import { esc } from "../../core/utils/dom.js";
import { rerender } from "../../routing/navigation.js";
import { MATS, RATES, SAVOIRS } from "./partiel.data.js";

// Onglet « Maîtrise » : un score par matière, calculé d'après ce que tu sais faire. Chaque ligne du
// programme se note de 0 à 3 ; score = total des notes / maximum possible. Cliquer une matière
// ouvre la liste complète de ce qu'il faut savoir pour le contrôle.
export const KEY = "revise.maitrise.v1";
export const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } };
export const save = (s) => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
export const slug = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const idOf = (m, g, t) => `${m}:${slug(g)}:${slug(t)}`;
const allItems = (m) => SAVOIRS[m].flatMap((g) => g.items.map((t) => ({ g: g.g, t, id: idOf(m, g.g, t) })));

export function scoreOf(m, st = load()) {
  const items = allItems(m);
  if (!items.length) return null;
  const sum = items.reduce((a, i) => a + (st[i.id] || 0), 0);
  const rated = items.filter((i) => st[i.id] !== undefined).length;
  return { pct: Math.round((100 * sum) / (3 * items.length)), n: items.length, rated, mastered: items.filter((i) => st[i.id] === 3).length };
}
const level = (p) => (p >= 80 ? ["ok", "Prêt"] : p >= 50 ? ["wa", "À consolider"] : ["ko", "À travailler"]);

export function maitrisePage() {
  const st = load();
  const cards = Object.keys(MATS).map((m) => {
    const sc = scoreOf(m, st), c = MATS[m].c;
    if (!sc) return `<div class="card" style="border-top:3px solid ${c};opacity:.7"><b style="color:${c}">${esc(MATS[m].nom)}</b><div class="muted" style="margin-top:8px">À venir : rien pour l'instant.</div></div>`;
    const [cls, lab] = level(sc.pct);
    return `<a href="#/partiel/maitrise/${m}" class="card" style="border-top:3px solid ${c};text-decoration:none;color:inherit;display:block">
      <div class="row" style="justify-content:space-between;align-items:center"><b style="color:${c}">${esc(MATS[m].nom)}</b><span class="chip ${cls}">${lab}</span></div>
      <div style="font-size:2rem;font-weight:800;margin:8px 0 4px">${sc.pct} %</div>
      <div class="bar"><i style="width:${sc.pct}%;background:${c}"></i></div>
      <div class="muted tiny" style="margin-top:6px">${sc.mastered}/${sc.n} maîtrisés · ${sc.rated}/${sc.n} notés</div></a>`;
  }).join("");
  const scored = Object.keys(MATS).map((m) => scoreOf(m, st)).filter(Boolean);
  const tot = scored.reduce((a, s) => a + s.n, 0);
  const global = tot ? Math.round(scored.reduce((a, s) => a + s.pct * s.n, 0) / tot) : 0;
  return { html: `<h2 style="margin-top:0">Maîtrise</h2>
    <p class="muted" style="margin-top:-6px">Un score par matière, calculé d'après ce que tu sais faire. Clique une matière pour voir tout ce qu'il faut savoir pour le contrôle et noter chaque point (Pas vu, Fragile, Presque, Maîtrisé). Les points non notés comptent pour 0.</p>
    <div class="card" style="margin:12px 0"><div class="muted tiny">Score global (4 matières renseignées)</div><div style="font-size:1.8rem;font-weight:800">${global} %</div><div class="bar"><i style="width:${global}%"></i></div></div>
    <div class="grid g2">${cards}</div>` };
}

export function maitriseDetail(m) {
  if (!MATS[m] || !SAVOIRS[m]?.length) return { html: `<div class="crumbs"><a href="#/partiel/maitrise">Maîtrise</a></div><div class="empty">Rien à afficher pour cette matière pour l'instant.</div>` };
  const st = load(), sc = scoreOf(m, st), c = MATS[m].c, [cls, lab] = level(sc.pct);
  const groups = SAVOIRS[m].map((g) => `<div class="card" style="margin-top:12px"><b>${esc(g.g)}</b><div style="display:grid;gap:8px;margin-top:10px">${g.items.map((t) => {
    const id = idOf(m, g.g, t), v = st[id];
    return `<div class="row" style="justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><span>${esc(t)}</span><span class="row" style="gap:4px">${RATES.map((r) => `<button class="btn${v === r.v ? " pri" : ""}" style="padding:3px 10px;font-size:.78rem" data-mr="${esc(id)}" data-v="${r.v}" aria-pressed="${v === r.v}">${r.t}</button>`).join("")}</span></div>`;
  }).join("")}</div></div>`).join("");
  const html = `<div class="crumbs"><a href="#/partiel/maitrise">Maîtrise</a> › ${esc(MATS[m].nom)}</div>
    <h1 style="margin:0;color:${c}">${esc(MATS[m].nom)}</h1>
    <div class="card" style="margin:12px 0;border-top:3px solid ${c}"><div class="row" style="justify-content:space-between;align-items:center"><span style="font-size:2rem;font-weight:800">${sc.pct} %</span><span class="chip ${cls}">${lab}</span></div><div class="bar" style="margin-top:6px"><i style="width:${sc.pct}%;background:${c}"></i></div><div class="muted tiny" style="margin-top:6px">${sc.mastered}/${sc.n} maîtrisés · ${sc.rated}/${sc.n} notés. Liste d'après les mails de l'université et les séances de l'app.</div></div>${groups}`;
  const after = () => document.querySelectorAll("#view [data-mr]").forEach((b) => b.addEventListener("click", () => {
    const s = load(), v = Number(b.dataset.v);
    if (s[b.dataset.mr] === v) delete s[b.dataset.mr]; else s[b.dataset.mr] = v;
    save(s); const y = window.scrollY; rerender(); requestAnimationFrame(() => window.scrollTo(0, y));
  }));
  return { html, after };
}
