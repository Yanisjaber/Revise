// Cours « Spécification de fonction » (Algo 1, cours 2). Sources (jamais modifiées) : algo1 cm-2, td-1 (spécification), tp-2.
import { rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/algo1-2.js";
const r = String.raw;

const contrat = `<svg viewBox="0 0 560 150" style="width:100%;max-width:600px" role="img" aria-label="Contrat entre le client et le prestataire">
<rect x="6" y="34" width="150" height="70" rx="10" fill="var(--surface2,#161e2e)" stroke="var(--acc)" stroke-width="1.8"/><text x="81" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Code appelant</text><text x="81" y="78" text-anchor="middle" font-size="12" fill="var(--acc)">(le CLIENT)</text><text x="81" y="94" text-anchor="middle" font-size="11" fill="var(--muted)">respecte la pré-condition</text>
<rect x="404" y="34" width="150" height="70" rx="10" fill="var(--surface2,#161e2e)" stroke="var(--ok)" stroke-width="1.8"/><text x="479" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Fonction</text><text x="479" y="78" text-anchor="middle" font-size="12" fill="var(--ok)">(le PRESTATAIRE)</text><text x="479" y="94" text-anchor="middle" font-size="11" fill="var(--muted)">garantit la post-condition</text>
<path d="M158 56h242" stroke="var(--acc)" stroke-width="2"/><path d="M400 56l-9-5v10z" fill="var(--acc)"/><text x="280" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="var(--acc)">paramètres → PRÉ-CONDITION vérifiée</text>
<path d="M402 84H160" stroke="var(--ok)" stroke-width="2"/><path d="M160 84l9-5v10z" fill="var(--ok)"/><text x="280" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok)">← retour : POST-CONDITION vérifiée</text>
<text x="280" y="136" text-anchor="middle" font-size="11.5" fill="var(--muted)">Si le client viole la pré-condition, le prestataire n'a plus rien à garantir.</text></svg>`;

const ensembles = `<svg viewBox="0 0 420 190" style="width:100%;max-width:460px" role="img" aria-label="Valeurs de m qui sont des membres, des majorants, ou les deux, pour la liste 1 2 3">
<rect x="4" y="4" width="412" height="182" rx="8" fill="none" stroke="var(--line)"/>
<circle cx="150" cy="95" r="70" fill="rgba(96,165,250,.28)" stroke="var(--acc)" stroke-width="1.8"/><circle cx="250" cy="95" r="70" fill="rgba(52,165,111,.28)" stroke="var(--ok)" stroke-width="1.8"/>
<text x="105" y="30" font-size="12" font-weight="700" fill="var(--acc)">est_membre</text><text x="256" y="30" font-size="12" font-weight="700" fill="var(--ok)">est_majorant</text>
<text x="108" y="90" font-size="15" font-weight="700" fill="currentColor">1  2</text><text x="108" y="108" font-size="10.5" fill="var(--muted)">dans la liste</text><text x="108" y="120" font-size="10.5" fill="var(--muted)">pas majorants</text>
<text x="190" y="96" font-size="17" font-weight="700" fill="currentColor">3</text><text x="170" y="114" font-size="10.5" font-weight="700" fill="var(--ink,currentColor)">le maximum</text>
<text x="268" y="90" font-size="15" font-weight="700" fill="currentColor">4  10</text><text x="262" y="108" font-size="10.5" fill="var(--muted)">majorants</text><text x="262" y="120" font-size="10.5" fill="var(--muted)">pas dans la liste</text>
<text x="20" y="170" font-size="12" fill="var(--muted)">0 : ni l'un ni l'autre</text></svg>`;

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Comment être sûr qu'une fonction « fait ce qu'on attend » ? D'abord, il faut <b>dire précisément ce qu'on attend</b> : c'est la <b>spécification</b> (ou <i>contrat</i>), formée d'une <b>pré-condition</b> (ce que les paramètres doivent vérifier) et d'une <b>post-condition</b> (ce que le résultat doit vérifier). Ensuite, on écrit ces deux conditions sous forme de <b>booléens</b> et on laisse le programme <b>les vérifier lui-même</b> à chaque appel avec des <code>assert</code> : ce sont les <b>tests de propriété</b>.</div>

<h3>Partie I — Un problème pour commencer</h3>
<h4>1. La fonction qui a l'air de marcher</h4>
<pre><code>def division_euclidienne(a, b):
    q, r = 0, a
    while r > b:
        q, r = q + 1, r - b
    return q, r</code></pre>
<p>On l'essaie sur plusieurs valeurs. Pour juger, on vérifie les deux propriétés de la division euclidienne : <b>a = b×q + r</b> et <b>0 ≤ r &lt; b</b>.</p>
<table class="tbl">
<tr><th>a</th><th>b</th><th>Retour (q, r)</th><th>Verdict</th></tr>
<tr><td>10</td><td>3</td><td>(3, 1)</td><td>✓ 10 = 3×3 + 1 et 0 ≤ 1 &lt; 3</td></tr>
<tr><td>17</td><td>5</td><td>(3, 2)</td><td>✓</td></tr>
<tr><td>3</td><td>10</td><td>(0, 3)</td><td>✓</td></tr>
<tr><td>14</td><td>7</td><td>(1, 7)</td><td style="color:var(--ko)">✗ le reste 7 n'est pas &lt; 7</td></tr>
<tr><td>6</td><td>0</td><td>—</td><td style="color:var(--ko)">✗ boucle infinie (r ne diminue jamais)</td></tr>
</table>
<div class="warn"><span class="bt">Deux défauts de nature différente</span><b>(1)</b> La condition est <code>r &gt; b</code> au lieu de <code>r &gt;= b</code> : quand b divise a, la boucle s'arrête un tour trop tôt (cas 14, 7) — un <b>défaut d'implémentation</b>. <b>(2)</b> Rien n'interdit <code>b = 0</code>, pour lequel la fonction ne termine pas — un <b>défaut de spécification</b> : personne n'a écrit que b devait être non nul. Sur (14, 7) la fonction renvoie tranquillement un résultat <b>faux</b> sans « planter » : c'est le pire cas, et celui que les tests de propriété rendent bruyant.</div>
<p>Au CM 1, les tests unitaires vérifiaient sur des exemples choisis à l'avance. Ici, on écrit <b>ce qui doit être vrai à chaque appel, quels que soient les paramètres</b>.</p>

<h3>Partie II — La spécification comme contrat</h3>
<h4>2. Pré-condition et post-condition</h4>
<div class="def"><span class="bt">Pré-condition</span>Condition que doivent vérifier les <b>paramètres</b> pour que le problème <b>puisse être résolu</b>.</div>
<div class="def"><span class="bt">Post-condition</span>Condition que doivent vérifier la ou les <b>valeurs de retour</b>. Elle <b>fait intervenir les paramètres</b>.</div>
<div class="note"><span class="bt">Deux détails perdus à l'examen</span>(1) La post-condition <b>relie le résultat aux paramètres</b> : « le résultat est un entier » ne dit rien ; il faut écrire <code>a == q*b + r</code>. (2) Ce sont des <b>expressions booléennes</b>, donc du <b>code exécutable</b>, pas du commentaire : c'est ce qui permet de les faire vérifier par le programme.</div>

<h4>3. Le contrat de fonction</h4>
<figure>${contrat}<figcaption class="small muted">Un engagement <b>réciproque</b> : le client donne des paramètres valides, la fonction rend un résultat valide.</figcaption></figure>
<div class="def"><span class="bt">Spécification (= contrat de fonction)</span>Donnée (1) du <b>type</b> des paramètres et de la valeur de retour et (2) de la <b>pré-condition</b> et de la <b>post-condition</b>. Le codeur (prestataire) s'engage, <b>dès lors que</b> l'utilisateur (client) respecte la pré-condition, à respecter la post-condition.</div>
<div class="warn"><span class="bt">La clause « dès lors que »</span>Si le client appelle <code>division_euclidienne(10, 0)</code> alors que la pré-condition exige <code>b &gt; 0</code>, le prestataire <b>n'est plus tenu à rien</b> : c'est un problème du client, pas du codeur.</div>
<div class="def"><span class="bt">Implémentation</span>Toute fonction qui <b>respecte</b> une spécification donnée. La spécification dit le <b>quoi</b>, l'implémentation le <b>comment</b> ; la spécification est la <b>seule chose à savoir pour utiliser</b> la fonction. Une spécification admet en général <b>plusieurs implémentations</b> (par soustractions, par <code>//</code>, par un algorithme plus rapide…).</div>

<h4>4. Spécifier la division euclidienne</h4>
<table class="tbl">
<tr><th>Élément</th><th>Contenu</th></tr>
<tr><td>Type des paramètres</td><td><code>a : int</code>, <code>b : int</code></td></tr>
<tr><td>Type du retour</td><td><code>(q, r)</code> : couple d'<code>int</code></td></tr>
<tr><td>Pré-condition</td><td><code>a &gt;= 0 and b &gt; 0</code></td></tr>
<tr><td>Post-condition</td><td><code>a == q*b + r and 0 &lt;= r &lt; b</code></td></tr>
</table>
<p><code>b &gt; 0</code> et non <code>b &gt;= 0</code> : cela exclut le cas (6, 0) et rend la post-condition <code>0 &lt;= r &lt; b</code> satisfaisable. L'implémentation corrigée ne change qu'un symbole : <code>while r &gt;= b</code> ; la boucle s'arrête exactement quand la post-condition devient vraie.</p>
<div class="ex"><span class="bt">Et pour les entiers relatifs ?</span>
<table class="tbl"><tr><th></th><th>Entiers positifs</th><th>Entiers relatifs</th></tr>
<tr><td>Pré-condition</td><td><code>a &gt;= 0 and b &gt; 0</code></td><td><code>b != 0</code></td></tr>
<tr><td>Post-condition</td><td><code>a == q*b + r and 0 &lt;= r &lt; b</code></td><td><code>a == q*b + r and 0 &lt;= r &lt; abs(b)</code></td></tr></table>
La contrainte sur a disparaît (tout entier est divisible) ; celle sur b s'affaiblit en <code>b != 0</code> ; dans la post-condition, b devient <code>abs(b)</code> pour que l'encadrement du reste reste un intervalle non vide. <b>Changer la spécification oblige à revoir l'implémentation</b> (les soustractions successives ne marchent plus telles quelles). Les opérateurs <code>//</code> et <code>%</code> de Python suivent une autre convention de signe : <i>autre post-condition, donc autre spécification</i>.</div>

<h4>5. Qui perd au contrat ?</h4>
<div class="retenir"><span class="bt">La règle à retenir</span>
<ul class="sum">
<li><b>Pré-condition trop faible</b> (trop permissive) avec une post-condition exigeante : le codeur promet plus qu'il ne peut tenir → le <b>prestataire perd</b>.</li>
<li><b>Post-condition trop faible</b> avec une pré-condition exigeante : le codeur peut tenir sa promesse sans rien faire d'utile → le <b>client perd</b>.</li>
</ul></div>
<div class="ex"><span class="bt">Les deux cas du cours</span>
<b>Cas a)</b> pré <code>a&gt;=0 and b&gt;=0</code>, post <code>a==q*b+r and 0&lt;=r&lt;b</code> : la pré-condition <b>autorise b = 0</b>, or pour b = 0 la post-condition exige <code>0 &lt;= r &lt; 0</code>, <b>impossible</b>. Le <b>prestataire perd</b> : le client a le droit d'appeler avec b = 0 et de réclamer un résultat correct.<br>
<b>Cas b)</b> pré <code>a&gt;=0 and b&gt;0</code>, post <code>a==q*b+r</code> seulement : un prestataire paresseux renvoie <code>q = 0</code> et <code>r = a</code> (<code>a == 0*b + a</code> est vrai) et le contrat est honoré à la lettre, mais le client reçoit un résultat inutile. Le <b>client perd</b>.</div>
<p>Un bon contrat est un <b>équilibre</b> : pré-condition assez forte pour que le problème soit résoluble, post-condition assez forte pour que le résultat soit utile.</p>

<h3>Partie III — Les tests de propriété</h3>
<h4>6. Principe</h4>
<div class="def"><span class="bt">Test de propriété (<i>Property Based Testing</i>)</span>Vérifier <b>pendant l'exécution</b> certaines propriétés requises, avec des <b>assertions</b> (<code>assert</code>). Structure imposée :
<pre><code>def ma_fonction(parametres):
    assert pre_condition, 'Pre-condition'
    ...   # CODE DE LA FONCTION
    assert post_condition, 'Post-condition'
    return resultat</code></pre></div>
<pre><code>def division_euclidienne(a, b):
    assert a >= 0 and b > 0, 'Pre-condition'
    q, r = 0, a
    while r >= b:
        q, r = q + 1, r - b
    assert a == q*b + r and 0 <= r < b, 'Post-condition'
    return q, r</code></pre>
<p>Les conditions écrites en français sont recopiées <b>telles quelles</b> : c'est l'intérêt de les avoir formulées en booléens. <code>division_euclidienne(10, 0)</code> lève <code>AssertionError: Pre-condition</code> : <b>la faute est chez l'appelant</b>. Si c'est <code>Post-condition</code> qui lâche, la faute est dans la fonction.</p>

<h4>7. Deux règles d'écriture</h4>
<div class="retenir"><span class="bt">Règle 1 · les paramètres restent constants</span>On ne <b>modifie pas</b> les paramètres, sinon la post-condition ne peut plus être vérifiée correctement (exception : les tableaux, vus plus tard).</div>
<div class="ex"><span class="bt">Exemple incorrect</span><pre><code>def division_euclidienne(a, b):
    assert a >= 0 and b > 0, 'Pre-condition'
    a, q, r = 0, 0, 0          # on a ecrase a !
    assert a == q*b + r and 0 <= r < b, 'Post-condition'
    return q, r</code></pre>La post-condition est vérifiée (0 == 0·b + 0) mais elle <b>n'a plus de sens</b> : on a effacé la donnée à laquelle le résultat devait être comparé. <code>division_euclidienne(10, 3)</code> renvoie <code>(0, 0)</code> sans aucune erreur.</div>
<div class="retenir"><span class="bt">Règle 2 · un seul <code>return</code>, juste après la post-condition</span></div>
<div class="ex"><span class="bt">Exemple incorrect</span><pre><code>    while True:
        q, r = q + 1, r - b
        if r < b:
            return q, r      # sort SANS passer par l'assert
    assert ..., 'Post-condition'
    return q, r</code></pre>Le <code>return</code> dans la boucle <b>court-circuite</b> la vérification : <code>division_euclidienne(2, 3)</code> renvoie <code>(1, -1)</code> (faux) sans <code>AssertionError</code>. Un seul point de sortie garantit que le test de propriété est réellement exécuté à chaque appel.</div>

<h4>8. Précisions</h4>
<ul>
<li><b>Les types ne sont pas vérifiés</b> par les <code>assert</code> : le type fait partie de la spécification, mais la vérification statique des types relève d'autres outils.</li>
<li><b>S'il n'y a aucune pré-condition</b>, on l'écrit quand même : <code>assert True, 'Pre-condition'</code> (ou un commentaire « Pas de pre-condition »), pour montrer que la question a été posée.</li>
<li>Rappel du CM 1 : <code>assert</code> = <b>débogage uniquement</b>, désactivé par <code>python3 -O</code>, <b>sans effet de bord</b>, ni validation d'entrées utilisateur, ni de fichiers.</li>
</ul>

<h4>9. Le format des examens (CC3 et CC4)</h4>
<p>On te demande souvent d'<b>écrire les deux conditions</b> dans des fonctions dédiées qui renvoient un booléen ; la fonction principale est <b>fournie</b> et des tests unitaires vérifient ce que tu as écrit.</p>
<pre><code># Fonctions a completer
def verifie_pre_condition(a, b):
    return a >= 0 and b > 0

def verifie_post_condition(a, b, q, r):     # parametres ET retours
    return a == q*b + r and 0 <= r < b

# Fonction fournie
def division_euclidienne(a, b):
    assert verifie_pre_condition(a, b), 'Pre-condition'
    q, r = 0, a
    while r >= b:
        q, r = q + 1, r - b
    assert verifie_post_condition(a, b, q, r), 'Post-condition'
    return q, r</code></pre>
<div class="note"><span class="bt">À remarquer</span>La signature de <code>verifie_post_condition</code> prend <b>les paramètres et les valeurs de retour</b> : traduction directe de la définition.</div>

<h3>Partie IV — Application : le maximum d'une liste</h3>
<h4>10. Spécification et implémentation</h4>
<p>On veut <code>calculer_maximum(liste)</code>. D'abord, deux <b>fonctions auxiliaires</b> pour écrire la post-condition :</p>
<pre><code>def est_membre(liste, m):          # m est-il dans la liste ?
    trouve = False
    for valeur in liste:
        if valeur == m:
            trouve = True
    return trouve

def est_majorant(liste, m):        # m >= tous les elements ?
    majorant = True
    for valeur in liste:
        if valeur > m:
            majorant = False
    return majorant</code></pre>
<table class="tbl">
<tr><th>Élément</th><th>Contenu</th></tr>
<tr><td>Types</td><td><code>liste : liste d'int</code>, retour <code>m : int</code></td></tr>
<tr><td>Pré-condition</td><td><code>len(liste) &gt; 0</code> (le maximum d'une liste vide n'existe pas)</td></tr>
<tr><td>Post-condition</td><td><code>est_membre(liste, m) and est_majorant(liste, m)</code></td></tr>
</table>
<pre><code>def calculer_maximum(liste):
    assert len(liste) > 0, 'Pre-condition'
    maximum = liste[0]
    for valeur in liste:
        if valeur > maximum:
            maximum = valeur
    assert est_membre(liste, maximum) and est_majorant(liste, maximum), 'Post-condition'
    return maximum</code></pre>
<div class="note"><span class="bt">L'art de la post-condition</span>Elle <b>ne recalcule pas</b> le maximum (sinon on testerait un calcul par le même calcul : un même bug des deux côtés passerait inaperçu). Elle vérifie une <b>propriété caractéristique</b> du résultat.</div>

<h4>11. Pourquoi les deux clauses sont nécessaires</h4>
<figure>${ensembles}<figcaption class="small muted">Pour la liste <code>[1, 2, 3]</code> : seule la valeur <b>3</b> est à la fois membre <b>et</b> majorant. Chaque clause élimine une famille de mauvaises réponses.</figcaption></figure>
<ul>
<li><b>Sans <code>est_membre</code></b> : <code>m = 10</code> est un majorant de <code>[1, 2, 3]</code> mais n'est pas dans la liste → ce n'est pas le maximum.</li>
<li><b>Sans <code>est_majorant</code></b> : <code>m = 1</code> est dans la liste mais plus petit que 2 et 3 → ce n'est pas le maximum.</li>
</ul>
<div class="retenir"><span class="bt">Réflexe d'examen</span>« Existe-t-il une valeur <b>fausse</b> qui satisfait quand même ma post-condition ? » Si oui, <b>il manque une clause</b> : la post-condition est trop faible (et c'est le client qui perd).</div>

<h3>Partie V — Bilan</h3>
<table class="tbl">
<tr><th></th><th>Tests de propriété</th><th>Tests unitaires</th></tr>
<tr><td>Paramètres</td><td><b>quelconques</b>, non décidés à l'avance</td><td>choisis dans les fonctions de test</td></tr>
<tr><td>Quand</td><td>à chaque appel <b>en contexte</b></td><td>à l'exécution de la fonction de test</td></tr>
<tr><td>Force</td><td>surveillent tout, en permanence</td><td>ciblent les cas extrêmes / particuliers</td></tr>
<tr><td>Nom anglais</td><td>Property Based Testing</td><td>Example Based Testing</td></tr>
</table>
<ul>
<li><b>Complémentaires</b> : les tests unitaires cherchent les cas tordus auxquels personne ne pense ; les tests de propriété surveillent le reste.</li>
<li><b>Face à la vérification formelle</b> (UE Algo 2) : les tests sont <b>dynamiques</b> (nombre fini de combinaisons), la vérification formelle <b>prouve</b> pour toutes les valeurs. Dijkstra : « le test montre la <b>présence</b> de bugs, jamais leur <b>absence</b> ».</li>
<li><b>Face à la documentation</b> : un commentaire peut mentir pendant des années ; une assertion fausse arrête le programme au premier appel.</li>
<li><b>Double objectif</b> : une méthode de <b>débogage</b> (l'<code>AssertionError</code> indique quelle fonction, quelle ligne, pré- ou post-condition) et un <b>pas vers la vérification formelle</b>.</li>
</ul>

<h3>Résumé à retenir</h3>
<div class="retenir"><span class="bt">Ce qu'il faut savoir par cœur</span>
<ul class="sum">
<li>Spécification = <b>types + pré-condition (sur les paramètres) + post-condition (sur le retour et les paramètres)</b>, en expressions booléennes.</li>
<li>Contrat : si le client respecte la pré, le prestataire garantit la post. Pré trop faible : le <b>prestataire</b> perd ; post trop faible : le <b>client</b> perd.</li>
<li>Test de propriété : <code>assert pre, 'Pre-condition'</code> en début, <code>assert post, 'Post-condition'</code> juste avant l'<b>unique</b> <code>return</code> ; <b>paramètres non modifiés</b> (sauf tableaux).</li>
<li>Exemples : division euclidienne <code>a&gt;=0 and b&gt;0</code> / <code>a==q*b+r and 0&lt;=r&lt;b</code> ; maximum <code>len(liste)&gt;0</code> / <code>est_membre and est_majorant</code>.</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Qu'est-ce qu'une pré-condition ?", c: ["ce que le résultat doit vérifier", "ce que les paramètres doivent vérifier pour que le problème soit résoluble", "le type de la fonction", "un commentaire placé avant la fonction"], r: 1, e: "La pré-condition porte sur les paramètres (ex. b > 0). La condition sur le résultat est la post-condition." },
  { id: "q2", q: "Que doit faire intervenir une post-condition ?", c: ["uniquement le résultat", "le résultat ET les paramètres", "uniquement les types", "le code de la fonction"], r: 1, e: "« Le résultat est un entier » ne dit rien : la post-condition relie le résultat aux paramètres (a == q*b + r)." },
  { id: "q3", q: "Que contient une spécification de fonction ?", c: ["le code de la fonction", "les types, la pré-condition et la post-condition", "uniquement des exemples", "les tests unitaires"], r: 1, e: "Spécification = types des paramètres et du retour + pré-condition + post-condition. Rien de plus, rien de moins." },
  { id: "q4", q: "Que garantit le prestataire (le codeur) ?", c: ["que la fonction ne plante jamais, quels que soient les paramètres", "que, si le client respecte la pré-condition, la post-condition est vérifiée", "que la fonction est la plus rapide", "que les paramètres sont valides"], r: 1, e: "C'est la clause « dès lors que » : sans respect de la pré-condition par le client, le prestataire n'est plus tenu à rien." },
  { id: "q5", q: "Si l'on appelle division_euclidienne(10, 0) avec la pré-condition b > 0, qui est fautif ?", c: ["le prestataire (la fonction)", "le client (l'appelant)", "personne", "Python"], r: 1, e: "Le client a violé la pré-condition : l'AssertionError « Pre-condition » indique que la faute est chez l'appelant." },
  { id: "q6", q: "Quelle est la bonne pré-condition de la division euclidienne sur les entiers positifs ?", c: ["a >= 0 and b >= 0", "a >= 0 and b > 0", "b == 0", "a > b"], r: 1, e: "b doit être strictement positif : pour b = 0 la post-condition 0 <= r < b serait impossible." },
  { id: "q7", q: "Pré-condition trop faible avec post-condition exigeante : qui perd ?", c: ["le client", "le prestataire (il promet l'impossible)", "personne", "les deux"], r: 1, e: "Le codeur s'est engagé sur une promesse qu'aucune implémentation ne peut tenir (cas b = 0 autorisé)." },
  { id: "q8", q: "Post-condition trop faible (ex. seulement a == q*b + r) : qui perd ?", c: ["le prestataire", "le client (résultat inutile accepté)", "personne", "Python"], r: 1, e: "Un prestataire paresseux peut renvoyer q = 0, r = a : le contrat est honoré à la lettre mais le résultat est inutile." },
  { id: "q9", q: "Où place-t-on la pré-condition et la post-condition dans un test de propriété ?", c: ["la pré-condition en début de fonction, la post-condition juste avant l'unique return", "les deux au début", "les deux dans le programme principal", "la post-condition en début, la pré-condition en fin"], r: 0, e: "Structure imposée : assert pre en tout début, code de la fonction, assert post en toute fin, puis return." },
  { id: "q10", q: "Pourquoi les paramètres ne doivent-ils pas être modifiés ?", c: ["Python l'interdit", "sinon la post-condition ne peut plus être vérifiée correctement (la donnée de référence est perdue)", "pour économiser la mémoire", "pour que le code soit plus court"], r: 1, e: "Si on écrase a, la post-condition « a == q*b + r » compare le résultat à une valeur qui n'est plus la donnée d'origine." },
  { id: "q11", q: "Pourquoi une seule instruction return, juste après la post-condition ?", c: ["pour que la fonction soit plus rapide", "pour que la post-condition soit toujours exécutée avant de sortir", "parce que Python n'en autorise pas deux", "pour économiser une ligne"], r: 1, e: "Un return dans une boucle court-circuiterait l'assert : la fonction sortirait sans vérification." },
  { id: "q12", q: "Quelle est la post-condition naturelle de calculer_maximum(liste) ?", c: ["est_membre(liste, m) and est_majorant(liste, m)", "m == liste[0]", "est_majorant(liste, m) seul", "m > 0"], r: 0, e: "Le maximum est un élément de la liste qui majore tous les éléments : les deux clauses sont nécessaires." },
  { id: "q13", q: "Pour [1, 2, 3], la valeur m = 10 vérifie…", c: ["est_membre seulement", "est_majorant seulement", "les deux", "aucune des deux"], r: 1, e: "10 est supérieur à tous les éléments (majorant) mais n'est pas dans la liste. C'est pourquoi la clause est_membre est indispensable." },
  { id: "q14", q: "Quelle est la pré-condition de calculer_maximum ?", c: ["len(liste) > 0", "len(liste) == 0", "liste[0] > 0", "aucune"], r: 0, e: "Le maximum d'une liste vide n'existe pas : la pré-condition exige une liste non vide." },
  { id: "q15", q: "Quelle différence entre test de propriété et test unitaire ?", c: ["il n'y en a pas", "les tests de propriété vérifient à chaque appel réel avec des paramètres quelconques ; les unitaires ciblent des cas choisis", "les tests unitaires utilisent assert, pas les tests de propriété", "les tests de propriété prouvent que le code est correct pour toutes les valeurs"], r: 1, e: "Ils sont complémentaires. Seule la vérification formelle prouve pour toutes les valeurs (Dijkstra : le test montre la présence de bugs, jamais leur absence)." },
], qcm));

const exemple = {
  titre: "Spécifier une fonction : puissance entière",
  enonce: r`<p>On veut une fonction <code>puissance(x, n)</code> qui calcule \(x^n\) pour \(x\) entier et \(n\) entier naturel. (1) Écris sa spécification complète. (2) Écris les fonctions <code>verifie_pre_condition</code> et <code>verifie_post_condition</code>. (3) Cherche une implémentation <b>fausse</b> qui satisfait quand même ta post-condition : ta post-condition est-elle assez forte ?</p>`,
  corrige: r`
<p><b>Étape 1 : types.</b> <code>x : int</code>, <code>n : int</code>, retour <code>p : int</code>.</p>
<p><b>Étape 2 : pré-condition (que doivent vérifier les paramètres pour que le problème soit résoluble ?).</b> L'exposant doit être un entier naturel : <code>n &gt;= 0</code>. (On évite \(0^0\) et les exposants négatifs qui ne donnent pas d'entiers.) Si on veut aussi écarter \(0^0\) : <code>n &gt;= 0 and (x != 0 or n &gt; 0)</code>. On choisit <code>n &gt;= 0</code> et on précise que \(x^0 = 1\).</p>
<p><b>Étape 3 : post-condition (relie le résultat aux paramètres, sans recalculer par la même méthode).</b> On veut une propriété caractéristique de \(p = x^n\). Une propriété vérifiable sans refaire le calcul : <code>p == x**n</code> (Python sait calculer \(x^n\) autrement, par exemple avec l'opérateur <code>**</code>, c'est un calcul <i>différent</i> de ta boucle). Pour \(n = 0\), \(p = 1\).</p>
<pre><code>def verifie_pre_condition(x, n):
    return n >= 0

def verifie_post_condition(x, n, p):      # parametres ET retour
    return p == x ** n</code></pre>
<p><b>Étape 4 : la fonction avec ses assertions (une seule sortie).</b></p>
<pre><code>def puissance(x, n):
    assert verifie_pre_condition(x, n), 'Pre-condition'
    p = 1
    for _ in range(n):
        p = p * x
    assert verifie_post_condition(x, n, p), 'Post-condition'
    return p</code></pre>
<p><b>Étape 5 : la post-condition est-elle assez forte ?</b> Cherchons une implémentation fausse qui passerait : une fonction qui renvoie toujours <code>x ** n</code> « de façon différente » passe, mais c'est <b>correct</b>. Une fonction qui renvoie autre chose que \(x^n\) est <b>rejetée</b> : la post-condition caractérise \(x^n\) exactement (pas de valeur fausse qui la vérifie). Elle est donc assez forte.<br>Remarque : si on avait écrit seulement <code>p &gt;= 0</code> (« le résultat est positif »), <code>puissance(2, 3)</code> pourrait renvoyer 5 sans erreur : post-condition <b>trop faible</b>, le client perd.</p>
<p><b>À retenir :</b> pré = ce qu'il faut pour que le problème ait une réponse ; post = relie le retour aux paramètres et ne laisse passer que la bonne réponse ; test final : « existe-t-il une valeur fausse qui passe ? ».</p>`,
};

const exos = [
  { id: "e1", titre: "Pré, post et qui perd ?", enonce: r`<p>Pour <code>racine_entiere(n)</code> qui renvoie la partie entière de \(\sqrt n\) (\(n\) entier), (1) écris une spécification ; (2) indique qui perd si la pré-condition est <code>True</code> ; (3) indique qui perd si la post-condition est <code>r &gt;= 0</code>.</p>`, indice: "r est la racine entière de n si r² ≤ n < (r+1)².", corrige: r`<p>(1) Pré : <code>n &gt;= 0</code> ; post : <code>r &gt;= 0 and r*r &lt;= n &lt; (r+1)*(r+1)</code>. (2) Pré <code>True</code> : elle autorise n &lt; 0, pour lequel aucune racine entière n'existe : le <b>prestataire perd</b> (promesse intenable). (3) Post <code>r &gt;= 0</code> : trop faible, la fonction peut renvoyer 0 pour tout n : le <b>client perd</b>.</p>` },
  { id: "e2", titre: "Trouver ce qui manque", enonce: r`<p>Pour <code>est_trie(liste)</code> (liste triée par ordre croissant), on propose la post-condition <code>resultat == True or resultat == False</code>. Pourquoi est-elle inutile ? Propose-en une meilleure en utilisant une fonction auxiliaire.</p>`, indice: "Pour toute fonction renvoyant un booléen, la post-condition proposée est toujours vraie.", corrige: r`<p>Elle est <b>toujours vraie</b> (un booléen est True ou False) : aucune information, post-condition trop faible. Meilleure : <code>resultat == verifie_croissant(liste)</code> où <code>verifie_croissant</code> parcourt les paires voisines et vérifie <code>liste[i] &lt;= liste[i+1]</code> ; ou, plus précisément, <code>resultat == (pour tout i : liste[i] &lt;= liste[i+1])</code>.</p>` },
  { id: "e3", titre: "Respecter les deux règles", enonce: r`<p>Cette fonction viole les règles d'écriture des tests de propriété. Repère les fautes et corrige :<pre><code>def moyenne_entiere(a, b):
    assert a >= 0 and b >= 0, 'Pre-condition'
    a = a + b
    if a == 0:
        return 0
    m = a // 2
    assert 2*m &lt;= a, 'Post-condition'
    return m</code></pre></p>`, indice: "Qui est modifié ? Combien de return ? La post-condition parle-t-elle de la donnée d'origine ?", corrige: r`<p>Fautes : (1) <code>a</code> est écrasé (règle 1) : la post-condition compare à la mauvaise valeur. (2) Deux <code>return</code> dont un avant la post-condition (règle 2). (3) La post-condition <code>2*m &lt;= a</code> est trop faible (m = 0 la satisfait).</p>
<pre><code>def moyenne_entiere(a, b):
    assert a >= 0 and b >= 0, 'Pre-condition'
    somme = a + b
    m = somme // 2
    assert m == (a + b) // 2 and 2*m &lt;= a + b &lt; 2*m + 2, 'Post-condition'
    return m</code></pre>` },
  { id: "e4", titre: "Division euclidienne sur les relatifs", enonce: r`<p>Écris la spécification de la division euclidienne pour \(a,b\in\mathbb{Z}\) (reste positif). Calcule les résultats attendus pour \((7,-3)\) et \((-7,3)\), et compare avec <code>divmod</code> de Python.</p>`, indice: "Il faut 0 ≤ r < |b| et a = q·b + r.", corrige: r`<p>Pré : <code>b != 0</code> ; post : <code>a == q*b + r and 0 &lt;= r &lt; abs(b)</code>. Pour \((7,-3)\) : \(7=(-3)(-2)+1\), donc \((q,r)=(-2,1)\) ; Python donne <code>divmod(7,-3) = (-3,-2)</code> (reste du signe de b) : le reste \(-2\) ne vérifie pas \(0\le r&lt;|b|\). Pour \((-7,3)\) : \(-7=3(-3)+2\), \((q,r)=(-3,2)\) ; Python donne bien \((-3,2)\) ici.</p>` },
];

export default {
  id: "algo1-2",
  duree: "environ 50 min de lecture",
  objectifs: [
    "Définir pré-condition, post-condition, spécification, contrat et implémentation.",
    "Écrire la spécification d'une fonction (types, pré, post) sous forme d'expressions booléennes.",
    "Dire qui perd au contrat quand la pré ou la post-condition est trop faible.",
    "Écrire un test de propriété avec assert en respectant les deux règles (paramètres constants, un seul return).",
    "Compléter les fonctions verifie_pre_condition / verifie_post_condition comme à l'examen.",
  ],
  savoirFaire: [
    "Savoir écrire une fonction Python avec boucles et conditions (cours 1).",
    "Savoir utiliser assert et les booléens (and, or, not) et les comparaisons enchaînées 0 <= r < b.",
    "Connaître la division euclidienne : a = b×q + r avec 0 ≤ r < b.",
    "Savoir écrire des fonctions auxiliaires qui parcourent une liste.",
  ],
  cours, controles, exemple, exos,
};
