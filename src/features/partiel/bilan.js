import { esc } from "../../core/utils/dom.js";
import { MATS } from "./partiel.data.js";
import { loadDone, loadLogs } from "./partiel.store.js";
import { buildSessions } from "./planning.utils.js";

// Bilan : tout ce qui a été réellement travaillé = les sessions terminées avec le chrono (journal `log:`) + les sessions du
// planning cochées « faites » sans chrono (durée prévue).
export const fmtDur = (sec) => { if (sec < 60) return `${Math.round(sec)} s`; const m = Math.round(sec / 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}`; };
export const isoOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function entries() {
  const logs = loadLogs(), done = loadDone(), logged = new Set(logs.map((l) => l.sid).filter(Boolean));
  const fromLogs = logs.map((l) => ({ ...l, iso: isoOf(new Date(l.t0)), log: true }));
  const manual = buildSessions().sessions.filter((s) => done[s.id] && !logged.has(s.id)).map((s) => ({ id: s.id, m: s.m, topic: s.topic, cid: s.cid, sid: s.id, iso: s.iso, sec: (s.e - s.s) * 60, t0: new Date(s.iso + "T" + String(Math.floor(s.s / 60)).padStart(2, "0") + ":" + String(s.s % 60).padStart(2, "0")).getTime(), did: [], log: false }));
  return [...fromLogs, ...manual].sort((a, b) => a.t0 - b.t0);
}

export function bilanStats(list = entries()) {
  const perMat = {}, perDay = {};
  list.forEach((e) => { perMat[e.m] = (perMat[e.m] || 0) + e.sec; perDay[e.iso] = (perDay[e.iso] || 0) + e.sec; });
  const total = list.reduce((a, e) => a + e.sec, 0);
  const today = isoOf(new Date());
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); const k = isoOf(d); return { k, d, sec: perDay[k] || 0 }; });
  let streak = 0; for (let d = new Date(); streak < 400; d.setDate(d.getDate() - 1)) { if ((perDay[isoOf(d)] || 0) > 0) streak++; else if (isoOf(d) !== today) break; }
  return { total, n: list.length, perMat, perDay, days, streak };
}

export function bilanHtml(list = entries()) {
  const S = bilanStats(list), max = Math.max(1, ...S.days.map((d) => d.sec)), mats = Object.keys(MATS).filter((m) => S.perMat[m]).sort((a, b) => S.perMat[b] - S.perMat[a]);
  const fd = new Intl.DateTimeFormat("fr-FR", { weekday: "short" });
  const kpi = (v, l) => `<div class="card" style="text-align:center;padding:10px"><div style="font-weight:800;font-size:1.25rem">${v}</div><div class="tiny muted">${l}</div></div>`;
  const bars = S.days.map((d) => `<div style="flex:1;text-align:center"><div style="height:70px;display:flex;align-items:flex-end;justify-content:center"><div style="width:60%;height:${d.sec ? Math.max(6, (d.sec / max) * 100) : 2}%;background:${d.sec ? "var(--acc)" : "var(--line)"};border-radius:4px"></div></div><div class="tiny muted" style="text-transform:capitalize">${esc(fd.format(d.d).replace(".", ""))}</div><div class="tiny">${d.sec ? esc(fmtDur(d.sec)) : "–"}</div></div>`).join("");
  const byMat = mats.length ? mats.map((m) => `<div style="margin-top:6px"><div class="row" style="justify-content:space-between"><span style="color:${MATS[m].c};font-weight:600">${esc(MATS[m].nom)}</span><span class="tiny muted">${esc(fmtDur(S.perMat[m]))}</span></div><div style="height:6px;background:var(--surface2);border-radius:3px"><div style="height:6px;width:${(S.perMat[m] / S.total) * 100}%;background:${MATS[m].c};border-radius:3px"></div></div></div>`).join("") : `<div class="tiny muted" style="margin-top:6px">Pas encore de session terminée.</div>`;
  return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px">
    ${kpi(esc(fmtDur(S.total)), "temps travaillé")}${kpi(S.n, "sessions faites")}${kpi(S.n ? esc(fmtDur(S.total / S.n)) : "–", "durée moyenne")}${kpi(`${S.streak} j`, "jours d'affilée")}</div>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:10px;margin-top:10px">
    <div class="card"><b>7 derniers jours</b><div class="row" style="gap:4px;margin-top:8px;align-items:flex-end">${bars}</div></div>
    <div class="card"><b>Par matière</b>${byMat}</div></div>`;
}
