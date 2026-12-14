// Évaluations blanches de Calcul 1 (3 sujets, 1h30, sans correction). Barème sur 20.
const r = String.raw;
const PDF = (n) => `src/features/partiel/evals/pdf/calc1-eval-${n}.pdf`;
const entete = (n) => r`<div class="note"><b>Consignes. </b>Durée : <b>1h30</b>. Aucun document, <b>calculatrice interdite</b>. Toute réponse doit être <b>justifiée et rédigée</b> ; une réponse sans justification ne rapporte aucun point. Barème sur 20 (indicatif). Les exercices sont indépendants.</div>`;

const eval1 = {
  titre: "Logique, récurrence, dérivées, images, réciproques",
  pdf: PDF(1),
  html: entete(1) + r`
<h3>Exercice 1 — Logique et méthodes de preuve (4 points)</h3>
<p><b>1.</b> (1 pt) Écrire la négation de chacune des phrases suivantes, sans symbole « non » :</p>
<p>\(P\) : « \(\exists M>0,\ \forall x\in[0,1],\ |f(x)|\le M\) » ; &nbsp; \(Q\) : « \(\forall x\in\mathbb R,\ \big(f(x)=0\Rightarrow x\in\mathbb Z\big)\) ».</p>
<p><b>2.</b> (1 pt) Les phrases suivantes sont-elles vraies ? Justifier, et expliquer la différence entre les deux.<br>(a) \(\forall x\in\mathbb R,\ \exists y\in\mathbb R,\ x+y=0\) ; &nbsp; (b) \(\exists y\in\mathbb R,\ \forall x\in\mathbb R,\ x+y=0\).</p>
<p><b>3.</b> (2 pts) Montrer, <b>par contraposée</b>, que pour tout \(n\in\mathbb N\) : si \(n^2-1\) n'est pas divisible par 8, alors \(n\) est pair.</p>

<h3>Exercice 2 — Récurrence (4 points)</h3>
<p><b>1.</b> (2 pts) On définit \(u_0=1\), \(u_1=3\) et, pour tout \(n\in\mathbb N\), \(u_{n+2}=3u_{n+1}-2u_n\). Montrer que \(u_n=2^{n+1}-1\) pour tout \(n\in\mathbb N\) (récurrence double).</p>
<p><b>2.</b> (2 pts) Montrer que pour tout \(n\in\mathbb N^*\) : \(\displaystyle\sum_{k=1}^{n}k\cdot k!=(n+1)!-1\).</p>

<h3>Exercice 3 — Dérivation (5 points)</h3>
<p><b>1.</b> (2 pts) Soit \(f(x)=\ln\!\big(x+\sqrt{x^2-1}\big)\). Déterminer le domaine de définition de \(f\). Montrer que \(f\) est dérivable sur \(]1,+\infty[\) et que \(f'(x)=\dfrac{1}{\sqrt{x^2-1}}\).</p>
<p><b>2.</b> (1 pt) Donner l'équation de la tangente à la courbe de \(f\) au point d'abscisse \(2\).</p>
<p><b>3.</b> (2 pts) Soit \(g(x)=x\,e^{-x^2}\) sur \(\mathbb R\). Calculer \(g'\), dresser le tableau de variations de \(g\) (avec les limites en \(\pm\infty\)) et préciser ses extrema.</p>

<h3>Exercice 4 — Fonctions : images et bijectivité (4 points)</h3>
<p>Soit \(f:\mathbb R\to\mathbb R\), \(f(x)=x^2-4x+3\).</p>
<p><b>1.</b> (1 pt) Écrire \(f(x)\) sous forme canonique. \(f\) est-elle injective ? surjective ? Justifier.</p>
<p><b>2.</b> (1,5 pt) Déterminer l'image directe \(f([0,3])\) et les images réciproques \(f^{-1}([-1,0])\) et \(f^{-1}([3,8])\).</p>
<p><b>3.</b> (1,5 pt) Montrer que \(f\) induit une bijection de \([2,+\infty[\) sur \([-1,+\infty[\) et calculer sa bijection réciproque.</p>

<h3>Exercice 5 — Fonctions trigonométriques réciproques (3 points)</h3>
<p><b>1.</b> (1 pt) Calculer \(\arctan\!\big(\tan\tfrac{5\pi}{4}\big)\), \(\arccos\!\big(\cos(-\tfrac{2\pi}{3})\big)\) et \(\arcsin\!\big(\sin\tfrac{4\pi}{3}\big)\).</p>
<p><b>2.</b> (2 pts) Montrer que pour tout \(x>0\) : \(\arctan x+\arctan\dfrac1x=\dfrac\pi2\). (Indication : dériver.)</p>`,
};

const eval2 = {
  titre: "Preuves, suites par récurrence, réciproque d'un logarithme, arcsin",
  pdf: PDF(2),
  html: entete(2) + r`
<h3>Exercice 1 — Logique et preuves (4 points)</h3>
<p><b>1.</b> (1 pt) Écrire avec des quantificateurs « \(f:\mathbb R\to\mathbb R\) est injective », puis sa négation. Faire de même pour « \(f\) est surjective ».</p>
<p><b>2.</b> (1 pt) La phrase « \(\forall x,y\in\mathbb R,\ x^2=y^2\Rightarrow x=y\) » est-elle vraie ? Justifier par la méthode adaptée.</p>
<p><b>3.</b> (1 pt) Montrer, par <b>disjonction de cas</b>, que pour tout \(n\in\mathbb N\), \(n(n+1)(2n+1)\) est divisible par 3.</p>
<p><b>4.</b> (1 pt) Montrer <b>par l'absurde</b> que \(\dfrac{\ln 2}{\ln 3}\) est irrationnel.</p>

<h3>Exercice 2 — Récurrence (4 points)</h3>
<p><b>1.</b> (2,5 pts) On pose \(u_0=0\) et \(u_{n+1}=\sqrt{2+u_n}\). Montrer que pour tout \(n\in\mathbb N\) : \(u_n\) est bien défini, \(0\le u_n\le 2\), et \(u_n\le u_{n+1}\).</p>
<p><b>2.</b> (1,5 pt) Inégalité de Bernoulli : montrer que pour tout réel \(x\ge-1\) et tout \(n\in\mathbb N\), \((1+x)^n\ge 1+nx\).</p>

<h3>Exercice 3 — Bijection réciproque (5 points)</h3>
<p>Soit \(f(x)=\ln\dfrac{1+x}{1-x}\).</p>
<p><b>1.</b> (1 pt) Déterminer le domaine de définition de \(f\). Montrer que \(f\) est impaire.</p>
<p><b>2.</b> (1 pt) Montrer que \(f\) est dérivable et que \(f'(x)=\dfrac{2}{1-x^2}\).</p>
<p><b>3.</b> (1,5 pt) Montrer que \(f\) est bijective de \(]-1,1[\) sur \(\mathbb R\) (théorème de la bijection : limites aux bornes).</p>
<p><b>4.</b> (1,5 pt) Calculer explicitement \(f^{-1}(y)\). Retrouver \((f^{-1})'(0)\) par la formule de dérivation d'une réciproque.</p>

<h3>Exercice 4 — Images et cardinaux (4 points)</h3>
<p><b>1.</b> (2,5 pts) Soit \(g:\mathbb R\to\mathbb R\), \(g(x)=\dfrac{x^2}{1+x^2}\). Déterminer \(g(\mathbb R)\) et \(g^{-1}\big([\tfrac14,\tfrac12]\big)\). \(g\) est-elle injective ? Donner un ensemble de départ \(D\) et d'arrivée \(A\) pour lesquels \(g:D\to A\) est bijective, et sa réciproque.</p>
<p><b>2.</b> (1,5 pt) Soient \(A\) et \(B\) deux ensembles finis avec \(|A|=5\) et \(|B|=3\). Une application \(A\to B\) peut-elle être injective ? surjective ? bijective ? Justifier. Qu'en déduit-on si une application de \(E\) dans \(F\) est bijective ?</p>

<h3>Exercice 5 — Fonctions trigonométriques réciproques (3 points)</h3>
<p><b>1.</b> (1 pt) Calculer \(\arcsin\!\big(\sin\tfrac{7\pi}{5}\big)\) et \(\arccos\!\big(\cos\tfrac{8\pi}{7}\big)\).</p>
<p><b>2.</b> (2 pts) Soit \(k(x)=\arcsin\dfrac{2x}{1+x^2}\). Montrer que \(k\) est dérivable sur \(]-1,1[\) et que, pour \(x\in]-1,1[\), \(k(x)=2\arctan x\).</p>`,
};

const eval3 = {
  titre: "Négations, Fibonacci, domaines et dérivées, cubique, équation avec arctan",
  pdf: PDF(3),
  html: entete(3) + r`
<h3>Exercice 1 — Logique (5 points)</h3>
<p><b>1.</b> (2 pts) Écrire la négation de « \(\forall\varepsilon>0,\ \exists\delta>0,\ \forall x\in\mathbb R,\ |x-a|\le\delta\Rightarrow|f(x)-f(a)|\le\varepsilon\) ». Que signifie-t-elle pour \(f\) ?</p>
<p><b>2.</b> (1,5 pt) Les phrases suivantes sont-elles vraies ? Justifier.<br>(a) \(\forall x\in\mathbb R,\ \exists y\in\mathbb R,\ y^2=x\) ; &nbsp; (b) \(\exists y\in\mathbb R,\ \forall x\in[0,1],\ y\ge x\).</p>
<p><b>3.</b> (1,5 pt) Montrer par disjonction de cas que pour tout \(x\in\mathbb R\), \(|x-1|+|x+1|\ge 2\).</p>

<h3>Exercice 2 — Récurrence (4 points)</h3>
<p>Soit \((F_n)\) la suite de Fibonacci : \(F_0=0\), \(F_1=1\), \(F_{n+2}=F_{n+1}+F_n\).</p>
<p><b>1.</b> (1 pt) Calculer \(F_2,\dots,F_6\).</p>
<p><b>2.</b> (3 pts) Montrer que pour tout \(n\ge1\) : \(F_{n+1}F_{n-1}-F_n^2=(-1)^n\).</p>

<h3>Exercice 3 — Domaines et dérivation (4 points)</h3>
<p><b>1.</b> (1 pt) Déterminer le domaine de définition de \(h(x)=\dfrac{\ln(x^2-3x+2)}{\sqrt{4-x^2}}\).</p>
<p><b>2.</b> (1 pt) Calculer le nombre dérivé de \(x\mapsto\sqrt x\) en \(4\) à l'aide de la définition (limite du taux d'accroissement).</p>
<p><b>3.</b> (2 pts) Soit \(f(x)=x^x=e^{x\ln x}\) sur \(]0,+\infty[\). Calculer \(f'\), l'équation de la tangente en \(1\), et dresser le tableau de variations (valeur du minimum).</p>

<h3>Exercice 4 — Bijectivité d'une cubique (4 points)</h3>
<p>Soit \(f:\mathbb R\to\mathbb R\), \(f(x)=x^3-3x\).</p>
<p><b>1.</b> (1 pt) Étudier les variations de \(f\). \(f\) est-elle injective ? surjective ?</p>
<p><b>2.</b> (1,5 pt) Déterminer \(f([-2,2])\), puis \(f^{-1}([0,2])\). (Indication : \(x^3-3x-2=(x+1)^2(x-2)\).)</p>
<p><b>3.</b> (1,5 pt) Montrer que \(f\) induit une bijection de \([1,+\infty[\) sur \([-2,+\infty[\). On note \(\varphi\) sa réciproque. \(\varphi\) est-elle dérivable en \(2\) ? en \(-2\) ? Calculer, quand c'est possible, les nombres dérivés.</p>

<h3>Exercice 5 — Arctangente (3 points)</h3>
<p><b>1.</b> (1 pt) Calculer \(\arccos\!\big(-\tfrac{\sqrt2}{2}\big)\) puis \(\arctan 2+\arctan 3\). (Indication : formule de \(\tan(a+b)\) et localisation de la somme.)</p>
<p><b>2.</b> (2 pts) Résoudre dans \(\mathbb R\) l'équation \(\arctan x+\arctan 2x=\dfrac\pi4\). Justifier soigneusement le choix des solutions.</p>`,
};

export default [eval1, eval2, eval3];
