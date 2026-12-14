// Cours « Calculabilité et décidabilité » (SN, cours 7). Source (jamais modifiée) : sn cm-9-mx53ntur.
import { rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/sn-7.js";
const r = String.raw;

// Dominos du PCP et solution D3, D2, D1.
function dominos() {
  const dom = (x, y, h, b, col) => `<rect x="${x}" y="${y}" width="86" height="64" rx="8" fill="${col}" stroke="var(--line)" stroke-width="1.6"/><line x1="${x}" y1="${y + 32}" x2="${x + 86}" y2="${y + 32}" stroke="var(--line)"/><text x="${x + 43}" y="${y + 21}" text-anchor="middle" font-size="13" font-family="monospace" fill="currentColor">${h}</text><text x="${x + 43}" y="${y + 53}" text-anchor="middle" font-size="13" font-family="monospace" fill="currentColor">${b}</text>`;
  return `<svg viewBox="0 0 560 230" style="width:100%;max-width:620px" role="img" aria-label="Dominos du PCP">`
    + `<text x="14" y="18" font-size="12" font-weight="700" fill="var(--acc)">Les dominos de l'instance (alphabet {v, r})</text>`
    + dom(14, 28, "v", "vrv", "rgba(96,165,250,.40)") + `<text x="57" y="108" text-anchor="middle" font-size="11" fill="currentColor">D1</text>`
    + dom(114, 28, "vr", "rv", "rgba(34,197,94,.40)") + `<text x="157" y="108" text-anchor="middle" font-size="11" fill="currentColor">D2</text>`
    + dom(214, 28, "vrrv", "vr", "rgba(245,158,11,.40)") + `<text x="257" y="108" text-anchor="middle" font-size="11" fill="currentColor">D3</text>`
    + `<text x="14" y="136" font-size="12" font-weight="700" fill="var(--ok)">Solution : D3, D2, D1 (on lit la même chose en haut et en bas)</text>`
    + dom(14, 146, "vrrv", "vr", "rgba(245,158,11,.40)") + dom(100, 146, "vr", "rv", "rgba(34,197,94,.40)") + dom(186, 146, "v", "vrv", "rgba(96,165,250,.40)")
    + `<text x="290" y="170" font-size="13" font-family="monospace" fill="currentColor">haut : vrrv·vr·v = vrrvvrv</text><text x="290" y="202" font-size="13" font-family="monospace" fill="currentColor">bas  : vr·rv·vrv = vrrvvrv</text></svg>`;
}

// Diagonalisation de Cantor.
function diagonale() {
  const M = [[1, 0, 1, 0, 1], [0, 0, 1, 1, 0], [1, 1, 0, 0, 0], [0, 1, 0, 1, 1], [1, 0, 0, 0, 1]];
  let s = `<svg viewBox="0 0 560 250" style="width:100%;max-width:620px" role="img" aria-label="Diagonalisation"><text x="14" y="18" font-size="12" font-weight="700" fill="var(--acc)">Ligne n = l'ensemble f(n) ; case (n, i) = 1 si i ∈ f(n)</text>`;
  for (let j = 0; j < 5; j++) s += `<text x="${100 + j * 40}" y="40" text-anchor="middle" font-size="11" fill="var(--muted)">i=${j}</text>`;
  M.forEach((row, i) => {
    s += `<text x="40" y="${68 + i * 30}" font-size="11.5" fill="currentColor">f(${i})</text>`;
    row.forEach((v, j) => (s += `<rect x="${82 + j * 40}" y="${48 + i * 30}" width="36" height="26" fill="${i === j ? "rgba(239,68,68,.45)" : "none"}" stroke="var(--line)"/><text x="${100 + j * 40}" y="${66 + i * 30}" text-anchor="middle" font-size="13" font-family="monospace" fill="currentColor">${v}</text>`));
  });
  s += `<text x="40" y="228" font-size="11.5" font-weight="700" fill="var(--ko,#c0392b)">D</text>`;
  M.forEach((row, i) => (s += `<rect x="${82 + i * 40}" y="${208}" width="36" height="26" fill="rgba(34,197,94,.40)" stroke="var(--line)"/><text x="${100 + i * 40}" y="226" text-anchor="middle" font-size="13" font-family="monospace" fill="currentColor">${1 - row[i]}</text>`));
  return s + `<text x="300" y="100" font-size="11.5" fill="currentColor">La diagonale (en rouge) est inversée</text><text x="300" y="118" font-size="11.5" fill="currentColor">pour fabriquer D : D diffère de chaque</text><text x="300" y="136" font-size="11.5" fill="currentColor">ligne f(n) en au moins la case n.</text><text x="300" y="164" font-size="11.5" font-weight="700" fill="var(--ko,#c0392b)">→ D n'est dans aucune ligne :</text><text x="300" y="182" font-size="11.5" font-weight="700" fill="var(--ko,#c0392b)">aucune liste ne contient tout.</text></svg>`;
}

// Jeu de la vie : un Block est stable.
function block() {
  const cell = (x, y, on) => `<rect x="${x}" y="${y}" width="30" height="30" fill="${on ? "rgba(34,197,94,.65)" : "none"}" stroke="var(--line)"/>`;
  let s = `<svg viewBox="0 0 560 190" style="width:100%;max-width:620px" role="img" aria-label="Jeu de la vie : block">`;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) s += cell(30 + j * 30, 30 + i * 30, i >= 1 && i <= 2 && j >= 1 && j <= 2);
  s += `<text x="30" y="20" font-size="12" font-weight="700" fill="var(--acc)">Block (génération n)</text>`;
  s += `<text x="170" y="86" font-size="22" fill="var(--acc)">→</text>`;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) s += cell(220 + j * 30, 30 + i * 30, i >= 1 && i <= 2 && j >= 1 && j <= 2);
  s += `<text x="220" y="20" font-size="12" font-weight="700" fill="var(--acc)">génération n+1 : identique</text>`;
  return s + `<text x="360" y="60" font-size="11.5" fill="currentColor">Chaque cellule vivante a 3 voisines</text><text x="360" y="78" font-size="11.5" fill="currentColor">vivantes → elle survit.</text><text x="360" y="104" font-size="11.5" fill="currentColor">Chaque cellule morte autour en a 1 ou 2</text><text x="360" y="122" font-size="11.5" fill="currentColor">→ ni naissance (il en faut 3).</text><text x="360" y="150" font-size="11.5" font-weight="700" fill="var(--ok)">Stable : on calcule, on constate.</text></svg>`;
}

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Existe-t-il des problèmes qu'<b>aucun programme</b> ne pourra jamais résoudre ? <b>Oui.</b> Le cours : (1) un casse-tête, le <b>problème de correspondance de Post</b> (PCP) ; (2) ce que veulent dire <b>décidable</b> et <b>calculable</b> ; (3) pourquoi il y a des problèmes <b>indécidables</b> (comparer des infinis, <b>diagonalisation</b>, <b>problème de l'arrêt</b>) ; (4) le <b>jeu de la vie</b>.</div>
<div class="note"><span class="bt">Pour le CC (QCM)</span>Ne sont <b>pas</b> demandés : ensembles récursivement énumérables, rapport calculabilité/décidabilité, machine de Turing, et les exemples de la partie « autres » (Busy Beaver, Kolmogorov, diophantiennes). Le <b>jeu de la vie</b> est au programme.</div>

<h3>1. Savoir-faire</h3>
<ul class="sum"><li>Savoir ce qu'est un <b>mot</b> (suite de lettres), un <b>préfixe</b> (début d'un mot), la <b>concaténation</b>.</li><li>Savoir ce qu'est une <b>bijection</b> (correspondance un à un) et les ensembles \(\mathbb N,\mathbb Q,\mathbb R\).</li><li>Savoir lire un petit programme (boucle <code>while</code>).</li></ul>

<h3>2. Le problème de correspondance de Post (PCP)</h3>
<div class="def"><span class="bt">Le jeu</span>On a des <b>dominos</b> : chacun a un mot en haut et un mot en bas. Peut-on les aligner pour que le <b>mot lu en haut</b> soit <b>le même</b> que le mot lu en bas ? Chaque domino peut servir <b>plusieurs fois</b> ou pas du tout.</div>
<figure>${dominos()}</figure>
<div class="def"><span class="bt">Définition formelle</span><b>Instance</b> : un alphabet \(A\) d'au moins 2 lettres et une liste de couples de mots \([(m_1,m'_1),\dots,(m_n,m'_n)]\). <b>Solution</b> : une liste d'indices \([i_1,\dots,i_K]\) avec \(K\ge1\) (pas de solution vide) telle que \(m_{i_1}\cdots m_{i_K}=m'_{i_1}\cdots m'_{i_K}\).</div>
<h4>Montrer qu'il n'y a pas de solution</h4>
<ul class="sum"><li><code>[(v, vr), (r, rv)]</code> : à chaque domino, le bas est <b>plus long</b> que le haut ; le bas reste toujours plus long → jamais égalité. <b>Aucune solution.</b></li><li><code>[(rv, vr), (r, rv)]</code> (exemple du prof) : on ne peut pas commencer par <code>(rv, vr)</code> (r contre v) ; il faut commencer par <code>(r, rv)</code>, qui rallonge le bas d'une lettre ; <code>(rv, vr)</code> ne compense jamais cette différence. <b>Aucune solution.</b></li><li>Avec solution : <code>[(v, vrr), (rr, r), (vr, rv)]</code>, solution <b>1, 2, 2</b> : haut <code>v·rr·rr = vrrrr</code>, bas <code>vrr·r·r = vrrrr</code>.</li></ul>
<h4>Chercher systématiquement : l'arbre</h4>
<p>Racine = mot vide. À chaque niveau on ajoute <b>un domino</b> : chaque nœud a autant de fils que de dominos. On garde le couple (haut, bas) construit et on <b>s'arrête</b> dès que haut = bas (solution) ou que les deux deviennent <b>incompatibles</b> (un mot n'est plus préfixe de l'autre).</p>
<ul class="sum"><li>Avec 3 dominos, le niveau \(k\) a au plus \(3^k\) nœuds : \(1+3+9+27=40\) nœuds jusqu'au niveau 3 (racine = niveau 0).</li><li>Pour <code>[(rv, vr), (r, rv)]</code> (2 dominos) développé complètement jusqu'au niveau 2 : <b>3 nœuds intérieurs</b> (racine + 2 au niveau 1) et <b>4 feuilles</b> (7 nœuds au total).</li><li>Un parcours <b>en largeur</b> (niveau par niveau) trouve toute solution qui existe en temps fini. <b>Mais</b> s'il n'y a pas de solution, la recherche peut <b>ne jamais s'arrêter</b>.</li></ul>
<div class="retenir"><span class="bt">Le résultat important</span><b>Le PCP est indécidable</b> : aucun algorithme ne sait, pour <b>n'importe quelle instance</b>, répondre « solution / pas de solution ». <b>Question 1</b> : si une solution existe, peut-on la trouver ? <b>Oui</b> (parcours de l'arbre). <b>Question 2</b> : peut-on toujours identifier les instances sans solution ? <b>Non.</b></div>
<div class="note"><span class="bt">Idée de la preuve (réduction)</span>On traduit toute instance du <b>problème de l'arrêt</b> en une instance du PCP, de sorte que la machine s'arrête <b>si et seulement si</b> le PCP a une solution. Si le PCP était décidable, le problème de l'arrêt le serait aussi, ce qui est faux (partie 5).</div>

<h3>3. Décidabilité et calculabilité</h3>
<table class="tbl"><tr><th></th><th>Décidabilité</th><th>Calculabilité</th></tr>
<tr><td><b>But</b></td><td>répondre à une question <b>oui / non</b></td><td>calculer un <b>résultat</b> (une fonction)</td></tr>
<tr><td><b>Définition</b></td><td>\(W\) est décidable s'il existe un algorithme qui, pour tout mot \(p\), répond 1 si \(p\in W\) et 0 sinon, <b>en temps fini</b></td><td>\(f\) est calculable s'il existe un algorithme qui, pour tout argument \(a\), calcule \(f(a)\) <b>en temps fini</b></td></tr>
<tr><td><b>Exemple</b></td><td>« 7 est-il premier ? »</td><td>décomposer 42 : \(f(42)=[2,3,7]\)</td></tr></table>
<ul class="sum"><li><b>Alphabet</b> : ensemble fini de caractères ; \(A^*\) : tous les mots sur \(A\).</li><li><b>Algorithme</b> : tout formalisme décrivant précisément un calcul (Python, C, Java, machine de Turing, λ-calcul) : ils ont <b>la même expressivité</b> (thèse de Church).</li><li>Décidables/calculables : « \(n\) est-il dans une liste <b>finie</b> ? » (on parcourt et on compare), décomposer en facteurs premiers, trouver un chiffre dans un nombre, trier une liste.</li></ul>

<h3>4. Comparer des ensembles infinis : la cardinalité</h3>
<div class="def"><span class="bt">Même cardinalité</span>Deux ensembles \(A\) et \(B\) ont <b>la même cardinalité</b> s'il existe une <b>bijection</b> entre eux. Cas fini : on compte. Cas infini : surprises.</div>
<table class="tbl"><tr><th>Paire</th><th>Bijection ?</th><th>Pourquoi</th></tr>
<tr><td>\(\mathbb N\) et \(\mathbb Q\)</td><td><b>oui</b></td><td>\(\mathbb N\subset\mathbb Q\) strictement, pourtant on range toutes les fractions dans un tableau infini et on le parcourt en <b>diagonale</b></td></tr>
<tr><td>\(\mathbb N\) et \(\mathbb R\)</td><td><b>non</b></td><td>\(\mathbb R\) est strictement « plus grand »</td></tr>
<tr><td>\(\mathbb Q\) et \(\mathbb R\)</td><td><b>non</b></td><td>sinon, par transitivité, \(\mathbb N\) et \(\mathbb R\) auraient une bijection</td></tr></table>
<div class="warn"><span class="bt">Surprise</span>Un ensemble peut être un sous-ensemble strict d'un autre <b>et avoir la même cardinalité</b> (\(\mathbb N\) et \(\mathbb Q\)), ou une cardinalité strictement plus petite (\(\mathbb N\) et \(\mathbb R\)).</div>

<h4>La diagonalisation</h4>
<div class="def"><span class="bt">Théorème</span>\(\mathbb N\) et \(\mathcal P(\mathbb N)\) (l'ensemble de tous les sous-ensembles de \(\mathbb N\)) n'ont <b>pas</b> la même cardinalité.</div>
<p><b>Preuve par contradiction.</b> Supposons \(f:\mathbb N\to\mathcal P(\mathbb N)\) surjective. Posons \(D=\{n\in\mathbb N\mid n\notin f(n)\}\). Par surjectivité, il existe \(d\) avec \(f(d)=D\). Si \(d\in D\) : par définition, \(d\notin f(d)=D\) : contradiction. Si \(d\notin D\) : alors \(d\notin f(d)\), donc \(d\in D\) : contradiction.</p>
<figure>${diagonale()}</figure>
<div class="retenir"><span class="bt">Pourquoi il y a des problèmes indécidables</span>On ne peut pas <b>lister</b> tous les problèmes \(W\subseteq\mathbb N\) (diagonalisation), mais on peut lister <b>tous les algorithmes</b> (par exemple tous les programmes Python par ordre alphabétique). Il y a <b>trop de problèmes pour trop peu d'algorithmes</b> : des problèmes indécidables existent.</div>

<h3>5. Un problème indécidable concret : l'arrêt</h3>
<p>Peut-on écrire un programme qui, donné un programme \(P\), dit <b>s'il s'arrête</b> ? Les entrées sont des programmes codés (\(c_P\) = code de \(P\), comme le fait un compilateur).</p>
<div class="ex"><span class="bt">Exemple</span><code>divEucl(a, b)</code> : <code>q = 0 ; r = a ; while r &gt;= b : r = r - b ; q = q + 1</code>. Elle s'arrête si \(b&gt;0\) (\(r\) diminue jusqu'à \(r&lt;b\)). Si \(b=0\) : \(r-0\) ne change rien, <b>boucle infinie</b>. Mais faire cette analyse <b>automatiquement pour tout programme</b> est impossible.</div>
<div class="def"><span class="bt">Théorème de l'arrêt</span>\(H=\{c_P\mid P(c_P)\text{ s'arrête}\}\) <b>n'est pas décidable</b>. Notation : \(P\downarrow\) (s'arrête), \(P\uparrow\) (tourne indéfiniment).</div>
<p><b>Esquisse de preuve (diagonale).</b> Supposons un programme \(P_h\) qui décide \(H\) : \(P_h(c_P)=1\) si \(P(c_P)\downarrow\), \(0\) sinon. On construit le programme <b>diagonal</b> :</p>
<pre><code>def Pd(x):
    if Ph(x) == 1:
        while True: pass     # boucle infinie
    else:
        return 1</code></pre>
<p>Pour tout \(P\) : \(P_d(c_P)\uparrow\iff P(c_P)\downarrow\). Avec \(P=P_d\) : \(P_d(c_{P_d})\uparrow\iff P_d(c_{P_d})\downarrow\) : <b>contradiction</b>. Donc \(P_h\) n'existe pas.</p>
<h4>Indécidable ≠ irrésolu</h4>
<table class="tbl"><tr><th>Indécidable</th><th>Irrésolu (à un instant donné)</th></tr><tr><td>impossible <b>par principe</b> : aucun algorithme n'existera jamais (arrêt, PCP) ; ce n'est pas un manque de temps</td><td>on <b>ne sait pas encore</b> : Fermat (ouvert jusqu'à Wiles, 1994), <b>conjecture de Goldbach</b> (\(42=19+23\)), \(P=NP\)</td></tr></table>
<div class="warn"><span class="bt">Attention</span>« Pas encore résolu » ne veut <b>pas</b> dire « indécidable ». Et « indécidable en toute généralité » ne veut pas dire « jamais possible » : on sait traiter <b>certaines classes</b> de programmes.</div>

<h3>6. Le jeu de la vie de Conway</h3>
<p>Inventé par John Conway (1970). Une grille infinie de cellules vivantes ou mortes, chacune a <b>8 voisines</b>. À chaque étape :</p>
<table class="tbl"><tr><th>Cellule</th><th>Règle</th></tr><tr><td>vivante</td><td><b>survit</b> avec exactement <b>2 ou 3</b> voisines vivantes ; sinon <b>meurt</b> (sous- ou surpopulation)</td></tr><tr><td>morte</td><td><b>naît</b> avec exactement <b>3</b> voisines vivantes ; sinon reste morte</td></tr></table>
<p>Le jeu est <b>entièrement déterminé</b> par la configuration initiale.</p>
<table class="tbl"><tr><th>Famille</th><th>Définition</th><th>Exemples</th></tr><tr><td><b>Structures stables</b></td><td>identiques d'une génération à l'autre</td><td>Block (carré de 4), Boat</td></tr><tr><td><b>Oscillateurs</b></td><td>reviennent à l'état initial après une <b>période</b></td><td>fusée immobile (période 4), pentadecathlon (15)</td></tr><tr><td><b>Vaisseaux</b></td><td>reviennent à leur forme en <b>se déplaçant</b></td><td>schick-engine (12)</td></tr></table>
<figure>${block()}</figure>
<div class="retenir"><span class="bt">Décidabilité</span>L'<b>atteignabilité</b> est <b>indécidable</b> : étant donné \(I\) et \(P\), on ne peut pas décider <b>pour tout</b> \((I,P)\) si l'on atteindra \(P\) depuis \(I\) (preuve : codage du problème de l'arrêt). Idem pour la stabilité ou l'oscillation avec une période donnée. <b>Ouvert</b> : y a-t-il des oscillateurs de toute période ?</div>
<div class="warn"><span class="bt">Piège classique (QCM)</span>L'indécidabilité parle de <b>n'importe quelle configuration</b>. Pour <b>une</b> configuration précise on peut répondre : un <b>Block est stable</b> (il suffit de calculer la génération suivante) → <b>décidable</b>.</div>

<h3>7. Questions typiques du CC</h3>
<table class="tbl"><tr><th>Question</th><th>Réponse</th></tr>
<tr><td>PCP <code>[(rv, vr), (r, rv)]</code> : combien de solutions ?</td><td><b>aucune</b></td></tr>
<tr><td>Nœuds de l'arbre développé jusqu'au niveau 2 (racine = niveau 0) ?</td><td>3 intérieurs + 4 feuilles = <b>7</b></td></tr>
<tr><td>Indécidabilité du PCP ⇒ on ne peut pas trouver de solution même s'il en existe ?</td><td><b>Non</b> : on la trouve (parcours en largeur) ; c'est l'absence de solution qu'on ne sait pas toujours établir</td></tr>
<tr><td>Un nombre est-il dans une liste finie ? Décidable ?</td><td><b>Oui</b></td></tr>
<tr><td>Goldbach est-elle indécidable ?</td><td><b>Non</b> : irrésolue, pas prouvée indécidable</td></tr>
<tr><td>\(\mathbb Q\) et \(\mathbb R\), même cardinalité ?</td><td><b>Non</b></td></tr>
<tr><td>Block du jeu de la vie : stabilité décidable ?</td><td><b>Oui</b> (on calcule la génération suivante)</td></tr></table>

<h3>8. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Les points clés</span><ul class="sum">
<li><b>PCP indécidable</b> ; si solution il y a, on la trouve ; on ne peut pas toujours prouver qu'il n'y en a pas.</li>
<li><b>Décidabilité</b> = oui/non en temps fini ; <b>calculabilité</b> = calculer une fonction ; Python, Turing, λ-calcul équivalents (Church).</li>
<li><b>Même cardinalité = bijection</b> : \(\mathbb N\) et \(\mathbb Q\) oui ; \(\mathbb N\) et \(\mathbb R\), \(\mathbb N\) et \(\mathcal P(\mathbb N)\) non (diagonalisation).</li>
<li>Algorithmes dénombrables, problèmes trop nombreux → <b>des problèmes indécidables</b> existent. <b>Arrêt</b> indécidable (programme diagonal \(P_d\)).</li>
<li><b>Indécidable</b> (impossible en général) ≠ <b>irrésolu</b> (Goldbach, \(P=NP\)).</li>
<li><b>Jeu de la vie</b> : survie à 2 ou 3, naissance à 3 ; atteignabilité indécidable en général, mais décidable pour une configuration précise (Block stable).</li></ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Dans le PCP, une « solution » est…", c: ["une liste d'indices de dominos (K ≥ 1) donnant le même mot en haut et en bas", "un seul domino", "une liste vide", "un mot de longueur nulle"], r: 0, e: "On exclut la solution vide ; chaque domino peut être réutilisé." },
  { id: "q2", q: "Pourquoi [(v, vr), (r, rv)] n'a-t-il aucune solution ?", c: ["il manque une lettre", "à chaque domino le bas est plus long que le haut : jamais d'égalité", "il y a trop de dominos", "v et r sont identiques"], r: 1, e: "Le bas reste toujours strictement plus long." },
  { id: "q3", q: "Pour [(rv, vr), (r, rv)], par quel domino faut-il commencer et pourquoi n'y a-t-il pas de solution ?", c: ["(rv, vr) : r contre v convient", "(r, rv) ; le bas est rallongé et (rv, vr) ne compense jamais la différence", "n'importe lequel", "impossible de commencer"], r: 1, e: "(rv, vr) a des premières lettres différentes (r contre v), donc on commence par (r, rv)." },
  { id: "q4", q: "Dans l'arbre de recherche à 3 dominos, combien de nœuds jusqu'au niveau 3 (racine = niveau 0) ?", c: ["13", "27", "40", "81"], r: 2, e: "1 + 3 + 9 + 27 = 40." },
  { id: "q5", q: "L'arbre de [(rv, vr), (r, rv)] développé jusqu'au niveau 2 contient…", c: ["3 nœuds intérieurs et 4 feuilles (7 nœuds)", "2 feuilles", "9 nœuds", "1 nœud"], r: 0, e: "Racine + 2 nœuds au niveau 1 = 3 intérieurs ; 4 feuilles au niveau 2." },
  { id: "q6", q: "L'indécidabilité du PCP veut dire…", c: ["qu'on ne peut jamais trouver de solution", "que si une solution existe on la trouve, mais on ne peut pas toujours identifier les instances sans solution", "qu'aucune instance n'a de solution", "que le PCP est trop long"], r: 1, e: "Le parcours en largeur trouve toute solution existante ; si elle n'existe pas, la recherche peut ne jamais s'arrêter." },
  { id: "q7", q: "Quelle est la différence entre décidabilité et calculabilité ?", c: ["aucune", "décider = répondre oui/non ; calculer = produire un résultat (une fonction), les deux par algorithme en temps fini", "calculer est plus lent", "décider ne concerne que les nombres"], r: 1, e: "Exemples : « 7 est premier ? » (décision) ; décomposer 42 en [2, 3, 7] (calcul)." },
  { id: "q8", q: "Est-il décidable de savoir si un nombre est dans une liste finie ?", c: ["non", "oui : on parcourt la liste et on compare, en temps fini", "seulement si la liste est triée", "seulement pour les entiers pairs"], r: 1, e: "Parcours et comparaison suffisent." },
  { id: "q9", q: "Que veut dire « même cardinalité » ?", c: ["même nombre de chiffres", "il existe une bijection entre les deux ensembles", "inclusion de l'un dans l'autre", "même plus grand élément"], r: 1, e: "Une correspondance un à un, même pour les ensembles infinis." },
  { id: "q10", q: "Quelle paire a la même cardinalité ?", c: ["ℕ et ℝ", "ℕ et ℚ", "ℚ et ℝ", "ℕ et 𝒫(ℕ)"], r: 1, e: "On parcourt le tableau des fractions en diagonale. ℝ et 𝒫(ℕ) sont strictement plus grands que ℕ." },
  { id: "q11", q: "À quoi sert la diagonalisation ?", c: ["à trier une liste", "à prouver qu'aucune bijection n'existe (par exemple entre ℕ et 𝒫(ℕ))", "à compter les pixels", "à compiler un programme"], r: 1, e: "On inverse la diagonale pour construire un objet absent de toute liste." },
  { id: "q12", q: "Pourquoi existe-t-il des problèmes indécidables ?", c: ["les ordinateurs sont lents", "on peut lister tous les algorithmes mais pas tous les problèmes : trop de problèmes pour trop peu d'algorithmes", "par manque de mémoire", "à cause du langage"], r: 1, e: "Algorithmes dénombrables ; problèmes (sous-ensembles de ℕ) non dénombrables." },
  { id: "q13", q: "Que dit le théorème de l'arrêt ?", c: ["tout programme s'arrête", "il n'existe pas de programme qui décide, pour tout programme P, si P(cP) s'arrête", "les boucles sont interdites", "un programme ne peut pas s'analyser lui-même sans erreur de syntaxe"], r: 1, e: "H = {cP | P(cP) s'arrête} n'est pas décidable (preuve par programme diagonal)." },
  { id: "q14", q: "Que signifie « indécidable ≠ irrésolu » ?", c: ["ce sont des synonymes", "indécidable : aucun algorithme n'existera ; irrésolu : on ne sait pas encore (Goldbach, P = NP)", "irrésolu est impossible", "indécidable = faux"], r: 1, e: "« Pas encore résolu » ne veut pas dire « indécidable »." },
  { id: "q15", q: "La conjecture de Goldbach est-elle un problème indécidable ?", c: ["oui, prouvé", "non : elle est irrésolue (ni prouvée ni réfutée), ce n'est pas un résultat d'indécidabilité", "oui car infinie", "c'est un théorème"], r: 1, e: "Un problème irrésolu peut se révéler indécidable, mais ce n'est pas établi." },
  { id: "q16", q: "Règle du jeu de la vie : une cellule morte devient vivante si…", c: ["elle a 2 voisines vivantes", "elle a exactement 3 voisines vivantes", "elle a au moins 1 voisine", "elle a 8 voisines"], r: 1, e: "Une cellule vivante survit avec 2 ou 3 voisines ; sinon elle meurt." },
  { id: "q17", q: "Un Block (carré de 4 cellules) du jeu de la vie : sa stabilité est-elle décidable ?", c: ["non, l'atteignabilité est indécidable", "oui : on calcule la génération suivante (3 voisines pour chaque cellule vivante, 1 ou 2 pour les mortes voisines)", "cela dépend de la grille", "impossible à savoir"], r: 1, e: "L'indécidabilité vaut pour n'importe quelle configuration en général, pas pour une configuration précise." },
], qcm));

const exemple = {
  titre: "Étudier une instance du PCP et un cas du jeu de la vie",
  enonce: r`<p>(1) Instance \([(v, vrr), (rr, r), (vr, rv)]\) : montre que \(1,2,2\) est solution. (2) Instance \([(ab, a), (b, ab)]\) sur \(\{a,b\}\) : cherche une solution en développant l'arbre sur 2 niveaux. (3) Une cellule vivante a 4 voisines vivantes : que devient-elle ? (4) « Le problème d'arrêt est indécidable » veut-il dire qu'on ne peut analyser aucun programme ?</p>`,
  corrige: r`
<p><b>(1)</b> Haut : \(v\cdot rr\cdot rr=vrrrr\). Bas : \(vrr\cdot r\cdot r=vrrrr\). Égaux : <b>solution</b>.</p>
<p><b>(2)</b> Domino 1 : <code>(ab, a)</code>. Domino 2 : <code>(b, ab)</code>. Niveau 1 : <code>(ab, a)</code> : le bas <code>a</code> est préfixe du haut <code>ab</code> : compatible. <code>(b, ab)</code> : haut <code>b</code> contre bas <code>ab</code> : premières lettres différentes, <b>incompatible</b> : on coupe. Niveau 2 à partir de <code>(ab, a)</code> : avec D1 : <code>(abab, aa)</code> : incompatible (<code>b</code> contre <code>a</code>) ; avec D2 : <code>(abb, aab)</code> : incompatible (<code>b</code> contre <code>a</code> en 2ᵉ lettre). Toutes les branches sont coupées : l'arbre est fini, donc <b>aucune solution</b>.
</p>
<p><b>(3)</b> 4 voisines vivantes : ni 2 ni 3 → <b>meurt</b> (surpopulation).</p>
<p><b>(4)</b> <b>Non.</b> L'indécidabilité signifie qu'il n'existe pas d'algorithme valable pour <b>tout</b> programme ; on sait traiter des classes de programmes ou un programme précis (ex. <code>divEucl</code> : s'arrête si \(b&gt;0\)).</p>
<p><b>À retenir :</b> vérifier une solution = concaténer et comparer ; l'arbre coupe les branches incompatibles ; indécidable parle de « tout » et non d'« un seul ».</p>`,
};

const exos = [
  { id: "e1", titre: "Décidable ou non ?", enonce: r`<p>Parmi : (a) « le nombre 42 est-il pair ? » ; (b) « le PCP d'une instance quelconque a-t-il une solution ? » ; (c) « ce programme quelconque s'arrête-t-il ? » ; (d) « l'entier \(n\) est-il dans la liste [3, 8, 15] ? ». Lesquels sont décidables en général ?</p>`, indice: "Cherche l'algorithme valable pour tout cas.", corrige: r`<p>(a) et (d) décidables. (b) et (c) indécidables en toute généralité.</p>` },
  { id: "e2", titre: "Arbre du PCP", enonce: r`<p>Un PCP a 4 dominos. Combien de nœuds au plus jusqu'au niveau 3 (racine = niveau 0) ?</p>`, indice: "1 + 4 + 16 + 64.", corrige: r`<p>\(1+4+16+64=85\) nœuds au plus.</p>` },
  { id: "e3", titre: "Diagonalisation", enonce: r`<p>On a \(f(0)=\{0,2\}\), \(f(1)=\{0\}\), \(f(2)=\{1,2\}\). Construis \(D=\{n\mid n\notin f(n)\}\) pour \(n\in\{0,1,2\}\). Vérifie que \(D\) diffère de chaque \(f(n)\).</p>`, indice: "0 ∈ f(0) ? 1 ∈ f(1) ? 2 ∈ f(2) ?", corrige: r`<p>\(0\in f(0)\) donc \(0\notin D\) ; \(1\notin f(1)\) donc \(1\in D\) ; \(2\in f(2)\) donc \(2\notin D\). \(D=\{1\}\) (sur \(\{0,1,2\}\)). \(D\ne f(0)\) car \(0\) ; \(D\ne f(1)\) car \(0\in f(1)\) et \(1\notin f(1)\) ; \(D\ne f(2)\) car \(2\in f(2)\) mais pas dans \(D\).</p>` },
  { id: "e4", titre: "Jeu de la vie", enonce: r`<p>Trois cellules vivantes alignées horizontalement (« blinker ») : que devient la cellule du centre ? Une cellule morte au-dessus du centre a combien de voisines vivantes ? Naît-elle ?</p>`, indice: "Compte les 8 voisines.", corrige: r`<p>Le centre a 2 voisines vivantes : il survit. La cellule morte au-dessus du centre a 3 voisines vivantes (les trois cellules de la ligne) : elle naît. Le blinker oscille avec la période 2.</p>` },
];

export default {
  id: "sn-7",
  duree: "environ 60 min de lecture",
  objectifs: [
    "Résoudre et analyser une instance du PCP ; construire et compter les nœuds de l'arbre de recherche.",
    "Distinguer décidabilité et calculabilité ; reconnaître des problèmes décidables.",
    "Comparer des ensembles infinis par bijection ; comprendre la diagonalisation.",
    "Énoncer le problème de l'arrêt et son idée de preuve ; distinguer indécidable et irrésolu.",
    "Appliquer les règles du jeu de la vie et conclure sur la décidabilité d'une configuration précise.",
  ],
  savoirFaire: [
    "Savoir ce qu'est un mot, un préfixe, une concaténation.",
    "Savoir ce qu'est une bijection et les ensembles N, Q, R.",
    "Savoir lire une boucle while.",
  ],
  cours, controles, exemple, exos,
};
