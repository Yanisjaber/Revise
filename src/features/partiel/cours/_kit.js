// Petits outils communs aux cours : répartition des bonnes réponses et traceur de graphiques SVG.

// Répartit les bonnes réponses sur A, B, C, D (rotation fixe des choix ; la bonne réponse suit).
export function rotate(controles) {
  // Lettre de la bonne réponse : tirage pseudo-aléatoire fixe (graine), mais équilibré (autant de A, B, C, D à une unité près) et jamais le même ordre d'un cours à l'autre.
  const target = controles.map((_, i) => i % 4);
  for (let salt = 0; salt < 200; salt++) {   // on retient le premier tirage sans série de plus de 3 lettres identiques
    let s = (0x9e3779b9 ^ controles.length) + salt * 7919 + [...controles.map((q) => q.q).join("")].reduce((h, ch) => (Math.imul(h, 31) + ch.charCodeAt(0)) | 0, 7); const rnd = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const tg = controles.map((_, i) => i % 4);
    for (let i = tg.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [tg[i], tg[j]] = [tg[j], tg[i]]; }
    let run = 1, max = 1; for (let i = 1; i < tg.length; i++) { run = tg[i] === tg[i - 1] ? run + 1 : 1; max = Math.max(max, run); }
    target.splice(0, target.length, ...tg); if (max <= 3) break;
  }
  controles.forEach((q, i) => { const n = q.c.length, k = (((target[i] % n) - q.r) % n + n) % n; q.c = q.c.map((_, j) => q.c[(j - k + n) % n]); q.r = (q.r + k) % n; });
  return controles;
}

// Q(id, énoncé, [bonne, mauvaise1, mauvaise2, mauvaise3], explication) : la bonne réponse est écrite en premier ; rotate() la répartit ensuite sur A–D.
export const Q = (id, q, c, e) => ({ id, q, c, r: 0, e });
// Applique les corrections (fix : id -> champs à remplacer, ex. {c:[…], r:0}) puis ajoute les questions supplémentaires (extra).
export function withQcm(base, qcm) {
  const fixed = base.map((q) => (qcm.fix[q.id] ? { ...q, ...qcm.fix[q.id] } : q));
  return [...fixed, ...qcm.extra];
}

const COL = { acc: "var(--acc)", ok: "var(--ok)", ko: "var(--ko,#c0392b)", amber: "var(--amber,#b7791f)", mute: "var(--muted)", text: "currentColor" };
const fx = (v) => (Math.round(v * 10) / 10).toString();

// plot : repère + courbes de fonctions, points, droites, textes. Les coordonnées sont celles des maths (x vers la droite, y vers le haut).
//   x:[min,max]  y:[min,max]  curves:[{f, color, dash, from, to, w}]  points:[{x,y,label,color,dx,dy,open}]
//   lines:[{x1,y1,x2,y2,color,dash}]  texts:[{x,y,t,color,anchor}]  ticks:{x:[...],y:[...]}  caption  (w,h = taille)
export function plot(o) {
  const W = o.w || 520, H = o.h || 320, m = { l: 34, r: 14, t: 14, b: 26 };
  const [x0, x1] = o.x, [y0, y1] = o.y;
  const X = (x) => m.l + ((x - x0) / (x1 - x0)) * (W - m.l - m.r);
  const Y = (y) => H - m.b - ((y - y0) / (y1 - y0)) * (H - m.t - m.b);
  let s = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${o.max || W}px" role="img" aria-label="${o.label || "graphique"}">`;
  s += `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="10" fill="none" stroke="var(--line)"/>`;
  const tx = o.ticks?.x ?? [], ty = o.ticks?.y ?? [];
  for (const t of tx) s += `<line x1="${fx(X(t))}" y1="${m.t}" x2="${fx(X(t))}" y2="${H - m.b}" stroke="var(--line)" stroke-dasharray="2 4"/><text x="${fx(X(t))}" y="${H - 8}" text-anchor="middle" font-size="11" fill="${COL.mute}">${o.fmtx ? o.fmtx(t) : t}</text>`;
  for (const t of ty) s += `<line x1="${m.l}" y1="${fx(Y(t))}" x2="${W - m.r}" y2="${fx(Y(t))}" stroke="var(--line)" stroke-dasharray="2 4"/><text x="${m.l - 5}" y="${fx(Y(t) + 4)}" text-anchor="end" font-size="11" fill="${COL.mute}">${o.fmty ? o.fmty(t) : t}</text>`;
  if (y0 <= 0 && y1 >= 0) s += `<line x1="${m.l}" y1="${fx(Y(0))}" x2="${W - m.r}" y2="${fx(Y(0))}" stroke="currentColor" stroke-width="1.4"/>`;
  if (x0 <= 0 && x1 >= 0) s += `<line x1="${fx(X(0))}" y1="${m.t}" x2="${fx(X(0))}" y2="${H - m.b}" stroke="currentColor" stroke-width="1.4"/>`;
  for (const l of o.lines || []) s += `<line x1="${fx(X(l.x1))}" y1="${fx(Y(l.y1))}" x2="${fx(X(l.x2))}" y2="${fx(Y(l.y2))}" stroke="${COL[l.color] || l.color || COL.mute}" stroke-width="${l.w || 1.6}"${l.dash ? ` stroke-dasharray="${l.dash}"` : ""}/>`;
  for (const c of o.curves || []) {
    const a = Math.max(x0, c.from ?? x0), b = Math.min(x1, c.to ?? x1), N = 260; let d = "", pen = false, prev = null;
    for (let i = 0; i <= N; i++) {
      const x = a + ((b - a) * i) / N; let y; try { y = c.f(x); } catch (e) { y = NaN; }
      if (!Number.isFinite(y) || y < y0 - (y1 - y0) || y > y1 + (y1 - y0) || (prev !== null && Math.abs(y - prev) > (y1 - y0) * 0.9)) { pen = false; prev = Number.isFinite(y) ? y : null; continue; }
      d += (pen ? "L" : "M") + fx(X(x)) + " " + fx(Y(y)) + " "; pen = true; prev = y;
    }
    s += `<path d="${d}" fill="none" stroke="${COL[c.color] || c.color || COL.acc}" stroke-width="${c.w || 2.4}"${c.dash ? ` stroke-dasharray="${c.dash}"` : ""} stroke-linejoin="round"/>`;
  }
  for (const p of o.points || []) s += `<circle cx="${fx(X(p.x))}" cy="${fx(Y(p.y))}" r="4.2" fill="${p.open ? "var(--surface)" : COL[p.color] || p.color || COL.ko}" stroke="${COL[p.color] || p.color || COL.ko}" stroke-width="2"/>${p.label ? `<text x="${fx(X(p.x) + (p.dx ?? 7))}" y="${fx(Y(p.y) + (p.dy ?? -7))}" font-size="12" fill="${COL[p.color] || p.color || COL.ko}" font-weight="700">${p.label}</text>` : ""}`;
  for (const t of o.texts || []) s += `<text x="${fx(X(t.x))}" y="${fx(Y(t.y))}" text-anchor="${t.anchor || "start"}" font-size="${t.size || 12.5}" fill="${COL[t.color] || t.color || COL.text}"${t.bold ? ' font-weight="700"' : ""}>${t.t}</text>`;
  s += `</svg>`;
  return `<figure>${s}${o.caption ? `<figcaption class="small muted">${o.caption}</figcaption>` : ""}</figure>`;
}
