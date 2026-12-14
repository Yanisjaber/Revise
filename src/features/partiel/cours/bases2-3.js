// Cours « Applications » (Math1-bases2, cours 3). Sources (jamais modifiées) : bases2 cm-4, td-3, polycopié chap. 3, feuille 3.
import { rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/bases2-3.js";
import { EXOS } from "../bases2.exos.js";
const r = String.raw;

// Diagramme à flèches entre deux ensembles. pairs = [indice dans A, indice dans B].
function arrows(title, A, B, pairs, color = "var(--acc)") {
  const n = Math.max(A.length, B.length), h = 44 + n * 32, y = (i) => 40 + i * 32;
  let s = `<svg viewBox="0 0 190 ${h}" style="width:100%;max-width:200px" role="img" aria-label="${title}"><text x="95" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="${color}">${title}</text>`;
  s += `<ellipse cx="38" cy="${h / 2 + 8}" rx="30" ry="${(A.length * 32 + 18) / 2}" fill="var(--accbg)" stroke="var(--acc)"/><ellipse cx="152" cy="${h / 2 + 8}" rx="30" ry="${(B.length * 32 + 18) / 2}" fill="var(--okbg)" stroke="var(--ok)"/>`;
  for (const [i, j] of pairs) s += `<line x1="46" y1="${y(i) + 4}" x2="140" y2="${y(j) + 4}" stroke="${color}" stroke-width="1.8"/><circle cx="140" cy="${y(j) + 4}" r="2.6" fill="${color}"/>`;
  A.forEach((t, i) => (s += `<circle cx="42" cy="${y(i) + 4}" r="3.3" fill="var(--acc)"/><text x="30" y="${y(i) + 8}" text-anchor="end" font-size="12" fill="currentColor">${t}</text>`));
  B.forEach((t, j) => (s += `<circle cx="148" cy="${y(j) + 4}" r="3.3" fill="var(--ok)"/><text x="160" y="${y(j) + 8}" font-size="12" fill="currentColor">${t}</text>`));
  return s + "</svg>";
}

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Une <b>application</b> est une règle qui associe à <b>chaque</b> élément d'un ensemble de départ <b>exactement un</b> élément d'un ensemble d'arrivée. Ce cours précise ce qu'on peut faire avec : regarder où vont des <i>parties</i> d'ensembles (image directe, image réciproque), <b>enchaîner</b> deux applications (composition), et classer les applications en <b>injectives</b> (« pas de collision »), <b>surjectives</b> (« tout est atteint ») et <b>bijectives</b> (les deux, donc réversibles).</div>

<h3>1. Qu'est-ce qu'une application ?</h3>
<div class="def"><span class="bt">Définition</span>Une <b>application</b> \(f:E\to F\) associe à <b>chaque</b> \(x\in E\) <b>un seul</b> élément \(f(x)\in F\). \(E\) est l'<b>ensemble de départ</b>, \(F\) l'<b>ensemble d'arrivée</b>, \(f(x)\) l'<b>image</b> de \(x\). Si \(f(x)=y\), on dit que \(x\) est un <b>antécédent</b> de \(y\). On note \(f:E\to F,\ x\mapsto f(x)\).</div>
<div class="retenir"><span class="bt">Le test des flèches</span>Dans un diagramme de flèches de \(E\) vers \(F\) : <b>exactement une flèche part de chaque point de \(E\)</b>. C'est « au moins une » (tout \(x\) a une image) et « au plus une » (pas deux images). En revanche, un point de \(F\) peut recevoir 0, 1 ou plusieurs flèches.</div>
<figure>
<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">
${arrows("Application ✓", ["1", "2", "3"], ["a", "b", "c"], [[0, 0], [1, 2], [2, 0]], "var(--ok)")}
${arrows("✗ : 2 sans image", ["1", "2", "3"], ["a", "b", "c"], [[0, 0], [2, 1]], "var(--ko,#c0392b)")}
${arrows("✗ : 1 a deux images", ["1", "2", "3"], ["a", "b", "c"], [[0, 0], [0, 1], [1, 2], [2, 2]], "var(--ko,#c0392b)")}
</div>
<figcaption class="small muted">Seul le premier diagramme est une application : chaque point de gauche a une flèche, une seule.</figcaption>
</figure>
<div class="def"><span class="bt">Définition formelle (graphe)</span>Le <b>graphe</b> de \(f\) est \(G_f=\{(x,f(x)):\ x\in E\}\subseteq E\times F\). Une partie \(G\) de \(E\times F\) est le graphe d'une application si et seulement si \(\forall x\in E,\ \exists!\,y\in F,\ (x,y)\in G\).</div>
<div class="warn"><span class="bt">Attention · deux applications sont égales seulement si…</span>elles ont <b>même ensemble de départ, même ensemble d'arrivée et mêmes valeurs</b>. \(\sin\) définie sur \(\mathbb{R}\) et \(\sin\) définie sur \([0,+\infty[\) sont deux applications <b>différentes</b>. De même, \(x\mapsto\frac1x\) est une <b>application</b> sur \(\mathbb{R}^*\) mais seulement une <b>fonction</b> (non définie en 0) sur \(\mathbb{R}\).</div>
<div class="note"><span class="bt">Notation</span>L'ensemble des applications de \(E\) dans \(F\) se note \(F^E\) ou \(\mathcal{F}(E,F)\). Si \(|E|=e\) et \(|F|=f\), il y en a \(f^e\) (chaque élément de \(E\) a \(f\) choix). Par exemple \(\{0,1\}^{\{0,1\}}\) a \(2^2=4\) éléments. \(\mathbb{R}^{\mathbb{N}}\) est l'ensemble des suites réelles.</div>

<h3>2. Image directe et image réciproque</h3>
<div class="def"><span class="bt">Définitions</span>Soient \(f:E\to F\), \(A\subseteq E\) et \(B\subseteq F\).
<ul>
<li><b>Image directe</b> : \(f(A)=\{f(x):\ x\in A\}\subseteq F\) (« où vont les éléments de \(A\) »). Cas particulier \(\operatorname{Im}(f)=f(E)\).</li>
<li><b>Image réciproque</b> (préimage) : \(f^{-1}(B)=\{x\in E:\ f(x)\in B\}\subseteq E\) (« qui atterrit dans \(B\) »).</li>
</ul></div>
<div class="warn"><span class="bt">Attention</span>La notation \(f^{-1}(B)\) existe <b>même si \(f\) n'est pas bijective</b> : ce n'est qu'un ensemble de \(x\). Ne la confonds pas avec l'<b>application réciproque</b> (partie 5).</div>
<div class="ex"><span class="bt">Exemple avec flèches</span>\(E=\{1,2,3,4\}\), \(F=\{a,b,c\}\), \(G_f=\{(1,a),(2,c),(3,a),(4,a)\}\). Alors \(f(\{1,2,3\})=\{a,c\}\) ; \(f^{-1}(\{a\})=\{1,3,4\}\) ; \(f^{-1}(\{b\})=\varnothing\) ; \(\operatorname{Im}(f)=\{a,c\}\) (\(b\) n'a pas d'antécédent).</div>
<div class="ex"><span class="bt">Exemple avec une parabole · \(g(x)=x^2-3x+2\)</span>Forme canonique : \(g(x)=\left(x-\frac32\right)^2-\frac14\) ; minimum \(-\frac14\) en \(x=\frac32\), \(g(1)=g(2)=0\). Image d'un intervalle : \(g(]1,2[)=[-\frac14,0[\). <b>Antécédents de \(y\)</b> : on résout \(x^2-3x+2-y=0\), de discriminant \(1+4y\) : aucun si \(y<-\frac14\), un seul si \(y=-\frac14\), deux si \(y>-\frac14\).</div>

<h3>3. La composition</h3>
<div class="def"><span class="bt">Définition</span>Pour \(f:E\to F\) et \(g:F\to G\), la <b>composée</b> est \(g\circ f:E\to G,\ x\mapsto g(f(x))\) : on applique <b>d'abord \(f\), puis \(g\)</b> (on lit de droite à gauche).</div>
<ul>
<li>Pour que \(g\circ f\) ait un sens, l'<b>arrivée de \(f\) doit être incluse dans le départ de \(g\)</b>.</li>
<li>La composition est <b>associative</b> : \(h\circ(g\circ f)=(h\circ g)\circ f\).</li>
<li>Elle n'est <b>pas commutative</b> : en général \(f\circ g\ne g\circ f\). Exemple : \(f(x)=x+1\), \(g(x)=x^2\) : \(g\circ f(x)=(x+1)^2\) et \(f\circ g(x)=x^2+1\).</li>
</ul>
<h4>Applications particulières à connaître</h4>
<ul>
<li><b>Identité</b> \(\operatorname{Id}_A:A\to A,\ x\mapsto x\) (élément neutre de la composition).</li>
<li><b>Injection canonique</b> \(A\to B\) (si \(A\subseteq B\)), \(x\mapsto x\).</li>
<li><b>Projection</b> \(\pi_i:A_1\times\dots\times A_k\to A_i,\ (a_1,\dots,a_k)\mapsto a_i\).</li>
<li><b>Fonction caractéristique</b> \(\mathbf 1_A:\Omega\to\{0,1\}\) (1 si \(x\in A\), 0 sinon).</li>
</ul>

<h3>4. Injective, surjective, bijective</h3>
<div class="def"><span class="bt">Injective</span>\(f:E\to F\) est <b>injective</b> si
\[\forall x,x'\in E,\quad f(x)=f(x')\ \Rightarrow\ x=x'.\]
« Deux éléments différents ont des images différentes » : chaque \(y\in F\) a <b>au plus un</b> antécédent (pas de collision).</div>
<div class="def"><span class="bt">Surjective</span>\(f:E\to F\) est <b>surjective</b> si
\[\forall y\in F,\ \exists x\in E,\quad f(x)=y\qquad(\iff\operatorname{Im}(f)=F).\]
Chaque \(y\in F\) a <b>au moins un</b> antécédent (tout est atteint).</div>
<div class="def"><span class="bt">Bijective</span>\(f\) est <b>bijective</b> si elle est injective <b>et</b> surjective : chaque \(y\in F\) a <b>exactement un</b> antécédent : \(\forall y\in F,\ \exists!\,x\in E,\ f(x)=y\).</div>
<figure>
<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">
${arrows("Injective seulement", ["1", "2", "3"], ["a", "b", "c", "d"], [[0, 0], [1, 1], [2, 3]])}
${arrows("Surjective seulement", ["1", "2", "3", "4"], ["a", "b", "c"], [[0, 0], [1, 0], [2, 1], [3, 2]])}
${arrows("Bijective", ["1", "2", "3"], ["a", "b", "c"], [[0, 1], [1, 2], [2, 0]], "var(--ok)")}
</div>
<figcaption class="small muted">Injective : <b>pas deux flèches</b> vers le même point. Surjective : <b>chaque</b> point d'arrivée est touché.</figcaption>
</figure>
<table class="tbl">
<tr><th>Propriété</th><th>Démontrer</th><th>Réfuter</th></tr>
<tr><td>Injective</td><td>Supposer \(f(x)=f(x')\), en déduire \(x=x'\)</td><td>Deux \(x\ne x'\) de même image</td></tr>
<tr><td>Surjective</td><td>Fixer \(y\in F\), résoudre \(f(x)=y\), vérifier que \(x\in E\)</td><td>Un \(y\) qui n'a aucun antécédent</td></tr>
</table>
<div class="warn"><span class="bt">Attention · les ensembles comptent !</span>\(n\mapsto n+1\) est : <b>bijective</b> de \(\mathbb{Z}\) dans \(\mathbb{Z}\) (réciproque \(n\mapsto n-1\)) ; <b>bijective</b> de \(\mathbb{N}\) dans \(\mathbb{N}^*\) ; seulement <b>injective</b> de \(\mathbb{N}\) dans \(\mathbb{N}\) (0 n'a pas d'antécédent). On peut toujours rendre \(f\) surjective en <b>réduisant l'arrivée</b> à \(\operatorname{Im}(f)\).</div>
<div class="ex"><span class="bt">Exemple · les décalages de suites (\(U=\mathbb{R}^{\mathbb{N}}\))</span>Décalage à gauche \(S_g(u_0,u_1,\dots)=(u_1,u_2,\dots)\) : <b>surjectif</b> (pour toute suite \(v\), \(S_g(0,v_0,v_1,\dots)=v\)) mais <b>non injectif</b> (\((1,0,0,\dots)\) et \((2,0,0,\dots)\) ont la même image). Décalage à droite \(S_d(u_0,u_1,\dots)=(0,u_0,u_1,\dots)\) : <b>injectif</b>, <b>non surjectif</b> (une suite commençant par 1 n'est jamais atteinte). \(S_g\circ S_d=\operatorname{Id}_U\) mais \(S_d\circ S_g\ne\operatorname{Id}_U\) (il remplace le premier terme par 0).</div>
<div class="ex"><span class="bt">Un exemple à connaître · \(h:\mathbb{N}\times\mathbb{N}\to\mathbb{N}^*,\ (p,q)\mapsto2^p(2q+1)\) est bijective</span><b>Injective</b> : si \(2^p(2q+1)=2^{p'}(2q'+1)\), comme \(2q+1\) et \(2q'+1\) sont impairs, les puissances de 2 qui divisent le nombre sont égales : \(p=p'\), puis \(q=q'\). <b>Surjective</b> : pour \(n\ge1\), soit \(p\) la plus grande puissance de 2 qui divise \(n\) ; alors \(n=2^pn'\) avec \(n'\) impair, \(n'=2q+1\).</div>

<h3>5. Application réciproque</h3>
<div class="thm"><span class="bt">Théorème · caractérisation de la bijectivité</span>\(f:E\to F\) est bijective <b>si et seulement s'il existe</b> \(g:F\to E\) telle que \(g\circ f=\operatorname{Id}_E\) et \(f\circ g=\operatorname{Id}_F\). Alors \(g\) est unique : c'est l'<b>application réciproque</b>, notée \(f^{-1}\).</div>
<div class="ex"><span class="bt">Preuve (à savoir refaire)</span>(⇒) Si \(f\) est bijective, on pose \(g(y)=\) l'unique antécédent de \(y\). (⇐) \(g\circ f=\operatorname{Id}\) donne l'<b>injectivité</b> : \(f(x)=f(x')\Rightarrow g(f(x))=g(f(x'))\Rightarrow x=x'\). \(f\circ g=\operatorname{Id}\) donne la <b>surjectivité</b> : \(y=f(g(y))\) a pour antécédent \(g(y)\). \(\square\)</div>
<div class="retenir"><span class="bt">Méthode · montrer qu'une application est bijective</span>Soit on montre <b>injective</b> et <b>surjective</b> ; soit on « devine » \(g\) et on vérifie \(g\circ f=\operatorname{Id}_E\) et \(f\circ g=\operatorname{Id}_F\) (alors \(f^{-1}=g\)). Pour deviner : on résout \(y=f(x)\) en \(x\).</div>
<div class="thm"><span class="bt">Composée de bijections</span>Si \(f:E\to F\) et \(g:F\to G\) sont bijectives, \(g\circ f\) l'est et \((g\circ f)^{-1}=f^{-1}\circ g^{-1}\) : <b>l'ordre s'inverse</b> (pour défaire « mettre ses chaussettes puis ses chaussures », on enlève d'abord les chaussures).</div>

<h3>6. Résultats utiles (feuille 3)</h3>
<div class="retenir"><span class="bt">À connaître et savoir prouver</span>
<ul class="sum">
<li>\(A\subseteq f^{-1}(f(A))\), avec <b>égalité si \(f\) est injective</b>.</li>
<li>\(f(f^{-1}(B))\subseteq B\), avec <b>égalité si \(f\) est surjective</b>.</li>
<li>\(A\subseteq A'\Rightarrow f(A)\subseteq f(A')\) ; \(f(A\cup A')=f(A)\cup f(A')\) ; \(f(A\cap A')\subseteq f(A)\cap f(A')\) (égalité si \(f\) injective).</li>
<li>\(f^{-1}(C\cup D)=f^{-1}(C)\cup f^{-1}(D)\) ; \(f^{-1}(C\cap D)=f^{-1}(C)\cap f^{-1}(D)\) ; \(f^{-1}(F\setminus C)=E\setminus f^{-1}(C)\).</li>
<li>\(g\circ f\) injective \(\Rightarrow\) \(f\) injective ; \(g\circ f\) surjective \(\Rightarrow\) \(g\) surjective. (Pas le reste : \(g\) n'est pas forcément injective, \(f\) pas forcément surjective.)</li>
</ul></div>
<div class="ex"><span class="bt">Pourquoi \(f(A\cap A')\subseteq f(A)\cap f(A')\) mais pas l'égalité ?</span>Si \(y=f(x)\) avec \(x\in A\cap A'\), alors \(y\in f(A)\) et \(y\in f(A')\). Mais \(y\) peut être dans les deux images avec <b>deux antécédents différents</b> (un dans \(A\), un dans \(A'\)) : avec \(f(x)=x^2\), \(A=\{-1\}\), \(A'=\{1\}\) : \(f(A\cap A')=\varnothing\) mais \(f(A)\cap f(A')=\{1\}\).</div>
<div class="note"><span class="bt">Théorème de Cantor (pour info)</span>Il n'existe <b>aucune bijection</b> (ni surjection) de \(E\) sur \(\mathcal{P}(E)\). Preuve : si \(f:E\to\mathcal{P}(E)\), l'ensemble \(A=\{x\in E:\ x\notin f(x)\}\) n'a pas d'antécédent (si \(A=f(a)\), alors \(a\in A\Leftrightarrow a\notin A\)). Il y a donc « plus » de parties de \(E\) que d'éléments de \(E\).</div>

<h3>7. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Ce qu'il faut savoir par cœur</span>
<ul class="sum">
<li>Application : <b>exactement une flèche</b> par élément de départ. Égalité = mêmes ensembles + mêmes valeurs.</li>
<li>\(f(A)=\{f(x):x\in A\}\) ; \(f^{-1}(B)=\{x:f(x)\in B\}\) (n'exige pas la bijectivité).</li>
<li>Injective : \(f(x)=f(x')\Rightarrow x=x'\). Surjective : \(\forall y\,\exists x,\ f(x)=y\). Bijective = les deux = \(\exists g\) avec \(g\circ f=\operatorname{Id}\) et \(f\circ g=\operatorname{Id}\).</li>
<li>\((g\circ f)^{-1}=f^{-1}\circ g^{-1}\). \(g\circ f\) injective \(\Rightarrow f\) injective ; \(g\circ f\) surjective \(\Rightarrow g\) surjective.</li>
<li>\(A\subseteq f^{-1}(f(A))\) (égalité si injective) ; \(f(f^{-1}(B))\subseteq B\) (égalité si surjective).</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Quelle condition caractérise une application \\(f:E\\to F\\) ?", c: ["chaque \\(y\\in F\\) a exactement un antécédent", "chaque \\(x\\in E\\) a exactement une image", "chaque \\(x\\in E\\) a au moins deux images", "\\(E\\) et \\(F\\) ont le même nombre d'éléments"], r: 1, e: "Exactement une flèche part de chaque élément du départ. A décrit une bijection, pas une application quelconque." },
  { id: "q2", q: "Quand \\(f\\) et \\(g\\) sont-elles égales ?", c: ["quand \\(f(x)=g(x)\\) pour tout \\(x\\) seulement", "quand elles ont mêmes ensembles de départ et d'arrivée et mêmes valeurs", "quand leurs courbes se croisent", "quand elles ont le même ensemble de départ"], r: 1, e: "Une application est la donnée du départ, de l'arrivée et de la règle. \\(\\sin:\\mathbb{R}\\to\\mathbb{R}\\) et \\(\\sin:[0,+\\infty[\\to\\mathbb{R}\\) sont différentes." },
  { id: "q3", q: "Combien y a-t-il d'applications de \\(\\{1,2,3\\}\\) dans \\(\\{a,b\\}\\) ?", c: ["6", "8", "9", "5"], r: 1, e: "Chaque élément de \\(E\\) a 2 choix d'image : \\(2^3=8\\) (en général \\(|F|^{|E|}\\))." },
  { id: "q4", q: "Que désigne \\(f^{-1}(B)\\) pour \\(B\\subseteq F\\) ?", c: ["l'image de \\(B\\) par la réciproque, qui n'existe que si \\(f\\) est bijective", "l'ensemble \\(\\{x\\in E:\\ f(x)\\in B\\}\\), défini pour toute \\(f\\)", "l'ensemble \\(\\{f(x):x\\in B\\}\\)", "le complémentaire de \\(f(B)\\)"], r: 1, e: "L'image réciproque est un ensemble de \\(x\\), qui existe toujours. C est l'image directe \\(f(B)\\) (pour \\(B\\subseteq E\\))." },
  { id: "q5", q: "\\(G_f=\\{(1,a),(2,c),(3,a),(4,a)\\}\\) de \\(\\{1,2,3,4\\}\\) vers \\(\\{a,b,c\\}\\). Que vaut \\(f^{-1}(\\{a\\})\\) ?", c: ["\\(\\{a\\}\\)", "\\(\\{1,3,4\\}\\)", "\\(\\{1,2,3,4\\}\\)", "\\(\\{2\\}\\)"], r: 1, e: "On cherche tous les \\(x\\) dont l'image est \\(a\\) : 1, 3 et 4." },
  { id: "q6", q: "Même \\(f\\). Que vaut \\(f^{-1}(\\{b\\})\\) ?", c: ["\\(\\{b\\}\\)", "\\(\\varnothing\\)", "\\(\\{2\\}\\)", "n'est pas défini"], r: 1, e: "Aucun \\(x\\) n'a pour image \\(b\\) : l'image réciproque est vide (mais elle est bien définie)." },
  { id: "q7", q: "Pour \\(f(x)=x+1\\) et \\(g(x)=x^2\\), que vaut \\(g\\circ f(x)\\) ?", c: ["\\(x^2+1\\)", "\\((x+1)^2\\)", "\\(x^2+x+1\\)", "\\(x^2\\cdot(x+1)\\)"], r: 1, e: "\\(g\\circ f(x)=g(f(x))=(x+1)^2\\). Ne confonds pas avec \\(f\\circ g(x)=x^2+1\\) : la composition n'est pas commutative." },
  { id: "q8", q: "La définition « \\(f(x)=f(x')\\Rightarrow x=x'\\) » caractérise…", c: ["une application surjective", "une application injective", "une application bijective", "toute application"], r: 1, e: "C'est l'injectivité : deux éléments qui ont la même image sont égaux (au plus un antécédent)." },
  { id: "q9", q: "Que signifie « \\(f:E\\to F\\) surjective » ?", c: ["tout \\(x\\in E\\) a une image", "tout \\(y\\in F\\) a au moins un antécédent", "tout \\(y\\in F\\) a au plus un antécédent", "\\(E=F\\)"], r: 1, e: "Surjective : \\(\\operatorname{Im}(f)=F\\). « Au plus un » correspond à l'injectivité." },
  { id: "q10", q: "\\(n\\mapsto n+1\\) de \\(\\mathbb{N}\\) dans \\(\\mathbb{N}\\) est…", c: ["bijective", "injective mais pas surjective", "surjective mais pas injective", "ni l'une ni l'autre"], r: 1, e: "Injective (\\(n+1=m+1\\Rightarrow n=m\\)), pas surjective : 0 n'a pas d'antécédent dans \\(\\mathbb{N}\\). De \\(\\mathbb{N}\\) dans \\(\\mathbb{N}^*\\), elle serait bijective." },
  { id: "q11", q: "Quelle est l'application réciproque de \\(f\\) si \\(f\\) est bijective ?", c: ["l'application \\(g\\) telle que \\(g\\circ f=\\operatorname{Id}_E\\) et \\(f\\circ g=\\operatorname{Id}_F\\)", "l'application \\(x\\mapsto\\frac1{f(x)}\\)", "l'application \\(x\\mapsto-f(x)\\)", "\\(f\\circ f\\)"], r: 0, e: "\\(f^{-1}\\) défait \\(f\\) : c'est l'unique \\(g\\) qui vérifie les deux égalités. Ce n'est pas l'inverse \\(\\frac1{f}\\)." },
  { id: "q12", q: "\\((g\\circ f)^{-1}\\) vaut…", c: ["\\(g^{-1}\\circ f^{-1}\\)", "\\(f^{-1}\\circ g^{-1}\\)", "\\(f^{-1}\\circ g\\)", "\\(g\\circ f\\)"], r: 1, e: "L'ordre s'inverse : on défait d'abord \\(g\\) (appliqué en dernier), puis \\(f\\) : \\(f^{-1}\\circ g^{-1}\\)." },
  { id: "q13", q: "Si \\(g\\circ f\\) est injective, que peut-on dire ?", c: ["\\(g\\) est injective", "\\(f\\) est injective", "\\(f\\) est surjective", "\\(g\\) est surjective"], r: 1, e: "Si \\(f(x)=f(x')\\), alors \\(g(f(x))=g(f(x'))\\), donc \\(x=x'\\). Seule \\(f\\) est forcément injective." },
  { id: "q14", q: "Quelle inclusion est toujours vraie ?", c: ["\\(f^{-1}(f(A))\\subseteq A\\)", "\\(A\\subseteq f^{-1}(f(A))\\)", "\\(B\\subseteq f(f^{-1}(B))\\)", "\\(f(A\\cap A')=f(A)\\cap f(A')\\)"], r: 1, e: "Si \\(x\\in A\\), alors \\(f(x)\\in f(A)\\), donc \\(x\\in f^{-1}(f(A))\\). L'égalité demande l'injectivité ; C demande la surjectivité ; D n'est vraie que pour \\(f\\) injective." },
  { id: "q15", q: "Pour \\(f(x)=x^2\\) sur \\(\\mathbb{R}\\), \\(A=\\{-1\\}\\), \\(A'=\\{1\\}\\), que vaut \\(f(A\\cap A')\\) ?", c: ["\\(\\{1\\}\\)", "\\(\\varnothing\\)", "\\(\\{-1,1\\}\\)", "\\(\\{0\\}\\)"], r: 1, e: "\\(A\\cap A'=\\varnothing\\), donc \\(f(\\varnothing)=\\varnothing\\), alors que \\(f(A)\\cap f(A')=\\{1\\}\\) : l'inclusion \\(f(A\\cap A')\\subseteq f(A)\\cap f(A')\\) peut être stricte." },
], qcm));

const exemple = {
  titre: "Montrer qu'une application est bijective et calculer sa réciproque",
  enonce: r`<p>Soit \(f:\mathbb{R}\setminus\{1\}\to\mathbb{R}\setminus\{2\}\), \(f(x)=\dfrac{2x+1}{x-1}\). Montrer que \(f\) est bien définie, bijective, et calculer \(f^{-1}\).</p>`,
  corrige: r`
<p><b>Étape 1 : \(f\) est bien une application.</b> Pour \(x\ne1\), \(f(x)\) existe. Il faut aussi que \(f(x)\ne2\) : si \(\frac{2x+1}{x-1}=2\), alors \(2x+1=2x-2\), soit \(1=-2\), impossible. Donc \(f(x)\in\mathbb{R}\setminus\{2\}\) ✓.</p>
<p><b>Étape 2 : résoudre \(y=f(x)\).</b> Soit \(y\in\mathbb{R}\setminus\{2\}\). Pour \(x\ne1\) :
\[y=\frac{2x+1}{x-1}\iff y(x-1)=2x+1\iff x(y-2)=y+1\iff x=\frac{y+1}{y-2}\]
(on a divisé par \(y-2\ne0\)). C'est le point clé : <b>l'équation a une unique solution</b>.</p>
<p><b>Étape 3 : vérifier que la solution est dans l'ensemble de départ.</b> \(x=\frac{y+1}{y-2}\) vaut 1 seulement si \(y+1=y-2\), impossible. Donc \(x\in\mathbb{R}\setminus\{1\}\) ✓.</p>
<p><b>Étape 4 : conclure.</b> Tout \(y\in\mathbb{R}\setminus\{2\}\) a <b>exactement un</b> antécédent : \(f\) est bijective et
\[f^{-1}:\mathbb{R}\setminus\{2\}\to\mathbb{R}\setminus\{1\},\quad y\mapsto\frac{y+1}{y-2}.\]
<b>Vérification</b> : \(f(f^{-1}(y))=\dfrac{2\frac{y+1}{y-2}+1}{\frac{y+1}{y-2}-1}=\dfrac{2y+2+y-2}{y+1-(y-2)}=\dfrac{3y}{3}=y\) ✓.</p>
<p><b>À retenir :</b> pour la bijectivité, on résout \(y=f(x)\) ; unicité + appartenance à l'ensemble de départ = bijection, et la solution est \(f^{-1}\).</p>`,
};

const entrainement = [
  { id: "e1", titre: "Images et préimages avec une parabole", enonce: r`<p>Soit \(f:\mathbb{R}\to\mathbb{R}\), \(f(x)=x^2-3x+2\). (1) Calculer \(f(]1,2[)\) et \(f([0,3])\). (2) Déterminer \(f^{-1}(\{0\})\) et \(f^{-1}(]-\infty,0])\). (3) Combien d'antécédents a \(y=3\) ? \(f\) est-elle injective ? surjective ?</p>`, indice: "Forme canonique \\(f(x)=(x-\\tfrac32)^2-\\tfrac14\\), minimum \\(-\\tfrac14\\) en \\(\\tfrac32\\).", corrige: r`<p>(1) \(f(]1,2[)=[-\frac14,0[\) (le minimum \(-\frac14\) est atteint en \(\frac32\in]1,2[\), et les bornes \(f(1)=f(2)=0\) ne sont pas atteintes). \(f([0,3])=[-\frac14,2]\) (\(f(0)=2\), \(f(3)=2\)).</p>
<p>(2) \(f(x)=0\iff x\in\{1,2\}\). \(f(x)\le0\iff(x-1)(x-2)\le0\iff x\in[1,2]\). Donc \(f^{-1}(\{0\})=\{1,2\}\), \(f^{-1}(]-\infty,0])=[1,2]\).</p>
<p>(3) \(x^2-3x-1=0\), \(\Delta=13>0\) : <b>2</b> antécédents. \(f\) n'est pas injective (\(f(1)=f(2)\)) ni surjective (\(-1\) n'est pas atteint).</p>` },
  { id: "e2", titre: "Image directe et réciproque : inclusions et égalités", enonce: r`<p>Soit \(f:E\to F\), \(A,A'\subseteq E\), \(B,B'\subseteq F\). Montrer : (1) \(A\subseteq A'\Rightarrow f(A)\subseteq f(A')\) ; (2) \(f(A\cup A')=f(A)\cup f(A')\) ; (3) \(f(A\cap A')\subseteq f(A)\cap f(A')\), avec égalité si \(f\) est injective ; (4) \(f^{-1}(B\cap B')=f^{-1}(B)\cap f^{-1}(B')\).</p>`, indice: "Pour (3) avec égalité : prends \\(y\\in f(A)\\cap f(A')\\), donc \\(y=f(a)=f(a')\\), et utilise l'injectivité.", corrige: r`<p>(1) \(y\in f(A)\Rightarrow y=f(x),\ x\in A\subseteq A'\Rightarrow y\in f(A')\).</p>
<p>(2) \(y\in f(A\cup A')\iff\exists x\in A\cup A',\ y=f(x)\iff(\exists x\in A,\ y=f(x))\vee(\exists x\in A',\ y=f(x))\iff y\in f(A)\cup f(A')\).</p>
<p>(3) Si \(y=f(x)\), \(x\in A\cap A'\), alors \(y\in f(A)\cap f(A')\). Si \(f\) est injective et \(y=f(a)=f(a')\) avec \(a\in A\), \(a'\in A'\), alors \(a=a'\in A\cap A'\), donc \(y\in f(A\cap A')\).</p>
<p>(4) \(x\in f^{-1}(B\cap B')\iff f(x)\in B\wedge f(x)\in B'\iff x\in f^{-1}(B)\cap f^{-1}(B')\).</p>` },
  { id: "e3", titre: "\\(f(f^{-1}(B))\\) et \\(f^{-1}(f(A))\\)", enonce: r`<p>Montrer \(A\subseteq f^{-1}(f(A))\) et \(f(f^{-1}(B))\subseteq B\). Donner un exemple où l'inclusion est stricte, puis montrer l'égalité dans le premier cas si \(f\) est injective et dans le second si \(f\) est surjective.</p>`, indice: "Exemple : \\(f(x)=x^2\\), \\(A=\\{1\\}\\) donne \\(f^{-1}(f(A))=\\{-1,1\\}\\).", corrige: r`<p>\(x\in A\Rightarrow f(x)\in f(A)\Rightarrow x\in f^{-1}(f(A))\). Et \(y\in f(f^{-1}(B))\Rightarrow y=f(x)\) avec \(f(x)\in B\), donc \(y\in B\).</p>
<p>Exemple strict : \(f(x)=x^2\), \(A=\{1\}\) : \(f^{-1}(f(A))=\{-1,1\}\supsetneq A\) ; \(B=[-1,1]\) : \(f(f^{-1}(B))=[0,1]\subsetneq B\).</p>
<p>Si \(f\) injective : \(x\in f^{-1}(f(A))\Rightarrow f(x)=f(a)\) avec \(a\in A\Rightarrow x=a\in A\). Si \(f\) surjective et \(y\in B\) : \(y=f(x)\) pour un \(x\), et \(x\in f^{-1}(B)\), donc \(y\in f(f^{-1}(B))\).</p>` },
  { id: "e4", titre: "Composer, commuter", enonce: r`<p>Soient \(f:\mathbb{R}\to\mathbb{R}\), \(f(x)=2x+1\) et \(g:\mathbb{R}\to\mathbb{R}\), \(g(x)=x^2\). Calculer \(g\circ f\) et \(f\circ g\). Sont-elles égales ? Trouver tous les \(x\) tels que \(f\circ g(x)=g\circ f(x)\).</p>`, indice: "Égalité de fonctions = pour tout \\(x\\) ; ici on cherche seulement les \\(x\\) où elles coïncident.", corrige: r`<p>\(g\circ f(x)=(2x+1)^2\), \(f\circ g(x)=2x^2+1\). Pas égales (\(x=1\) : \(9\ne3\)). Équation : \(4x^2+4x+1=2x^2+1\iff2x^2+4x=0\iff x\in\{0,-2\}\).</p>` },
  { id: "e5", titre: "Injectivité, surjectivité et composition", enonce: r`<p>Soient \(f:E\to F\), \(g:F\to G\). Montrer : (1) \(g\circ f\) injective \(\Rightarrow\) \(f\) injective ; (2) \(g\circ f\) surjective \(\Rightarrow\) \(g\) surjective ; (3) donner un exemple où \(g\circ f\) est bijective mais où ni \(f\) n'est surjective ni \(g\) injective.</p>`, indice: "Pour (3), \\(E=\\{1\\}\\), \\(F=\\{a,b\\}\\), \\(G=\\{1\\}\\).", corrige: r`<p>(1) \(f(x)=f(x')\Rightarrow g(f(x))=g(f(x'))\Rightarrow x=x'\). (2) \(z\in G\) s'écrit \(g(f(x))\) : \(f(x)\) est un antécédent de \(z\) par \(g\).</p>
<p>(3) \(E=G=\{1\}\), \(F=\{a,b\}\), \(f(1)=a\), \(g(a)=g(b)=1\). \(g\circ f=\operatorname{Id}\) est bijective ; \(f\) n'est pas surjective (\(b\) non atteint), \(g\) n'est pas injective.</p>` },
  { id: "e6", titre: "Bijection et réciproque", enonce: r`<p>Montrer que \(f:\mathbb{R}\setminus\{1\}\to\mathbb{R}\setminus\{2\}\), \(f(x)=\dfrac{2x+1}{x-1}\) est bijective et calculer \(f^{-1}\) ; puis que \(h:\mathbb{N}\times\mathbb{N}\to\mathbb{N}^*\), \(h(p,q)=2^p(2q+1)\) est bijective.</p>`, indice: "Pour \\(h\\), utilise l'unicité de la décomposition d'un entier en « puissance de 2 × impair ».", corrige: r`<p>Voir l'exemple rédigé : \(f^{-1}(y)=\dfrac{y+1}{y-2}\).</p><p>\(h\) : injective car \(2^p(2q+1)=2^{p'}(2q'+1)\) avec \(2q+1,2q'+1\) impairs impose \(p=p'\) (le plus grand exposant de 2 qui divise l'entier) puis \(q=q'\). Surjective : tout \(n\ge1\) s'écrit \(2^pn'\) avec \(n'\) impair \(=2q+1\).</p>` },
  { id: "e7", titre: "Projections et graphe d'une application", enonce: r`<p>(1) Les parties \(G_1=\{(x,y)\in\mathbb{R}^2:\ y=x^2\}\) et \(G_2=\{(x,y)\in\mathbb{R}^2:\ x=y^2\}\) sont-elles des graphes d'applications \(\mathbb{R}\to\mathbb{R}\) ? (2) Si \(\pi_1:E\times F\to E\) est la projection, quand est-elle injective ? surjective ?</p>`, indice: "Critère : \\(\\forall x,\\exists!\\,y,\\ (x,y)\\in G\\).", corrige: r`<p>(1) \(G_1\) oui (\(y=x^2\) unique). \(G_2\) non : \(x=-1\) n'a pas de \(y\) (\(y^2=-1\)) ; et \(x=1\) a deux \(y\) (\(\pm1\)). (2) \(\pi_1\) est surjective si \(F\ne\varnothing\) (et injective seulement si \(F\) a au plus un élément).</p>` },
  { id: "e8", titre: "Théorème de Cantor", enonce: r`<p>Montrer qu'il n'existe aucune surjection \(f:E\to\mathcal{P}(E)\). (Indice : considérer \(A=\{x\in E:\ x\notin f(x)\}\).) Conclure qu'il n'existe pas de bijection de \(E\) sur \(\mathcal{P}(E)\).</p>`, indice: "Suppose \\(f\\) surjective ; alors \\(A=f(a)\\) pour un \\(a\\). Demande-toi si \\(a\\in A\\).", corrige: r`<p>Supposons \(f\) surjective. \(A\in\mathcal{P}(E)\), donc \(A=f(a)\) pour un \(a\in E\). Si \(a\in A\), alors \(a\notin f(a)=A\) : contradiction. Si \(a\notin A\), alors \(a\in f(a)=A\) : contradiction. Donc aucune \(f\) n'est surjective, a fortiori aucune n'est bijective.</p>` },
];

// Exercices des feuilles de TD (énoncés d'origine, corrigés rédigés) puis quelques exercices d'entraînement complémentaires.
const exos = [...EXOS.filter((e) => e.topic === "Applications").map((e) => ({ id: e.id, titre: e.titre, source: e.source, enonce: e.enonce, indice: e.indice, corrige: e.corrige })), ...entrainement.filter((e) => ['e1', 'e6'].includes(e.id))];

export default {
  id: "bases2-3",
  duree: "environ 50 min de lecture",
  objectifs: [
    "Reconnaître une application (une seule image par élément) et expliquer quand deux applications sont égales.",
    "Calculer images directes et images réciproques, et les relier (inclusions, égalités sous hypothèses).",
    "Composer des applications et savoir que la composition n'est pas commutative.",
    "Démontrer qu'une application est injective, surjective ou bijective, et calculer sa réciproque.",
  ],
  savoirFaire: [
    "Savoir traduire une phrase en logique (cours 1) et manipuler les ensembles (cours 2).",
    "Savoir résoudre une équation \\(y=f(x)\\) d'inconnue \\(x\\) (fractions, second degré).",
    "Connaître le vocabulaire départ / arrivée, image, antécédent.",
    "Savoir étudier un trinôme (forme canonique, discriminant).",
  ],
  cours, controles, exemple, exos,
};
