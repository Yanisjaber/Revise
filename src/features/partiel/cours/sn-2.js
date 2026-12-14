// Cours « Systèmes d'exploitation » (SN, cours 2). Source (jamais modifiée) : sn cm-2 (CM2).
import { rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/sn-2.js";
const r = String.raw;

// Couches et ressources gérées par le SE.
function couches() {
  const L = [["Utilisateur", "rgba(148,163,184,.30)"], ["Applications (navigateur, éditeur, jeux…)", "rgba(96,165,250,.30)"], ["Interpréteur de commandes (shell)", "rgba(245,158,11,.40)"], ["SGF · système de gestion des fichiers", "rgba(34,197,94,.35)"], ["NOYAU : processeur · mémoire · E/S", "rgba(239,68,68,.35)"], ["Matériel", "rgba(148,163,184,.30)"]];
  let s = `<svg viewBox="0 0 560 270" style="width:100%;max-width:560px" role="img" aria-label="Couches du système d'exploitation">`;
  L.forEach(([t, f], i) => { s += `<rect x="40" y="${10 + i * 42}" width="480" height="36" rx="8" fill="${f}" stroke="var(--line)"/><text x="280" y="${33 + i * 42}" text-anchor="middle" font-size="13" fill="currentColor">${t}</text>`; });
  return s + `</svg>`;
}

// Octal : r=4 w=2 x=1.
function octal() {
  const ex = [["7", "rwx", "4+2+1"], ["2", "-w-", "2"], ["0", "---", "0"]];
  let s = `<svg viewBox="0 0 560 200" style="width:100%;max-width:560px" role="img" aria-label="chmod octal"><text x="14" y="20" font-size="12" font-weight="700" fill="var(--acc)">chmod 720 prog  →  un chiffre par catégorie (u, g, o)</text>`;
  [["r = 4", 40], ["w = 2", 140], ["x = 1", 240]].forEach(([t, x]) => (s += `<rect x="${x}" y="34" width="86" height="26" rx="6" fill="rgba(96,165,250,.30)" stroke="var(--line)"/><text x="${x + 43}" y="52" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">${t}</text>`));
  ["propriétaire (u)", "groupe (g)", "autres (o)"].forEach((t, i) => { const y = 84 + i * 34; s += `<text x="14" y="${y + 18}" font-size="12" fill="currentColor">${t}</text><rect x="150" y="${y}" width="50" height="26" rx="6" fill="rgba(245,158,11,.40)" stroke="var(--line)"/><text x="175" y="${y + 18}" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">${ex[i][0]}</text><text x="220" y="${y + 18}" font-size="13" font-family="monospace" fill="currentColor">= ${ex[i][2]}  →  ${ex[i][1]}</text>`; });
  return s + `</svg>`;
}

// États d'un processus du point de vue du shell.
function etats() {
  const b = (x, y, t, f) => `<rect x="${x}" y="${y}" width="140" height="40" rx="20" fill="${f}" stroke="var(--line)"/><text x="${x + 70}" y="${y + 25}" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">${t}</text>`;
  const a = (d, t, x, y) => `<path d="${d}" fill="none" stroke="var(--acc)" stroke-width="1.8" marker-end="url(#e2)"/><text x="${x}" y="${y}" font-size="11" fill="currentColor">${t}</text>`;
  return `<svg viewBox="0 0 560 220" style="width:100%;max-width:620px" role="img" aria-label="États d'un processus"><defs><marker id="e2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs>`
    + b(14, 30, "PREMIER PLAN", "rgba(34,197,94,.35)") + b(406, 30, "ARRIÈRE-PLAN", "rgba(96,165,250,.35)") + b(210, 150, "SUSPENDU", "rgba(239,68,68,.30)")
    + a("M154 40 C250 5 320 5 406 40", "bg (après Ctrl Z)  ·  commande &", 205, 12) + a("M406 70 C320 100 250 100 154 70", "fg", 280, 104)
    + a("M84 70 C84 130 130 165 210 170", "Ctrl Z", 40, 140) + a("M350 170 C430 165 476 130 476 70", "bg", 470, 140)
    + `<text x="14" y="212" font-size="11.5" fill="var(--muted)">Ctrl C interrompt (tue) le processus au premier plan · kill PID le termine · ps -ef liste les processus</text></svg>`;
}

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Le <b>système d'exploitation</b> (SE) est le logiciel qui fait le lien entre vous, vos applications et le matériel. Ce cours donne les <b>quatre ressources qu'il gère</b>, la famille <b>Unix/Linux</b>, et surtout les gestes de base d'un utilisateur : taper des <b>commandes</b> dans le <b>shell</b>, se déplacer dans l'<b>arborescence de fichiers</b>, régler les <b>droits d'accès</b> (<code>chmod</code>) et contrôler les <b>processus</b> (premier plan, arrière-plan, <code>kill</code>).</div>

<h3>1. Savoir-faire</h3>
<ul class="sum"><li>Savoir ce qu'est un fichier, un dossier (répertoire), un programme.</li><li>Savoir additionner de petites valeurs (4 + 2 + 1) : utile pour les droits en octal.</li><li>Avoir vu les modèles processeur/mémoire/disque (cours d'Architecture).</li></ul>

<h3>2. Qu'est-ce qu'un système d'exploitation ?</h3>
<div class="def"><span class="bt">Définition · SE (ou OS)</span>Logiciel qui fait le <b>lien entre l'utilisateur, les applications et les ressources matérielles</b> (processeur, mémoire, stockage, périphériques). Il offre à l'utilisateur une <b>« machine logique »</b>, dissociée de la machine physique. Il est composé de couches : le <b>noyau</b> (fonctions essentielles), le <b>SGF</b> (système de gestion des fichiers) et l'<b>interpréteur de commandes</b> (shell).</div>
<figure>${couches()}</figure>
<table class="tbl"><tr><th>Ressource</th><th>Rôle du SE</th></tr>
<tr><td><b>Processeur</b></td><td>contrôle l'exécution des programmes ; allocation du processeur (ordonnancement, priorités, quotas)</td></tr>
<tr><td><b>Mémoire vive (RAM)</b></td><td>charge le code exécutable, alloue la mémoire aux processus, recense les espaces libres, récupère la mémoire d'un processus terminé, gère les échanges RAM/disque</td></tr>
<tr><td><b>Stockage</b></td><td>organisation <b>arborescente</b> (répertoires/fichiers) sur les disques logiques ; abstraction du disque physique</td></tr>
<tr><td><b>Entrées/Sorties</b></td><td>communication avec l'utilisateur (clavier, écran, souris) et d'autres machines (réseau), via des <b>pilotes</b> (drivers)</td></tr></table>
<div class="note"><span class="bt">Le démarrage (boot)</span>Le SE est sur le disque dur, qu'il gère lui-même : pour amorcer ce paradoxe, un petit programme, le <b>BIOS</b>, stocké en <b>mémoire morte (ROM)</b>, se lance automatiquement, vérifie les composants puis charge le SE.</div>
<p><b>Classement des SE</b> : par nombre d'utilisateurs (mono/multi) et de programmes simultanés (mono/multi-tâches). DOS : mono-utilisateur mono-tâche ; Windows, Linux, macOS : multi-utilisateurs multi-tâches ; Android, iOS : embarqués.</p>

<h3>3. La famille Unix / Linux</h3>
<ul class="sum"><li><b>Unix</b> : Ken Thompson (1970), réécrit en <b>C</b> par Dennis Ritchie (1973) : indépendant de la machine, portable.</li><li><b>Linux</b> : Linus Torvalds (1991), inspiré d'Unix, <b>entièrement libre</b>. Une <b>distribution</b> = noyau Linux + logiciels libres GNU + environnement de bureau (KDE, GNOME…) : Ubuntu, Fedora, Mint.</li><li><b>Multi-utilisateurs</b> : un administrateur (<b>root</b>) gère les comptes ; chaque utilisateur a un <b>UID</b>, un groupe (<b>GID</b>), un shell par défaut et un <b>répertoire d'accueil</b> (home).</li></ul>

<h3>4. Le shell</h3>
<p>Familles : sh, bash, csh, zsh… Deux modes : <b>interactif</b> (une commande à la fois) ou <b>programme</b> (un <b>script</b>, fichier de commandes exécuté d'un coup). Syntaxe : <code>nom_commande [-options] [arguments]</code> ; <code>man commande</code> donne le manuel.</p>
<table class="tbl"><tr><th>Redirection</th><th>Effet</th></tr><tr><td><code>cmd &lt; fichier</code></td><td>stdin lu dans le fichier (au lieu du clavier)</td></tr><tr><td><code>cmd &gt; fichier</code></td><td>stdout écrit dans le fichier (<b>écrase</b>)</td></tr><tr><td><code>cmd &gt;&gt; fichier</code></td><td>stdout <b>ajouté</b> à la fin</td></tr><tr><td><code>cmd &gt;&amp; fichier</code></td><td>stderr redirigé vers le fichier</td></tr><tr><td><code>c1 | c2</code></td><td><b>pipe</b> : stdout de c1 → stdin de c2</td></tr></table>
<p>Chaque commande a une <b>entrée standard</b> (stdin, clavier), une <b>sortie standard</b> (stdout, écran) et une <b>sortie d'erreur</b> (stderr, écran).</p>

<h3>5. Le système de gestion de fichiers</h3>
<p>Arborescence : une <b>racine</b> <code>/</code>, des <b>répertoires</b> (nœuds) et des <b>fichiers</b> (feuilles). Un <b>chemin absolu</b> part de la racine ; un <b>chemin relatif</b> part du répertoire courant (avec <code>..</code> pour remonter).</p>
<table class="tbl"><tr><th>Notation</th><th>Signifie</th></tr><tr><td><code>/</code></td><td>racine (ou séparateur)</td></tr><tr><td><code>~</code></td><td>répertoire d'accueil de l'utilisateur connecté (<code>~autre_user</code> : celui d'un autre)</td></tr><tr><td><code>.</code></td><td>répertoire courant</td></tr><tr><td><code>..</code></td><td>répertoire père</td></tr></table>
<table class="tbl"><tr><th>Commande</th><th>Rôle</th></tr>
<tr><td><code>pwd</code></td><td>affiche le chemin absolu du répertoire courant</td></tr>
<tr><td><code>cd rep</code></td><td>change de répertoire (<code>cd</code> seul → <code>~</code>)</td></tr>
<tr><td><code>ls</code>, <code>-l</code>, <code>-a</code>, <code>-R</code></td><td>liste : détail / fichiers cachés / récursif</td></tr>
<tr><td><code>mkdir</code> / <code>rmdir</code></td><td>crée des répertoires / supprime un répertoire <b>vide</b></td></tr>
<tr><td><code>rm fic</code> / <code>rm -R rep</code></td><td>supprime un fichier / un sous-arbre entier (<b>irréversible, dangereux</b>)</td></tr>
<tr><td><code>cat &gt; fic</code></td><td>crée <code>fic</code> avec le texte saisi (Ctrl D pour finir)</td></tr>
<tr><td><code>cp src dest</code> · <code>mv src dest</code></td><td>copie · déplace et/ou renomme</td></tr>
<tr><td><code>ln</code> · <code>ln -s</code></td><td>lien physique · lien symbolique</td></tr>
<tr><td><code>wc -l/-w/-c</code></td><td>compte lignes / mots / caractères</td></tr>
<tr><td><code>grep "motif" fic</code></td><td>lignes contenant le motif</td></tr>
<tr><td><code>sort</code>, <code>head -n</code>, <code>tail -n</code></td><td>trie · n premières · n dernières lignes</td></tr></table>
<div class="warn"><span class="bt">Piège classique</span><code>mkdir CC2 Test Test/CC1</code> crée <b>CC2</b> et <b>Test</b> sous le répertoire courant, <b>puis</b> <b>CC1</b> sous Test : <code>mkdir</code> traite ses arguments de <b>gauche à droite</b>, donc Test existe déjà quand arrive <code>Test/CC1</code>.</div>

<h3>6. Les droits d'accès</h3>
<p><code>ls -l</code> affiche <code>d rwx rwx rwx</code> : 1<sup>er</sup> caractère = type (<code>d</code> répertoire, <code>-</code> fichier ordinaire), puis trois triplets (<b>r</b> lecture, <b>w</b> écriture, <b>x</b> exécution) pour le propriétaire <b>u</b>, le groupe <b>g</b>, les autres <b>o</b>.</p>
<table class="tbl"><tr><th>Droit</th><th>Fichier</th><th>Répertoire</th></tr><tr><td>r</td><td>lire le contenu</td><td>lister les entrées</td></tr><tr><td>w</td><td>modifier le contenu</td><td>ajouter / retirer une entrée</td></tr><tr><td>x</td><td>exécuter</td><td>traverser (accéder à l'intérieur)</td></tr></table>
<h4><code>chmod</code> : deux façons</h4>
<table class="tbl"><tr><th>Mode</th><th>Exemple</th><th>Effet</th></tr><tr><td>symbolique</td><td><code>chmod u+x prog</code></td><td>ajoute l'exécution au propriétaire</td></tr><tr><td></td><td><code>chmod g+w rep</code></td><td>ajoute seulement l'écriture au groupe</td></tr><tr><td></td><td><code>chmod g=u fic</code></td><td>le groupe reçoit exactement les droits du propriétaire</td></tr><tr><td>octal</td><td><code>chmod 720 prog</code></td><td>7 = rwx (u) ; 2 = -w- (g) ; 0 = --- (o)</td></tr></table>
<figure>${octal()}</figure>
<div class="retenir"><span class="bt">Symbolique ou octal ?</span>Le mode <b>symbolique</b> (+/−) modifie un droit en <b>laissant les autres inchangés</b>. Le mode <b>octal</b> <b>remplace entièrement</b> les trois triplets : il ne convient que si l'on connaît l'état final voulu des trois catégories. Chaque chiffre est la somme de <b>4 (r), 2 (w), 1 (x)</b>.</div>

<h3>7. Les processus</h3>
<div class="def"><span class="bt">Définition · processus</span>Un <b>programme</b> (objet statique, sur disque) donne naissance à un <b>processus</b> (objet dynamique) lors de son exécution ; il disparaît à la fin. Tout processus a un <b>propriétaire</b> (UID), un identifiant unique (<b>PID</b>) et un <b>processus père</b> (<b>PPID</b>, sauf le tout premier). Commandes : <code>ps -ef</code>, <code>ps -al</code>.</div>
<figure>${etats()}</figure>
<table class="tbl"><tr><th>État</th><th>Signification</th></tr><tr><td><b>prêt</b></td><td>attend le processeur</td></tr><tr><td><b>premier plan</b> (foreground)</td><td>occupe le processeur ; interruptible par <b>Ctrl C</b>, suspendable par <b>Ctrl Z</b></td></tr><tr><td><b>arrière-plan</b> (background)</td><td>lancé avec <code>&amp;</code> ou renvoyé avec <code>bg</code></td></tr><tr><td><b>suspendu</b></td><td>stoppé ; relancé par <code>fg</code>/<code>bg</code> ou tué par <code>kill</code></td></tr><tr><td><b>terminé</b></td><td>fin d'exécution</td></tr></table>
<p><code>kill PID</code> (ou <code>kill -9 PID</code>) termine un processus dont le PID vient de <code>ps</code>. Supprimer le <b>parent</b> d'un processus termine en général aussi ses fils. Le <b>pipe</b> <code>|</code> fait communiquer deux processus sans fichier intermédiaire : <code>ls | wc -w</code> compte les entrées du répertoire courant.</p>
<p><b>Un script</b> est un fichier exécutable contenant des commandes du shell, avec variables et instructions de contrôle (if, for) : un vrai petit programme.</p>

<h3>8. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Les points clés</span>
<ul class="sum">
<li>SE = lien utilisateur / applications / matériel ; 4 ressources : processeur, RAM, stockage, E/S ; noyau + SGF + shell ; BIOS en ROM au démarrage.</li>
<li>Unix (1970, C en 1973) ; Linux (1991, libre) ; root, UID, GID, home.</li>
<li><code>&lt;</code> <code>&gt;</code> (écrase) <code>&gt;&gt;</code> (ajoute) <code>|</code> ; absolu (depuis <code>/</code>) ou relatif ; <code>~</code> <code>.</code> <code>..</code>.</li>
<li>Droits rwx × ugo ; <code>chmod</code> symbolique (modifie un droit) ou octal (4+2+1, remplace tout).</li>
<li>Processus : PID/PPID ; Ctrl C tue, Ctrl Z suspend, <code>&amp;</code>/<code>bg</code> arrière-plan, <code>fg</code>, <code>kill</code>, <code>ps</code>.</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Quelles sont les quatre ressources gérées par le SE ?", c: ["souris, clavier, écran, imprimante", "processeur, mémoire vive, stockage, entrées/sorties", "noyau, SGF, shell, BIOS", "UID, GID, PID, PPID"], r: 1, e: "Processeur (ordonnancement), RAM (allocation), stockage (arborescence), E/S (via les pilotes)." },
  { id: "q2", q: "Quel est le rôle du BIOS au démarrage ?", c: ["gérer les processus", "programme en ROM qui vérifie les composants puis charge le SE", "gérer les droits d'accès", "compiler le noyau"], r: 1, e: "Le SE est sur le disque qu'il gère lui-même : le BIOS, en mémoire morte, amorce le chargement." },
  { id: "q3", q: "Qu'est-ce qu'une distribution Linux ?", c: ["le noyau Linux seul", "noyau Linux + logiciels GNU + environnement de bureau", "un shell", "un type de fichier"], r: 1, e: "Ex. Ubuntu, Fedora, Mint." },
  { id: "q4", q: "Que fait cmd >> fichier ?", c: ["écrase le fichier", "ajoute la sortie à la fin du fichier", "lit le fichier", "redirige les erreurs"], r: 1, e: "> écrase, >> ajoute (concatène) en fin de fichier." },
  { id: "q5", q: "Que désigne ~ ?", c: ["la racine", "le répertoire d'accueil de l'utilisateur connecté", "le répertoire père", "le répertoire courant"], r: 1, e: "/ racine, . courant, .. père, ~ répertoire d'accueil." },
  { id: "q6", q: "Que crée mkdir CC2 Test Test/CC1 ?", c: ["une erreur", "CC2, Test, puis CC1 sous Test", "seulement CC2", "CC2/Test/Test/CC1"], r: 1, e: "Les arguments sont traités de gauche à droite : Test existe quand on crée Test/CC1." },
  { id: "q7", q: "Que signifie le droit x sur un répertoire ?", c: ["l'exécuter comme programme", "le traverser (accéder à l'intérieur)", "le supprimer", "le lister"], r: 1, e: "Sur un répertoire : r lister, w ajouter/retirer des entrées, x traverser." },
  { id: "q8", q: "Que fait chmod u+x prog ?", c: ["donne tous les droits à tous", "ajoute le droit d'exécution au propriétaire seulement", "supprime x pour le groupe", "rend prog public"], r: 1, e: "Le mode symbolique + ajoute un droit sans toucher aux autres." },
  { id: "q9", q: "Que donne chmod 720 prog ?", c: ["rwx pour u, -w- pour g, --- pour o", "rw- pour u, -w- pour g, --- pour o", "rwx pour tous", "r-x, -w-, ---"], r: 0, e: "7 = 4+2+1 = rwx ; 2 = -w- ; 0 = ---." },
  { id: "q10", q: "Quelle différence entre mode symbolique et mode octal ?", c: ["aucune", "le symbolique modifie un droit sans toucher aux autres ; l'octal remplace les trois triplets", "l'octal ajoute des droits seulement", "le symbolique ne marche que pour le groupe"], r: 1, e: "L'octal fixe tout d'un coup : il faut connaître l'état final des trois catégories." },
  { id: "q11", q: "Que signifient PID et PPID ?", c: ["identifiant du processus et de son père", "priorité et profil", "propriétaire et groupe", "nom du programme et du fichier"], r: 0, e: "PID unique ; PPID = PID du processus père (sauf le premier processus)." },
  { id: "q12", q: "Quelle séquence passe un processus du premier plan à l'arrière-plan ?", c: ["Ctrl C puis bg", "Ctrl Z puis bg", "kill puis fg", "Ctrl D"], r: 1, e: "Ctrl Z le suspend ; bg le relance en arrière-plan ; fg le ramène au premier plan." },
  { id: "q13", q: "Que fait Ctrl C sur un processus au premier plan ?", c: ["le suspend", "l'interrompt (le termine)", "le met en arrière-plan", "le duplique"], r: 1, e: "Ctrl C interrompt ; Ctrl Z suspend." },
  { id: "q14", q: "Que fait ls | wc -w ?", c: ["écrit la liste dans un fichier", "compte les entrées du répertoire courant", "supprime les fichiers", "trie la liste"], r: 1, e: "Le pipe envoie la sortie de ls à wc -w (nombre de mots, un par entrée)." },
  { id: "q15", q: "Quelle commande est irréversible et dangereuse ?", c: ["pwd", "rm -R rep", "cd", "ls -l"], r: 1, e: "rm -R supprime récursivement tout un sous-arbre sans corbeille." },
], qcm));

const exemple = {
  titre: "Régler des droits et contrôler un processus",
  enonce: r`<p>(1) Le fichier <code>rapport</code> est en <code>rw- r-- ---</code>. Que faut-il taper pour que le groupe puisse aussi écrire, sans toucher aux autres droits ? Donne ensuite le mode octal du résultat. (2) Tu lances <code>sleep 1000</code> : il bloque ton terminal. Comment le passer en arrière-plan puis le tuer ?</p>`,
  corrige: r`
<p><b>(1) Droits.</b> On ne veut modifier qu'un seul droit : le mode <b>symbolique</b> convient : <code>chmod g+w rapport</code>. État final : <code>rw- rw- ---</code>. Octal : u = 4+2 = 6, g = 4+2 = 6, o = 0 → <b><code>chmod 660 rapport</code></b>. (Le mode octal n'aurait été sûr que parce qu'on connaît l'état final des trois catégories.)</p>
<p><b>(2) Processus.</b> <code>sleep 1000</code> est au <b>premier plan</b>. Taper <b>Ctrl Z</b> : le processus est <b>suspendu</b>. Puis <code>bg</code> le relance en <b>arrière-plan</b> (on récupère le terminal). Pour le tuer : <code>ps -ef</code> donne son <b>PID</b>, puis <code>kill PID</code> (ou <code>kill -9 PID</code> si besoin). On aurait aussi pu le lancer directement avec <code>sleep 1000 &amp;</code>.</p>
<p><b>À retenir :</b> symbolique pour <i>modifier</i>, octal pour <i>fixer</i> ; Ctrl Z + bg ou <code>&amp;</code> pour l'arrière-plan ; ps + kill pour terminer.</p>`,
};

const exos = [
  { id: "e1", titre: "Lire des droits", enonce: r`<p>Que signifie <code>-rwxr-x--x</code> ? Donne l'équivalent octal.</p>`, indice: "Trois triplets, r=4 w=2 x=1.", corrige: r`<p>Fichier ordinaire ; propriétaire rwx (7), groupe r-x (5), autres --x (1). Octal : <b>751</b>.</p>` },
  { id: "e2", titre: "Chemins", enonce: r`<p>Répertoire courant <code>/home/ana/tp</code>. Donne le chemin relatif vers <code>/home/ana/doc/cv.txt</code> et la commande qui ramène à ton répertoire d'accueil.</p>`, indice: "Remonte d'un cran avec ...", corrige: r`<p>Relatif : <code>../doc/cv.txt</code>. Retour à l'accueil : <code>cd</code> (ou <code>cd ~</code>).</p>` },
  { id: "e3", titre: "Redirections", enonce: r`<p>Écris : (a) la liste des fichiers dans <code>liste.txt</code> en écrasant ; (b) le nombre de fichiers du répertoire à l'écran ; (c) ajouter la date à la fin de <code>journal.txt</code>.</p>`, indice: ">, |, >>.", corrige: r`<p>(a) <code>ls &gt; liste.txt</code> ; (b) <code>ls | wc -l</code> ; (c) <code>date &gt;&gt; journal.txt</code>.</p>` },
];

export default {
  id: "sn-2",
  duree: "environ 40 min de lecture",
  objectifs: [
    "Expliquer le rôle du SE et ses quatre ressources ; décrire le démarrage.",
    "Situer Unix, Linux, une distribution, root/UID/GID.",
    "Utiliser les commandes de base et les redirections, distinguer chemin absolu et relatif.",
    "Lire et modifier des droits avec chmod (symbolique et octal).",
    "Contrôler des processus (premier plan, arrière-plan, kill) et utiliser un pipe.",
  ],
  savoirFaire: [
    "Savoir ce qu'est un fichier, un dossier, un programme.",
    "Savoir additionner 4, 2 et 1 pour obtenir un chiffre octal.",
    "Avoir une idée de ce que sont processeur, mémoire, disque.",
  ],
  cours, controles, exemple, exos,
};
