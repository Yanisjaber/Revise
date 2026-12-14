// Évaluations blanches d'Algo 1 (Python) : conventions, spécifications, tests, tableaux/matrices, complexité (3 sujets, 1h30, sans correction). Barème sur 20.
const r = String.raw;
const PDF = (n) => `src/features/partiel/evals/pdf/algo1-eval-${n}.pdf`;
const entete = r`<div class="note"><b>Consignes. </b>Durée : <b>1h30</b>. Aucun document. Le code est écrit en <b>Python</b>, dans le respect des conventions de l'UE (noms explicites, spécification en commentaire, fonctions courtes, séparation entrées-sorties / traitement). Dans les tableaux, on n'utilise <b>que</b> : création, longueur, lecture, écriture (<b>pas</b> d'<code>append</code>, <code>insert</code>, <code>pop</code>, ni de découpage). Barème sur 20 (indicatif).</div>`;

const eval1 = {
  titre: "Spécifier, tester, parcourir un tableau, compter les tours",
  pdf: PDF(1),
  html: entete + r`
<h3>Exercice 1 — Spécification et contrat (5 points)</h3>
<p>On veut une fonction <code>indice_du_max(t)</code> qui renvoie l'indice de la <b>première</b> case contenant la valeur maximale du tableau d'entiers <code>t</code>.</p>
<p><b>1.</b> (1,5 pt) Écrire sa spécification complète : types des paramètres et du résultat, pré-condition, post-condition (sous forme d'expressions booléennes). Pourquoi faut-il une pré-condition ?</p>
<p><b>2.</b> (1,5 pt) Compléter les fonctions <code>verifie_pre_condition(t)</code> et <code>verifie_post_condition(t, resultat)</code> (la seconde doit vérifier que le résultat est un indice valide, que la case contient un maximum et qu'aucune case plus à gauche ne contient une valeur égale).</p>
<p><b>3.</b> (1 pt) Une pré-condition trop <b>faible</b> et une post-condition trop <b>faible</b> : dans chaque cas, qui est pénalisé (l'appelant ou le développeur) ? Donner un exemple pour la post-condition de <code>indice_du_max</code>.</p>
<p><b>4.</b> (1 pt) Écrire l'implémentation de <code>indice_du_max</code>.</p>

<h3>Exercice 2 — Jeux de tests (4 points)</h3>
<pre><code>def note_mention(note):
    """note : float entre 0 et 20 inclus. Renvoie 'AB', 'B', 'TB' ou 'passable'
    selon : [10,12[ passable ; [12,14[ AB ; [14,16[ B ; [16,20] TB ; sinon 'refus'."""
    if note >= 16:
        return "TB"
    elif note >= 14:
        return "B"
    elif note >= 12:
        return "AB"
    elif note >= 10:
        return "passable"
    return "refus"</code></pre>
<p><b>1.</b> (2 pts) Proposer un jeu de tests <b>boîte noire</b> (d'après l'énoncé), en justifiant chaque cas (valeurs limites comprises).</p>
<p><b>2.</b> (1 pt) Proposer un jeu de tests <b>boîte blanche</b> (d'après le code). Que révèle-t-il de plus (ou de moins) que la boîte noire ici ? Que se passe-t-il pour <code>note_mention(25)</code> ?</p>
<p><b>3.</b> (1 pt) Écrire la fonction <code>test_note_mention()</code> avec <code>assert</code> (deux règles : paramètres constants, un seul <code>return</code>), et dire pourquoi un test ne peut pas prouver l'absence de bug.</p>

<h3>Exercice 3 — Tableaux et matrices (6 points)</h3>
<p><b>1.</b> (2 pts) Écrire <code>somme_glissante(t, k)</code> qui renvoie un nouveau tableau dont la case <code>i</code> vaut la somme de <code>t[i], ..., t[i+k-1]</code> (longueur <code>len(t)-k+1</code>, pré-condition <code>0 &lt; k &lt;= len(t)</code>). Le tableau résultat doit être créé avec sa taille finale.</p>
<p><b>2.</b> (2 pts) Écrire <code>decale_a_gauche(t)</code> qui décale tous les éléments d'une case vers la gauche, <b>en place</b>, la première valeur passant en dernière position (rotation).</p>
<p><b>3.</b> (2 pts) Pour une matrice <code>m</code> carrée \(n\times n\) (liste de listes), écrire <code>est_symetrique(m)</code> (renvoie un booléen) et <code>creer_identite(n)</code> sans créer d'alias entre lignes. Expliquer le piège de <code>[[0]*n]*n</code>.</p>

<h3>Exercice 4 — Complexité (5 points)</h3>
<pre><code>def f(n):
    c = 0
    i = 1
    while i < n:
        for j in range(n):
            c = c + 1
        i = i * 2
    return c

def g(t, x):
    for i in range(len(t)):
        for j in range(len(t)):
            if t[i] + t[j] == x:
                return True
    return False</code></pre>
<p><b>1.</b> (1,5 pt) Combien de fois <code>c = c + 1</code> est-il exécuté dans <code>f(n)</code> ? En déduire la complexité.</p>
<p><b>2.</b> (1 pt) Donner la complexité de <code>g</code> dans le pire cas. Pour un tableau <b>trié</b>, écrire <code>g2(t, x)</code> en \(O(n)\) avec deux indices (un balayage, un état mis à jour).</p>
<p><b>3.</b> (1,5 pt) Le temps de <code>f</code> vaut 2 s pour \(n=1000\). Estimer (justifier) le temps pour \(n=10\,000\) puis pour \(n=1\,000\,000\), à un facteur près.</p>
<p><b>4.</b> (1 pt) Comparer une recherche par balayage et par dichotomie dans un tableau trié de 1 million de cases : nombre d'étapes dans le pire cas ?</p>`,
};

const eval2 = {
  titre: "Spécification, fonctions testables, recherches et matrices",
  pdf: PDF(2),
  html: entete + r`
<h3>Exercice 1 — Entrées-sorties et traitement (4 points)</h3>
<p>Voici un programme (mal écrit) :</p>
<pre><code>a = int(input())
b = int(input())
if a > b:
    print(a - b)
else:
    print(b - a)</code></pre>
<p><b>1.</b> (2 pts) Réécrire le programme selon les conventions de l'UE : une fonction <code>ecart(a, b)</code> avec sa spécification, qui ne fait <b>ni <code>input</code> ni <code>print</code></b>, puis un petit programme principal qui lit et affiche. Pourquoi cette séparation permet-elle de tester ?</p>
<p><b>2.</b> (1 pt) Donner un jeu de tests boîte noire pour <code>ecart</code> et écrire <code>test_ecart()</code> avec <code>assert</code>.</p>
<p><b>3.</b> (1 pt) Une fonction de test peut contenir <code>assert resultat == 3</code> avec <code>resultat</code> calculé par la fonction à tester. Quel piège (<code>assert</code> désactivé, <code>python -O</code>, test sur un flottant) faut-il connaître ?</p>

<h3>Exercice 2 — Contrat (4 points)</h3>
<p>On spécifie <code>racine_entiere(n)</code> : renvoie le plus grand entier <code>r</code> tel que <code>r*r &lt;= n</code>.</p>
<p><b>1.</b> (1,5 pt) Types, pré-condition, post-condition (expression booléenne exprimant le « plus grand »).</p>
<p><b>2.</b> (1,5 pt) Écrire <code>verifie_post_condition(n, r)</code> et une implémentation en \(O(\sqrt n)\).</p>
<p><b>3.</b> (1 pt) Si on supprime la pré-condition \(n\ge0\) mais que la fonction boucle indéfiniment pour \(n<0\), qui est en faute ? Et si la post-condition devient « <code>r*r &lt;= n</code> » seulement, que perd-on ?</p>

<h3>Exercice 3 — Tableaux (6 points)</h3>
<p><b>1.</b> (2 pts) Écrire <code>etendue(t)</code> qui renvoie <code>max(t) - min(t)</code> <b>en un seul parcours</b> (sans <code>max</code>, <code>min</code>, ni tri). Spécifier la pré-condition.</p>
<p><b>2.</b> (2 pts) Écrire <code>fusion(t1, t2)</code> qui prend deux tableaux <b>triés</b> croissants et renvoie le tableau trié contenant tous les éléments (longueur <code>len(t1)+len(t2)</code>, un seul parcours).</p>
<p><b>3.</b> (2 pts) Écrire <code>recherche_dicho(t, x)</code> (tableau trié, renvoie un indice de <code>x</code> ou <code>-1</code>). Donner son invariant de boucle en une phrase et sa complexité.</p>

<h3>Exercice 4 — Matrices (6 points)</h3>
<p><b>1.</b> (2 pts) Écrire <code>transposee(m)</code> pour une matrice \(p\times q\) (liste de \(p\) listes de \(q\) éléments), qui renvoie une nouvelle matrice \(q\times p\) sans alias.</p>
<p><b>2.</b> (2 pts) Écrire <code>somme_voisins(m, i, j)</code> qui renvoie la somme des (au plus 8) voisins de la case <code>(i, j)</code>, en <b>testant que chaque voisin existe</b>.</p>
<p><b>3.</b> (2 pts) Écrire <code>somme_diagonales(m)</code> (matrice carrée) : somme des deux diagonales, sans compter deux fois le centre quand \(n\) est impair. Complexité ?</p>`,
};

const eval3 = {
  titre: "Du double parcours au parcours unique, tests de propriété",
  pdf: PDF(3),
  html: entete + r`
<h3>Exercice 1 — Tests de propriété (4 points)</h3>
<p>Soit <code>trie(t)</code> qui renvoie un nouveau tableau contenant les éléments de <code>t</code> triés par ordre croissant.</p>
<p><b>1.</b> (1,5 pt) Écrire la spécification de <code>trie</code> (pré, post). Quelles propriétés la post-condition doit-elle exprimer ? (Deux au moins, dont la plus oubliée.)</p>
<p><b>2.</b> (1,5 pt) Écrire <code>verifie_post_condition(t, resultat)</code> avec une fonction auxiliaire <code>est_trie(t)</code> et une fonction <code>meme_elements(t1, t2)</code> (comparaison sans modifier les tableaux, sans <code>sorted</code>).</p>
<p><b>3.</b> (1 pt) Écrire <code>test_trie()</code> en respectant les règles du cours. Pourquoi tester <code>trie([])</code> et un tableau avec doublons ?</p>

<h3>Exercice 2 — Boîte noire / boîte blanche (4 points)</h3>
<pre><code>def classe(age, etudiant):
    """age : int >= 0, etudiant : bool. Renvoie le tarif : 'gratuit' si age < 6,
    'reduit' si 6 <= age < 26 ou si etudiant et age < 30, 'plein' sinon."""
    if age < 6:
        return "gratuit"
    if age < 26 or (etudiant and age < 30):
        return "reduit"
    return "plein"</code></pre>
<p><b>1.</b> (2 pts) Jeu de tests boîte noire justifié (valeurs limites 5/6, 25/26, 29/30, avec et sans <code>etudiant</code>).</p>
<p><b>2.</b> (1 pt) Combien de chemins distincts dans le code ? Quels tests minimum pour exécuter chaque ligne ? Pour couvrir chaque branche de la condition composée ?</p>
<p><b>3.</b> (1 pt) Modifier une seule ligne pour introduire un bug que votre jeu de tests boîte noire détecte et que votre jeu boîte blanche minimal pourrait manquer.</p>

<h3>Exercice 3 — Un état mis à jour au lieu d'un double parcours (6 points)</h3>
<p><b>1.</b> (2 pts) <code>plus_longue_serie(t)</code> : longueur de la plus longue suite de cases consécutives égales. Version naïve en \(O(n^2)\) puis version \(O(n)\) avec un compteur courant.</p>
<p><b>2.</b> (2 pts) <code>somme_max_k(t, k)</code> : plus grande somme de \(k\) cases consécutives. Version naïve (recalculer chaque somme) puis version \(O(n)\) en faisant « glisser » la fenêtre (retirer l'élément sortant, ajouter l'entrant). Complexités ?</p>
<p><b>3.</b> (2 pts) <code>a_doublon(t)</code> pour un tableau <b>trié</b> : version \(O(n)\). Pour un tableau <b>non trié</b> de nombres entre 0 et 99, version \(O(n)\) avec un tableau de 100 booléens.</p>

<h3>Exercice 4 — Puissance et complexité (6 points)</h3>
<p><b>1.</b> (1 pt) Écrire <code>puissance(x, n)</code> naïve (boucle) et donner son nombre de multiplications.</p>
<p><b>2.</b> (2 pts) Écrire <code>puissance_rapide(x, n)</code> par exponentiation rapide (si \(n\) pair : \((x^{n/2})^2\), sinon \(x\cdot x^{n-1}\)), en version itérative ou récursive. Dérouler pour \(x^{13}\) et donner le nombre de multiplications.</p>
<p><b>3.</b> (1 pt) Donner la complexité en nombre de multiplications de chacune (en fonction de \(n\)). Calculer pour \(n=2^{20}\) les deux nombres de multiplications environ.</p>
<p><b>4.</b> (2 pts) Un programme met 0,01 s pour \(n=10^3\), 0,1 s pour \(n=10^4\), 1 s pour \(n=10^5\). Quelle est sa complexité probable ? Et s'il met 0,01 s, 1 s, 100 s ? Et 0,01 s, 0,02 s, 0,03 s ?</p>`,
};

export default [eval1, eval2, eval3];
