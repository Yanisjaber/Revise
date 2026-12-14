// Corrigés des évaluations blanches de BAS (même ordre que ../bas.js).
const r = String.raw;

const c1 = r`
<h3>Exercice 1</h3>
<p><b>1.</b> <b>Noyau</b> : partie centrale du système d'exploitation, qui s'exécute en mode privilégié et gère le matériel et les ressources. <b>Processus</b> : programme en cours d'exécution (avec son état, sa mémoire, son PCB). <b>Appel système</b> : demande d'un service au noyau faite par un programme (lire un fichier, créer un processus…). Les deux modes protègent le système : en mode <i>user</i> un programme ne peut pas exécuter les instructions privilégiées ni toucher au matériel ou à la mémoire des autres ; seul le noyau, en mode <i>kernel</i>, le peut.</p>
<p><b>2.</b> (1) Le programme place le numéro de l'appel et ses arguments, puis exécute une instruction spéciale (<i>trap</i>) : le processeur passe en <b>mode kernel</b> et saute dans le noyau. (2) Le noyau vérifie les arguments et les droits, puis effectue la lecture. (3) Le noyau place le résultat, repasse en <b>mode user</b> et rend la main au programme.</p>
<p><b>3.</b> Premier caractère <code>-</code> : fichier ordinaire. <code>rwx</code> (u) : le propriétaire <code>alice</code> lit, écrit, exécute. <code>r-x</code> (g) : le groupe <code>staff</code> lit et exécute. <code>---</code> (o) : les autres n'ont aucun droit. <code>2</code> : nombre de liens physiques. Peuvent exécuter : <code>alice</code> et les membres de <code>staff</code>. Commande : <code>chmod g-x,o+r prog</code>.</p>

<h3>Exercice 2</h3>
<p><b>1.</b> <code>a?.txt</code> : <code>a1.txt a2.txt</code> (<code>?</code> = un seul caractère, donc pas <code>a10.txt</code>). <code>a*.txt</code> : <code>a1.txt a2.txt a10.txt</code>. <code>[ab]1.*</code> : <code>a1.txt b1.txt</code>. <code>*[0-9]*</code> : <code>a1.txt a2.txt a10.txt b1.txt</code> (ni <code>notes.md</code> ni <code>Makefile</code>, sans chiffre).</p>
<p><b>2.</b> <code>echo '$HOME *'</code> affiche littéralement <code>$HOME *</code> (les apostrophes protègent tout). <code>echo "$HOME *"</code> développe la variable mais pas l'étoile : <code>/home/…​ *</code>. <code>echo $HOME \*</code> : variable développée, étoile protégée par le backslash : <code>/home/… *</code>.</p>
<p><b>3.</b> (a) stdout (<code>a1.txt</code>) dans <code>out</code>, stderr (message d'erreur sur <code>zzz</code>) dans <code>err</code>. (b) <code>2&gt;&amp;1</code> est lu <b>avant</b> <code>&gt; out</code> : stderr est envoyé là où va stdout <i>à cet instant</i> (le terminal), puis stdout va dans <code>out</code> : l'erreur s'affiche à l'écran, <code>out</code> contient <code>a1.txt</code>. (c) stdout vers <code>out</code>, puis stderr vers « là où va stdout » : <code>out</code> reçoit les deux. (d) <code>cat</code> lit les lignes qui suivent (<i>here-document</i>) jusqu'à la ligne <code>FIN</code> et les écrit dans <code>f</code>.</p>

<h3>Exercice 3</h3>
<p><b>1.</b> Expression : <code>;[AB][0-9];[0-9]\{1,2\}\.[0-9]$</code>. Lignes ne la vérifiant pas, comptées : <code>grep -c -v ';[AB][0-9];[0-9]\{1,2\}\.[0-9]$' etudiants.csv</code>.</p>
<p><b>2.</b> <code>cut -d';' -f1,4 etudiants.csv | sort -t';' -k2 -nr | head -5</code> : <code>cut</code> garde nom et note, <code>sort</code> trie numériquement sur le champ 2 (séparateur <code>;</code>) en ordre décroissant, <code>head -5</code> garde les cinq premières lignes.</p>
<p><b>3.</b> <code>\(…\)</code> mémorise le nom (<code>\1</code> = <code>Durand</code>) et le prénom (<code>\2</code> = <code>Lea</code>) ; le résultat est <code>Lea Durand;B2;14.5</code> (prénom et nom échangés). <code>tr -s ' ' &lt; f</code> comprime chaque suite d'espaces en un seul. <code>tr a-z A-Z</code> convertit les minuscules en majuscules (entrée standard vers sortie standard).</p>

<h3>Exercice 4</h3>
<p>Total des durées : 12.</p>
<p><b>1. FCFS</b> : P1 [0–6], P2 [6–9], P3 [9–10], P4 [10–12]. Séjours (fin − arrivée) : P1 6, P2 8, P3 8, P4 9 ; moyenne \(31/4=7{,}75\).</p>
<p><b>2. SJF</b> (sans réquisition) : P1 [0–6] ; à \(t=6\), les plus courts d'abord : P3 [6–7], P4 [7–9], P2 [9–12]. Séjours : P1 6, P3 5, P4 6, P2 11 ; moyenne \(28/4=7\).</p>
<p><b>3. Round Robin (q = 2)</b> : P1 [0–2] ; file à \(t=2\) : P2, P3 (arrivé en même temps que l'interruption, passe avant P1), P1 ; P2 [2–4] (reste 1) ; P3 [4–5] (fini) ; P1 [5–7] (reste 2) ; P4 [7–9] ; P2 [9–10] ; P1 [10–12]. Séjours : P1 12, P2 9, P3 3, P4 6 ; moyenne \(30/4=7{,}5\).</p>
<p><b>4.</b> États : <i>prêt</i>, <i>élu</i> (en cours), <i>bloqué</i>. Transitions : prêt → élu (<b>l'ordonnanceur</b> choisit le processus) ; élu → prêt (fin du quantum, réquisition) ; élu → bloqué (attente d'une entrée-sortie) ; bloqué → prêt (fin de l'entrée-sortie, par interruption).</p>`;

const c2 = r`
<h3>Exercice 1</h3>
<p><b>1.</b> Relatif : <code>../cours/bas.txt</code>. Absolu : <code>/home/lea/cours/bas.txt</code>. <code>cd ..</code> : répertoire parent (<code>/home/lea</code>) ; <code>cd ~</code> : répertoire personnel ; <code>cd -</code> : retour au répertoire précédent.</p>
<p><b>2.</b> <b>Lien physique</b> : un second nom pour le <b>même inode</b> ; si on supprime l'original, le fichier reste accessible par l'autre nom (le contenu n'est effacé que lorsque le nombre de liens tombe à 0). <b>Lien symbolique</b> : petit fichier qui contient le chemin de la cible ; si on supprime l'original, le lien est <b>cassé</b>. Le nombre affiché par <code>ls -l</code> est le nombre de liens physiques de l'inode (un lien symbolique ne l'augmente pas).</p>
<p><b>3.</b> Les crochets indiquent un élément <b>facultatif</b> ; <code>…</code> = répétable. <code>grep -c</code> est <b>incorrect</b> (le motif, obligatoire, manque). <code>grep -vi a f</code> est correct (options <code>-v</code> et <code>-i</code>, motif <code>a</code>, fichier <code>f</code>). <code>grep f</code> est correct (motif <code>f</code>, entrée standard).</p>

<h3>Exercice 2</h3>
<p><b>1.</b></p>
<pre><code>#!/bin/sh
manquants=0
for f in "$@"
do
    if test -f "$f"
    then
        echo "$f : $(wc -l &lt; "$f") lignes"
    else
        echo "$f : introuvable"
        manquants=1
    fi
done
echo "$# paramètres"
exit $manquants</code></pre>
<p><b>2.</b> Avec <code>./compte.sh a b</code> : <code>$0</code> = <code>./compte.sh</code> (nom du script) ; <code>$1</code> = <code>a</code> ; <code>$#</code> = 2 (nombre de paramètres) ; <code>$@</code> = <code>a b</code> (la liste des paramètres) ; <code>$?</code> = code de retour de la dernière commande (0 si réussie, ≠ 0 sinon ; après l'exécution du script, c'est le code du <code>exit</code>, ici 1) ; <code>$$</code> = numéro (PID) du processus shell qui exécute le script.</p>
<p><b>3.</b> <code>./compte.sh</code> lance un <b>shell fils</b> : le <code>cd</code> et les variables modifiés dans le script n'affectent pas le shell appelant (le fils a sa propre copie de l'environnement). <code>. ./compte.sh</code> exécute les commandes <b>dans le shell courant</b> : <code>cd /tmp</code> et les variables persistent. Pour être exécutable : <code>chmod u+x compte.sh</code> et la première ligne <code>#!/bin/sh</code>.</p>
<p><b>4.</b></p>
<pre><code>for i in 1 2 3 4 5
do
    echo $i
done

i=1
while test $i -le 5
do
    echo $i
    i=$(expr $i + 1)
done</code></pre>

<h3>Exercice 3</h3>
<p><b>1.</b></p>
<pre><code>case "$1" in
    r|read)   echo lecture ;;
    w|write)  echo écriture ;;
    *)        echo inconnu ;;
esac</code></pre>
<p><b>2.</b> <code>true</code> : 0 ; <code>false</code> : 1 ; <code>test 3 -lt 2</code> : 1 (faux) ; <code>grep zzz /etc/passwd</code> (absent) : 1 (aucune ligne trouvée). En shell, <b>0 = vrai</b>. <code>cmd1 &amp;&amp; cmd2 || cmd3</code> : <code>cmd2</code> n'est exécutée que si <code>cmd1</code> réussit ; <code>cmd3</code> est exécutée si <code>cmd1</code> <b>ou</b> <code>cmd2</code> échoue (ce n'est donc pas un vrai « si… sinon »).</p>

<h3>Exercice 4</h3>
<p><b>1.</b> Un bloc de 1 Ko contient \(1024/4=256\) pointeurs. Taille maximale : \((10+256+256^2)\) blocs \(=65\,802\) blocs, soit \(65\,802\) Ko \(\approx64{,}3\) Mo. L'indirect simple sert à partir du 11ᵉ bloc, c'est-à-dire pour un fichier de plus de 10 Ko. Un répertoire est une table qui associe à chaque <b>nom</b> un <b>numéro d'inode</b>.</p>
<p><b>2.</b> Référence \(1\,2\,3\,4\,1\,2\,5\,1\,2\,3\,4\,5\), 3 cadres. <b>FIFO</b> : états après chaque référence : 1 ; 1 2 ; 1 2 3 ; 2 3 4 ; 3 4 1 ; 4 1 2 ; 1 2 5 ; (1 : présent) ; (2 : présent) ; 2 5 3 ; 5 3 4 ; (5 : présent) → <b>9 défauts</b>. <b>LRU</b> : 1 ; 1 2 ; 1 2 3 ; 2 3 4 ; 3 4 1 ; 4 1 2 ; 1 2 5 ; 2 5 1 (présent) ; 5 1 2 (présent) ; 1 2 3 ; 2 3 4 ; 3 4 5 → <b>10 défauts</b>.</p>
<p><b>3.</b> <b>OPT</b> (on évince la page dont la prochaine utilisation est la plus lointaine) : 1 ; 1 2 ; 1 2 3 ; 1 2 4 ; (1) ; (2) ; 1 2 5 ; (1) ; (2) ; 2 5 3 ; 5 3 4 ; (5) → <b>7 défauts</b>. Classement : OPT (7) &lt; FIFO (9) &lt; LRU (10) sur cette suite (LRU fait ici pire que FIFO, ce qui est exceptionnel). OPT n'est pas implémentable : il faudrait connaître les accès <b>futurs</b> ; il sert de référence.</p>`;

const c3 = r`
<h3>Exercice 1</h3>
<p><b>(a)</b> Compte les <b>fichiers ordinaires</b> du répertoire : <code>grep '^-'</code> garde les lignes de <code>ls -l</code> qui commencent par <code>-</code>, <code>wc -l</code> les compte. <b>(b)</b> Supprime les lignes de commentaire (<code>^#</code>), puis compte celles qui contiennent <code>=</code> : nombre de lignes de paramétrage actives de <code>conf</code>. <b>(c)</b> <code>cut</code> garde le login (champ 1) et le shell (champ 7) ; <code>sort -t: -k2</code> trie sur le champ 2 (le shell) ; <code>uniq -c</code> compte les lignes <b>identiques consécutives</b> ; <code>res</code> contient donc des lignes « effectif login:shell », triées par shell. Les logins étant tous différents, tous les effectifs valent 1. <b>(d)</b> <code>tr -s ' ' '\n'</code> remplace les espaces par des fins de ligne (et comprime) : <code>a</code>, <code>b</code>, <code>c</code> sur trois lignes ; <code>sort -r</code> trie en ordre inverse : <code>c</code>, <code>b</code>, <code>a</code>.</p>

<h3>Exercice 2</h3>
<p><b>1.</b> (a) <code>^[ ]*$</code> ; (b) <code>^#</code> ; (c) <code>\.c$</code> (le point doit être protégé) ; (d) <code>^[a-z]\{3\}$</code> ; (e) <code>[0-9]\{3,\}</code>.</p>
<p><b>2.</b> <code>grep *.c</code> : le <b>shell</b> remplace <code>*.c</code> par les noms de fichiers (<code>a.c b.c</code>) <i>avant</i> de lancer <code>grep</code> : on exécute <code>grep a.c b.c</code>, qui cherche le motif <code>a.c</code> dans <code>b.c</code>. <code>grep '*.c'</code> : le motif est maintenant une expression régulière (étoile en début de motif), et il manque les fichiers : <code>grep</code> lit l'entrée standard. Bonne commande : <code>grep main *.c</code> (motif <code>main</code>, fichiers développés par le shell). Le <code>*</code> du shell signifie « n'importe quelle suite de caractères » dans un nom de fichier ; le <code>*</code> d'une regex signifie « zéro ou plusieurs fois le caractère précédent ».</p>

<h3>Exercice 3</h3>
<pre><code>#!/bin/sh
if test $# -ne 1
then
    echo "usage : $0 repertoire" &gt;&amp;2
    exit 2
fi
if test ! -d "$1"
then
    echo "$1 n'est pas un répertoire" &gt;&amp;2
    exit 1
fi
mkdir -p /tmp/sauv
n=0
for f in "$1"/*
do
    if test -f "$f"
    then
        cp "$f" /tmp/sauv
        n=$(expr $n + 1)
    fi
done
echo "$n fichiers copiés"
./log.sh "$n fichiers copiés depuis $1"
exit 0</code></pre>
<p>Points clés : test du nombre de paramètres (<code>$#</code>), messages d'erreur sur la sortie d'erreur (<code>&gt;&amp;2</code>) avec des codes de retour distincts (2 et 1), <code>"$1"/*</code> développé par le shell, <code>test -f</code> pour ne copier que les fichiers réguliers, compteur avec <code>expr</code>, appel de <code>log.sh</code> avec un paramètre entre guillemets.</p>

<h3>Exercice 4</h3>
<p><b>1.</b> Le compteur ordinal (PC) désigne l'instruction à exécuter : charger l'instruction (PC → PC+1), la décoder, l'exécuter.</p>
<table border="1" cellpadding="3" style="border-collapse:collapse"><tr><th>PC</th><th>Instruction</th><th>Effet</th></tr>
<tr><td>0</td><td>LOAD R1, [100]</td><td>R1 ← a (lecture mémoire adresse 100)</td></tr>
<tr><td>1</td><td>LOAD R2, [101]</td><td>R2 ← b</td></tr>
<tr><td>2</td><td>ADD R1, R2</td><td>R1 ← R1 + R2 (UAL) : R1 = a + b</td></tr>
<tr><td>3</td><td>STORE R1, [102]</td><td>mémoire[102] ← R1 : c = a + b</td></tr>
<tr><td>4</td><td>JMP 4</td><td>boucle sur place (fin du programme)</td></tr></table>
<p><b>2.</b> Une <b>interruption d'horloge</b> (fin du quantum) ou un événement (fin d'E/S, appel bloquant) fait passer le processeur en <b>mode privilégié</b> ; le noyau <b>sauvegarde le contexte</b> du processus sortant (registres, compteur ordinal, pointeur de pile) dans son <b>PCB</b>, l'ordonnanceur choisit le suivant, le noyau <b>restaure</b> son contexte et repasse en mode restreint. Ce temps ne sert à aucun programme : avec un quantum trop petit, la proportion de temps perdu en commutations devient importante.</p>
<p><b>3.</b> Round Robin, quantum 3 : P1 [0–3] (reste 2) ; file : P2 (arrivé à 1), P3 (arrivé à 2), P1 ; P2 [3–6] (fini) ; P3 [6–8] (fini) ; P1 [8–10] (fini). Séjours : P1 \(10-0=10\), P2 \(6-1=5\), P3 \(8-2=6\) ; moyenne \(21/3=7\).</p>`;

export default [c1, c2, c3];
