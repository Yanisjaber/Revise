import { esc } from "../../core/utils/dom.js";
import { rerender } from "../../routing/navigation.js";
import { COURS } from "./cours.registry.js";
import { MATS } from "./partiel.data.js";
import { addLog, loadRun, setDone, setRun, snapCours } from "./partiel.store.js";

// Session de révision EN COURS : un chrono global, enregistré dans la base (il survit au rechargement et à la navigation),
// affiché dans un bandeau sur toutes les pages Partiel jusqu'à « Terminer ». À la fin, on garde la durée réelle et ce qui a
// été fait pendant la session (lectures, questions, exercices : comparaison de la progression des cours avant / après).
export const titleOf = (id) => { for (const m of Object.keys(COURS)) { const c = COURS[m].find((x) => x.id === id); if (c) return c.titre; } return id; };
export const elapsedOf = (r) => (r ? r.acc + (r.since ? (Date.now() - r.since) / 1000 : 0) : 0);
export const clock = (sec) => { const x = Math.floor(sec); const h = Math.floor(x / 3600), m = Math.floor((x % 3600) / 60), s = x % 60; return `${h ? h + ":" + String(m).padStart(2, "0") : m}:${String(s).padStart(2, "0")}`; };

export function startRun({ m, cid, topic, sid = null, mode = null }) {
  if (loadRun()) return false;
  setRun({ m, cid: cid || null, topic: topic || (cid ? titleOf(cid) : MATS[m].nom), sid, mode, t0: Date.now(), acc: 0, since: Date.now(), snap: snapCours() });
  return true;
}
export function togglePause() {
  const r = loadRun(); if (!r) return;
  setRun(r.since ? { ...r, acc: elapsedOf(r), since: null } : { ...r, since: Date.now() });
}

export function diffCours(before, after) {
  const out = [];
  for (const [id, st] of Object.entries(after)) {
    const b = before[id] || { reads: 0, a: {}, ex: {} };
    const reads = Math.max(0, (st.reads || 0) - (b.reads || 0));
    let qs = 0, ok = 0, exos = 0;
    for (const [q, arr] of Object.entries(st.a || {})) { const nb = (b.a?.[q] || []).length; if (arr.length > nb) { qs += arr.length - nb; ok += arr.slice(nb).filter((x) => x === true).length; } }
    for (const [e, v] of Object.entries(st.ex || {})) if (JSON.stringify(v) !== JSON.stringify(b.ex?.[e])) exos++;
    if (reads || qs || exos) out.push({ id, reads, qs, ok, exos });
  }
  return out;
}
export const didText = (d) => [d.reads ? `${d.reads} lecture${d.reads > 1 ? "s" : ""}` : "", d.qs ? `${d.qs} question${d.qs > 1 ? "s" : ""} de compréhension (${d.ok} juste${d.ok > 1 ? "s" : ""})` : "", d.exos ? `${d.exos} exercice${d.exos > 1 ? "s" : ""}` : ""].filter(Boolean).join(" · ");

export function finishRun() {
  const r = loadRun(); if (!r) return null;
  const sec = elapsedOf(r), did = diffCours(r.snap || {}, snapCours());
  const id = addLog({ m: r.m, cid: r.cid, topic: r.topic, sid: r.sid, t0: r.t0, t1: Date.now(), sec: Math.round(sec), did });
  if (r.sid) setDone(r.sid, true);
  setRun(null);
  return id;
}

// Bandeau « session en cours » (en haut de chaque page Partiel)
export function runBanner() {
  const r = loadRun(); if (!r) return "";
  const c = MATS[r.m]?.c || "var(--acc)";
  return `<div class="card" style="position:sticky;top:8px;z-index:30;display:flex;align-items:center;gap:12px;flex-wrap:wrap;border:2px solid ${c};margin-bottom:12px">
    <span style="color:${r.since ? "var(--ko)" : "var(--muted)"};font-size:1.1rem">${r.since ? "●" : "❚❚"}</span>
    <div style="flex:1;min-width:160px"><b style="color:${c}">${esc(MATS[r.m]?.nom || "")}</b> <span class="muted">— ${esc(r.topic)}</span><div class="tiny muted">${r.since ? "Session en cours" : "En pause"}</div></div>
    <div data-run-elapsed style="font-weight:800;font-size:1.4rem;font-variant-numeric:tabular-nums">${clock(elapsedOf(r))}</div>
    <button class="btn" id="run-pause">${r.since ? "Pause" : "Reprendre"}</button><button class="btn pri" id="run-finish">Terminer</button></div>`;
}
export function bindRun() {
  document.getElementById("run-pause")?.addEventListener("click", () => { togglePause(); rerender(); });
  document.getElementById("run-finish")?.addEventListener("click", () => { finishRun(); if (location.hash === "#/partiel/realise") rerender(); else location.hash = "#/partiel/realise"; });
}
setInterval(() => { const r = loadRun(); if (!r) return; document.querySelectorAll("[data-run-elapsed]").forEach((e) => { e.textContent = clock(elapsedOf(r)); }); }, 1000);
