import { onChange, sync } from "../../core/services/store.js";
import { rerender } from "../../routing/navigation.js";
import { migrateLegacy, resetSessionsOnce } from "./partiel.store.js";
import { controlCenter } from "./overview.page.js";
import { planningPage } from "./planning.page.js";
import { sessionPage } from "./session.page.js";
import { realisePage } from "./realise.page.js";
import { bindRun, runBanner } from "./run.js";
import { coursPage, evalPage, matierePage, matieresPage } from "./matieres.page.js";

// Reprise des données saisies avant la synchronisation, puis un seul nouveau rendu quand la base a répondu
// (les notes, sessions faites et créneaux d'un autre appareil apparaissent alors sans recharger).
migrateLegacy();
resetSessionsOnce();
let premiereSync = sync.status === "ok";
onChange(() => { if (!premiereSync && sync.status === "ok") { premiereSync = true; if (location.hash.startsWith("#/partiel")) rerender(); } });

// Page « Partiel » : trois onglets (Vue d'ensemble = tableau de bord, Matières, Planning) sous une seule
// entrée du menu, plus la page d'une session (#/partiel/session/<id>).
export function partielPage(parts = []) {
  const wrap = (html, after) => ({ html: runBanner() + html, after: () => { bindRun(); return after?.(); } });
  if (parts[0] === "session") { const r = sessionPage(decodeURIComponent(parts.slice(1).join("/"))); return wrap(r.html, r.after); }
  const tab = parts[0] === "realise" ? "realise" : parts[0] === "planning" ? "planning" : parts[0] === "matieres" ? "matieres" : "vue";
  const matieresBody = () => (parts[2] === "eval" ? evalPage(parts[1], +parts[3] || 1) : parts[2] ? coursPage(parts[1], parts[2], parts[3] || "cours") : parts[1] ? matierePage(parts[1]) : matieresPage());
  const body = tab === "realise" ? realisePage() : tab === "planning" ? planningPage() : tab === "matieres" ? matieresBody() : controlCenter();
  const tabs = [["vue", "", "Vue d'ensemble"], ["matieres", "/matieres", "Matières"], ["planning", "/planning", "Planning"], ["realise", "/realise", "Réalisé"]];
  return wrap(`<h1>Partiel</h1><div class="tabs" role="tablist">${tabs.map(([k, h, l]) => `<a role="tab" href="#/partiel${h}" class="${tab === k ? "on" : ""}">${l}</a>`).join("")}</div>${body.html}`, body.after);
}
