// Évaluations blanches de Math Bases 2 : logique, ensembles, applications (3 sujets, 1h30, sans correction). Barème sur 20.
const r = String.raw;
const PDF = (n) => `src/features/partiel/evals/pdf/bases2-eval-${n}.pdf`;
const entete = r`<div class="note"><b>Consignes. </b>Durée : <b>1h30</b>. Aucun document, <b>calculatrice interdite</b>. Toute réponse doit être <b>justifiée et rédigée</b> ; une réponse sans justification ne rapporte aucun point. Barème sur 20 (indicatif). Les exercices sont indépendants.</div>`;

const eval1 = {
  titre: "Logique, raisonnements, ensembles, applications",
  pdf: PDF(1),
  html: entete + r`
<h3>Exercice 1 — Logique (5 points)</h3>
<p><b>1.</b> (1,5 pt) Dresser la table de vérité de \(\big((P\Rightarrow Q)\wedge(Q\Rightarrow R)\big)\Rightarrow(P\Rightarrow R)\). Que constate-t-on ?</p>
<p><b>2.</b> (1 pt) Écrire la négation de « \(\exists a\in\mathbb R,\ \forall x\in\mathbb R,\ (x>a\Rightarrow f(x)>0)\) ».</p>
<p><b>3.</b> (1 pt) Écrire la réciproque et la contraposée de « si \(n\) est multiple de 6 alors \(n\) est multiple de 3 ». Lesquelles sont vraies ? Que dit-on de « multiple de 6 » par rapport à « multiple de 3 » (condition nécessaire / suffisante) ?</p>
<p><b>4.</b> (1,5 pt) Résoudre dans \(\mathbb R\) l'équation \(\sqrt{x+2}=x\) par <b>analyse-synthèse</b>.</p>

<h3>Exercice 2 — Raisonnements (3 points)</h3>
<p><b>1.</b> (1,5 pt) Montrer <b>par l'absurde</b> qu'il n'existe pas de plus petit réel strictement positif.</p>
<p><b>2.</b> (1,5 pt) Montrer par récurrence que pour tout \(n\in\mathbb N^*\) : \(\displaystyle\sum_{k=1}^{n}k^2=\frac{n(n+1)(2n+1)}{6}\).</p>

<h3>Exercice 3 — Ensembles (6 points)</h3>
<p>Soient \(A,B,C\) trois parties d'un ensemble \(E\).</p>
<p><b>1.</b> (1,5 pt) Montrer que \(A\setminus(B\cup C)=(A\setminus B)\cap(A\setminus C)\).</p>
<p><b>2.</b> (1,5 pt) Montrer que \(A\,\triangle\,B=\varnothing\iff A=B\) (différence symétrique).</p>
<p><b>3.</b> (1 pt) Soit \(A=\{1,2\}\). Écrire \(\mathcal P(A)\) en extension. Combien d'éléments a \(\mathcal P(\{1,2,3,4,5\})\) ? Et \(\{1,2\}\times\{a,b,c\}\) ?</p>
<p><b>4.</b> (2 pts) Soit \(D=\{(x,y)\in\mathbb R^2\mid 0\le x\le y^2,\ 0\le y\le1\}\). Dessiner \(D\), puis le décrire en fixant d'abord \(x\) (c'est-à-dire sous la forme \(0\le x\le\dots,\ \dots\le y\le\dots\)).</p>

<h3>Exercice 4 — Applications (6 points)</h3>
<p><b>1.</b> (1,5 pt) Soit \(f:E\to F\) et \(A,B\subseteq E\). Montrer que \(f(A\cap B)\subseteq f(A)\cap f(B)\), et que l'égalité a lieu si \(f\) est injective. Donner un exemple où l'inclusion est stricte.</p>
<p><b>2.</b> (1 pt) Soient \(C,D\subseteq F\). Montrer que \(f^{-1}(C\cup D)=f^{-1}(C)\cup f^{-1}(D)\).</p>
<p><b>3.</b> (2,5 pts) Soit \(f:\mathbb R\setminus\{1\}\to\mathbb R\setminus\{2\}\), \(f(x)=\dfrac{2x+1}{x-1}\). Vérifier que \(f\) est bien définie (valeurs dans \(\mathbb R\setminus\{2\}\)), montrer qu'elle est bijective et calculer \(f^{-1}\).</p>
<p><b>4.</b> (1 pt) Soit \(g:\mathbb N\to\mathbb N\), \(g(n)=2n\) et \(h:\mathbb N\to\mathbb N\), \(h(n)=\lfloor n/2\rfloor\). Calculer \(h\circ g\) et \(g\circ h\). Sont-elles égales ? Que peut-on dire de l'injectivité et de la surjectivité de \(g\) et de \(h\) ?</p>`,
};

const eval2 = {
  titre: "Quantificateurs, analyse-synthèse, parties, images directes et réciproques",
  pdf: PDF(2),
  html: entete + r`
<h3>Exercice 1 — Quantificateurs (4 points)</h3>
<p><b>1.</b> (1 pt) Montrer, avec une table de vérité, que \(\neg(P\Rightarrow Q)\equiv P\wedge\neg Q\).</p>
<p><b>2.</b> (1,5 pt) Les phrases suivantes sont-elles vraies ? Justifier.<br>(a) \(\forall x\in\mathbb R,\ \exists y\in\mathbb R,\ y^3=x\) ; (b) \(\exists x\in\mathbb N,\ \forall y\in\mathbb N,\ x\le y\) ; (c) \(\forall x\in\mathbb N,\ \exists y\in\mathbb N,\ y<x\).<br>Écrire la négation de chacune.</p>
<p><b>3.</b> (1,5 pt) Écrire avec des quantificateurs « \((u_n)\) tend vers \(0\) » puis sa négation. Dire si \(x^2=4\) est condition nécessaire, suffisante ou les deux pour \(x=2\).</p>

<h3>Exercice 2 — Analyse-synthèse (4 points)</h3>
<p>Montrer que toute fonction \(f:\mathbb R\to\mathbb R\) s'écrit de <b>manière unique</b> comme somme d'une fonction paire et d'une fonction impaire.</p>
<p>(Analyse : on suppose \(f=p+i\) et on exprime \(p(x)\), \(i(x)\) en fonction de \(f(x)\) et \(f(-x)\) ; synthèse : on vérifie.)</p>

<h3>Exercice 3 — Ensembles (6 points)</h3>
<p><b>1.</b> (2 pts) Soient \(A,B\) deux parties de \(E\). Montrer que \(A\subseteq B\iff A\cup B=B\iff A\cap B=A\).</p>
<p><b>2.</b> (2 pts) Montrer que \(\mathcal P(A\cap B)=\mathcal P(A)\cap\mathcal P(B)\) et que \(\mathcal P(A)\cup\mathcal P(B)\subseteq\mathcal P(A\cup B)\). Donner un exemple où cette dernière inclusion est stricte.</p>
<p><b>3.</b> (1 pt) Combien \(\mathcal P(E)\) a-t-il d'éléments si \(E\) en a \(n\) ? Justifier brièvement (chaque élément est dans la partie ou non).</p>
<p><b>4.</b> (1 pt) Décrire et dessiner \(\{(x,y)\in\mathbb R^2\mid |x|+|y|\le1\}\).</p>

<h3>Exercice 4 — Applications (6 points)</h3>
<p>Soit \(f:E\to F\).</p>
<p><b>1.</b> (2 pts) Montrer que pour \(A\subseteq E\) : \(A\subseteq f^{-1}(f(A))\), avec égalité pour tout \(A\) si \(f\) est injective. Montrer que pour \(B\subseteq F\) : \(f(f^{-1}(B))\subseteq B\), avec égalité pour tout \(B\) si \(f\) est surjective.</p>
<p><b>2.</b> (2 pts) Soit \(g:F\to G\). Montrer que si \(g\circ f\) est injective alors \(f\) est injective. Donner un exemple où \(g\circ f\) est injective mais \(g\) ne l'est pas.</p>
<p><b>3.</b> (2 pts) Soit \(\varphi:\mathbb R^2\to\mathbb R^2\), \(\varphi(x,y)=(x+y,\,x-y)\). Montrer que \(\varphi\) est bijective et donner \(\varphi^{-1}\). Quelle est l'image réciproque par \(\varphi\) de la droite \(\{(u,v)\mid u=v\}\) ?</p>`,
};

const eval3 = {
  titre: "Négations, preuves par récurrence, lois d'ensembles, injectivité",
  pdf: PDF(3),
  html: entete + r`
<h3>Exercice 1 — Logique (4 points)</h3>
<p><b>1.</b> (1 pt) Montrer que \((P\Leftrightarrow Q)\equiv\big((P\wedge Q)\vee(\neg P\wedge\neg Q)\big)\) (table de vérité).</p>
<p><b>2.</b> (1,5 pt) Soit \(f:\mathbb R\to\mathbb R\). Écrire avec des quantificateurs « \(f\) est croissante », puis sa négation, puis un exemple de fonction qui vérifie cette négation.</p>
<p><b>3.</b> (1,5 pt) Écrire avec des quantificateurs « \((u_n)\) converge », puis sa négation.</p>

<h3>Exercice 2 — Raisonnements (4 points)</h3>
<p><b>1.</b> (1,5 pt) Montrer par récurrence que pour tout \(n\in\mathbb N\), \(7^n-1\) est divisible par 6.</p>
<p><b>2.</b> (1,5 pt) Montrer par récurrence que pour tout \(n\in\mathbb N\), \(2^n>n\).</p>
<p><b>3.</b> (1 pt) Un élève affirme « pour tout entier \(n\), \(n^2+n+41\) est premier ». Réfuter avec le bon type de raisonnement.</p>

<h3>Exercice 3 — Ensembles (6 points)</h3>
<p><b>1.</b> (2 pts) Montrer les lois de De Morgan : \(\overline{A\cup B}=\overline A\cap\overline B\) et \(\overline{A\cap B}=\overline A\cup\overline B\) (complémentaire dans \(E\)).</p>
<p><b>2.</b> (2 pts) Montrer que \(A\cap(B\triangle C)=(A\cap B)\triangle(A\cap C)\).</p>
<p><b>3.</b> (2 pts) Soit \(D=\{(x,y)\in\mathbb R^2\mid x^2+y^2\le1,\ y\ge x\}\). Dessiner \(D\). Calculer l'aire de \(D\) en justifiant par une symétrie, puis décrire \(D\cap\{y=0\}\) (un segment, à préciser).</p>

<h3>Exercice 4 — Applications (6 points)</h3>
<p><b>1.</b> (2 pts) Soit \(f:\mathbb N\to\mathbb N\) définie par \(f(n)=n/2\) si \(n\) est pair, \(f(n)=(n+1)/2\) si \(n\) est impair, et \(g:\mathbb N\to\mathbb N\), \(g(n)=n+1\). Calculer \(f(0),\dots,f(5)\). Calculer \(f\circ g\) et \(g\circ f\) (distinguer les parités). \(f\) est-elle injective ? surjective ?</p>
<p><b>2.</b> (2 pts) Soit \(f:E\to F\). Montrer que \(f\) est injective si et seulement si \(f(A\cap B)=f(A)\cap f(B)\) pour toutes parties \(A,B\) de \(E\). (Pour « \(\Leftarrow\) », prendre \(A=\{x\}\), \(B=\{x'\}\).)</p>
<p><b>3.</b> (2 pts) Soit \(f:E\to F\) et \(g:F\to G\) deux applications. Montrer que si \(f\) et \(g\) sont bijectives alors \(g\circ f\) est bijective de réciproque \(f^{-1}\circ g^{-1}\). Montrer que si \(g\circ f\) est surjective alors \(g\) est surjective, et donner un exemple où \(f\) n'est pas surjective.</p>`,
};

export default [eval1, eval2, eval3];
