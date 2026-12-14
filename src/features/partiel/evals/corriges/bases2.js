// Corrigés des évaluations blanches de Math Bases 2 (même ordre que ../bases2.js).
const r = String.raw;

const c1 = r`
<h3>Exercice 1</h3>
<p><b>1.</b> Table de vérité (V = vrai, F = faux), \(S=((P\Rightarrow Q)\wedge(Q\Rightarrow R))\Rightarrow(P\Rightarrow R)\) :</p>
<table border="1" cellpadding="3" style="border-collapse:collapse;text-align:center"><tr><th>P</th><th>Q</th><th>R</th><th>P⇒Q</th><th>Q⇒R</th><th>conjonction</th><th>P⇒R</th><th>S</th></tr>
<tr><td>V</td><td>V</td><td>V</td><td>V</td><td>V</td><td>V</td><td>V</td><td>V</td></tr>
<tr><td>V</td><td>V</td><td>F</td><td>V</td><td>F</td><td>F</td><td>F</td><td>V</td></tr>
<tr><td>V</td><td>F</td><td>V</td><td>F</td><td>V</td><td>F</td><td>V</td><td>V</td></tr>
<tr><td>V</td><td>F</td><td>F</td><td>F</td><td>V</td><td>F</td><td>F</td><td>V</td></tr>
<tr><td>F</td><td>V</td><td>V</td><td>V</td><td>V</td><td>V</td><td>V</td><td>V</td></tr>
<tr><td>F</td><td>V</td><td>F</td><td>V</td><td>F</td><td>F</td><td>V</td><td>V</td></tr>
<tr><td>F</td><td>F</td><td>V</td><td>V</td><td>V</td><td>V</td><td>V</td><td>V</td></tr>
<tr><td>F</td><td>F</td><td>F</td><td>V</td><td>V</td><td>V</td><td>V</td><td>V</td></tr></table>
<p>\(S\) est vraie dans tous les cas : c'est une <b>tautologie</b> (transitivité de l'implication).</p>
<p><b>2.</b> \(\forall a\in\mathbb R,\ \exists x\in\mathbb R,\ (x>a\ \text{et}\ f(x)\le0)\).</p>
<p><b>3.</b> Réciproque : « si \(n\) est multiple de 3 alors multiple de 6 » : <b>fausse</b> (\(n=3\)). Contraposée : « si \(n\) n'est pas multiple de 3 alors il n'est pas multiple de 6 » : <b>vraie</b> (équivalente à l'énoncé). « Multiple de 6 » est une condition <b>suffisante</b> pour « multiple de 3 » ; « multiple de 3 » est une condition <b>nécessaire</b> pour « multiple de 6 ».</p>
<p><b>4.</b> <i>Analyse</i> : si \(x\) est solution, alors \(x\ge0\) (une racine est positive) et \(x+2=x^2\), soit \((x-2)(x+1)=0\), donc \(x=2\) ou \(x=-1\). <i>Synthèse</i> : \(x=2\) : \(\sqrt4=2\) ✓. \(x=-1\) : \(\sqrt1=1\ne-1\) ✗. Solution : \(\{2\}\).</p>

<h3>Exercice 2</h3>
<p><b>1.</b> Supposons qu'il existe un plus petit réel strictement positif \(m\). Alors \(\frac m2>0\) et \(\frac m2<m\) : contradiction avec la minimalité de \(m\).</p>
<p><b>2.</b> \(n=1\) : \(1=\frac{1\cdot2\cdot3}6\). Hérédité : \(\frac{n(n+1)(2n+1)}6+(n+1)^2=\frac{(n+1)\big(2n^2+n+6n+6\big)}6=\frac{(n+1)(n+2)(2n+3)}6\), c'est la formule au rang \(n+1\).</p>

<h3>Exercice 3</h3>
<p><b>1.</b> \(x\in A\setminus(B\cup C)\iff x\in A\) et \(x\notin B\) et \(x\notin C\iff(x\in A\text{ et }x\notin B)\) et \((x\in A\text{ et }x\notin C)\iff x\in(A\setminus B)\cap(A\setminus C)\).</p>
<p><b>2.</b> \(A\triangle B=(A\setminus B)\cup(B\setminus A)\) est vide \(\iff A\setminus B=\varnothing\) et \(B\setminus A=\varnothing\iff A\subseteq B\) et \(B\subseteq A\iff A=B\).</p>
<p><b>3.</b> \(\mathcal P(\{1,2\})=\{\varnothing,\{1\},\{2\},\{1,2\}\}\). \(|\mathcal P(\{1,2,3,4,5\})|=2^5=32\). \(|\{1,2\}\times\{a,b,c\}|=2\times3=6\).</p>
<p><b>4.</b> Pour \(0\le y\le1\), \(x\) va de 0 à \(y^2\) : \(D\) est le « triangle curviligne » de sommets \((0,0)\), \((0,1)\), \((1,1)\), limité par l'axe \(x=0\), la droite \(y=1\) et la courbe \(x=y^2\) (c'est-à-dire \(y=\sqrt x\)). En fixant d'abord \(x\) : \(0\le x\le1\) et \(\sqrt x\le y\le1\).

<h3>Exercice 4</h3>
<p><b>1.</b> Si \(y\in f(A\cap B)\), \(y=f(x)\) avec \(x\in A\cap B\), donc \(y\in f(A)\) et \(y\in f(B)\). Si \(f\) est injective et \(y\in f(A)\cap f(B)\) : \(y=f(a)=f(b)\) avec \(a\in A\), \(b\in B\) ; l'injectivité donne \(a=b\in A\cap B\), donc \(y\in f(A\cap B)\). Contre-exemple : \(f(x)=x^2\), \(A=\{-1\}\), \(B=\{1\}\) : \(f(A\cap B)=\varnothing\) mais \(f(A)\cap f(B)=\{1\}\).</p>
<p><b>2.</b> \(x\in f^{-1}(C\cup D)\iff f(x)\in C\cup D\iff f(x)\in C\) ou \(f(x)\in D\iff x\in f^{-1}(C)\cup f^{-1}(D)\).</p>
<p><b>3.</b> \(f(x)=2+\frac3{x-1}\) ne vaut jamais 2 : bien définie. Soit \(y\ne2\) : \(f(x)=y\iff2x+1=y(x-1)\iff x(2-y)=-y-1\iff x=\frac{y+1}{y-2}\). Cette valeur est \(\ne1\) (car \(y+1=y-2\) est impossible), donc \(y\) a <b>exactement un</b> antécédent : \(f\) est bijective et \(f^{-1}(y)=\dfrac{y+1}{y-2}\).</p>
<p><b>4.</b> \(h\circ g(n)=\lfloor2n/2\rfloor=n\) : \(h\circ g=\mathrm{id}\). \(g\circ h(n)=2\lfloor n/2\rfloor\) vaut \(n\) si \(n\) est pair, \(n-1\) si impair. Donc \(h\circ g\ne g\circ h\) (ex. \(n=1\)). \(g\) est injective non surjective (les impairs ne sont pas atteints) ; \(h\) est surjective non injective (\(h(0)=h(1)=0\)).</p>`;

const c2 = r`
<h3>Exercice 1</h3>
<p><b>1.</b> Pour \((P,Q)=(V,V),(V,F),(F,V),(F,F)\) : \(\neg(P\Rightarrow Q)\) vaut F, V, F, F ; \(P\wedge\neg Q\) vaut F, V, F, F. Mêmes colonnes : équivalentes.</p>
<p><b>2.</b> (a) <b>Vraie</b> (\(y=\sqrt[3]{x}\)). Négation : \(\exists x\in\mathbb R,\ \forall y\in\mathbb R,\ y^3\ne x\). (b) <b>Vraie</b> (\(x=0\)). Négation : \(\forall x\in\mathbb N,\ \exists y\in\mathbb N,\ y<x\). (c) <b>Fausse</b> (\(x=0\) : aucun \(y<0\) dans \(\mathbb N\)). Négation : \(\exists x\in\mathbb N,\ \forall y\in\mathbb N,\ y\ge x\) (vraie).</p>
<p><b>3.</b> \(\forall\varepsilon>0,\ \exists N,\ \forall n\ge N,\ |u_n|\le\varepsilon\). Négation : \(\exists\varepsilon>0,\ \forall N,\ \exists n\ge N,\ |u_n|>\varepsilon\). \(x^2=4\) est une condition <b>nécessaire</b> mais pas suffisante pour \(x=2\) (\(x=-2\) la vérifie aussi).</p>

<h3>Exercice 2</h3>
<p><i>Analyse</i> : si \(f=p+i\) avec \(p\) paire et \(i\) impaire, alors \(f(-x)=p(x)-i(x)\). En additionnant et soustrayant : \(p(x)=\frac{f(x)+f(-x)}2\), \(i(x)=\frac{f(x)-f(-x)}2\). Ces expressions sont <b>imposées</b> : unicité. <i>Synthèse</i> : posons \(p(x)=\frac{f(x)+f(-x)}2\) et \(i(x)=\frac{f(x)-f(-x)}2\). \(p(-x)=p(x)\) (paire), \(i(-x)=-i(x)\) (impaire), et \(p+i=f\). Existence prouvée.</p>

<h3>Exercice 3</h3>
<p><b>1.</b> (i)⇒(ii) : si \(A\subseteq B\), alors \(B\subseteq A\cup B\) et \(A\cup B\subseteq B\), donc \(A\cup B=B\). (ii)⇒(iii) : si \(A\cup B=B\), alors \(A\subseteq A\cup B=B\) ; donc \(A\cap B=A\) (car \(A\subseteq A\) et \(A\subseteq B\)). (iii)⇒(i) : si \(A\cap B=A\), alors \(A=A\cap B\subseteq B\). Cycle : les trois sont équivalentes.</p>
<p><b>2.</b> \(X\in\mathcal P(A\cap B)\iff X\subseteq A\cap B\iff X\subseteq A\) et \(X\subseteq B\iff X\in\mathcal P(A)\cap\mathcal P(B)\). Si \(X\subseteq A\) ou \(X\subseteq B\), alors \(X\subseteq A\cup B\) : inclusion. Strictement : \(A=\{1\}\), \(B=\{2\}\) : \(\{1,2\}\in\mathcal P(A\cup B)\) mais ni dans \(\mathcal P(A)\) ni dans \(\mathcal P(B)\).</p>
<p><b>3.</b> \(2^n\) : pour chaque élément de \(E\) on choisit « dans la partie » ou « pas dans la partie » (2 choix indépendants).</p>
<p><b>4.</b> C'est le carré (losange) de sommets \((\pm1,0)\), \((0,\pm1)\) : \(-1\le x\le1\) et \(-(1-|x|)\le y\le1-|x|\).</p>

<h3>Exercice 4</h3>
<p><b>1.</b> Si \(x\in A\), \(f(x)\in f(A)\), donc \(x\in f^{-1}(f(A))\). Si \(f\) est injective et \(x\in f^{-1}(f(A))\), alors \(f(x)=f(a)\) avec \(a\in A\), donc \(x=a\in A\). Pour \(B\) : si \(y\in f(f^{-1}(B))\), \(y=f(x)\) avec \(f(x)\in B\), donc \(y\in B\). Si \(f\) est surjective et \(y\in B\), il existe \(x\) avec \(f(x)=y\in B\), donc \(x\in f^{-1}(B)\) et \(y\in f(f^{-1}(B))\).</p>
<p><b>2.</b> Si \(f(x)=f(x')\), alors \(g(f(x))=g(f(x'))\), donc \(x=x'\) par injectivité de \(g\circ f\). Exemple : \(E=\{0\}\), \(F=\{0,1\}\), \(G=\{0\}\), \(f(0)=0\), \(g(0)=g(1)=0\) : \(g\circ f\) est injective, \(g\) ne l'est pas.</p>
<p><b>3.</b> \((u,v)=(x+y,x-y)\iff x=\frac{u+v}2,\ y=\frac{u-v}2\) : chaque \((u,v)\) a exactement un antécédent ; \(\varphi\) est bijective et \(\varphi^{-1}(u,v)=\big(\frac{u+v}2,\frac{u-v}2\big)\). \(\varphi^{-1}(\{u=v\})=\{(x,y)\mid x+y=x-y\}=\{y=0\}\) : l'axe des abscisses.</p>`;

const c3 = r`
<h3>Exercice 1</h3>
<p><b>1.</b> Pour \((P,Q)=(V,V),(V,F),(F,V),(F,F)\) : \(P\Leftrightarrow Q\) vaut V, F, F, V ; \((P\wedge Q)\vee(\neg P\wedge\neg Q)\) vaut V, F, F, V : équivalentes.</p>
<p><b>2.</b> \(\forall x,y,\ x\le y\Rightarrow f(x)\le f(y)\). Négation : \(\exists x,y,\ x\le y\) et \(f(x)>f(y)\). Exemple : \(f(x)=-x\) avec \(x=0\), \(y=1\).</p>
<p><b>3.</b> \(\exists\ell,\ \forall\varepsilon>0,\ \exists N,\ \forall n\ge N,\ |u_n-\ell|\le\varepsilon\). Négation : \(\forall\ell,\ \exists\varepsilon>0,\ \forall N,\ \exists n\ge N,\ |u_n-\ell|>\varepsilon\).</p>

<h3>Exercice 2</h3>
<p><b>1.</b> \(n=0\) : \(7^0-1=0\) divisible par 6. Hérédité : \(7^{n+1}-1=7(7^n-1)+6\), somme de deux multiples de 6.</p>
<p><b>2.</b> \(n=0\) : \(1>0\). Hérédité : \(2^{n+1}=2^n+2^n>n+2^n\ge n+1\) (car \(2^n\ge1\)).</p>
<p><b>3.</b> Un seul <b>contre-exemple</b> suffit : \(n=40\) donne \(1600+40+41=1681=41^2\), non premier.</p>

<h3>Exercice 3</h3>
<p><b>1.</b> \(x\in\overline{A\cup B}\iff x\notin A\cup B\iff x\notin A\) et \(x\notin B\iff x\in\overline A\cap\overline B\). \(x\in\overline{A\cap B}\iff x\notin A\) ou \(x\notin B\iff x\in\overline A\cup\overline B\).</p>
<p><b>2.</b> Soit \(x\) un élément. Si \(x\notin A\), il n'est dans aucun des deux membres. Si \(x\in A\), alors « \(x\in A\cap B\) » équivaut à « \(x\in B\) » et « \(x\in A\cap C\) » à « \(x\in C\) » ; \(x\) est dans \((A\cap B)\triangle(A\cap C)\) ssi il est dans exactement un des deux, ssi \(x\in B\triangle C\), ssi \(x\in A\cap(B\triangle C)\).</p>
<p><b>3.</b> \(D\) est le <b>demi-disque</b> unité situé au-dessus de la droite \(y=x\) (la droite passe par le centre). Son aire vaut la moitié de celle du disque, par symétrie par rapport à la droite \(y=x\) qui échange les deux moitiés : \(\frac\pi2\). \(D\cap\{y=0\}\) : \(x^2\le1\) et \(0\ge x\), donc le segment \([-1,0]\times\{0\}\).</p>

<h3>Exercice 4</h3>
<p><b>1.</b> \(f(0)=0,\ f(1)=1,\ f(2)=1,\ f(3)=2,\ f(4)=2,\ f(5)=3\). \(f\circ g(n)=f(n+1)\) : \(\frac n2+1\) si \(n\) pair, \(\frac{n+1}2\) si \(n\) impair. \(g\circ f(n)=f(n)+1\) : \(\frac n2+1\) si \(n\) pair, \(\frac{n+1}2+1\) si \(n\) impair. Elles coïncident sur les pairs mais pas sur les impairs. \(f\) est <b>non injective</b> (\(f(1)=f(2)\)) et <b>surjective</b> (\(f(2k)=k\)).</p>
<p><b>2.</b> (⇒) L'inclusion \(f(A\cap B)\subseteq f(A)\cap f(B)\) est toujours vraie ; réciproquement si \(y=f(a)=f(b)\) avec \(a\in A\), \(b\in B\), l'injectivité donne \(a=b\in A\cap B\). (⇐) Si \(f(x)=f(x')\) : avec \(A=\{x\}\), \(B=\{x'\}\), \(f(A)\cap f(B)=\{f(x)\}\ne\varnothing\), donc \(f(A\cap B)\ne\varnothing\), donc \(A\cap B\ne\varnothing\) : \(x=x'\).</p>
<p><b>3.</b> \(g\circ f\) est injective (composée d'injections) et surjective (composée de surjections) ; \((g\circ f)\circ(f^{-1}\circ g^{-1})=\mathrm{id}_G\) et \((f^{-1}\circ g^{-1})\circ(g\circ f)=\mathrm{id}_E\), donc la réciproque est \(f^{-1}\circ g^{-1}\). Si \(g\circ f\) est surjective et \(z\in G\), il existe \(x\) avec \(g(f(x))=z\), donc \(z\) a pour antécédent \(f(x)\) par \(g\) : \(g\) est surjective. Exemple : \(E=\{0\}\), \(F=\{0,1\}\), \(G=\{0\}\), \(f(0)=0\), \(g(0)=g(1)=0\) : \(g\circ f\) est surjective, mais \(f\) ne l'est pas.</p>`;

export default [c1, c2, c3];
