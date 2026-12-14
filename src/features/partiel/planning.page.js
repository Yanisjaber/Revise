import { esc } from "../../core/utils/dom.js";
import { daysUntil } from "../../core/utils/format.js";
import { edtColor, edtLabel, edtName, edtOf, toMin } from "../edt/edt.utils.js";
import { rerender } from "../../routing/navigation.js";
import { CUTOFF, MATS } from "./partiel.data.js";
import { buildSessions, DAY_END, DAY_START, hm } from "./planning.utils.js";

// Grille affichée : 7h30 -> 22h30 (un peu plus large que la plage de révision, 8h15 -> 22h).
const GRID_START = 7 * 60 + 30, GRID_END = 22 * 60 + 30;
import { addSlot, loadSlots, removeSlot, slotsOn } from "./planning.slots.js";
import { loadDone, setDone } from "./partiel.store.js";
import { sessionHref } from "./session.page.js";

// Onglet « Planning » : emploi du temps de la semaine + sessions de révision placées dans les trous
// (jamais sur un cours). Cases « fait » partagées avec la page Partiel (même clé).

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const monday = (d) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; };
const FIRST_WEEK = new Date(2026, 11, 14), LAST_WEEK = new Date(2027, 0, 5); // on ne navigue que de maintenant jusqu'au partiel
const fd = new Intl.DateTimeFormat("fr-FR", { weekday: "short", day: "numeric", month: "short" });
const PX = 96; // pixels par heure : assez haut pour lire le titre complet d'une session de 1h
const GRID_H = ((GRID_END - GRID_START) / 60) * PX;
const planState = { week: null, add: false }; // add : mode « + » (glisser sur la grille pour créer une zone)

const matColor = (m) => MATS[m]?.c || "var(--muted)";
const top = (min) => ((min - GRID_START) / 60) * PX;

export function planningPage() {
  if (!planState.week) planState.week = monday(new Date() < FIRST_WEEK ? FIRST_WEEK : new Date());
  const start = planState.week, st = loadDone();
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(start); d.setDate(d.getDate() + i); return d; });
  const { sessions, left } = buildSessions();
  const mySlots = loadSlots().sort((a, b) => (a.date + a.s).localeCompare(b.date + b.s));
  const today = iso(new Date());
  const canPrev = start > monday(FIRST_WEEK), canNext = start < monday(LAST_WEEK);

  // Lignes d'heures dessinées en fond de colonne : elles passent SOUS les cours et les sessions (jamais dessus).
  const firstLine = top(Math.ceil(GRID_START / 60) * 60), shift = (((firstLine - PX + 1) % PX) + PX) % PX;
  const hourLines = `background-image:repeating-linear-gradient(to bottom,transparent 0,transparent ${PX - 1}px,var(--line) ${PX - 1}px,var(--line) ${PX}px);background-position:0 ${shift}px;`;
  const cols = days.map((d) => {
    const k = iso(d);
    const courses = edtOf(k).filter((e) => e.s && e.e && !e.cancelled).map((e) => { // les cours annulés ne s'affichent pas
      const c = edtColor(e);
      return `<div style="position:absolute;left:3px;right:3px;top:${top(toMin(e.s))}px;height:${((toMin(e.e) - toMin(e.s)) / 60) * PX - 2}px;background:${c}2e;border-left:3px solid ${c};border-radius:6px;padding:2px 5px;overflow:hidden;font-size:.72rem;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;" title="${esc(`${edtName(e)} · ${edtLabel(e)}${e.r ? " · " + e.r : ""}`)}"><b>${esc(edtName(e))}</b> ${esc(edtLabel(e))}${e.cc ? ' <b style="color:var(--ko)">· CC</b>' : ""}<div class="muted">${esc(e.r || "")}</div></div>`;
    }).join("");
    const mine = slotsOn(k).map((x) => {
      const yes = x.kind === "yes", s0 = Math.max(toMin(x.s), GRID_START), e0 = Math.min(toMin(x.e), GRID_END);
      if (e0 <= s0) return "";
      return `<div style="position:absolute;left:0;right:0;top:${top(s0)}px;height:${((e0 - s0) / 60) * PX}px;${yes ? "background:var(--okbg);opacity:.55;" : "background:repeating-linear-gradient(45deg,var(--surface2),var(--surface2) 6px,transparent 6px,transparent 12px);"}border-radius:4px;pointer-events:none;font-size:.68rem;padding:1px 4px;color:var(--muted)" title="${esc((yes ? "Je peux réviser" : "Indisponible") + (x.label ? " — " + x.label : ""))}">${yes ? "" : "indispo"}${x.label ? (yes ? "" : " · ") + esc(x.label) : ""}</div>`;
    }).join("");
    // Bouton × au coin de chaque zone « Je peux réviser » : la supprimer supprime aussi les sessions qui sont dedans.
    const delBtns = slotsOn(k).filter((x) => x.kind === "yes").map((x) => { const s0 = Math.max(toMin(x.s), GRID_START); return toMin(x.e) <= s0 ? "" : `<button type="button" data-del="${x.id}" title="Supprimer cette zone et les sessions dedans${x.rep !== "once" ? " (toutes ses répétitions)" : ""}" style="position:absolute;right:2px;top:${top(s0) + 2}px;z-index:6;width:20px;height:20px;border-radius:50%;border:0;background:var(--surface2);color:var(--ko);cursor:pointer;line-height:1;font-size:.8rem;padding:0">×</button>`; }).join("");
    const revs = sessions.filter((s) => s.iso === k).map((s) => {
      const done = !!st[s.id], c = matColor(s.m), dur = s.e - s.s;
      // Matière + nom du cours, adapté à la hauteur (très court = une ligne).
      const body = dur >= 60 ? `<div style="font-weight:600">${esc(s.topic)}</div>` : dur >= 45 ? `<div>${esc(s.topic)}</div>` : `<div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(s.topic)}</div>`;
      return `<a href="${sessionHref(s.id)}" style="display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;color:inherit;text-decoration:none;position:absolute;left:3px;right:3px;box-sizing:border-box;top:${top(s.s)}px;height:${((s.e - s.s) / 60) * PX - 2}px;background:${done ? "var(--okbg)" : c + "22"};border:2px dashed ${done ? "var(--ok)" : c};border-radius:8px;padding:3px 6px;overflow:hidden;font-size:.72rem;line-height:1.28" title="${esc(MATS[s.m].nom + " — " + s.t)}"><b style="color:${c}">${done ? "✓ " : ""}${esc(MATS[s.m].nom)}</b>${body}</a>`;
    }).join("");
    return `<div data-day="${k}" style="position:relative;border-left:1px solid var(--line);height:${GRID_H}px;${planState.add ? "cursor:crosshair;touch-action:none;" : ""}${k === today ? "background-color:var(--surface2);" : ""}${hourLines}">${mine}${courses}${revs}${delBtns}</div>`;
  }).join("");

  const heads = days.map((d) => `<div style="text-align:center;padding:6px 0;font-weight:700;font-size:.8rem;text-transform:capitalize;${iso(d) === today ? "color:var(--acc)" : ""}">${esc(fd.format(d).replace(".", ""))}</div>`).join("");
  const hours = Array.from({ length: Math.floor(GRID_END / 60) - Math.ceil(GRID_START / 60) + 1 }, (_, i) => Math.ceil(GRID_START / 60) + i);
  const axis = hours.map((h) => `<div style="position:absolute;top:${top(h * 60)}px;font-size:.7rem;color:var(--muted);transform:translateY(-6px)">${h}h</div>`).join("");

  const wk = sessions.filter((s) => days.some((d) => iso(d) === s.iso));
  const wkDone = wk.filter((s) => st[s.id]).length;
  const list = days.map((d) => {
    const k = iso(d), ss = wk.filter((s) => s.iso === k);
    if (!ss.length) return "";
    return `<div class="card"><b style="text-transform:capitalize">${esc(fd.format(d).replace(".", ""))}</b><div style="display:grid;gap:6px;margin-top:8px">${ss.map((s) => `<label class="row" style="gap:8px;align-items:flex-start;cursor:pointer"><input type="checkbox" data-pt="${s.id}" ${st[s.id] ? "checked" : ""}> <span class="muted" style="min-width:92px">${hm(s.s)} – ${hm(s.e)}</span> <span style="color:${matColor(s.m)};font-weight:700">${esc(MATS[s.m].nom)}</span> <span>${esc(s.t)}</span> <a class="btn sm" href="${sessionHref(s.id)}">Ouvrir</a></label>`).join("")}</div></div>`;
  }).join("");

  const html = `<h2 style="margin-top:0">Planning</h2>
  <div class="row" style="justify-content:space-between;align-items:center;margin:12px 0;gap:10px;flex-wrap:wrap">
    <div class="row" style="gap:8px"><button class="btn" data-pw="-1" ${canPrev ? "" : "disabled"}>‹ Semaine précédente</button><button class="btn" data-pw="1" ${canNext ? "" : "disabled"}>Semaine suivante ›</button></div>
    <button class="btn${planState.add ? " pri" : ""}" id="pl-add" aria-pressed="${planState.add}" title="Puis glisse sur un jour pour créer une zone où je peux réviser">${planState.add ? "✕ Annuler" : "+ Zone de travail"}</button><span class="chip gr">Cette semaine : ${wkDone}/${wk.length} sessions faites</span>
  </div>
  <div class="card" style="padding:10px;overflow-x:auto"><div style="min-width:900px">
    <div style="display:grid;grid-template-columns:42px repeat(7,minmax(0,1fr))"><div></div>${heads}</div>
    <div style="display:grid;grid-template-columns:42px repeat(7,minmax(0,1fr));position:relative">
      <div style="position:relative;height:${GRID_H}px">${axis}</div>${cols}
    </div>
  </div></div>
  <h2 style="margin-top:22px">Mes créneaux</h2>
  <div class="card">
    <div class="muted tiny" style="margin-bottom:8px">Ajoute tes zones « Je peux réviser » : les sessions se placent toutes seules dedans, et nulle part ailleurs. « Je ne peux pas réviser » retire un morceau d'une zone.</div>
    <div class="row" style="gap:8px;flex-wrap:wrap;align-items:flex-end">
      <label class="field"><span class="tiny muted">Type</span><select id="sl-kind"><option value="yes">Je peux réviser</option><option value="no">Je ne peux pas réviser</option></select></label>
      <label class="field"><span class="tiny muted">Date</span><input id="sl-date" type="date" min="2026-11-30" max="${CUTOFF}" value="${today < "2026-11-30" ? "2026-11-30" : today > CUTOFF ? CUTOFF : today}"></label>
      <label class="field"><span class="tiny muted">De</span><input id="sl-s" type="time" value="14:00"></label>
      <label class="field"><span class="tiny muted">À</span><input id="sl-e" type="time" value="16:00"></label>
      <label class="field"><span class="tiny muted">Répéter</span><select id="sl-rep"><option value="once">Une seule fois</option><option value="daily">Tous les jours jusqu'au 5 janv.</option><option value="weekly">Chaque semaine (même jour)</option></select></label>
      <label class="field"><span class="tiny muted">Note (facultatif)</span><input id="sl-label" type="text" placeholder="ex. sport, travail" maxlength="40"></label>
      <button class="btn pri" id="sl-add">Ajouter</button>
    </div>
    <div id="sl-err" class="tiny" style="color:var(--ko);margin-top:6px"></div>
    ${mySlots.length ? `<div style="display:grid;gap:6px;margin-top:10px">${mySlots.map((x) => `<div class="row" style="justify-content:space-between;align-items:center;gap:8px"><span><span class="chip ${x.kind === "yes" ? "ok" : "gr"}">${x.kind === "yes" ? "Je peux" : "Indispo"}</span> ${esc(fd.format(new Date(x.date + "T00:00")).replace(".", ""))} · ${esc(x.s)}–${esc(x.e)}${x.rep === "daily" ? " · tous les jours" : x.rep === "weekly" ? " · chaque semaine" : ""}${x.label ? " · " + esc(x.label) : ""}</span><button class="btn" data-del="${esc(x.id)}">Supprimer</button></div>`).join("")}</div>` : ""}
  </div>
  <h2 style="margin-top:22px">Sessions de la semaine</h2>
  <div class="grid" style="gap:10px">${list || `<div class="empty">Aucune session cette semaine : ajoute une zone « Je peux réviser » dans « Mes créneaux ».</div>`}</div>
`;

  const after = () => {
    // Mode « + » : on glisse sur un jour pour créer une zone « Je peux réviser » (arrondie à 15 min, 30 min minimum).
    document.getElementById("pl-add")?.addEventListener("click", () => { planState.add = !planState.add; rerender(); });
    if (planState.add) document.querySelectorAll("#view [data-day]").forEach((col) => col.addEventListener("pointerdown", (ev) => {
      if (ev.button > 0 || ev.target.closest("[data-del]")) return; ev.preventDefault();
      const rect = col.getBoundingClientRect(), minOf = (y) => Math.max(GRID_START, Math.min(GRID_END, GRID_START + Math.round(((y - rect.top) / PX) * 4) * 15));
      const a = minOf(ev.clientY); let b = a;
      const box = document.createElement("div");
      box.style.cssText = "position:absolute;left:0;right:0;background:var(--okbg);border:2px solid var(--ok);border-radius:4px;opacity:.7;pointer-events:none;z-index:5;font-size:.7rem;padding:1px 4px";
      col.appendChild(box);
      const draw = () => { const s0 = Math.min(a, b), e0 = Math.max(a, b); box.style.top = top(s0) + "px"; box.style.height = ((e0 - s0) / 60) * PX + "px"; box.textContent = `${hm(s0)} – ${hm(e0)}`; };
      const move = (e2) => { b = minOf(e2.clientY); draw(); };
      const up = () => {
        window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up);
        const s0 = Math.min(a, b), e0 = Math.max(a, b);
        if (e0 - s0 < 30) { box.remove(); return; }
        addSlot({ kind: "yes", date: col.dataset.day, s: hm(s0), e: hm(e0), rep: "once", label: "" });
        planState.add = false; rerender();
      };
      window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); draw();
    }));
    document.querySelectorAll("#view input[data-pt]").forEach((cb) => cb.addEventListener("change", () => {
      setDone(cb.dataset.pt, cb.checked); rerender();
    }));
    const $ = (id) => document.getElementById(id);
    $("sl-add")?.addEventListener("click", () => {
      const slot = { kind: $("sl-kind").value, date: $("sl-date").value, s: $("sl-s").value, e: $("sl-e").value, rep: $("sl-rep").value, label: $("sl-label").value.trim() };
      if (!slot.date || !slot.s || !slot.e) { $("sl-err").textContent = "Renseigne la date et les deux heures."; return; }
      if (slot.date < "2026-11-30" || slot.date > CUTOFF) { $("sl-err").textContent = "Choisis une date entre le 30 novembre et le 5 janvier."; return; }
      if (toMin(slot.e) <= toMin(slot.s)) { $("sl-err").textContent = "L'heure de fin doit être après l'heure de début."; return; }
      addSlot(slot); rerender();
    });
    document.querySelectorAll("#view [data-del]").forEach((b) => b.addEventListener("click", () => { removeSlot(b.dataset.del); rerender(); }));
    document.querySelectorAll("#view [data-pw]").forEach((b) => b.addEventListener("click", () => {
      const w = new Date(planState.week); w.setDate(w.getDate() + 7 * Number(b.dataset.pw)); planState.week = w; rerender();
    }));
  };
  return { html, after };
}
