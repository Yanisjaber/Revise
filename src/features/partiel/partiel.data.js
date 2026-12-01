// Données de la page « Partiel » (sans contenu de cours pour l'instant : on organise d'abord).
// Source des dates et programmes : mails de l'université (webmail Synergies), lus le 2026-12-01.
// ok = date confirmée par un mail ; sinon "à confirmer".

// Pour l'instant on ne révise que jusqu'à cette date : tout ce qui est après (janvier) est ignoré.
export const CUTOFF = "2026-12-17";

export const MATS = {
  algo1:  { nom: "Algorithmique 1",      court: "Algo 1", c: "#34a56f" },
  bas:    { nom: "Bas (systèmes)",       court: "BAS", c: "#8b6fd6" },
  sn:     { nom: "Science du numérique", court: "Sc. num", c: "#d65f9b" },
  bases2: { nom: "Math1-bases2",         court: "Bases 2", c: "#4f6fd6" },
  calc1:  { nom: "Math1-calc1",          court: "Calc 1", c: "#3a9bd6" },
};

// Programme de chaque matière, d'après les mails de l'université (1er déc. 2026). Les DATES ne sont
// pas ici : la page les lit dans le calendrier de l'app (D.cal.evenements), source unique.
// mails = précisions horaires des mails (groupes / sections), en plus du calendrier.
export const PROGRAMMES = {
  bas: {
    format: "30 min, carte étudiant obligatoire",
    mails: ["Groupe B : lundi 7 déc., 7h45", "Groupe A : mardi 8 déc., 15h45"],
    note: "La note du CC2 sert aussi de CC3. La partie Architecture n'est pas évaluée (séances annulées). Un étudiant a demandé si le CC du 07/12 était maintenu : pas de réponse lue.",
    contenu: ["CM 1 : bases des systèmes d'exploitation, Unix", "CM 2 : métacaractères et redirections", "CM 3 : expressions régulières, scripts", "CM 4 : programme, processeur, processus", "CM 5 : système de fichiers Unix, mémoire virtuelle", "TD 1 à 4", "TP 1 et 2"],
  },
  sn: {
    format: "QCM de 45 min, 100 % de la note de l'UE (remplace CC1 et CC2)",
    mails: ["Section A : lundi 7 déc., 18h", "Section B : mardi 8 déc., 13h30 (le mail écrit « 7/11 » et « 8/11 » : à vérifier)"],
    note: "Seconde chance facultative à la rentrée. Porte sur les 5 cours (Architecture, Systèmes, Réseaux, Sécurité, Droit du numérique) et les 2 conférences (informatique graphique, calculabilité) faits en présentiel avant les blocages. Dates confirmées par Yanis. Tout est dans l'app (calculabilité = CM 7).",
    contenu: ["Architecture (CM 6)", "Systèmes d'exploitation (CM 2)", "Réseaux (CM 8)", "Sécurité et vie privée en ligne (CM 1)", "Droit du numérique : logiciel libre et RGPD (CM 3-4)", "Informatique graphique (conférence, CM 5)", "Calculabilité (conférence, CM 7)"],
  },
  bases2: {
    format: "CC1 de 30 min en fin de TD",
    mails: ["CC1 : mer. 9 déc. (groupes A et B), jeu. 10 déc. (groupe C)"],
    note: "Programme confirmé : Logique, Ensembles, Applications. Contenu fourni par Yanis (8 PDF : cours de logique, chapitres 1 à 3, polycopié de mathématiques discrètes chap. I à III, feuilles de TD 1 à 3). Sous réserve que ça ait lieu sur place.",
    contenu: ["Logique", "Ensembles", "Applications"],
  },
  algo1: {
    format: "voir le calendrier",
    mails: [],
    note: "Mail du 26/11 : les séances depuis la reprise sont des révisions, aucune notion nouvelle. Notions évaluées = CM 1-3, TD 1-2, TP 1-5.",
    contenu: ["Tests unitaires", "Spécification de fonction", "Tableaux", "Matrices", "Complexité", "CM 1 à 3", "TD 1 et 2", "TP 1 à 5"],
  },
  calc1: {
    format: "devoir en conditions d'examen",
    mails: [],
    note: "Programme confirmé par Yanis : 5 cours et 5 TD, tous dans l'app.",
    contenu: ["CM 1 : langage mathématique et récurrence", "CM 2 : composée de fonctions", "CM 3 : injection, surjection, bijection", "CM 4 : théorème de la bijection", "CM 5 : réciproques trigonométriques", "TD 1 : méthodes de raisonnement et dérivées", "TD 2 : dérivées et composées", "TD 3 : injection, surjection, bijection", "TD 4 : bijection réciproque et logarithme", "TD 5 : arccos, arcsin, arctan"],
  },
};

// Première journée du planning généré (le planning remplit ensuite tous les jours jusqu'à CUTOFF).
export const FIRST_DAY = "2026-12-02";

// Première journée de révision d'une matière (par défaut FIRST_DAY). Algo 1 : seulement à partir du 11 déc.
export const START_DAY = { algo1: "2026-12-11" };

// Charge de travail de chaque matière = nombre de séances au programme du contrôle (contenu réel de l'app).
// Seul critère de répartition des sessions : plus il y a de contenu, plus la matière reçoit de temps
// (pas de bonus par matière, pas de priorité liée à la date du contrôle). Modifiable ici.
//   bas : 5 CM + 4 TD + 2 TP = 11      calc1 : 5 CM + 5 TD = 10      sn : 8 séances (CM 1 à 8) = 8
//   bases2 : 3 chapitres de cours + 3 feuilles de TD fournis par Yanis = 6      algo1 : réduit à 7 sur demande de Yanis (10 séances dans l'app)
export const WORKLOAD = { algo1: 7, bas: 11, sn: 8, bases2: 6, calc1: 10 };

// Façons de travailler un thème, dans l'ordre des tours successifs.
export const MODES = ["relire le cours + faire la fiche", "refaire les exercices de TD / TP", "QCM + flashcards", "à blanc, chronométré"];

// Ce qu'il reste à demander ou confirmer.
export const QUESTIONS = [
  "Validation par la commission du 1er décembre (CFVU) : certains CC d'informatique peuvent encore être annulés (1 à 2 par UE). Rien à faire de ton côté, juste à surveiller.",
];

// ───────── Onglet « Maîtrise » : ce qu'il faut savoir pour chaque contrôle ─────────
// Compétences précises tirées du contenu réel de l'app (titres des cours, exercices, cartes) et des
// programmes des mails. Chaque ligne se note de 0 (pas vu) à 3 (je maîtrise). Un groupe = un thème
// de révision (ses sessions) ; le texte entre parenthèses à la fin du nom d'un groupe est ignoré pour le
// nom du thème. Math1-bases2 : pas dans l'onglet Maîtrise pour l'instant (voir SESSION_ONLY plus bas).
export const SAVOIRS = {
  algo1: [
    { g: "Tests unitaires (CM 1, TD 1, TP 1)", items: [
      "Citer l'objectif du clean code et ses quatre pistes (KISS, règle du boy scout)",
      "Nommer variables et fonctions selon les conventions de l'UE (préfixes booléen / comptage, langue)",
      "Commenter pour expliquer et pour structurer (les 4 sections d'un code long)",
      "Décomposer un programme de haut en bas en fonctions",
      "Factoriser des fonctions qui se ressemblent (ce qui diffère devient un paramètre)",
      "Expliquer ce qu'est un jeu de tests et l'objectif d'une campagne de tests",
      "Écrire des jeux de tests en boîte noire (cas limites : est_bissextile, somme des positifs)",
      "Écrire des jeux de tests en boîte blanche (chaque branche, boucle à 0, 1 et plusieurs tours)",
      "Écrire une fonction de test avec assert et dire pourquoi pas en production",
      "Déboguer guidé par les tests (palindrome, maximum, répétitions) et trouver le test qui révèle un bug",
      "Choisir copie ou modification en place et adapter les tests (effet de bord)",
    ] },
    { g: "Spécification de fonction (CM 2, TD 1, TP 2)", items: [
      "Définir pré-condition et post-condition",
      "Expliquer le contrat de fonction : qui est client, qui est prestataire",
      "Distinguer spécification et implémentation",
      "Spécifier une fonction : division euclidienne, PGCD, puissance, log2, nombre de chiffres, racine carrée entière",
      "Repérer qui perd au contrat (pré-condition ou post-condition trop faible)",
      "Détecter une post-condition trop faible (exemple du tri)",
      "Écrire un test de propriété avec la structure imposée (assert)",
      "Respecter les deux règles des tests de propriété : paramètres constants, un seul return",
      "Écrire est_membre et est_majorant pour spécifier le maximum d'une liste",
      "Utiliser une fonction auxiliaire dans une spécification (est_croissante)",
      "Implémenter selon une spécification : minimum, médiane, indice du minimum, RLE, principe des tiroirs, Lagrange",
      "Comparer tests de propriété, tests unitaires et vérification formelle",
      "Traiter le format d'examen CC3 / CC4 sur les conditions",
    ] },
    { g: "Tableaux (CM 3, TP 3)", items: [
      "Distinguer type abstrait et structure de données",
      "Citer les 3 règles et les 4 opérations du type Tableau (Python restreint)",
      "Expliquer pourquoi append, insert et pop sont interdits",
      "Créer un tableau (creer_tableau) et le parcourir",
      "Échanger deux cases et inverser un tableau",
      "Déplacer un élément sans pop ni insert (fonction deplacer)",
      "Faire une rotation / permutation circulaire d'un tableau",
      "Chercher dans un tableau : première / dernière occurrence, minimum, étendue",
      "Copier et comparer des tableaux sans tomber dans le piège de l'alias",
      "Écrire somme glissante, fusion de tableaux triés, partition autour d'un pivot",
      "Résoudre chat et souris et « chapeau blanc » (encapsulation)",
    ] },
    { g: "Matrices (CM 3, TD 2, TP 4)", items: [
      "Représenter une matrice en Python restreint",
      "Éviter le piège de l'aliasing ([[0]*3]*2)",
      "Afficher et vérifier une matrice ; sommer lignes et colonnes",
      "Calculer la distance de Manhattan et le produit de deux tableaux",
      "Tester la symétrie, calculer la transposée et la somme de deux matrices",
      "Parcourir une grille, faire une rotation, trouver un minimum local",
    ] },
    { g: "Complexité (CM 3, TD 2, TP 5)", items: [
      "Définir la complexité ; distinguer problème, implémentation et algorithme",
      "Mesurer un temps d'exécution et reconnaître O(1), O(log n), O(n), O(n²) d'après les mesures",
      "Compter les opérations d'un programme",
      "Comparer balayage et dichotomie pour la racine carrée entière",
      "Écrire une dichotomie : initialisation, boucle, invariant (racine carrée et cubique entières)",
      "Dérouler la dichotomie sur un exemple (n = 27)",
      "Écrire l'exponentiation rapide",
      "Passer de deux boucles à un seul parcours (somme maximale, plus-value, collier)",
      "Connaître le piège des grands entiers",
      "Citer les complexités usuelles et lire les courbes de croissance",
    ] },
    { g: "Travaux pratiques", items: [
      "TP 1 : IDLE / VS Code / PyCharm, débogage guidé par les tests, miroirs et fonctions mystères",
      "TP 2 : écrire pré/post-conditions et implémenter (division, minimum, médiane, RLE, tiroirs, Lagrange)",
      "TP 3 : tableaux (somme glissante, fusion de tableaux triés, permutation circulaire, chat et souris)",
      "TP 4 : matrices (sommes, Manhattan, symétrie, transposition, grille, rotation, minimum local)",
      "TP 5 : complexité en temps (mesures, comptage, deux boucles vers un parcours)",
    ] },
  ],
  bas: [
    { g: "Système (CM 1)", items: [
      "Définir un système d'exploitation et la machine virtuelle (au sens du cours)",
      "Citer ce qu'apporte chaque génération de SE (0 à 5)",
      "Décrire l'architecture matérielle : carte mère, bus système, périphériques, multi-cœurs",
      "Distinguer les deux modes d'exécution du processeur (utilisateur, noyau)",
      "Nommer les 3 types d'événements asynchrones ; expliquer interruption contre polling ; rôle du timer",
      "Décrire le démarrage (bootstrap) jusqu'à la boucle d'attente",
      "Citer les 5 grandes tâches du SE (processus, mémoire, fichiers, entrées-sorties, communications)",
      "Expliquer la protection : règles de protection, MMU, authentification, autorisation temporaire",
      "Dérouler un appel système en 3 étapes (exemple printf) et citer les 3 façons d'activer les services du SE",
    ] },
    { g: "Commandes Unix (CM 1-2, TD 1, TP 1)", items: [
      "Raconter l'origine d'Unix et sa structure en pelure d'oignon",
      "Définir le shell et lire le format général d'une commande",
      "Lire une syntaxe de commande (notations [ ] | de man) et le code de retour",
      "Définir un fichier Unix et reconnaître les types dans ls -l",
      "Désigner un fichier en chemin absolu et relatif (les deux rôles de /)",
      "Décoder une ligne de ls -l : types, droits des 3 classes, sens de r, w, x sur un répertoire",
      "Distinguer lien physique et lien symbolique (ln et ln -s) ; mesurer l'occupation disque (df, du)",
      "Écrire des modèles de noms de fichiers : *, ?, [liste], [!liste] (et pourquoi les fichiers cachés sont exclus)",
      "Choisir entre apostrophes, guillemets, \\, ; & | $",
      "Prédire l'effet des redirections : >, >>, <, << FIN, 2>, 2>&1, /dev/null et l'ordre (cmd > f 2>&1 contre cmd 2>&1 > f)",
      "Utiliser les 3 unités standard, les filtres, le pipe et la capture `cmd` ou $(cmd)",
      "Archiver avec tar et enchaîner grep, sort, wc, cut, head, tail sur des fichiers de données (TP 1)",
    ] },
    { g: "Expressions régulières (CM 3, TD 2)", items: [
      "Définir une expression régulière ; distinguer le * du shell du * des regex",
      "Écrire une regex pour grep : ancres ^ et $, le point, la répétition \\{n\\}, [liste]",
      "Trouver les lignes qui commencent par, finissent par, sont vides ou ont exactement n caractères",
      "Passer une regex à grep entre apostrophes",
      "Filtrer la sortie de ls avec ls | grep '…'",
      "Extraire un champ de ls -l avec cut, sort et tail (droits, plus gros fichier ordinaire)",
      "Savoir quand le $ n'est pas une ancre (BRE)",
      "Distinguer > et | (fichier ou commande) et envoyer du courrier avec mail (TD 2)",
    ] },
    { g: "Scripts shell (CM 3, TD 3-4, TP 2)", items: [
      "Définir un script ; le lancer de deux façons ; expliquer shell père et shell fils",
      "Utiliser les paramètres positionnels $1… et $#, $?, $$, \"$*\" contre \"$@\"",
      "Affecter une variable (piège des espaces), nom valide, variables prédéfinies",
      "Lever une ambiguïté avec ${var}suite",
      "Écrire une condition (if, test) et un choix avec case",
      "Écrire des boucles while, until et for (for i sans in)",
      "Prédire la sortie d'un script à paramètres ; écrire un script avec for, case et un compteur",
      "Écrire chercher.sh, verif_exec.sh, compare2.sh, parametres.sh (TD 3)",
      "Parcourir une chaîne mot par mot, un fichier ligne par ligne, un répertoire ; lire un fichier à l'envers (TD 4)",
      "Compter des fichiers, trier vers un répertoire cible, filtrer par extension, traduire avec un dictionnaire (TP 2)",
    ] },
    { g: "Programme, processeur, processus (CM 4)", items: [
      "Décrire l'exécution d'un programme : mémoire, registres, instructions du langage machine",
      "Faire la trace pas à pas d'un programme",
      "Expliquer le partage du processeur : commutation de contexte, modes privilégié et restreint, horloge",
      "Décrire un processus : PCB, états, appel système",
      "Appliquer FCFS, SJF, SRT et Round Robin sur un exemple chiffré",
    ] },
    { g: "Système de fichiers Unix et mémoire virtuelle (CM 5)", items: [
      "Utiliser cut, tr et sed",
      "Expliquer les inodes et l'adressage des blocs",
      "Expliquer la pagination et le défaut de page",
      "Appliquer FIFO, LRU et OPT (algorithmes de remplacement de pages)",
    ] },
  ],
  sn: [
    { g: "Architecture (CM 6)", items: [
      "Décrire le modèle de von Neumann",
      "Expliquer machine virtuelle et types de systèmes",
      "Décrire la carte-mère, les bus, le chipset et les périphériques",
      "Décrire le microprocesseur : ALU, unité de commande, registres, jeu d'instructions, horloge, MIPS",
      "Décrire la hiérarchie mémoire",
      "Dérouler l'exécution d'une instruction",
      "Répondre aux 36 questions de cours sur l'architecture : mémoires et unités, bus et débits",
    ] },
    { g: "Systèmes (CM 2)", items: [
      "Expliquer le rôle d'un système d'exploitation",
      "Situer la famille Unix / Linux et l'interpréteur de commandes",
      "Décrire le système de gestion de fichiers et les droits d'accès",
      "Expliquer la gestion des processus",
    ] },
    { g: "Réseaux (CM 8)", items: [
      "Classer un réseau (débit, étendue, transmission, topologie) ; client/serveur et pair à pair",
      "Expliquer le rôle des protocoles",
      "Expliquer adressage et routage",
      "Décrire Internet et TCP/IP",
      "Distinguer IP, MAC, FQDN, URL, ports et DNS",
      "Comparer IPv4 et IPv6",
      "Citer les enjeux de sécurité et de vie privée sur un réseau",
    ] },
    { g: "Sécurité et vie privée en ligne (CM 1)", items: [
      "Expliquer pourquoi ce qui se passe en ligne a des effets réels (il n'y a pas de zone hors du droit)",
      "Dire de quoi l'anonymat en ligne est relatif (vis-à-vis de qui) et pourquoi changer de surnom",
      "Définir identité et vie privée ; dire ce qu'il faut pour identifier quelqu'un à partir de données publiques",
      "Définir la sécurité et dire pourquoi une machine mal protégée met les autres en danger",
      "Appliquer les règles de bon sens (réseaux sociaux, forums)",
      "Expliquer HTTPS et TLS, ce que signifie le cadenas et ses deux erreurs possibles (site frauduleux avec cadenas)",
      "Expliquer l'authentification",
      "Choisir chiffrer ou signer, et avec quelle clef (cryptographie à clefs publiques)",
      "Expliquer les PKI : chaîne de certificats, certificat auto-signé, confiance",
      "Distinguer cheval de Troie, virus et ver ; dire comment s'en protéger",
      "Citer les risques des objets connectés et des capteurs",
    ] },
    { g: "Droit du numérique (CM 3-4)", items: [
      "Distinguer logiciel, code source, binaire et modules",
      "Distinguer droit d'auteur, brevet et licence",
      "Expliquer licences propriétaires et décompilation",
      "Citer les 4 libertés du logiciel libre ; distinguer libre et open source, copyleft",
      "Distinguer GPL, LGPL, BSD et CeCILL",
      "Distinguer libre, gratuit, domaine public, freeware et shareware",
      "Reconnaître une donnée personnelle (identification directe, indirecte, par croisement)",
      "Définir traitement et finalité ; dire qui doit respecter le RGPD",
      "Citer les principes du RGPD, le consentement et les droits des personnes",
      "Expliquer pseudonymisation, AIPD et rôle de la CNIL",
    ] },
    { g: "Informatique graphique (conférence, CM 5)", items: [
      "Décrire un modèle 3D (maillage polygonal)",
      "Citer les trois domaines (modélisation, animation, rendu) et les trois familles d'applications (jeu, film, simulation)",
      "Utiliser les mathématiques de la sphère et les surfaces comme somme de fonctions de distance",
      "Expliquer la déformation de la peau d'un personnage animé",
    ] },
    { g: "Calculabilité (conférence, CM 7)", items: [
      "Poser le problème de correspondance de Post (PCP) : règles du jeu, solution à la main (trois dominos)",
      "Montrer qu'un PCP n'a pas de solution",
      "Chercher systématiquement avec l'arbre de recherche et estimer sa taille",
      "Énoncer le résultat important sur le PCP",
      "Définir calculabilité et décidabilité",
      "Comparer des ensembles infinis : cardinalité de N, Q et R",
      "Faire une diagonalisation (principe, contradiction du programme diagonal)",
      "Expliquer le problème de l'arrêt (indécidable) avec des exemples (division euclidienne, Goldbach pour 50)",
      "Distinguer indécidable et irrésolu",
      "Jeu de la vie de Conway : calculer la génération suivante (block), survie d'une configuration (au CC)",
      "Traiter les questions typiques du CC (document d'indications)",
    ] },
  ],
  calc1: [
    { g: "Méthodes de raisonnement (CM 1, TD 1)", items: [
      "Écrire des assertions avec connecteurs et quantificateurs ; traduire une phrase et sa négation",
      "Nier une proposition avec ∀ et ∃ (et dans quel ordre) ; nier une implication",
      "Écrire la contraposée et raisonner par contraposée (n³ pair)",
      "Raisonner par l'absurde (√2 irrationnel)",
      "Raisonner par disjonction de cas (n(n+1))",
      "Réfuter une proposition universelle par un contre-exemple",
      "Raisonner par analyse-synthèse",
      "Raisonner directement et conclure sur un minimum global (x² + x + 1)",
    ] },
    { g: "Raisonnement par récurrence (CM 1, TD 1)", items: [
      "Énoncer le principe de récurrence (simple et forte) et la propriété de N qui le justifie",
      "Rédiger une récurrence en 3 étapes (initialisation, hérédité, conclusion)",
      "Expliquer pourquoi l'initialisation est indispensable (récurrence sans initialisation)",
      "Prouver 1 + 2 + … + n et la somme des cubes (astuce de l'hérédité)",
      "Prouver la somme des premiers impairs et des carrés par récurrence",
      "Prouver l'inégalité de Bernoulli par récurrence",
      "Prouver une divisibilité par récurrence (10ⁿ − 1 multiple de 3)",
      "Utiliser la factorisation de aⁿ − bⁿ ; lier signe de la dérivée et monotonie",
    ] },
    { g: "Dérivées (TD 1-2)", items: [
      "Connaître les dérivées de référence (fiche de 32 dérivées)",
      "Dériver un produit, un quotient, 1/u, x ln x, x eˣ",
      "Calculer un nombre dérivé par la définition (1/x², 1/√x)",
      "Étudier la dérivabilité à droite en 0",
      "Donner l'équation de la tangente en a",
      "Dériver un produit de trois fonctions (uvw) et calculer une dérivée seconde",
    ] },
    { g: "Composée de fonctions (CM 2, TD 2)", items: [
      "Donner le domaine de définition d'une fonction",
      "Définir g∘f et trouver son domaine (ln(ln x), 1/√(1−x))",
      "Reconnaître et décomposer une composée",
      "Dire que la composition n'est pas commutative",
      "Conclure sur la monotonie d'une composée (croissante ou décroissante)",
      "Utiliser la continuité d'une composée",
      "Trouver un domaine à plusieurs contraintes",
    ] },
    { g: "Dérivée d'une composée (CM 2, TD 2)", items: [
      "Énoncer le théorème de dérivation d'une composée",
      "Dériver eᵘ, ln u, cos u, sin u, √u et uⁿ",
      "Dériver f(−x) et f(x²) avec f dérivable",
      "Décomposer une fonction puis la dériver (règle de la chaîne)",
      "Étudier une fonction avec racine : domaine, dérivée, signe, variations",
    ] },
    { g: "Injection, surjection, bijection (CM 3, TD 3)", items: [
      "Définir image directe f(A) et image réciproque f⁻¹(B)",
      "Calculer f([a,b]) et f⁻¹([c,d]) pour une parabole",
      "Définir injective (deux formes), surjective et bijective",
      "Lire injectivité et surjectivité sur un graphe (droite horizontale)",
      "Définir l'application réciproque et restreindre une fonction pour la rendre bijective",
      "Montrer qu'une bijection homographique est bijective et donner sa réciproque",
      "Relier injection, surjection et cardinaux d'ensembles finis",
      "Étudier antécédents, injectivité, surjectivité et bijectivité de fonctions concrètes (TD 3)",
    ] },
    { g: "Théorème de la bijection (CM 4, TD 4)", items: [
      "Définir la bijection réciproque d'une fonction usuelle",
      "Connaître l'exponentielle et le logarithme népérien et la dérivée de ln",
      "Énoncer le théorème de la bijection (cas dérivable)",
      "Dériver une réciproque, en un point, sans la connaître (racine cubique)",
      "Calculer des réciproques pas à pas (homographie, Argth, Argsh)",
      "Utiliser les propriétés algébriques du logarithme",
    ] },
    { g: "Réciproques trigonométriques (CM 5, TD 5)", items: [
      "Construire arccos, arcsin et arctan et donner leurs domaines",
      "Connaître les valeurs remarquables",
      "Calculer sin(arccos x) et les composées de ce type",
      "Simplifier une composée « dans le mauvais sens » (arcsin(sin x))",
      "Dériver arccos, arcsin, arctan et leurs composées",
      "Utiliser la relation arccos + arcsin = π/2 ; tracer deux composées",
    ] },
  ],
  bases2: [],
};

// Compétences de Math1-bases2 : utilisées seulement dans le bilan des sessions (pas dans l'onglet Maîtrise, à la
// demande de Yanis). Même forme que SAVOIRS. Source : les 8 PDF fournis par Yanis (cours de logique, notes de cours des
// chapitres 1 à 3, chapitres I à III du polycopié de mathématiques discrètes, feuilles de TD 1 à 3).
export const SESSION_ONLY = {
  bases2: [
    { g: "Logique", items: [
      "Distinguer axiome, proposition, théorème, corollaire, lemme, conjecture et définition",
      "Expliquer que les mathématiques visent la cohérence à partir d'axiomes, et que prouver sert aussi à comprendre",
      "Écrire les tables de vérité de la négation, du « et » et du « ou »",
      "Éviter les pièges de la langue courante (négation de « blanc », de « f est nulle »)",
      "Écrire les tables de vérité de l'équivalence ⇔ et de l'implication ⇒",
      "Expliquer pourquoi P ⇒ Q est vraie quand P est fausse, et distinguer ⇒ de « donc »",
      "Écrire P ⇒ Q avec « non » et « ou » ; écrire sa négation (P et non Q)",
      "Écrire la contraposée et la réciproque d'une implication",
      "Appliquer les règles de calcul : involution, tiers exclu, commutativité, associativité, idempotence, distributivité",
      "Utiliser les lois de De Morgan ; utiliser la transitivité de l'implication",
      "Séparer condition nécessaire et condition suffisante ; énoncer une CNS",
      "Définir un prédicat et les quantificateurs ∀, ∃, ∃! ; expliquer la variable muette",
      "Démontrer un « pour tout » (fixer x) et un « il existe » (exhiber un x) ; rédiger « m'est donné ε »",
      "Nier une phrase quantifiée à plusieurs quantificateurs, de gauche à droite",
      "Distinguer fonction nulle, non nulle, qui s'annule, qui ne s'annule pas",
      "Connaître les quatre règles entre quantificateurs et « et » / « ou » (pair / impair, sin / cos)",
      "Permuter ou non les quantificateurs (∀∃ contre ∃∀) ; écrire « f est constante »",
      "Écrire une proposition en langage quantifié et en donner la négation (feuille 1, ex. 1 à 3)",
      "Comparer deux propositions : négation, équivalence ou implication (feuille 1, ex. 4 et 5)",
      "Raisonner par contre-exemple, par déduction, par contraposée (ex. 9) et par l'absurde (√2, ex. 8)",
      "Raisonner par récurrence : sommes, suite à récurrence forte, x + 1/x entier, suite monotone (ex. 6 et 7)",
      "Résoudre une équation par CNS (analyse / synthèse) puis par équivalences (x = √(2 − x), ex. 10)",
      "Montrer une égalité d'ensembles par équivalences ou par double inclusion",
      "Connaître le paradoxe de Richard (culture)",
    ] },
    { g: "Ensembles", items: [
      "Définir un ensemble par extension et par compréhension (feuille 2, ex. 1)",
      "Citer les ensembles de nombres N, N*, Z, Q, R, C et la chaîne d'inclusions ; voir un type Python comme un ensemble",
      "Appliquer les règles : appartenance, objets distincts, ensemble vide",
      "Connaître le paradoxe de Russell",
      "Définir l'inclusion ; distinguer ∈ et ⊆ ; connaître ∅ ⊆ A et A ⊆ A ; utiliser la transitivité",
      "Définir l'égalité d'ensembles par double inclusion",
      "Définir P(A), le décrire pour de petits ensembles, calculer P(∅) et P(P(∅)) (ex. 7)",
      "Définir l'union et l'intersection et leurs propriétés ; définir des ensembles disjoints",
      "Démontrer les distributivités (par le calcul propositionnel ou les fonctions caractéristiques)",
      "Définir la différence et la différence symétrique AΔB",
      "Définir le complémentaire dans un univers ; démontrer les lois de Morgan (ex. 5)",
      "Démontrer E ⊆ F ⇔ E = E ∩ F ⇔ F = E ∪ F ; démontrer des implications entre inclusions (ex. 4)",
      "Définir le produit cartésien, les couples ordonnés et A^k ; représenter E × F",
      "Définir alphabet, mot, longueur, mot vide, A* et A+",
      "Définir concaténation, puissance d'un mot, préfixe, suffixe et langage",
      "Reconnaître et représenter des sous-ensembles de R² : demi-plan, droite, ellipse, deux droites, hyperbole (ex. 1)",
      "Réécrire une région de R² dans les deux ordres des variables (ex. 2)",
      "Écrire A = {1 ≤ i < j ≤ n} dans les deux ordres et calculer la double somme (ex. 3)",
      "Utiliser les fonctions caractéristiques (complémentaire, intersection, réunion) pour démontrer une égalité (ex. 6)",
      "Étudier la différence symétrique : commutative, associative, neutre ∅, chaque partie est son propre opposé",
      "Comparer P(E∩F) et P(E)∩P(F), P(E∪F) et P(E)∪P(F), P(E×F) et P(E)×P(F) (ex. 8)",
    ] },
    { g: "Applications", items: [
      "Définir une application par son graphe : ∀x ∃! y",
      "Distinguer ensemble de départ, d'arrivée, image et antécédent ; reconnaître un graphe qui n'est pas une application",
      "Distinguer application et fonction (domaine de définition)",
      "Définir l'égalité de deux applications ; connaître F^E et le nombre d'applications |F|^|E|",
      "Représenter une application : table, diagramme de Venn, formule, courbe, algorithme",
      "Définir l'image directe f(A), la préimage f⁻¹(B) et Im(f) ; ne pas confondre f⁻¹(B) avec la bijection réciproque",
      "Calculer images et préimages (f(p,q) = p/q, parabole x² − 3x + 2 : discriminant et nombre d'antécédents)",
      "Démontrer les propriétés de f(A∩B), f(A∪B), f⁻¹(C∪D), f⁻¹(F∖C) (ex. 2)",
      "Définir la composition g∘f, sa condition d'existence, son associativité et sa non-commutativité",
      "Connaître l'identité, l'injection canonique et la projection canonique",
      "Connaître la fonction caractéristique et ses propriétés",
      "Définir injective, surjective et bijective ; les tester sur des exemples (√ et x², n+1 sur N, Z et N*)",
      "Démontrer la caractérisation de la bijectivité par f∘g = Id et g∘f = Id (application réciproque unique)",
      "Démontrer qu'une application est bijective : injective et surjective, ou « deviner » la réciproque",
      "Rendre une application surjective en réduisant l'arrivée (f̃ et injection canonique)",
      "Étudier les décalages de suites S_g (surjective) et S_d (injective) et S_g ∘ S_d = Id",
      "Démontrer que (p, q) ↦ 2^p (2q + 1) est bijective de N × N dans N*",
      "Démontrer que la composée de deux bijections est bijective et (g∘f)⁻¹ = f⁻¹∘g⁻¹",
      "Comparer A et f⁻¹(f(A)), B et f(f⁻¹(B)) : inclusions, contre-exemples, cas injectif et surjectif (ex. 3)",
      "Étudier injectivité et surjectivité d'une composée : g∘f injective, g∘f surjective (ex. 5)",
      "Utiliser la composition (conditions pour composer, constante, commutativité) (ex. 4)",
      "Utiliser le graphe d'une application et les projections (ex. 6)",
      "Démontrer le théorème de Cantor : injection E → P(E), pas de bijection (ex. 7)",
    ] },
  ],
};

export const RATES = [
  { v: 0, t: "Pas vu" },
  { v: 1, t: "Fragile" },
  { v: 2, t: "Presque" },
  { v: 3, t: "Maîtrisé" },
];


// Séances de l'app (cours, exercices, QCM, cartes) qui servent à réviser chaque thème : "matière:thème" -> ids de séance.
// Un thème sans entrée (ou sans séance dans l'app) affiche « pas encore de contenu » dans la session.
export const TOPIC_SEANCES = {
  "algo1:Tests unitaires": ["cm-1", "td-1", "tp-1"],
  "algo1:Spécification de fonction": ["cm-2", "td-1", "tp-2"],
  "algo1:Tableaux": ["cm-3", "tp-3"],
  "algo1:Matrices": ["cm-3", "td-2", "tp-5"], // dans l'app : l'id « tp-5 » est le TP 4 (Matrices)
  "algo1:Complexité": ["cm-3", "td-2", "cm-5"], // dans l'app : l'id « cm-5 » est le TP 5 (Complexité en temps)
  "algo1:Travaux pratiques": ["tp-1", "tp-2", "tp-3", "tp-5", "cm-5"],
  "bas:Système": ["cm-1"],
  "bas:Commandes Unix": ["cm-1", "cm-2", "td-1", "tp-1"],
  "bas:Expressions régulières": ["cm-3", "td-2"],
  "bas:Scripts shell": ["cm-3", "td-3", "td-4", "tp-2"],
  "bas:Programme, processeur, processus": ["cm-4"],
  "bas:Système de fichiers Unix et mémoire virtuelle": ["cm-6"], // l'id « cm-6 » est le CM 5
  "sn:Architecture": ["cm-9-mw3r0owe"], // CM 6 (les questions de cours y sont fusionnées)
  "sn:Systèmes": ["cm-2"],
  "sn:Réseaux": ["cm-3"], // l'id « cm-3 » est le CM 8
  "sn:Sécurité et vie privée en ligne": ["cm-1"],
  "sn:Droit du numérique": ["cm-9", "cm-9-mw3que2l"],
  "sn:Informatique graphique": ["cm-9-mw3qq5bf"],
  "sn:Calculabilité": ["cm-9-mx53ntur"], // CM 7 : calculabilité et décidabilité
  "calc1:Méthodes de raisonnement": ["cm-1", "td-1"],
  "calc1:Raisonnement par récurrence": ["cm-1"],
  "calc1:Dérivées": ["td-1", "td-2"],
  "calc1:Composée de fonctions": ["cm-2", "td-2"],
  "calc1:Dérivée d'une composée": ["cm-2", "td-2"],
  "calc1:Injection, surjection, bijection": ["cm-3", "td-3"],
  "calc1:Théorème de la bijection": ["cm-4", "td-4"],
  "calc1:Réciproques trigonométriques": ["cm-5", "td-5"],
  // bases2 : plus de séances de l'app, le contenu vient des documents de Yanis (bases2.content.js)
};
