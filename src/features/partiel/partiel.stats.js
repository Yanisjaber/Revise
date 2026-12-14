// Statistiques partagées par la vue d'ensemble.
export const hoursOf = (list) => Math.round(list.reduce((a, s) => a + (s.e - s.s), 0) / 6) / 10; // en heures, 1 décimale
