// Corrigés des évaluations blanches d'Algo 1 (même ordre que ../algo1.js).
const r = String.raw;

const c1 = r`
<h3>Exercice 1</h3>
<p><b>1.</b></p>
<pre><code>def indice_du_max(t):
    """t : list[int] ; renvoie int
    Pré  : len(t) > 0
    Post : 0 <= res < len(t) et pour tout i, t[i] <= t[res]
           et pour tout i < res, t[i] < t[res]  (première occurrence)"""</code></pre>
<p>Sans pré-condition, le cas du tableau vide n'a pas de réponse (pas de maximum, pas d'indice valide) : la pré-condition définit l'ensemble des appels pour lesquels le développeur s'engage.</p>
<p><b>2.</b></p>
<pre><code>def verifie_pre_condition(t):
    return len(t) > 0

def verifie_post_condition(t, resultat):
    ok = 0 <= resultat and resultat < len(t)
    if ok:
        for i in range(len(t)):
            if t[i] > t[resultat]:
                ok = False
        for i in range(resultat):
            if t[i] == t[resultat]:
                ok = False
    return ok</code></pre>
<p><b>3.</b> Pré-condition trop <b>faible</b> (elle accepte trop de cas, ex. tableau vide) : le <b>développeur</b> est pénalisé, il doit traiter des cas impossibles. Post-condition trop <b>faible</b> : l'<b>appelant</b> est pénalisé, il ne peut pas compter sur le résultat. Exemple : si la post-condition est seulement « <code>0 &lt;= res &lt; len(t)</code> », renvoyer <code>0</code> est « correct » mais inutile.</p>
<p><b>4.</b></p>
<pre><code>def indice_du_max(t):
    imax = 0
    for i in range(1, len(t)):
        if t[i] > t[imax]:      # strict : on garde la première occurrence
            imax = i
    return imax</code></pre>

<h3>Exercice 2</h3>
<p><b>1.</b> Boîte noire (valeurs limites de chaque intervalle) : <code>0</code> → refus ; <code>9.99</code> → refus ; <code>10</code> → passable ; <code>11.99</code> → passable ; <code>12</code> → AB ; <code>13.99</code> → AB ; <code>14</code> → B ; <code>15.99</code> → B ; <code>16</code> → TB ; <code>20</code> → TB. Chaque borne est testée des deux côtés car les erreurs classiques sont <code>&gt;</code> au lieu de <code>&gt;=</code>.</p>
<p><b>2.</b> Boîte blanche : un test par branche (une valeur par <code>return</code>) : <code>18</code> (TB), <code>15</code> (B), <code>13</code> (AB), <code>11</code> (passable), <code>5</code> (refus). Ici le code suit l'énoncé et le jeu boîte noire fait déjà mieux (il teste les bornes) ; la boîte blanche garantit seulement que chaque ligne est exécutée. <code>note_mention(25)</code> renvoie <code>"TB"</code> sans erreur : la pré-condition (note ≤ 20) est violée, c'est hors contrat, et le code ne le détecte pas.</p>
<p><b>3.</b></p>
<pre><code>def test_note_mention():
    assert note_mention(0) == "refus"
    assert note_mention(9.99) == "refus"
    assert note_mention(10) == "passable"
    assert note_mention(12) == "AB"
    assert note_mention(14) == "B"
    assert note_mention(16) == "TB"
    assert note_mention(20) == "TB"</code></pre>
<p>Les paramètres sont des constantes (pas de variable aléatoire ni de lecture) et la fonction de test ne contient pas de <code>return</code> compliqué. Un test ne prouve pas l'absence de bug : il ne vérifie que les cas essayés (on ne peut pas tester toutes les entrées).</p>

<h3>Exercice 3</h3>
<p><b>1.</b></p>
<pre><code>def somme_glissante(t, k):
    n = len(t) - k + 1
    res = [0] * n
    for i in range(n):
        s = 0
        for j in range(k):
            s = s + t[i + j]
        res[i] = s
    return res</code></pre>
<p>(Complexité \(O(nk)\) ; on peut passer à \(O(n)\) en faisant glisser la somme.)</p>
<p><b>2.</b></p>
<pre><code>def decale_a_gauche(t):
    premier = t[0]
    for i in range(len(t) - 1):
        t[i] = t[i + 1]
    t[len(t) - 1] = premier</code></pre>
<p><b>3.</b></p>
<pre><code>def est_symetrique(m):
    n = len(m)
    sym = True
    for i in range(n):
        for j in range(i + 1, n):
            if m[i][j] != m[j][i]:
                sym = False
    return sym

def creer_identite(n):
    m = [None] * n
    for i in range(n):
        m[i] = [0] * n
        m[i][i] = 1
    return m</code></pre>
<p>Piège : <code>[[0]*n]*n</code> crée <b>une seule</b> ligne répétée \(n\) fois (<b>alias</b>) : modifier <code>m[0][0]</code> modifie la première case de toutes les lignes.</p>

<h3>Exercice 4</h3>
<p><b>1.</b> La boucle <code>while</code> double <code>i</code> : \(i=1,2,4,\dots\) tant que \(i<n\), soit \(\lceil\log_2n\rceil\) tours ; la boucle <code>for</code> fait \(n\) tours à chacun. <code>c = c + 1</code> est exécuté \(n\lceil\log_2n\rceil\) fois : complexité \(O(n\log n)\).</p>
<p><b>2.</b> <code>g</code> est en \(O(n^2)\) au pire (deux boucles imbriquées, aucune somme ne convient). Pour un tableau trié :</p>
<pre><code>def g2(t, x):
    i = 0
    j = len(t) - 1
    while i <= j:
        s = t[i] + t[j]
        if s == x:
            return True
        elif s < x:
            i = i + 1       # il faut une somme plus grande
        else:
            j = j - 1       # il faut une somme plus petite
    return False</code></pre>
<p>Chaque tour avance \(i\) ou recule \(j\) : au plus \(n\) tours, \(O(n)\).</p>
<p><b>3.</b> Nombre d'opérations \(\approx n\log_2n\). Pour \(n=10^3\) : \(\approx10^4\) opérations pour 2 s. Pour \(n=10^4\) : \(\approx1{,}33\times10^5\), soit \(\times13\) : \(\approx27\) s. Pour \(n=10^6\) : \(\approx2\times10^7\), soit \(\times2000\) : \(\approx4000\) s (environ 1 h 10).</p>
<p><b>4.</b> Balayage : jusqu'à \(10^6\) étapes. Dichotomie : \(\lceil\log_2 10^6\rceil=20\) étapes.</p>`;

const c2 = r`
<h3>Exercice 1</h3>
<p><b>1.</b></p>
<pre><code>def ecart(a, b):
    """a, b : int ; renvoie int
    Pré  : aucune
    Post : res >= 0 et (res == a - b ou res == b - a)"""
    if a > b:
        return a - b
    return b - a

a = int(input())
b = int(input())
print(ecart(a, b))</code></pre>
<p>La fonction ne lit ni n'affiche : on peut l'appeler avec des valeurs choisies et comparer le résultat, ce qui est impossible si elle appelle <code>input</code>.</p>
<p><b>2.</b> Boîte noire : \((3,5)\to2\), \((5,3)\to2\) (ordre), \((4,4)\to0\), \((-2,3)\to5\) (signes), \((0,0)\to0\).</p>
<pre><code>def test_ecart():
    assert ecart(3, 5) == 2
    assert ecart(5, 3) == 2
    assert ecart(4, 4) == 0
    assert ecart(-2, 3) == 5</code></pre>
<p><b>3.</b> Pièges : <code>assert</code> est <b>supprimé</b> si Python est lancé avec <code>-O</code> (ne jamais l'utiliser pour contrôler des entrées d'un utilisateur) ; comparer des flottants avec <code>==</code> est dangereux (<code>0.1+0.2 == 0.3</code> est faux : utiliser une tolérance) ; la valeur attendue doit être écrite <b>en dur</b>, pas recalculée avec la même formule que la fonction (sinon le test ne détecte rien) ; <code>assert</code> sur un tuple <code>assert (cond, "msg")</code> est toujours vrai.</p>

<h3>Exercice 2</h3>
<p><b>1.</b> <code>racine_entiere(n : int) -> int</code>. Pré : \(n\ge0\). Post : <code>r &gt;= 0 and r*r &lt;= n and (r+1)*(r+1) &gt; n</code> (le « plus grand » s'exprime par : le suivant est trop grand).</p>
<p><b>2.</b></p>
<pre><code>def verifie_post_condition(n, r):
    return r >= 0 and r * r <= n and (r + 1) * (r + 1) > n

def racine_entiere(n):
    r = 0
    while (r + 1) * (r + 1) <= n:
        r = r + 1
    return r</code></pre>
<p>Nombre de tours : \(\lfloor\sqrt n\rfloor\), donc \(O(\sqrt n)\).</p>
<p><b>3.</b> Avec la pré-condition \(n\ge0\) dans le contrat, l'appel avec \(n<0\) est la faute de l'<b>appelant</b>. Si la pré-condition est supprimée (la fonction doit alors traiter tous les \(n\)), la boucle infinie est la faute du <b>développeur</b>. Avec la post-condition « <code>r*r &lt;= n</code> » seule (trop faible), \(r=0\) convient toujours : l'appelant perd la garantie du « plus grand ».</p>

<h3>Exercice 3</h3>
<p><b>1.</b></p>
<pre><code>def etendue(t):
    """Pré : len(t) > 0"""
    mini = t[0]
    maxi = t[0]
    for i in range(1, len(t)):
        if t[i] < mini:
            mini = t[i]
        if t[i] > maxi:
            maxi = t[i]
    return maxi - mini</code></pre>
<p><b>2.</b></p>
<pre><code>def fusion(t1, t2):
    n1 = len(t1)
    n2 = len(t2)
    res = [0] * (n1 + n2)
    i = 0
    j = 0
    k = 0
    while i < n1 and j < n2:
        if t1[i] <= t2[j]:
            res[k] = t1[i]
            i = i + 1
        else:
            res[k] = t2[j]
            j = j + 1
        k = k + 1
    while i < n1:
        res[k] = t1[i]
        i = i + 1
        k = k + 1
    while j < n2:
        res[k] = t2[j]
        j = j + 1
        k = k + 1
    return res</code></pre>
<p><b>3.</b></p>
<pre><code>def recherche_dicho(t, x):
    g = 0
    d = len(t) - 1
    while g <= d:
        m = (g + d) // 2
        if t[m] == x:
            return m
        elif t[m] < x:
            g = m + 1
        else:
            d = m - 1
    return -1</code></pre>
<p>Invariant : si <code>x</code> est dans <code>t</code>, son indice est entre <code>g</code> et <code>d</code> inclus. L'intervalle est divisé par 2 à chaque tour : \(O(\log n)\).</p>

<h3>Exercice 4</h3>
<p><b>1.</b></p>
<pre><code>def transposee(m):
    p = len(m)
    q = len(m[0])
    res = [None] * q
    for j in range(q):
        res[j] = [0] * p
        for i in range(p):
            res[j][i] = m[i][j]
    return res</code></pre>
<p><b>2.</b></p>
<pre><code>def somme_voisins(m, i, j):
    s = 0
    for di in range(-1, 2):
        for dj in range(-1, 2):
            if di != 0 or dj != 0:
                ii = i + di
                jj = j + dj
                if 0 <= ii and ii < len(m) and 0 <= jj and jj < len(m[0]):
                    s = s + m[ii][jj]
    return s</code></pre>
<p><b>3.</b></p>
<pre><code>def somme_diagonales(m):
    n = len(m)
    s = 0
    for i in range(n):
        s = s + m[i][i] + m[i][n - 1 - i]
    if n % 2 == 1:
        s = s - m[n // 2][n // 2]    # le centre a été compté deux fois
    return s</code></pre>
<p>Un seul parcours de \(n\) lignes : \(O(n)\) (le tableau a \(n^2\) cases mais on n'en lit que \(2n\)).</p>`;

const c3 = r`
<h3>Exercice 1</h3>
<p><b>1.</b> <code>trie(t : list[int]) -> list[int]</code>. Pré : aucune (le tableau vide est permis). Post : (i) <code>res</code> est <b>trié</b> : <code>res[i] &lt;= res[i+1]</code> pour tout \(i\) ; (ii) <code>res</code> contient <b>exactement les mêmes éléments</b> que <code>t</code>, avec les mêmes multiplicités (propriété la plus oubliée : sans elle, renvoyer <code>[0]*len(t)</code> serait « correct »).</p>
<p><b>2.</b></p>
<pre><code>def est_trie(t):
    ok = True
    for i in range(len(t) - 1):
        if t[i] > t[i + 1]:
            ok = False
    return ok

def meme_elements(t1, t2):
    if len(t1) != len(t2):
        return False
    utilise = [False] * len(t2)
    ok = True
    for i in range(len(t1)):
        trouve = False
        for j in range(len(t2)):
            if not trouve and not utilise[j] and t2[j] == t1[i]:
                utilise[j] = True
                trouve = True
        if not trouve:
            ok = False
    return ok

def verifie_post_condition(t, resultat):
    return est_trie(resultat) and meme_elements(t, resultat)</code></pre>
<p><b>3.</b></p>
<pre><code>def test_trie():
    assert trie([]) == []
    assert trie([5]) == [5]
    assert trie([3, 1, 2]) == [1, 2, 3]
    assert trie([2, 2, 1]) == [1, 2, 2]</code></pre>
<p>Le tableau vide et les doublons sont des cas limites typiques de bugs (accès à <code>t[0]</code>, suppression des doublons, mauvaise gestion de l'égalité).</p>

<h3>Exercice 2</h3>
<p><b>1.</b> <code>(0,False)</code>, <code>(5,False)</code> → gratuit ; <code>(6,False)</code>, <code>(25,False)</code> → reduit ; <code>(26,False)</code> → plein ; <code>(26,True)</code>, <code>(29,True)</code> → reduit ; <code>(30,True)</code> → plein ; <code>(40,False)</code> → plein. On teste les bornes des deux côtés (5/6, 25/26, 29/30) et l'effet de <code>etudiant</code> au-dessus et en dessous de chaque borne.</p>
<p><b>2.</b> Il y a 4 chemins : gratuit ; reduit par <code>age &lt; 26</code> ; reduit par <code>etudiant et age &lt; 30</code> ; plein. Pour exécuter chaque ligne, 3 tests suffisent (ex. <code>(3,F)</code>, <code>(20,F)</code>, <code>(40,F)</code>). Pour couvrir chaque branche de la condition composée : <code>(20,F)</code> (premier terme vrai), <code>(27,True)</code> (premier faux, deuxième vrai), <code>(27,False)</code> et <code>(35,True)</code> (les deux faux, chacun pour une raison différente).</p>
<p><b>3.</b> Remplacer <code>age &lt; 30</code> par <code>age &lt; 31</code> : le test boîte noire <code>(30,True)</code> renvoie reduit au lieu de plein (bug détecté), alors que le jeu boîte blanche minimal <code>(27,True)</code> passe toujours.</p>

<h3>Exercice 3</h3>
<p><b>1.</b> Version \(O(n^2)\) (cas pire : tout le tableau est constant) :</p>
<pre><code>def plus_longue_serie(t):
    meilleur = 1
    for i in range(len(t)):
        longueur = 1
        j = i + 1
        while j < len(t) and t[j] == t[i]:
            longueur = longueur + 1
            j = j + 1
        if longueur > meilleur:
            meilleur = longueur
    return meilleur</code></pre>
<p>Version \(O(n)\) (pré : <code>len(t) &gt; 0</code>) :</p>
<pre><code>def plus_longue_serie(t):
    meilleur = 1
    courant = 1
    for i in range(1, len(t)):
        if t[i] == t[i - 1]:
            courant = courant + 1
        else:
            courant = 1
        if courant > meilleur:
            meilleur = courant
    return meilleur</code></pre>
<p><b>2.</b> Naïf, \(O(nk)\) : pour chaque \(i\) de \(0\) à \(n-k\), recalculer \(t[i]+\dots+t[i+k-1]\) et garder le maximum. Fenêtre glissante, \(O(n)\) :</p>
<pre><code>def somme_max_k(t, k):
    s = 0
    for i in range(k):
        s = s + t[i]
    meilleur = s
    for i in range(k, len(t)):
        s = s + t[i] - t[i - k]     # entre i, sort i-k
        if s > meilleur:
            meilleur = s
    return meilleur</code></pre>
<p><b>3.</b> Trié :</p>
<pre><code>def a_doublon(t):
    for i in range(len(t) - 1):
        if t[i] == t[i + 1]:
            return True
    return False</code></pre>
<p>Valeurs dans \([0,99]\) (non trié) :</p>
<pre><code>def a_doublon(t):
    vu = [False] * 100
    for i in range(len(t)):
        if vu[t[i]]:
            return True
        vu[t[i]] = True
    return False</code></pre>
<p>Dans les deux cas un seul parcours : \(O(n)\) (le second consomme de la mémoire pour gagner du temps).</p>

<h3>Exercice 4</h3>
<p><b>1.</b></p>
<pre><code>def puissance(x, n):
    r = 1
    for i in range(n):
        r = r * x
    return r</code></pre>
<p>\(n\) multiplications.</p>
<p><b>2.</b></p>
<pre><code>def puissance_rapide(x, n):
    if n == 0:
        return 1
    elif n % 2 == 0:
        y = puissance_rapide(x, n // 2)
        return y * y
    else:
        return x * puissance_rapide(x, n - 1)</code></pre>
<p>Pour \(x^{13}\) : \(x^{13}=x\cdot x^{12}\), \(x^{12}=(x^6)^2\), \(x^6=(x^3)^2\), \(x^3=x\cdot x^2\), \(x^2=(x^1)^2\), \(x^1=x\cdot x^0\) : <b>6 multiplications</b> (au lieu de 13).</p>
<p><b>3.</b> Naïve : \(O(n)\). Rapide : \(O(\log n)\) (au plus deux multiplications par bit de \(n\)). Pour \(n=2^{20}\approx10^6\) : naïve \(\approx1\,048\,576\) multiplications ; rapide \(21\) (20 élévations au carré et la dernière multiplication par \(x\)).</p>
<p><b>4.</b> \(\times10\) sur \(n\) donne \(\times10\) sur le temps : \(O(n)\). Temps \(\times100\) quand \(n\times10\) : \(O(n^2)\). Temps qui n'augmente que de 0,01 s à chaque fois : \(O(\log n)\).</p>`;

export default [c1, c2, c3];
