// Cours « Shell : commandes, métacaractères et redirections » (BAS, cours 2). Sources (jamais modifiées) : bas cm-2, td-1, tp-1 (début).
import { rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/bas-2.js";
const r = String.raw;

// Trois flux d'un processus : stdin, stdout, stderr.
function flux() {
  const b = (x, y, w, t, f) => `<rect x="${x}" y="${y}" width="${w}" height="40" rx="8" fill="${f}" stroke="var(--line)"/><text x="${x + w / 2}" y="${y + 25}" text-anchor="middle" font-size="12.5" fill="currentColor">${t}</text>`;
  const a = (x1, y1, x2, y2, t, col) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col || "currentColor"}" stroke-width="1.8" marker-end="url(#f2)"/><text x="${(x1 + x2) / 2}" y="${Math.min(y1, y2) - 6}" text-anchor="middle" font-size="11" fill="${col || "currentColor"}">${t}</text>`;
  return `<svg viewBox="0 0 560 170" style="width:100%;max-width:600px" role="img" aria-label="stdin stdout stderr"><defs><marker id="f2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>`
    + b(14, 20, 90, "clavier", "rgba(148,163,184,.30)") + a(104, 40, 200, 40, "stdin (0)") + b(200, 20, 150, "COMMANDE", "rgba(96,165,250,.35)")
    + a(350, 40, 450, 40, "stdout (1)", "var(--ok)") + b(450, 20, 96, "écran", "rgba(148,163,184,.30)")
    + a(350, 56, 450, 124, "stderr (2)", "var(--ko,#c0392b)") + b(450, 104, 96, "écran", "rgba(148,163,184,.30)")
    + `<text x="14" y="150" font-size="11.5" fill="currentColor">Par défaut : stdin ← clavier ; stdout → écran ; stderr → écran. Une redirection change ces connexions.</text></svg>`;
}

// Un pipe : la sortie du 1er devient l'entrée du 2e.
function pipe() {
  const b = (x, w, t, f) => `<rect x="${x}" y="30" width="${w}" height="38" rx="8" fill="${f}" stroke="var(--line)"/><text x="${x + w / 2}" y="54" text-anchor="middle" font-size="12" fill="currentColor">${t}</text>`;
  const a = (x1, x2, t) => `<line x1="${x1}" y1="49" x2="${x2}" y2="49" stroke="var(--acc)" stroke-width="2.4" marker-end="url(#f3)"/><text x="${(x1 + x2) / 2}" y="22" text-anchor="middle" font-size="11" fill="var(--acc)">${t}</text>`;
  return `<svg viewBox="0 0 560 120" style="width:100%;max-width:600px" role="img" aria-label="pipe"><defs><marker id="f3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs>`
    + b(10, 110, "cat fich.txt", "rgba(96,165,250,.30)") + a(120, 172, "|") + b(172, 100, "grep 'e'", "rgba(96,165,250,.30)") + a(272, 324, "|") + b(324, 100, "grep '2'", "rgba(96,165,250,.30)") + a(424, 456, "|") + b(456, 94, "wc -l", "rgba(34,197,94,.30)")
    + `<text x="14" y="100" font-size="11.5" fill="currentColor">Chaque commande filtre à son tour la sortie de la précédente, sans fichier intermédiaire.</text></svg>`;
}

// L'ordre des redirections : où pointent stdout (1) et stderr (2) à chaque étape.
function ordre() {
  const row = (y, titre, etapes, fin, col) => `<text x="14" y="${y}" font-size="13" font-family="monospace" font-weight="700" fill="currentColor">${titre}</text>` + etapes.map((t, i) => `<text x="${24 + i * 0}" y="${y + 18 + i * 16}" font-size="11.5" fill="currentColor">${i + 1}. ${t}</text>`).join("") + `<text x="14" y="${y + 18 + etapes.length * 16 + 4}" font-size="12" font-weight="700" fill="${col}">${fin}</text>`;
  return `<svg viewBox="0 0 560 220" style="width:100%;max-width:620px" role="img" aria-label="ordre des redirections">`
    + row(22, "cmd > f 2>&1", ["> f : stdout (1) pointe vers le fichier f", "2>&1 : stderr (2) va là où 1 pointe MAINTENANT = f"], "→ f reçoit sortie ET erreurs ; l'écran ne reçoit rien", "var(--ok)")
    + row(124, "cmd 2>&1 > f", ["2>&1 : stderr (2) va là où 1 pointe maintenant = l'écran", "> f : stdout (1) change de cible vers f (2 reste sur l'écran)"], "→ f reçoit la sortie ; les erreurs restent à l'écran", "var(--ko,#c0392b)")
    + `</svg>`;
}

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Le <b>shell</b> est un interpréteur : avant même de lancer une commande, il <b>transforme la ligne que tu tapes</b>. Il remplace les jokers (<code>*</code>, <code>?</code>) par des listes de fichiers, protège ou non certains caractères avec des guillemets, et <b>branche</b> les entrées et sorties des commandes entre elles (<code>&gt;</code>, <code>|</code>…). Maîtriser ce chapitre, c'est savoir <b>prédire exactement ce que la commande reçoit</b> et <b>où part son résultat</b>.</div>

<h3>1. Savoir-faire : lire la syntaxe d'une commande</h3>
<p>Une commande s'écrit <code>nom options arguments</code>. Pour savoir si un appel est correct, on lit sa <b>description de syntaxe</b> (comme dans <code>man</code>) :</p>
<table class="tbl"><tr><th>Notation</th><th>Sens</th></tr><tr><td>sans crochets</td><td><b>obligatoire</b></td></tr><tr><td><code>[ … ]</code></td><td>facultatif</td></tr><tr><td><code>a | b</code></td><td>a <b>ou</b> b, jamais les deux</td></tr><tr><td><code>…</code></td><td>peut être répété</td></tr></table>
<div class="ex"><span class="bt">Exemple · cut</span>La syntaxe de <code>cut</code> comporte <b>deux lignes</b> :<pre><code>cut -c list [file ...]
cut -f list [-d delim] [-s] [file ...]</code></pre><b>Deux lignes = deux formes exclusives</b> : on ne mélange pas leurs options.<br>• <code>cut -d : -f 1,7 fichier</code> ✓ (forme 2). • <code>cut -c 1-16,26-38</code> ✓ (forme 1, fichiers facultatifs : on lit stdin). • <code>cut -s fich1 fich2</code> ✗ (<code>-f list</code> est obligatoire). • <code>cut -f 2 -c 1,3,5 fichier</code> ✗ (mélange des deux formes).</div>

<h3>2. Les métacaractères : jokers pour les noms de fichiers</h3>
<div class="def"><span class="bt">Définition · métacaractère</span>Caractère qui a, pour le <b>shell</b>, un sens spécial (joker, séparateur, redirection…). Les jokers servent à construire une <b>liste de noms de fichiers</b> correspondant à un <b>modèle</b> (motif).</div>
<table class="tbl"><tr><th>Motif</th><th>Signification</th></tr>
<tr><td><code>*</code></td><td>une chaîne <b>quelconque, même vide</b>, sans <code>/</code>, et ne commençant pas par <code>.</code> si <code>*</code> est en début de modèle</td></tr>
<tr><td><code>?</code></td><td><b>un seul</b> caractère quelconque (pas <code>/</code>, pas <code>.</code> en début)</td></tr>
<tr><td><code>[liste]</code></td><td>un caractère de la liste : énumération <code>[Aa]</code>, intervalle <code>[0-9a-zA-Z]</code>, négation <code>[!0-9]</code> (le <code>!</code> juste après <code>[</code>)</td></tr></table>
<div class="retenir"><span class="bt">C'est le shell qui développe</span>Le shell remplace d'abord le motif par la liste des noms qui correspondent, <b>puis</b> lance la commande avec cette liste comme paramètres. <b>Si aucun nom ne correspond, le motif reste tel quel.</b> <code>echo</code> affiche seulement ce qu'il reçoit.</div>
<div class="ex"><span class="bt">Exemple vérifié</span>Répertoire : <code>a.jpg b.jpg .c.jpg image001.jpg image002.jpg image10.jpg notes.txt A1 b2 ab</code>
<pre><code>$ echo *.jpg           a.jpg b.jpg image001.jpg image002.jpg image10.jpg   (.c.jpg est caché : exclu)
$ echo image???.jpg    image001.jpg image002.jpg      (exactement 3 caracteres)
$ echo [Aa]*           A1 a.jpg ab
$ echo [!0-9]*         A1 a.jpg ab b.jpg b2 image001.jpg ... notes.txt  (ne commence pas par un chiffre)
$ echo *.png           *.png                          (aucune correspondance : le motif reste)
$ echo .*              .c.jpg                         (pour atteindre les fichiers caches)</code></pre></div>
<div class="note"><span class="bt">Modèles à savoir écrire</span><code>[a-e]</code> ou <code>[abcde]</code> : a, b, c, d ou e · <code>a[0-9b]</code> : a suivi d'un chiffre ou de b · <code>[a-zA-Z]</code> : une lettre · <code>[a-z][0-9]</code> : une minuscule suivie d'un chiffre · <code>REP/*.???</code> : dans REP, un nom, un point puis <b>exactement 3 caractères</b>.</div>

<h3>3. Les autres métacaractères</h3>
<table class="tbl"><tr><th>Car.</th><th>Rôle</th></tr>
<tr><td><code>;</code></td><td>sépare plusieurs commandes sur une même ligne</td></tr>
<tr><td><code>' '</code></td><td>chaîne littérale : <b>tous</b> les métacaractères perdent leur sens</td></tr>
<tr><td><code>" "</code></td><td>chaîne : métacaractères désactivés <b>sauf</b> <code>&#96;</code>, <code>$</code>, <code>\</code></td></tr>
<tr><td><code>\</code></td><td>protège le caractère suivant (sauf dans <code>' '</code>)</td></tr>
<tr><td><code>$</code></td><td>valeur d'une variable : <code>$x</code> (sans espace)</td></tr>
<tr><td><code>&#96; &#96;</code> ou <code>$( )</code></td><td>capture la sortie d'une commande pour en faire un paramètre</td></tr>
<tr><td><code>&lt;  &gt;  &amp;N  |</code></td><td>redirections et pipe (voir plus bas) ; <code>&amp;</code> après une commande la lance en <b>arrière-plan</b></td></tr></table>
<div class="ex"><span class="bt">Apostrophes, guillemets, backslash (avec <code>x=5</code>)</span><pre><code>$ echo '$x' "$x" "\$x" '\*' "\*"
$x 5 $x \* \*</code></pre>Entre <code>'</code> : <code>$x</code> reste tel quel. Entre <code>"</code> : remplacé par 5, sauf si protégé par <code>\$</code>. Dans <code>"\*"</code>, le <code>\</code> n'est pas suivi de <code>"</code>, <code>&#96;</code>, <code>$</code> ou <code>\</code> : il reste littéral.</div>
<div class="warn"><span class="bt">Piège</span>Un motif protégé (<code>'*.jpg'</code>, <code>"*.jpg"</code>, <code>\*.jpg</code>) <b>n'est pas développé</b> : <code>echo '*.jpg'</code> affiche <code>*.jpg</code>. C'est voulu quand on passe un motif à <code>grep</code> ou <code>find</code>.</div>

<h3>4. Les trois flux et les filtres</h3>
<p>Chaque processus a <b>trois unités logiques</b> : <b>stdin</b> (entrée standard, clavier), <b>stdout</b> (sortie standard, écran), <b>stderr</b> (sortie des erreurs, écran). Les redirections changent ces connexions.</p>
<figure>${flux()}</figure>
<div class="def"><span class="bt">Définition · filtre</span>Commande qui lit sur <b>stdin</b> et écrit sur <b>stdout</b> (résultats) et <b>stderr</b> (erreurs). Les filtres se <b>branchent</b> les uns à la suite des autres.</div>
<table class="tbl"><tr><th>Commande</th><th>Rôle</th></tr>
<tr><td><code>echo [chaîne…]</code></td><td>affiche ses paramètres sur stdout</td></tr>
<tr><td><code>cat [fichier…]</code></td><td>affiche le contenu des fichiers ; <b>sans paramètre</b>, recopie stdin</td></tr>
<tr><td><code>grep chaîne [fichier…]</code></td><td>affiche les <b>lignes</b> contenant au moins une occurrence de la chaîne (fichiers, sinon stdin)</td></tr>
<tr><td><code>wc -l [fichier…]</code></td><td>nombre de <b>lignes</b></td></tr></table>

<h3>5. Les redirections</h3>
<table class="tbl"><tr><th>Syntaxe</th><th>Effet</th></tr>
<tr><td><code>cmd &lt; f</code></td><td>stdin lit le fichier <code>f</code></td></tr>
<tr><td><code>cmd &lt;&lt; FIN</code> … <code>FIN</code></td><td>stdin lit les lignes tapées jusqu'à la ligne <code>FIN</code> (utilisable dans un <b>script</b>) ; sinon <code>&lt;Ctrl&gt;D</code> simule la fin de fichier au clavier</td></tr>
<tr><td><code>cmd &gt; f</code></td><td>stdout vers <code>f</code> : <b>crée ou écrase</b></td></tr>
<tr><td><code>cmd &gt;&gt; f</code></td><td>stdout vers <code>f</code> : <b>crée ou ajoute à la fin</b></td></tr>
<tr><td><code>cmd &gt;&amp;2</code></td><td>stdout connecté à stderr (messages d'erreur dans les scripts : <code>echo "Introuvable" &gt;&amp;2</code>)</td></tr>
<tr><td><code>cmd 2&gt; f</code> / <code>2&gt;&gt; f</code></td><td>stderr vers un fichier (écrase / ajoute)</td></tr>
<tr><td><code>cmd 2&gt;&amp;1</code></td><td>stderr connecté à stdout</td></tr>
<tr><td><code>cmd 2&gt; /dev/null</code></td><td>erreurs jetées dans le « trou noir » <code>/dev/null</code></td></tr>
<tr><td><code>c1 | c2</code></td><td><b>pipe</b> : stdout de c1 devient stdin de c2</td></tr></table>
<p>Les séquences <code>&gt;&amp;2</code>, <code>2&gt;</code>, <code>2&gt;&gt;</code>, <code>2&gt;&amp;1</code>, <code>&lt;&lt;</code> s'écrivent <b>sans espace</b>.</p>
<figure>${pipe()}<figcaption class="small muted"><code>cat fich.txt | grep 'e' | grep '2' | wc -l</code> affiche le nombre de lignes de fich.txt contenant à la fois un <code>e</code> et un <code>2</code>. (Avec les lignes e2, e, 2, xe2y, abc : résultat <b>2</b>.)</figcaption></figure>

<h4>L'ordre compte : traitement de gauche à droite</h4>
<figure>${ordre()}</figure>
<table class="tbl"><tr><th>Commande</th><th>Fichier</th><th>Écran</th></tr>
<tr><td><code>cmd &gt; f 2&gt;&amp;1</code></td><td>sortie + erreurs</td><td>rien</td></tr>
<tr><td><code>cmd 2&gt;&amp;1 &gt; f</code></td><td>sortie seulement</td><td>erreurs</td></tr>
<tr><td><code>echo "P" 2&gt; f &gt;&amp;2</code></td><td>P</td><td>rien</td></tr>
<tr><td><code>echo "P" &gt;&amp;2 2&gt; f</code></td><td>vide</td><td>P</td></tr></table>
<div class="retenir"><span class="bt">Règle mnémotechnique</span><code>&gt;&amp;N</code> signifie « connecte-toi <b>là où N pointe à cet instant</b> », pas « suis N pour toujours ».</div>

<h3>6. Capture de sortie et pièges classiques</h3>
<p><code>&#96; cmd &#96;</code> (ou <code>$(cmd)</code>) transforme la sortie de <code>cmd</code> en <b>chaîne</b> : les sauts de ligne deviennent des <b>espaces</b>. Si <code>ls</code> affiche <code>fich1.txt</code> et <code>fich2.txt</code>, alors <code>grep 'e' &#96;ls&#96;</code> équivaut à <code>grep 'e' fich1.txt fich2.txt</code>.</p>
<div class="two"><div class="no"><b>grep 'e' &#96;ls&#96;</b> cherche <code>e</code> dans le <b>contenu</b> des fichiers.</div><div class="yes"><b>ls | grep 'e'</b> affiche les <b>noms</b> de fichiers qui contiennent un <code>e</code>.</div></div>
<div class="two"><div class="yes"><code>ls &gt; o.txt</code> : <b>un nom par ligne</b>.</div><div class="no"><code>echo &#96;ls&#96; &gt; o.txt</code> : tous les noms sur <b>une même ligne</b> (sauts de ligne devenus espaces).</div></div>
<div class="warn"><span class="bt">À éviter</span><code>grep 'e' | grep '2' &lt; fich.txt</code> est ambigu (en bash, le <code>&lt;</code> ne s'applique qu'au second grep, le premier lit le clavier). On écrit plutôt <code>cat fich.txt | grep 'e' | grep '2'</code> ou <code>grep 'e' fich.txt | grep '2'</code>. Un <code>| cat |</code> au milieu d'un pipe est inutile.</div>
<div class="ex"><span class="bt">Dans un répertoire : ls ou echo avec un motif ?</span>Pour afficher le contenu de <code>REP1</code> et <code>REP1/SREP1</code> : <code>ls REP1 REP1/SREP1</code> liste un nom par ligne avec un en-tête par répertoire ; <code>echo REP1/* REP1/SREP1/*</code> écrit tout sur <b>une seule</b> ligne. Mêmes fichiers, présentation différente.</div>

<h3>7. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Les points clés</span>
<ul class="sum">
<li>Le shell développe <code>*</code>, <code>?</code>, <code>[liste]</code> <b>avant</b> d'appeler la commande ; sans correspondance, le motif reste. <code>*</code>/<code>?</code> n'attrapent ni <code>/</code> ni un <code>.</code> initial.</li>
<li><code>' '</code> protège tout ; <code>" "</code> protège tout sauf <code>&#96;</code>, <code>$</code>, <code>\</code>.</li>
<li>3 flux : stdin, stdout, stderr. <code>&gt;</code> écrase/crée, <code>&gt;&gt;</code> ajoute, <code>&lt;</code> lit un fichier, <code>&lt;&lt;FIN</code> lit jusqu'à FIN, <code>2&gt;</code> erreurs, <code>2&gt;&amp;1</code> erreurs → stdout.</li>
<li><b>L'ordre des redirections compte</b> : <code>&gt; f 2&gt;&amp;1</code> ≠ <code>2&gt;&amp;1 &gt; f</code>.</li>
<li>Pipe <code>|</code> : enchaîne des filtres sans fichier intermédiaire. Capture <code>&#96;…&#96;</code> : sortie → chaîne, sauts de ligne → espaces.</li>
<li>Syntaxe : crochets = facultatif, <code>|</code> = exclusif, <code>…</code> = répétable ; deux lignes = deux formes exclusives.</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Dans la syntaxe d'une commande, que signifient des crochets [ ] autour d'un terme ?", c: ["il est obligatoire", "il est facultatif", "il doit être répété", "il est interdit"], r: 1, e: "Crochets : facultatif. Sans crochets : obligatoire. Le trois points indique la répétition, la barre | un choix exclusif." },
  { id: "q2", q: "Que signifie [-a|-b] dans une syntaxe ?", c: ["on peut utiliser -ab", "on peut ne rien mettre, ou -a, ou -b, mais pas les deux", "il faut -a et -b", "il faut -a ou -b obligatoirement"], r: 1, e: "Les crochets rendent le tout facultatif ; la barre | interdit de combiner les deux." },
  { id: "q3", q: "Qui remplace le motif *.jpg par la liste de fichiers ?", c: ["la commande rm", "le shell, avant de lancer la commande", "le système de fichiers", "le noyau"], r: 1, e: "Le shell développe les métacaractères puis passe la liste à la commande." },
  { id: "q4", q: "Que fait echo *.png quand aucun fichier ne correspond ?", c: ["n'affiche rien", "affiche une erreur", "affiche le motif *.png tel quel", "crée un fichier"], r: 2, e: "Si aucun nom ne correspond, le motif n'est pas remplacé : echo reçoit le motif lui-même." },
  { id: "q5", q: "Que désigne le modèle image???.jpg ?", c: ["image suivi de n'importe quoi puis .jpg", "image suivi d'exactement 3 caractères puis .jpg", "image001.jpg uniquement", "image suivi de 3 chiffres ou plus"], r: 1, e: "Chaque ? remplace exactement un caractère : trois ? = trois caractères." },
  { id: "q6", q: "Quel modèle désigne 'a' suivi d'un chiffre ou de la lettre b ?", c: ["a*", "a[0-9b]", "a?b", "a[!0-9]"], r: 1, e: "[0-9b] est un caractère parmi les chiffres ou b ; a[0-9b] = a puis ce caractère." },
  { id: "q7", q: "Que fait [!0-9] ?", c: ["un chiffre", "n'importe quel caractère sauf un chiffre", "un point d'exclamation", "une suite de chiffres"], r: 1, e: "Le ! juste après le crochet ouvrant nie la liste." },
  { id: "q8", q: "Avec x=5, que affiche echo '$x' \"$x\" ?", c: ["5 5", "$x 5", "$x $x", "5 $x"], r: 1, e: "Entre apostrophes aucun métacaractère n'est interprété : $x reste littéral. Entre guillemets, $ est interprété : 5." },
  { id: "q9", q: "Quelle est la différence entre > et >> ?", c: ["aucune", "> crée ou écrase le fichier, >> ajoute à la fin", "> ajoute, >> écrase", "> pour les erreurs, >> pour la sortie"], r: 1, e: "Redirection simple : écrase le contenu. Avec concaténation : ajoute à la fin." },
  { id: "q10", q: "Que fait commande 2> /dev/null ?", c: ["redirige la sortie vers le clavier", "jette définitivement les messages d'erreur", "double la sortie", "écrit dans un fichier de log"], r: 1, e: "/dev/null est un trou noir : tout ce qui y est écrit est perdu." },
  { id: "q11", q: "Que fait cmd > f 2>&1 ?", c: ["seule la sortie va dans f", "la sortie et les erreurs vont dans f", "seules les erreurs vont dans f", "tout va à l'écran"], r: 1, e: "Traité de gauche à droite : > f d'abord, puis stderr suit là où stdout pointe (f)." },
  { id: "q12", q: "Que fait cmd 2>&1 > f ?", c: ["tout va dans f", "seule la sortie va dans f ; les erreurs restent à l'écran", "rien ne s'affiche", "seules les erreurs vont dans f"], r: 1, e: "Au moment de 2>&1, stdout pointe encore vers l'écran : stderr y est connecté, puis stdout est redirigé vers f." },
  { id: "q13", q: "Quel est l'effet de cat fich.txt | grep 'e' | wc -l ?", c: ["affiche les lignes avec e", "compte les lignes de fich.txt contenant au moins un e", "compte les fichiers", "affiche le nombre de caractères"], r: 1, e: "grep filtre les lignes contenant e ; wc -l compte les lignes reçues." },
  { id: "q14", q: "Différence entre grep 'e' `ls` et ls | grep 'e' ?", c: ["aucune", "le premier cherche e dans le contenu des fichiers, le second filtre les noms qui contiennent e", "le premier filtre les noms, le second le contenu", "le premier est une erreur"], r: 1, e: "La capture transforme la liste des noms en paramètres de grep (donc contenu). Le pipe envoie les noms comme données à filtrer." },
  { id: "q15", q: "Pourquoi echo `ls` > o.txt écrit-il tous les noms sur une ligne ?", c: ["parce que echo est lent", "car la capture transforme les sauts de ligne en espaces", "car ls trie les noms", "car > concatène"], r: 1, e: "La capture remplace les sauts de ligne par des espaces ; echo écrit alors tout sur une ligne. ls > o.txt écrit un nom par ligne." },
], qcm));

const exemple = {
  titre: "Prédire ce que reçoit la commande et où va le résultat",
  enonce: r`<p>Répertoire courant : <code>a1 a2 b1 notes.txt .cache</code>, sans sous-répertoire. (1) Que reçoit <code>echo a?</code> ? Et <code>echo *</code> ? (2) Que fait <code>ls a* &gt; liste.txt 2&gt;&amp;1</code> ? (3) Même question pour <code>ls zzz 2&gt;&amp;1 &gt; liste.txt</code> (zzz n'existe pas).</p>`,
  corrige: r`
<p><b>(1)</b> Le shell développe avant la commande. <code>a?</code> = a puis <b>un seul</b> caractère : <code>a1 a2</code> ; <code>echo a?</code> affiche <code>a1 a2</code>. <code>*</code> ne prend pas les fichiers cachés (<code>.cache</code>) : <code>a1 a2 b1 notes.txt</code>.</p>
<p><b>(2)</b> <code>a*</code> devient <code>a1 a2</code>. Redirection de gauche à droite : <code>&gt; liste.txt</code> (stdout → fichier), puis <code>2&gt;&amp;1</code> (stderr là où stdout pointe = le fichier). <code>liste.txt</code> contient <code>a1 a2</code> (un par ligne) ; rien à l'écran.</p>
<p><b>(3)</b> <code>zzz</code> n'existe pas : <code>ls</code> produit un <b>message d'erreur sur stderr</b>. Ici <code>2&gt;&amp;1</code> vient en premier : stderr est connecté à l'<b>écran</b> (là où stdout pointe alors), puis stdout est redirigé vers <code>liste.txt</code>. Résultat : le message d'erreur <b>s'affiche à l'écran</b> et <code>liste.txt</code> est créé <b>vide</b>.</p>
<p><b>À retenir :</b> (1) développer les jokers avant de lire la commande ; (2) lire les redirections <b>de gauche à droite</b> en notant où pointe chaque flux à cet instant.</p>`,
};

const exos = [
  { id: "e1", titre: "Écrire des modèles", enonce: r`<p>Écris un seul modèle pour : (a) les fichiers dont le nom commence par une majuscule ; (b) les fichiers <code>photo1.png</code> à <code>photo9.png</code> ; (c) les fichiers de 4 caractères exactement ; (d) les fichiers qui ne se terminent pas par <code>.txt</code> (à l'aide d'une seule commande <code>ls</code> + redirection d'erreur au besoin).</p>`, indice: "Utilise [A-Z], [1-9], ????.", corrige: r`<p>(a) <code>[A-Z]*</code> ; (b) <code>photo[1-9].png</code> ; (c) <code>????</code> ; (d) il n'existe pas de joker « sauf » pour un suffixe : on liste tout (<code>ls</code>) et on filtre avec <code>ls | grep -v '\.txt$'</code>.</p>` },
  { id: "e2", titre: "Où part le message ?", enonce: r`<p>Pour chaque ligne, indique ce qui va dans <code>f</code> et ce qui s'affiche, en supposant que <code>ls</code> produit une sortie <b>S</b> et une erreur <b>E</b> : (1) <code>ls &gt; f</code> ; (2) <code>ls 2&gt; f</code> ; (3) <code>ls &gt; f 2&gt;&amp;1</code> ; (4) <code>ls 2&gt;&amp;1 &gt; f</code> ; (5) <code>ls 2&gt; /dev/null</code>.</p>`, indice: "Gauche à droite, « là où pointe maintenant ».", corrige: r`<p>(1) f : S ; écran : E. (2) f : E ; écran : S. (3) f : S+E ; écran : rien. (4) f : S ; écran : E. (5) écran : S ; E perdue.</p>` },
  { id: "e3", titre: "Compter avec un pipe", enonce: r`<p>Écris une commande qui affiche le nombre de lignes de <code>f.txt</code> contenant à la fois <code>a</code> et <code>b</code>. Puis une qui affiche le nombre de <b>fichiers</b> du répertoire courant dont le nom contient un <code>a</code>.</p>`, indice: "Deux grep à la suite ; ls puis grep puis wc -l.", corrige: r`<p><code>grep 'a' f.txt | grep 'b' | wc -l</code> ; <code>ls | grep 'a' | wc -l</code> (attention : on compte les noms, pas le contenu).</p>` },
  { id: "e4", titre: "Capture ou pipe ?", enonce: r`<p><code>liste.txt</code> contient les noms de deux fichiers, un par ligne. Quelle commande affiche les lignes de ces <b>fichiers</b> contenant un <code>e</code> ? Que ferait <code>cat liste.txt | grep 'e'</code> ?</p>`, indice: "Il faut que grep reçoive les noms comme paramètres.", corrige: r`<p><code>grep 'e' &#96;cat liste.txt&#96;</code> : la capture donne les noms en paramètres. <code>cat liste.txt | grep 'e'</code> filtre les <b>noms</b> (les lignes de liste.txt) qui contiennent un e, pas le contenu des fichiers.</p>` },
];

export default {
  id: "bas-2",
  duree: "environ 45 min de lecture",
  objectifs: [
    "Lire la syntaxe d'une commande ([ ], |, …) et vérifier qu'un appel est correct.",
    "Écrire les modèles de noms de fichiers avec *, ?, [liste].",
    "Distinguer apostrophes, guillemets et backslash.",
    "Utiliser stdin, stdout, stderr, les redirections (<, <<, >, >>, 2>, 2>&1) et le pipe.",
    "Prédire l'effet de l'ordre des redirections.",
  ],
  savoirFaire: [
    "Avoir lu le cours 1 : shell, commande, options, arguments, code de retour.",
    "Savoir ce qu'est un fichier, un répertoire, un chemin (absolu/relatif).",
    "Connaître ls, cat, echo, grep, wc -l (vus dans ce cours).",
  ],
  cours, controles, exemple, exos,
};
