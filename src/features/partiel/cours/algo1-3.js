// Cours « Tableaux et matrices » (Algo 1, cours 3). Sources (jamais modifiées) : algo1 cm-3 (partie 1), tp-3, td-2 (matrices), tp-5 (= TP4).
import { rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/algo1-3.js";
const r = String.raw;

// Un tableau dessiné en cases avec les indices. `mis` = indices surlignés, `etiq` = étiquette sous une case.
function tableau(vals, { mis = [], vert = [], titre = "", etiq = {} } = {}) {
  const w = 52, x0 = 14, h = 96;
  let s = `<svg viewBox="0 0 ${x0 * 2 + vals.length * w} ${h}" style="width:100%;max-width:${x0 * 2 + vals.length * w}px" role="img" aria-label="${titre}"><text x="${x0}" y="14" font-size="12" font-weight="700" fill="var(--acc)">${titre}</text>`;
  vals.forEach((v, k) => {
    const f = mis.includes(k) ? "rgba(96,165,250,.38)" : vert.includes(k) ? "rgba(52,165,111,.38)" : "var(--surface2,#161e2e)";
    const cx = x0 + k * w + (w - 4) / 2;
    s += `<rect x="${x0 + k * w}" y="24" width="${w - 4}" height="34" rx="6" fill="${f}" stroke="var(--line)"/><text x="${cx}" y="47" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">${v}</text><text x="${cx}" y="72" text-anchor="middle" font-size="11" fill="var(--muted)">${k}</text>`;
    if (etiq[k]) s += `<text x="${cx}" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--acc)">${etiq[k]}</text>`;
  });
  return s + "</svg>";
}

// Une matrice dessinée avec indices de lignes/colonnes. `zone` = fonction (i,j) -> "couleur" ou null.
function matrice(M, { zone = () => null, titre = "" } = {}) {
  const w = 40, x0 = 36, y0 = 32, h = y0 + M.length * 34 + 16;
  let s = `<svg viewBox="0 0 ${x0 + M[0].length * w + 12} ${h}" style="width:100%;max-width:${x0 + M[0].length * w + 12}px" role="img" aria-label="${titre}"><text x="4" y="12" font-size="12" font-weight="700" fill="var(--acc)">${titre}</text>`;
  M[0].forEach((_, j) => (s += `<text x="${x0 + j * w + (w - 4) / 2}" y="${y0 - 6}" text-anchor="middle" font-size="11" fill="var(--muted)">j=${j}</text>`));
  M.forEach((row, i) => {
    s += `<text x="${x0 - 8}" y="${y0 + i * 34 + 21}" text-anchor="end" font-size="11" fill="var(--muted)">i=${i}</text>`;
    row.forEach((v, j) => {
      const c = zone(i, j);
      s += `<rect x="${x0 + j * w}" y="${y0 + i * 34}" width="${w - 4}" height="30" rx="5" fill="${c || "var(--surface2,#161e2e)"}" stroke="var(--line)"/><text x="${x0 + j * w + (w - 4) / 2}" y="${y0 + i * 34 + 21}" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">${v}</text>`;
    });
  });
  return s + "</svg>";
}

const BLEU = "rgba(96,165,250,.40)", VERT = "rgba(52,165,111,.40)", ROUGE = "rgba(220,90,80,.40)";
const M = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]];

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Un <b>tableau</b> est une suite de cases de même type, de <b>taille fixe</b>, chaque case étant repérée par son <b>indice</b>. Une <b>matrice</b> est un tableau de tableaux (lignes × colonnes). Dans cette UE, on les utilise avec <b>quatre opérations seulement</b> — <b>créer, longueur, lire, écrire</b> — pour apprendre des raisonnements qui marchent dans <i>tous</i> les langages. Ensuite, tout est affaire de <b>parcours</b> : savoir quelles cases visiter, dans quel ordre, avec quelles boucles.</div>

<h3>1. Le type abstrait Tableau</h3>
<div class="def"><span class="bt">Type abstrait</span>Un <b>type abstrait</b> décrit <b>ce qu'on peut faire</b> avec une donnée (ses opérations autorisées), sans dire <b>comment c'est fait en mémoire</b>. Il sépare le <b>client</b> (qui n'utilise que les opérations) du <b>prestataire</b> (qui l'implémente). Une <b>structure de données</b> ajoute l'implémentation (la représentation en mémoire).</div>
<p><b>Pourquoi ne pas utiliser toute la puissance des <code>list</code> Python ?</b> Parce que l'UE vise des notions d'algorithmique <b>indépendantes du langage</b>. Si on utilisait <code>append</code>, <code>insert</code>, <code>pop</code>…, le raisonnement ne se transposerait plus en C ou en Java. On se limite donc à un socle présent presque partout.</p>
<div class="def"><span class="bt">Le Tableau : 3 règles</span>(1) le <b>nombre d'éléments est fixe</b> ; (2) tous les éléments ont le <b>même type</b> ; (3) chaque élément est repéré par sa <b>position</b> (indice), <b>à partir de 0</b>.</div>
<table class="tbl">
<tr><th>Opération</th><th>Ce qu'elle fait</th><th>En Python (restreint)</th></tr>
<tr><td><b>Créer</b></td><td>fixe la longueur et la valeur par défaut</td><td><code>t = creer_tableau(longueur, defaut)</code></td></tr>
<tr><td><b>Longueur</b></td><td>nombre d'éléments</td><td><code>len(t)</code></td></tr>
<tr><td><b>Lire</b></td><td>lit l'élément d'indice <code>i</code> (<code>0 &lt;= i &lt; len(t)</code>)</td><td><code>valeur = t[i]</code></td></tr>
<tr><td><b>Écrire</b></td><td>remplace l'élément d'indice <code>i</code></td><td><code>t[i] = valeur</code></td></tr>
</table>
<div class="warn"><span class="bt">Interdits</span><code>append</code>, <code>insert</code>, <code>pop</code>, <code>remove</code>… : ces méthodes <b>changent la longueur</b>, ce qui casserait la règle « taille fixe ». (La compréhension de liste et les tranches <code>t[a:b]</code> ne font pas partie du socle non plus.)</div>
<pre><code>def creer_tableau(longueur, defaut):
    assert longueur >= 0, 'Pre-condition'
    return [defaut] * longueur

t = creer_tableau(20, 0)     # 20 entiers, tous a 0
t[0] = int(input())          # ecriture
t[1] = 2 * t[0]              # lecture puis ecriture</code></pre>
<div class="note"><span class="bt">Pourquoi exactement ces 4 opérations ?</span>Elles correspondent à une <b>zone contiguë de mémoire</b> : chaque case a la même taille, donc l'adresse de la case <code>i</code> se calcule directement : <code>adresse(t[0]) + i × taille_case</code>. Lire ou écrire n'importe quelle case coûte donc <b>le même temps</b>, quel que soit <code>i</code> (c'est <b>O(1)</b>). C'est aussi pourquoi, en C, la taille est fixée une fois pour toutes à la création.</div>

<h4>Les erreurs classiques sur les indices</h4>
<figure>${tableau([10, 20, 30, 40, 50], { titre: "t, de longueur 5 : indices 0 à 4", mis: [0], vert: [4], etiq: { 0: "premier : t[0]", 4: "dernier : t[len-1]" } })}<figcaption class="small muted">Un tableau de longueur <code>n</code> a pour indices <code>0, 1, …, n−1</code>. <code>t[n]</code> est une erreur (<code>IndexError</code>) : c'est l'erreur « décalage de 1 » (<i>off-by-one</i>).</figcaption></figure>

<h3>2. Les parcours de tableau (le geste de base)</h3>
<div class="retenir"><span class="bt">Le schéma à connaître par cœur</span><pre><code>for i in range(len(t)):      # i parcourt 0, 1, ..., len(t)-1
    ... t[i] ...             # on lit ou on ecrit la case i</code></pre>
On utilise <b>l'indice</b> dès qu'on a besoin de la <b>position</b> ou qu'on veut <b>modifier</b> le tableau ; <code>for valeur in t</code> convient quand on ne fait que lire (et sans besoin de la position).</div>
<div class="ex"><span class="bt">Exemples-types</span>
<ul>
<li><b>Somme / maximum / compter</b> : un accumulateur initialisé avant la boucle, mis à jour à chaque case.</li>
<li><b>Recherche</b> : parcourir jusqu'à trouver ; renvoyer l'<b>indice</b> (ou −1 si absent) avec un <b>seul return</b> si la fonction est spécifiée.</li>
<li><b>Étendue d'une série</b> : maximum − minimum, en <b>un seul parcours</b> qui met à jour les deux.</li>
<li><b>Somme glissante</b> : somme de <code>k</code> cases consécutives ; en faisant glisser une fenêtre, on <b>retire</b> la case qui sort et on <b>ajoute</b> celle qui entre, au lieu de tout recalculer.</li>
<li><b>Fusion de tableaux triés</b> : deux indices <code>i</code> et <code>j</code> avancent dans chaque tableau ; on copie le plus petit des deux éléments courants.</li>
<li><b>Permutation circulaire</b> : on met de côté une valeur, on décale les autres, on pose la valeur à l'arrivée.</li>
</ul></div>
<div class="ex"><span class="bt">Exercice corrigé du cours · déplacer un élément sans <code>pop</code> ni <code>insert</code></span>
La version « interdite » <code>t.pop(i_source)</code> puis <code>t.insert(i_destination, valeur)</code> change la longueur (même temporairement). On recopie à la main, en décalant :
<pre><code>def deplacer(tableau, i_source, i_destination):
    assert 0 <= i_source < len(tableau), 'Pre-condition'
    assert 0 <= i_destination < len(tableau), 'Pre-condition'
    valeur = tableau[i_source]                       # mise de cote
    if i_source < i_destination:
        for i in range(i_source, i_destination):
            tableau[i] = tableau[i + 1]              # on recule les elements
    else:
        for i in range(i_source, i_destination, -1):
            tableau[i] = tableau[i - 1]              # on avance les elements
    tableau[i_destination] = valeur                  # pose a l'arrivee</code></pre>
</div>
<figure>
<div style="display:flex;flex-direction:column;gap:6px;align-items:flex-start">
${tableau([10, 20, 30, 40, 50], { titre: "départ : valeur = t[1] = 20 (mise de côté)", mis: [1] })}
${tableau([10, 30, 30, 40, 50], { titre: "i = 1 : t[1] = t[2]", vert: [1] })}
${tableau([10, 30, 40, 40, 50], { titre: "i = 2 : t[2] = t[3]", vert: [2] })}
${tableau([10, 30, 40, 20, 50], { titre: "fin : t[3] = valeur", mis: [3] })}
</div>
<figcaption class="small muted"><code>deplacer(t, 1, 3)</code> sur <code>[10, 20, 30, 40, 50]</code> donne <code>[10, 30, 40, 20, 50]</code>. La contrainte à garantir : <b>aucun élément perdu ni dupliqué</b> — la longueur ne change jamais.</figcaption></figure>

<h3>3. Le type abstrait Matrice</h3>
<div class="def"><span class="bt">Définition</span>Une <b>matrice</b> est un tableau à deux dimensions : <b>lignes × colonnes</b>. En Python restreint : une liste <b>non vide</b> de listes <b>non vides</b>, <b>toutes de même longueur</b>. Un élément est repéré par <b>deux indices</b> : <code>m[i][j]</code> = ligne <code>i</code>, colonne <code>j</code> (on lit toujours <b>ligne d'abord</b>).</div>
<pre><code>nb_lignes = len(m)           # nombre de lignes
nb_colonnes = len(m[0])      # nombre de colonnes (longueur de la 1re ligne)</code></pre>
<figure>${matrice(M, { titre: "m : 3 lignes × 4 colonnes", zone: (i, j) => (i === 1 && j === 2 ? BLEU : null) })}<figcaption class="small muted">Ici <code>m[1][2]</code> vaut <b>7</b> (ligne 1, colonne 2). Les indices de ligne vont de <code>0</code> à <code>nb_lignes−1</code>, ceux de colonne de <code>0</code> à <code>nb_colonnes−1</code>.</figcaption></figure>
<pre><code>def creer_matrice(nb_lignes, nb_colonnes, defaut):
    assert nb_lignes > 0 and nb_colonnes > 0, 'Pre-condition'
    matrice = [None] * nb_lignes
    for i in range(nb_lignes):
        matrice[i] = [defaut] * nb_colonnes      # une NOUVELLE liste par ligne
    return matrice</code></pre>
<div class="warn"><span class="bt">Piège classique : l'aliasing (l'alias)</span><code>[[0] * 13] * 19</code> ne crée <b>pas</b> 19 lignes distinctes : c'est <b>la même ligne répétée 19 fois</b> (19 noms pour un seul objet). Modifier <code>m[3][4]</code> modifie alors <b>toute la colonne 4</b>. C'est pourquoi <code>creer_matrice</code> crée une <b>nouvelle liste</b> à chaque tour de boucle.</div>

<h3>4. Les parcours de matrice</h3>
<div class="retenir"><span class="bt">Parcours complet : deux boucles imbriquées</span><pre><code>for i in range(len(m)):             # chaque ligne
    for j in range(len(m[0])):      # chaque colonne de cette ligne
        ... m[i][j] ...</code></pre>
Le <b>nombre de tours</b> est <code>nb_lignes × nb_colonnes</code> : chaque case est visitée <b>une fois</b>.</div>
<p>Selon ce qu'on cherche, on ne visite pas les mêmes cases :</p>
<figure>
<div style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center">
${matrice(M, { titre: "ligne 1 : j varie", zone: (i) => (i === 1 ? BLEU : null) })}
${matrice(M, { titre: "colonne 2 : i varie", zone: (i, j) => (j === 2 ? VERT : null) })}
${matrice([[1, 2, 3], [4, 5, 6], [7, 8, 9]], { titre: "diagonale : i = j", zone: (i, j) => (i === j ? ROUGE : null) })}
</div>
<figcaption class="small muted">Une ligne : <b>une seule boucle</b> sur <code>j</code> avec <code>i</code> fixé. Une colonne : une boucle sur <code>i</code> avec <code>j</code> fixé. La diagonale : <b>une seule boucle</b> avec <code>m[i][i]</code>.</figcaption></figure>
<table class="tbl">
<tr><th>Parcours</th><th>Boucle(s)</th><th>Nombre de cases</th></tr>
<tr><td>Toute la matrice</td><td><code>for i … for j …</code></td><td><code>nl × nc</code></td></tr>
<tr><td>Une ligne <code>i</code></td><td><code>for j in range(nc)</code> : <code>m[i][j]</code></td><td><code>nc</code></td></tr>
<tr><td>Une colonne <code>j</code></td><td><code>for i in range(nl)</code> : <code>m[i][j]</code></td><td><code>nl</code></td></tr>
<tr><td>Diagonale (matrice carrée)</td><td><code>for i in range(n)</code> : <code>m[i][i]</code></td><td><code>n</code></td></tr>
<tr><td>Anti-diagonale (carrée)</td><td><code>for i in range(n)</code> : <code>m[i][n-1-i]</code></td><td><code>n</code></td></tr>
<tr><td>Triangle supérieur (<code>j &gt; i</code>)</td><td><code>for i … for j in range(i+1, nc)</code></td><td>environ <code>n²/2</code></td></tr>
</table>
<div class="ex"><span class="bt">Exemple · sommes des lignes et des colonnes</span>
<pre><code>def somme_ligne(m, i):
    somme = 0
    for j in range(len(m[0])):
        somme += m[i][j]
    return somme

def somme_colonne(m, j):
    somme = 0
    for i in range(len(m)):
        somme += m[i][j]
    return somme</code></pre>
Pour <code>m</code> ci-dessus : <code>somme_ligne(m, 1) = 5+6+7+8 = 26</code> et <code>somme_colonne(m, 2) = 3+7+11 = 21</code>.</div>

<h4>Transposée, symétrie, rotation</h4>
<div class="def"><span class="bt">Transposée</span>La <b>transposée</b> d'une matrice <code>m</code> (nl × nc) est la matrice <code>t</code> (nc × nl) telle que <code>t[j][i] = m[i][j]</code> : on <b>échange lignes et colonnes</b>. Elle est <b>nouvelle</b> (de dimensions différentes si <code>m</code> n'est pas carrée) ; il faut donc <b>créer</b> la matrice résultat avec les bonnes dimensions.</div>
<figure>
<div style="display:flex;flex-wrap:wrap;gap:24px;justify-content:center;align-items:center">${matrice([[1, 2, 3], [4, 5, 6]], { titre: "m : 2 × 3" })}<span style="font-size:1.6rem">→</span>${matrice([[1, 4], [2, 5], [3, 6]], { titre: "transposée : 3 × 2" })}</div>
<figcaption class="small muted">La case <code>m[0][2] = 3</code> devient <code>t[2][0] = 3</code>.</figcaption></figure>
<pre><code>def transposee(m):
    nl, nc = len(m), len(m[0])
    t = creer_matrice(nc, nl, 0)       # dimensions inversees
    for i in range(nl):
        for j in range(nc):
            t[j][i] = m[i][j]
    return t</code></pre>
<ul>
<li><b>Matrice symétrique</b> : <code>m[i][j] == m[j][i]</code> pour tous <code>i, j</code> (elle est égale à sa transposée ; elle est forcément carrée). Pour le vérifier, on n'a besoin de parcourir que la moitié des cases (<code>j &gt; i</code>).</li>
<li><b>Rotation d'un quart de tour</b> (matrice carrée <code>n × n</code>, dans le sens horaire) : <code>r[j][n-1-i] = m[i][j]</code>.</li>
</ul>

<h4>Parcours sur une grille : position, déplacement, voisinage</h4>
<p>Une matrice représente souvent une <b>grille</b> (jeu, image). Une position est un couple <code>(i, j)</code>. Un déplacement est un couple <code>(di, dj)</code> ajouté à la position. <b>Avant de lire une case voisine, on vérifie qu'elle existe</b> (pas de dépassement) :</p>
<pre><code>def est_dans_la_grille(m, i, j):
    return 0 <= i < len(m) and 0 <= j < len(m[0])</code></pre>
<figure>${matrice([[3, 7, 2, 9], [4, 1, 8, 6], [5, 9, 3, 2]], { titre: "voisins de (1,1)", zone: (i, j) => (i === 1 && j === 1 ? BLEU : Math.abs(i - 1) <= 1 && Math.abs(j - 1) <= 1 ? VERT : null) })}<figcaption class="small muted">La case centrale (bleu) a au plus 8 voisins (vert) ; <b>en bord ou en coin</b>, elle en a moins : sans le test <code>est_dans_la_grille</code>, on lirait en dehors de la matrice (erreur, ou pire : <code>m[-1]</code> lit la dernière ligne en Python !).</figcaption></figure>
<div class="warn"><span class="bt">Piège Python</span>Un indice <b>négatif</b> est accepté par Python (<code>t[-1]</code> = dernier élément) : il ne lève pas d'erreur mais lit la <b>mauvaise case</b>. Toujours tester <code>i &gt;= 0</code> avant de lire un voisin.</div>
<div class="ex"><span class="bt">Distance de Manhattan</span>Entre deux positions <code>(i1, j1)</code> et <code>(i2, j2)</code> d'une grille (déplacements horizontaux et verticaux seulement) : <code>abs(i1 - i2) + abs(j1 - j2)</code>.</div>
<div class="ex"><span class="bt">Minimum local</span>Une case est un <b>minimum local</b> si elle est strictement inférieure à tous ses voisins <i>existants</i>. On teste ses voisins avec <code>est_dans_la_grille</code> pour ne pas sortir de la matrice.</div>

<h3>5. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Ce qu'il faut savoir par cœur</span>
<ul class="sum">
<li>Tableau = taille fixe, même type, indices <b>0 à n−1</b>. <b>4 opérations</b> : créer, <code>len</code>, lire, écrire. Interdits : <code>append</code>, <code>insert</code>, <code>pop</code>.</li>
<li>Lire/écrire une case = coût constant (adresse de la case calculée directement).</li>
<li>Matrice = liste de listes de même longueur ; <code>m[i][j]</code> = ligne <code>i</code>, colonne <code>j</code> ; <code>len(m)</code> lignes, <code>len(m[0])</code> colonnes.</li>
<li><b>Aliasing</b> : <code>[[0]*nc]*nl</code> répète la <i>même</i> ligne ; créer une nouvelle liste par ligne.</li>
<li>Parcours : une boucle (ligne, colonne, diagonale) ou deux boucles imbriquées (tout) ; transposée <code>t[j][i] = m[i][j]</code> (dimensions inversées) ; toujours tester qu'une case voisine existe.</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Combien d'opérations compte le type abstrait Tableau de l'UE ?", c: ["2 : lire et écrire", "4 : créer, longueur, lire, écrire", "6 avec append et pop", "autant que les listes Python"], r: 1, e: "Créer, longueur, lire, écrire. Les méthodes qui changent la taille (append, insert, pop) sont interdites." },
  { id: "q2", q: "Pourquoi append, insert et pop sont-ils interdits sur un tableau ?", c: ["ils sont trop lents", "ils changent la longueur, alors qu'un tableau a une taille fixe", "ils n'existent pas en Python", "ils modifient les types"], r: 1, e: "La règle « nombre d'éléments fixe » est cassée par toute méthode qui change la longueur." },
  { id: "q3", q: "Un tableau t de longueur 5 : quels sont ses indices valides ?", c: ["1 à 5", "0 à 5", "0 à 4", "1 à 4"], r: 2, e: "Les indices vont de 0 à len(t) − 1 = 4. t[5] est une erreur (décalage de 1)." },
  { id: "q4", q: "Pourquoi lire t[i] coûte-t-il le même temps quel que soit i ?", c: ["parce que Python est rapide", "parce que l'adresse de la case i se calcule directement : adresse(t[0]) + i × taille_case", "parce que le tableau est petit", "parce que Python parcourt tout le tableau"], r: 1, e: "Les cases occupent une zone contiguë et de taille fixe : l'accès est direct, en temps constant (O(1))." },
  { id: "q5", q: "Quel schéma de boucle parcourt toutes les cases d'un tableau t par indice ?", c: ["for i in range(len(t)):", "for i in range(1, len(t)):", "for i in range(len(t) + 1):", "for i in len(t):"], r: 0, e: "range(len(t)) donne 0, 1, …, len(t)−1. range(len(t)+1) dépasserait d'une case ; range(1, …) oublie la case 0 ; len(t) n'est pas itérable." },
  { id: "q6", q: "Dans m[i][j], que représentent i et j ?", c: ["i = colonne, j = ligne", "i = ligne, j = colonne", "i et j sont deux colonnes", "i = valeur, j = indice"], r: 1, e: "On lit toujours ligne d'abord : m[i][j] est la case de la ligne i et de la colonne j." },
  { id: "q7", q: "Comment obtient-on le nombre de colonnes d'une matrice m ?", c: ["len(m)", "len(m[0])", "len(m[1])", "m.colonnes"], r: 1, e: "len(m) est le nombre de lignes ; len(m[0]) la longueur de la première ligne, c'est-à-dire le nombre de colonnes (toutes les lignes ont la même longueur)." },
  { id: "q8", q: "Que crée [[0] * 13] * 19 ?", c: ["une matrice 19 × 13 de zéros indépendants", "19 références vers la même ligne (aliasing)", "une erreur", "une matrice 13 × 19"], r: 1, e: "La multiplication répète la même liste : modifier une case modifie toute la colonne. creer_matrice crée une nouvelle liste par ligne." },
  { id: "q9", q: "Pour parcourir toutes les cases d'une matrice nl × nc, on fait combien de tours au total ?", c: ["nl + nc", "nl × nc", "max(nl, nc)", "nl²"], r: 1, e: "Deux boucles imbriquées : nl tours pour i, et pour chacun nc tours pour j, donc nl × nc cases visitées." },
  { id: "q10", q: "Comment parcourt-on la diagonale d'une matrice carrée n × n ?", c: ["deux boucles imbriquées", "une seule boucle for i in range(n) avec m[i][i]", "for i … m[i][n]", "impossible"], r: 1, e: "La diagonale est l'ensemble des cases (i, i) : une seule boucle suffit (n cases)." },
  { id: "q11", q: "Que vaut la transposée t de m (m : 2 × 3) : t[2][0] = ?", c: ["m[2][0]", "m[0][2]", "m[1][1]", "m[0][0]"], r: 1, e: "t[j][i] = m[i][j], donc t[2][0] = m[0][2]. La transposée de m (2×3) est 3×2." },
  { id: "q12", q: "Quelles sont les dimensions de la transposée d'une matrice 2 × 5 ?", c: ["2 × 5", "5 × 2", "5 × 5", "2 × 2"], r: 1, e: "On échange lignes et colonnes : 5 lignes et 2 colonnes." },
  { id: "q13", q: "Pourquoi tester qu'une case voisine existe avant de la lire ?", c: ["pour aller plus vite", "pour ne pas lire en dehors de la matrice (et éviter les indices négatifs qui lisent la mauvaise case)", "parce que Python l'exige", "pour éviter l'aliasing"], r: 1, e: "En bord ou en coin, certains voisins n'existent pas. Attention : m[-1] est valide en Python mais lit la dernière ligne, pas un voisin !" },
  { id: "q14", q: "Quelle est la distance de Manhattan entre (i1, j1) et (i2, j2) ?", c: ["abs(i1 − i2) + abs(j1 − j2)", "(i1 − i2)² + (j1 − j2)²", "max(i1, i2)", "i1 × j2"], r: 0, e: "On additionne les déplacements verticaux et horizontaux (comme dans une ville en damier)." },
  { id: "q15", q: "Une matrice m est symétrique si…", c: ["m[i][j] == m[j][i] pour tous i, j", "m[i][j] == m[i][i]", "elle est triée", "toutes ses lignes sont égales"], r: 0, e: "Une matrice symétrique est égale à sa transposée (donc carrée) : m[i][j] == m[j][i]." },
], qcm));

const exemple = {
  titre: "Parcourir une matrice : trouver le plus grand élément et sa position",
  enonce: r`<p>Écris <code>position_maximum(m)</code> qui renvoie le couple <code>(i, j)</code> de la case contenant le plus grand élément d'une matrice non vide d'entiers (la première rencontrée en lisant ligne par ligne). Précise la spécification et utilise uniquement lire/écrire/longueur.</p>`,
  corrige: r`
<p><b>Étape 1 : spécification (comme au cours 2).</b> Type : <code>m</code> matrice d'entiers, retour <code>(i, j)</code> deux entiers. Pré : <code>len(m) &gt; 0 and len(m[0]) &gt; 0</code> (matrice non vide). Post : <code>0 &lt;= i &lt; len(m) and 0 &lt;= j &lt; len(m[0])</code> et <code>m[i][j]</code> est supérieur ou égal à tous les éléments.</p>
<p><b>Étape 2 : choisir le parcours.</b> Il faut examiner <b>toutes</b> les cases : deux boucles imbriquées, ligne par ligne (<code>i</code> extérieur, <code>j</code> intérieur).</p>
<p><b>Étape 3 : initialiser.</b> On part de la case <code>(0, 0)</code> (la matrice est non vide) : <code>i_max, j_max = 0, 0</code>.</p>
<p><b>Étape 4 : mettre à jour avec <i>strictement</i> supérieur.</b> Comme on veut la <b>première</b> rencontre du maximum, on remplace seulement si la valeur est <b>strictement plus grande</b> (<code>&gt;</code> et pas <code>&gt;=</code>).</p>
<pre><code>def position_maximum(m):
    assert len(m) > 0 and len(m[0]) > 0, 'Pre-condition'
    i_max, j_max = 0, 0
    for i in range(len(m)):
        for j in range(len(m[0])):
            if m[i][j] > m[i_max][j_max]:
                i_max, j_max = i, j
    assert 0 <= i_max < len(m) and 0 <= j_max < len(m[0]), 'Post-condition'
    return i_max, j_max</code></pre>
<p><b>Étape 5 : vérifier à la main.</b> <code>m = [[3, 9], [9, 1]]</code> : départ (0,0) valeur 3 ; (0,1) = 9 &gt; 3 : devient (0,1) ; (1,0) = 9 n'est pas &gt; 9 : inchangé ; (1,1) : 1. Résultat <code>(0, 1)</code>, la <b>première</b> rencontre du 9 ✓.</p>
<p><b>À retenir :</b> deux boucles pour tout visiter ; initialiser avec une case valide ; choix de <code>&gt;</code> ou <code>&gt;=</code> = choix de la première ou de la dernière rencontre ; un seul return, après la post-condition.</p>`,
};

// Exercices d'entraînement complémentaires (les exercices de TP3, TD2 et TP4 sont ajoutés automatiquement depuis les séances).
const exos = [
  { id: "e1", titre: "Inverser un tableau sur place", enonce: r`<p>Écris <code>inverser(t)</code> qui inverse l'ordre des éléments d'un tableau <b>sur place</b> (sans créer de nouveau tableau et sans <code>reverse</code>).</p>`, indice: "Échange t[i] et t[len-1-i] ; combien d'échanges suffisent ?", corrige: r`<pre><code>def inverser(t):
    n = len(t)
    for i in range(n // 2):
        temporaire = t[i]
        t[i] = t[n - 1 - i]
        t[n - 1 - i] = temporaire</code></pre><p>On n'échange que sur la première moitié (<code>n // 2</code> échanges) ; sinon on remettrait tout dans l'ordre initial. Une variable temporaire évite d'écraser une valeur.</p>` },
  { id: "e2", titre: "Matrice symétrique ?", enonce: r`<p>Écris <code>est_symetrique(m)</code> pour une matrice carrée. Combien de cases faut-il tester au plus ?</p>`, indice: "Comparer m[i][j] et m[j][i] seulement pour j > i.", corrige: r`<pre><code>def est_symetrique(m):
    symetrique = True
    for i in range(len(m)):
        for j in range(i + 1, len(m)):
            if m[i][j] != m[j][i]:
                symetrique = False
    return symetrique</code></pre><p>On teste uniquement les cases au-dessus de la diagonale (<code>j &gt; i</code>) : environ <code>n²/2</code> paires ; les autres sont leurs symétriques.</p>` },
  { id: "e3", titre: "Somme des deux diagonales", enonce: r`<p>Écris <code>somme_diagonales(m)</code> pour une matrice carrée n×n : somme de la diagonale et de l'anti-diagonale (si n est impair, la case centrale ne doit être comptée qu'une fois).</p>`, indice: "Diagonale m[i][i], anti-diagonale m[i][n-1-i]. Quand coïncident-elles ?", corrige: r`<pre><code>def somme_diagonales(m):
    n = len(m)
    somme = 0
    for i in range(n):
        somme += m[i][i]
        if i != n - 1 - i:            # evite de compter deux fois la case centrale
            somme += m[i][n - 1 - i]
    return somme</code></pre><p>Les deux diagonales se croisent seulement si <code>i == n−1−i</code>, c'est-à-dire n impair et i au milieu.</p>` },
];

export default {
  id: "algo1-3",
  duree: "environ 55 min de lecture",
  objectifs: [
    "Utiliser un tableau avec ses 4 opérations seulement (créer, longueur, lire, écrire) et expliquer pourquoi append, insert et pop sont interdits.",
    "Écrire les parcours classiques d'un tableau (somme, recherche, étendue, somme glissante, fusion, décalage).",
    "Manipuler une matrice : dimensions, m[i][j], création sans alias, parcours par lignes, colonnes, diagonales.",
    "Calculer une transposée, vérifier une symétrie, parcourir un voisinage en testant que la case existe.",
  ],
  savoirFaire: [
    "Savoir écrire une fonction Python avec boucles for / while et conditions (cours 1).",
    "Savoir spécifier une fonction avec pré- et post-condition (cours 2).",
    "Savoir ce qu'est un indice et que l'on compte à partir de 0.",
    "Savoir utiliser range(a, b, pas) et les comparaisons enchaînées 0 <= i < n.",
  ],
  cours, controles, exemple, exos,
};
