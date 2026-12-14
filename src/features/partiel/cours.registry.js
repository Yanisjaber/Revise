// Liste des cours de l'onglet « Matières » (découpage décidé le 2026-12-14) : 24 cours en tout.
//   calc1 5 · bases2 3 · algo1 4 · bas 5 · sn 7
// `sources` = séances de l'app dont le cours est tiré (les séances d'origine ne sont jamais modifiées) ;
// `load` charge le contenu rédigé (src/features/partiel/cours/<id>.js) ; absent = « cours à venir ».
// Dans l'app, certains identifiants de séance sont trompeurs : algo1 `tp-5` = TP4, `cm-5` = TP5 ; bas `cm-6` = CM5 ;
// sn `cm-3` = CM8 (Réseaux).
import { tdExos } from "./td.exos.js";
export const COURS = {
  calc1: [
    { id: "calc1-1", td: [{ seance: "td-1", from: 1, to: 3 }], titre: "Langage mathématique et récurrence", sources: ["cm-1", "td-1 (raisonnements)"], load: () => import("./cours/calc1-1.js") },
    { id: "calc1-2", td: [{ seance: "td-2", from: 4, to: 8 }], titre: "Dérivées et fonctions composées", sources: ["td-1 (dérivées)", "cm-2", "td-2"], load: () => import("./cours/calc1-2.js") },
    { id: "calc1-3", td: [{ seance: "td-3", from: 9, to: 14 }], titre: "Image, injection, surjection, bijection", sources: ["cm-3", "td-3"], load: () => import("./cours/calc1-3.js") },
    { id: "calc1-4", td: [{ seance: "td-4", from: 15, to: 18 }], titre: "Bijection réciproque, exponentielle et logarithme", sources: ["cm-4", "td-4"], load: () => import("./cours/calc1-4.js") },
    { id: "calc1-5", td: [{ seance: "td-5", from: 19, to: 22 }], titre: "Réciproques des fonctions trigonométriques", sources: ["cm-5", "td-5"], load: () => import("./cours/calc1-5.js") },
  ],
  bases2: [
    { id: "bases2-1", titre: "Logique et raisonnements", sources: ["cm-1", "cm-2", "td-1", "polycopié chap. 1"], load: () => import("./cours/bases2-1.js") },
    { id: "bases2-2", titre: "Ensembles", sources: ["cm-3", "td-2", "polycopié chap. 2"], load: () => import("./cours/bases2-2.js") },
    { id: "bases2-3", titre: "Applications", sources: ["cm-4", "td-3", "polycopié chap. 3"], load: () => import("./cours/bases2-3.js") },
  ],
  algo1: [
    { id: "algo1-1", td: [{ seance: "td-1", from: 1, to: 5, items: true }, { seance: "tp-1", from: 1, to: 8, items: true }], titre: "Habitudes d'écriture et tests unitaires", sources: ["cm-1", "td-1 (tests)", "tp-1"], load: () => import("./cours/algo1-1.js") },
    { id: "algo1-2", td: [{ seance: "td-1", from: 6, to: 9, items: true }, { seance: "tp-2", from: 1, to: 10, items: true }], titre: "Spécification de fonction", sources: ["cm-2", "td-1 (spécification)", "tp-2"], load: () => import("./cours/algo1-2.js") },
    { id: "algo1-3", td: [{ seance: "tp-3", from: 1, to: 8, items: true }, { seance: "td-2", from: 1, to: 6, items: true }, { seance: "tp-5", all: true }], titre: "Tableaux et matrices", sources: ["cm-3 (tableaux, matrices)", "tp-3", "td-2 (matrices)", "tp-5 (= TP4)"], load: () => import("./cours/algo1-3.js") },
    { id: "algo1-4", td: [{ seance: "td-2", from: 7, to: 9, items: true }, { seance: "cm-5", from: 1, to: 6, items: true }], titre: "Complexité", sources: ["cm-3 (complexité)", "td-2 (complexité)", "cm-5 (= TP5)"], load: () => import("./cours/algo1-4.js") },
  ],
  bas: [
    { id: "bas-1", titre: "Systèmes d'exploitation et bases d'Unix", sources: ["cm-1"], td: [{ seance: "cm-1", all: true }, { seance: "tp-1", from: 3, to: 3, style: "ex" }], load: () => import("./cours/bas-1.js") },
    { id: "bas-2", titre: "Shell : commandes, métacaractères et redirections", sources: ["cm-2", "td-1", "tp-1 (début)"], td: [{ seance: "td-1", from: 1, to: 10, style: "ex" }, { seance: "td-2", from: 1, to: 2, style: "ex" }, { seance: "tp-1", from: 1, to: 2, style: "ex" }, { seance: "tp-1", from: 5, to: 5, style: "ex" }], load: () => import("./cours/bas-2.js") },
    { id: "bas-3", titre: "Expressions régulières et filtres", sources: ["cm-3 (regex)", "td-2", "cm-6 (= CM5, cut/tr/sed)", "tp-1 (grep, sort, cut)"], td: [{ seance: "td-2", from: 3, to: 5, style: "ex" }, { seance: "tp-1", from: 4, to: 4, style: "ex" }, { seance: "tp-1", from: 6, to: 7, style: "ex" }], load: () => import("./cours/bas-3.js") },
    { id: "bas-4", titre: "Scripts shell", sources: ["cm-3 (scripts)", "td-3", "td-4", "tp-2"], td: [{ seance: "td-3", from: 1, to: 8, style: "ex" }, { seance: "td-4", from: 1, to: 4, style: "ex" }, { seance: "tp-2", from: 1, to: 6, style: "ex" }], load: () => import("./cours/bas-4.js") },
    { id: "bas-5", titre: "Processus, processeur, fichiers et mémoire", sources: ["cm-4", "cm-6 (= CM5, inodes, pagination)"], td: [{ seance: "cm-4", all: true }, { seance: "cm-6", all: true }], load: () => import("./cours/bas-5.js") },
  ],
  sn: [
    { id: "sn-1", titre: "Architecture", sources: ["cm-9-mw3r0owe (CM6)"], td: [{ seance: "cm-9-mw3r0owe", divs: true, from: 1, to: 36 }], load: () => import("./cours/sn-1.js") },
    { id: "sn-2", titre: "Systèmes", sources: ["cm-2 (CM2)"], td: [{ seance: "cm-2", all: true }], load: () => import("./cours/sn-2.js") },
    { id: "sn-3", titre: "Réseaux", sources: ["cm-3 (= CM8)"], td: [{ seance: "cm-3", all: true }], load: () => import("./cours/sn-3.js") },
    { id: "sn-4", titre: "Sécurité", sources: ["cm-1 (CM1)"], td: [{ seance: "cm-1", all: true }], load: () => import("./cours/sn-4.js") },
    { id: "sn-5", titre: "Droit du numérique", sources: ["cm-9 (CM3 licences)", "cm-9-mw3que2l (CM4 RGPD)"], td: [{ seance: "cm-9", all: true }, { seance: "cm-9-mw3que2l", all: true }], load: () => import("./cours/sn-5.js") },
    { id: "sn-6", titre: "Informatique graphique", sources: ["cm-9-mw3qq5bf (CM5)"], td: [{ seance: "cm-9-mw3qq5bf", all: true }], load: () => import("./cours/sn-6.js") },
    { id: "sn-7", titre: "Calculabilité", sources: ["cm-9-mx53ntur (CM7)"], td: [{ seance: "cm-9-mx53ntur", divs: true, from: 1, to: 7 }], load: () => import("./cours/sn-7.js") },
  ],
};

export const findCours = (m, id) => (COURS[m] || []).find((c) => c.id === id);

// Le contenu (cours, évaluations, corrigés) est lu dans la base (table partiel_contenu, voir supabase/schema_partiel_contenu.sql)
// quand l'utilisateur est connecté ; sinon, ou si la ligne manque, on retombe sur les modules du dépôt.
const dbRows = {};
async function fromDb(kind, key, col) {
  const { sync } = await import("../../core/services/store.js");
  if (!sync.client || !sync.user) return null;
  const ck = kind + ":" + key; if (dbRows[ck] !== undefined) return dbRows[ck];
  try {
    let q = sync.client.from("partiel_contenu").select("id,ordre,data").eq("kind", kind);
    q = col === "matiere" ? q.eq("matiere", key).order("ordre") : q.eq("id", key);
    const { data, error } = await q;
    if (error || !data || !data.length) return null;   // pas mis en cache : on réessaiera
    return (dbRows[ck] = data);
  } catch (e) { return null; }
}

const cache = {};
// Charge le contenu d'un cours (null si pas encore rédigé).
export async function loadCours(m, id) {
  const meta = findCours(m, id);
  if (!meta || !meta.load) return null;
  if (!cache[id]) { const rows = await fromDb("cours", id, "id"); cache[id] = rows ? rows[0].data : (await meta.load()).default; }
  const mod = cache[id], td = meta.td ? tdExos(m, meta.td) : [];
  return { ...meta, ...mod, titre: meta.titre, exos: [...td, ...(mod.exos || [])] };
}

// Évaluations blanches d'une matière (3 sujets de 1h30) : base (partiel_contenu) ou, à défaut, src/features/partiel/evals/<matière>.js. Absent = à venir.
export const loadEvals = async (m) => {
  const rows = await fromDb("eval", m, "matiere");
  if (rows) return rows.map((r) => r.data);
  try { return (await import(`./evals/${m}.js`)).default; } catch (e) { return null; }
};
