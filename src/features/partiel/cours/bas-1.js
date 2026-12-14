// Cours « Systèmes d'exploitation et bases d'Unix » (BAS, cours 1). Source (jamais modifiée) : bas cm-1.
import { rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/bas-1.js";
const r = String.raw;

// Pile : programmes → appels système → services du noyau → matériel, avec la frontière user / kernel.
function pile() {
  const L = [["Programmes (navigateur, python, ls…) + shell + interface graphique", "rgba(96,165,250,.30)"], ["Bibliothèques (printf, print…)", "rgba(96,165,250,.18)"], ["APPELS SYSTÈME  (open, read, write, fork…)", "rgba(245,158,11,.40)"], ["Noyau : processus · mémoire · fichiers · E/S · réseau · protection", "rgba(34,197,94,.28)"], ["Matériel : processeur, mémoire, disques, clavier, écran", "rgba(148,163,184,.30)"]];
  let s = `<svg viewBox="0 0 560 300" style="width:100%;max-width:600px" role="img" aria-label="Couches d'un système">`;
  L.forEach(([t, f], i) => { const y = 14 + i * 50; s += `<rect x="14" y="${y}" width="380" height="40" rx="8" fill="${f}" stroke="var(--line)"/><text x="204" y="${y + 24}" text-anchor="middle" font-size="12" fill="currentColor">${t}</text>`; });
  s += `<line x1="8" y1="113" x2="552" y2="113" stroke="var(--ko,#c0392b)" stroke-width="2" stroke-dasharray="6 4"/><line x1="8" y1="163" x2="552" y2="163" stroke="var(--ko,#c0392b)" stroke-width="2" stroke-dasharray="6 4"/>`;
  s += `<text x="404" y="60" font-size="12" font-weight="700" fill="var(--acc)">mode USER</text><text x="404" y="76" font-size="11" fill="currentColor">instructions privilégiées</text><text x="404" y="90" font-size="11" fill="currentColor">interdites</text>`;
  s += `<text x="404" y="200" font-size="12" font-weight="700" fill="var(--ok)">mode KERNEL</text><text x="404" y="216" font-size="11" fill="currentColor">toutes les instructions</text><text x="404" y="238" font-size="11" fill="var(--ko,#c0392b)">↑ frontière légale :</text><text x="404" y="252" font-size="11" fill="var(--ko,#c0392b)">l'appel système</text>`;
  return s + "</svg>";
}

// Boucle du processeur : exécuter, vérifier un événement, traiter dans le noyau.
function boucle() {
  const b = (x, y, w, t, f) => `<rect x="${x}" y="${y}" width="${w}" height="38" rx="8" fill="${f}" stroke="var(--line)"/><text x="${x + w / 2}" y="${y + 23}" text-anchor="middle" font-size="12" fill="currentColor">${t}</text>`;
  const ar = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="1.6" marker-end="url(#fl)"/>`;
  return `<svg viewBox="0 0 560 190" style="width:100%;max-width:600px" role="img" aria-label="Boucle du processeur"><defs><marker id="fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>`
    + b(14, 20, 140, "lire l'instruction", "rgba(96,165,250,.30)") + ar(154, 39, 188, 39) + b(190, 20, 140, "l'exécuter", "rgba(96,165,250,.30)") + ar(330, 39, 364, 39) + b(366, 20, 180, "événement en attente ?", "rgba(245,158,11,.35)")
    + `<path d="M456 20 C456 4 84 4 84 20" fill="none" stroke="var(--ok)" stroke-width="1.6" marker-end="url(#fl)"/><text x="270" y="12" text-anchor="middle" font-size="11" fill="var(--ok)">non : instruction suivante</text>`
    + ar(456, 58, 456, 100) + `<text x="466" y="84" font-size="11" fill="var(--ko,#c0392b)">oui</text>` + b(300, 102, 246, "traitement dans le noyau (mode kernel)", "rgba(34,197,94,.28)")
    + `<text x="14" y="140" font-size="12" fill="currentColor">Ensuite la tâche reprend : le programme interrompu « ne voit rien ».</text><text x="14" y="160" font-size="12" fill="currentColor">Événement = interruption matérielle · exception · interruption logicielle (appel système).</text></svg>`;
}

// Arbre de fichiers de référence du cours.
function arbre() {
  const n = (x, y, t, f) => `<rect x="${x}" y="${y}" width="${t.length * 7.2 + 14}" height="22" rx="6" fill="${f || "var(--surface2,#161e2e)"}" stroke="var(--line)"/><text x="${x + 7}" y="${y + 15}" font-size="12" fill="currentColor">${t}</text>`;
  const l = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--line)" stroke-width="1.5"/>`;
  const D = "rgba(96,165,250,.30)", F = "rgba(34,197,94,.25)";
  return `<svg viewBox="0 0 560 280" style="width:100%;max-width:620px" role="img" aria-label="Arbre de fichiers">`
    + l(280, 32, 60, 62) + l(280, 32, 150, 62) + l(280, 32, 230, 62) + l(280, 32, 330, 62) + l(280, 32, 420, 62) + l(280, 32, 510, 62)
    + n(268, 10, "/", D) + n(30, 62, "bin", D) + n(120, 62, "usr", D) + n(200, 62, "etc", D) + n(295, 62, "users", D) + n(395, 62, "dev", D) + n(480, 62, "tmp", D)
    + l(320, 84, 250, 114) + l(320, 84, 400, 114) + n(210, 114, "linfg", D) + n(360, 114, "l2inf201", D)
    + l(400, 136, 330, 170) + l(400, 136, 470, 170) + n(300, 170, "REP1", D) + n(445, 170, "REP2", D) + l(425, 125, 480, 125) + n(480, 114, "f5", F)
    + l(330, 192, 300, 220) + l(330, 192, 360, 220) + l(470, 192, 440, 220) + l(470, 192, 510, 220)
    + n(284, 220, "f1", F) + n(346, 220, "f2", F) + n(424, 220, "f3", F) + n(490, 220, "f4", F)
    + `<text x="14" y="268" font-size="11" fill="currentColor">f1 et f4 : deux noms du même fichier (lien physique) · f5 : raccourci vers REP1/f2 (lien symbolique)</text></svg>`;
}

// Décodage d'une ligne ls -l.
function lsl() {
  const c = [["-", "type", 14], ["rw-", "propriétaire", 40], ["r--", "groupe", 100], ["r--", "autres", 150]];
  let s = `<svg viewBox="0 0 560 150" style="width:100%;max-width:620px" role="img" aria-label="Lecture de ls -l">`;
  s += `<text x="14" y="34" font-size="20" font-family="monospace" fill="currentColor" letter-spacing="1">-rw-r--r--  1  l2inf201  licence  8032  Nov 29 13:15  prog.c</text>`;
  const marks = [[14, "type", "fichier ordinaire"], [54, "droits u", "rw- : lire + écrire"], [104, "droits g", "r-- : lire"], [154, "droits o", "r-- : lire"]];
  marks.forEach(([x, a, b], i) => { s += `<line x1="${x + 6}" y1="42" x2="${x + 6}" y2="${70 + i * 18}" stroke="var(--acc)"/><text x="${x + 10}" y="${76 + i * 18}" font-size="11.5" fill="currentColor"><tspan font-weight="700">${a}</tspan> : ${b}</text>`; });
  s += `<text x="300" y="76" font-size="11.5" fill="currentColor">1 : nombre de liens · l2inf201 : propriétaire · licence : groupe</text><text x="300" y="94" font-size="11.5" fill="currentColor">8032 : taille en octets · date de dernière modification · prog.c : nom</text>`;
  return s + "</svg>";
}

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Un ordinateur est un matériel compliqué et partagé par plusieurs programmes. Le <b>système d'exploitation</b> (SE) est le logiciel qui se place <b>entre les programmes et le matériel</b> pour tout simplifier et tout protéger. Un programme ne touche jamais le disque : il <b>demande un service</b> au SE (un <b>appel système</b>) et le SE le fait à sa place. <b>Unix</b> est une famille de SE dont on apprend à se servir avec des commandes tapées dans un <b>shell</b>.</div>

<h3>1. Qu'est-ce qu'un système d'exploitation ?</h3>
<div class="def"><span class="bt">Définition · système d'exploitation (SE)</span>Logiciel destiné à <b>faciliter et simplifier l'utilisation d'un ordinateur</b>. Il exploite les capacités du matériel et met à disposition de l'utilisateur un ensemble de <b>services</b>.</div>
<p>Le SE est un <b>intermédiaire obligé</b> : il fournit à chacun une <b>machine virtuelle</b>, c'est-à-dire une version <b>simplifiée</b> (une <b>abstraction</b>) du matériel réel. Exemple : écrire dans un fichier ne demande pas de savoir sur quel secteur du disque atterrissent les octets ; le SE offre la notion simple de « fichier » et se charge de la traduction.</p>
<table class="tbl"><tr><th>Type de SE</th><th>Utilisateurs</th><th>Programmes</th></tr>
<tr><td>mono-utilisateur monotâche</td><td>un seul</td><td>un seul à la fois</td></tr>
<tr><td>mono-utilisateur multitâche</td><td>un seul</td><td>plusieurs en même temps</td></tr>
<tr><td>multi-utilisateur multitâche (<b>Unix</b>)</td><td>plusieurs</td><td>plusieurs en même temps</td></tr></table>
<h4>Pourquoi des SE ? (4 motivations)</h4>
<ul class="sum"><li><b>Dominer la complexité</b> : opérations compliquées avec des instructions simples.</li><li><b>Rentabiliser</b> l'ordinateur : le processeur ne reste pas inactif pendant qu'une tâche attend un disque.</li><li><b>Préserver les investissements</b> (compatibilité) : changer de matériel sans réécrire les programmes.</li><li><b>Faciliter la vie</b> des utilisateurs : interfaces conviviales.</li></ul>
<div class="note"><span class="bt">Historique en une phrase par génération</span>Chaque génération de matériel ajoute une responsabilité au SE : <b>1re</b> (1951-58) superviseur et traitement par lots, parallélisme processeur/E-S · <b>2e</b> (transistors, disques) fichiers et protections · <b>3e</b> (circuits intégrés) multiprogrammation : partage du processeur et de la mémoire · <b>4e</b> (microprocesseurs, depuis 1973) interface utilisateur simplifiée · <b>5e</b> (VLSI, depuis les années 80) réseaux et répartition. La génération 0 (1944-50) n'avait pas de SE.</div>

<h3>2. Le matériel que le SE gère</h3>
<p>Deux rôles : <b>exécuter</b> les traitements (le <b>processeur</b>, ou unité centrale UC, en anglais <b>CPU</b>) et <b>stocker/communiquer</b> (mémoire, disques, clavier, écran, réseau : les <b>périphériques d'entrées-sorties, E/S</b>). Tout est relié par un <b>bus</b> vers une <b>mémoire partagée</b> : processeur et périphériques sont en concurrence pour les cycles mémoire, d'où la nécessité d'un <b>arbitre : le système</b>.</p>
<ul class="sum"><li>Chaque <b>contrôleur</b> gère un type de périphérique, et le SE a un code dédié : le <b>pilote</b> (<i>device driver</i>).</li><li>Quand un périphérique a fini, il déclenche une <b>interruption</b> au lieu d'être interrogé sans cesse (ce qui gaspillerait le CPU).</li><li><b>Multi-processeurs</b> : plusieurs processeurs distincts. <b>Multi-cœurs</b> : un processeur avec plusieurs cœurs. Dans les deux cas la mémoire principale est partagée : le SE gère de vrais flots simultanés.</li></ul>

<h3>3. Modes d'exécution et événements</h3>
<div class="def"><span class="bt">Définition · modes user et kernel</span>Le processeur a <b>deux modes</b>. <b>user</b> : les programmes des utilisateurs, certaines instructions dites <b>privilégiées</b> sont <b>interdites</b>. <b>kernel</b> (noyau) : en principe réservé au SE, <b>toutes</b> les instructions sont permises. C'est le fondement de toute la protection.</div>
<figure>${pile()}<figcaption class="small muted">Tout ce qui vient d'en haut doit traverser la ligne des <b>appels système</b> pour atteindre les services puis le matériel. Le shell et l'interface graphique ne sont que des programmes ordinaires.</figcaption></figure>
<h4>Les événements asynchrones</h4>
<p>Après <b>chaque instruction</b>, le processeur vérifie s'il y a un événement en attente. Si oui, la tâche courante est <b>suspendue</b>, le traitement s'exécute <b>dans le noyau</b>, puis la boucle reprend.</p>
<figure>${boucle()}</figure>
<table class="tbl"><tr><th>Événement</th><th>Origine</th><th>Exemples</th></tr>
<tr><td><b>Interruption matérielle</b></td><td>un périphérique, <b>extérieur</b> au programme</td><td>fin d'E/S, caractère disponible, timer</td></tr>
<tr><td><b>Exception</b> (déroutement)</td><td>une erreur <b>du programme</b> ou panne matérielle</td><td>division par 0, instruction illégale</td></tr>
<tr><td><b>Interruption logicielle</b></td><td>le programme <b>volontairement</b>, par une instruction spéciale</td><td>read, fork : appel système</td></tr></table>
<div class="retenir"><span class="bt">Le timer</span>L'horloge programme un <b>timer</b> (par une instruction privilégiée, donc en mode kernel) qui déclenche une interruption après un délai. Grâce à lui le SE <b>reprend toujours la main</b> : une boucle infinie ne garde pas le processeur pour toujours.</div>

<h3>4. Ce que fait un SE</h3>
<div class="def"><span class="bt">Définition · processus</span>Une <b>exécution d'un code sous le contrôle du SE</b>. Un <b>programme</b> est un fichier statique sur disque ; un <b>processus</b> est ce programme <b>en train de s'exécuter</b> (avec sa mémoire, son état). Le même programme lancé deux fois donne <b>deux processus</b>.</div>
<p><b>Démarrage :</b> le <b>bootstrap</b> est un code exécuté automatiquement au démarrage : il charge le <b>noyau</b> en mémoire depuis le disque, puis initialise le système. Ensuite le noyau <b>attend les événements</b> : le SE n'est pas un programme qui tourne en permanence, c'est un ensemble de traitements <b>réveillés par des événements</b>.</p>
<table class="tbl"><tr><th>Tâche</th><th>Ce qu'elle couvre</th></tr>
<tr><td><b>Processus</b></td><td>création, <b>ordonnancement</b> (qui reçoit le CPU), synchronisation, communication, contrôle (Ctrl-c, priorités…)</td></tr>
<tr><td><b>Mémoire</b></td><td>transfert disque → RAM, allocation, retour vers le disque quand la RAM manque</td></tr>
<tr><td><b>Fichiers</b></td><td>création, destruction, protections, catalogage, partage</td></tr>
<tr><td><b>Entrées-sorties</b></td><td>clavier, écran, disques ; lentes : un autre processus travaille pendant l'attente</td></tr>
<tr><td><b>Réseau</b></td><td>connexions, systèmes répartis, client/serveur</td></tr></table>
<p><b>Interfaces :</b> le SE offre un <b>interpréteur de commandes (shell)</b> et/ou une <b>interface graphique (GUI)</b>, des utilitaires (éditeur, compilateur…) et des outils d'<b>administration</b> (comptes login/mot de passe, ressources, sauvegardes, mesures de performance).</p>

<h3>5. Protection et sécurité</h3>
<ul class="sum"><li>La <b>MMU</b> (<i>Memory Management Unit</i>), matériel d'accès à la mémoire, déclenche une <b>erreur</b> si un processus touche une page interdite.</li><li>Les <b>droits d'accès</b> d'une ressource décident si le processus d'un utilisateur peut la lire, la modifier, la supprimer.</li><li><b>Authentification</b> : utilisateur identifié par un nom (login → numéro), vérifié par mot de passe ; les utilisateurs sont rangés en <b>groupes</b>.</li></ul>
<div class="retenir"><span class="bt">Les deux règles d'accès</span><b>Règle 1</b> : un processus de U1 ne peut agir sur un processus de U2 que si <b>U1 = U2 ou U1 est administrateur</b>. <b>Règle 2</b> : l'accès à une ressource est contrôlé avec ses <b>droits</b> et les numéros d'utilisateur/groupe, ou avec une <b>ACL</b> (<i>Access Control List</i> : liste des utilisateurs autorisés ou interdits pour chaque accès).</div>
<div class="ex"><span class="bt">Autorisation temporaire</span>Tu peux modifier la base des mots de passe, qui appartient au SE, <b>uniquement en exécutant la commande « changer mot de passe »</b> fournie par le SE : tu n'obtiens pas le droit d'écrire n'importe quoi, seulement à travers le code de confiance du propriétaire.</div>

<h3>6. Comment les services du SE sont activés : l'appel système</h3>
<p>Trois portes d'entrée : directement depuis un <b>programme</b>, via un <b>shell</b>, ou via une <b>interface graphique</b>. Un programme C ou Python passe par une <b>bibliothèque standard</b> (<code>printf</code>, <code>print</code>) qui appelle, au final, la <b>bibliothèque système</b>.</p>
<div class="ex"><span class="bt">Que se passe-t-il derrière un <code>printf</code> ?</span>programme C → bibliothèque C standard → <b>appel système <code>write()</code></b> → noyau → pilote de l'écran → matériel. Le seul à franchir la frontière user/kernel est <code>write</code>.</div>
<div class="retenir"><span class="bt">Les 3 étapes d'un appel système</span>Une instruction spéciale (<b>trap</b>, <i>interruption logicielle</i>) fait passer en mode kernel. Le SE : (1) <b>sauvegarde le contexte</b> du processus demandeur ; (2) <b>exécute la tâche demandée en mode kernel</b> ; (3) <b>restaure le contexte</b> et rend la main. Le programme reprend exactement où il s'était arrêté. C'est le <b>seul point de passage légal</b> du mode user au mode kernel.</div>
<div class="note"><span class="bt">Question type d'examen</span><i>Pourquoi un programme ne peut-il pas écrire directement sur le disque ?</i> Parce que l'instruction d'accès au contrôleur est <b>privilégiée</b>, donc interdite en mode user. Il déclenche une <b>interruption logicielle</b> (appel système), le CPU passe en mode kernel, le noyau sauvegarde le contexte, réalise l'opération via le <b>pilote</b>, restaure le contexte et rend la main.</div>

<h3>7. Unix</h3>
<p><b>Origine :</b> développé dès <b>1969</b> au laboratoire Bell (AT&amp;T) ; première version diffusée, la <b>version 6 (1975)</b>, écrite en <b>langage C</b> (créé pour la portabilité). Unix est une <b>famille</b> de SE multi-utilisateurs et multitâches : AIX (IBM), HP/UX, Solaris, Mac OS (Apple), Linux…</p>
<p><b>Raisons du succès :</b> écrit en langage de haut niveau (portable) ; interface simple ; appels système réutilisables pour écrire de nouvelles commandes ; bon système de fichiers ; multi-utilisateur et multitâche. <b>Philosophie :</b> une commande comme <code>ls</code> est un programme ordinaire écrit avec les mêmes appels système que les tiens : tu peux écrire des commandes qui ont le même statut.</p>
<div class="note"><span class="bt">Structure « pelure d'oignon »</span>Au centre le <b>matériel</b> ; autour le <b>noyau</b> (table des fichiers ouverts, table des processus) atteignable <b>seulement par appels système</b> ; à l'extérieur bibliothèques, commandes, shells, utilitaires, fenêtrage.</div>

<h3>8. Le shell et la syntaxe d'une commande</h3>
<div class="def"><span class="bt">Définition · shell</span>Un <b>interpréteur de commandes</b> : programme qui lit une commande, l'exécute, et attend la suivante. On peut regrouper des commandes dans un fichier : un <b>script shell</b>. Familles : <b>Bourne shells</b> (sh, ksh, bash, zsh) et <b>C-shells</b> (csh, tcsh).</div>
<pre><code>nom_commande  options  arguments
ls -a -l fichier1 fichier2 fichier3     # 2 options, 3 arguments
ls -al fichier1                         # options regroupées : meme chose que -a -l</code></pre>
<p>Les <b>options</b> commencent par <code>-</code> suivi d'une lettre ; les <b>arguments</b> viennent ensuite ; options + arguments = <b>paramètres</b>. Certaines options prennent elles-mêmes un argument.</p>
<h4>Lire une page <code>man</code></h4>
<table class="tbl"><tr><th>Notation</th><th>Sens</th></tr><tr><td><code>[ … ]</code></td><td>facultatif</td></tr><tr><td>hors crochets</td><td>obligatoire</td></tr><tr><td><code>|</code></td><td>l'un <b>ou</b> l'autre, jamais les deux</td></tr><tr><td><code>…</code></td><td>répétable</td></tr></table>
<p>Exemples : <code>cat [-belnstuv] [file ...]</code> : tout est facultatif. <code>tr [-Ccu] -d string1</code> : <code>-d</code> et <code>string1</code> sont obligatoires. <code>[-a|-b]</code> autorise <code>-a</code>, <code>-b</code> ou rien, pas <code>-ab</code>. <code>nom_fichier …</code> = liste non vide ; <code>[nom_fichier …]</code> = liste éventuellement vide.</p>
<div class="retenir"><span class="bt">Code de retour (EXIT STATUS)</span><b>0</b> si la commande s'est déroulée normalement ; sinon un <b>entier strictement positif</b>.</div>

<h3>9. Le système de fichiers d'Unix</h3>
<div class="def"><span class="bt">Définition · fichier</span>Une <b>source de données</b> qu'on peut lire ou une <b>destination</b> où écrire. Donc aussi les dispositifs : le <b>clavier</b> est un fichier (source), l'<b>écran</b> et l'<b>imprimante</b> sont des fichiers (destinations). <b>Tout est fichier</b> sous Unix.</div>
<table class="tbl"><tr><th>Lettre</th><th>Type</th><th>Contenu</th></tr>
<tr><td><code>-</code></td><td>ordinaire</td><td>données, programmes</td></tr><tr><td><code>d</code></td><td>répertoire</td><td>contient d'autres fichiers/répertoires</td></tr><tr><td><code>l</code></td><td>lien symbolique</td><td>raccourci vers un autre fichier</td></tr><tr><td><code>b</code> / <code>c</code></td><td>spécial bloc / caractère</td><td>un dispositif physique (échanges par blocs / par caractères)</td></tr><tr><td><code>p</code></td><td>tube nommé</td><td>fichier FIFO</td></tr></table>
<h4>L'arbre et les répertoires standard</h4>
<figure>${arbre()}<figcaption class="small muted">Arbre de référence du cours. La racine est <code>/</code>.</figcaption></figure>
<table class="tbl"><tr><th>Répertoire</th><th>Contenu</th></tr><tr><td><code>/bin</code>, <code>/usr/bin</code></td><td>commandes Unix (cat, chmod…)</td></tr><tr><td><code>/usr/local/bin</code></td><td>commandes propres au site (gcc…)</td></tr><tr><td><code>/tmp</code></td><td>fichiers temporaires</td></tr><tr><td><code>/etc</code></td><td>administration (passwd…)</td></tr><tr><td><code>/dev</code></td><td>périphériques</td></tr><tr><td><code>/users</code> (ou <code>/home</code>)</td><td>répertoires d'accueil</td></tr></table>
<h4>Désigner un fichier</h4>
<p><code>.</code> = le répertoire lui-même ; <code>..</code> = le répertoire <b>père</b>. Le <b>répertoire courant</b> est celui où tu te trouves ; ton <b>répertoire d'accueil</b> (<i>home</i>) est ton point de départ.</p>
<div class="two"><div class="yes"><b>Désignation absolue</b> : part de la racine, commence <b>toujours par <code>/</code></b>, valable partout : <code>/users/linfg/l2inf201/REP2/f3</code>. À préférer dans un script.</div><div class="yes"><b>Désignation relative</b> : part du répertoire courant. Depuis <code>/users/linfg/l2inf201/REP1</code>, f3 s'écrit <code>../REP2/f3</code> (on remonte au père, puis on redescend). Dépend de l'endroit où l'on est.</div></div>

<h3>10. Droits d'accès, liens et occupation disque</h3>
<p>À chaque fichier : trois classes — <b>u</b> (propriétaire), <b>g</b> (groupe du propriétaire), <b>o</b> (autres) — et trois droits : <b>r</b> (lecture), <b>w</b> (écriture), <b>x</b> (exécution).</p>
<table class="tbl"><tr><th>Droit</th><th>Sur un fichier</th><th>Sur un répertoire</th></tr><tr><td><b>r</b></td><td>lire le fichier</td><td>afficher son contenu</td></tr><tr><td><b>w</b></td><td>modifier le fichier</td><td>ajouter / supprimer des fichiers dedans</td></tr><tr><td><b>x</b></td><td>exécuter (binaire ou script)</td><td>« traverser » le répertoire</td></tr></table>
<div class="warn"><span class="bt">Piège classique</span><b>Supprimer un fichier dépend du droit <code>w</code> sur le RÉPERTOIRE qui le contient</b>, pas des droits du fichier : c'est le répertoire qui est modifié.</div>
<figure>${lsl()}<figcaption class="small muted"><code>ls -l</code> : type (1 caractère), puis 3 fois 3 droits (u, g, o), nombre de liens, propriétaire, groupe, taille, date, nom.</figcaption></figure>
<h4>Liens</h4>
<table class="tbl"><tr><th></th><th>Lien physique (<code>ln</code>)</th><th>Lien symbolique (<code>ln -s</code>)</th></tr>
<tr><td>Nature</td><td>un <b>autre nom du même fichier</b></td><td>un fichier qui <b>contient un chemin</b> (raccourci)</td></tr>
<tr><td>Type dans <code>ls -l</code></td><td><code>-</code></td><td><code>l</code></td></tr>
<tr><td>Portée</td><td>un seul système de fichiers</td><td>peut traverser les systèmes de fichiers</td></tr>
<tr><td>Compteur de liens</td><td>incrémenté (passe à 2)</td><td>inchangé</td></tr>
<tr><td>Si on efface l'autre nom</td><td>le fichier <b>survit</b></td><td>le lien <b>pointe dans le vide</b></td></tr></table>
<pre><code>ln REP1/f1 REP2/f4        # lien physique : f1 et f4 = meme fichier (source puis destination)
ln -s REP1/f2 f5          # lien symbolique : ls -l f5  →  lrwxrwxrwx ... f5 -> REP1/f2
                          # sa taille = nombre de caracteres du chemin ecrit (REP1/f2 = 7)</code></pre>
<p><b>Occupation disque :</b> <code>df -k</code> (<i>disk free</i>) : occupation des systèmes de fichiers ; <code>du -k répertoire</code> (<i>disk usage</i>) : Ko occupés par chaque répertoire d'une arborescence.</p>

<h3>11. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Les 8 points clés</span>
<ul class="sum">
<li>SE = intermédiaire entre programmes et matériel : <b>machine virtuelle</b> (abstraction) qui gère processus, mémoire, fichiers, E/S, réseau.</li>
<li>Il n'agit que <b>sur événements</b> : interruption matérielle (extérieure), exception (faute du programme), interruption logicielle (appel système).</li>
<li>Deux modes : <b>user</b> (instructions privilégiées interdites) et <b>kernel</b>. Seul l'<b>appel système</b> (trap) fait passer légalement de l'un à l'autre : sauvegarde du contexte, exécution, restauration.</li>
<li>Le <b>timer</b> garantit que le SE reprend la main ; la <b>MMU</b> protège la mémoire ; les <b>ACL</b> et droits protègent les ressources.</li>
<li><b>Processus</b> = exécution d'un programme ; le <b>bootstrap</b> charge le noyau.</li>
<li>Unix : 1969, version 6 en 1975 en C, multi-utilisateur multitâche, <b>tout est fichier</b>, arbre de racine <code>/</code>, chemins absolus ou relatifs (<code>.</code>, <code>..</code>).</li>
<li>Commande : <code>nom options arguments</code> ; code de retour <b>0</b> = succès.</li>
<li>Droits u/g/o × r/w/x ; supprimer = <code>w</code> sur le répertoire ; <code>ln</code> = même fichier, <code>ln -s</code> = raccourci ; <code>df</code> disques, <code>du</code> arborescence.</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Quel est le rôle d'un système d'exploitation ?", c: ["il remplace le matériel", "il facilite l'utilisation de l'ordinateur en s'intercalant entre programmes et matériel et en offrant des services", "il compile les programmes", "il stocke uniquement les fichiers"], r: 1, e: "Le SE est un intermédiaire obligé : il présente une machine virtuelle simplifiée (abstraction du matériel)." },
  { id: "q2", q: "Qu'est-ce qu'un processus ?", c: ["un fichier exécutable sur le disque", "une exécution d'un code sous le contrôle du SE", "un composant du processeur", "un type de périphérique"], r: 1, e: "Le programme est statique (fichier) ; le processus est ce programme en train de s'exécuter. Deux lancements = deux processus." },
  { id: "q3", q: "Que fait le bootstrap ?", c: ["il compile le noyau", "il charge le noyau en mémoire depuis un disque au démarrage puis initialise le système", "il gère les droits d'accès", "il exécute les scripts shell"], r: 1, e: "Code exécuté automatiquement au démarrage : charge le noyau en mémoire centrale puis initialise le système." },
  { id: "q4", q: "En mode user du processeur…", c: ["toutes les instructions sont permises", "certaines instructions privilégiées sont interdites", "aucune instruction n'est permise", "seul le SE s'exécute"], r: 1, e: "Le mode user interdit les instructions privilégiées ; le mode kernel autorise l'ensemble des instructions." },
  { id: "q5", q: "Quelle est la différence entre une interruption matérielle et une exception ?", c: ["aucune", "la première vient d'un périphérique extérieur au programme, la seconde d'une erreur du programme (division par 0…)", "la première est volontaire, la seconde non", "la première est logicielle"], r: 1, e: "Interruption matérielle : déclenchée par un périphérique. Exception : faute du code exécuté ou panne matérielle." },
  { id: "q6", q: "Qu'est-ce qu'une interruption logicielle ?", c: ["une panne du disque", "un événement déclenché volontairement par une instruction particulière : l'appel système", "la fin d'un timer", "un signal d'un autre utilisateur"], r: 1, e: "Le programme fait volontairement un appel au SE pour demander un service (read, fork…)." },
  { id: "q7", q: "Quelles sont les trois étapes d'un appel système ?", c: ["compiler, lier, exécuter", "sauvegarder le contexte, exécuter la tâche en mode kernel, restaurer le contexte", "ouvrir, lire, fermer", "lire, interpréter, afficher"], r: 1, e: "Toujours les mêmes : sauvegarde du contexte du demandeur, exécution en mode kernel, restauration du contexte." },
  { id: "q8", q: "À quoi sert le timer de l'horloge ?", c: ["à afficher l'heure", "à garantir que le SE reprend la main (évite qu'un programme monopolise le processeur)", "à mesurer la taille des fichiers", "à chiffrer les données"], r: 1, e: "Il déclenche une interruption après un délai, ce qui permet au SE de reprendre le contrôle même en cas de boucle infinie." },
  { id: "q9", q: "Quel mécanisme matériel déclenche une erreur lors d'un accès mémoire interdit ?", c: ["l'ACL", "la MMU", "le pilote", "le timer"], r: 1, e: "La Memory Management Unit vérifie que l'adresse appartient bien au processus courant." },
  { id: "q10", q: "Que dit la règle 1 sur l'action d'un processus sur un autre ?", c: ["toujours autorisée", "autorisée si U1 = U2 ou si U1 est administrateur", "interdite", "autorisée si les deux sont dans le même répertoire"], r: 1, e: "Un processus de U1 n'agit sur un processus de U2 que si U1 = U2 ou U1 est administrateur du système." },
  { id: "q11", q: "Quelle est la désignation absolue d'un fichier ?", c: ["celle qui part du répertoire courant", "celle qui part de la racine et commence toujours par /", "celle qui utilise ..", "celle qui n'utilise pas de /"], r: 1, e: "Absolue : depuis la racine, toujours valable ; relative : depuis le répertoire courant." },
  { id: "q12", q: "Depuis /users/linfg/l2inf201/REP1, comment désigner relativement f3 situé dans REP2 (même parent) ?", c: ["REP2/f3", "../REP2/f3", "./REP2/f3", "/REP2/f3"], r: 1, e: ".. remonte au répertoire père (l2inf201), puis on redescend dans REP2." },
  { id: "q13", q: "Que faut-il pour supprimer un fichier ?", c: ["le droit w sur le fichier", "le droit w sur le répertoire qui le contient", "le droit x sur le fichier", "le droit r sur le répertoire"], r: 1, e: "C'est le répertoire qui est modifié par la suppression : le droit w sur le répertoire est requis." },
  { id: "q14", q: "Que signifie -rw-r--r-- ?", c: ["répertoire, tous les droits", "fichier ordinaire : propriétaire lit et écrit, groupe et autres lisent seulement", "lien symbolique exécutable", "fichier exécutable par tous"], r: 1, e: "- = fichier ordinaire ; rw- pour u ; r-- pour g ; r-- pour o. Personne ne l'exécute." },
  { id: "q15", q: "Que se passe-t-il si on efface le fichier f2 visé par le lien symbolique f5 ?", c: ["f5 est effacé aussi", "f5 pointe dans le vide ; avec un lien physique, le fichier aurait survécu", "f2 revient automatiquement", "rien"], r: 1, e: "Un lien symbolique contient seulement un chemin : sans cible il pointe dans le vide. Un lien physique est un second nom du même fichier, qui survit." },
], qcm));

const exemple = {
  titre: "Du clic dans le shell au disque : suivre une commande de bout en bout",
  enonce: r`<p>Tu tapes <code>cat notes.txt</code> dans un shell et le contenu s'affiche. (1) Décris la chaîne des événements jusqu'à l'écran. (2) Explique pourquoi <code>cat</code> ne lit pas le disque lui-même. (3) Que renvoie <code>cat</code> si <code>notes.txt</code> n'existe pas ?</p>`,
  corrige: r`
<p><b>Étape 1 : analyser la ligne.</b> Le <b>shell</b> (un programme ordinaire en mode user) lit <code>cat notes.txt</code>, la découpe en <b>nom</b> (<code>cat</code>) et <b>argument</b> (<code>notes.txt</code>), cherche l'exécutable dans <code>/bin</code> ou <code>/usr/bin</code>.</p>
<p><b>Étape 2 : créer le processus.</b> Le shell demande au SE, par <b>appels système</b>, de créer un <b>processus</b> exécutant <code>cat</code>.</p>
<p><b>Étape 3 : lire le fichier.</b> <code>cat</code> appelle <code>open</code> puis <code>read</code> : une <b>interruption logicielle</b> fait passer le CPU en <b>mode kernel</b>. Le noyau sauvegarde le contexte de <code>cat</code>, vérifie les <b>droits</b> (propriétaire/groupe/autres, droit <code>r</code> nécessaire), demande au <b>pilote</b> du disque de lire, puis <b>restaure le contexte</b>. Le périphérique signale la fin par une <b>interruption matérielle</b>.</p>
<p><b>Étape 4 : afficher.</b> <code>cat</code> appelle <code>write</code> (même chemin), le noyau transmet au pilote de l'écran (qui est lui aussi un « fichier »).</p>
<p><b>Réponse (2) :</b> l'accès au contrôleur du disque est une <b>instruction privilégiée</b>, interdite en mode user : seul le noyau peut la faire, d'où l'appel système.</p>
<p><b>Réponse (3) :</b> la commande échoue, affiche une erreur et renvoie un <b>code de retour strictement positif</b> (0 = succès).</p>
<p><b>À retenir :</b> shell et <code>cat</code> sont des programmes ordinaires ; tout contact avec le matériel passe par un appel système (trap) → mode kernel → pilote → retour.</p>`,
};

const exos = [
  { id: "e1", titre: "Classer des événements", enonce: r`<p>Classe chaque événement : interruption matérielle, exception ou interruption logicielle : (a) division par zéro ; (b) l'utilisateur appuie sur une touche ; (c) un programme appelle <code>fork</code> ; (d) le timer expire ; (e) accès à une adresse interdite.</p>`, indice: "Qui est à l'origine : un périphérique, une faute, un appel volontaire ?", corrige: r`<p>(a) <b>exception</b> ; (b) <b>interruption matérielle</b> (clavier) ; (c) <b>interruption logicielle</b> (appel système) ; (d) <b>interruption matérielle</b> (timer) ; (e) <b>exception</b> (la MMU signale l'accès interdit, le noyau traite).</p>` },
  { id: "e2", titre: "Chemins absolus et relatifs", enonce: r`<p>Avec l'arbre du cours, le répertoire courant est <code>/users/linfg/l2inf201/REP2</code>. Donne le chemin <b>relatif</b> de <code>f2</code> (dans REP1) et le chemin <b>absolu</b> de <code>f4</code>.</p>`, indice: "REP1 et REP2 sont tous deux dans l2inf201.", corrige: r`<p>Relatif de f2 : <code>../REP1/f2</code>. Absolu de f4 : <code>/users/linfg/l2inf201/REP2/f4</code>.</p>` },
  { id: "e3", titre: "Droits et suppression", enonce: r`<p>Le fichier <code>rapport</code> est en <code>-r--r--r--</code> dans un répertoire <code>d rwx r-x r-x</code> qui t'appartient. Peux-tu le supprimer ? Le modifier ? Que se passe-t-il si le répertoire devient <code>r-x</code> pour toi ?</p>`, indice: "La suppression dépend du répertoire, la modification du fichier.", corrige: r`<p>Supprimer : <b>oui</b> (w sur le répertoire). Modifier : <b>non</b> (pas de w sur le fichier). Si le répertoire n'a plus w pour toi : <b>suppression impossible</b>.</p>` },
  { id: "e4", titre: "Liens physique et symbolique", enonce: r`<p>Après <code>ln a b</code> puis <code>ln -s a c</code>, on exécute <code>rm a</code>. Qu'advient-il de <code>b</code> et de <code>c</code> ? Quel est le nombre de liens de <code>a</code> avant le <code>rm</code> ?</p>`, indice: "Lien physique = second nom du même fichier.", corrige: r`<p>Avant <code>rm</code>, le fichier a <b>2 liens</b> (a et b) ; c est un symbolique, il ne compte pas. Après <code>rm a</code> : <b>b</b> existe toujours (même fichier, 1 lien) ; <b>c</b> pointe dans le vide.</p>` },
];

export default {
  id: "bas-1",
  duree: "environ 50 min de lecture",
  objectifs: [
    "Définir un système d'exploitation, un processus, le noyau, l'appel système.",
    "Distinguer mode user et mode kernel, et les trois types d'événements.",
    "Expliquer comment un programme obtient un service du SE (les 3 étapes de l'appel système).",
    "Lire une commande Unix et une page man ; lire ls -l (type, droits u/g/o).",
    "Distinguer chemin absolu et relatif, lien physique et symbolique.",
  ],
  savoirFaire: [
    "Savoir ce qu'est un programme, un fichier, un répertoire dans un ordinateur.",
    "Savoir à quoi servent processeur, mémoire, disque, clavier, écran.",
    "Savoir ouvrir un terminal et taper une commande (ou être prêt à l'apprendre ici).",
  ],
  cours, controles, exemple, exos,
};
