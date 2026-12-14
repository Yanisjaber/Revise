// Corrigés des évaluations blanches de Calcul 1 (même ordre que ../calc1.js).
const r = String.raw;

const c1 = r`
<h3>Exercice 1</h3>
<p><b>1.</b> \(\neg P\) : \(\forall M>0,\ \exists x\in[0,1],\ |f(x)|>M\) (\(f\) n'est pas bornée sur \([0,1]\)). \(\neg Q\) : \(\exists x\in\mathbb R,\ f(x)=0\) <b>et</b> \(x\notin\mathbb Z\) (la négation d'une implication est « hypothèse vraie et conclusion fausse »).</p>
<p><b>2.</b> (a) <b>Vraie</b> : pour \(x\) donné, \(y=-x\). (b) <b>Fausse</b> : si \(y\) convenait pour tout \(x\), alors \(x=0\) donne \(y=0\) et \(x=1\) donne \(y=-1\) : contradiction. Différence : en (a) \(y\) peut <b>dépendre de</b> \(x\) ; en (b) un même \(y\) doit marcher pour tous les \(x\) (l'ordre des quantificateurs compte).</p>
<p><b>3.</b> Contraposée : « si \(n\) est impair, alors \(8\mid n^2-1\) ». Soit \(n=2k+1\). Alors \(n^2-1=4k^2+4k=4k(k+1)\). Or \(k(k+1)\) est pair (deux entiers consécutifs), donc \(k(k+1)=2m\) et \(n^2-1=8m\). La contraposée est vraie, donc l'implication aussi.</p>

<h3>Exercice 2</h3>
<p><b>1.</b> Soit \(P(n)\) : « \(u_n=2^{n+1}-1\) et \(u_{n+1}=2^{n+2}-1\) ». <i>Initialisation</i> : \(u_0=1=2^1-1\), \(u_1=3=2^2-1\). <i>Hérédité</i> : si \(P(n)\), alors \(u_{n+2}=3u_{n+1}-2u_n=3(2^{n+2}-1)-2(2^{n+1}-1)=3\cdot2^{n+2}-2^{n+2}-1=2\cdot2^{n+2}-1=2^{n+3}-1\), donc \(P(n+1)\) est vraie.</p>
<p><b>2.</b> <i>Initialisation</i> \(n=1\) : \(1\cdot1!=1=2!-1\). <i>Hérédité</i> : \(\sum_{k=1}^{n+1}k\,k!=(n+1)!-1+(n+1)(n+1)!=(n+1)!\,(n+2)-1=(n+2)!-1\).</p>

<h3>Exercice 3</h3>
<p><b>1.</b> Il faut \(x^2-1\ge0\) et \(x+\sqrt{x^2-1}>0\). Pour \(x\ge1\) c'est vrai. Pour \(x\le-1\), \(\sqrt{x^2-1}<|x|\) donc \(x+\sqrt{x^2-1}<0\). Donc \(D_f=[1,+\infty[\). Sur \(]1,+\infty[\), \(\sqrt{x^2-1}\) est dérivable et \(x+\sqrt{x^2-1}>0\), donc \(f\) est dérivable et
\(f'(x)=\dfrac{1+\frac{x}{\sqrt{x^2-1}}}{x+\sqrt{x^2-1}}=\dfrac{\frac{\sqrt{x^2-1}+x}{\sqrt{x^2-1}}}{x+\sqrt{x^2-1}}=\dfrac1{\sqrt{x^2-1}}\).</p>
<p><b>2.</b> \(f(2)=\ln(2+\sqrt3)\), \(f'(2)=\tfrac1{\sqrt3}\). Tangente : \(y=\ln(2+\sqrt3)+\dfrac{x-2}{\sqrt3}\).</p>
<p><b>3.</b> \(g'(x)=e^{-x^2}(1-2x^2)\), nulle en \(\pm\frac1{\sqrt2}\). \(g\) est décroissante sur \(]-\infty,-\tfrac1{\sqrt2}]\), croissante sur \([-\tfrac1{\sqrt2},\tfrac1{\sqrt2}]\), décroissante ensuite. Limites : \(0\) en \(\pm\infty\) (croissances comparées). Minimum \(g(-\tfrac1{\sqrt2})=-\dfrac1{\sqrt{2e}}\), maximum \(g(\tfrac1{\sqrt2})=\dfrac1{\sqrt{2e}}\).</p>

<h3>Exercice 4</h3>
<p><b>1.</b> \(f(x)=(x-2)^2-1\). Non injective : \(f(1)=f(3)=0\). Non surjective : \(f(x)\ge-1\) pour tout \(x\), donc \(-2\) n'a pas d'antécédent.</p>
<p><b>2.</b> Sur \([0,2]\), \(f\) décroît de 3 à \(-1\) ; sur \([2,3]\), elle croît de \(-1\) à \(0\). Donc \(f([0,3])=[-1,3]\). \(f(x)\in[-1,0]\iff(x-2)^2\in[0,1]\iff x\in[1,3]\). \(f(x)\in[3,8]\iff(x-2)^2\in[4,9]\iff|x-2|\in[2,3]\iff x\in[-1,0]\cup[4,5]\).</p>
<p><b>3.</b> Sur \([2,+\infty[\) : si \(f(a)=f(b)\), alors \((a-2)^2=(b-2)^2\) et \(a-2,b-2\ge0\), donc \(a=b\) (injective). Pour \(y\ge-1\), \(x=2+\sqrt{y+1}\ge2\) vérifie \(f(x)=y\) (surjective sur \([-1,+\infty[\)). Réciproque : \(f^{-1}(y)=2+\sqrt{y+1}\).</p>

<h3>Exercice 5</h3>
<p><b>1.</b> \(\tan\frac{5\pi}4=1\) donc \(\arctan1=\frac\pi4\). \(\cos(-\frac{2\pi}3)=-\frac12\) et \(\arccos(-\frac12)=\frac{2\pi}3\). \(\sin\frac{4\pi}3=-\frac{\sqrt3}2\) et \(\arcsin(-\frac{\sqrt3}2)=-\frac\pi3\) (attention : pas \(\frac{4\pi}3\), qui n'est pas dans \([-\frac\pi2,\frac\pi2]\)).</p>
<p><b>2.</b> Soit \(h(x)=\arctan x+\arctan\frac1x\) sur \(]0,+\infty[\). \(h'(x)=\frac1{1+x^2}+\frac{-1/x^2}{1+1/x^2}=\frac1{1+x^2}-\frac1{x^2+1}=0\). \(h\) est constante sur l'intervalle \(]0,+\infty[\) et \(h(1)=\frac\pi4+\frac\pi4=\frac\pi2\).</p>`;

const c2 = r`
<h3>Exercice 1</h3>
<p><b>1.</b> Injective : \(\forall x,y,\ f(x)=f(y)\Rightarrow x=y\) ; non injective : \(\exists x,y,\ f(x)=f(y)\) <b>et</b> \(x\ne y\). Surjective : \(\forall y\,\exists x,\ f(x)=y\) ; non surjective : \(\exists y\,\forall x,\ f(x)\ne y\).</p>
<p><b>2.</b> Fausse : \(x=1\), \(y=-1\) donnent \(x^2=y^2\) mais \(x\ne y\) (<b>contre-exemple</b>).</p>
<p><b>3.</b> Soit \(n\in\mathbb N\). Si \(n=3k\) : \(n\) est divisible par 3. Si \(n=3k+1\) : \(2n+1=6k+3=3(2k+1)\). Si \(n=3k+2\) : \(n+1=3(k+1)\). Dans les trois cas le produit est divisible par 3.</p>
<p><b>4.</b> Supposons \(\frac{\ln2}{\ln3}=\frac pq\) avec \(p,q\in\mathbb N^*\). Alors \(q\ln2=p\ln3\), donc \(2^q=3^p\). Or \(2^q\) est pair et \(3^p\) impair : contradiction.</p>

<h3>Exercice 2</h3>
<p><b>1.</b> Montrons par récurrence \(P(n)\) : « \(0\le u_n\le2\) » (ce qui assure que \(2+u_n\ge0\), donc \(u_{n+1}\) est défini). \(P(0)\) : \(u_0=0\). Si \(0\le u_n\le2\), alors \(2\le2+u_n\le4\) et \(\sqrt2\le u_{n+1}\le2\), donc \(0\le u_{n+1}\le2\). Croissance : \(u_0=0\le\sqrt2=u_1\). Si \(u_n\le u_{n+1}\), alors \(2+u_n\le2+u_{n+1}\) et, la racine étant croissante, \(u_{n+1}\le u_{n+2}\).</p>
<p><b>2.</b> \(n=0\) : \(1\ge1\). Si \((1+x)^n\ge1+nx\), alors, comme \(1+x\ge0\), \((1+x)^{n+1}\ge(1+nx)(1+x)=1+(n+1)x+nx^2\ge1+(n+1)x\).</p>

<h3>Exercice 3</h3>
<p><b>1.</b> \(\frac{1+x}{1-x}>0\iff x\in]-1,1[\) (tableau de signe). \(f(-x)=\ln\frac{1-x}{1+x}=-f(x)\) : \(f\) est impaire.</p>
<p><b>2.</b> \(f(x)=\ln(1+x)-\ln(1-x)\), donc \(f'(x)=\frac1{1+x}+\frac1{1-x}=\frac{2}{1-x^2}\).</p>
<p><b>3.</b> \(f'>0\) : \(f\) est strictement croissante et continue. \(\lim_{x\to-1^+}f=\ln0^+=-\infty\) et \(\lim_{x\to1^-}f=+\infty\). Par le théorème de la bijection, \(f\) est une bijection de \(]-1,1[\) sur \(\mathbb R\).</p>
<p><b>4.</b> \(y=\ln\frac{1+x}{1-x}\iff e^y(1-x)=1+x\iff x(1+e^y)=e^y-1\), donc \(f^{-1}(y)=\dfrac{e^y-1}{e^y+1}\). \(f(0)=0\), \(f'(0)=2\), donc \((f^{-1})'(0)=\frac1{f'(f^{-1}(0))}=\frac12\).</p>

<h3>Exercice 4</h3>
<p><b>1.</b> \(g(x)=1-\frac1{1+x^2}\in[0,1[\) ; tout \(y\in[0,1[\) est atteint (\(x^2=\frac y{1-y}\)), et \(1\) ne l'est pas : \(g(\mathbb R)=[0,1[\). \(g(x)\in[\frac14,\frac12]\iff x^2\in[\frac13,1]\), donc \(g^{-1}([\frac14,\frac12])=[-1,-\frac1{\sqrt3}]\cup[\frac1{\sqrt3},1]\). \(g\) n'est pas injective (\(g(-1)=g(1)\)). Avec \(D=[0,+\infty[\) et \(A=[0,1[\), \(g\) est bijective de réciproque \(y\mapsto\sqrt{\frac y{1-y}}\).</p>
<p><b>2.</b> Injective : impossible (\(5>3\), principe des tiroirs). Surjective : possible. Bijective : impossible (cardinaux différents). Si \(f:E\to F\) est bijective, \(E\) et \(F\) ont <b>le même cardinal</b>.</p>

<h3>Exercice 5</h3>
<p><b>1.</b> \(\sin\frac{7\pi}5=-\sin\frac{2\pi}5\), et \(\frac{2\pi}5\in[-\frac\pi2,\frac\pi2]\) : \(\arcsin(\sin\frac{7\pi}5)=-\frac{2\pi}5\). \(\cos\frac{8\pi}7=\cos(2\pi-\frac{8\pi}7)=\cos\frac{6\pi}7\) avec \(\frac{6\pi}7\in[0,\pi]\) : \(\arccos(\cos\frac{8\pi}7)=\frac{6\pi}7\).</p>
<p><b>2.</b> Soit \(u(x)=\frac{2x}{1+x^2}\). \(1-u^2=\frac{(1-x^2)^2}{(1+x^2)^2}>0\) sur \(]-1,1[\), donc \(|u|<1\) et \(k=\arcsin\circ u\) est dérivable. \(k'(x)=\frac{u'(x)}{\sqrt{1-u^2}}=\frac{2(1-x^2)/(1+x^2)^2}{(1-x^2)/(1+x^2)}=\frac2{1+x^2}\) (car \(1-x^2>0\)). Donc \(k-2\arctan\) est constante sur \(]-1,1[\) ; en \(0\) elle vaut \(0\). D'où \(k=2\arctan\).</p>`;

const c3 = r`
<h3>Exercice 1</h3>
<p><b>1.</b> \(\exists\varepsilon>0,\ \forall\delta>0,\ \exists x\in\mathbb R,\ |x-a|\le\delta\) <b>et</b> \(|f(x)-f(a)|>\varepsilon\). Cela signifie que \(f\) n'est <b>pas continue</b> en \(a\).</p>
<p><b>2.</b> (a) Fausse : \(x=-1\) n'a pas de racine carrée réelle. (b) Vraie : \(y=1\) convient (\(1\ge x\) pour \(x\in[0,1]\)).</p>
<p><b>3.</b> Si \(x\ge1\) : \(|x-1|+|x+1|=2x\ge2\). Si \(-1\le x\le1\) : \((1-x)+(x+1)=2\). Si \(x\le-1\) : \((1-x)+(-x-1)=-2x\ge2\).</p>

<h3>Exercice 2</h3>
<p><b>1.</b> \(F_2=1,\ F_3=2,\ F_4=3,\ F_5=5,\ F_6=8\).</p>
<p><b>2.</b> <i>Initialisation</i> \(n=1\) : \(F_2F_0-F_1^2=0-1=-1=(-1)^1\). <i>Hérédité</i> : supposons \(F_{n+1}F_{n-1}-F_n^2=(-1)^n\). Alors \(F_{n+2}F_n-F_{n+1}^2=(F_{n+1}+F_n)F_n-F_{n+1}^2=F_n^2-F_{n+1}(F_{n+1}-F_n)=F_n^2-F_{n+1}F_{n-1}=-(-1)^n=(-1)^{n+1}\).</p>

<h3>Exercice 3</h3>
<p><b>1.</b> \(x^2-3x+2>0\iff x<1\) ou \(x>2\) ; \(4-x^2>0\iff-2<x<2\). Intersection : \(D=]-2,1[\) (le cas \(x>2\) est incompatible avec \(x<2\)).</p>
<p><b>2.</b> \(\dfrac{\sqrt x-2}{x-4}=\dfrac1{\sqrt x+2}\to\dfrac14\) quand \(x\to4\). Donc \((\sqrt\cdot)'(4)=\frac14\).</p>
<p><b>3.</b> \(f'(x)=(\ln x+1)\,x^x\). \(f(1)=1\), \(f'(1)=1\) : tangente \(y=x\). \(f'\) s'annule en \(\frac1e\) : \(f\) décroît sur \(]0,\frac1e]\), croît sur \([\frac1e,+\infty[\). Minimum \(f(\frac1e)=e^{-1/e}\). Limites : \(x\ln x\to0\) donc \(f\to1\) en \(0^+\) ; \(f\to+\infty\) en \(+\infty\).</p>

<h3>Exercice 4</h3>
<p><b>1.</b> \(f'(x)=3(x^2-1)\) : \(f\) croît sur \(]-\infty,-1]\), décroît sur \([-1,1]\), croît sur \([1,+\infty[\) ; \(f(-1)=2\), \(f(1)=-2\). Non injective (\(f(0)=f(\sqrt3)=0\)). Surjective : continue avec limites \(\pm\infty\) (valeurs intermédiaires).</p>
<p><b>2.</b> \(f(-2)=-2,\ f(-1)=2,\ f(1)=-2,\ f(2)=2\), donc \(f([-2,2])=[-2,2]\). \(f(x)\ge0\iff x(x^2-3)\ge0\iff x\in[-\sqrt3,0]\cup[\sqrt3,+\infty[\). \(f(x)\le2\iff(x+1)^2(x-2)\le0\iff x\le2\) ou \(x=-1\) (déjà compris). Donc \(f^{-1}([0,2])=[-\sqrt3,0]\cup[\sqrt3,2]\).</p>
<p><b>3.</b> \(f\) est continue et strictement croissante sur \([1,+\infty[\), \(f(1)=-2\), \(f\to+\infty\) : bijection sur \([-2,+\infty[\). \(\varphi(2)=2\) (car \(f(2)=2\)) et \(f'(2)=9\ne0\) : \(\varphi'(2)=\frac19\). \(\varphi(-2)=1\) et \(f'(1)=0\) : \(\varphi\) n'est <b>pas dérivable</b> en \(-2\) (tangente verticale).</p>

<h3>Exercice 5</h3>
<p><b>1.</b> \(\arccos(-\frac{\sqrt2}2)=\frac{3\pi}4\). \(\tan(\arctan2+\arctan3)=\frac{2+3}{1-6}=-1\). La somme est dans \(]0,\pi[\) et supérieure à \(\frac\pi2\) (chaque terme \(>\frac\pi4\)), donc vaut \(\frac{3\pi}4\).</p>
<p><b>2.</b> Si \(\arctan x+\arctan2x=\frac\pi4\), alors \(\tan=1\) : \(\frac{3x}{1-2x^2}=1\), soit \(2x^2+3x-1=0\), \(x=\frac{-3\pm\sqrt{17}}4\). La racine négative \(\frac{-3-\sqrt{17}}4\) donne deux arctan négatifs, donc une somme négative \(\ne\frac\pi4\) : rejetée. Pour \(x=\frac{-3+\sqrt{17}}4>0\) : \(2x^2<1\) (valeur \(\approx0{,}16\)), donc la somme est dans \(]0,\frac\pi2[\) avec tangente 1 : elle vaut \(\frac\pi4\). <b>Unique solution</b> : \(x=\dfrac{\sqrt{17}-3}4\).</p>`;

export default [c1, c2, c3];
