// Cours « Logique et raisonnements » (Math1-bases2, cours 1). Sources (jamais modifiées) : bases2 cm-1, cm-2, td-1, polycopié chap. 1, feuille 1.
import { rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/bases2-1.js";
import { EXOS } from "../bases2.exos.js";
const r = String.raw;

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Les mathématiques ont leur propre grammaire : des <b>phrases</b> qui sont vraies ou fausses (les <i>propositions</i>), des <b>mots de liaison</b> (« et », « ou », « non », « implique », « équivaut »), des <b>quantificateurs</b> (« pour tout », « il existe ») et des <b>méthodes de preuve</b> (contraposée, absurde, récurrence…). Ce cours t'apprend à lire, écrire et <b>nier</b> correctement une phrase mathématique, puis à <b>prouver</b> proprement. Tout le reste du semestre (ensembles, applications) s'appuie dessus.</div>

<h3>1. Les propositions et les connecteurs</h3>
<div class="def"><span class="bt">Définition · Proposition</span>Une <b>proposition</b> (ou assertion) est une phrase mathématique bien formée qui est <b>soit vraie, soit fausse</b> (jamais les deux). Exemples : « \(2+2=4\) » (vraie), « \(3>5\) » (fausse). « \(x>5\) » n'est <b>pas</b> une proposition tant qu'on ne sait pas qui est \(x\) : c'est un <i>prédicat</i> (voir partie 4).</div>
<div class="note"><span class="bt">Le vocabulaire des textes de maths</span>
<ul>
<li><b>Axiome</b> : énoncé supposé vrai sans preuve (point de départ). <b>Définition</b> : on donne un nom à des objets.</li>
<li><b>Théorème</b> : proposition démontrée. <b>Lemme</b> : petit théorème qui sert à en démontrer un plus gros. <b>Corollaire</b> : conséquence directe d'un théorème.</li>
<li><b>Conjecture</b> : proposition qu'on croit vraie mais qu'on n'a pas encore prouvée.</li>
</ul></div>

<h4>La négation « non »</h4>
<div class="def"><span class="bt">Définition</span>\(\neg P\) (« non \(P\) ») est <b>vraie quand \(P\) est fausse</b>, et fausse quand \(P\) est vraie.</div>
<div class="warn"><span class="bt">Attention · nier n'est pas « dire le contraire »</span>La négation de « cet objet est blanc » n'est pas « cet objet est noir » mais « cet objet n'est pas blanc » (il peut être rouge). De même, la négation de « \(f\) est la fonction nulle » est « \(f\) <b>n'est pas</b> nulle », c'est-à-dire « il existe au moins un \(x\) où \(f(x)\ne0\) », et surtout pas « \(f\) ne s'annule jamais ».</div>

<h4>« et » et « ou »</h4>
<ul>
<li>\(P\wedge Q\) (« \(P\) et \(Q\) ») est vraie <b>seulement si les deux sont vraies</b>.</li>
<li>\(P\vee Q\) (« \(P\) ou \(Q\) ») est vraie <b>si au moins l'une</b> des deux est vraie. C'est un « ou » <b>inclusif</b> : il reste vrai si les deux le sont (≠ « fromage ou dessert »).</li>
</ul>

<h4>L'implication « \(\Rightarrow\) » et l'équivalence « \(\Leftrightarrow\) »</h4>
<div class="def"><span class="bt">Définition · Implication</span>\(P\Rightarrow Q\) se lit « si \(P\) alors \(Q\) ». Elle n'est <b>fausse que dans un seul cas</b> : \(P\) vraie et \(Q\) fausse. Dans tous les autres cas, elle est vraie.</div>
<div class="def"><span class="bt">Définition · Équivalence</span>\(P\Leftrightarrow Q\) est vraie quand \(P\) et \(Q\) ont <b>la même valeur de vérité</b> (toutes deux vraies, ou toutes deux fausses). Elle joue pour les propositions le rôle de « = » pour les nombres.</div>
<table class="tbl">
<tr><th>\(P\)</th><th>\(Q\)</th><th>\(P\wedge Q\)</th><th>\(P\vee Q\)</th><th>\(P\Rightarrow Q\)</th><th>\(P\Leftrightarrow Q\)</th></tr>
<tr><td>V</td><td>V</td><td>V</td><td>V</td><td>V</td><td>V</td></tr>
<tr><td>V</td><td>F</td><td>F</td><td>V</td><td><b style="color:var(--ko)">F</b></td><td>F</td></tr>
<tr><td>F</td><td>V</td><td>F</td><td>V</td><td>V</td><td>F</td></tr>
<tr><td>F</td><td>F</td><td>F</td><td>F</td><td>V</td><td>V</td></tr>
</table>
<div class="warn"><span class="bt">Attention · « faux ⇒ n'importe quoi » est vrai</span>Si \(P\) est <b>fausse</b>, \(P\Rightarrow Q\) est <b>vraie</b>, quelle que soit \(Q\). « Si \(0=1\) alors \(0\times0=1\times0\) » est une implication <b>vraie</b>. Pense à une promesse : « si tu réussis, je t'offre un cadeau ». Elle n'est trahie que si tu réussis et que je n'offre rien.<br><b>Ne confonds pas « \(\Rightarrow\) » et « donc »</b> : « si j'ai la jambe cassée, je ne peux pas courir » n'affirme pas que j'ai la jambe cassée.</div>

<h3>2. Les équivalences à connaître par cœur</h3>
<div class="retenir"><span class="bt">Règles de calcul propositionnel</span>
<ul class="sum">
<li><b>Double négation</b> : \(\neg\neg P\Leftrightarrow P\). <b>Tiers exclu</b> : \(P\vee\neg P\) est toujours vraie.</li>
<li><b>Lois de De Morgan</b> : \(\neg(P\wedge Q)\Leftrightarrow\neg P\vee\neg Q\) et \(\neg(P\vee Q)\Leftrightarrow\neg P\wedge\neg Q\). <i>(On nie chaque morceau et on échange « et » ↔ « ou ».)</i></li>
<li><b>Distributivité</b> : \(P\wedge(Q\vee R)\Leftrightarrow(P\wedge Q)\vee(P\wedge R)\) et \(P\vee(Q\wedge R)\Leftrightarrow(P\vee Q)\wedge(P\vee R)\).</li>
<li><b>Implication en « ou »</b> : \((P\Rightarrow Q)\Leftrightarrow(\neg P\vee Q)\).</li>
<li><b>Négation d'une implication</b> : \(\neg(P\Rightarrow Q)\Leftrightarrow(P\wedge\neg Q)\). (La négation d'une implication n'est <b>pas</b> une implication.)</li>
<li><b>Contraposée</b> : \((P\Rightarrow Q)\Leftrightarrow(\neg Q\Rightarrow\neg P)\).</li>
<li><b>Transitivité</b> : si \(P\Rightarrow Q\) et \(Q\Rightarrow R\), alors \(P\Rightarrow R\).</li>
<li><b>Équivalence en deux implications</b> : \((P\Leftrightarrow Q)\Leftrightarrow\big((P\Rightarrow Q)\wedge(Q\Rightarrow P)\big)\).</li>
</ul></div>
<div class="ex"><span class="bt">Contraposée ou réciproque ? (ne pas confondre)</span>Pour \(P\Rightarrow Q\) : la <b>contraposée</b> \(\neg Q\Rightarrow\neg P\) est <b>équivalente</b> (toujours vraie en même temps). La <b>réciproque</b> \(Q\Rightarrow P\) ne l'est <b>pas</b> en général.<br>Exemple : \(P\) = « \(x=2\) », \(Q\) = « \(x^2=4\) ». \(P\Rightarrow Q\) est vraie. Contraposée : « si \(x^2\ne4\) alors \(x\ne2\) » (vraie). Réciproque : « si \(x^2=4\) alors \(x=2\) » (<b>fausse</b> : \(x=-2\)).</div>
<div class="ex"><span class="bt">Condition nécessaire, condition suffisante</span>Si \(P\Rightarrow Q\) : \(P\) est une condition <b>suffisante</b> pour \(Q\) (il suffit d'avoir \(P\)), et \(Q\) est une condition <b>nécessaire</b> pour \(P\) (sans \(Q\), pas de \(P\)). Si \(P\Leftrightarrow Q\) : condition <b>nécessaire et suffisante</b> (CNS).<br>« Être un carré » \(\Rightarrow\) « être un rectangle » : être un carré <i>suffit</i> pour être un rectangle ; être un rectangle est <i>nécessaire</i> pour être un carré.</div>

<h3>3. Les quantificateurs</h3>
<div class="def"><span class="bt">Définition · Prédicat</span>Un <b>prédicat</b> \(P(x)\) sur un ensemble \(E\) est une phrase qui devient une proposition (vraie ou fausse) quand on remplace \(x\) par un élément de \(E\).</div>
<table class="tbl">
<tr><th>Symbole</th><th>Se lit</th><th>Signifie</th></tr>
<tr><td>\(\forall x\in E,\ P(x)\)</td><td>pour tout \(x\) de \(E\)…</td><td>\(P(x)\) est vraie <b>pour chaque</b> \(x\)</td></tr>
<tr><td>\(\exists x\in E,\ P(x)\)</td><td>il existe \(x\) de \(E\)…</td><td>\(P(x)\) est vraie pour <b>au moins un</b> \(x\)</td></tr>
<tr><td>\(\exists!\,x\in E,\ P(x)\)</td><td>il existe un unique…</td><td>pour <b>exactement un</b> \(x\)</td></tr>
</table>
<div class="note"><span class="bt">Variable muette</span>Dans \(\forall x\in E,\ P(x)\), la lettre \(x\) est <b>muette</b> : on peut la renommer (\(\forall t,P(t)\)) sans changer le sens. Elle n'existe que dans la phrase.</div>

<h4>Comment prouver</h4>
<div class="retenir"><span class="bt">Méthode</span>
<ul>
<li><b>Prouver « \(\forall x\in E,\ P(x)\) »</b> : on <b>fixe</b> un \(x\) <i>quelconque</i> de \(E\) (« soit \(x\in E\) ») et on montre \(P(x)\), sans rien supposer de plus sur \(x\).</li>
<li><b>Prouver « \(\exists x\in E,\ P(x)\) »</b> : le plus souvent on <b>donne explicitement</b> un \(x\) qui convient et on vérifie.</li>
<li><b>Réfuter « \(\forall x,\ P(x)\) »</b> : on donne un <b>contre-exemple</b> (un seul \(x\) où \(P(x)\) échoue suffit).</li>
</ul></div>
<div class="ex"><span class="bt">Exemple rédigé · \(\forall\varepsilon>0,\ \exists\rho\in\mathbb{Q},\ 0<\rho<\varepsilon\)</span>« Soit \(\varepsilon>0\). Posons \(k=\left\lfloor-\dfrac{\ln\varepsilon}{\ln10}\right\rfloor+1\) et \(\rho=10^{-k}\). Alors \(\rho\in\mathbb{Q}\), \(\rho>0\) et \(k>-\dfrac{\ln\varepsilon}{\ln10}\), donc \(10^{-k}<\varepsilon\). »<br><i>L'ordre compte : \(\varepsilon\) est donné d'abord, puis on <b>choisit</b> \(\rho\) en fonction de lui.</i></div>

<h4>Nier une phrase avec quantificateurs</h4>
<div class="thm"><span class="bt">Règle</span>\(\neg\big(\forall x,\ P(x)\big)\Leftrightarrow\exists x,\ \neg P(x)\) et \(\neg\big(\exists x,\ P(x)\big)\Leftrightarrow\forall x,\ \neg P(x)\).<br><b>Pour nier une phrase longue</b> : on lit de gauche à droite, on change chaque \(\forall\) en \(\exists\) et chaque \(\exists\) en \(\forall\), et <b>à la fin</b> on nie le prédicat.</div>
<div class="ex"><span class="bt">Exemples résolus</span>
<ul>
<li>\(\forall x\in\mathbb{R},\ x^2<0\) (fausse : \(x=0\)). Négation : \(\exists x\in\mathbb{R},\ x^2\ge0\) (vraie).</li>
<li>\(\forall\varepsilon>0,\ \exists q\in\mathbb{Q},\ 0<q<\varepsilon\). Négation : \(\exists\varepsilon>0,\ \forall q\in\mathbb{Q},\ \neg(0<q<\varepsilon)\), c'est-à-dire \(q\le0\) <b>ou</b> \(q\ge\varepsilon\).</li>
</ul></div>
<table class="tbl">
<tr><th>Pour \(f:\mathbb{R}\to\mathbb{R}\)</th><th>Écriture</th></tr>
<tr><td>\(f\) est nulle</td><td>\(\forall x,\ f(x)=0\)</td></tr>
<tr><td>\(f\) n'est pas nulle</td><td>\(\exists x,\ f(x)\ne0\)</td></tr>
<tr><td>\(f\) s'annule</td><td>\(\exists x,\ f(x)=0\)</td></tr>
<tr><td>\(f\) ne s'annule jamais</td><td>\(\forall x,\ f(x)\ne0\)</td></tr>
</table>
<p class="small muted">Ce sont <b>quatre notions différentes</b> : « pas nulle » n'est pas « ne s'annule jamais ».</p>

<h4>Plusieurs quantificateurs : l'ordre compte</h4>
<div class="warn"><span class="bt">À ne jamais oublier</span>On peut échanger deux \(\forall\) consécutifs ou deux \(\exists\) consécutifs, mais <b>jamais un \(\forall\) avec un \(\exists\)</b>.
<ul>
<li>\(\forall x\,\exists y,\ P(x,y)\) : « <b>pour chaque</b> \(x\), on trouve un \(y\) » — \(y\) peut <b>dépendre de</b> \(x\).</li>
<li>\(\exists y\,\forall x,\ P(x,y)\) : « <b>un même</b> \(y\) marche pour tous les \(x\) ».</li>
</ul>
Exemple : \(\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ y>x\) est <b>vraie</b> (\(y=x+1\)). \(\exists y\in\mathbb{R},\ \forall x\in\mathbb{R},\ y>x\) est <b>fausse</b> (il n'y a pas de plus grand réel). On a toujours \(\exists y\forall x\Rightarrow\forall x\exists y\), jamais l'inverse.</div>
<div class="ex"><span class="bt">« \(f\) est constante »</span>s'écrit \(\exists c\in\mathbb{R},\ \forall x,\ f(x)=c\). La phrase \(\forall x,\ \exists c,\ f(x)=c\) est <b>toujours vraie</b> (prendre \(c=f(x)\)) : elle ne dit rien !</div>

<h4>Quantificateurs et « et / ou »</h4>
<ul>
<li>\(\forall x,(P\wedge Q)\Leftrightarrow(\forall x,P)\wedge(\forall x,Q)\) et \(\exists x,(P\vee Q)\Leftrightarrow(\exists x,P)\vee(\exists x,Q)\).</li>
<li>\((\forall x,P)\vee(\forall x,Q)\Rightarrow\forall x,(P\vee Q)\) mais <b>pas la réciproque</b> : tout entier est pair ou impair, mais ce n'est pas « tous pairs » ou « tous impairs ».</li>
<li>\(\exists x,(P\wedge Q)\Rightarrow(\exists x,P)\wedge(\exists x,Q)\) mais <b>pas la réciproque</b> : il existe \(x\) avec \(\sin x=0\) et il existe \(x\) avec \(\cos x=0\), mais aucun \(x\) ne vérifie les deux à la fois.</li>
</ul>

<h3>4. Les méthodes de raisonnement</h3>
<table class="tbl">
<tr><th>Méthode</th><th>Quand l'utiliser</th><th>Principe</th></tr>
<tr><td><b>Contre-exemple</b></td><td>réfuter un « pour tout »</td><td>exhiber un cas où ça échoue</td></tr>
<tr><td><b>Directe (déductive)</b></td><td>cas général</td><td>\(P\Rightarrow P_1\Rightarrow\dots\Rightarrow Q\)</td></tr>
<tr><td><b>Contraposée</b></td><td>\(\neg Q\) donne plus de prise que \(P\)</td><td>montrer \(\neg Q\Rightarrow\neg P\)</td></tr>
<tr><td><b>Absurde</b></td><td>prouver qu'une chose est impossible</td><td>supposer \(\neg P\), aboutir à une contradiction</td></tr>
<tr><td><b>Récurrence</b></td><td>propriété pour tout entier \(n\)</td><td>initialisation + hérédité</td></tr>
<tr><td><b>Analyse / synthèse</b></td><td>résoudre une équation (trouver les solutions)</td><td>condition nécessaire, puis vérification</td></tr>
<tr><td><b>Double inclusion</b></td><td>égalité d'ensembles</td><td>\(A\subseteq B\) et \(B\subseteq A\) (cours suivant)</td></tr>
</table>

<h4>4.1 Contraposée</h4>
<div class="ex"><span class="bt">Exemple · \(ab\) impair \(\Rightarrow\) \(a\) et \(b\) impairs</span>On prouve la contraposée : « si \(a\) est pair <b>ou</b> \(b\) est pair, alors \(ab\) est pair ». (La négation de « \(a\) et \(b\) impairs » est « \(a\) pair <b>ou</b> \(b\) pair » : De Morgan.) Si \(a=2k\), alors \(ab=2kb\) est pair. Même chose si \(b\) est pair. \(\square\)</div>

<h4>4.2 Absurde</h4>
<div class="ex"><span class="bt">Exemple classique · \(\sqrt2\) est irrationnel</span>Supposons <b>par l'absurde</b> \(\sqrt2=\dfrac ab\) avec \(a,b\) entiers <b>premiers entre eux</b>. Alors \(2b^2=a^2\), donc \(a^2\) est pair, donc \(a\) est pair (si \(a\) était impair, \(a^2\) le serait). Écrivons \(a=2a'\) : \(2b^2=4a'^2\), soit \(b^2=2a'^2\), donc \(b\) est pair aussi. Alors \(a\) et \(b\) sont tous deux pairs : <b>contradiction</b> avec « premiers entre eux ». Donc \(\sqrt2\notin\mathbb{Q}\). \(\square\)</div>

<h4>4.3 Récurrence</h4>
<div class="retenir"><span class="bt">Méthode · récurrence simple</span>Pour montrer \(\forall n\ge n_0,\ P_n\) :
<ol class="steps">
<li><b>Initialisation</b> : vérifier \(P_{n_0}\).</li>
<li><b>Hérédité</b> : <i>soit \(n\ge n_0\) fixé</i>, <b>supposer</b> \(P_n\) (hypothèse de récurrence) et en déduire \(P_{n+1}\).</li>
<li><b>Conclusion</b> : par récurrence, \(P_n\) est vraie pour tout \(n\ge n_0\).</li>
</ol>
Variantes : <b>récurrence forte</b> (on suppose \(P_k\) pour tous les \(k\le n\)) ; <b>double</b> (on utilise \(P_n\) et \(P_{n+1}\) pour \(P_{n+2}\)).</div>
<div class="ex"><span class="bt">Exemple · \(\displaystyle\sum_{k=0}^{n}k=\frac{n(n+1)}2\)</span><b>Init.</b> \(n=0\) : \(0=\frac{0\cdot1}2\) ✓. <b>Hérédité.</b> Si \(\sum_{k=0}^nk=\frac{n(n+1)}2\), alors \(\sum_{k=0}^{n+1}k=\frac{n(n+1)}2+(n+1)=\frac{(n+1)(n+2)}2\) ✓. <b>Conclusion.</b> La formule est vraie pour tout \(n\in\mathbb{N}\).</div>
<div class="warn"><span class="bt">Piège</span>Sans initialisation, la récurrence prouve n'importe quoi (« \(n=n+1\) » est héréditaire !). Et dans l'hérédité, on suppose \(P_n\) pour <b>un</b> \(n\) fixé, pas pour tous.</div>

<h4>4.4 Analyse / synthèse (et équivalences)</h4>
<div class="retenir"><span class="bt">Méthode · résoudre une équation avec une racine carrée</span>
<ol class="steps">
<li><b>Analyse</b> : on suppose que \(x\) est solution et on <b>en déduit</b> une liste de valeurs possibles (<i>condition nécessaire</i>).</li>
<li><b>Synthèse</b> : on <b>vérifie</b> chacune de ces valeurs dans l'équation de départ (<i>condition suffisante</i>).</li>
</ol></div>
<div class="ex"><span class="bt">Exemple · \(x=\sqrt{2-x}\)</span><b>Analyse.</b> Si \(x\) est solution, \(x^2=2-x\), donc \(x^2+x-2=0\), donc \(x\in\{1,-2\}\). <b>Synthèse.</b> \(x=1\) : \(\sqrt{2-1}=1\) ✓. \(x=-2\) : \(\sqrt4=2\ne-2\) ✗ (une racine carrée est positive). Donc \(S=\{1\}\).<br><i>Par équivalences</i> : \(x=\sqrt{2-x}\Leftrightarrow(x^2=2-x\text{ et }x\ge0)\Leftrightarrow(x\in\{1,-2\}\text{ et }x\ge0)\Leftrightarrow x=1\). Plus court, mais il faut <b>garder l'équivalence à chaque ligne</b> (ici, ne pas oublier \(x\ge0\)).</div>
<div class="warn"><span class="bt">Piège classique</span>Élever au carré est une <b>implication</b>, pas une équivalence : \(a=b\Rightarrow a^2=b^2\) mais pas l'inverse. C'est pourquoi la synthèse (vérification) est indispensable.</div>

<h3>5. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Ce qu'il faut savoir par cœur</span>
<ul class="sum">
<li>\(P\Rightarrow Q\) n'est fausse que si \(P\) vraie et \(Q\) fausse ; elle équivaut à \(\neg P\vee Q\) et à sa contraposée \(\neg Q\Rightarrow\neg P\) (pas à sa réciproque).</li>
<li>\(\neg(P\Rightarrow Q)\Leftrightarrow P\wedge\neg Q\) ; De Morgan : \(\neg(P\wedge Q)\Leftrightarrow\neg P\vee\neg Q\), \(\neg(P\vee Q)\Leftrightarrow\neg P\wedge\neg Q\).</li>
<li>Négation : \(\forall\leftrightarrow\exists\), on nie le prédicat à la fin. L'ordre \(\forall\exists\) / \(\exists\forall\) change le sens.</li>
<li>\(\forall\) : fixer un \(x\) quelconque ; \(\exists\) : donner un exemple ; \(\forall\) faux : contre-exemple.</li>
<li>Récurrence : initialisation, hérédité, conclusion. Absurde : supposer le contraire, trouver une contradiction. Analyse/synthèse pour les équations.</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Quand l'implication \\(P\\Rightarrow Q\\) est-elle fausse ?", c: ["quand \\(P\\) est fausse", "quand \\(P\\) est vraie et \\(Q\\) est fausse", "quand \\(Q\\) est fausse", "quand \\(P\\) et \\(Q\\) sont fausses"], r: 1, e: "C'est le seul cas fautif (une promesse non tenue). Si \\(P\\) est fausse, l'implication est vraie quelle que soit \\(Q\\)." },
  { id: "q2", q: "L'implication « si \\(0=1\\), alors \\(0\\times0=1\\times0\\) » est…", c: ["fausse", "vraie", "ni vraie ni fausse", "impossible à décider"], r: 1, e: "L'hypothèse \\(0=1\\) est fausse, donc l'implication est vraie (faux implique n'importe quoi)." },
  { id: "q3", q: "Quelle est la négation de \\(P\\Rightarrow Q\\) ?", c: ["\\(\\neg P\\Rightarrow\\neg Q\\)", "\\(Q\\Rightarrow P\\)", "\\(P\\wedge\\neg Q\\)", "\\(\\neg P\\vee Q\\)"], r: 2, e: "\\(P\\Rightarrow Q\\equiv\\neg P\\vee Q\\) ; on nie avec De Morgan : \\(P\\wedge\\neg Q\\). La négation d'une implication n'est pas une implication." },
  { id: "q4", q: "Quelle est la contraposée de \\(P\\Rightarrow Q\\) ?", c: ["\\(Q\\Rightarrow P\\)", "\\(\\neg P\\Rightarrow\\neg Q\\)", "\\(\\neg Q\\Rightarrow\\neg P\\)", "\\(P\\Rightarrow\\neg Q\\)"], r: 2, e: "La contraposée est \\(\\neg Q\\Rightarrow\\neg P\\), équivalente à l'implication. A est la réciproque, B la « contraire »." },
  { id: "q5", q: "« \\(x=2\\Rightarrow x^2=4\\) » est vraie. Que dire de sa réciproque ?", c: ["elle est vraie aussi", "elle est fausse (\\(x=-2\\) est un contre-exemple)", "elle est équivalente à l'implication", "elle n'a pas de sens"], r: 1, e: "La réciproque « \\(x^2=4\\Rightarrow x=2\\) » est fausse : \\(x=-2\\). Réciproque et contraposée sont deux choses différentes." },
  { id: "q6", q: "Que vaut \\(\\neg(P\\vee Q)\\) ?", c: ["\\(\\neg P\\vee\\neg Q\\)", "\\(\\neg P\\wedge\\neg Q\\)", "\\(P\\wedge Q\\)", "\\(\\neg P\\Rightarrow Q\\)"], r: 1, e: "Loi de De Morgan : on nie chaque morceau et « ou » devient « et »." },
  { id: "q7", q: "Quelle est la négation de « \\(\\forall x\\in\\mathbb{R},\\ x^2>0\\) » ?", c: ["\\(\\forall x\\in\\mathbb{R},\\ x^2\\le0\\)", "\\(\\exists x\\in\\mathbb{R},\\ x^2<0\\)", "\\(\\exists x\\in\\mathbb{R},\\ x^2\\le0\\)", "\\(\\forall x\\in\\mathbb{R},\\ x^2<0\\)"], r: 2, e: "\\(\\forall\\) devient \\(\\exists\\) et on nie le prédicat : \\(\\neg(x^2>0)\\) est \\(x^2\\le0\\) (et non \\(x^2<0\\)). Elle est vraie avec \\(x=0\\)." },
  { id: "q8", q: "Quelle phrase dit « \\(f\\) n'est pas la fonction nulle » ?", c: ["\\(\\forall x,\\ f(x)\\ne0\\)", "\\(\\exists x,\\ f(x)\\ne0\\)", "\\(\\forall x,\\ f(x)=0\\)", "\\(\\exists x,\\ f(x)=0\\)"], r: 1, e: "Nulle : \\(\\forall x,f(x)=0\\). Sa négation : \\(\\exists x,f(x)\\ne0\\). La phrase A signifie « \\(f\\) ne s'annule jamais » (autre chose)." },
  { id: "q9", q: "Que peut-on dire de « \\(\\forall x\\in\\mathbb{R},\\ \\exists y\\in\\mathbb{R},\\ y>x\\) » et de « \\(\\exists y\\in\\mathbb{R},\\ \\forall x\\in\\mathbb{R},\\ y>x\\) » ?", c: ["les deux sont vraies", "la première est vraie, la seconde fausse", "la première est fausse, la seconde vraie", "les deux sont fausses"], r: 1, e: "Première : prendre \\(y=x+1\\) (\\(y\\) dépend de \\(x\\)). Seconde : il faudrait un réel plus grand que tous les réels, impossible." },
  { id: "q10", q: "Pour montrer « \\(\\forall x\\in E,\\ P(x)\\) », on…", c: ["donne un exemple d'\\(x\\) qui vérifie \\(P\\)", "fixe un \\(x\\) quelconque de \\(E\\) et on démontre \\(P(x)\\)", "suppose \\(\\neg P(x)\\) pour un \\(x\\)", "vérifie \\(P\\) pour \\(x=0\\) seulement"], r: 1, e: "Un exemple ne prouve jamais un « pour tout ». On prend un élément générique, sans rien supposer de plus." },
  { id: "q11", q: "Comment réfute-t-on « \\(\\forall n\\in\\mathbb{N},\\ n^2\\ge2n\\) » ?", c: ["avec un contre-exemple : \\(n=1\\) (\\(1<2\\))", "en le prouvant par récurrence", "c'est vrai pour \\(n=2\\), donc vrai", "on ne peut pas la réfuter"], r: 0, e: "Un seul contre-exemple suffit à réfuter un « pour tout » : \\(n=1\\) donne \\(1^2=1<2=2\\cdot1\\)." },
  { id: "q12", q: "Quelle est la négation de « \\(a\\) et \\(b\\) sont impairs » ?", c: ["\\(a\\) et \\(b\\) sont pairs", "\\(a\\) est pair ou \\(b\\) est pair", "\\(a\\) est pair et \\(b\\) est impair", "\\(ab\\) est pair et \\(a\\) est impair"], r: 1, e: "De Morgan : non(« A et B ») = « non A ou non B ». « Pas impair » = « pair ». (Pas « les deux pairs » !)" },
  { id: "q13", q: "Dans une récurrence, que ne faut-il jamais oublier ?", c: ["l'initialisation", "de supposer la propriété pour tous les \\(n\\) dans l'hérédité", "de vérifier \\(n=1000\\)", "de dériver"], r: 0, e: "Sans initialisation, on peut « prouver » des faussetés (\\(P_n:\\ n=n+1\\) est héréditaire). Et on suppose \\(P_n\\) pour un \\(n\\) fixé, pas pour tous." },
  { id: "q14", q: "Pourquoi faut-il une synthèse (vérification) pour résoudre \\(x=\\sqrt{2-x}\\) en élevant au carré ?", c: ["car élever au carré est une implication, pas une équivalence : on peut créer des solutions parasites", "car la racine carrée n'est pas dérivable", "car il y a deux inconnues", "ce n'est jamais nécessaire"], r: 0, e: "\\(a=b\\Rightarrow a^2=b^2\\) mais pas l'inverse : \\(x=-2\\) vérifie \\(x^2=2-x\\) sans vérifier \\(x=\\sqrt{2-x}\\) (racine positive)." },
  { id: "q15", q: "« \\(P\\) est une condition nécessaire pour \\(Q\\) » signifie…", c: ["\\(P\\Rightarrow Q\\)", "\\(Q\\Rightarrow P\\)", "\\(P\\Leftrightarrow Q\\)", "\\(P\\wedge Q\\) est faux"], r: 1, e: "Nécessaire : sans \\(P\\), pas de \\(Q\\), c'est-à-dire \\(Q\\Rightarrow P\\). Suffisante est l'autre sens : \\(P\\Rightarrow Q\\)." },
], qcm));

const exemple = {
  titre: "Nier et juger une phrase à quantificateurs",
  enonce: r`<p>Pour la proposition « tout réel \(x>0\) est strictement supérieur à un entier naturel \(n\) tel que \(n>1\) » : (1) l'écrire avec des symboles ; (2) dire si elle est vraie ; (3) écrire sa négation.</p>`,
  corrige: r`
<p><b>Étape 1 : traduire.</b> « Tout réel \(x>0\)… » donne \(\forall x\in\mathbb{R}_+^*\) ; « … est supérieur à un entier \(n\) tel que \(n>1\) » donne \(\exists n\in\mathbb{N},\ n>1\text{ et }x>n\). La phrase est \(\forall x>0,\ \exists n\in\mathbb{N},\ (n>1\wedge x>n)\).</p>
<p><b>Étape 2 : vraie ou fausse ?</b> Prenons \(x=\frac12\) : il faudrait un entier \(n>1\) avec \(\frac12>n\), impossible. Donc la phrase est <b>fausse</b>, et \(x=\frac12\) est un <b>contre-exemple</b>.</p>
<p><b>Étape 3 : la négation.</b> On change chaque quantificateur de gauche à droite : \(\forall\to\exists\), \(\exists\to\forall\). À la fin on nie \((n>1\wedge x>n)\) avec De Morgan : \(n\le1\) <b>ou</b> \(x\le n\). Résultat : \(\exists x>0,\ \forall n\in\mathbb{N},\ (n\le1\vee x\le n)\). Elle est <b>vraie</b> (comme il se doit : la négation d'une fausse est vraie), avec \(x=\frac12\).</p>
<p><b>À retenir :</b> traduire phrase par phrase, chercher un contre-exemple pour un « pour tout », nier de gauche à droite et appliquer De Morgan au prédicat final.</p>`,
};

const entrainement = [
  { id: "e1", titre: "Écrire, juger, nier", enonce: r`<p>Pour chaque proposition, l'écrire avec des symboles, dire si elle est vraie, écrire sa négation : (1) Tous les entiers naturels sont le carré d'un entier relatif. (2) Il existe un polynôme à coefficients réels dont une racine est positive. (3) Pour tout réel \(\epsilon>0\), il existe un rationnel strictement positif inférieur à \(\epsilon\). (4) Pour tout réel \(x\), \(x^2\) est strictement négatif.</p>`, indice: "Traduis, cherche un contre-exemple ou un exemple, puis nie de gauche à droite.", corrige: r`<ol>
<li>\(\forall n\in\mathbb{N},\ \exists m\in\mathbb{Z},\ n=m^2\). <b>Faux</b> (\(n=2\)). Négation : \(\exists n\in\mathbb{N},\ \forall m\in\mathbb{Z},\ n\ne m^2\).</li>
<li>\(\exists P\in\mathbb{R}[X],\ \exists x\ge0,\ P(x)=0\). <b>Vrai</b> (\(P=X-1\)). Négation : \(\forall P,\ \forall x\ge0,\ P(x)\ne0\).</li>
<li>\(\forall\epsilon>0,\ \exists q\in\mathbb{Q},\ 0<q<\epsilon\). <b>Vrai</b> (\(q=10^{-k}\), \(k\) grand). Négation : \(\exists\epsilon>0,\ \forall q\in\mathbb{Q},\ (q\le0\ \text{ou}\ q\ge\epsilon)\).</li>
<li>\(\forall x\in\mathbb{R},\ x^2<0\). <b>Faux</b> (\(x=0\)). Négation : \(\exists x\in\mathbb{R},\ x^2\ge0\) (vraie).</li></ol>` },
  { id: "e2", titre: "L'ordre des quantificateurs", enonce: r`<p>Pour chaque proposition, dire si elle est vraie (justifier) : (a) \(\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ x+y=0\) ; (b) \(\exists y\in\mathbb{R},\ \forall x\in\mathbb{R},\ x+y=0\) ; (c) \(\forall x\in\mathbb{N},\ \exists y\in\mathbb{N},\ y<x\) ; (d) \(\exists y\in\mathbb{N},\ \forall x\in\mathbb{N},\ y\le x\).</p>`, indice: "Dans \\(\\forall\\exists\\), le \\(y\\) peut dépendre de \\(x\\) ; dans \\(\\exists\\forall\\), un seul \\(y\\) pour tout \\(x\\).", corrige: r`<ol type="a">
<li><b>Vraie</b> : \(y=-x\).</li>
<li><b>Fausse</b> : un seul \(y\) ne peut pas valoir \(-x\) pour tous les \(x\) (si \(x=0\), \(y=0\) ; si \(x=1\), \(y=-1\)).</li>
<li><b>Fausse</b> : pour \(x=0\), il n'existe pas d'entier naturel \(y<0\).</li>
<li><b>Vraie</b> : \(y=0\) (le plus petit entier naturel).</li></ol>` },
  { id: "e3", titre: "Écrire avec des quantificateurs", enonce: r`<p>Soit \(f:\mathbb{R}\to\mathbb{R}\). Écrire avec des quantificateurs, puis la négation : (1) \(f\) est constante ; (2) \(f\) est strictement positive ; (3) \(f\) est croissante ; (4) \(f\) est majorée ; (5) \(f\) s'annule exactement une fois.</p>`, indice: "Majorée : il existe un réel \\(M\\) qui dépasse toutes les valeurs.", corrige: r`<ol>
<li>\(\exists c,\forall x,\ f(x)=c\) ; négation \(\forall c,\exists x,\ f(x)\ne c\).</li>
<li>\(\forall x,\ f(x)>0\) ; négation \(\exists x,\ f(x)\le0\).</li>
<li>\(\forall x,\forall y,\ (x\le y\Rightarrow f(x)\le f(y))\) ; négation \(\exists x,\exists y,\ (x\le y\wedge f(x)>f(y))\).</li>
<li>\(\exists M,\forall x,\ f(x)\le M\) ; négation \(\forall M,\exists x,\ f(x)>M\).</li>
<li>\(\exists!\,x,\ f(x)=0\) ; négation : « \(f\) ne s'annule jamais ou s'annule au moins deux fois » : \((\forall x,f(x)\ne0)\vee(\exists x,\exists y,\ x\ne y\wedge f(x)=f(y)=0)\).</li></ol>` },
  { id: "e4", titre: "Tableau de vérité et lois de De Morgan", enonce: r`<p>(1) Dresser le tableau de vérité de \((P\Rightarrow Q)\) et de \(\neg P\vee Q\) ; conclure. (2) Même question pour \(\neg(P\Rightarrow Q)\) et \(P\wedge\neg Q\). (3) Montrer que \(\big((P\Rightarrow Q)\wedge(Q\Rightarrow R)\big)\Rightarrow(P\Rightarrow R)\) est toujours vraie.</p>`, indice: "Il y a 4 lignes en (1)(2) et 8 lignes en (3).", corrige: r`<p>(1)(2) Pour \((P,Q)=(V,V),(V,F),(F,V),(F,F)\) : \(P\Rightarrow Q\) vaut \(V,F,V,V\) ; \(\neg P\vee Q\) vaut \(V,F,V,V\) : <b>identiques</b>. \(\neg(P\Rightarrow Q)\) vaut \(F,V,F,F\) ; \(P\wedge\neg Q\) vaut \(F,V,F,F\) : <b>identiques</b>.</p>
<p>(3) Pour que l'implication soit fausse, il faudrait \(P\Rightarrow Q\) vraie, \(Q\Rightarrow R\) vraie et \(P\Rightarrow R\) fausse, donc \(P\) vraie et \(R\) fausse. Alors \(Q\) doit être vraie (car \(P\Rightarrow Q\)) puis \(R\) vraie (car \(Q\Rightarrow R\)) : contradiction avec \(R\) fausse. L'énoncé est toujours vrai (transitivité).</p>` },
  { id: "e5", titre: "Équivalence entre deux propositions", enonce: r`<p>Les propositions \(\forall x\in\mathbb{R},\ (x\le1\Rightarrow x^2\le1)\) et \(\forall x\in\mathbb{R},\ (x^2\le1\Rightarrow x\le1)\) sont-elles vraies ? Même question pour \(\forall x,\ (x^2\le1\Leftrightarrow-1\le x\le1)\).</p>`, indice: "Cherche un contre-exemple pour la première avec un \\(x\\) très négatif.", corrige: r`<p>Première : <b>fausse</b>, \(x=-2\) vérifie \(x\le1\) mais \(x^2=4>1\). Deuxième : <b>vraie</b>, si \(x^2\le1\) alors \(|x|\le1\) donc \(x\le1\). Troisième : <b>vraie</b>, \(x^2\le1\Leftrightarrow|x|\le1\Leftrightarrow-1\le x\le1\).</p>` },
  { id: "e6", titre: "Quatre récurrences", enonce: r`<p>Démontrer par récurrence : (1) \(\displaystyle\sum_{k=1}^nk^2=\frac{n(n+1)(2n+1)}6\) ; (2) \(2^n\ge n+1\) pour tout \(n\in\mathbb{N}\) ; (3) \(3\) divise \(4^n-1\) pour tout \(n\in\mathbb{N}\) ; (4) \(\displaystyle\sum_{k=1}^nk^3=\left(\sum_{k=1}^nk\right)^2\).</p>`, indice: "Hérédité de (3) : \\(4^{n+1}-1=4(4^n-1)+3\\).", corrige: r`<p>(1) Init. \(n=1\) : \(1=\frac{1\cdot2\cdot3}6\). Hérédité : \(\frac{n(n+1)(2n+1)}6+(n+1)^2=\frac{(n+1)\big(n(2n+1)+6(n+1)\big)}6=\frac{(n+1)(2n^2+7n+6)}6=\frac{(n+1)(n+2)(2n+3)}6\) ✓.</p>
<p>(2) Init. \(n=0\) : \(1\ge1\). Hérédité : \(2^{n+1}=2\cdot2^n\ge2(n+1)=2n+2\ge n+2\) ✓.</p>
<p>(3) Init. \(n=0\) : \(0\) est divisible par 3. Hérédité : \(4^{n+1}-1=4(4^n-1)+3\) ; \(3\) divise les deux termes ✓.</p>
<p>(4) On sait \(\sum k=\frac{n(n+1)}2\). Init. \(n=1\) ✓. Hérédité : \(\left(\frac{n(n+1)}2\right)^2+(n+1)^3=(n+1)^2\left(\frac{n^2}4+n+1\right)=(n+1)^2\frac{(n+2)^2}4=\left(\frac{(n+1)(n+2)}2\right)^2\) ✓.</p>` },
  { id: "e7", titre: "Raisonnement par l'absurde", enonce: r`<p>Montrer par l'absurde : (1) il n'existe pas de plus grand entier naturel ; (2) si \(n\) est un entier tel que \(n^2\) est pair, alors \(n\) est pair ; (3) \(\sqrt3\) est irrationnel ; (4) il n'existe pas de rationnel \(q\) tel que \(q^2=2\).</p>`, indice: "Pour (3), même démarche que pour \\(\\sqrt2\\) avec « divisible par 3 ».", corrige: r`<p>(1) Si \(N\) est le plus grand entier, \(N+1>N\) est un entier : contradiction.</p>
<p>(2) Si \(n\) était impair, \(n=2k+1\), \(n^2=4k^2+4k+1\) serait impair : contradiction.</p>
<p>(3) Si \(\sqrt3=a/b\) (premiers entre eux), \(a^2=3b^2\), donc \(3\mid a^2\), donc \(3\mid a\) (3 est premier). \(a=3a'\), \(3a'^2=b^2\), donc \(3\mid b\) : contradiction.</p>
<p>(4) C'est exactement l'irrationalité de \(\sqrt2\) (\(q^2=2\iff q=\pm\sqrt2\)).</p>` },
  { id: "e8", titre: "Contraposée puis analyse/synthèse", enonce: r`<p>(1) Montrer par contraposée : si \(n^2\) n'est pas divisible par 3, alors \(n\) n'est pas divisible par 3 — puis la réciproque. (2) Résoudre dans \(\mathbb{R}\) l'équation \(\sqrt{x+2}=x\) par analyse/synthèse, puis par équivalences.</p>`, indice: "(2) Après élévation au carré, n'oublie pas la condition \\(x\\ge0\\).", corrige: r`<p>(1) Contraposée de « si \(3\mid n\) alors \(3\mid n^2\) » (c'est exactement la phrase demandée) : si \(n=3k\), \(n^2=9k^2\) est divisible par 3 ✓. Réciproque : « si \(3\mid n^2\) alors \(3\mid n\) ». Contraposée : si \(3\nmid n\), \(n=3k\pm1\), \(n^2=9k^2\pm6k+1\) est de reste 1, donc \(3\nmid n^2\) ✓.</p>
<p>(2) <b>Analyse</b> : \(x^2=x+2\), \(x^2-x-2=0\), \(x\in\{2,-1\}\). <b>Synthèse</b> : \(\sqrt4=2\) ✓ ; \(\sqrt1=1\ne-1\) ✗. \(S=\{2\}\). <b>Équivalences</b> : \(\sqrt{x+2}=x\iff(x^2=x+2\text{ et }x\ge0)\iff(x\in\{2,-1\}\text{ et }x\ge0)\iff x=2\).</p>` },
];

// Exercices des feuilles de TD (énoncés d'origine, corrigés rédigés) puis quelques exercices d'entraînement complémentaires.
const exos = [...EXOS.filter((e) => e.topic === "Logique").map((e) => ({ id: e.id, titre: e.titre, source: e.source, enonce: e.enonce, indice: e.indice, corrige: e.corrige })), ...entrainement.filter((e) => ['e2', 'e4'].includes(e.id))];

export default {
  id: "bases2-1",
  duree: "environ 55 min de lecture",
  objectifs: [
    "Lire et écrire des propositions avec « et », « ou », « non », « ⇒ », « ⇔ » et connaître leurs tables de vérité.",
    "Nier correctement une phrase, y compris avec des quantificateurs imbriqués (De Morgan, \\(\\forall\\leftrightarrow\\exists\\)).",
    "Distinguer implication, contraposée et réciproque ; condition nécessaire et condition suffisante.",
    "Choisir et rédiger un raisonnement : contre-exemple, contraposée, absurde, récurrence, analyse/synthèse.",
  ],
  savoirFaire: [
    "Savoir ce qu'est un entier pair / impair et manipuler \\(2k\\) et \\(2k+1\\).",
    "Savoir développer et résoudre une équation du second degré (pour les exercices).",
    "Connaître \\(\\mathbb{N}\\), \\(\\mathbb{Z}\\), \\(\\mathbb{Q}\\), \\(\\mathbb{R}\\) et le symbole \\(\\in\\).",
    "Manipuler une somme \\(\\sum\\) et une inégalité simple.",
  ],
  cours, controles, exemple, exos,
};
