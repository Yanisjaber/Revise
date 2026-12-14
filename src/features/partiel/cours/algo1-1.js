// Cours « Habitudes d'écriture et tests unitaires » (Algo 1, cours 1). Sources (jamais modifiées) : algo1 cm-1, td-1 (tests), tp-1.
import { rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/algo1-1.js";
const r = String.raw;

// Liste dessinée en cases, avec les indices i et j qui se rapprochent (balayage de est_palindrome).
function cases(valeurs, i, j, titre) {
  const w = 46, x0 = 20, h = 108;
  let s = `<svg viewBox="0 0 ${x0 * 2 + valeurs.length * w} ${h}" style="width:100%;max-width:${x0 * 2 + valeurs.length * w}px" role="img" aria-label="${titre}"><text x="${x0}" y="14" font-size="12" font-weight="700" fill="var(--acc)">${titre}</text>`;
  valeurs.forEach((v, k) => {
    const fill = k === i || k === j ? "rgba(96,165,250,.35)" : "var(--surface2,#161e2e)";
    s += `<rect x="${x0 + k * w}" y="30" width="${w - 4}" height="36" rx="6" fill="${fill}" stroke="var(--line)"/><text x="${x0 + k * w + (w - 4) / 2}" y="54" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">${v}</text><text x="${x0 + k * w + (w - 4) / 2}" y="82" text-anchor="middle" font-size="11" fill="var(--muted)">${k}</text>`;
  });
  const cx = (k) => x0 + k * w + (w - 4) / 2;
  s += `<text x="${cx(i)}" y="100" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok)">i ↑</text>`;
  if (j !== i) s += `<text x="${cx(j)}" y="100" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ko,#c0392b)">j ↑</text>`;
  return s + "</svg>";
}

// Chaîne « entrées → traitement → sorties » : seul le milieu est testable.
const pipeline = `<svg viewBox="0 0 520 110" style="width:100%;max-width:560px" role="img" aria-label="Décomposition entrées traitement sorties">
<rect x="6" y="26" width="140" height="50" rx="8" fill="var(--surface2,#161e2e)" stroke="var(--line)"/><text x="76" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">saisie_des_valeurs</text><text x="76" y="64" text-anchor="middle" font-size="11" fill="var(--muted)">input() : non testable</text>
<rect x="190" y="18" width="140" height="66" rx="8" fill="rgba(96,165,250,.28)" stroke="var(--acc)" stroke-width="2"/><text x="260" y="44" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">traitement</text><text x="260" y="60" text-anchor="middle" font-size="11" fill="currentColor">paramètres → retour</text><text x="260" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok)">testable unitairement</text>
<rect x="374" y="26" width="140" height="50" rx="8" fill="var(--surface2,#161e2e)" stroke="var(--line)"/><text x="444" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">affichage</text><text x="444" y="64" text-anchor="middle" font-size="11" fill="var(--muted)">print() : non testable</text>
<path d="M148 51h40M332 51h40" stroke="var(--acc)" stroke-width="2" fill="none"/><path d="M188 51l-8-5v10zM372 51l-8-5v10z" fill="var(--acc)"/></svg>`;

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Écrire un programme qui marche ne suffit pas : il faut qu'on puisse le <b>relire</b> et le <b>modifier</b> sans le casser. Ce cours t'apprend deux choses qui n'en font qu'une : <b>(1) écrire proprement</b> (nommer, commenter, décomposer en fonctions, factoriser) et <b>(2) tester</b> ses fonctions avec des <b>jeux de tests</b> et l'instruction <code>assert</code>. La décomposition en fonctions est le pont entre les deux : on ne peut tester que ce qu'on a isolé dans une fonction.</div>

<h3>Partie I — Habitudes d'écriture</h3>
<h4>1. Pourquoi « bien écrire » (le <i>clean code</i>) ?</h4>
<div class="def"><span class="bt">Définition · Clean code</span>Construire des logiciels en <b>minimisant le coût du changement</b> (le besoin évolue, l'équipe change…) et en <b>maximisant la capacité à répondre au changement</b>.</div>
<p>La raison est <b>économique, pas esthétique</b> : un programme est <b>modifié bien plus souvent qu'il n'est écrit</b>, et chaque modification coûte d'autant plus cher que le code est difficile à comprendre.</p>
<table class="tbl">
<tr><th>Piste</th><th>Ce qu'elle demande</th></tr>
<tr><td><b>Nommer</b></td><td>des noms de variables et de fonctions qui suivent des conventions</td></tr>
<tr><td><b>Commenter</b></td><td>expliquer ou structurer le code</td></tr>
<tr><td><b>Décomposer</b></td><td>découper en fonctions, fonctions auxiliaires et programme principal</td></tr>
<tr><td><b>Factoriser</b></td><td>supprimer le code répété</td></tr>
</table>
<div class="note"><span class="bt">Deux principes en plus</span><b>KISS</b> (<i>Keep It Simple, Stupid</i>) : écris d'abord un code <b>simple et correct</b> ; n'optimise (« optimisation prématurée ») que si une <b>mesure</b> le justifie. <b>Règle du boy scout</b> : laisse le code <b>plus propre</b> que tu ne l'as trouvé (une petite amélioration à chaque passage).</div>

<h4>2. Nommer</h4>
<p>Il n'y a pas de « bonne » convention dans l'absolu : elles changent selon le langage, l'entreprise, l'équipe (« À Rome, fais comme les Romains »). La compétence visée est de <b>s'adapter</b>. Voici celles de l'UE.</p>
<div class="retenir"><span class="bt">Les conventions de l'UE Algo 1</span>
<ul class="sum">
<li>Noms <b>en français</b>, <b>précis</b>.</li>
<li>Un <b>nom de variable</b> dit <b>ce que représente</b> la variable ; un <b>nom de fonction</b> dit <b>ce que fait</b> la fonction (le <i>quoi</i>, pas le <i>comment</i>), si possible avec un <b>verbe d'action</b>.</li>
<li>Python : <b><code>snake_case</code></b> (minuscules séparées par des <code>_</code>, norme PEP 8) : <code>liste_valeurs</code>.</li>
<li>Variables et fonctions <b>booléennes</b> : elles commencent par <code>est_</code> ou <code>a_</code> : <code>est_palindrome</code>, <code>a_doublons</code>.</li>
<li>Distinguer une <b>valeur</b> et son <b>indice</b> : <code>valeur</code> / <code>i_valeur</code>.</li>
<li>Variables de <b>comptage</b> : <code>nb_elements</code>. Pour une liste, le pluriel peut suffire : <code>valeurs</code>.</li>
</ul></div>
<div class="ex"><span class="bt">Le test du bon nom</span>Si tu dois <b>lire le corps</b> d'une fonction pour savoir ce qu'elle fait, son nom est à revoir. <code>traiter(l)</code> ne dit rien ; <code>valeurs_superieures_a_la_moyenne(valeurs)</code> dit tout, et rend un commentaire inutile.</div>

<h4>3. Commenter</h4>
<div class="retenir"><span class="bt">Règle d'or</span>Un commentaire dit le <b>pourquoi</b>, pas le <b>comment</b>. Un bon nommage rend beaucoup de commentaires inutiles.</div>
<div class="two"><div class="yes"><b>✓ À faire (explique un choix)</b>
<pre><code># Division entière pour éviter les flottants
moyenne = somme // nb_elements</code></pre></div>
<div class="no"><b>✗ À éviter (paraphrase le code)</b>
<pre><code># Division de la somme par le nombre d'éléments
moyenne = somme // nb_elements</code></pre></div></div>
<p>Le second commentaire redit la ligne en français : du texte à maintenir sans information en plus. Le premier explique ce que le code seul ne montre pas : <i>pourquoi</i> <code>//</code> plutôt que <code>/</code>.</p>
<p><b>Commenter pour structurer</b> : sur un long code, des commentaires-titres séparent les parties (et on ne dépasse pas 80 caractères par ligne) :</p>
<pre><code># FONCTIONS ENTREES-SORTIES
# FONCTIONS UTILITAIRES
# TRAITEMENT PRINCIPAL
# PROGRAMME PRINCIPAL</code></pre>

<h4>4. Décomposer</h4>
<div class="def"><span class="bt">Pourquoi décomposer en fonctions ?</span><b>Lisibilité</b> ; <b>modularité et réutilisation</b> ; <b>testabilité et maintenance</b> (tests unitaires, diagnostic d'erreurs). Le dernier point est le plus important : <b>on ne peut tester unitairement que ce qu'on a isolé dans une fonction</b>.</div>
<div class="retenir"><span class="bt">Méthode · de haut en bas</span>On écrit d'abord le niveau le plus abstrait (le <i>quoi</i>) : le programme principal, puis on descend vers le <i>comment</i>.
<pre><code># PROGRAMME PRINCIPAL
entrees = saisie_des_donnees()
sorties = fonction_de_traitement(entrees)
affichage_des_donnees(sorties)</code></pre>
Les fonctions du bas <b>ne font ni saisie ni affichage</b> : elles reçoivent des paramètres et <b>renvoient un résultat</b>.</div>
<figure>${pipeline}<figcaption class="small muted">Seul le <b>traitement</b> (paramètres → retour) se teste automatiquement. Les entrées-sorties (<code>input</code>, <code>print</code>) sont mises à part dans des fonctions dédiées.</figcaption></figure>
<div class="ex"><span class="bt">Exemple du cours · moyenne puis valeurs supérieures ou égales</span>
<b>Avant</b> : 16 lignes à plat (saisie, somme, moyenne, filtre, affichage dans le même bloc). <b>Après</b> :
<pre><code># FONCTIONS ENTREES-SORTIES
def saisie_des_valeurs():
    nb_elements = int(input("Nombre d'elements a saisir : "))
    valeurs = []
    for _ in range(nb_elements):
        valeurs.append(int(input("Saisir un entier : ")))
    return valeurs

def affichage_des_valeurs(valeurs):
    for valeur in valeurs:
        print(valeur, end=' ')
    print()

# FONCTIONS UTILITAIRES
def moyenne(valeurs):
    somme = 0
    for valeur in valeurs:
        somme += valeur
    return somme / len(valeurs)

# TRAITEMENT PRINCIPAL
def valeurs_superieures_a_la_moyenne(valeurs):
    moyenne_des_valeurs = moyenne(valeurs)
    superieures = []
    for valeur in valeurs:
        if valeur >= moyenne_des_valeurs:
            superieures.append(valeur)
    return superieures

# PROGRAMME PRINCIPAL
valeurs = saisie_des_valeurs()
superieures = valeurs_superieures_a_la_moyenne(valeurs)
affichage_des_valeurs(superieures)</code></pre>
Ce qu'on a gagné : le programme principal se lit en <b>3 lignes</b> ; <code>moyenne</code> et <code>valeurs_superieures_a_la_moyenne</code> n'ont ni saisie ni affichage, elles sont <b>testables</b>, et <code>moyenne</code> est <b>réutilisable</b>.</div>

<h4>5. Factoriser</h4>
<div class="def"><span class="bt">Factoriser</span>Repérer des fonctions dont le code se ressemble beaucoup, <b>mettre en commun</b> les parties identiques, et transformer les <b>différences en paramètres</b> supplémentaires. Un copier-coller est un <b>signal</b> : il va falloir factoriser juste après.</div>
<div class="two"><div class="no"><b>Avant : trois fois la même mécanique</b>
<pre><code>def monter(point):
    x, y = point
    return (x, y + 1)

def descendre(point):
    x, y = point
    return (x, y - 1)

def droite(point):
    x, y = point
    return (x + 1, y)</code></pre></div>
<div class="yes"><b>Après : un paramètre par différence</b>
<pre><code>def deplacer(point, dx, dy):
    # dx, dy : deplacement sur chaque axe
    x, y = point
    return (x + dx, y + dy)

def monter(point):
    return deplacer(point, 0, 1)

def gauche(point):
    return deplacer(point, -1, 0)</code></pre></div></div>
<p>Ajouter <code>gauche</code> coûte <b>1 ligne</b> au lieu de 3, et une correction de bug se fait à <b>un seul endroit</b> : c'est « minimiser le coût du changement ».</p>

<h3>Partie II — Les tests unitaires</h3>
<h4>6. Le cadre et l'objectif</h4>
<p>On teste des <b>fonctions</b> (ou tout code avec des entrées et des sorties). On <b>exclut</b> les interactions avec l'utilisateur (<code>input</code>) et les effets de bord non testables (<code>print</code>…). <b>Objectif</b> : répondre à la question « la fonction fait-elle bien ce qu'on attend d'elle ? ».</p>

<h4>7. Les jeux de tests</h4>
<div class="def"><span class="bt">Définition · Jeu de test</span>Un <b>jeu de test</b> précise, pour une fonction et des <b>paramètres donnés</b>, la <b>valeur de retour attendue</b>.</div>
<div class="warn"><span class="bt">L'état d'esprit</span>On n'écrit pas des tests pour se rassurer, mais pour <b>essayer de casser</b> sa fonction. Un test qui passe sur le cas le plus banal n'apprend presque rien : ce sont la <b>liste vide</b>, le <b>singleton</b> et les <b>valeurs limites</b> qui révèlent les bugs. On cherche les <b>cas particuliers, extrêmes et généraux</b>.</div>
<p>Deux façons de construire les tests (et le sujet te demandera laquelle) :</p>
<table class="tbl">
<tr><th></th><th>Boîte noire</th><th>Boîte blanche</th></tr>
<tr><td>On connaît</td><td>l'<b>énoncé</b> seulement</td><td>le <b>code</b> de la fonction</td></tr>
<tr><td>Tests écrits</td><td><b>AVANT</b> la fonction</td><td><b>APRÈS</b> la fonction</td></tr>
<tr><td>Les cas sont caractérisés par</td><td>la forme des paramètres, les besoins de l'énoncé</td><td>les <b>chemins d'exécution</b> du code</td></tr>
</table>
<p>Fonction fil rouge : <code>est_palindrome(liste)</code> renvoie <code>True</code> si la liste se lit pareil dans les deux sens.</p>

<h4>8. Test en boîte noire</h4>
<p>On part de l'énoncé : liste vide, singleton, longueur impaire, longueur paire — chacune avec les <b>deux valeurs de retour</b> possibles.</p>
<table class="tbl">
<tr><th>Cas</th><th>Paramètre</th><th>Retour attendu</th></tr>
<tr><td>liste vide</td><td><code>[]</code></td><td>True</td></tr>
<tr><td>singleton</td><td><code>[7]</code></td><td>True</td></tr>
<tr><td>impaire, palindrome</td><td><code>[1, 2, 1]</code></td><td>True</td></tr>
<tr><td>impaire, non palindrome</td><td><code>[1, 2, 3]</code></td><td>False</td></tr>
<tr><td>paire, palindrome</td><td><code>[1, 2, 2, 1]</code></td><td>True</td></tr>
<tr><td>paire, non palindrome</td><td><code>[1, 2, 3, 4]</code></td><td>False</td></tr>
</table>
<div class="note"><span class="bt">Cas extrêmes</span>Une liste vide et un singleton <b>sont</b> des palindromes (ils se lisent pareil dans les deux sens). Ce sont les deux cas qui piègent le plus souvent les implémentations.</div>

<h4>9. Test en boîte blanche</h4>
<p>On connaît le code et on cherche à <b>exécuter toutes ses lignes</b> : un jeu de tests qui couvre toutes les lignes est dit <b>complet</b>.</p>
<pre><code>def est_palindrome(liste):
    i, j = 0, len(liste) - 1
    while i < j:
        if liste[i] != liste[j]:
            return False
        i += 1
        j -= 1
    return True</code></pre>
<p>Deux indices <code>i</code> et <code>j</code> se rapprochent depuis les extrémités. Les cas ne se décrivent plus par la forme de la liste mais par <b>ce que fait la boucle</b> :</p>
<figure>
<div style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center">${cases([1, 2, 2, 1], 0, 3, "départ : i=0, j=3")}${cases([1, 2, 2, 1], 1, 2, "après 1 tour : i=1, j=2")}${cases([1, 2, 2, 1], 2, 1, "après 2 tours : i=2, j=1 → stop")}</div>
<figcaption class="small muted">Sur <code>[1, 2, 2, 1]</code> : deux tours complets, puis <code>i &lt; j</code> devient faux et la fonction renvoie <code>True</code>.</figcaption></figure>
<table class="tbl">
<tr><th>Cas d'exécution</th><th>Paramètre</th><th>Ce qui se passe</th><th>Retour</th></tr>
<tr><td>aucune itération</td><td><code>[]</code></td><td>i=0, j=−1 : <code>i &lt; j</code> faux d'emblée</td><td>True</td></tr>
<tr><td>sortie au 1er tour</td><td><code>[1, 2]</code></td><td>on entre, <code>return False</code> avant la fin du tour</td><td>False</td></tr>
<tr><td>exactement 1 tour</td><td><code>[1, 1]</code></td><td>un tour complet, puis i=1, j=0 arrête la boucle</td><td>True</td></tr>
<tr><td>1 tour complet puis sortie</td><td><code>[1, 2, 3, 1]</code></td><td>1<sup>er</sup> tour OK, <code>return False</code> au 2<sup>e</sup></td><td>False</td></tr>
<tr><td>exactement 2 tours</td><td><code>[1, 2, 2, 1]</code></td><td>deux tours complets, puis arrêt</td><td>True</td></tr>
</table>
<div class="warn"><span class="bt">Noire ou blanche : la <i>justification</i> change</span>Plusieurs jeux se ressemblent. En boîte noire, <code>[1, 2, 2, 1]</code> est « une liste <b>paire</b> qui est un palindrome » ; en boîte blanche, c'est « le cas qui fait <b>deux tours</b> complets ». <b>C'est cette justification qui est demandée à l'examen</b> : pour chaque test, donne le paramètre, le retour attendu et la caractéristique couverte.</div>

<h4>10. Mettre en œuvre : l'instruction <code>assert</code></h4>
<div class="def"><span class="bt">Définition · Assertion</span>Une <b>assertion</b> est une expression booléenne qui <b>doit être vraie</b>. Si elle est fausse, <b>l'exécution s'arrête</b> et le message est affiché ; si elle est vraie, c'est <b>silencieux</b>.
<pre><code>assert expression_booleenne, "message d'erreur"</code></pre></div>
<p>Un test qui réussit ne dit rien : <b>le silence est la bonne nouvelle</b>, ce qui permet d'en enchaîner des dizaines. On regroupe les jeux de tests d'une fonction dans une <b>fonction de test</b> nommée <code>test_&lt;nom de la fonction&gt;</code> :</p>
<pre><code>def test_est_palindrome():
    # Cas extremes
    assert est_palindrome([]) == True, "palindrome : liste vide"
    assert est_palindrome([7]) == True, "palindrome : singleton"
    # Longueur impaire
    assert est_palindrome([1, 2, 1]) == True, "palindrome : impaire oui"
    assert est_palindrome([1, 2, 3]) == False, "palindrome : impaire non"
    # Cas issus du code (boite blanche)
    assert est_palindrome([1, 2]) == False, "sortie au 1er tour"
    assert est_palindrome([1, 2, 3, 1]) == False, "sortie au 2e tour"
    print("test_est_palindrome : tous les tests sont passes")</code></pre>
<p>On l'appelle ensuite depuis le programme principal, et on peut décider de ne plus l'appeler une fois la mise au point terminée.</p>

<h4>11. Pièges</h4>
<div class="warn"><span class="bt"><code>assert</code> = débogage uniquement</span>Avec <code>python3 -O fichier.py</code> (mode optimisé), <b>toutes les assertions sont désactivées</b>. Donc : (1) <b>pas d'effet de bord</b> dans un <code>assert</code> (à éviter : <code>assert liste.append(5) == None</code> : en mode optimisé, l'ajout ne se ferait plus) ; (2) on ne s'en sert <b>ni pour valider des entrées utilisateur, ni le contenu d'un fichier</b>.</div>
<div class="note"><span class="bt">Pour aller plus loin</span>Les assertions « formelles » des outils de preuve (UE Algo 2) sont autre chose. Les bibliothèques de test (<code>unittest</code>…) seront vues en Info2.</div>

<h3>Résumé à retenir</h3>
<div class="retenir"><span class="bt">Ce qu'il faut savoir par cœur</span>
<ul class="sum">
<li>Clean code = <b>minimiser le coût du changement</b>. KISS ; règle du boy scout.</li>
<li>Nommer : français, <code>snake_case</code>, <code>est_</code>/<code>a_</code> pour les booléens, <code>nb_</code> pour les comptages, le <i>quoi</i> pas le <i>comment</i>. Commenter : le <b>pourquoi</b>.</li>
<li>Décomposer de haut en bas ; <b>séparer entrées-sorties et traitement</b> (seul le traitement est testable). Factoriser : les différences deviennent des paramètres.</li>
<li>Jeu de test = <b>paramètres + retour attendu</b> ; on cherche à <b>mettre le code en défaut</b> (vide, singleton, extrêmes).</li>
<li><b>Boîte noire</b> : énoncé, avant le code. <b>Boîte blanche</b> : chemins du code (0, 1, 2 tours, sorties anticipées), après le code.</li>
<li><code>assert cond, "message"</code> : silencieux si vrai ; désactivé par <code>-O</code> ; jamais d'effet de bord ni de validation d'entrées.</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Quel est l'objectif principal du « clean code » ?", c: ["que le code soit joli", "minimiser le coût du changement", "que le code soit le plus rapide possible", "que le code soit le plus court possible"], r: 1, e: "La définition est économique : un logiciel est modifié bien plus souvent qu'il n'est écrit, il faut donc rendre le changement peu coûteux." },
  { id: "q2", q: "Selon les conventions de l'UE, quel est le meilleur nom pour une fonction qui dit si une liste contient des doublons ?", c: ["doublons", "a_doublons", "traiter_liste", "ADoublons"], r: 1, e: "Booléen : préfixe est_ ou a_ ; snake_case ; le nom dit ce que fait la fonction. « doublons » ne dit pas que c'est un booléen." },
  { id: "q3", q: "Que doit exprimer un commentaire ?", c: ["le comment : il paraphrase le code", "le pourquoi : l'intention ou le choix", "uniquement le nom de l'auteur", "rien : les commentaires sont interdits"], r: 1, e: "Un commentaire qui redit la ligne n'ajoute que du texte à maintenir. Il doit expliquer ce que le code ne montre pas : le pourquoi." },
  { id: "q4", q: "Dans quel ordre décompose-t-on un programme avec la méthode « de haut en bas » ?", c: ["on écrit les petites fonctions d'abord", "on écrit d'abord le programme principal (le quoi), puis on précise les étapes", "peu importe l'ordre", "on commence par les tests"], r: 1, e: "On part du niveau le plus abstrait (programme principal en 3 lignes) puis on descend vers le comment." },
  { id: "q5", q: "Pourquoi sépare-t-on la saisie / l'affichage du traitement ?", c: ["pour que le programme soit plus long", "parce que seul un traitement (paramètres → retour) peut être testé automatiquement", "parce que Python l'exige", "pour éviter les assert"], r: 1, e: "input et print demandent une interaction humaine ou ont des effets non testables. Le traitement pur est testable unitairement." },
  { id: "q6", q: "Que fait-on quand deux fonctions sont presque identiques ?", c: ["on les garde telles quelles", "on les factorise : les différences deviennent des paramètres", "on supprime l'une des deux", "on les met en commentaire"], r: 1, e: "Factoriser = mettre en commun le code identique et transformer les différences en paramètres (ex. deplacer(point, dx, dy))." },
  { id: "q7", q: "Qu'est-ce qu'un jeu de test ?", c: ["un jeu vidéo", "des paramètres et la valeur de retour attendue pour une fonction", "une fonction qui affiche des résultats", "le code d'une fonction"], r: 1, e: "Un jeu de test spécifie, pour des paramètres donnés, la valeur de retour attendue. Le but est de mettre le code en défaut." },
  { id: "q8", q: "Quel cas de test est typiquement un cas extrême à ne pas oublier pour une fonction sur les listes ?", c: ["une liste de 1000 éléments", "la liste vide et le singleton", "une liste d'entiers pairs", "une liste triée"], r: 1, e: "La liste vide et le singleton sont les cas qui piègent le plus souvent les implémentations." },
  { id: "q9", q: "Quelle est la différence entre boîte noire et boîte blanche ?", c: ["noire : on connaît le code ; blanche : on ne le connaît pas", "noire : on se base sur l'énoncé (avant la fonction) ; blanche : on se base sur le code (après)", "il n'y en a pas", "noire : plus de tests ; blanche : moins"], r: 1, e: "Boîte noire = énoncé seulement, tests écrits avant la fonction. Boîte blanche = code connu, cas définis par les chemins d'exécution, tests écrits après." },
  { id: "q10", q: "Un jeu de tests qui exécute toutes les lignes de la fonction est dit…", c: ["noir", "complet", "optimisé", "unitaire"], r: 1, e: "Un jeu de tests qui couvre l'intégralité des lignes d'une fonction est dit complet (couverture)." },
  { id: "q11", q: "Pour est_palindrome (boucle « tant que i est inférieur à j »), quel paramètre correspond à « aucune itération » ?", c: ["[1, 2]", "[1, 2, 2, 1]", "[] (i=0, j=−1 : la condition est fausse d'emblée)", "[1, 1]"], r: 2, e: "Avec une liste vide, i vaut 0 et j vaut −1 : la condition « i inférieur à j » est fausse, on ne rentre jamais dans la boucle et on renvoie True." },
  { id: "q12", q: "Que se passe-t-il quand une assertion est vraie ?", c: ["un message est affiché", "rien : exécution silencieuse", "le programme s'arrête", "la valeur est modifiée"], r: 1, e: "assert est silencieux quand l'expression est vraie ; le programme s'arrête avec le message quand elle est fausse." },
  { id: "q13", q: "Comment nomme-t-on la fonction de test de est_palindrome ?", c: ["palindrome_test", "test_est_palindrome", "Test()", "verifier"], r: 1, e: "Convention de l'UE : test_<nom de la fonction à tester>." },
  { id: "q14", q: "Pourquoi ne faut-il pas mettre d'effet de bord dans un assert ?", c: ["car ça ralentit le programme", "car python3 -O désactive les assert : l'effet de bord disparaîtrait", "car c'est interdit par la syntaxe", "car assert ne fonctionne pas avec les listes"], r: 1, e: "En mode optimisé les assertions sont supprimées : assert liste.append(5)==None n'ajouterait plus rien. assert sert uniquement à vérifier, jamais à agir." },
  { id: "q15", q: "Peut-on utiliser assert pour valider ce que saisit l'utilisateur ?", c: ["oui, c'est son rôle", "non : assert est réservé au débogage et peut être désactivé", "oui, mais seulement avec des entiers", "oui si on met un message"], r: 1, e: "Les assert ne doivent servir ni à valider des entrées utilisateur ni le contenu de fichiers : ils peuvent disparaître en mode optimisé." },
], qcm));

const exemple = {
  titre: "Écrire les jeux de tests de une fonction maximum (boîte noire puis blanche)",
  enonce: r`<p>La fonction <code>maximum(liste)</code> reçoit une liste d'entiers <b>non vide</b> et renvoie sa plus grande valeur. (1) Donne des jeux de tests en <b>boîte noire</b>. (2) Voici son code ; donne des jeux de tests en <b>boîte blanche</b>. (3) Écris la fonction de test.<pre><code>def maximum(liste):
    resultat = liste[0]
    for valeur in liste:
        if valeur > resultat:
            resultat = valeur
    return resultat</code></pre></p>`,
  corrige: r`
<p><b>Étape 1 : boîte noire (je ne regarde que l'énoncé).</b> « Liste non vide » : le cas extrême est le <b>singleton</b> (la liste vide est <i>exclue</i> par l'énoncé, on ne la teste pas). Je regarde où peut se trouver le maximum : au début, au milieu, à la fin ; et les cas particuliers : valeurs égales, valeurs négatives.</p>
<table class="tbl"><tr><th>Cas</th><th>Paramètre</th><th>Attendu</th></tr>
<tr><td>singleton</td><td><code>[5]</code></td><td>5</td></tr>
<tr><td>maximum au début</td><td><code>[9, 2, 4]</code></td><td>9</td></tr>
<tr><td>maximum au milieu</td><td><code>[2, 9, 4]</code></td><td>9</td></tr>
<tr><td>maximum à la fin</td><td><code>[2, 4, 9]</code></td><td>9</td></tr>
<tr><td>valeurs toutes égales</td><td><code>[3, 3, 3]</code></td><td>3</td></tr>
<tr><td>valeurs négatives</td><td><code>[-4, -1, -7]</code></td><td>-1</td></tr></table>
<p><b>Étape 2 : boîte blanche (je regarde les chemins du code).</b> La boucle parcourt la liste ; le <code>if</code> est tantôt vrai, tantôt faux. Cas : <b>le if n'est jamais vrai</b> (le premier élément est déjà le max : <code>[9, 2, 4]</code>) ; <b>le if est vrai au moins une fois</b> (<code>[2, 9, 4]</code>) ; <b>le if est vrai plusieurs fois</b> (<code>[1, 5, 9]</code>) ; <b>un seul tour</b> (<code>[5]</code>).</p>
<p><b>Étape 3 : la fonction de test (chaque assert a un message).</b></p>
<pre><code>def test_maximum():
    # Boite noire
    assert maximum([5]) == 5, "maximum : singleton"
    assert maximum([9, 2, 4]) == 9, "maximum : au debut"
    assert maximum([2, 9, 4]) == 9, "maximum : au milieu"
    assert maximum([2, 4, 9]) == 9, "maximum : a la fin"
    assert maximum([3, 3, 3]) == 3, "maximum : egaux"
    assert maximum([-4, -1, -7]) == -1, "maximum : negatifs"
    # Boite blanche
    assert maximum([1, 5, 9]) == 9, "maximum : le if vrai plusieurs fois"
    print("test_maximum : tous les tests sont passes")</code></pre>
<p><b>À retenir :</b> pour chaque test : <b>paramètre, retour attendu, caractéristique couverte</b>. Boîte noire = ce que l'énoncé permet de distinguer ; boîte blanche = les chemins du code (if jamais vrai / vrai une fois / vrai plusieurs fois).</p>`,
};

// Exercices d'entraînement complémentaires (les exercices de TD1 et TP1 sont ajoutés automatiquement depuis les séances).
const exos = [
  { id: "e1", titre: "Nommer et commenter", enonce: r`<p>Améliore le code suivant (noms, commentaires) sans changer son comportement :<pre><code>def f(l):
    # boucle sur l
    r = 0
    for x in l:
        # on ajoute x a r
        r += x
    return r / len(l)</code></pre></p>`, indice: "Que calcule f ? Quel nom dit ce que fait la fonction ? Quels commentaires paraphrasent le code ?", corrige: r`<pre><code>def moyenne(valeurs):
    somme = 0
    for valeur in valeurs:
        somme += valeur
    return somme / len(valeurs)</code></pre><p>La fonction s'appelle <code>moyenne</code> (le quoi, snake_case, français), la liste <code>valeurs</code> (pluriel), les variables <code>somme</code> et <code>valeur</code> disent ce qu'elles contiennent. Les deux commentaires paraphrasaient le code : on les supprime (un bon nommage les rend inutiles).</p>` },
  { id: "e2", titre: "Factoriser", enonce: r`<p>Factorise : <pre><code>def aire_carre(c):
    return c * c

def aire_rectangle(l, h):
    return l * h

def volume_pave(l, h, p):
    return l * h * p</code></pre></p>`, indice: "Que ressemblent ces fonctions ? Un produit de dimensions.", corrige: r`<p>Un produit de deux nombres revient partout : <pre><code>def produit(a, b):
    return a * b

def aire_carre(c): return produit(c, c)
def aire_rectangle(l, h): return produit(l, h)
def volume_pave(l, h, p): return produit(produit(l, h), p)</code></pre>Le signal était le copier-coller de « multiplier ». (Ici l'intérêt est pédagogique : la factorisation est utile quand le code commun est plus long.)</p>` },
  { id: "e3", titre: "Boîte blanche", enonce: r`<p>Donne un jeu de tests <b>complet</b> en boîte blanche pour : <pre><code>def indice_premier_negatif(liste):
    for i in range(len(liste)):
        if liste[i] < 0:
            return i
    return -1</code></pre></p>`, indice: "Chemins : boucle jamais exécutée, return dans la boucle (au 1er tour / plus tard), sortie de boucle sans return.", corrige: r`<ul><li><code>[]</code> → <code>-1</code> : aucune itération.</li><li><code>[-3, 5]</code> → <code>0</code> : <code>return i</code> au 1<sup>er</sup> tour.</li><li><code>[4, 7, -1]</code> → <code>2</code> : le <code>if</code> faux deux fois puis vrai.</li><li><code>[4, 7]</code> → <code>-1</code> : la boucle va au bout sans <code>return</code> dedans, on arrive au <code>return -1</code>.</li></ul>Ces cas exécutent toutes les lignes, ce qui rend le jeu de tests complet.` },
];

export default {
  id: "algo1-1",
  duree: "environ 45 min de lecture",
  objectifs: [
    "Nommer, commenter, décomposer et factoriser un programme Python selon les conventions de l'UE.",
    "Séparer entrées-sorties et traitement pour obtenir des fonctions testables.",
    "Construire des jeux de tests en boîte noire (d'après l'énoncé) et en boîte blanche (d'après le code), en justifiant chaque cas.",
    "Écrire une fonction de test avec assert et connaître les pièges de assert.",
  ],
  savoirFaire: [
    "Savoir écrire une fonction Python avec paramètres, return, boucles for/while et if.",
    "Savoir manipuler les listes (indices, len, append) et le range.",
    "Savoir ce qu'est un booléen et l'opérateur de comparaison ==.",
    "Savoir lancer un programme Python (IDLE, VS Code ou PyCharm).",
  ],
  cours, controles, exemple, exos,
};
