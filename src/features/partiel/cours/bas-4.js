// Cours « Scripts shell » (BAS, cours 4). Sources (jamais modifiées) : bas cm-3 (scripts), td-3, td-4, tp-2.
import { rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/bas-4.js";
const r = String.raw;

// Shell père lance un shell fils qui exécute le script.
function pereFils() {
  const b = (x, y, w, h, t, f, sub) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${f}" stroke="var(--line)"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">${t}</text>${sub ? `<text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" font-size="11" fill="currentColor">${sub}</text>` : ""}`;
  return `<svg viewBox="0 0 560 190" style="width:100%;max-width:620px" role="img" aria-label="Shell père et shell fils"><defs><marker id="fp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs>`
    + b(14, 20, 220, 56, "shell PÈRE (ton terminal)", "rgba(96,165,250,.30)", "$ ./nom_script.sh 1 2 3")
    + `<line x1="234" y1="48" x2="320" y2="48" stroke="var(--acc)" stroke-width="2" marker-end="url(#fp)"/><text x="277" y="40" text-anchor="middle" font-size="11" fill="var(--acc)">lance</text>`
    + b(322, 20, 224, 56, "shell FILS (nom du script)", "rgba(34,197,94,.30)", "interprète les commandes du script")
    + `<text x="322" y="108" font-size="12" fill="currentColor">$0 = ./nom_script.sh   $1 = 1   $2 = 2   $3 = 3   $# = 3</text>`
    + `<text x="14" y="136" font-size="12" fill="currentColor">Le script s'exécute dans un <tspan font-weight="700">nouveau shell</tspan> : ses variables ne reviennent pas au père.</text>`
    + `<text x="14" y="158" font-size="12" fill="currentColor">Au retour, le père récupère le code de retour du script dans <tspan font-family="monospace">$?</tspan>.</text></svg>`;
}

// "$@" contre "$*" contre $* : nombre de tours de boucle après set a "b c" d.
function etoile() {
  const ligne = (y, titre, boites, n) => `<text x="14" y="${y + 16}" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">${titre}</text>` + boites.map((t, i) => `<rect x="${230 + i * 76}" y="${y}" width="68" height="24" rx="6" fill="rgba(96,165,250,.35)" stroke="var(--line)"/><text x="${264 + i * 76}" y="${y + 16}" text-anchor="middle" font-size="12" font-family="monospace" fill="currentColor">${t}</text>`).join("") + `<text x="${230 + boites.length * 76 + 6}" y="${y + 16}" font-size="11.5" fill="currentColor">${n}</text>`;
  return `<svg viewBox="0 0 560 150" style="width:100%;max-width:620px" role="img" aria-label="$@ contre $*"><text x="14" y="18" font-size="12" font-weight="700" fill="var(--acc)">Après  set a "b c" d  (donc $# = 3) : for i in … ; do echo "[$i]" ; done</text>`
    + ligne(34, 'for i in "$@"', ["[a]", "[b c]", "[d]"], "3 tours") + ligne(70, 'for i in "$*"', ["[a b c d]"], "1 tour") + ligne(106, "for i in $*", ["[a]", "[b]", "[c]", "[d]"], "4 tours")
    + `</svg>`;
}

// Ordinogrammes if / while avec 0 = vrai.
function flux() {
  const b = (x, y, w, t, f) => `<rect x="${x}" y="${y}" width="${w}" height="30" rx="7" fill="${f}" stroke="var(--line)"/><text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" font-size="12" fill="currentColor">${t}</text>`;
  const a = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="1.6" marker-end="url(#fx)"/>`;
  return `<svg viewBox="0 0 560 190" style="width:100%;max-width:620px" role="img" aria-label="Conditions du shell"><defs><marker id="fx" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>`
    + `<text x="14" y="18" font-size="12" font-weight="700" fill="var(--acc)">Une condition = le code de retour d'une commande : 0 = VRAI, autre = FAUX</text>`
    + b(14, 34, 170, "if  test … ; then", "rgba(245,158,11,.35)") + a(184, 49, 224, 30) + a(184, 49, 224, 78)
    + b(226, 20, 150, "bloc then  (code 0)", "rgba(34,197,94,.30)") + b(226, 66, 150, "bloc else  (code ≠ 0)", "rgba(239,68,68,.25)")
    + `<text x="14" y="130" font-size="12" font-family="monospace" fill="currentColor">while [ $n -lt 3 ] ; do … done</text><text x="14" y="150" font-size="12" fill="currentColor">répète le bloc <tspan font-weight="700">tant que</tspan> la condition renvoie 0 ; <tspan font-family="monospace">until</tspan> : jusqu'à ce qu'elle renvoie 0.</text>`
    + `<text x="14" y="172" font-size="12" fill="var(--ko,#c0392b)">⚠ C'est l'inverse du langage C (où 0 est faux).</text></svg>`;
}

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Un <b>script shell</b> est un fichier qui contient des commandes Unix, que le shell exécute l'une après l'autre : c'est un petit <b>programme</b>, avec des <b>paramètres</b> (<code>$1</code>, <code>$2</code>…), des <b>variables</b>, des <b>choix</b> (<code>if</code>, <code>case</code>) et des <b>boucles</b> (<code>for</code>, <code>while</code>). Particularité à retenir : <b>une condition est le code de retour d'une commande, et 0 veut dire « vrai »</b>.</div>

<h3>1. Savoir-faire : ce qu'il faut maîtriser avant</h3>
<ul class="sum"><li>Les commandes, options, arguments et le <b>code de retour</b> (0 = succès).</li><li>Les <b>métacaractères</b>, apostrophes <code>' '</code> et guillemets <code>" "</code> (cours 2) : ils s'appliquent aussi dans les scripts.</li><li>Les <b>redirections</b> et la capture de sortie <code>&#96;cmd&#96;</code> (cours 2).</li><li>Les <b>droits</b> : <code>chmod u+x</code> rend un fichier exécutable (cours 1).</li></ul>

<h3>2. Écrire et lancer un script</h3>
<div class="def"><span class="bt">Définition · script</span>Un ensemble de commandes Unix rassemblées dans un <b>fichier</b> (souvent d'extension <code>.sh</code>). Les commentaires commencent par <code>#</code>. Un script = une <b>commande</b> comme les autres.</div>
<pre><code>#!/bin/sh                 # 1re ligne : precise le shell charge d'interpreter le script
# ceci est un commentaire
echo "Bonjour $1"</code></pre>
<table class="tbl"><tr><th>Lancer…</th><th>Commande</th></tr>
<tr><td>avec <code>sh</code></td><td><code>sh nom_script.sh [paramètres…]</code></td></tr>
<tr><td>en le rendant <b>exécutable</b></td><td><code>chmod u+x nom_script.sh</code> puis <code>./nom_script.sh [paramètres…]</code></td></tr></table>
<h4>Shell père et shell fils</h4>
<p>Lancer un script <b>lance un nouveau shell</b> (le <b>fils</b>), de même nature que le <b>père</b> (le terminal courant). C'est dans ce fils que les commandes du script sont interprétées.</p>
<figure>${pereFils()}</figure>

<h3>3. Paramètres positionnels et paramètres spéciaux</h3>
<p>Il y a dix <b>paramètres positionnels</b> : <code>$0</code>, <code>$1</code>, …, <code>$9</code>. <code>$0</code> = le nom sous lequel le script a été lancé ; <code>$1</code>…<code>$9</code> = les paramètres, <b>dans l'ordre</b> (chaîne vide s'il n'y en a pas). On peut aussi les fixer à la main : <code>set alpha beta</code> donne <code>$1</code> = alpha, <code>$2</code> = beta.</p>
<table class="tbl"><tr><th>Paramètre</th><th>Signification</th></tr>
<tr><td><code>$#</code></td><td><b>nombre</b> de paramètres</td></tr>
<tr><td><code>$*</code> et <code>$@</code></td><td>la liste des paramètres séparés par des espaces</td></tr>
<tr><td><code>"$*"</code></td><td>la liste en <b>un seul mot</b></td></tr>
<tr><td><code>"$@"</code></td><td>la liste en autant de mots que de paramètres (chacun reste <b>un mot</b>)</td></tr>
<tr><td><code>$?</code></td><td><b>code de retour</b> de la dernière commande exécutée</td></tr>
<tr><td><code>$$</code></td><td>numéro du processus du shell</td></tr></table>
<div class="ex"><span class="bt">Exemple · exemple.sh</span><pre><code>#!/bin/sh
echo "\$0=$0, \$1=$1, \$2=$2, \$3=$3, \$4=$4"
echo "\$#=$#, \$*=$*, \$?=$?, \$\$=$$"

$ ./exemple.sh toto titi tata
$0=./exemple.sh, $1=toto, $2=titi, $3=tata, $4=
$#=3, $*=toto titi tata, $?=0, $$=19681</code></pre><code>\$</code> affiche un vrai signe dollar (le <code>\</code> protège le <code>$</code>). Le numéro <code>$$</code> change à chaque exécution.</div>
<figure>${etoile()}<figcaption class="small muted"><code>"$@"</code> conserve les mots du départ (<code>b c</code> reste un seul mot) ; <code>$*</code> sans guillemets les <b>recoupe</b>. En pratique, on écrit presque toujours <code>"$@"</code>. La boucle <code>for i</code> (sans <code>in</code>) équivaut à <code>for i in "$@"</code>.</figcaption></figure>

<h3>4. Les variables</h3>
<p>Un nom de variable : lettres, chiffres et <code>_</code>, <b>sans commencer par un chiffre</b> (<code>var</code>, <code>ma_variable_13</code>). Sa valeur se lit avec <code>$</code> devant le nom (<code>$var</code>). <b>La valeur d'une variable est toujours une chaîne de caractères</b> : <code>123</code> est la chaîne « 123 ».</p>
<table class="tbl"><tr><th>Pour…</th><th>On écrit</th></tr><tr><td>affecter</td><td><code>var=hello</code> (<b>aucun espace autour du =</b>) ou <code>read var</code> (lit une ligne au clavier)</td></tr>
<tr><td>concaténer</td><td>juxtaposer : <code>var="$var world !"</code></td></tr>
<tr><td>modifier un paramètre positionnel</td><td>appeler le script avec des paramètres, ou <code>set</code> (⚠ pas une affectation de variable)</td></tr></table>
<div class="warn"><span class="bt">Piège</span><code>var = hello</code> avec des espaces : le shell croit que <code>var</code> est une <b>commande</b> à laquelle on passe <code>=</code> et <code>hello</code> → « command not found ».</div>
<h4>Les accolades <code>$&#123;…}</code> pour lever une ambiguïté</h4>
<p>Sans accolades, le shell prend le nom de variable <b>le plus long possible</b> après le <code>$</code>.</p>
<div class="ex"><span class="bt">Deux exemples</span><pre><code>vari=impecc ; variable=parfait
echo $variable      →  parfait        (la variable "variable")
echo $&#123;vari}able    →  impeccable     (variable "vari" + texte "able")

var=p
$varpwd             →  la variable "varpwd" n'existe pas : chaine vide, rien ne s'execute
$&#123;var}wd            →  devient "pwd" : la commande s'execute</code></pre></div>
<table class="tbl"><tr><th>Variable</th><th>Rôle</th></tr><tr><td><code>SHELL</code></td><td>shell courant</td></tr><tr><td><code>PS1</code></td><td>invite de commande (prompt)</td></tr><tr><td><code>HOSTNAME</code></td><td>nom de la machine</td></tr><tr><td><code>USER</code></td><td>utilisateur connecté</td></tr><tr><td><code>HOME</code></td><td>répertoire d'accueil</td></tr><tr><td><code>PWD</code></td><td>répertoire courant</td></tr><tr><td><code>PATH</code></td><td>liste de répertoires où chercher les commandes</td></tr></table>
<p><code>env</code> affiche toutes les variables d'environnement.</p>

<h3>5. Conditions et structures de contrôle</h3>
<p>Trois types : la <b>séquence</b> (une commande après l'autre), le <b>choix</b> et la <b>répétition</b>.</p>
<figure>${flux()}</figure>
<div class="def"><span class="bt">Définition · condition</span>L'appel d'une commande qui renvoie un code : <b>0 → vrai</b>, <b>≠ 0 → faux</b>. La commande est souvent <code>test</code> (écrite <code>[ … ]</code> avec des <b>espaces</b> à l'intérieur).</div>
<table class="tbl"><tr><th>Test</th><th>Vrai si…</th></tr>
<tr><td><code>[ $n -lt 3 ]</code></td><td>n &lt; 3 (aussi <code>-le</code>, <code>-gt</code>, <code>-ge</code>, <code>-eq</code>, <code>-ne</code> pour les <b>nombres</b>)</td></tr>
<tr><td><code>[ "$a" = "$b" ]</code></td><td>les deux chaînes sont égales (<code>!=</code> : différentes)</td></tr>
<tr><td><code>[ -f nom ]</code> / <code>[ -d nom ]</code></td><td><code>nom</code> est un fichier ordinaire / un répertoire</td></tr>
<tr><td><code>[ -z "$s" ]</code></td><td>la chaîne est vide</td></tr></table>
<h4>Choix</h4>
<pre><code>if condition1                    case expression in
then                                 cas1)  commandes1 ;;
    commandes1                       cas2|cas3)  commandes2 ;;     # | = ou
elif condition2                      *)     commandes3 ;;          # defaut
then                             esac
    commandes2
else
    commandes3
fi</code></pre>
<p>Les motifs d'un <code>case</code> sont des chaînes, avec éventuellement les métacaractères du shell ; <code>;;</code> termine le bloc (comme <code>break</code>) ; <code>*</code> = n'importe quelle chaîne : c'est le cas par défaut.</p>
<h4>Répétitions</h4>
<pre><code>while condition            until condition          for variable in liste
do                         do                       do
    commandes                  commandes                commandes
done                       done                     done</code></pre>
<p><code>while</code> répète <b>tant que</b> la condition est vraie (code 0) ; <code>until</code> répète <b>jusqu'à ce qu'elle devienne vraie</b> ; <code>for</code> parcourt une liste de chaînes (avec métacaractères éventuels). <code>break</code> sort de la boucle.</p>
<div class="ex"><span class="bt">Exemple vérifié : les 3 structures dans un script</span><pre><code>#!/bin/sh
# usage : sh demo.sh mot1 mot2 ...
for i                          # equivaut a : for i in "$@"
do
    case $i in
        a)   echo "$i : A" ;;
        b|c) echo "$i : B ou C" ;;
        *)   echo "$i : autre" ;;
    esac
done
n=0
while [ $n -lt 3 ]
do
    echo "n=$n"
    n=&#96;expr $n + 1&#96;        # calcul : expr, resultat capture
done

$ sh demo.sh a c z
a : A
c : B ou C
z : autre
n=0
n=1
n=2</code></pre></div>

<h3>6. Appeler un script depuis un script</h3>
<div class="ex"><span class="bt">poli.sh appelle bonjour.sh</span><pre><code># bonjour.sh                       # poli.sh
#!/bin/sh                          #!/bin/sh
echo "Bonjour $1"                  echo "Quel est votre nom ?"
                                   read nom
                                   ./bonjour.sh $nom

$ ./poli.sh
Quel est votre nom ?
Aglae
Bonjour Aglae</code></pre><code>read nom</code> range la ligne tapée dans la variable <code>nom</code> ; <code>poli.sh</code> la passe à <code>bonjour.sh</code> comme premier paramètre, retrouvé dans <code>$1</code>. Les deux scripts doivent être rendus exécutables avec <code>chmod</code>.</div>

<h3>7. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Les points clés</span>
<ul class="sum">
<li>Lancer : <code>sh script.sh</code> ou <code>chmod u+x</code> puis <code>./script.sh</code> ; le script tourne dans un <b>shell fils</b> ; première ligne <code>#!/bin/sh</code>.</li>
<li><code>$0</code> nom, <code>$1…$9</code> paramètres, <code>$#</code> nombre, <code>"$@"</code> chaque paramètre un mot, <code>"$*"</code> un seul mot, <code>$?</code> code de retour, <code>$$</code> PID.</li>
<li>Variables : <code>var=valeur</code> <b>sans espace</b>, <code>read var</code>, toujours des <b>chaînes</b> ; <code>$&#123;var}texte</code> pour délimiter le nom.</li>
<li>Condition = code de retour : <b>0 vrai</b>, ≠ 0 faux (inverse du C) ; <code>test</code> / <code>[ ]</code>.</li>
<li><code>if/elif/else/fi</code>, <code>case/esac</code> (<code>|</code> = ou, <code>;;</code> = break, <code>*</code> défaut), <code>while/until/for … do … done</code>.</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Qu'est-ce qu'un script shell ?", c: ["un programme compilé", "un ensemble de commandes Unix rassemblées dans un fichier", "une variable d'environnement", "un type de fichier spécial"], r: 1, e: "Un script est un fichier de commandes exécutées par un shell ; il se comporte comme une commande." },
  { id: "q2", q: "Comment rendre un script directement exécutable ?", c: ["chmod u+x script.sh", "sh script.sh", "exec script.sh", "ln -s script.sh"], r: 0, e: "chmod u+x donne le droit d'exécution au propriétaire ; on lance alors ./script.sh. Avec sh script.sh, pas besoin du droit x." },
  { id: "q3", q: "Dans quel shell s'exécutent les commandes d'un script ?", c: ["dans le shell père", "dans un nouveau shell fils lancé pour le script", "dans le noyau", "dans un autre terminal"], r: 1, e: "Lancer un script lance un shell fils, de même nature que le père." },
  { id: "q4", q: "Que vaut $1 pour ./s.sh 10 20 30 ?", c: ["./s.sh", "10", "20", "30"], r: 1, e: "$0 vaut ./s.sh ; $1, $2, $3 valent 10, 20, 30 dans l'ordre." },
  { id: "q5", q: "Que contient $# ?", c: ["le numéro du processus", "le nombre de paramètres", "le code de retour", "le nom du script"], r: 1, e: "$# : nombre de paramètres. $$ : PID du shell. $? : code de retour." },
  { id: "q6", q: "Que contient $? ?", c: ["le code de retour de la dernière commande exécutée", "le nombre de paramètres", "tous les paramètres", "le nom du shell"], r: 0, e: "$? donne le code de retour de la dernière commande (0 = succès)." },
  { id: "q7", q: "Après set a \"b c\" d, combien de tours fait for i in \"$@\" ?", c: ["1", "3", "4", "0"], r: 1, e: "\"$@\" conserve chaque paramètre comme un mot : a, \"b c\", d → 3 tours. \"$*\" donne 1 tour, $* sans guillemets 4 tours." },
  { id: "q8", q: "Quelle est la bonne affectation ?", c: ["var = hello", "var=hello", "$var=hello", "set var hello()"], r: 1, e: "Aucun espace autour du =. Avec des espaces, le shell croit que var est une commande." },
  { id: "q9", q: "Avec vari=impecc et variable=parfait, que donne echo $&#123;vari}able ?", c: ["parfait", "impeccable", "impecc able", "rien"], r: 1, e: "Les accolades délimitent le nom vari ; able est collé juste après sa valeur : impeccable. Sans accolades, $variable désignerait parfait." },
  { id: "q10", q: "Quelle est la valeur de var après var=hello ; var=\"$var world !\" ?", c: ["hello", "world !", "hello world !", "$var world !"], r: 2, e: "Les guillemets laissent $var être remplacé ; on concatène : hello world !" },
  { id: "q11", q: "Dans une condition shell, que signifie un code de retour 0 ?", c: ["faux", "vrai", "erreur", "fin du script"], r: 1, e: "C'est l'inverse du C : 0 (succès) = vrai, tout autre code = faux." },
  { id: "q12", q: "Que fait while [ $n -lt 3 ] ?", c: ["répète tant que n est supérieur à 3", "répète tant que n est strictement inférieur à 3", "répète jusqu'à ce que n soit inférieur à 3", "teste une chaîne"], r: 1, e: "-lt = less than. while répète tant que la condition renvoie 0 (vraie). until répète jusqu'à ce qu'elle soit vraie." },
  { id: "q13", q: "Dans un case, que signifie b|c) ?", c: ["b et c", "b ou c", "b puis c", "ni b ni c"], r: 1, e: "Le | signifie « ou » dans les motifs d'un case." },
  { id: "q14", q: "À quoi sert * comme dernier motif d'un case ?", c: ["à répéter", "cas par défaut : n'importe quelle chaîne", "à terminer le script", "à commenter"], r: 1, e: "* accepte n'importe quelle chaîne : c'est le cas par défaut en fin de case." },
  { id: "q15", q: "Que fait read nom ?", c: ["affiche nom", "lit une ligne au clavier et la range dans la variable nom", "lit un fichier nommé nom", "supprime nom"], r: 1, e: "read affecte la ligne saisie à la variable ; read est une des deux façons d'affecter une variable (l'autre : var=expression)." },
], qcm));

const exemple = {
  titre: "Écrire un script complet : compter les arguments et les classer",
  enonce: r`<p>Écris un script <code>classe.sh</code> qui prend en paramètres une liste de mots. Pour chacun : s'il vaut <code>oui</code> ou <code>non</code> il affiche « reponse », sinon « autre ». À la fin il affiche le <b>nombre de paramètres</b>. Sans aucun paramètre il affiche une erreur sur stderr et renvoie un code ≠ 0.</p>`,
  corrige: r`
<p><b>Étape 1 : prévoir le cas d'erreur.</b> Le nombre de paramètres est <code>$#</code>. S'il vaut 0, on affiche un message sur <b>stderr</b> (<code>&gt;&amp;2</code>) et on sort avec un code non nul.</p>
<p><b>Étape 2 : parcourir les paramètres.</b> <code>for i</code> (sans <code>in</code>) équivaut à <code>for i in "$@"</code>.</p>
<p><b>Étape 3 : classer avec <code>case</code>.</b> <code>oui|non)</code> traite les deux mots d'un même motif ; <code>*)</code> sert de cas par défaut.</p>
<pre><code>#!/bin/sh
if [ $# -eq 0 ]
then
    echo "usage : classe.sh mot ..." &gt;&amp;2
    exit 1
fi
for i
do
    case $i in
        oui|non) echo "$i : reponse" ;;
        *)       echo "$i : autre" ;;
    esac
done
echo "Nombre de parametres : $#"</code></pre>
<p><b>Essai :</b> <code>sh classe.sh oui peut-etre</code> affiche <code>oui : reponse</code>, <code>peut-etre : autre</code>, <code>Nombre de parametres : 2</code>. Sans paramètre : message d'usage sur l'écran (stderr), et <code>$?</code> vaut 1 dans le shell père.</p>
<p><b>À retenir :</b> usage → <code>$#</code> ; boucle sur les paramètres → <code>for i</code> ; choix par motifs → <code>case</code> ; erreurs sur <code>&gt;&amp;2</code> et code de retour avec <code>exit</code>.</p>`,
};

const exos = [
  { id: "e1", titre: "Prédire les paramètres", enonce: r`<p>On lance <code>./s.sh a "b c" d</code>. Donne <code>$#</code>, <code>$2</code>, et le nombre de tours de <code>for i in "$@"</code>, puis de <code>for i in $*</code>.</p>`, indice: "Les guillemets autour de b c en font un seul paramètre.", corrige: r`<p><code>$# = 3</code> ; <code>$2 = b c</code> ; <code>"$@"</code> : 3 tours ; <code>$*</code> sans guillemets : 4 tours (le mot est recoupé).</p>` },
  { id: "e2", titre: "Trouver l'erreur", enonce: r`<p>Que ne va pas ?<pre><code>#!/bin/sh
n = 0
while [$n -lt 3]
do
    echo n
    n=n+1
done</code></pre></p>`, indice: "Espaces autour du =, dans [ ], le $, l'arithmétique.", corrige: r`<p>(1) <code>n = 0</code> : pas d'espaces autour de <code>=</code> (<code>n=0</code>). (2) <code>[$n -lt 3]</code> : il faut des espaces à l'intérieur : <code>[ $n -lt 3 ]</code>. (3) <code>echo n</code> affiche la lettre n : <code>echo $n</code>. (4) <code>n=n+1</code> n'additionne pas (chaînes) : <code>n=&#96;expr $n + 1&#96;</code>.</p>` },
  { id: "e3", titre: "Écrire un test de fichier", enonce: r`<p>Écris un script qui reçoit un nom en paramètre et affiche « répertoire », « fichier » ou « inexistant » selon le cas.</p>`, indice: "[ -d ], [ -f ], elif.", corrige: r`<pre><code>#!/bin/sh
if [ -d "$1" ]
then echo "repertoire"
elif [ -f "$1" ]
then echo "fichier"
else echo "inexistant"
fi</code></pre>` },
  { id: "e4", titre: "Accolades et variables", enonce: r`<p>Avec <code>nom=fich</code> : que donnent <code>echo $nom1</code> et <code>echo $&#123;nom}1</code> ? Comment obtenir <code>fich1.txt</code> ?</p>`, indice: "Le shell prend le nom de variable le plus long.", corrige: r`<p><code>$nom1</code> désigne la variable <code>nom1</code> (inexistante) : chaîne vide. <code>$&#123;nom}1</code> donne <code>fich1</code>. Pour <code>fich1.txt</code> : <code>echo $&#123;nom}1.txt</code>.</p>` },
];

export default {
  id: "bas-4",
  duree: "environ 50 min de lecture",
  objectifs: [
    "Écrire et lancer un script (sh, chmod u+x, #!/bin/sh), comprendre le shell fils.",
    "Utiliser les paramètres positionnels et spéciaux ($0…$9, $#, \"$@\", $?, $$).",
    "Affecter et lire des variables, utiliser $&#123;…}.",
    "Écrire des conditions (code de retour 0 = vrai, test) et les structures if, case, while, until, for.",
    "Appeler un script depuis un autre script.",
  ],
  savoirFaire: [
    "Avoir lu les cours 1 et 2 : commandes, droits (chmod), métacaractères, redirections.",
    "Savoir ce qu'est une variable et une boucle (vus en algorithmique).",
    "Savoir éditer un fichier texte et l'exécuter depuis le terminal.",
  ],
  cours, controles, exemple, exos,
};
