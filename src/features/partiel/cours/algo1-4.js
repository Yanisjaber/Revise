// Cours « Complexité » (Algo 1, cours 4). Sources (jamais modifiées) : algo1 cm-3 (partie 2), td-2 (complexité), cm-5 (= TP5).
import { plot, rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/algo1-4.js";
const r = String.raw;

// Dichotomie sur n = 27 : la zone [a,b[ est coupée en deux à chaque test.
function dichotomie() {
  const pas = [[0, 28, 14, "m² = 196 > 27 : faux → b = 14"], [0, 14, 7, "m² = 49 > 27 : faux → b = 7"], [0, 7, 3, "m² = 9 ≤ 27 : vrai → a = 3"], [3, 7, 5, "m² = 25 ≤ 27 : vrai → a = 5"], [5, 7, 6, "m² = 36 > 27 : faux → b = 6"], [5, 6, null, "zone de longueur 1 : a = 5 (25 ≤ 27 < 36)"]];
  const x = (v) => 14 + (v / 28) * 300, h = 34 + pas.length * 30;
  let s = `<svg viewBox="0 0 560 ${h}" style="width:100%;max-width:600px" role="img" aria-label="Dichotomie sur n = 27"><text x="14" y="16" font-size="12" font-weight="700" fill="var(--acc)">racine entière de 27 par dichotomie : zone [a, b[ coupée en deux</text>`;
  pas.forEach(([a, b, m, t], k) => {
    const y = 30 + k * 30;
    s += `<rect x="14" y="${y}" width="300" height="14" rx="3" fill="var(--surface2,#161e2e)" stroke="var(--line)"/><rect x="${x(a)}" y="${y}" width="${x(b) - x(a)}" height="14" rx="3" fill="rgba(96,165,250,.45)"/>`;
    if (m !== null) s += `<line x1="${x(m)}" y1="${y - 3}" x2="${x(m)}" y2="${y + 17}" stroke="var(--ko,#c0392b)" stroke-width="2"/>`;
    s += `<text x="324" y="${y + 12}" font-size="11.5" fill="currentColor">[${a}, ${b}[ ${m !== null ? "m = " + m + " : " : ""}${t}</text>`;
  });
  return s + "</svg>";
}

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Deux programmes corrects ne se valent pas : l'un peut répondre en une seconde, l'autre en 10<sup>35</sup> années. La <b>complexité</b> mesure <b>combien coûte un algorithme quand la taille de ses données grandit</b>. Ce cours t'apprend à (1) <b>mesurer</b> un temps, (2) <b>reconnaître</b> la complexité d'après les mesures (×10 sur n → que devient le temps ?), (3) la <b>calculer en comptant</b> les opérations, et (4) <b>l'améliorer</b>, typiquement en passant de deux boucles à un seul parcours.</div>

<h3>1. Ce qu'on mesure</h3>
<div class="def"><span class="bt">Définition · Complexité</span>Quantité de <b>ressources</b> (temps, mémoire) nécessaires à l'exécution d'un algorithme, exprimée <b>en fonction de la taille de son entrée</b>. Ici : le <b>temps</b>, c'est-à-dire le nombre d'<b>opérations élémentaires</b> ou d'<b>itérations</b>. La <b>taille de l'entrée</b> est la valeur de l'entier passé en paramètre, ou la longueur du tableau.</div>
<div class="note"><span class="bt">Vocabulaire</span><b>Problème</b> : défini par sa spécification (pré/post-condition). <b>Algorithme</b> : l'ensemble des opérations qui respectent la spécification, <b>indépendamment du langage</b>. <b>Implémentation</b> : une fonction concrète. Plusieurs algorithmes peuvent résoudre le même problème : la complexité sert à <b>choisir</b> le plus adapté, surtout pour de grandes entrées.</div>

<h4>Mesurer un temps d'exécution en Python</h4>
<pre><code>import time                      # une seule fois, en debut de fichier

tic = time.time()
resultat = ma_fonction(n)        # SEULEMENT l'appel etudie
tac = time.time()
print('Executee en', tac - tic, 'secondes')</code></pre>
<div class="retenir"><span class="bt">Trois règles pour une mesure honnête</span>
<ul class="sum">
<li>Exécuter sur <b>sa machine</b> (hors ligne) : en ligne, les mesures sont faussées.</li>
<li>Ne chronométrer que <b>l'appel étudié</b> : la création d'un tableau aléatoire reste <b>hors</b> de <code>tic/tac</code>, sinon on mesure aussi sa complexité.</li>
<li>Garder les <b>autres paramètres constants</b> (par ex. la valeur de <code>a</code> dans <code>a**n</code>) pour isoler l'effet de <code>n</code>.</li>
</ul></div>

<h3>2. Reconnaître une complexité d'après les mesures</h3>
<p>On fait varier <code>n</code> par <b>puissances de 10</b> (10<sup>5</sup>, 10<sup>6</sup>, 10<sup>7</sup>…) et on regarde <b>par combien le temps est multiplié</b> quand <code>n</code> est multiplié par 10.</p>
<table class="tbl">
<tr><th>Quand n est × 10, le temps…</th><th>Complexité</th><th>Nom</th></tr>
<tr><td>ne change pas</td><td>\(O(1)\)</td><td>constante</td></tr>
<tr><td>augmente à peine (d'une quantité à peu près fixe)</td><td>\(O(\log n)\)</td><td>logarithmique</td></tr>
<tr><td>est multiplié par environ <b>10</b></td><td>\(O(n)\)</td><td>linéaire</td></tr>
<tr><td>est multiplié par environ <b>100</b></td><td>\(O(n^2)\)</td><td>quadratique</td></tr>
</table>
<div class="ex"><span class="bt">Exemple mesuré · <code>somme_entiers_1(n)</code> (boucle de 1 à n)</span>
<table class="tbl"><tr><th>n</th><th>10<sup>5</sup></th><th>10<sup>6</sup></th><th>10<sup>7</sup></th><th>10<sup>8</sup></th><th>10<sup>9</sup></th><th>10<sup>10</sup></th></tr>
<tr><td>temps</td><td>0,005 s</td><td>0,047 s</td><td>0,43 s</td><td>4,4 s</td><td>42 s</td><td>457 s</td></tr>
<tr><td>facteur</td><td>—</td><td>×9,4</td><td>×9,1</td><td>×10,2</td><td>×9,7</td><td>×10,7</td></tr></table>
Le facteur reste proche de 10 : <b>complexité linéaire O(n)</b> (une boucle de <code>n</code> itérations). Pour n = 10<sup>50</sup> : 457 s × 10<sup>40</sup> ≈ 10<sup>35</sup> années, bien plus que l'âge de l'univers : un algorithme <b>correct</b> mais <b>impraticable</b>.</div>
<div class="ex"><span class="bt">Le remède : une formule</span><pre><code>def somme_entiers_2(n):
    return n * (n + 1) // 2        # un seul calcul, quel que soit n</code></pre>Complexité <b>constante O(1)</b> : même temps pour n = 10 ou n = 10<sup>50</sup>.</div>
<div class="note"><span class="bt">Pour s'entraîner à estimer</span>• Un algo en O(n) qui met 0,01 s pour n = 10<sup>5</sup> : pour n = 10<sup>8</sup> (mille fois plus) compter ≈ <b>10 s</b>. • Un algo en O(n²) qui met 1 s pour n = 10<sup>6</sup> : pour n = 10<sup>7</sup> (10 fois plus), ≈ <b>100 s</b>. • Un algo en O(log n) qui met 1 ms pour n = 10<sup>6</sup> met à peine plus pour n = 10<sup>12</sup>. • Si n est <b>doublé</b> : le temps double en O(n), il est <b>multiplié par 4</b> en O(n²).</div>

<h3>3. Compter les opérations</h3>
<p>On n'a pas toujours besoin de chronométrer : on peut <b>compter</b> les tours de boucle.</p>
<div class="ex"><span class="bt">Double boucle <code>i &lt; j</code></span>
<pre><code>for i in range(n):
    for j in range(i + 1, n):
        ...                      # corps en temps constant</code></pre>
Tours de la boucle interne : \((n-1)+(n-2)+\dots+1+0=\dfrac{n(n-1)}2\), de l'ordre de \(n^2\) : <b>O(n²)</b>.</div>
<div class="retenir"><span class="bt">Formule à connaître</span>\[1+2+\dots+n=\frac{n(n+1)}2\] Une somme d'entiers jusqu'à \(n\) est <b>quadratique</b> en \(n\). <b>Diviser le travail par 2 (ou par 100) ne change pas la complexité</b> : \(\frac{n(n-1)}2\) est toujours \(O(n^2)\).</div>
<table class="tbl">
<tr><th>Situation</th><th>Exemple</th><th>Complexité</th></tr>
<tr><td>une boucle de <code>n</code> tours, corps constant</td><td>maximum d'une liste</td><td>\(O(n)\)</td></tr>
<tr><td>deux boucles imbriquées de <code>n</code> tours</td><td>comparer chaque élément à chaque autre</td><td>\(O(n^2)\)</td></tr>
<tr><td>parcours complet d'une matrice <code>nl × nc</code></td><td>somme de tous les éléments</td><td>\(O(nl\times nc)\)</td></tr>
<tr><td>la zone de recherche est <b>divisée par 2</b> à chaque tour</td><td>dichotomie dans un tableau trié</td><td>\(O(\log_2 n)\)</td></tr>
<tr><td>formule directe</td><td>\(n(n+1)/2\)</td><td>\(O(1)\)</td></tr>
<tr><td>tris quadratiques / diviser-pour-régner</td><td>insertion, sélection / fusion, rapide</td><td>\(O(n^2)\) / \(O(n\log_2 n)\)</td></tr>
</table>
${plot({
  id: 1, w: 560, h: 320, max: 560, x: [0, 8.4], y: [-1, 34], ticks: { x: [1, 2, 3, 4, 5, 6, 7, 8], y: [0, 8, 16, 24, 32] }, label: "croissance des complexites usuelles",
  curves: [{ f: (x) => (x < 1 ? 0 : Math.log2(x)), color: "ok", from: 1 }, { f: (x) => x, color: "acc" }, { f: (x) => x * Math.log2(Math.max(x, 1)), color: "amber", from: 1 }, { f: (x) => x * x, color: "ko" }],
  texts: [{ x: 6.4, y: 4.5, t: "log₂ n : O(log n)", color: "ok", bold: true }, { x: 6.6, y: 10.8, t: "n : O(n)", color: "acc", bold: true }, { x: 5.0, y: 21, t: "n log₂ n", color: "amber", bold: true }, { x: 4.9, y: 30.5, t: "n² : O(n²)", color: "ko", bold: true }],
  caption: "Pour \\(n=8\\) : \\(\\log_2 n=3\\), \\(n=8\\), \\(n\\log_2 n=24\\), \\(n^2=64\\) (sort du cadre). Plus la courbe monte vite, plus l'algorithme devient inutilisable quand \\(n\\) grandit.",
})}

<h3>4. Deux algorithmes, deux complexités : la racine carrée entière</h3>
<p><b>Problème :</b> pour \(n\ge0\), trouver la partie entière \(a\) de \(\sqrt n\). Spécification : pré <code>n &gt;= 0</code> ; post <code>a &gt;= 0 and a**2 &lt;= n &lt; (a+1)**2</code>.</p>
<div class="two"><div><b>Algorithme 1 · balayage</b> : on avance de 1 en 1
<pre><code>def racine_entiere_1(n):
    assert n >= 0, 'Pre-condition'
    a = 0
    while (a + 1) ** 2 <= n:
        a += 1
    assert a >= 0 and a**2 <= n < (a+1)**2, 'Post-condition'
    return a</code></pre>
Pour <code>n = 27</code> : a passe de 0 à 5, soit environ \(\sqrt n\) tours → <b>\(O(\sqrt n)\)</b>.</div>
<div><b>Algorithme 2 · dichotomie</b> : on coupe la zone en deux
<pre><code>def racine_entiere_2(n):
    assert n >= 0, 'Pre-condition'
    a, b = 0, n + 1
    while b - a > 1:
        m = (a + b) // 2
        if m ** 2 <= n:
            a = m
        else:
            b = m
    assert a >= 0 and a**2 <= n < (a+1)**2, 'Post-condition'
    return a</code></pre>
La zone \([a,b[\) est <b>divisée par 2 à chaque tour</b> : environ \(\log_2 n\) tours → <b>\(O(\log_2 n)\)</b>.</div></div>
<div class="retenir"><span class="bt">Invariant de la dichotomie</span>Tout au long de la boucle : <code>a**2 &lt;= n &lt; b**2</code>. Quand <code>b - a == 1</code>, on a <code>a**2 &lt;= n &lt; (a+1)**2</code> : c'est exactement la <b>post-condition</b>. Initialisation : <code>a = 0</code> (0 ≤ n) et <code>b = n + 1</code> (n &lt; (n+1)²).</div>
<figure>${dichotomie()}<figcaption class="small muted">Dichotomie pour <code>n = 27</code> : <b>5 tests</b> au lieu de 6 tours de balayage ici — mais pour <code>n = 10<sup>12</sup></code>, le balayage fait 10<sup>6</sup> tours, la dichotomie une quarantaine. Bleu : zone encore possible ; trait rouge : milieu testé.</figcaption></figure>
<div class="note"><span class="bt">Cas à vérifier</span><code>n = 0</code> : <code>b - a = 1</code> d'emblée, la boucle ne s'exécute pas, <code>a = 0</code>. <code>n = 1</code> : <code>a = 0, b = 2</code> ; <code>m = 1</code>, <code>1 ≤ 1</code> donc <code>a = 1</code> ; <code>b − a = 1</code> : on s'arrête, <code>a = 1</code> ✓.</div>

<h3>5. L'exponentiation : naïve ou rapide</h3>
<pre><code>def puissance_A(a, n):          # multiplications successives : n tours
    r = 1.0
    p = n
    while p > 0:
        r = r * a
        p = p - 1
    return r

def puissance_B(a, n):          # exponentiation rapide : ~log2(n) tours
    r = 1.0
    x = a
    p = n
    while p > 0:
        if p % 2 == 1:
            r = r * x
        p = p // 2
        x = x * x
    return r</code></pre>
<p><b>Pourquoi B marche :</b> on décompose l'exposant en binaire. À chaque tour, l'exposant <code>p</code> est <b>divisé par 2</b> (donc ≈ \(\log_2 n\) tours) et <code>x</code> est <b>élevé au carré</b> (<code>a, a², a⁴, a⁸…</code>) ; quand le bit courant de <code>p</code> vaut 1 on multiplie le résultat par <code>x</code>. Exemple : \(a^{13}=a^{8}\cdot a^{4}\cdot a^{1}\) car \(13=1101_2\).</p>
<div class="retenir"><span class="bt">Résultat</span>Puissance naïve : <b>O(n)</b> multiplications. Exponentiation rapide : <b>O(log n)</b>. Mesure : n × 10 → temps ×10 pour A, « à peine plus » pour B.</div>
<div class="warn"><span class="bt">Le piège des grands entiers</span>Avec un <b>entier</b> Python (<code>a = 54</code>) la même boucle naïve fait bien <code>n</code> tours, mais <b>chaque multiplication coûte de plus en plus cher</b> car le résultat devient un nombre géant (des milliers de chiffres). Mesure : quand <code>n</code> double (2000, 4000, 8000…), le temps est multiplié par environ <b>4</b>, comme en O(n²). <b>L'hypothèse « une opération = un temps constant » n'est vraie que pour des nombres de taille bornée.</b></div>

<h3>6. Améliorer : de deux boucles à un seul parcours</h3>
<div class="retenir"><span class="bt">L'idée récurrente</span>Au lieu de <b>tout recalculer</b> (deux boucles imbriquées, \(O(n^2)\)), on garde un <b>état</b> (maximum, minimum, compteur, somme de fenêtre) qu'on met à jour à chaque élément lu, en <b>un seul parcours</b> (\(O(n)\)).</div>
<h4>6.1 Somme maximale de deux éléments</h4>
<p><code>somme_maximale(tab)</code> : plus grande somme de <b>deux éléments d'indices distincts</b> (\(n\ge2\)). Version naïve : toutes les paires (\(O(n^2)\)).</p>
<pre><code>def somme_maximale(tab):                       # version naive : O(n^2)
    assert len(tab) >= 2, 'Pre-condition'
    n = len(tab)
    maximum = tab[0] + tab[1]
    for i in range(n):
        for j in range(i + 1, n):
            if tab[i] + tab[j] > maximum:
                maximum = tab[i] + tab[j]
    return maximum</code></pre>
<p><b>Amélioration :</b> la plus grande somme est le <b>maximum + le deuxième maximum</b>, trouvés ensemble en <b>un seul parcours</b> (sans modifier le tableau, sans autre tableau, sans <code>max</code> ni <code>sorted</code>).</p>
<pre><code>def somme_maximale(tab):                       # un parcours : O(n)
    assert len(tab) >= 2, 'Pre-condition'
    premier, deuxieme = tab[0], tab[1]
    if deuxieme > premier:
        premier, deuxieme = deuxieme, premier
    for i in range(2, len(tab)):
        if tab[i] > premier:
            premier, deuxieme = tab[i], premier
        elif tab[i] > deuxieme:
            deuxieme = tab[i]
    return premier + deuxieme</code></pre>
<h4>6.2 Meilleure plus-value</h4>
<p>Un tableau donne le cours d'une action jour après jour. On cherche la plus grande valeur de <code>tab[j] - tab[i]</code> avec <code>0 ≤ i ≤ j &lt; n</code> (acheter le jour <code>i</code>, revendre le jour <code>j</code> ; le même jour au pire donc le résultat est ≥ 0). Exemples : <code>[11,15,9,7,8,14]</code> → 7 (acheter à 7, revendre à 14) ; <code>[124,112,65,63,51,43]</code> → 0.</p>
<p><b>Un parcours :</b> on tient à jour le <b>minimum lu jusqu'ici</b> et la <b>meilleure plus-value</b>. À chaque élément, soit il devient le nouveau minimum, soit il donne une meilleure plus-value avec le minimum courant.</p>
<table class="tbl"><tr><th>Indice lu</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
<tr><td>Valeur</td><td>1</td><td>5</td><td>−1</td><td>−3</td><td>−2</td><td>4</td></tr>
<tr><td>Minimum</td><td>1</td><td>1</td><td>−1</td><td>−3</td><td>−3</td><td>−3</td></tr>
<tr><td>Meilleure plus-value</td><td>0</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>7</b></td></tr></table>
<pre><code>def meilleure_plus_value(tab):
    minimum = tab[0]
    meilleure = 0
    for i in range(1, len(tab)):
        if tab[i] - minimum > meilleure:
            meilleure = tab[i] - minimum
        if tab[i] < minimum:
            minimum = tab[i]
    return meilleure</code></pre>
<h4>6.3 Le collier : la fenêtre glissante</h4>
<p>Un collier de perles rouges (<code>'r'</code>) et vertes (<code>'v'</code>), chaque couleur en nombre <b>pair</b>, se partage équitablement en coupant à deux endroits : on cherche une séquence de <code>len(collier)//2</code> perles <b>consécutives</b> contenant <b>exactement la moitié des rouges</b>. Piège : appeler un compteur sur toute la séquence à <b>chaque</b> partage testé recompte la moitié du collier à chaque fois (<b>quadratique</b>).</p>
<p><b>Solution linéaire :</b> on compte les rouges du <b>premier</b> partage, puis on passe au suivant en <b>retirant</b> la perle qui sort à gauche et en <b>ajoutant</b> celle qui entre à droite (fenêtre glissante).</p>
<div class="note"><span class="bt">Le fil rouge</span>Deux maxima, meilleure plus-value et collier : même idée — <b>garder un état et le mettre à jour</b> au lieu de tout recalculer.</div>

<h3>7. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Ce qu'il faut savoir par cœur</span>
<ul class="sum">
<li>Complexité = ressources (ici le temps) <b>en fonction de la taille de l'entrée</b>. Mesure : <code>time.time()</code> autour du seul appel étudié, sur sa machine.</li>
<li><b>×10 sur n</b> : temps constant → O(1) ; à peine plus → O(log n) ; ×10 → O(n) ; ×100 → O(n²). Doublement de n : ×2 en O(n), ×4 en O(n²).</li>
<li>Double boucle <code>i &lt; j</code> : \(\frac{n(n-1)}2\) tours = O(n²). <code>1+2+…+n = n(n+1)/2</code>. Diviser par 2 ne change pas la complexité.</li>
<li><b>Balayage O(√n)</b> contre <b>dichotomie O(log n)</b> (invariant <code>a² ≤ n &lt; b²</code>). Exponentiation rapide O(log n) ; naïve O(n).</li>
<li>Passer de O(n²) à O(n) : <b>un seul parcours avec un état</b> (max, min, compteur, fenêtre glissante). Piège des grands entiers : une multiplication n'est plus en temps constant.</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Qu'est-ce que la complexité d'un algorithme ?", c: ["la difficulté de lecture du code", "les ressources (temps, mémoire) nécessaires, en fonction de la taille de l'entrée", "le nombre de lignes du code", "le nombre de variables"], r: 1, e: "La complexité est une mesure des ressources utilisées en fonction de la taille de l'entrée (valeur d'un entier, longueur d'un tableau)." },
  { id: "q2", q: "Quand n est multiplié par 10 et que le temps est multiplié par environ 10, la complexité est…", c: ["O(1)", "O(log n)", "O(n)", "O(n²)"], r: 2, e: "Temps proportionnel à n : complexité linéaire. ×100 correspondrait à O(n²)." },
  { id: "q3", q: "Quand n est multiplié par 10 et que le temps est multiplié par environ 100, la complexité est…", c: ["O(n)", "O(n²)", "O(log n)", "O(1)"], r: 1, e: "10² = 100 : c'est la signature d'une complexité quadratique." },
  { id: "q4", q: "Quand n est multiplié par 10 et que le temps ne change presque pas (il augmente à peine), c'est…", c: ["O(n)", "O(n²)", "O(1) ou O(log n)", "O(2ⁿ)"], r: 2, e: "Constante si le temps ne change pas, logarithmique s'il augmente à peine d'une quantité à peu près fixe." },
  { id: "q5", q: "Un algorithme en O(n) met 0,01 s pour n = 10⁵. Combien pour n = 10⁸ ?", c: ["environ 0,01 s", "environ 1 s", "environ 10 s", "environ 1000 s"], r: 2, e: "n est multiplié par 1000, le temps aussi : 0,01 × 1000 = 10 s." },
  { id: "q6", q: "Un algorithme en O(n²) met 1 s pour n = 10⁶. Combien pour n = 10⁷ ?", c: ["environ 10 s", "environ 100 s", "environ 1000 s", "environ 1 s"], r: 1, e: "n est multiplié par 10, donc le temps par 10² = 100 : environ 100 s." },
  { id: "q7", q: "Si l'on double n, que devient le temps d'un algorithme en O(n²) ?", c: ["il double", "il est multiplié par 4", "il est multiplié par 2²⁰", "il ne change pas"], r: 1, e: "(2n)² = 4n² : le temps est multiplié par 4. En O(n), il double." },
  { id: "q8", q: "Quelle est la complexité de la double boucle for i in range(n): for j in range(i+1, n): ... ?", c: ["O(n)", "O(n²) : n(n−1)/2 tours", "O(log n)", "O(2n)"], r: 1, e: "(n−1)+(n−2)+…+0 = n(n−1)/2, de l'ordre de n². Diviser par 2 ne change pas la complexité." },
  { id: "q9", q: "Que vaut 1 + 2 + … + n ?", c: ["n²", "n(n+1)/2", "2n", "n/2"], r: 1, e: "Formule à connaître : 1 + 2 + … + n = n(n+1)/2. C'est une quantité quadratique en n." },
  { id: "q10", q: "Quelle est la complexité de somme_entiers_2(n) = n*(n+1)//2 ?", c: ["O(n)", "O(1)", "O(n²)", "O(log n)"], r: 1, e: "Un seul calcul, quel que soit n : complexité constante." },
  { id: "q11", q: "Dans la racine carrée entière, quelle complexité pour le balayage et pour la dichotomie ?", c: ["O(n) et O(n²)", "O(√n) et O(log₂ n)", "O(log n) et O(√n)", "O(1) et O(n)"], r: 1, e: "Le balayage avance de 1 en 1 jusqu'à √n ; la dichotomie divise la zone par 2 à chaque tour." },
  { id: "q12", q: "Quel est l'invariant de la dichotomie pour la racine carrée entière ?", c: ["a² ≤ n < b²", "a = b", "a + b = n", "a < 0"], r: 0, e: "Tout au long de la boucle a² ≤ n < b² ; quand b − a = 1 on a a² ≤ n < (a+1)², c'est la post-condition." },
  { id: "q13", q: "Quelle est la complexité de l'exponentiation rapide ?", c: ["O(n)", "O(log n)", "O(n²)", "O(1)"], r: 1, e: "À chaque tour l'exposant est divisé par 2 : environ log₂ n tours. La version naïve est en O(n)." },
  { id: "q14", q: "Pourquoi la puissance naïve avec un entier Python devient-elle quadratique ?", c: ["à cause du while", "car le résultat devient un très grand entier et chaque multiplication coûte de plus en plus cher", "car Python est lent", "car on utilise un tableau"], r: 1, e: "L'hypothèse « une opération = temps constant » n'est vraie que pour des nombres de taille bornée. Avec de très grands entiers, une multiplication a un coût croissant." },
  { id: "q15", q: "Pour passer de deux boucles imbriquées O(n²) à un seul parcours O(n), on…", c: ["utilise un autre langage", "garde un état (maximum, minimum, compteur…) mis à jour à chaque élément", "trie le tableau d'abord", "double la mémoire"], r: 1, e: "C'est la même idée pour deux_maxima, la meilleure plus-value et le collier : on met à jour un état au lieu de tout recalculer." },
], qcm));

const exemple = {
  titre: "Estimer, compter et améliorer : le plus grand écart d'un tableau",
  enonce: r`<p>La fonction suivante renvoie la <b>plus grande différence entre deux éléments</b> d'un tableau <code>tab</code> d'au moins 2 éléments (valeur absolue). (1) Compte les tours de boucle et donne sa complexité. (2) Elle met 2 s pour <code>n = 10^4</code> : estime le temps pour <code>n = 10^5</code>. (3) Propose une version en <b>un seul parcours</b>.<pre><code>def plus_grand_ecart(tab):
    n = len(tab)
    ecart = 0
    for i in range(n):
        for j in range(n):
            if abs(tab[i] - tab[j]) > ecart:
                ecart = abs(tab[i] - tab[j])
    return ecart</code></pre></p>`,
  corrige: r`
<p><b>Étape 1 : compter.</b> La boucle extérieure fait \(n\) tours ; pour chacun, la boucle intérieure fait \(n\) tours. Au total \(n\times n=n^2\) tours, chacun en temps constant : complexité <b>\(O(n^2)\)</b>. (On pourrait ne tester que les paires \(i<j\) : \(\frac{n(n-1)}2\) tours, <b>mais toujours \(O(n^2)\)</b> : diviser par 2 ne change pas la complexité.)</p>
<p><b>Étape 2 : estimer.</b> \(n\) est multiplié par 10, donc en \(O(n^2)\) le temps est multiplié par \(10^2=100\) : \(2\text{ s}\times100=\) <b>environ 200 s</b>.</p>
<p><b>Étape 3 : l'idée d'un seul parcours.</b> Le plus grand écart (en valeur absolue) est <b>maximum − minimum</b>. On n'a pas besoin de comparer toutes les paires : on garde le minimum et le maximum <b>vus jusqu'ici</b> et on les met à jour.</p>
<pre><code>def plus_grand_ecart(tab):
    minimum = tab[0]
    maximum = tab[0]
    for i in range(1, len(tab)):
        if tab[i] < minimum:
            minimum = tab[i]
        if tab[i] > maximum:
            maximum = tab[i]
    return maximum - minimum</code></pre>
<p><b>Étape 4 : complexité de la nouvelle version.</b> Une boucle de \(n-1\) tours : <b>\(O(n)\)</b>. Pour \(n=10^5\), environ <b>0,02 s</b> au lieu de 200 s.</p>
<p><b>À retenir :</b> (1) compter les tours en multipliant des boucles imbriquées ; (2) estimer avec « ×10 sur n → ×10 (O(n)) ou ×100 (O(n²)) » ; (3) remplacer un double parcours par un <b>état mis à jour</b> (min, max, compteur).</p>`,
};

// Exercices d'entraînement complémentaires (les exercices de TD2 et du TP5 sont ajoutés automatiquement depuis les séances).
const exos = [
  { id: "e1", titre: "Lire une complexité dans des mesures", enonce: r`<p>On mesure une fonction : n = 10³ → 0,02 s ; 10⁴ → 0,2 s ; 10⁵ → 2,1 s ; 10⁶ → 21 s. Quelle complexité ? Estime le temps pour n = 10⁹.</p>`, indice: "Regarde le facteur à chaque ×10.", corrige: r`<p>Le temps est multiplié par environ <b>10</b> à chaque fois que n l'est : complexité <b>O(n)</b>. De 10⁶ à 10⁹ : ×1000, donc environ 21 000 s ≈ 5 h 50.</p>` },
  { id: "e2", titre: "Compter les opérations", enonce: r`<p>Donne la complexité (et le nombre exact de tours du corps) :<pre><code>def f(n):
    total = 0
    for i in range(n):
        for j in range(n):
            for k in range(10):
                total += 1
    return total</code></pre></p>`, indice: "Multiplie les nombres de tours des boucles imbriquées.", corrige: r`<p>\(n\times n\times10=10n^2\) tours : <b>O(n²)</b> (le facteur 10 constant disparaît).</p>` },
  { id: "e3", titre: "Dichotomie : combien de tours ?", enonce: r`<p>Combien de tours de boucle au plus pour <code>racine_entiere_2(n)</code> avec n = 10⁶ ? Compare avec le balayage.</p>`, indice: "La zone [a, b[ a pour longueur n+1 et est divisée par 2 à chaque tour jusqu'à 1.", corrige: r`<p>Il faut environ \(\log_2(10^6+1)\approx19{,}9\), donc <b>au plus 20 tours</b>. Le balayage fait environ \(\sqrt{10^6}=1000\) tours : 50 fois plus.</p>` },
  { id: "e4", titre: "Exponentiation rapide à la main", enonce: r`<p>Déroule <code>puissance_B(2, 13)</code> : valeurs de <code>p</code>, <code>x</code>, <code>r</code> à chaque tour. Combien de tours ?</p>`, indice: "13 = 1101 en binaire.", corrige: r`<table class="tbl"><tr><th>tour</th><th>p (début)</th><th>p%2</th><th>r après</th><th>p après</th><th>x après</th></tr>
<tr><td>1</td><td>13</td><td>1</td><td>2</td><td>6</td><td>4</td></tr><tr><td>2</td><td>6</td><td>0</td><td>2</td><td>3</td><td>16</td></tr><tr><td>3</td><td>3</td><td>1</td><td>32</td><td>1</td><td>256</td></tr><tr><td>4</td><td>1</td><td>1</td><td>8192</td><td>0</td><td>65536</td></tr></table><p>Résultat \(2^{13}=8192\) ✓ en <b>4 tours</b> (au lieu de 13).</p>` },
];

export default {
  id: "algo1-4",
  duree: "environ 55 min de lecture",
  objectifs: [
    "Définir la complexité en temps et mesurer un temps d'exécution proprement.",
    "Reconnaître O(1), O(log n), O(n), O(n²) d'après le comportement du temps quand n est multiplié par 10.",
    "Calculer la complexité d'une fonction en comptant ses tours de boucle.",
    "Comparer balayage et dichotomie, puissance naïve et exponentiation rapide.",
    "Passer d'un double parcours O(n²) à un seul parcours O(n) avec un état mis à jour.",
  ],
  savoirFaire: [
    "Savoir écrire des boucles for/while, des fonctions et des parcours de tableau (cours 1 à 3).",
    "Savoir ce qu'est une puissance, un logarithme en base 2 (\\(\\log_2 n\\) = nombre de fois qu'on peut diviser n par 2).",
    "Savoir additionner 1 + 2 + … + n et manipuler des ordres de grandeur (10⁵, 10⁶…).",
    "Savoir lire un tableau de mesures et calculer un rapport (facteur).",
  ],
  cours, controles, exemple, exos,
};
