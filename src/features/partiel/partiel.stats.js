import { SAVOIRS, SESSION_ONLY } from "./partiel.data.js";
import { idOf, load as loadMaitrise } from "./maitrise.page.js";

// Statistiques de préparation, partagées par le centre de contrôle (Vue d'ensemble).
// Même source que l'onglet Maîtrise (notes 0 à 3 par compétence), plus les compétences de SESSION_ONLY
// (Math1-bases2) qui ne sont pas listées dans Maîtrise.
export const groupsOf = (m) => (SAVOIRS[m]?.length ? SAVOIRS[m] : SESSION_ONLY[m] || []);

export function readiness(m, r = loadMaitrise()) {
  const groups = groupsOf(m).map((g) => {
    const ids = g.items.map((t) => idOf(m, g.g, t));
    const sum = ids.reduce((a, id) => a + (r[id] || 0), 0), rated = ids.filter((id) => r[id] !== undefined).length;
    return { g: g.g.replace(/\s*\([^)]*\)\s*$/, ""), n: ids.length, rated, mastered: ids.filter((id) => r[id] === 3).length, pct: ids.length ? Math.round((100 * sum) / (3 * ids.length)) : 0 };
  });
  const n = groups.reduce((a, g) => a + g.n, 0), rated = groups.reduce((a, g) => a + g.rated, 0), mastered = groups.reduce((a, g) => a + g.mastered, 0);
  const pct = n ? Math.round(groups.reduce((a, g) => a + g.pct * g.n, 0) / n) : 0;
  return { pct, n, rated, mastered, groups };
}

export const hoursOf = (list) => Math.round(list.reduce((a, s) => a + (s.e - s.s), 0) / 6) / 10; // en heures, 1 décimale
