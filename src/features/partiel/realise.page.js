import { esc } from "../../core/utils/dom.js";
import { rerender } from "../../routing/navigation.js";
import { COURS } from "./cours.registry.js";
import { MATS } from "./partiel.data.js";
import { loadRun, removeLog, setDone } from "./partiel.store.js";
import { bilanHtml, entries, fmtDur, isoOf } from "./bilan.js";
import { didText, startRun, titleOf } from "./run.js";

// Onglet « Réalisé » : démarrer une session libre, bilan chiffré, calendrier de ce qui a été fait, détail du jour choisi.
const MONTHS = [[2026, 11], [2027, 0]]; // décembre 2026, janvier 2027
const st = { mi: 0, day: null };
const hmOf = (t) => new Date(t).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

export function realisePage() {
  const list = entries(), today = isoOf(new Date()), run = loadRun();
  if (!st.day) st.day = today;
  const byDay = {}; list.forEach((e) => (byDay[e.iso] = byDay[e.iso] || []).push(e));
  const [y, mo] = MONTHS[st.mi], first = new Date(y, mo, 1), lead = (first.getDay() + 6) % 7, nDays = new Date(y, mo + 1, 0).getDate();
  const title = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" }).format(first);
  const cells = [...Array(lead).fill(null), ...Array.from({ length: nDays }, (_, i) => i + 1)].map((d) => {
    if (!d) return `<div></div>`;
    const iso = isoOf(new Date(y, mo, d)), es = byDay[iso] || [], sec = es.reduce((a, e) => a + e.sec, 0);
    const dots = [...new Set(es.map((e) => e.m))].map((m) => `<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${MATS[m].c}"></span>`).join("");
    return `<button type="button" data-d="${iso}" style="min-height:64px;border:1px solid ${st.day === iso ? "var(--acc)" : "var(--line)"};border-radius:8px;background:${es.length ? "var(--okbg)" : "var(--surface)"};color:inherit;cursor:pointer;padding:4px;display:flex;flex-direction:column;align-items:center;gap:3px;${iso === today ? "outline:2px solid var(--acc);outline-offset:-2px;" : ""}"><b style="font-size:.8rem">${d}</b><span class="tiny">${sec ? esc(fmtDur(sec)) : ""}</span><span style="display:flex;gap:3px">${dots}</span></button>`;
  }).join("");
  const head = ["lun", "mar", "mer", "jeu", "ven", "sam", "dim"].map((x) => `<div class="tiny muted" style="text-align:center">${x}</div>`).join("");
  const day = byDay[st.day] || [];
  const dayTitle = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" }).format(new Date(st.day + "T00:00"));
  const detail = day.length ? day.map((e) => `<div class="card" style="border-left:3px solid ${MATS[e.m].c};margin-top:8px"><div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap"><div><b style="color:${MATS[e.m].c}">${esc(MATS[e.m].nom)}</b> <span class="muted">— ${esc(e.topic)}</span><div class="tiny muted">${hmOf(e.t0)}${e.log ? " – " + hmOf(e.t1) : ""} · <b>${esc(fmtDur(e.sec))}</b></div></div><button class="btn sm" data-rm="${e.id}" data-log="${e.log ? 1 : 0}" title="Retirer cette session du réalisé">Retirer</button></div>
      <div class="tiny" style="margin-top:6px">${e.did?.length ? e.did.map((d) => `<div>• <b>${esc(titleOf(d.id))}</b> : ${esc(didText(d))}</div>`).join("") : `<span class="muted">${e.log ? "Rien enregistré dans les cours pendant cette session." : "Session cochée « faite » dans le planning (durée prévue)."}</span>`}</div></div>`).join("") : `<div class="empty">Aucune session ce jour-là.</div>`;
  const start = run ? `<div class="card muted">Une session est en cours (bandeau en haut). Termine-la pour en démarrer une autre.</div>`
    : `<div class="card"><div class="row" style="gap:8px;flex-wrap:wrap;align-items:flex-end"><label class="field"><span class="tiny muted">Matière</span><select id="rl-m">${Object.keys(MATS).map((m) => `<option value="${m}">${esc(MATS[m].nom)}</option>`).join("")}</select></label>
      <label class="field"><span class="tiny muted">Cours</span><select id="rl-c"></select></label><button class="btn pri" id="rl-go">▶ Démarrer une session</button></div></div>`;
  const html = `<h2 style="margin-top:0">Réalisé</h2>${start}<div style="margin-top:12px">${bilanHtml(list)}</div>
    <div class="card" style="margin-top:12px"><div class="row" style="justify-content:space-between;align-items:center;margin-bottom:8px"><button class="btn sm" data-mm="-1" ${st.mi === 0 ? "disabled" : ""}>‹</button><b style="text-transform:capitalize">${esc(title)}</b><button class="btn sm" data-mm="1" ${st.mi === MONTHS.length - 1 ? "disabled" : ""}>›</button></div>
      <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px">${head}${cells}</div></div>
    <h3 style="text-transform:capitalize;margin-bottom:0">${esc(dayTitle)}</h3>${detail}`;
  const after = () => {
    document.querySelectorAll("[data-d]").forEach((b) => b.addEventListener("click", () => { st.day = b.dataset.d; rerender(); }));
    document.querySelectorAll("[data-mm]").forEach((b) => b.addEventListener("click", () => { st.mi += +b.dataset.mm; rerender(); }));
    document.querySelectorAll("[data-rm]").forEach((b) => b.addEventListener("click", () => { if (b.dataset.log === "1") removeLog(b.dataset.rm); else setDone(b.dataset.rm, false); rerender(); }));
    const m = document.getElementById("rl-m"), c = document.getElementById("rl-c");
    if (m && c) {
      const fill = () => { c.innerHTML = `<option value="">(toute la matière)</option>` + COURS[m.value].map((x) => `<option value="${x.id}">${esc(x.titre)}</option>`).join(""); };
      m.addEventListener("change", fill); fill();
      document.getElementById("rl-go").addEventListener("click", () => { startRun({ m: m.value, cid: c.value || null }); location.hash = c.value ? `#/partiel/matieres/${m.value}/${c.value}/cours` : `#/partiel/matieres/${m.value}`; });
    }
  };
  return { html, after };
}
