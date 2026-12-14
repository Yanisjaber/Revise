// Évaluations blanches de BAS (Bases de l'architecture et des systèmes) : Unix, shell, regex, scripts, processus/mémoire (3 sujets, 1h30, sans correction). Barème sur 20.
const r = String.raw;
const PDF = (n) => `src/features/partiel/evals/pdf/bas-eval-${n}.pdf`;
const entete = r`<div class="note"><b>Consignes. </b>Durée : <b>1h30</b>. Aucun document, aucune machine. Les commandes sont à écrire pour un shell <b>sh</b> sous Unix/Linux. Justifier chaque réponse ; pour les commandes, expliquer chaque partie. Barème sur 20 (indicatif).</div>`;

const eval1 = {
  titre: "Appels système, fichiers, redirections, filtres, ordonnancement",
  pdf: PDF(1),
  html: entete + r`
<h3>Exercice 1 — Système d'exploitation (4 points)</h3>
<p><b>1.</b> (1 pt) Définir : noyau, processus, appel système. Pourquoi existe-t-il un mode <i>user</i> et un mode <i>kernel</i> ?</p>
<p><b>2.</b> (1,5 pt) Un programme veut lire un fichier. Décrire les <b>trois étapes</b> d'un appel système et ce qui se passe au niveau du mode du processeur.</p>
<p><b>3.</b> (1,5 pt) On affiche : <code>-rwxr-x--- 2 alice staff 4096 Dec 14 21:00 prog</code>. Expliquer chaque champ (type, droits <i>u/g/o</i>, nombre de liens). Qui peut exécuter <code>prog</code> ? Donner la commande <code>chmod</code> en notation symbolique qui ajoute la lecture pour les autres et retire l'exécution au groupe.</p>

<h3>Exercice 2 — Métacaractères et redirections (5 points)</h3>
<p>Le répertoire courant contient : <code>a1.txt a2.txt a10.txt b1.txt notes.md Makefile</code>.</p>
<p><b>1.</b> (1,5 pt) Quels fichiers sont désignés par <code>a?.txt</code>, <code>a*.txt</code>, <code>[ab]1.*</code>, <code>*[0-9]*</code> ?</p>
<p><b>2.</b> (1 pt) Que fait <code>echo '$HOME *'</code>, <code>echo "$HOME *"</code> et <code>echo $HOME \*</code> ? (distinguer apostrophes, guillemets, backslash)</p>
<p><b>3.</b> (2,5 pts) Expliquer précisément l'effet de chacune et dire où vont stdout et stderr :<br>(a) <code>ls a1.txt zzz &gt; out 2&gt; err</code> ; (b) <code>ls a1.txt zzz 2&gt;&amp;1 &gt; out</code> ; (c) <code>ls a1.txt zzz &gt; out 2&gt;&amp;1</code> ; (d) <code>cat &lt;&lt; FIN &gt; f</code> (suivi de lignes et de <code>FIN</code>).</p>

<h3>Exercice 3 — Expressions régulières et filtres (5 points)</h3>
<p>Le fichier <code>etudiants.csv</code> contient des lignes <code>nom;prenom;groupe;note</code> (ex. <code>Durand;Lea;B2;14.5</code>).</p>
<p><b>1.</b> (1,5 pt) Écrire une expression régulière qui reconnaît les lignes dont le groupe est <code>A</code> ou <code>B</code> suivi d'un chiffre et dont la note est de la forme « un ou deux chiffres, un point, un chiffre » à la fin de la ligne (ex. <code>;B2;14.5</code> et <code>;A1;9.0</code> sont acceptés) ; puis donner le <code>grep</code> qui <b>compte</b> les lignes qui ne la vérifient pas.</p>
<p><b>2.</b> (2 pts) Écrire une commande (avec pipes) qui affiche les <b>5 meilleures notes</b> avec le nom (<code>sort</code>, <code>cut</code>, éventuellement <code>head</code>).</p>
<p><b>3.</b> (1,5 pt) Que fait <code>sed 's/\([^;]*\);\([^;]*\);/\2 \1;/' etudiants.csv</code> sur <code>Durand;Lea;B2;14.5</code> ? Que fait <code>tr -s ' ' &lt; f</code> ? <code>tr a-z A-Z</code> ?</p>

<h3>Exercice 4 — Processus et ordonnancement (6 points)</h3>
<p>Quatre processus arrivent ainsi (durée en unités de temps) : P1 (arrivée 0, durée 6), P2 (arrivée 1, durée 3), P3 (arrivée 2, durée 1), P4 (arrivée 3, durée 2).</p>
<p><b>1.</b> (1,5 pt) Diagramme de Gantt et temps de séjour moyen pour <b>FCFS</b>.</p>
<p><b>2.</b> (1,5 pt) Idem pour <b>SJF</b> (sans réquisition).</p>
<p><b>3.</b> (2 pts) Idem pour <b>Round Robin</b> de quantum 2 (convention : un processus qui arrive à l'instant où un autre est interrompu passe avant lui dans la file).</p>
<p><b>4.</b> (1 pt) Dessiner le diagramme à trois états d'un processus et nommer chaque transition ; qui déclenche « prêt → élu » ?</p>`,
};

const eval2 = {
  titre: "Chemins, scripts, conditions, inode, pagination",
  pdf: PDF(2),
  html: entete + r`
<h3>Exercice 1 — Arborescence et liens (4 points)</h3>
<p>Arborescence : <code>/home/lea/</code> contient <code>cours/</code> (avec <code>bas.txt</code>) et <code>tmp/</code>. On est dans <code>/home/lea/tmp</code>.</p>
<p><b>1.</b> (1 pt) Donner le chemin <b>relatif</b> puis <b>absolu</b> de <code>bas.txt</code>. Que font <code>cd ..</code>, <code>cd ~</code>, <code>cd -</code> ?</p>
<p><b>2.</b> (1,5 pt) Distinguer <b>lien physique</b> (<code>ln</code>) et <b>lien symbolique</b> (<code>ln -s</code>) : que se passe-t-il pour chacun si on supprime l'original ? Quel est le nombre de liens affiché par <code>ls -l</code> ?</p>
<p><b>3.</b> (1,5 pt) Lire une page <code>man</code> : on lit <code>grep [-civn] motif [fichier ...]</code>. Que signifient les crochets ? Les appels <code>grep -c</code>, <code>grep -vi a f</code>, <code>grep f</code> sont-ils corrects ?</p>

<h3>Exercice 2 — Scripts (6 points)</h3>
<p><b>1.</b> (2 pts) Écrire un script <code>compte.sh</code> qui prend en paramètres une liste de fichiers, et pour chacun affiche « <i>nom</i> : <i>n</i> lignes » ou « <i>nom</i> : introuvable » ; il affiche à la fin le nombre de paramètres reçus et se termine avec le code <code>1</code> si au moins un fichier est introuvable. (<code>test -f</code>, <code>$#</code>, <code>"$@"</code>, <code>wc -l</code>.)</p>
<p><b>2.</b> (1,5 pt) Expliquer <code>$0 $1 $# $@ $? $$</code> sur l'appel <code>./compte.sh a b</code> (supposons que <code>a</code> existe et pas <code>b</code>).</p>
<p><b>3.</b> (1,5 pt) Quelle différence entre <code>./compte.sh</code> et <code>. ./compte.sh</code> (le script modifie une variable et fait <code>cd /tmp</code>) ? Pourquoi un shell fils ? Que faut-il pour que <code>./compte.sh</code> soit exécutable ?</p>
<p><b>4.</b> (1 pt) Écrire une boucle <code>for</code> puis une boucle <code>while</code> qui affichent les entiers de 1 à 5.</p>

<h3>Exercice 3 — Conditions (4 points)</h3>
<p><b>1.</b> (2 pts) Écrire un <code>case</code> qui, selon <code>$1</code>, affiche « lecture » pour <code>r</code> ou <code>read</code>, « écriture » pour <code>w</code> ou <code>write</code>, et « inconnu » sinon.</p>
<p><b>2.</b> (2 pts) Que valent <code>$?</code> après <code>true</code>, <code>false</code>, <code>test 3 -lt 2</code>, <code>grep zzz /etc/passwd</code> (zzz absent) ? Expliquer <code>cmd1 &amp;&amp; cmd2 || cmd3</code>.</p>

<h3>Exercice 4 — Fichiers et mémoire (6 points)</h3>
<p><b>1.</b> (2 pts) Un inode contient 10 pointeurs directs, 1 indirect simple et 1 indirect double ; un bloc fait 1 Ko et un pointeur 4 octets. Combien de pointeurs par bloc ? Taille maximale d'un fichier ? À partir de quelle taille utilise-t-on l'indirect simple ? Que contient un répertoire ?</p>
<p><b>2.</b> (2 pts) Mémoire paginée, 3 cadres, référence <code>1 2 3 4 1 2 5 1 2 3 4 5</code>. Compter les défauts de page avec <b>FIFO</b> et <b>LRU</b> (tableaux d'état).</p>
<p><b>3.</b> (2 pts) Avec le même énoncé, compter pour <b>OPT</b>. Classer les trois algorithmes. Pourquoi OPT n'est-il pas implémentable ?</p>`,
};

const eval3 = {
  titre: "Enchaînements de filtres, scripts complets, commutation et pagination",
  pdf: PDF(3),
  html: entete + r`
<h3>Exercice 1 — Lecture de commandes (4 points)</h3>
<p>Que fait (précisément) chacune des commandes suivantes ? Quel est le contenu de <code>res</code> à la fin ?</p>
<p>(a) <code>ls -l | grep '^-' | wc -l</code> ; (b) <code>grep -v '^#' conf | grep -c '='</code> ; (c) <code>cut -d: -f1,7 /etc/passwd | sort -t: -k2 | uniq -c &gt; res</code> ; (d) <code>echo "a b  c" | tr -s ' ' '\n' | sort -r</code>.</p>
<p>(4 × 1 pt)</p>

<h3>Exercice 2 — Expressions régulières (4 points)</h3>
<p><b>1.</b> (2 pts) Écrire une expression régulière (pour <code>grep</code>) qui reconnaît : (a) les lignes vides ou ne contenant que des espaces ; (b) les lignes commençant par <code>#</code> ; (c) les lignes se terminant par <code>.c</code> ; (d) les mots de exactement 3 lettres minuscules seuls sur la ligne ; (e) les lignes qui contiennent au moins 3 chiffres consécutifs (avec <code>\{n\}</code> / <code>\{n,\}</code>).</p>
<p><b>2.</b> (2 pts) Pourquoi <code>grep *.c</code> et <code>grep '*.c'</code> ne font pas ce qu'on croit ? Donner la bonne commande pour chercher la chaîne <code>main</code> dans tous les fichiers <code>.c</code>. Quelle est la différence entre le <code>*</code> du shell et celui d'une expression régulière ?</p>

<h3>Exercice 3 — Script complet (6 points)</h3>
<p>Écrire <code>sauvegarde.sh</code> :</p>
<p>— il prend un nom de répertoire en paramètre (sinon il affiche l'usage sur <b>stderr</b> et quitte avec le code 2) ;</p>
<p>— si ce n'est pas un répertoire, il affiche une erreur (stderr) et quitte avec le code 1 ;</p>
<p>— sinon, il copie chaque fichier régulier du répertoire dans <code>/tmp/sauv</code> (créé si besoin), compte les copies et affiche « <i>n</i> fichiers copiés » ;</p>
<p>— il passe en paramètre à un script <code>log.sh</code> le message à écrire.</p>
<p>On utilisera <code>test -d</code>, <code>test -f</code>, <code>mkdir -p</code>, <code>cp</code>, une boucle <code>for</code> avec <code>$1/*</code>, <code>expr</code> ou <code>$(( ))</code> pour le compteur, <code>&gt;&amp;2</code>. (Barème : arguments 1,5 ; tests 1,5 ; boucle et compteur 2 ; appel et codes de retour 1.)</p>

<h3>Exercice 4 — Processeur, processus, mémoire (6 points)</h3>
<p><b>1.</b> (2 pts) Un CPU a les instructions <code>LOAD</code>, <code>ADD</code>, <code>STORE</code>, <code>JMP</code>. Dérouler un programme qui calcule <code>c = a + b</code> (adresses 100, 101, 102) : instruction, registre, mémoire à chaque étape.</p>
<p><b>2.</b> (2 pts) Décrire la <b>commutation de contexte</b> : qui l'initie (horloge, interruption), ce qu'on sauvegarde (PCB), en quel mode. Pourquoi son coût limite-t-il un quantum trop petit ?</p>
<p><b>3.</b> (2 pts) Round Robin de quantum 3 : P1 (arrivée 0, durée 5), P2 (arrivée 1, durée 3), P3 (arrivée 2, durée 2). Gantt, temps de séjour de chacun et moyen.</p>`,
};

export default [eval1, eval2, eval3];
