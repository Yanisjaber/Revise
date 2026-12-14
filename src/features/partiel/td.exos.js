// Exercices de TD/TP repris tels quels depuis le contenu des séances (énoncé + corrigé masqué).
// Une séance contient des blocs « Exercice N » (titre h2/h3) ; l'énoncé est ce qui précède le <details>, le corrigé est dedans.
import { D } from "../../core/services/app-data.js";

const cache = new Map();
const RE = { ex: /^Exercice\s*(\d+)\s*(?:\(([^)]*)\))?\s*[:—–-]?\s*(.*)$/i, num: /^(\d+)\s*\.\s*()(.*)$/, q: /^Q(\d+)(?:\s*\/\s*Q\d+)?\s*[:—–-]?\s*()(.*)$/i };
function blocks(m, sid, style = "ex") {
  const key = m + "/" + sid + "/" + style;
  const html = D.content?.[m]?.seances?.find((s) => s.id === sid)?.contenu || "";
  if (cache.get(key)?.html === html) return cache.get(key).out;
  const doc = new DOMParser().parseFromString(`<div id="r">${html}</div>`, "text/html").getElementById("r");
  const out = []; let cur = null;
  for (const n of [...doc.childNodes]) {
    const lvl = /^H[1-6]$/.test(n.nodeName) ? +n.nodeName[1] : 0;
    const head = lvl ? n.textContent.trim().match(RE[style]) : null;
    if (head) { cur = { num: +head[1], lvl, titre: (head[3] || head[2] || "").trim(), enonce: "", corrige: "" }; out.push(cur); continue; }
    if (lvl && cur && lvl <= cur.lvl) { cur = null; continue; }
    if (!cur) continue;
    if (n.nodeName === "DETAILS") { const c = n.cloneNode(true); c.querySelector("summary")?.remove(); cur.corrige += c.innerHTML; }
    else cur.enonce += n.outerHTML ?? (n.textContent || "");
  }
  cache.set(key, { html, out });
  return out;
}

// Exercices « banque » de la séance (D.content[m].exercices) : l'énoncé officiel (type texte ou code) est une suite d'éléments
// dont le titre commence par « Exercice N » ; on regroupe les éléments d'un même numéro en un seul exercice.
const escHtml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const truthy = (v) => v === true || v === "true";
function fromItems(m, r) {
  const all = (D.content?.[m]?.exercices || []).filter((e) => e.seance === r.seance && (r.all || truthy(e.officiel)));
  const part = (e) => `${e.enonce || ""}${e.codeStarter ? `<p><b>Code de départ</b></p><pre><code>${escHtml(e.codeStarter)}</code></pre>` : ""}`;
  const corr = (e) => `${e.corrige || ""}${e.reponse ? `<p><b>Réponse :</b> ${escHtml(e.reponse)}</p>` : ""}`;
  if (r.all) return all.map((e, k) => ({ id: `${m}:${r.seance}:i${k}`, titre: e.titre, source: `${r.seance.replace("-", " ").toUpperCase()}`, enonce: part(e), indice: e.indice || "", corrige: corr(e) || "<p class='muted'>Pas de corrigé.</p>" }));
  const groups = new Map();
  for (const e of all) {
    const n = +((e.titre || "").match(/^Exercice\s*(\d+)/i) || [])[1];
    if (!n || n < r.from || n > r.to) continue;
    if (!groups.has(n)) groups.set(n, []);
    groups.get(n).push(e);
  }
  return [...groups.entries()].sort((a, b) => a[0] - b[0]).map(([n, es]) => ({
    id: `${m}:${r.seance}:ex${n}`, titre: es[0].titre.replace(/^Exercice\s*\d+\s*[-—–:]?\s*/i, "") || `Exercice ${n}`, source: `${r.seance.replace("-", " ").toUpperCase()} · exercice ${n}`,
    enonce: es.map((e) => (es.length > 1 ? `<p class="small muted"><b>${escHtml(e.titre)}</b></p>` : "") + part(e)).join(""),
    indice: es.map((e) => e.indice).filter(Boolean).join(" "), corrige: es.map(corr).join("<hr>") || "<p class='muted'>Pas de corrigé.</p>",
  }));
}

// Questions « Qn — … » rangées dans des <div class="ex"> avec un <details> (corrigé) : { seance, divs: true, from, to }
function fromDivs(m, r) {
  const html = D.content?.[m]?.seances?.find((s) => s.id === r.seance)?.contenu || "";
  const doc = new DOMParser().parseFromString(`<div id="r">${html}</div>`, "text/html").getElementById("r");
  const out = [];
  for (const d of doc.querySelectorAll("div.ex")) {
    const lab = d.querySelector("b")?.textContent.trim().match(/^Q(\d+)(?:\s*\/\s*Q?\d+)?/i);
    if (!lab) continue;
    const n = +lab[1];
    if (n < (r.from || 0) || n > (r.to || 9999)) continue;
    const c = d.cloneNode(true);
    const det = c.querySelector("details"); const corr = det ? (det.querySelector("summary")?.remove(), det.innerHTML) : "";
    det?.remove(); c.querySelector("b")?.remove();
    const txt = c.textContent.replace(/^\s*[—–-]\s*/, "").trim();
    out.push({ id: `${m}:${r.seance}:q${n}`, titre: txt.slice(0, 70) + (txt.length > 70 ? "…" : ""), source: `${r.seance} · question ${n}`.replace(/^cm-9[^ ]*/, "Cours"), enonce: c.innerHTML.replace(/^\s*[—–-]\s*/, ""), corrige: corr || "<p class='muted'>Pas de corrigé dans la séance.</p>" });
  }
  return out.sort((a, b) => a.id.localeCompare(b.id, "fr", { numeric: true }));
}

// refs : [{ seance: "td-3", from: 9, to: 14, style?: "num" }] (style "num" : titres « 3. … » au lieu de « Exercice 3 »)
// → liste d'exercices { id, titre, source, enonce, corrige }
export function tdExos(m, refs = []) {
  return refs.flatMap((r) => r.divs ? fromDivs(m, r) : r.items || r.all ? fromItems(m, r) : blocks(m, r.seance, r.style).filter((b) => b.num >= r.from && b.num <= r.to).map((b) => ({
    id: `${m}:${r.seance}:ex${b.num}`, titre: b.titre || `Exercice ${b.num}`, source: `${r.seance.replace("-", " ").toUpperCase()} · ${r.style === "num" ? "partie" : r.style === "q" ? "question" : "exercice"} ${b.num}`,
    enonce: b.enonce, corrige: b.corrige || "<p class='muted'>Pas de corrigé dans la séance.</p>",
  })));
}
