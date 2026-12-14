// Règles de progression d'un cours de l'onglet « Matières » (aucun accès au navigateur : testable avec node).
//
// État d'un cours : { reads: 0..3, a: { <id question>: [r1, r2, r3] }, ex: { <id exercice>: { n: note sur 10 } } }   (anciennes valeurs 0 | 1 | 2 = raté | en partie | réussi, lues comme 0 | 5 | 10)
//   reads : nombre de lectures du cours (la 1re lecture, puis 2 relectures)
//   a     : réponses aux contrôles de compréhension ; true = juste, false = faux OU « je ne sais pas »
//   ex    : auto-évaluation d'un exercice : 0 raté, 1 en partie, 2 réussi
//
// Contrôle 1 : toutes les questions, débloqué après la 1re lecture.
// Contrôle 2 : seulement les questions ratées ou inconnues au contrôle 1, débloqué après la 2e lecture.
// Contrôle 3 : seulement celles encore ratées au contrôle 2, débloqué après la 3e lecture.
// Score de compréhension /100 : une question juste au contrôle 1 vaut 1, au contrôle 2 vaut 0,6, au contrôle 3
// vaut 0,3, jamais juste vaut 0 ; score = 100 × total / nombre de questions.
export const CREDIT = [1, 0.6, 0.3];
export const MAX_READS = 3;

export const newState = () => ({ reads: 0, a: {}, ex: {} });

export function roundQuestions(course, st, n) {
  let qs = course.controles || [];
  for (let k = 1; k < n; k++) qs = qs.filter((q) => (st.a[q.id] || [])[k - 1] !== true);
  return qs;
}
export const roundDone = (course, st, n) => roundQuestions(course, st, n).every((q) => (st.a[q.id] || [])[n - 1] !== undefined);
export const roundSkipped = (course, st, n) => n > 1 && roundDone(course, st, n - 1) && roundQuestions(course, st, n).length === 0;

// Contrôle n accessible ? (lectures suffisantes + contrôle précédent terminé)
export function controleState(course, st, n) {
  if (st.reads < n) return "locked-read";
  if (n > 1 && !roundDone(course, st, n - 1)) return "locked-prev";
  if (roundSkipped(course, st, n)) return "skipped";
  return roundDone(course, st, n) ? "done" : "open";
}

export function comprehension(course, st) {
  const qs = course.controles || [];
  if (!qs.length || !roundDone(course, st, 1) || st.reads < 1) return null;
  let total = 0;
  for (const q of qs) { const i = (st.a[q.id] || []).findIndex((x) => x === true); if (i >= 0) total += CREDIT[i]; }
  return Math.round((100 * total) / qs.length);
}

// Note sur 10 d'un exercice (undefined = pas encore noté). Accepte l'ancien format 0 | 1 | 2.
export const noteOf = (v) => (v === undefined || v === null ? undefined : typeof v === "number" ? v * 5 : v.n);
export const exosAnswered = (course, st) => (course.exos || []).filter((e) => st.ex[e.id] !== undefined).length;
export const exosDone = (course, st) => (course.exos || []).length > 0 && exosAnswered(course, st) === course.exos.length;
// Note d'exercice sur 100 : les exercices pas encore faits comptent 0. Chaque exercice est noté sur 10 par l'étudiant ; note du cours = moyenne ramenée sur 100.
export const MIN_EXO = 60; // note d'exercice minimale pour qu'un cours compte comme « fini » (débloque les évaluations)
export function exerciseScore(course, st) {
  const xs = course.exos || [];
  if (!xs.length || exosAnswered(course, st) === 0) return null;
  return Math.round((100 * xs.reduce((a, e) => a + (noteOf(st.ex[e.id]) ?? 0) / 10, 0)) / xs.length);
}

// Un cours est « fini » quand sa note d'exercice atteint le minimum (c'est ce qui débloque les évaluations de la matière).
export const MIN_DONE = 0.6; // part minimale des exercices du cours qui doivent avoir été faits (notés), quelle que soit la note
export const minDone = (course) => Math.ceil(MIN_DONE * (course.exos || []).length);
export const courseFinished = (course, st) => exosAnswered(course, st) >= minDone(course) && (exerciseScore(course, st) ?? 0) >= MIN_EXO;
