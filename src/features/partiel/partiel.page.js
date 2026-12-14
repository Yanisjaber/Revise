import { onChange, sync } from "../../core/services/store.js";
import { rerender } from "../../routing/navigation.js";
import { migrateLegacy } from "./partiel.store.js";
import { controlCenter } from "./overview.page.js";
import { maitriseDetail, maitrisePage } from "./maitrise.page.js";
import { planningPage } from "./planning.page.js";
import { sessionPage } from "./session.page.js";
import { coursPage, evalPage, matierePage, matieresPage } from "./matieres.page.js";

// Reprise des données saisies avant la synchronisation, puis un seul nouveau rendu quand la base a répondu
// (les notes, sessions faites et créneaux d'un autre appareil apparaissent alors sans recharger).
migrateLegacy();
let premiereSync = sync.status === "ok";
onChange(() => { if (!premiereSync && sync.status === "ok") { premiereSync = true; if (location.hash.startsWith("#/partiel")) rerender(); } });

// Page « Partiel » : trois onglets (Vue d'ensemble = centre de contrôle, Planning, Maîtrise) sous une seule
// entrée du menu, plus la page d'une session (#/partiel/session/<id>).
export function partielPage(parts = []) {
  if (parts[0] === "session") return sessionPage(decodeURIComponent(parts.slice(1).join("/")));
  const tab = parts[0] === "planning" ? "planning" : parts[0] === "maitrise" ? "maitrise" : parts[0] === "matieres" ? "matieres" : "vue";
  const matieresBody = () => (parts[2] === "eval" ? evalPage(parts[1], +parts[3] || 1) : parts[2] ? coursPage(parts[1], parts[2], parts[3] || "cours") : parts[1] ? matierePage(parts[1]) : matieresPage());
  const body = tab === "planning" ? planningPage() : tab === "maitrise" ? (parts[1] ? maitriseDetail(parts[1]) : maitrisePage()) : tab === "matieres" ? matieresBody() : controlCenter();
  const tabs = [["vue", "", "Vue d'ensemble"], ["matieres", "/matieres", "Matières"], ["planning", "/planning", "Planning"], ["maitrise", "/maitrise", "Maîtrise"]];
  return {
    html: `<h1>Partiel</h1><div class="tabs" role="tablist">${tabs.map(([k, h, l]) => `<a role="tab" href="#/partiel${h}" class="${tab === k ? "on" : ""}">${l}</a>`).join("")}</div>${body.html}`,
    after: body.after,
  };
}
