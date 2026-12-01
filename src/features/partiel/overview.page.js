import { D } from "../../core/services/app-data.js";
import { ring } from "../../core/components/ring.js";
import { esc } from "../../core/utils/dom.js";
import { daysUntil, fmtLong } from "../../core/utils/format.js";
import { CUTOFF, FIRST_DAY, MATS, PROGRAMMES, QUESTIONS, SAVOIRS } from "./partiel.data.js";
import { readiness, hoursOf, groupsOf } from "./partiel.stats.js";
import { buildSessions, deadlineOf, hm } from "./planning.utils.js";
import { sessionHref } from "./session.page.js";

// « Centre de contrôle » : une page pour savoir où tu en es — prochain contrôle, ce qui est à faire
// maintenant, retards, préparation par matière (d'après tes notes de compétences), charge par jour.
const DONE_KEY = "revise.partiel.v1";
const loadDone = () => { try { return JSON.parse(localStorage.getItem(DONE_KEY) || "{}"); } catch (e) { return {}; } };
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fd = new Intl.DateTimeFormat("fr-FR", { weekday: "short", day: "numeric", month: "short" });
const addDays = (s, n) => { const [y, m, d] = s.split("-").map(Number); return iso(new Date(y, m - 1, d + n)); };

const fh = (n) => String(n).replace(".", ","); // 4.5 -> 4,5
const H = (l) => fh(hoursOf(l));
const when = (d) => { const n = daysUntil(d); return n === 0 ? "aujourd'hui" : n === 1 ? "demain" : n < 0 ? "passé" : `dans ${n} jours`; };
const tone = (n) => (n <= 2 ? "ko" : n <= 6 ? "wa" : "gr");
const bar = (v, c) => `<div class="bar" style="margin-top:4px"><i style="width:${Math.max(0, Math.min(100, v))}%;${c ? `background:${c}` : ""}"></i></div>`;
const stat = (label, value, sub, cls = "") => `<div class="card" style="padding:14px"><div class="muted tiny">${label}</div><div style="font-weight:800;font-size:1.5rem;margin-top:2px" class="${cls}">${value}</div><div class="muted tiny">${sub}</div></div>`;

// Échéances du calendrier de l'app pour une matière (source unique des dates).
const appEvents = (m) => (D.cal?.evenements || []).filter((e) => e.matiere === m && e.date && daysUntil(e.date) >= 0 && e.date <= CUTOFF).sort((a, b) => a.date.localeCompare(b.date));

export function controlCenter() {
  const now = new Date(), today = iso(now), nowMin = now.getHours() * 60 + now.getMinutes();
  const st = loadDone(), { sessions } = buildSessions(), mats = Object.keys(MATS);
  const isDone = (s) => !!st[s.id];
  const isPast = (s) => s.iso < today || (s.iso === today && s.e <= nowMin);
  const late = sessions.filter((s) => isPast(s) && !isDone(s));
  const doneL = sessions.filter(isDone), next = sessions.find((s) => !isDone(s) && !isPast(s));
  const todayL = sessions.filter((s) => s.iso === today);
  const rd = Object.fromEntries(mats.map((m) => [m, readiness(m)]));
  const nAll = mats.reduce((a, m) => a + rd[m].n, 0), mastAll = mats.reduce((a, m) => a + rd[m].mastered, 0), ratedAll = mats.reduce((a, m) => a + rd[m].rated, 0);
  const global = nAll ? Math.round(mats.reduce((a, m) => a + rd[m].pct * rd[m].n, 0) / nAll) : 0;
  const exams = mats.map((m) => ({ m, d: deadlineOf(m) })).filter((x) => x.d && daysUntil(x.d) >= 0).sort((a, b) => a.d.localeCompare(b.d));
  const nextExam = exams[0];

  // ── 1. Bandeau : prochain contrôle + chiffres clés
  const hero = `<div class="card" style="display:flex;gap:22px;align-items:center;flex-wrap:wrap;border-left:4px solid ${nextExam ? MATS[nextExam.m].c : "var(--line)"}">
    ${ring(global, "var(--acc)")}
    <div style="flex:1;min-width:240px"><div class="muted tiny">Prochain contrôle</div>
      <div style="font-weight:800;font-size:1.35rem;margin:2px 0">${nextExam ? `${esc(MATS[nextExam.m].nom)} <span class="chip ${tone(daysUntil(nextExam.d))}">${when(nextExam.d)}</span>` : "Plus de contrôle avant le 17 décembre"}</div>
      <div class="muted">${nextExam ? esc(fmtLong(nextExam.d)) + " · " : ""}Préparation globale : <b>${global} %</b> (${mastAll}/${nAll} compétences maîtrisées)</div></div>
    ${next ? `<a class="btn pri" href="${sessionHref(next.id)}">Prochaine session →</a>` : ""}</div>`;
  const kpis = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin:12px 0">
    ${stat("Sessions faites", `${doneL.length}/${sessions.length}`, `${H(doneL)} h sur ${H(sessions)} h prévues`)}
    ${stat("En retard", late.length, late.length ? `${H(late)} h à rattraper` : "rien en retard", late.length ? "ko" : "")}
    ${stat("Aujourd'hui", `${todayL.filter(isDone).length}/${todayL.length}`, todayL.length ? `${H(todayL)} h prévues` : "aucune session")}
    ${stat("Compétences notées", `${ratedAll}/${nAll}`, `${nAll - ratedAll} pas encore notées`)}</div>`;

  // ── 2. À faire maintenant
  const rowOf = (s) => `<div class="row" style="gap:10px;align-items:center;flex-wrap:wrap;${isDone(s) ? "opacity:.55;" : ""}"><span class="muted" style="min-width:104px">${hm(s.s)} – ${hm(s.e)}</span><b style="color:${MATS[s.m].c}">${esc(MATS[s.m].nom)}</b><span style="flex:1;min-width:160px">${esc(s.t)}</span>${isDone(s) ? `<span class="chip ok">fait</span>` : `<a class="btn sm" href="${sessionHref(s.id)}">Ouvrir</a>`}</div>`;
  const nowBlock = `<div class="card"><h3 style="margin:0 0 10px">Aujourd'hui</h3>${todayL.length ? `<div style="display:grid;gap:8px">${todayL.map(rowOf).join("")}</div>` : `<div class="muted">Pas de session aujourd'hui.${next ? ` Prochaine : ${esc(fd.format(new Date(next.iso + "T00:00")))} à ${hm(next.s)}.` : ""}</div>`}</div>`;

  // ── 3. Alertes
  const alerts = [];
  if (late.length) alerts.push(`<li><span class="chip ko">${late.length} en retard</span> ${late.slice(0, 3).map((s) => `<a href="${sessionHref(s.id)}">${esc(MATS[s.m].nom)} — ${esc(s.topic)}</a>`).join(", ")}${late.length > 3 ? "…" : ""} · <a href="#/partiel/planning">voir le planning</a></li>`);
  mats.forEach((m) => { const e = exams.find((x) => x.m === m); if (e && daysUntil(e.d) <= 2) { const w = rd[m].groups.filter((g) => g.n && g.pct < 50).length; alerts.push(`<li><span class="chip wa">${esc(MATS[m].nom)} ${when(e.d)}</span> préparation ${rd[m].pct} %${w ? ` · ${w} thème(s) sous 50 %` : ""}</li>`); } });
  if (ratedAll < nAll) alerts.push(`<li><span class="chip gr">${nAll - ratedAll} compétences sans note</span> note-les en fin de session ou dans <a href="#/partiel/maitrise">Maîtrise</a></li>`);
  alerts.push(`<li><span class="chip gr">${QUESTIONS.length} point à surveiller</span> <a href="#qc-confirm" data-open="qc-confirm">voir</a></li>`);
  const alertBlock = `<div class="card"><h3 style="margin:0 0 10px">À surveiller</h3><ul style="margin:0;padding-left:18px;display:grid;gap:8px">${alerts.join("")}</ul></div>`;

  // ── 4. Cartes par matière
  const card = (m) => {
    const c = MATS[m].c, r = rd[m], ss = sessions.filter((s) => s.m === m), sd = ss.filter(isDone), ex = exams.find((x) => x.m === m), nx = ss.find((s) => !isDone(s) && !isPast(s));
    const weak = r.groups.filter((g) => g.n && g.pct < 100).sort((a, b) => a.pct - b.pct).slice(0, 2);
    const over = !ex; // contrôle passé ou hors période
    return `<div class="card" style="border-top:3px solid ${c};${over ? "opacity:.7" : ""}">
      <div class="row" style="gap:12px;align-items:center">${ring(r.pct, c)}<div style="flex:1;min-width:0"><b style="color:${c}">${esc(MATS[m].nom)}</b>
        <div class="tiny muted">${ex ? `${esc(fd.format(new Date(ex.d + "T00:00")).replace(".", ""))} · ` : ""}${ex ? `<span class="chip ${tone(daysUntil(ex.d))}">${when(ex.d)}</span>` : "contrôle passé ou après le 17 déc."}</div></div></div>
      <div style="margin-top:12px" class="tiny"><div class="row" style="justify-content:space-between"><span>Sessions</span><span>${sd.length}/${ss.length} · ${H(sd)} h / ${H(ss)} h</span></div>${bar(ss.length ? (100 * sd.length) / ss.length : 0, c)}</div>
      <div style="margin-top:8px" class="tiny"><div class="row" style="justify-content:space-between"><span>Compétences</span><span>${r.mastered}/${r.n} maîtrisées · ${r.rated} notées</span></div>${bar(r.n ? (100 * r.mastered) / r.n : 0, "var(--ok)")}</div>
      ${weak.length ? `<div class="tiny" style="margin-top:10px"><div class="muted">Points faibles</div>${weak.map((g) => `<div class="row" style="justify-content:space-between;gap:8px"><span>${esc(g.g)}</span><b>${g.pct} %</b></div>`).join("")}</div>` : `<div class="tiny muted" style="margin-top:10px">${r.n ? "Tout est maîtrisé." : "Pas de compétences listées."}</div>`}
      <div class="row" style="gap:6px;margin-top:12px;flex-wrap:wrap">${nx ? `<a class="btn sm pri" href="${sessionHref(nx.id)}">Prochaine session</a>` : ""}${SAVOIRS[m]?.length ? `<a class="btn sm" href="#/partiel/maitrise/${m}">Compétences</a>` : ""}</div></div>`;
  };

  // ── 5. Charge par jour (barres : prévu / fait) + repères de contrôles
  const days = []; for (let d = FIRST_DAY; d <= CUTOFF; d = addDays(d, 1)) days.push(d);
  const maxH = Math.max(1, ...days.map((d) => hoursOf(sessions.filter((s) => s.iso === d))));
  const chart = `<div class="card"><h3 style="margin:0 0 4px">Charge par jour</h3><div class="muted tiny" style="margin-bottom:12px">Heures de révision prévues (gris) et faites (couleur) · contrôles repérés par le nom de la matière</div>
    <div style="display:flex;gap:6px;align-items:flex-end;overflow-x:auto;padding-bottom:4px">${days.map((d) => {
      const L = sessions.filter((s) => s.iso === d), tot = hoursOf(L), dn = hoursOf(L.filter(isDone)), CH = 120;
      const ev = mats.filter((m) => exams.some((x) => x.m === m && x.d === d) || deadlineOf(m) === d);
      return `<div style="flex:1;min-width:34px;text-align:center"><div class="tiny muted" style="height:16px">${tot ? fh(tot) + " h" : ""}</div>
        <div title="${esc(fd.format(new Date(d + "T00:00")))} : ${fh(dn)} h faites sur ${fh(tot)} h" style="position:relative;height:${CH}px;display:flex;align-items:flex-end;justify-content:center"><div style="width:70%;height:${Math.round((tot / maxH) * CH)}px;background:var(--surface2);border-radius:6px 6px 0 0;position:relative;overflow:hidden"><div style="position:absolute;bottom:0;left:0;right:0;height:${tot ? Math.round((dn / tot) * 100) : 0}%;background:var(--ok)"></div></div></div>
        <div class="tiny" style="margin-top:4px;${d === today ? "font-weight:800;color:var(--acc)" : ""}">${d.slice(8)}/${d.slice(5, 7)}</div>
        <div style="min-height:20px;display:flex;flex-direction:column;align-items:center">${ev.map((m) => `<span class="chip" style="padding:0 6px;font-size:.65rem;margin-top:2px;background:${MATS[m].c}33;color:${MATS[m].c};white-space:nowrap" title="Contrôle ${esc(MATS[m].nom)}">${esc(MATS[m].court)}</span>`).join("")}</div></div>`;
    }).join("")}</div></div>`;

  // ── 6. Fiches des contrôles (dates du calendrier, précisions des mails, programme) + à confirmer
  const fiche = (m) => {
    const p = PROGRAMMES[m], evs = appEvents(m);
    return `<details class="card" style="margin:8px 0"><summary style="cursor:pointer"><b style="color:${MATS[m].c}">${esc(MATS[m].nom)}</b> <span class="muted tiny">· ${esc(p.format)}</span></summary>
      <ul style="margin:10px 0 0;padding-left:18px;display:grid;gap:6px">${evs.length ? evs.map((e) => `<li><b>${esc(e.titre)}</b> — ${esc(fmtLong(e.date))} <span class="chip ${tone(daysUntil(e.date))}">${when(e.date)}</span><div class="muted tiny">${esc(e.poids || "")}${e.detail ? ` · ${esc(e.detail)}` : ""}</div></li>`).join("") : `<li class="muted">Aucune échéance à venir avant le 17 décembre dans le calendrier.</li>`}</ul>
      ${p.mails.length ? `<div class="muted tiny" style="margin-top:8px">Précisions des mails : ${p.mails.map(esc).join(" · ")}</div>` : ""}
      <div style="margin-top:8px"><b>Programme</b> : ${p.contenu.map(esc).join(", ")}</div><div class="muted tiny" style="margin-top:6px">${esc(p.note)}</div></details>`;
  };

  const html = `${hero}${kpis}
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:12px">${nowBlock}${alertBlock}</div>
    <h2 style="margin:24px 0 10px">Préparation par matière</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px">${mats.map(card).join("")}</div>
    <h2 style="margin:24px 0 10px">Rythme</h2>${chart}
    <h2 style="margin:24px 0 10px">Fiches des contrôles</h2>${mats.map(fiche).join("")}
    <details class="card" id="qc-confirm" style="margin-top:12px"><summary style="cursor:pointer"><b>À surveiller</b> <span class="muted tiny">· hors de ton contrôle</span></summary><ul style="margin:10px 0 0;padding-left:18px;display:grid;gap:6px">${QUESTIONS.map((q) => `<li>${esc(q)}</li>`).join("")}</ul></details>`;
  const after = () => document.querySelectorAll("#view [data-open]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); const d = document.getElementById(a.dataset.open); if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth", block: "start" }); } }));
  return { html, after };
}
