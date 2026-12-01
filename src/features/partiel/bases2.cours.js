// Contenu de Math1-bases2 (Ensembles 1, KMAXIF03) construit à partir des documents fournis par Yanis :
// Cours-Logique.pdf, Chap.1/2/3.pdf (notes de cours), CoursMathDiscretes2.pdf (chapitres I à III),
// feuille_1_logique.pdf, feuille_2_ensembles.pdf, TD3_Applications_2023-24.pdf.
// Programme du CC1 : Logique, Ensembles, Applications. Les chapitres suivants du polycopié (cardinalité, relations,
// ordres) n'en font pas partie et ne sont pas repris ici.
const r = String.raw;

export const COURS = {
  Logique: r`
<h3>1. Faire des mathématiques</h3>
<p>Il faut des <b>axiomes</b> (affirmations supposées vraies, non démontrées) et des <b>règles de logique</b> pour les combiner : c'est la <b>démonstration</b>. Un <b>théorème</b> est un énoncé relié aux axiomes par des déductions logiques. Les « vérités » obtenues sont relatives aux axiomes choisis : le discours mathématique doit surtout être <i>cohérent</i>. Prouver un énoncé sert aussi à le <i>comprendre</i>.</p>
<h3>2. Vocabulaire</h3>
<ul>
<li><b>Axiome</b> : énoncé supposé vrai a priori (axiomes d'Euclide, de Peano).</li>
<li><b>Proposition</b> (affirmation, assertion) : énoncé syntaxiquement correct qui peut être vrai ou faux.</li>
<li><b>Théorème</b> : proposition dont on a démontré la véracité. <b>Corollaire</b> : conséquence facile d'un théorème. <b>Lemme</b> : théorème qui sert à en démontrer un plus important.</li>
<li><b>Conjecture</b> : proposition que l'on croit vraie, sans preuve pour l'instant. <b>Définition</b> : énoncé qui donne un nom à des objets aux propriétés précises.</li>
<li>Dans un cours, « proposition » désigne souvent un théorème jugé moins important ; ici, c'est une assertion.</li>
</ul>
<h3>3. Calcul propositionnel</h3>
<p><b>Négation</b> \(\neg P\) : fausse si \(P\) est vraie, vraie si \(P\) est fausse. Attention à la langue courante : la négation de « cet objet est blanc » n'est pas « cet objet est noir » ; « \(f\) n'est pas la fonction nulle » ne veut pas dire « \(f\) ne s'annule jamais ».</p>
<p><b>« et »</b> (\(P\wedge Q\)) : vrai si \(P\) et \(Q\) sont toutes les deux vraies. <b>« ou »</b> (\(P\vee Q\)) : vrai si au moins l'une des deux est vraie (ou inclusif).</p>
<table><tr><th>P</th><th>Q</th><th>P ∧ Q</th><th>P ∨ Q</th><th>P ⇒ Q</th><th>P ⇔ Q</th></tr>
<tr><td>V</td><td>V</td><td>V</td><td>V</td><td>V</td><td>V</td></tr>
<tr><td>F</td><td>V</td><td>F</td><td>V</td><td>V</td><td>F</td></tr>
<tr><td>V</td><td>F</td><td>F</td><td>V</td><td>F</td><td>F</td></tr>
<tr><td>F</td><td>F</td><td>F</td><td>F</td><td>V</td><td>V</td></tr></table>
<p><b>Équivalence</b> \(P\Leftrightarrow Q\) : vraie si \(P\) et \(Q\) sont toutes deux vraies ou toutes deux fausses ; elle joue pour les propositions le rôle de l'égalité pour les nombres (\(x^2+y^2=0 \Leftrightarrow x=y=0\)).</p>
<p><b>Implication</b> \(P\Rightarrow Q\) : « si \(P\) est vraie, alors \(Q\) est vraie ». Elle est <b>vraie dès que \(P\) est fausse</b> (« si \(0=1\) alors \(0\times0=1\times0\) » est vraie). Elle n'est fausse que si \(P\) est vraie et \(Q\) fausse. <b>Ne jamais confondre « ⇒ » et « donc »</b> : « si j'ai la jambe cassée, je ne peux pas courir » n'affirme pas que j'ai la jambe cassée. La récurrence se formalise ainsi : \(P_0\) vraie et \(\forall n,\ (P_n\Rightarrow P_{n+1})\) donnent \(\forall n,\ P_n\).</p>
<h3>4. Théorèmes sur l'implication</h3>
<ul>
<li>\((P\Rightarrow Q)\Leftrightarrow(\neg P \vee Q)\).</li>
<li><b>Négation</b> : \(\neg(P\Rightarrow Q)\Leftrightarrow (P \wedge \neg Q)\). La négation d'une implication n'est pas une implication. Pour montrer que \(P\Rightarrow Q\) est fausse : montrer \(P\) vraie et \(Q\) fausse.</li>
<li><b>Contraposée</b> : \((P\Rightarrow Q)\Leftrightarrow(\neg Q\Rightarrow \neg P)\). La <b>réciproque</b> de \(P\Rightarrow Q\) est \(Q\Rightarrow P\) (non équivalente en général).</li>
<li>Pour montrer \(P\Rightarrow Q\) : supposer \(P\) et montrer \(Q\), ou supposer \(\neg Q\) et montrer \(\neg P\).</li>
</ul>
<h3>5. Règles de calcul</h3>
<ul>
<li>\(\neg\neg P\Leftrightarrow P\) (involution) ; tiers exclu : \(P\vee\neg P\) toujours vraie.</li>
<li>« et » et « ou » sont <b>commutatifs</b>, <b>associatifs</b>, <b>idempotents</b>, et <b>distributifs</b> l'un sur l'autre : \((P\vee Q)\wedge R\Leftrightarrow(P\wedge R)\vee(Q\wedge R)\) et \((P\wedge Q)\vee R\Leftrightarrow(P\vee R)\wedge(Q\vee R)\).</li>
<li><b>Lois de De Morgan</b> : \(\neg(P\wedge Q)\Leftrightarrow\neg P\vee\neg Q\) et \(\neg(P\vee Q)\Leftrightarrow\neg P\wedge\neg Q\).</li>
<li><b>Transitivité</b> : \(((P\Rightarrow Q)\wedge(Q\Rightarrow R))\Rightarrow(P\Rightarrow R)\).</li>
<li>\((P\Leftrightarrow Q)\Leftrightarrow\big((P\Rightarrow Q)\wedge(Q\Rightarrow P)\big)\) : on sépare <b>condition nécessaire</b> et <b>condition suffisante</b>. Si \(P\Rightarrow Q\), alors \(Q\) est une condition nécessaire pour \(P\), et \(P\) est une condition suffisante pour \(Q\). Quand \(P\Leftrightarrow Q\) : condition nécessaire et suffisante (CNS).</li>
</ul>
<h3>6. Quantificateurs</h3>
<p>Un <b>prédicat</b> \(P(x)\) sur un ensemble \(E\) est une proposition dont la valeur dépend de \(x\in E\). On écrit \(\forall x\in E,\ P(x)\) (pour tout), \(\exists x\in E,\ P(x)\) (il existe au moins un), \(\exists! x\in E,\ P(x)\) (il existe un unique). Dans \(\forall x\in E, P(x)\), \(x\) est une <b>variable muette</b> : on peut la renommer sans changer le sens.</p>
<ul>
<li>Pour montrer \(\forall x\in E, P(x)\) : on <b>fixe</b> un \(x\) quelconque de \(E\) et on montre \(P(x)\).</li>
<li>Pour montrer \(\exists x\in E, P(x)\) : le plus souvent on <b>donne explicitement</b> un \(x\) qui convient.</li>
<li>Exemple : \(\forall\varepsilon>0,\ \exists\rho\in\mathbb{Q},\ 0<\rho<\varepsilon\). On prend \(\rho=10^{-k}\) avec \(k=\lfloor -\ln\varepsilon/\ln 10\rfloor+1\) : alors \(k>-\ln\varepsilon/\ln 10\), donc \(\rho<\varepsilon\). Rédaction : « M'est donné \(\varepsilon>0\). Je pose \(\rho=10^{-k}\)… » (éviter le double sens de « soit »).</li>
</ul>
<p><b>Négation</b> : \(\neg(\forall x, P(x))\Leftrightarrow \exists x, \neg P(x)\) et \(\neg(\exists x, P(x))\Leftrightarrow \forall x, \neg P(x)\). Pour une fonction \(f:\mathbb{R}\to\mathbb{R}\) : nulle = \(\forall x, f(x)=0\) ; non nulle = \(\exists x, f(x)\neq0\) ; s'annule = \(\exists x, f(x)=0\) ; ne s'annule pas = \(\forall x, f(x)\neq0\) (quatre notions différentes). Négation d'un énoncé à plusieurs quantificateurs : on change chaque \(\forall\) en \(\exists\) (et inversement) de gauche à droite, et on nie à la fin le prédicat.</p>
<p><b>Quantificateurs et connecteurs</b> :</p>
<ol>
<li>\(\forall x,(P\wedge Q)\Leftrightarrow(\forall x,P)\wedge(\forall x,Q)\).</li>
<li>\((\forall x,P)\vee(\forall x,Q)\Rightarrow\forall x,(P\vee Q)\), <b>mais pas la réciproque</b> (tout entier est pair ou impair, mais tous les entiers ne sont pas pairs ou tous impairs).</li>
<li>\(\exists x,(P\wedge Q)\Rightarrow(\exists x,P)\wedge(\exists x,Q)\), <b>mais pas la réciproque</b> (\(\exists x,\sin x=0\) et \(\exists x,\cos x=0\) sont vraies, mais pas \(\exists x,(\sin x=0\wedge\cos x=0)\)).</li>
<li>\(\exists x,(P\vee Q)\Leftrightarrow(\exists x,P)\vee(\exists x,Q)\).</li>
</ol>
<p><b>Plusieurs quantificateurs</b> : on peut permuter deux \(\forall\) consécutifs, ou deux \(\exists\) consécutifs ; on ne peut <b>jamais</b> permuter un \(\forall\) et un \(\exists\). \(\forall x\,\exists y\,P(x,y)\) : \(y\) peut dépendre de \(x\) ; \(\exists y\,\forall x\,P(x,y)\) : le même \(y\) convient pour tous les \(x\). On a \(\exists y\forall x\,P\Rightarrow\forall x\exists y\,P\) mais pas la réciproque. Exemples : \(\forall x\in\mathbb{R},\exists y\in\mathbb{R}, y>x\) est vraie (\(y=x+1\)) ; \(\exists y\in\mathbb{R},\forall x\in\mathbb{R}, y>x\) est fausse. « \(f\) est constante » s'écrit \(\exists c,\forall x, f(x)=c\), alors que \(\forall x,\exists c, f(x)=c\) est toujours vrai. On note parfois \(c_x\) pour insister sur la dépendance.</p>
<h3>7. Raisonnements</h3>
<ul>
<li><b>Contre-exemple</b> : pour montrer qu'une assertion « pour tout » est fausse, on exhibe un cas où elle échoue (« si 2 divise \(n\) et 4 divise \(n\), alors 8 divise \(n\) » est fausse : \(n=4\)).</li>
<li><b>Déductif</b> : si \(P\) et \(P\Rightarrow Q\) sont vraies, alors \(Q\) est vraie ; on enchaîne \(P\Rightarrow P_1\Rightarrow\dots\Rightarrow P_k\) par transitivité.</li>
<li><b>Contraposée</b> : montrer \(\neg Q\Rightarrow\neg P\) à la place de \(P\Rightarrow Q\). Exemple : \(ab\) impair \(\Rightarrow\) \(a\) et \(b\) impairs, en montrant « \(a\) pair ou \(b\) pair \(\Rightarrow\) \(ab\) pair ».</li>
<li><b>Absurde</b> (tiers exclu) : pour montrer \(P\), on suppose \(\neg P\) et on aboutit à une affirmation fausse. Exemple : \(\sqrt2\) est irrationnel. Si \(\sqrt2=a/b\) avec \(a,b\) premiers entre eux, alors \(2b^2=a^2\), donc \(2\mid a^2\), donc \(2\mid a\) ; \(a=2a'\) donne \(b^2=2a'^2\), donc \(2\mid b\) : contradiction avec \(a,b\) premiers entre eux.</li>
<li><b>Récurrence</b> : initialisation \(P_0\), hérédité \(P_n\Rightarrow P_{n+1}\), conclusion \(\forall n, P_n\).</li>
<li><b>Équivalences</b> : soit par équivalences successives \(P\Leftrightarrow P_1\Leftrightarrow\dots\Leftrightarrow Q\), soit en séparant condition nécessaire et condition suffisante. La séparation est plus confortable ; les équivalences sont plus compactes mais plus contraignantes (il faut conserver l'équivalence à chaque étape).</li>
<li><b>Égalité d'ensembles</b> : par équivalences (\(x\in A\Leftrightarrow\dots\Leftrightarrow x\in B\) ; on ne suppose pas \(x\in A\)) ou par double inclusion.</li>
<li><b>Analyse / synthèse</b> pour résoudre un problème \(P(x)\) : <i>analyse</i> (si \(x\) est solution, alors \(x\in\{x_1,\dots,x_n\}\)) puis <i>synthèse</i> (réciproquement, chaque \(x_i\) vérifie \(P\)). Exemple : les réels \(x\le2\) tels que \(x=\sqrt{2-x}\). Analyse : \(x^2=2-x\), donc \(x\in\{1,-2\}\). Synthèse : \(-2\) n'est pas solution (\(\sqrt{4}=2\neq-2\)), \(1\) est solution. Donc \(S=\{1\}\). Par équivalences : \(x=\sqrt{2-x}\Leftrightarrow (x^2=2-x \text{ et } x\ge0)\Leftrightarrow(x\in\{1,-2\}\text{ et }x\ge0)\Leftrightarrow x=1\).</li>
</ul>
<h3>8. Pour la culture : le paradoxe de Richard</h3>
<p>Une propriété \(P_n\) est énoncée avec un nombre fini de mots. On dit qu'un entier \(n\) est <i>richardien</i> s'il ne vérifie pas \(P_n\). « \(n\) est richardien » est elle-même une propriété énoncée avec un nombre fini de mots : il existe donc \(n_0\) avec \(P_{n_0}=\) « \(n\) est richardien ». Alors \(n_0\) est richardien \(\Leftrightarrow\) \(n_0\) ne vérifie pas \(P_{n_0}\) \(\Leftrightarrow\) \(n_0\) n'est pas richardien : paradoxe.</p>`,

  Ensembles: r`
<h3>1. Notions sur les ensembles</h3>
<p>Un <b>ensemble</b> est une collection d'objets deux à deux distincts, les <b>éléments</b>. On le définit :</p>
<ul>
<li><b>en extension</b> : on liste ses éléments (\(A=\{1,2,4\}\)) ;</li>
<li><b>en compréhension</b> : on donne une propriété que doivent vérifier les éléments (\(B=\{n\in\mathbb{N}: n\le10 \text{ et } n \text{ pair}\}=\{0,2,4,6,8,10\}\)).</li>
</ul>
<p>Ensembles de nombres : \(\mathbb{N}=\{0,1,2,\dots\}\), \(\mathbb{N}^*\), \(\mathbb{Z}\), \(\mathbb{Q}=\{p/q: p\in\mathbb{Z}, q\in\mathbb{N}^*\}\), \(\mathbb{R}\), \(\mathbb{C}\), avec \(\mathbb{N}\subseteq\mathbb{Z}\subseteq\mathbb{Q}\subseteq\mathbb{R}\subseteq\mathbb{C}\). En Python, un type est un ensemble de valeurs (bool = {Vrai, Faux}, int, float, str, list).</p>
<p>Règles de fonctionnement : <b>appartenance</b> \(x\in A\) ; <b>objets distincts</b> (un ensemble ne contient pas deux fois le même objet, inutile de répéter un élément en extension) ; <b>ensemble vide</b> \(\varnothing=\{\}\) ; <b>paradoxe de Russell</b> : l'« ensemble de tous les ensembles » \(E\) n'existe pas. Sinon \(A=\{x\in E: x\notin x\}\) serait un ensemble, et \(A\in A\Leftrightarrow A\notin A\). On représente un ensemble par un <b>diagramme de Venn</b> (« patate »).</p>
<h3>2. Sous-ensembles</h3>
<p><b>Inclusion</b> : \(A\subseteq B\) si tous les éléments de \(A\) sont dans \(B\) (\(x\in A\Rightarrow x\in B\)). Pour tout \(A\) : \(\varnothing\subseteq A\) et \(A\subseteq A\). Si \(A\subseteq B\) et \(B\subseteq C\) alors \(A\subseteq C\) (transitivité). <b>\(\in\) et \(\subseteq\) ne veulent pas dire la même chose</b> : \(1\in\{1,2,3\}\), \(\{1\}\subseteq\{1,2,3\}\), mais \(\{1\}\notin\{1,2,3\}\) et \(\{1\}\neq 1\). Chaîne : \(\mathbb{N}\subseteq\mathbb{Z}\subseteq\mathbb{Q}\subseteq\mathbb{R}\subseteq\mathbb{C}\).</p>
<p><b>Égalité</b> : \(A=B\Leftrightarrow (A\subseteq B \text{ et } B\subseteq A)\) (double inclusion), c'est-à-dire \(\forall x,\ x\in A\Leftrightarrow x\in B\).</p>
<p><b>Ensemble des parties</b> \(\mathcal{P}(A)\) = ensemble des sous-ensembles de \(A\) ; on a toujours \(\varnothing\in\mathcal{P}(A)\) et \(A\in\mathcal{P}(A)\). Si \(A=\{1,2,3\}\) : \(\mathcal{P}(A)=\{\varnothing,\{1\},\{2\},\{3\},\{1,2\},\{1,3\},\{2,3\},\{1,2,3\}\}\) (8 éléments). \(\mathcal{P}(\varnothing)=\{\varnothing\}\) et \(\mathcal{P}(\mathcal{P}(\varnothing))=\{\varnothing,\{\varnothing\}\}\) : \(\{\varnothing\}\) n'est pas vide (un tiroir contenant un sac vide contient un objet).</p>
<h3>3. Opérations sur les ensembles</h3>
<ul>
<li><b>Union</b> \(A\cup B\) : éléments de \(A\) <i>ou</i> de \(B\). Propriétés : idempotence \(A\cup A=A\), commutativité, associativité, élément neutre \(A\cup\varnothing=A\).</li>
<li><b>Intersection</b> \(A\cap B\) : éléments de \(A\) <i>et</i> de \(B\). Mêmes propriétés ; élément neutre \(\Omega\) (univers) : \(A\cap\Omega=A\). \(A\) et \(B\) sont <b>disjoints</b> si \(A\cap B=\varnothing\). Aussi : \(A\subseteq B\Leftrightarrow A\cap B=A\).</li>
<li><b>Distributivités</b> : \(A\cup(B\cap C)=(A\cup B)\cap(A\cup C)\) et \(A\cap(B\cup C)=(A\cap B)\cup(A\cap C)\) (elles se déduisent du calcul propositionnel).</li>
<li><b>Différence</b> \(A\setminus B\) : éléments de \(A\) qui ne sont pas dans \(B\).</li>
<li><b>Différence symétrique</b> \(A\,\Delta\, B=(A\cup B)\setminus(A\cap B)=(A\setminus B)\cup(B\setminus A)\).</li>
<li><b>Complémentaire</b> : on fixe un univers \(\Omega\) ; pour \(A\subseteq\Omega\), \(\overline{A}=\Omega\setminus A\) (obligatoire de se placer dans un ensemble de référence). Involution \(\overline{\overline{A}}=A\) ; <b>lois de Morgan</b> \(\overline{A\cap B}=\overline{A}\cup\overline{B}\) et \(\overline{A\cup B}=\overline{A}\cap\overline{B}\).</li>
<li><b>Produit cartésien</b> \(A\times B\) : ensemble des couples \((a,b)\) avec \(a\in A\), \(b\in B\). Le couple \((a,b)\) n'est pas un ensemble ; si \(a\neq b\), \((a,b)\neq(b,a)\), donc \(A\times B\neq B\times A\) en général. Avec \(E=\{1,2\}\), \(F=\{a,b,c\}\) : \(E\times F\) a 6 éléments. Représentations : rectangle (\(E\) en abscisses, \(F\) en ordonnées), \(\mathbb{R}\times\mathbb{R}=\mathbb{R}^2\), \(\mathbb{N}\times\mathbb{N}\). Pour \(k\) ensembles : \(A_1\times\dots\times A_k\) = ensemble des \(k\)-uplets ; si tous égaux à \(A\), on note \(A^k\) (une couleur RGB est un élément de \([0;255]^3\)).</li>
</ul>
<h3>4. Exemple : les mots sur un alphabet fini</h3>
<p>Un <b>alphabet</b> \(A\) est un ensemble fini dont les éléments sont des <i>lettres</i> (\(\{0,1\}\), \(\{a,b,c\}\)). Un <b>mot</b> sur \(A\) est une suite finie \(u=u_1u_2\dots u_n\) de lettres ; \(n=|u|\) est sa <b>longueur</b>. Le <b>mot vide</b> \(\varepsilon\) est le seul mot de longueur 0. \(A^*\) = ensemble des mots sur \(A\) ; \(A^+=A^*\setminus\{\varepsilon\}\). <b>Concaténation</b> \(w=u\cdot v\) (longueur \(|u|+|v|\)). Puissance d'un mot : \(u^0=\varepsilon\), \(u^{n+1}=u\cdot u^n\). \(v\) est un <b>préfixe</b> de \(u\) s'il existe \(w\) avec \(u=v\cdot w\), un <b>suffixe</b> s'il existe \(w\) avec \(u=w\cdot v\). Un <b>langage</b> sur \(A\) est une partie de \(A^*\).</p>
<h3>5. Méthodes (feuille 2)</h3>
<ul>
<li><b>Sous-ensembles de \(\mathbb{R}^2\)</b> : reconnaître et dessiner demi-plan, droite, conique (compléter les carrés), régions entre courbes.</li>
<li><b>Réécrire une région dans les deux ordres</b> : \(\{(x,y): a\le x\le b,\ f_-(x)\le y\le f_+(x)\}\) puis \(\{(x,y): c\le y\le d,\ g_-(y)\le x\le g_+(y)\}\) ; de même pour un ensemble d'indices \(\{1\le i<j\le n\}\) (échange de l'ordre d'une double somme).</li>
<li><b>Fonctions caractéristiques</b> : \(\mathbf 1_{\overline A}=1-\mathbf 1_A\), \(\mathbf 1_{A\cap B}=\mathbf 1_A\mathbf 1_B\), \(\mathbf 1_{A\cup B}=\mathbf 1_A+\mathbf 1_B-\mathbf 1_A\mathbf 1_B\) ; deux ensembles sont égaux si leurs fonctions caractéristiques le sont.</li>
</ul>`,

  Applications: r`
<h3>1. Définition</h3>
<p>Une <b>application</b> \(f:E\to F\) associe à chaque élément \(x\) de \(E\) un élément \(f(x)\) de \(F\). \(E\) est l'<b>ensemble de départ</b>, \(F\) l'<b>ensemble d'arrivée</b>, \(f(x)\) est l'<b>image</b> de \(x\), et les \(x\) tels que \(f(x)=y\) sont les <b>antécédents</b> de \(y\). Notation : \(f:E\to F,\ x\mapsto f(x)\).</p>
<p>Formellement, une application est définie par son <b>graphe</b> \(G\subseteq E\times F\) tel que \(\forall x\in E,\ \exists! y\in F,\ (x,y)\in G\). Avec un diagramme de flèches : <i>exactement une flèche part de chaque point de \(E\)</i>. Un graphe n'est pas celui d'une application si un \(x\) a deux images, ou n'en a aucune.</p>
<p>Une <b>fonction</b> sur \(E\) est une application définie sur une partie de \(E\) (son <b>domaine de définition</b>) : \(x\mapsto1/x\) est une fonction sur \(\mathbb{R}\), une application sur \(\mathbb{R}^*\).</p>
<p><b>Égalité</b> : \(f=g\) si elles ont mêmes ensembles de départ et d'arrivée et \(\forall x, f(x)=g(x)\) (\(\sin\) sur \(\mathbb{R}\) et \(\sin\) sur \([0,+\infty[\) sont différentes ; \(\sin^2+\cos^2=1\) sur \(\mathbb{R}\)). L'ensemble des applications de \(E\) dans \(F\) se note \(\mathcal{F}(E,F)\) ou \(F^E\) ; \(\mathbb{R}^{\mathbb{N}}\) est l'ensemble des suites réelles. Si \(E\) a \(e\) éléments et \(F\) en a \(f\), \(F^E\) en a \(f^e\) (\(\{0,1\}^{\{0,1\}}\) : 4 applications).</p>
<p><b>Représentations</b> : table de valeurs, diagramme de Venn (flèches), formule algébrique, courbe, algorithme (le domaine est l'ensemble des valeurs pour lesquelles il s'arrête).</p>
<h3>2. Image directe et préimage</h3>
<p>Pour \(A\subseteq E\) et \(B\subseteq F\) : \(f(A)=\{f(x): x\in A\}\) (image directe) et \(f^{-1}(B)=\{x\in E: f(x)\in B\}\) (préimage ou image réciproque). \(\mathrm{Im}(f)=f(E)\). <b>La notation \(f^{-1}(B)\) est trompeuse</b> : elle est définie même si \(f\) n'est pas bijective (ce n'est pas l'application réciproque). On peut noter \(\hat f:\mathcal P(E)\to\mathcal P(F)\) et \(\check f:\mathcal P(F)\to\mathcal P(E)\).</p>
<p>Exemple : \(E=\{1,2,3,4\}\), \(F=\{a,b,c\}\), \(G_f=\{(1,a),(2,c),(3,a),(4,a)\}\). Alors \(f(\{1,2,3\})=\{a,c\}\), \(f^{-1}(\{a\})=\{1,3,4\}\), \(f^{-1}(\{b\})=\varnothing\), \(\mathrm{Im}(f)=\{a,c\}\) ; \(b\) n'a pas d'antécédent.</p>
<p>Exemple : \(g:\mathbb{R}\to\mathbb{R},\ x\mapsto x^2-3x+2\) (minimum \(-1/4\) en \(3/2\), \(g(1)=g(2)=0\)). \(g(]1,2[)=[-1/4,0[\) et plus généralement l'image d'un intervalle se lit avec le minimum. Pour \(y\in\mathbb{R}\), les antécédents de \(y\) sont les solutions de \(x^2-3x+2-y=0\), de discriminant \(1+4y\) : aucun si \(y<-1/4\), un seul si \(y=-1/4\), deux si \(y>-1/4\).</p>
<h3>3. Composition</h3>
<p>Pour \(f:E\to F\) et \(g:F\to G\) : \(g\circ f:E\to G,\ x\mapsto g(f(x))\) (on applique \(f\) puis \(g\)). \(f\circ g\) n'a de sens que si l'ensemble d'arrivée de \(g\) est inclus dans l'ensemble de départ de \(f\). Même quand \(f\circ g\) et \(g\circ f\) existent, en général \(f\circ g\neq g\circ f\) (<b>non commutative</b>). La composition est <b>associative</b> : \(h\circ(g\circ f)=(h\circ g)\circ f\).</p>
<h3>4. Applications particulières</h3>
<ul>
<li><b>Identité</b> \(\mathrm{Id}_A:A\to A,\ x\mapsto x\).</li>
<li><b>Injection canonique</b> (\(A\subseteq B\)) : \(A\to B,\ x\mapsto x\).</li>
<li><b>Projection canonique</b> \(\pi_i:A_1\times\dots\times A_k\to A_i,\ (a_1,\dots,a_k)\mapsto a_i\).</li>
<li><b>Fonction caractéristique</b> de \(A\subseteq\Omega\) : \(\mathbf 1_A:\Omega\to\{0,1\}\), \(1\) si \(x\in A\), \(0\) sinon. \(A=\{x:\mathbf 1_A(x)=1\}\) ; \(\mathbf 1_{A\cap B}=\mathbf 1_A\mathbf 1_B\), \(\mathbf 1_{A\cup B}=\mathbf 1_A+\mathbf 1_B-\mathbf 1_A\mathbf 1_B\), \(\mathbf 1_{\overline A}=1-\mathbf 1_A\) (on retrouve les lois de Morgan).</li>
</ul>
<h3>5. Injection, surjection, bijection</h3>
<ul>
<li><b>Injective</b> : \(\forall x,x'\in E,\ f(x)=f(x')\Rightarrow x=x'\) (tout élément de l'arrivée a <i>au plus</i> un antécédent).</li>
<li><b>Surjective</b> : \(\forall y\in F,\ \exists x\in E,\ f(x)=y\), c'est-à-dire \(\mathrm{Im}(f)=F\) (<i>au moins</i> un antécédent).</li>
<li><b>Bijective</b> : injective et surjective, c'est-à-dire \(\forall y\in F,\ \exists! x\in E,\ f(x)=y\).</li>
</ul>
<p><b>Caractérisation</b> : \(f:E\to F\) est bijective si et seulement s'il existe \(g:F\to E\) telle que \(f\circ g=\mathrm{Id}_F\) et \(g\circ f=\mathrm{Id}_E\). Alors \(g\) est unique : c'est l'<b>application réciproque</b> \(f^{-1}\). Preuve : (⇒) \(g(y)\) = l'unique antécédent de \(y\) ; (⇐) \(g\circ f=\mathrm{Id}\) donne l'injectivité (\(f(x)=f(x')\Rightarrow g(f(x))=g(f(x'))\)), \(f\circ g=\mathrm{Id}\) donne la surjectivité (\(y=f(g(y))\)).</p>
<p><b>En pratique</b>, pour montrer que \(f\) est bijective : montrer qu'elle est injective <i>et</i> surjective, ou « deviner » \(g\) et vérifier \(f\circ g=\mathrm{Id}_F\) et \(g\circ f=\mathrm{Id}_E\) (on conclut alors que \(f\) est bijective et \(f^{-1}=g\)).</p>
<p><b>Exemples.</b> \(x\mapsto 2x\) de \(\mathbb{Q}\) dans \(\mathbb{Q}\) est bijective (réciproque \(x\mapsto x/2\)). \(n\mapsto n+1\) est bijective de \(\mathbb{Z}\) dans \(\mathbb{Z}\) (réciproque \(n\mapsto n-1\)), bijective de \(\mathbb{N}\) dans \(\mathbb{N}^*\), mais seulement injective de \(\mathbb{N}\) dans \(\mathbb{N}\) (0 n'a pas d'antécédent) : <b>l'injectivité et la surjectivité dépendent du choix des ensembles de départ et d'arrivée</b>. On peut toujours rendre \(f\) surjective en réduisant l'arrivée : \(\tilde f:E\to\mathrm{Im}(f)\) et \(f=i\circ\tilde f\) avec \(i\) l'injection canonique.</p>
<p><b>Suites</b> (\(U=\mathbb{R}^{\mathbb{N}}\)) : le décalage à gauche \(S_g(u_0,u_1,\dots)=(u_1,u_2,\dots)\) est surjective non injective (\((1,0,0,\dots)\) et \((2,0,0,\dots)\) ont la même image) ; le décalage à droite \(S_d(u_0,u_1,\dots)=(0,u_0,u_1,\dots)\) est injective non surjective ; \(S_g\circ S_d=\mathrm{Id}_U\) alors que \(S_d\circ S_g\) remplace le premier terme par 0.</p>
<p><b>Un exemple à connaître</b> : \(h:\mathbb{N}\times\mathbb{N}\to\mathbb{N}^*,\ (p,q)\mapsto 2^p(2q+1)\) est bijective. Injective : \(2^p(2q+1)=2^{p'}(2q'+1)\) ; \(2q+1\) et \(2q'+1\) sont impairs donc (lemme de Gauss) \(2^p=2^{p'}\), puis \(q=q'\). Surjective : pour \(n\ge1\), on note \(p\) la plus grande puissance de 2 qui divise \(n\) ; \(n=2^p n'\) avec \(n'\) impair, \(n'=2q+1\).</p>
<p><b>Composée de bijections</b> : si \(f:E\to F\) et \(g:F\to G\) sont bijectives, \(g\circ f\) l'est et \((g\circ f)^{-1}=f^{-1}\circ g^{-1}\) (l'ordre s'inverse).</p>
<h3>6. Résultats utiles (TD 3)</h3>
<ul>
<li>\(A\subseteq f^{-1}(f(A))\), avec égalité si \(f\) est injective ; \(f(f^{-1}(B))\subseteq B\), avec égalité si \(f\) est surjective.</li>
<li>\(A\subseteq B\Rightarrow f(A)\subseteq f(B)\) ; \(f(A\cap B)\subseteq f(A)\cap f(B)\) ; \(f(A\cup B)=f(A)\cup f(B)\) ; \(f^{-1}(C\cup D)=f^{-1}(C)\cup f^{-1}(D)\) ; \(f^{-1}(F\setminus C)=E\setminus f^{-1}(C)\).</li>
<li>\(g\circ f\) injective \(\Rightarrow\) \(f\) injective ; \(g\circ f\) surjective \(\Rightarrow\) \(g\) surjective (mais pas \(g\) injective, ni \(f\) surjective).</li>
<li>\(f\) injective de \(E\) dans \(\mathcal P(E)\) : \(x\mapsto\{x\}\). Il n'existe pas de bijection (ni de surjection) de \(E\) sur \(\mathcal P(E)\) (argument diagonal avec \(A=\{x\in E: x\notin f(x)\}\), théorème de Cantor).</li>
</ul>`,
};
