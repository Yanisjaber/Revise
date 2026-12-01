import { controlCenter } from "./overview.page.js";
import { maitriseDetail, maitrisePage } from "./maitrise.page.js";
import { planningPage } from "./planning.page.js";
import { sessionPage } from "./session.page.js";

// Page « Partiel » : trois onglets (Vue d'ensemble = centre de contrôle, Planning, Maîtrise) sous une seule
// entrée du menu, plus la page d'une session (#/partiel/session/<id>).
export function partielPage(parts = []) {
  if (parts[0] === "session") return sessionPage(decodeURIComponent(parts.slice(1).join("/")));
  const tab = parts[0] === "planning" ? "planning" : parts[0] === "maitrise" ? "maitrise" : "vue";
  const body = tab === "planning" ? planningPage() : tab === "maitrise" ? (parts[1] ? maitriseDetail(parts[1]) : maitrisePage()) : controlCenter();
  const tabs = [["vue", "", "Vue d'ensemble"], ["planning", "/planning", "Planning"], ["maitrise", "/maitrise", "Maîtrise"]];
  return {
    html: `<h1>Partiel</h1><div class="tabs" role="tablist">${tabs.map(([k, h, l]) => `<a role="tab" href="#/partiel${h}" class="${tab === k ? "on" : ""}">${l}</a>`).join("")}</div>${body.html}`,
    after: body.after,
  };
}
