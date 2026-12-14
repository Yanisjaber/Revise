// Cours « Processus, processeur, fichiers et mémoire » (BAS, cours 5). Sources (jamais modifiées) : bas cm-4, cm-6 (= CM5 : inodes, pagination).
import { rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/bas-5.js";
const r = String.raw;

const COL = { P1: "rgba(96,165,250,.55)", P2: "rgba(34,197,94,.55)", P3: "rgba(245,158,11,.60)" };

// États d'un processus.
function etats() {
  const b = (x, y, t, f) => `<rect x="${x}" y="${y}" width="120" height="40" rx="20" fill="${f}" stroke="var(--line)"/><text x="${x + 60}" y="${y + 25}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${t}</text>`;
  const a = (d, t, tx, ty) => `<path d="${d}" fill="none" stroke="var(--acc)" stroke-width="1.8" marker-end="url(#fe)"/><text x="${tx}" y="${ty}" font-size="11" fill="currentColor">${t}</text>`;
  return `<svg viewBox="0 0 560 230" style="width:100%;max-width:620px" role="img" aria-label="États d'un processus"><defs><marker id="fe" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs>`
    + b(30, 40, "PRÊT", "rgba(96,165,250,.35)") + b(400, 40, "ÉLU (en cours)", "rgba(34,197,94,.35)") + b(215, 170, "BLOQUÉ", "rgba(239,68,68,.30)")
    + a("M150 50 C250 20 300 20 400 50", "choisi par le SE", 215, 26) + a("M400 70 C300 100 250 100 150 70", "fin de quantum (interruption)", 190, 108)
    + a("M470 80 C470 150 400 185 335 190", "attend un événement / E/S", 395, 172) + a("M215 190 C120 190 90 130 90 82", "événement arrivé", 28, 160)
    + `<text x="14" y="18" font-size="11.5" fill="var(--muted)">(création) → PRÊT   ·   Un bloqué ne repasse jamais directement à ÉLU</text><text x="14" y="222" font-size="11.5" fill="var(--muted)">(fin) : exit → le SE récupère les ressources et détruit le processus</text></svg>`;
}

// Diagrammes de Gantt de 4 politiques.
function gantt() {
  const rows = [["FCFS", [["P1", 10, 12], ["P2", 12, 13], ["P3", 13, 13.25]]], ["SJF", [["P1", 10, 12], ["P3", 12, 12.25], ["P2", 12.25, 13.25]]], ["SRT", [["P1", 10, 10.1], ["P2", 10.1, 10.25], ["P3", 10.25, 10.5], ["P2", 10.5, 11.35], ["P1", 11.35, 13.25]]], ["Round Robin (q = 0,5)", [["P1", 10, 10.5], ["P2", 10.5, 11], ["P3", 11, 11.25], ["P1", 11.25, 11.75], ["P2", 11.75, 12.25], ["P1", 12.25, 13.25]]]];
  const X0 = 150, W = 390, X = (t) => X0 + ((t - 10) / 3.25) * W;
  let s = `<svg viewBox="0 0 560 220" style="width:100%;max-width:620px" role="img" aria-label="Chronogrammes FCFS SJF SRT RR">`;
  [10, 11, 12, 13].forEach((t) => (s += `<line x1="${X(t)}" y1="26" x2="${X(t)}" y2="190" stroke="var(--line)" stroke-dasharray="2 4"/><text x="${X(t)}" y="206" text-anchor="middle" font-size="11" fill="var(--muted)">${t}.00</text>`));
  rows.forEach(([n, seg], i) => {
    const y = 30 + i * 40;
    s += `<text x="14" y="${y + 20}" font-size="12" font-weight="700" fill="currentColor">${n}</text>`;
    seg.forEach(([p, a, b]) => { s += `<rect x="${X(a)}" y="${y}" width="${Math.max(X(b) - X(a), 2)}" height="28" fill="${COL[p]}" stroke="var(--surface,#0e1420)"/>` + (X(b) - X(a) > 18 ? `<text x="${(X(a) + X(b)) / 2}" y="${y + 19}" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">${p}</text>` : ""); });
  });
  return s + "</svg>";
}

// Pagination : pages virtuelles → cadres physiques.
function pagination() {
  const pages = [[0, 0], [1, 3], [2, null], [3, 2], [4, null], [5, null], [6, 1]];
  let s = `<svg viewBox="0 0 560 270" style="width:100%;max-width:620px" role="img" aria-label="Table des pages"><defs><marker id="fg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs><text x="40" y="16" font-size="12" font-weight="700" fill="var(--acc)">Pages virtuelles</text><text x="360" y="16" font-size="12" font-weight="700" fill="var(--ok)">Mémoire physique (cadres)</text>`;
  pages.forEach(([p, c], i) => {
    const y = 26 + i * 34;
    s += `<rect x="40" y="${y}" width="120" height="28" rx="5" fill="${c === null ? "rgba(148,163,184,.15)" : "rgba(96,165,250,.35)"}" stroke="var(--line)"/><text x="100" y="${y + 19}" text-anchor="middle" font-size="12" fill="currentColor">page ${p}${c === null ? " (disque)" : ""}</text>`;
    if (c !== null) s += `<line x1="160" y1="${y + 14}" x2="358" y2="${26 + c * 34 + 14}" stroke="var(--acc)" stroke-width="1.6" marker-end="url(#fg)"/>`;
  });
  [0, 1, 2, 3].forEach((c) => (s += `<rect x="360" y="${26 + c * 34}" width="150" height="28" rx="5" fill="rgba(34,197,94,.30)" stroke="var(--line)"/><text x="435" y="${26 + c * 34 + 19}" text-anchor="middle" font-size="12" fill="currentColor">cadre ${c}</text>`));
  return s + `<text x="200" y="262" font-size="11.5" fill="currentColor">Accès à une page « disque » = défaut de page : le SE doit la charger.</text></svg>`;
}

// Inode : 10 adresses directes + 3 indirections.
function inode() {
  const row = (y, t, f) => `<rect x="20" y="${y}" width="190" height="24" rx="4" fill="${f}" stroke="var(--line)"/><text x="115" y="${y + 16}" text-anchor="middle" font-size="12" fill="currentColor">${t}</text>`;
  const bloc = (x, y, t, f) => `<rect x="${x}" y="${y}" width="${t.length * 7 + 14}" height="24" rx="4" fill="${f}" stroke="var(--line)"/><text x="${x + (t.length * 7 + 14) / 2}" y="${y + 16}" text-anchor="middle" font-size="11.5" fill="currentColor">${t}</text>`;
  const ar = (y1, y2, xend) => `<line x1="210" y1="${y1}" x2="${xend}" y2="${y2}" stroke="var(--acc)" stroke-width="1.6" marker-end="url(#fh)"/>`;
  return `<svg viewBox="0 0 560 240" style="width:100%;max-width:620px" role="img" aria-label="Inode"><defs><marker id="fh" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs>`
    + `<text x="20" y="16" font-size="12" font-weight="700" fill="var(--acc)">INODE (sans le nom !)</text>`
    + row(26, "type, droits, nb de liens", "rgba(148,163,184,.25)") + row(52, "propriétaire, groupe, taille, dates", "rgba(148,163,184,.25)") + row(78, "10 adresses DIRECTES", "rgba(34,197,94,.35)") + row(104, "1 adresse indirection SIMPLE", "rgba(96,165,250,.35)") + row(130, "1 adresse indirection DOUBLE", "rgba(245,158,11,.35)") + row(156, "1 adresse indirection TRIPLE", "rgba(239,68,68,.30)")
    + ar(90, 90, 300) + bloc(300, 78, "10 blocs de données", "rgba(34,197,94,.35)")
    + ar(116, 116, 300) + bloc(300, 104, "bloc d'adresses → 256 blocs", "rgba(96,165,250,.35)")
    + ar(142, 142, 300) + bloc(300, 130, "→ 256 blocs d'adresses → 256² blocs", "rgba(245,158,11,.35)")
    + ar(168, 168, 300) + bloc(300, 156, "→ … → 256³ blocs", "rgba(239,68,68,.30)")
    + `<text x="20" y="206" font-size="11.5" fill="currentColor">Taille maximale : 10 + 256 + 256² + 256³ = 16 843 018 blocs.</text><text x="20" y="224" font-size="11.5" fill="currentColor">Le nom du fichier est dans le RÉPERTOIRE (nom → n° d'inode).</text></svg>`;
}

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Ce cours ouvre le capot : (1) un <b>programme</b> n'est, pour le processeur, qu'une suite d'<b>instructions</b> en binaire ; (2) le SE <b>partage un seul processeur</b> entre plusieurs <b>processus</b> grâce à la <b>commutation de contexte</b>, aux <b>modes privilégié/restreint</b> et à l'<b>horloge</b> ; (3) un <b>ordonnanceur</b> choisit qui s'exécute ; (4) sur le disque, un fichier est décrit par un <b>inode</b> ; (5) la <b>mémoire virtuelle</b> fait croire à chaque programme qu'il a toute la mémoire qu'il veut.</div>

<h3>1. Savoir-faire : les bases utiles</h3>
<ul class="sum"><li>Un <b>octet</b> = 8 bits = 2 chiffres hexadécimaux (<code>0x00</code> à <code>0xFF</code>).</li><li>Cours 1 : <b>modes user/kernel</b>, <b>interruption</b>, <b>appel système</b>, <b>processus</b>, <b>MMU</b>.</li><li>Savoir suivre un programme pas à pas (valeur des variables à chaque ligne).</li></ul>

<h3>2. Qu'est-ce qu'un programme pour un processeur ?</h3>
<p>Pour le programmeur, un programme est du <b>code source</b> (C, Python…). Pour le <b>processeur</b>, il n'existe qu'un <b>langage machine</b> : des instructions en binaire (écrites en hexadécimal pour les lire). Passer du C au langage machine, via le <b>langage d'assemblage</b>, s'appelle la <b>compilation</b>.</p>
<table class="tbl"><tr><th></th><th>Langage de programmation (C…)</th><th>Langage machine</th></tr><tr><td>Données</td><td>variables, structures</td><td><b>registres</b> et zones de <b>mémoire</b> entre deux adresses</td></tr><tr><td>Code</td><td>conditions, boucles, fonctions</td><td>suite d'<b>instructions atomiques</b> : calcul sur de petits registres, déplacement de données, <b>saut</b> (conditionnel ou non)</td></tr></table>
<div class="def"><span class="bt">Définition · mémoire</span>Suite finie de <b>cases</b> contenant chacune <b>1 octet</b>, repérée par son <b>adresse</b>. Deux opérations seulement : <code>read(adresse)</code> et <code>write(adresse, valeur)</code> (l'ancienne valeur est perdue).</div>
<div class="def"><span class="bt">Définition · processeur (CPU)</span>Composant qui exécute des instructions <b>l'une après l'autre</b>, en boucle : « charger la prochaine instruction ; l'exécuter ». Il contient une <b>ALU</b> (calculs arithmétiques et logiques) et une mémoire interne : les <b>registres</b> (r0…r15, de taille fixe), le <b>pc</b> (<i>program counter</i> : adresse de l'instruction courante) et des <b>flags</b> (ex. le flag Z).</div>
<table class="tbl"><tr><th>Famille d'instruction</th><th>Exemples</th></tr><tr><td>Déplacement de données</td><td><code>mov [0x01], %r0</code> (mémoire → registre) ; <code>mov %r0, %r1</code></td></tr><tr><td>Calcul</td><td><code>add $1, %r0</code> ; <code>cmp $2, %r0</code> (Z = 1 si égaux, 0 sinon)</td></tr><tr><td>Saut</td><td><code>jnz 2</code> : si Z = 0, saute à l'instruction 2 ; sinon passe à la suivante</td></tr><tr><td>Autre</td><td><code>syscall</code> : appel système, le SE reprend la main</td></tr></table>
<div class="ex"><span class="bt">Dérouler un programme à la main</span> (la case <code>0x01</code> contient 0)
<pre><code>0: mov [0x01], %r0     3: cmp $2, %r0
1: mov %r0, %r1        4: jnz 2
2: add $1, %r0         5: syscall</code></pre>
<table class="tbl"><tr><th>Instruction exécutée</th><th>r0</th><th>r1</th><th>Z</th><th>Suivante</th></tr>
<tr><td>0 : mov [0x01], %r0</td><td>0</td><td>–</td><td>–</td><td>1</td></tr><tr><td>1 : mov %r0, %r1</td><td>0</td><td>0</td><td>–</td><td>2</td></tr><tr><td>2 : add $1, %r0</td><td>1</td><td>0</td><td>–</td><td>3</td></tr><tr><td>3 : cmp $2, %r0 (1 ≠ 2)</td><td>1</td><td>0</td><td>0</td><td>4</td></tr><tr><td>4 : jnz 2 (Z = 0 → saut)</td><td>1</td><td>0</td><td>0</td><td>2</td></tr><tr><td>2 : add $1, %r0</td><td>2</td><td>0</td><td>0</td><td>3</td></tr><tr><td>3 : cmp $2, %r0 (2 = 2)</td><td>2</td><td>0</td><td>1</td><td>4</td></tr><tr><td>4 : jnz 2 (Z = 1 → rien)</td><td>2</td><td>0</td><td>1</td><td>5</td></tr><tr><td>5 : syscall</td><td>2</td><td>0</td><td>1</td><td>(SE)</td></tr></table>
<b>Une boucle = un saut en arrière + un état qui change</b> (r0 passe de 1 à 2 : c'est ce qui permet de s'arrêter).</div>
<p><b>Exécution directe</b> : le programme est la suite d'instructions exécutée (C, C++, Rust). <b>Indirecte</b> : un programme intermédiaire traduit le code (interprète : Python, bash ; compilation à la volée JIT : Java, JavaScript).</p>

<h3>3. Partager un processeur : commutation de contexte</h3>
<p>Le SE est lui-même un programme, le plus privilégié (premier lancé, accès total au matériel). S'il occupe le CPU, comment exécuter les autres ? Réserver un cœur au SE serait un gâchis (et impossible avec un seul cœur). Solution : <b>sauvegarder son état, exécuter l'autre programme, puis restaurer son état</b>.</p>
<div class="def"><span class="bt">Définition · commutation de contexte</span>Sauvegarde de l'<b>état d'exécution du CPU</b> (registres, pc, flags) en mémoire externe pour pouvoir <b>reprendre le programme plus tard</b>.</div>
<table class="tbl"><tr><th>Problème</th><th>Mécanisme</th></tr>
<tr><td>Un programme qui écrit n'importe où en mémoire peut casser les autres (données, instructions) ou le SE</td><td>Le SE alloue une <b>zone mémoire</b> à chaque programme ; le CPU a un <b>mode privilégié</b> (SE) et un <b>mode restreint</b> (utilisateur) qui interdit l'accès hors de sa zone et l'accès direct au matériel</td></tr>
<tr><td>Un programme qui ne termine jamais garderait le CPU</td><td><b>Interruption matérielle</b> : le SE programme l'<b>horloge</b> avant de lancer un programme pour qu'elle interrompe à l'instant voulu</td></tr></table>

<h3>4. Les processus</h3>
<div class="def"><span class="bt">Programme / processus</span>Un <b>programme</b> est <b>passif</b> (instructions et données, souvent sur disque). Un <b>processus</b> est un programme <b>en cours d'exécution</b> : il manipule la mémoire vive et les registres.</div>
<p>Le SE garde tout ce qui concerne un processus dans son <b>PCB</b> (<i>Process Control Block</i>) : identifiant, <b>état</b>, privilèges, registres sauvegardés, zones mémoire, statistiques (temps CPU), autres ressources (fichiers, réseau…).</p>
<figure>${etats()}</figure>
<table class="tbl"><tr><th>Transition</th><th>Cause</th></tr><tr><td>(création) → Prêt</td><td>le processus vient d'être créé</td></tr><tr><td>Prêt → Élu</td><td>choisi par le SE</td></tr><tr><td>Élu → Prêt</td><td>interruption (<b>fin de quantum</b>)</td></tr><tr><td>Élu → Bloqué</td><td>attente d'un événement ou lancement d'une E/S</td></tr><tr><td>Bloqué → Prêt</td><td>fin de l'événement attendu</td></tr></table>
<h4>L'appel système en 6 temps</h4>
<ol class="steps"><li>Le processus écrit sa requête en mémoire.</li><li>Il génère une <b>interruption logicielle</b> (instruction <code>syscall</code> en x86-64).</li><li>Le SE reprend la main, <b>passe en mode privilégié</b>.</li><li>Il exécute son code de gestion, puis (peut-être plus tard) écrit la réponse en mémoire.</li><li>Il sauvegarde son état, passe le CPU en mode restreint, restaure celui du processus.</li><li>Le processus lit la réponse.</li></ol>
<p><b>Cycle de vie :</b> un processus crée un processus <b>fils</b> par <code>fork</code> ou <code>clone</code> ; chacun a un <b>parent</b> ; <code>init</code> est lancé à la fin du démarrage ; pour se terminer un processus fait <code>exit</code> : le SE récupère ses ressources puis le détruit.</p>

<h3>5. L'ordonnancement</h3>
<p>L'<b>ordonnanceur</b> décide à qui donner le CPU. Trois objectifs souvent en tension : <b>performance</b> (CPU utilisé à des calculs utiles, algorithme très rapide), <b>équité</b>, <b>réactivité</b> (les processus interactifs répondent vite).</p>
<div class="def"><span class="bt">Quantum et préemption</span>Le <b>quantum</b> est le temps maximum de CPU consécutif ; s'il est dépassé, une interruption d'horloge rend la main au SE. On parle de <b>préemption</b> quand un processus peut être interrompu en cours d'exécution.</div>
<table class="tbl"><tr><th>Politique</th><th>Principe</th><th>Préemptive ?</th></tr><tr><td><b>FCFS / FIFO</b></td><td>le premier arrivé est servi, dans l'ordre</td><td>non</td></tr><tr><td><b>SJF</b> (Shortest Job First)</td><td>le plus court d'abord</td><td>non</td></tr><tr><td><b>SRT</b> (Shortest Remaining Time)</td><td>on interrompt si un processus de temps restant plus court arrive</td><td>oui</td></tr><tr><td><b>Round Robin</b> (tourniquet)</td><td>même quantum pour chacun, à tour de rôle, en file</td><td>oui</td></tr><tr><td><b>Files à priorités</b> (UNIX)</td><td>priorité qui baisse avec le temps CPU consommé</td><td>oui</td></tr></table>
<div class="note"><span class="bt">Round Robin : choisir le quantum</span>Quantum <b>trop court</b> : trop de commutations de contexte, ralentissement. <b>Trop long</b> : équivalent à FCFS. Typiquement 10 à 100 ms ; on le choisit pour que ~80 % des cycles CPU se terminent avant la fin du quantum. Adapté aux systèmes interactifs.</div>
<div class="ex"><span class="bt">Exemple : 3 processus, 4 politiques</span>P1 arrive à 10.00 (durée 2.00) ; P2 à 10.10 (1.00) ; P3 à 10.25 (0.25) ; changement de contexte instantané. <b>Temps de séjour = fin − arrivée.</b>
<figure>${gantt()}</figure>
<table class="tbl"><tr><th>Politique</th><th>Fins P1 / P2 / P3</th><th>Séjour moyen</th></tr><tr><td>FCFS</td><td>12.00 / 13.00 / 13.25</td><td>(2.00 + 2.90 + 3.00)/3 ≈ <b>2,63</b></td></tr><tr><td>SJF</td><td>12.00 / 13.25 / 12.25</td><td>(2.00 + 3.15 + 2.00)/3 ≈ <b>2,38</b></td></tr><tr><td>SRT</td><td>13.25 / 11.35 / 10.50</td><td>(3.25 + 1.25 + 0.25)/3 ≈ <b>1,58</b></td></tr><tr><td>Round Robin (q = 0,5)</td><td>13.25 / 12.25 / 11.25</td><td>(3.25 + 2.15 + 1.00)/3 ≈ <b>2,13</b></td></tr></table>
<b>SRT</b> donne le meilleur temps moyen mais exige de connaître les durées à l'avance ; <b>FCFS</b> est le plus simple mais pénalise les courts arrivés derrière un long.</div>
<h4>Taux d'occupation du CPU</h4>
<p>Taux d'occupation = temps où l'UC est occupée / temps total. Exemple (quantum 5 UT, commutation = 2 UT) : P1 = CPU 4 → E/S disque 8 → CPU 8 ; P2 = CPU 3 → E/S réseau 15 → CPU 2 ; P3 = CPU 10. Occupation : 27 UT de calcul + 9 commutations × 2 = 45 UT sur 45 → <b>100 %</b>. <b>Sans P3</b> : plus de processus prêt pour combler les attentes d'E/S, le CPU est inactif : 25 UT sur 29 → <b>82 %</b>.</p>

<h3>6. Le système de fichiers : l'inode</h3>
<div class="def"><span class="bt">Définition · fichier, inode</span>Un fichier Unix est une <b>suite finie d'octets</b> stockée dans des <b>blocs</b> du disque. À chaque fichier est associée une petite table, l'<b>inode</b> (nœud d'index), qui décrit le fichier : <b>type et droits, nombre de liens, propriétaire et groupe, taille, dates</b> (dernière modification du fichier, de l'inode, dernier accès) et les <b>adresses des blocs de données</b> (10 directes + 3 indirections). <b>Le nom du fichier n'est PAS dans l'inode.</b></div>
<table class="tbl"><tr><th>Bloc</th><th>Contenu du disque</th></tr><tr><td>0</td><td>bloc de boot</td></tr><tr><td>1</td><td><b>superbloc</b> : date, nombre max de fichiers, taille du SF, pointeur sur la liste des blocs libres</td></tr><tr><td>2 … k</td><td><b>table des inodes</b></td></tr><tr><td>k+1 …</td><td>blocs de données</td></tr></table>
<p>Chaque inode est repéré par son <b>numéro</b> (le n° 2 est la racine) ; <code>ls -li</code> les affiche. Le nombre d'inodes — donc de fichiers — est fixé à la création du système de fichiers.</p>
<figure>${inode()}</figure>
<h4>Adressage : combien de blocs ? (256 adresses par bloc)</h4>
<table class="tbl"><tr><th>Taille du fichier</th><th>Ce qui est utilisé</th></tr><tr><td>≤ 10 blocs</td><td>seulement les adresses <b>directes</b> de l'inode</td></tr><tr><td>≤ 10 + 256 = 266 blocs</td><td>+ indirection <b>simple</b> (1 bloc d'adresses)</td></tr><tr><td>≤ 10 + 256 + 256² = 65 802 blocs</td><td>+ indirection <b>double</b></td></tr><tr><td>maximum : 10 + 256 + 256² + 256³ = 16 843 018 blocs</td><td>+ indirection <b>triple</b></td></tr></table>
<p>Chaque niveau d'indirection <b>multiplie par 256</b> le nombre de blocs adressables. (Avec des blocs de 4 Ko : environ 64 Go au maximum.)</p>
<div class="def"><span class="bt">Définition · répertoire</span>Un <b>répertoire</b> est un fichier qui contient le <b>nom</b> des éléments qu'il renferme et leurs <b>numéros d'inodes</b> (avec toujours <code>.</code> lui-même et <code>..</code> son parent). C'est pourquoi <b>supprimer un fichier demande le droit w sur le répertoire</b>, et pourquoi un <b>lien physique</b> n'est qu'une nouvelle entrée (nom, même n° d'inode) dans un répertoire.</div>
<table class="tbl"><tr><th>Nom</th><th>N° d'inode</th></tr><tr><td><code>.</code></td><td>8186182</td></tr><tr><td><code>..</code></td><td>1784306</td></tr><tr><td><code>REP</code></td><td>8333283</td></tr><tr><td><code>fich1.txt</code></td><td>8186211</td></tr></table>

<h3>7. La mémoire virtuelle</h3>
<div class="def"><span class="bt">Définition · mémoire virtuelle</span>L'ensemble des informations potentiellement accessibles : elle permet d'utiliser la mémoire secondaire (disque) comme si c'était de la RAM. Objectifs : un <b>espace d'adressage indépendant</b> de la mémoire physique, et exécuter des programmes <b>plus gros que la RAM</b> (chargement partiel, <b>à la demande</b>).</div>
<div class="def"><span class="bt">Définition · pagination</span>Allocation d'une mémoire physique faite de parties <b>non contiguës</b>. La mémoire physique est découpée en blocs de taille fixe, les <b>cadres</b> (pages physiques) ; la mémoire virtuelle est découpée en blocs de même taille, les <b>pages</b>. <b>Une page virtuelle peut correspondre à n'importe quel cadre.</b></div>
<p>La <b>MMU</b> traduit une adresse virtuelle en adresse physique avec la <b>table des pages</b> de chaque processus : <b>adresse virtuelle = (n° de page, déplacement)</b> → <b>adresse physique = (n° de cadre, même déplacement)</b>. Seul le numéro change.</p>
<figure>${pagination()}</figure>
<div class="ex"><span class="bt">Traduction</span>Pages de 4096 octets : l'adresse « page 1, déplacement 100 » est traduite par la table en « cadre 3, déplacement 100 », soit \(3\times4096+100=12\,388\). Un accès à la page 2 (absente) provoque un <b>défaut de page</b>.</div>
<div class="def"><span class="bt">Défaut de page et pagination à la demande</span>Accès à une page qui n'est pas en mémoire physique : l'instruction est interrompue et le SE (1) cherche la page sur le disque et la charge ; (2) s'il n'y a plus de cadre libre, choisit une <b>victime</b>, la <b>sauvegarde sur disque seulement si elle a été modifiée</b>, et la remplace ; (3) <b>relance l'instruction</b>.</div>
<table class="tbl"><tr><th>Algorithme</th><th>Page remplacée</th></tr><tr><td><b>OPT</b></td><td>celle dont la <b>prochaine référence est la plus tardive</b> : le meilleur, inapplicable (on ne connaît pas le futur), sert de référence</td></tr><tr><td><b>RANDOM</b></td><td>au hasard</td></tr><tr><td><b>FIFO</b></td><td>celle qui est <b>en mémoire depuis le plus longtemps</b> (date de chargement)</td></tr><tr><td><b>LRU</b></td><td>celle dont la <b>dernière utilisation est la plus ancienne</b></td></tr></table>
<div class="ex"><span class="bt">Exemple chiffré · 3 cadres</span>Références : <code>7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1</code> (mémoire vide au départ : les 3 premiers accès sont des défauts). Défauts : <b>OPT 9</b>, <b>LRU 12</b>, <b>FIFO 15</b>. OPT ne peut pas faire pire. <b>Piège</b> : FIFO regarde la date de <b>chargement</b>, LRU la date de dernière <b>utilisation</b> : une page ancienne mais très utilisée peut être évincée par FIFO, pas par LRU.</div>

<h3>8. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Les points clés</span>
<ul class="sum">
<li>Le CPU boucle : charger l'instruction (adresse dans le <b>pc</b>), l'exécuter ; instructions = déplacer, calculer, sauter. Boucle = saut en arrière + état qui change.</li>
<li>Le SE partage le CPU par <b>commutation de contexte</b>, <b>zones mémoire + modes privilégié/restreint</b> et <b>interruption d'horloge</b>.</li>
<li>Processus décrit par son <b>PCB</b> ; états <b>prêt / élu / bloqué</b> ; un bloqué repasse par prêt.</li>
<li>Ordonnancement : FCFS, SJF, SRT (meilleur temps moyen), Round Robin (quantum), priorités ; trop peu de processus prêts → CPU inactif.</li>
<li><b>Inode</b> : droits, liens, taille, dates, 10 adresses directes + 3 indirections, <b>pas le nom</b> ; le <b>répertoire</b> associe nom → n° d'inode. Max 10 + 256 + 256² + 256³ blocs.</li>
<li><b>Pagination</b> : page virtuelle → cadre physique via la table des pages (MMU) ; défaut de page → chargement ; remplacement OPT/LRU/FIFO.</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Que fait le CPU en boucle ?", c: ["il compile le programme", "il charge la prochaine instruction puis l'exécute", "il attend une interruption", "il écrit sur le disque"], r: 1, e: "Boucle infinie : charger la prochaine instruction (adresse dans le pc), l'exécuter." },
  { id: "q2", q: "Dans le déroulé du cours, pourquoi la boucle se termine-t-elle ?", c: ["parce que le pc revient à 0", "parce que l'état du CPU (r0) change à chaque tour jusqu'à ce que cmp donne Z = 1", "parce que le SE l'interrompt", "parce que jnz est un saut inconditionnel"], r: 1, e: "Une boucle = un saut en arrière + un état qui change : r0 passe de 1 à 2, Z devient 1, jnz ne saute plus." },
  { id: "q3", q: "Qu'est-ce qu'une commutation de contexte ?", c: ["un changement de mode user/kernel", "la sauvegarde de l'état d'un programme (registres, pc, flags) pour le reprendre plus tard", "la compilation d'un programme", "un changement d'écran"], r: 1, e: "L'état d'exécution du CPU est sa mémoire interne ; le SE le sauvegarde en mémoire externe pour pouvoir restaurer le programme." },
  { id: "q4", q: "Quel mécanisme garantit qu'un programme qui ne termine jamais ne garde pas le CPU ?", c: ["le mode restreint", "une interruption matérielle de l'horloge", "le PCB", "la pagination"], r: 1, e: "Le SE programme l'horloge avant de lancer un programme : elle lève une interruption à l'instant voulu." },
  { id: "q5", q: "Quel processus a-t-on dans l'état « bloqué » ?", c: ["celui qui occupe le CPU", "celui qui attend un événement (fin d'une E/S disque, message réseau…)", "celui qui attend le CPU", "celui qui vient de se terminer"], r: 1, e: "Prêt = attend le CPU ; élu = occupe le CPU ; bloqué = attend un événement." },
  { id: "q6", q: "Un processus bloqué dont l'événement arrive passe…", c: ["directement à élu", "à prêt, puis doit être élu par l'ordonnanceur", "à terminé", "reste bloqué"], r: 1, e: "Un bloqué ne repasse jamais directement à élu : il redevient prêt." },
  { id: "q7", q: "Quelle politique d'ordonnancement donne le meilleur temps de séjour moyen dans l'exemple (mais exige de connaître les durées) ?", c: ["FCFS", "SJF", "SRT", "Round Robin"], r: 2, e: "SRT ≈ 1,58 contre 2,63 (FCFS), 2,38 (SJF), 2,13 (RR) ; mais il faut connaître ou estimer les durées." },
  { id: "q8", q: "Que provoque un quantum trop long en Round Robin ?", c: ["beaucoup de commutations de contexte", "un comportement proche de FCFS", "une meilleure réactivité", "un blocage du SE"], r: 1, e: "Trop long : équivalent à FCFS. Trop court : trop de commutations, donc ralentissement." },
  { id: "q9", q: "Le temps de séjour d'un processus est…", c: ["sa durée d'exécution", "sa date de fin moins sa date d'arrivée", "le temps passé bloqué", "le quantum"], r: 1, e: "Temps de séjour = fin − arrivée." },
  { id: "q10", q: "Que NE contient PAS un inode ?", c: ["les droits d'accès", "le nombre de liens", "le nom du fichier", "les adresses des blocs de données"], r: 2, e: "Le nom du fichier est stocké dans le répertoire (nom → n° d'inode), pas dans l'inode." },
  { id: "q11", q: "Combien d'adresses de blocs de données directes contient un inode ?", c: ["3", "10", "256", "12"], r: 1, e: "10 directes, plus 1 indirection simple, 1 double, 1 triple." },
  { id: "q12", q: "Avec 256 adresses par bloc, jusqu'à combien de blocs adresse-t-on sans indirection double ?", c: ["10", "256", "266 (10 + 256)", "65 802"], r: 2, e: "10 directes + 256 via l'indirection simple = 266 blocs." },
  { id: "q13", q: "Qu'est-ce qu'un répertoire pour le SF Unix ?", c: ["un dossier en mémoire", "un fichier contenant les noms des éléments et leurs numéros d'inodes", "un inode spécial sans données", "un bloc de boot"], r: 1, e: "Les entrées . et .. y figurent toujours." },
  { id: "q14", q: "Que se passe-t-il lors d'un défaut de page ?", c: ["le processus est tué", "le SE charge la page manquante depuis le disque (en remplaçant une victime si besoin) et relance l'instruction", "la MMU ignore l'accès", "le disque est formaté"], r: 1, e: "Pagination à la demande : chercher la page, choisir une victime sauvegardée seulement si modifiée, charger, relancer." },
  { id: "q15", q: "Quelle est la différence entre FIFO et LRU ?", c: ["aucune", "FIFO remplace la page chargée depuis le plus longtemps ; LRU celle dont la dernière utilisation est la plus ancienne", "FIFO remplace au hasard", "LRU est optimal"], r: 1, e: "FIFO regarde la date de chargement, LRU la date de dernier usage. OPT (prochaine référence la plus tardive) est le meilleur mais inapplicable." },
], qcm));

const exemple = {
  titre: "Compter les défauts de page : FIFO contre LRU",
  enonce: r`<p>Mémoire de <b>3 cadres</b>, vide au départ. Références : <code>1 2 3 1 4 2</code>. Compte les défauts de page avec <b>FIFO</b> puis <b>LRU</b>.</p>`,
  corrige: r`
<p><b>Méthode :</b> à chaque accès, noter le contenu des cadres ; si la page n'y est pas → <b>défaut</b> ; si les cadres sont pleins, choisir la victime selon la règle.</p>
<table class="tbl"><tr><th>Accès</th><th>FIFO (ordre d'arrivée)</th><th>défaut ?</th><th>LRU (le plus ancien usage d'abord)</th><th>défaut ?</th></tr>
<tr><td>1</td><td>1</td><td>oui</td><td>1</td><td>oui</td></tr>
<tr><td>2</td><td>1 2</td><td>oui</td><td>1 2</td><td>oui</td></tr>
<tr><td>3</td><td>1 2 3</td><td>oui</td><td>1 2 3</td><td>oui</td></tr>
<tr><td>1</td><td>1 2 3</td><td>non</td><td>2 3 1 (1 vient d'être utilisé)</td><td>non</td></tr>
<tr><td>4</td><td>victime = 1 (la plus ancienne chargée) → 2 3 4</td><td>oui</td><td>victime = 2 (plus ancien usage) → 3 1 4</td><td>oui</td></tr>
<tr><td>2</td><td>2 est présente → 2 3 4</td><td>non</td><td>2 absente : victime = 3 → 1 4 2</td><td>oui</td></tr></table>
<p><b>Résultat :</b> FIFO = <b>4</b> défauts, LRU = <b>5</b> défauts sur cette suite courte. FIFO a évincé la page 1 pourtant utilisée récemment, mais LRU a ensuite perdu la 3. Aucune politique ne gagne toujours ; OPT est la référence.</p>
<p><b>À retenir :</b> FIFO = date de <b>chargement</b>, LRU = date de dernière <b>utilisation</b> ; un accès à une page présente met à jour l'ordre LRU, pas l'ordre FIFO.</p>`,
};

const exos = [
  { id: "e1", titre: "États d'un processus", enonce: r`<p>Un processus P est élu et demande une lecture sur disque. Décris ses changements d'état jusqu'à ce qu'il soit de nouveau élu.</p>`, indice: "Qui passe par « prêt » ?", corrige: r`<p>Élu → <b>bloqué</b> (attente de l'E/S, le SE élit un autre processus) → à la fin de la lecture (interruption matérielle) → <b>prêt</b> → choisi par l'ordonnanceur → <b>élu</b>.</p>` },
  { id: "e2", titre: "Taille maximale", enonce: r`<p>Avec des blocs pouvant contenir 128 adresses, combien de blocs un fichier peut-il atteindre au maximum ? À partir de quelle taille a-t-on besoin de l'indirection double ?</p>`, indice: "10 + 128 + 128² + 128³.", corrige: r`<p>\(10+128+128^2+128^3=10+128+16\,384+2\,097\,152=2\,113\,674\) blocs. L'indirection double est nécessaire au-delà de \(10+128=138\) blocs.</p>` },
  { id: "e3", titre: "Traduction d'adresse", enonce: r`<p>Pages de 1024 octets. Table : page 0 → cadre 5, page 1 → cadre 2, page 2 absente. Donne l'adresse physique de l'adresse virtuelle « page 1, déplacement 40 » et dis ce qui se passe pour « page 2, déplacement 10 ».</p>`, indice: "adresse = cadre × taille + déplacement.", corrige: r`<p>Page 1 → cadre 2 : \(2\times1024+40=2088\). Page 2 absente : <b>défaut de page</b> : le SE charge la page (victime si besoin), puis l'instruction est relancée.</p>` },
  { id: "e4", titre: "FCFS contre Round Robin", enonce: r`<p>P1 (arrivée 0, durée 4), P2 (arrivée 1, durée 2). Donne le temps de séjour moyen en FCFS, puis en Round Robin de quantum 1 (un processus qui arrive est placé dans la file avant celui qui vient d'être préempté).</p>`, indice: "Séjour = fin − arrivée.", corrige: r`<p><b>FCFS</b> : P1 [0–4], P2 [4–6]. Séjours : 4 et 5 → moyenne 4,5. <b>Round Robin q = 1</b> : P1 [0–1], P2 [1–2], P1 [2–3], P2 [3–4] (P2 fini), P1 [4–6]. Fins : P1 = 6, P2 = 4. Séjours : 6 et 3 → moyenne 4,5. (Ici égaux ; RR avantage surtout les processus courts arrivés derrière un long.)</p>` },
];

export default {
  id: "bas-5",
  duree: "environ 65 min de lecture",
  objectifs: [
    "Expliquer ce qu'est un programme pour le CPU et dérouler un petit programme en langage machine.",
    "Décrire la commutation de contexte, les modes privilégié/restreint et le rôle de l'horloge.",
    "Décrire le PCB, les trois états d'un processus et leurs transitions.",
    "Comparer FCFS, SJF, SRT, Round Robin et calculer un temps de séjour.",
    "Décrire un inode, un répertoire, l'adressage direct/indirect, la pagination et les algorithmes OPT/LRU/FIFO.",
  ],
  savoirFaire: [
    "Avoir lu le cours 1 (SE, modes user/kernel, interruptions, appel système).",
    "Savoir ce qu'est un octet, l'hexadécimal, une adresse mémoire.",
    "Savoir faire des divisions/multiplications simples et des moyennes.",
  ],
  cours, controles, exemple, exos,
};
