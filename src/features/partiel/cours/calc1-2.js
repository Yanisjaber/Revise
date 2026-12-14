// Cours « Dérivées et fonctions composées » (Math1-calc1, cours 2). Sources (jamais modifiées) : calc1 cm-2, td-2 et la
// fiche de dérivées / exercices de dérivées de td-1.
import { plot, rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/calc1-2.js";
const r = String.raw;

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Une fonction « composée », c'est une machine qui en alimente une autre : le résultat de la première devient l'entrée de la seconde. Presque toutes les fonctions que tu rencontreras (\(\sqrt{x^2+3}\), \(\ln(1-x^2)\), \(e^{x^2}\)…) sont des composées. Ce cours t'apprend trois réflexes : <b>(1)</b> trouver où la fonction existe (son <b>domaine</b>), <b>(2)</b> la <b>reconnaître</b> comme composée, <b>(3)</b> la <b>dériver</b> avec la règle de la chaîne.</div>

<h3>1. Les dérivées à connaître par cœur</h3>
<p>Dériver une fonction, c'est calculer sa <b>pente</b> en chaque point. Avant toute règle, il faut connaître cette table sans hésiter :</p>
<table class="tbl">
<tr><th>Fonction \(f(x)\)</th><th>Dérivée \(f'(x)\)</th><th>Valable pour</th></tr>
<tr><td>constante \(c\)</td><td>\(0\)</td><td>tout \(x\)</td></tr>
<tr><td>\(x^n\) (\(n\) entier)</td><td>\(n\,x^{n-1}\)</td><td>tout \(x\) (\(x\ne0\) si \(n<0\))</td></tr>
<tr><td>\(\dfrac1x\)</td><td>\(-\dfrac1{x^2}\)</td><td>\(x\ne0\)</td></tr>
<tr><td>\(\sqrt x\)</td><td>\(\dfrac1{2\sqrt x}\)</td><td>\(x>0\)</td></tr>
<tr><td>\(e^x\)</td><td>\(e^x\)</td><td>tout \(x\)</td></tr>
<tr><td>\(\ln x\)</td><td>\(\dfrac1x\)</td><td>\(x>0\)</td></tr>
<tr><td>\(\sin x\)</td><td>\(\cos x\)</td><td>tout \(x\)</td></tr>
<tr><td>\(\cos x\)</td><td>\(-\sin x\)</td><td>tout \(x\)</td></tr>
<tr><td>\(\tan x\)</td><td>\(1+\tan^2x=\dfrac1{\cos^2x}\)</td><td>\(\cos x\ne0\)</td></tr>
</table>
<h4>Les règles de calcul</h4>
<table class="tbl">
<tr><th>Opération</th><th>Formule</th></tr>
<tr><td>Somme, multiple</td><td>\((u+v)'=u'+v'\) ; \((k\,u)'=k\,u'\)</td></tr>
<tr><td>Produit</td><td>\((uv)'=u'v+uv'\)</td></tr>
<tr><td>Produit de trois</td><td>\((uvw)'=u'vw+uv'w+uvw'\)</td></tr>
<tr><td>Inverse</td><td>\(\left(\dfrac1v\right)'=-\dfrac{v'}{v^2}\)</td></tr>
<tr><td>Quotient</td><td>\(\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}\)</td></tr>
<tr><td><b>Composée</b></td><td>\((u\circ v)'=v'\times u'\circ v\) (voir partie 5)</td></tr>
</table>

<h3>2. Le nombre dérivé : d'où ça vient</h3>
<div class="def"><span class="bt">Définition · Nombre dérivé</span>Le <b>taux d'accroissement</b> de \(f\) entre \(a\) et \(a+h\) est la pente de la droite qui joint les deux points de la courbe : \(\dfrac{f(a+h)-f(a)}{h}\). Si ce taux a une limite finie quand \(h\to0\), cette limite est le <b>nombre dérivé</b> \(f'(a)\) : la pente de la <b>tangente</b> à la courbe en \(a\). On dit alors que \(f\) est <b>dérivable en \(a\)</b>.</div>
${plot({
  id: 1, w: 560, h: 300, max: 560, x: [0, 4], y: [0, 9], ticks: { x: [1, 2, 3], y: [1, 4, 9] }, label: "sécante qui devient tangente",
  curves: [{ f: (x) => x * x, color: "acc" }],
  lines: [{ x1: 0.5, y1: 0, x2: 2.6, y2: 1 + 2 * (2.6 - 1), color: "ok", w: 2 }, { x1: 0.7, y1: 1 + 3 * (0.7 - 1), x2: 3, y2: 1 + 3 * (3 - 1), color: "amber", dash: "6 4", w: 2 }],
  points: [{ x: 1, y: 1, label: "A (a=1)", color: "ok", dx: 8, dy: 16 }, { x: 2, y: 4, label: "B (a+h)", color: "amber", dx: -64, dy: -6 }],
  texts: [{ x: 3.9, y: 3.2, t: "tangente en A : pente f′(1) = 2", color: "ok", anchor: "end" }, { x: 2.2, y: 8.4, t: "sécante AB : pente (f(a+h)−f(a))/h", color: "amber", anchor: "end" }],
  caption: "Pour \\(f(x)=x^2\\) : la droite pointillée (sécante AB) a pour pente \\(\\frac{f(1+h)-f(1)}{h}=3\\) quand \\(h=1\\). Quand \\(h\\) devient très petit, B se rapproche de A et la sécante tend vers la tangente, de pente \\(f'(1)=2\\).",
})}
<div class="ex"><span class="bt">Exemple · calcul par la définition</span>Pour \(f(x)=x^2\) en \(a\) : \(\dfrac{(a+h)^2-a^2}{h}=\dfrac{2ah+h^2}{h}=2a+h\to2a\). Donc \(f'(a)=2a\) (on retrouve la table).<br>
Pour \(f(x)=\dfrac1{x^2}\) en \(\alpha\ne0\) : le nombre dérivé est \(-\dfrac{2}{\alpha^3}\) (c'est \(x^{-2}\), de dérivée \(-2x^{-3}\)).</div>
<div class="def"><span class="bt">Équation de la tangente</span>La tangente en \(a\) a pour équation \(\ y=f(a)+f'(a)\,(x-a)\).</div>

<h4>Quand une fonction n'est pas dérivable : le cas de la racine en 0</h4>
<p>Prenons \(f(x)=\sqrt x\) en \(a=0\) (elle n'existe qu'à droite de 0, donc on parle de dérivée <b>à droite</b>). Le taux d'accroissement vaut \(\dfrac{\sqrt h-0}{h}=\dfrac{1}{\sqrt h}\), qui tend vers \(+\infty\) quand \(h\to0^+\). La limite n'est pas finie : \(\sqrt x\) <b>n'est pas dérivable en 0</b>. Graphiquement, la tangente y est <b>verticale</b>.</p>
${plot({
  id: 2, w: 520, h: 260, max: 520, x: [0, 4], y: [0, 2.4], ticks: { x: [1, 2, 3, 4], y: [1, 2] }, label: "racine carrée, tangente verticale en 0",
  curves: [{ f: Math.sqrt, color: "acc" }],
  lines: [{ x1: 0, y1: 0, x2: 0, y2: 2.4, color: "ko", dash: "6 4", w: 2 }],
  points: [{ x: 0, y: 0, label: "(0,0)", dx: 8, dy: -8 }],
  texts: [{ x: 0.12, y: 2.1, t: "tangente verticale : pas de pente", color: "ko" }],
  caption: "La courbe de \\(\\sqrt x\\) part « à la verticale » en 0 : la pente est infinie, donc non dérivable en 0 (mais dérivable pour tout \\(x>0\\)).",
})}
<div class="ex"><span class="bt">Autre cas · \(f(x)=\dfrac{x\sqrt x}{x+1}\) sur \([0,+\infty[\)</span>Taux d'accroissement en 0 : \(\dfrac{f(h)-0}{h}=\dfrac{h\sqrt h}{(h+1)\,h}=\dfrac{\sqrt h}{h+1}\to0\). Donc \(f\) <b>est</b> dérivable à droite en 0 et \(f'_d(0)=0\) : ici la tangente est horizontale. On ne peut pas deviner : il faut calculer.</div>

<h3>3. Domaine de définition</h3>
<div class="def"><span class="bt">Définition · Domaine de définition</span>Le <b>domaine</b> \(D_f\) est l'ensemble des \(x\) pour lesquels \(f(x)\) a un sens. <b>Toujours</b> le déterminer avant de dériver : on ne dérive qu'à l'intérieur du domaine.</div>
<table class="tbl">
<tr><th>Si on voit…</th><th>Condition sur ce qu'il y a dedans</th></tr>
<tr><td>un quotient \(\dfrac1{A}\) ou \(\dfrac BA\)</td><td>\(A\ne0\)</td></tr>
<tr><td>une racine \(\sqrt A\)</td><td>\(A\ge0\)</td></tr>
<tr><td>un logarithme \(\ln A\)</td><td>\(A>0\) (strictement)</td></tr>
<tr><td>\(e^A\), \(\sin A\), \(\cos A\), un polynôme</td><td>aucune condition</td></tr>
</table>
<div class="retenir"><span class="bt">Méthode</span>On écrit <b>toutes</b> les conditions, on résout chacune, puis on prend l'<b>intersection</b> (il faut que toutes soient vraies en même temps).</div>
<div class="ex"><span class="bt">Exemples résolus</span>
<ul>
<li>\(\dfrac1{x^2-3x+2}\) : \(x^2-3x+2=(x-1)(x-2)\ne0\). Domaine : \(\mathbb{R}\setminus\{1,2\}\).</li>
<li>\(\ln(-5x+1)\) : \(-5x+1>0\iff x<\frac15\). Domaine : \(]-\infty,\frac15[\). (On change le sens de l'inégalité en divisant par \(-5\).)</li>
<li>\(\ln(1-x^2)\) : \(1-x^2>0\iff x^2<1\iff -1<x<1\). Domaine : \(]-1,1[\).</li>
<li>\(\ln(x^2+5x-3)\) : le trinôme a pour racines \(\dfrac{-5\pm\sqrt{37}}2\). Il est positif <b>à l'extérieur</b> des racines : domaine \(\left]-\infty,\frac{-5-\sqrt{37}}2\right[\cup\left]\frac{-5+\sqrt{37}}2,+\infty\right[\).</li>
</ul></div>
<div class="warn"><span class="bt">Attention</span>Pour un trinôme \(ax^2+bx+c\) avec \(a>0\) : il est <b>négatif entre</b> les racines et <b>positif à l'extérieur</b>. Un signe « &gt; 0 » ne donne pas un intervalle entre les racines mais deux morceaux.</div>

<h3>4. Les fonctions composées</h3>
<div class="def"><span class="bt">Définition · Composée</span>Si \(f\) est définie sur \(D_f\) et \(g\) sur \(D_g\), la <b>composée</b> \(g\circ f\) (« g rond f ») est la fonction \(x\mapsto g\big(f(x)\big)\) : <b>on applique \(f\) d'abord, puis \(g\)</b>. On lit de droite à gauche.</div>
<figure>
<svg viewBox="0 0 620 110" style="width:100%;max-width:620px" role="img" aria-label="composée de deux fonctions">
<defs><marker id="ar2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--acc)"/></marker></defs>
<g font-size="15" fill="currentColor" text-anchor="middle">
<text x="40" y="60">x</text><text x="300" y="60">f(x)</text><text x="570" y="60">g(f(x))</text>
</g>
<g fill="var(--accbg)" stroke="var(--acc)" stroke-width="2"><rect x="110" y="32" width="90" height="42" rx="10"/><rect x="390" y="32" width="90" height="42" rx="10"/></g>
<g font-size="16" font-weight="700" fill="var(--acc)" text-anchor="middle"><text x="155" y="59">f</text><text x="435" y="59">g</text></g>
<g stroke="var(--acc)" stroke-width="2" marker-end="url(#ar2)" fill="none"><line x1="62" y1="53" x2="106" y2="53"/><line x1="202" y1="53" x2="262" y2="53"/><line x1="334" y1="53" x2="386" y2="53"/><line x1="482" y1="53" x2="528" y2="53"/></g>
<text x="300" y="100" text-anchor="middle" font-size="13" fill="var(--ok)" font-weight="700">g ∘ f = « f d'abord, puis g »</text>
</svg>
<figcaption class="small muted">La sortie de \(f\) devient l'entrée de \(g\).</figcaption>
</figure>
<div class="ex"><span class="bt">Exemple · attention à l'ordre</span>Avec \(f(x)=x+3\) et \(g(x)=x^2\) : \((g\circ f)(x)=g(x+3)=(x+3)^2\), mais \((f\circ g)(x)=f(x^2)=x^2+3\). <b>Ce n'est pas la même fonction</b> : l'ordre compte.</div>

<h4>4.1 Le domaine d'une composée</h4>
<div class="retenir"><span class="bt">Règle</span>\(x\) est dans le domaine de \(g\circ f\) si et seulement si <b>(1)</b> \(x\in D_f\) <b>et (2)</b> \(f(x)\in D_g\).</div>
<div class="ex"><span class="bt">Exemple résolu · \(f(x)=\sqrt{x-1}\), \(g(x)=\ln(3-x)\), domaine de \(g\circ f\)</span>
<b>(1)</b> \(x\in D_f\) : \(x-1\ge0\), soit \(x\ge1\).<br>
<b>(2)</b> \(f(x)\in D_g\) : \(g(f(x))=\ln(3-\sqrt{x-1})\) demande \(3-\sqrt{x-1}>0\iff\sqrt{x-1}<3\iff x-1<9\iff x<10\).<br>
<b>Conclusion :</b> \(D_{g\circ f}=[1,10[\).</div>

<h4>4.2 Reconnaître une composée</h4>
<p>Pour décomposer une expression, on se demande : « <b>quelle est la dernière opération que je ferais en la calculant ?</b> » C'est la fonction extérieure. Ce qu'il y a dedans est la fonction intérieure.</p>
<div class="ex"><span class="bt">Exemples</span>
<ul>
<li>\(\sin(x^2)\) : intérieur \(x\mapsto x^2\), extérieur \(\sin\).</li>
<li>\(\sqrt{1+e^{2x}}\) : on enchaîne \(x\mapsto2x\), puis \(\exp\), puis \(1+\cdot\), puis \(\sqrt{\ }\) (trois ou quatre briques).</li>
<li>\(\ln(\cos x)\) : intérieur \(\cos\), extérieur \(\ln\) (sur \(]-\frac\pi2,\frac\pi2[\) où \(\cos x>0\)).</li>
<li>\((\ln x)^3\) : intérieur \(\ln\), extérieur « cube ».</li>
</ul></div>

<h4>4.3 Monotonie et continuité d'une composée</h4>
<table class="tbl">
<tr><th>\(f\) (intérieure)</th><th>\(g\) (extérieure)</th><th>\(g\circ f\)</th></tr>
<tr><td>croissante</td><td>croissante</td><td><b>croissante</b></td></tr>
<tr><td>décroissante</td><td>décroissante</td><td><b>croissante</b></td></tr>
<tr><td>croissante</td><td>décroissante</td><td><b>décroissante</b></td></tr>
<tr><td>décroissante</td><td>croissante</td><td><b>décroissante</b></td></tr>
</table>
<p>C'est la règle des signes : « moins fois moins = plus ». Et la <b>continuité</b> passe aussi : composée de fonctions continues = fonction continue.</p>
<div class="ex"><span class="bt">Exemple · la sigmoïde est croissante, sans dériver</span>\(\sigma(x)=\dfrac1{1+e^{-x}}\). Décomposons : \(x\mapsto-x\) (décroissante), puis \(\exp\) (croissante), puis \(t\mapsto1+t\) (croissante), puis \(t\mapsto\frac1t\) (décroissante sur \(]0,+\infty[\)). Il y a <b>deux</b> fonctions décroissantes et deux croissantes : le produit des « signes » est \((-)\times(-)=+\). Donc \(\sigma\) est <b>croissante</b>.</div>

<h3>5. Dériver une composée : la règle de la chaîne</h3>
<div class="thm"><span class="bt">Théorème · Dérivée d'une composée</span>Si \(f\) est dérivable en \(x\) et \(g\) dérivable en \(f(x)\), alors
\[(g\circ f)'(x)=f'(x)\times g'\big(f(x)\big).\]
<i>En clair :</i> on dérive la fonction <b>extérieure</b> (en gardant l'intérieur tel quel), puis on <b>multiplie par la dérivée de l'intérieur</b>.</div>
<div class="retenir"><span class="bt">Formules prêtes à l'emploi</span>
<ul class="sum">
<li>\(\big(e^{u}\big)'=u'e^{u}\)</li>
<li>\(\big(\ln u\big)'=\dfrac{u'}{u}\)</li>
<li>\(\big(\sqrt u\big)'=\dfrac{u'}{2\sqrt u}\)</li>
<li>\(\big(u^n\big)'=n\,u'\,u^{n-1}\)</li>
<li>\(\big(\sin u\big)'=u'\cos u\) ; \(\big(\cos u\big)'=-u'\sin u\)</li>
</ul></div>
<div class="ex"><span class="bt">Exemples résolus</span>
<ul>
<li>\(\big(\ln(x^2+1)\big)'=\dfrac{2x}{x^2+1}\). En \(x=1\) : \(\dfrac22=1\).</li>
<li>\(\big(\sqrt{x^2+3}\big)'=\dfrac{2x}{2\sqrt{x^2+3}}=\dfrac{x}{\sqrt{x^2+3}}\).</li>
<li>\(\big(\cos(x^2+x)\big)'=-(2x+1)\sin(x^2+x)\).</li>
<li>\(\big(\sin(x^2)\big)'=2x\cos(x^2)\) ; \(\big((\ln x)^3\big)'=3\cdot\dfrac1x\cdot(\ln x)^2=\dfrac{3(\ln x)^2}{x}\) ; \(\big(\ln(\cos x)\big)'=\dfrac{-\sin x}{\cos x}=-\tan x\).</li>
</ul></div>
<div class="warn"><span class="bt">Erreurs classiques</span>
<ol>
<li><b>Oublier le facteur \(u'\)</b> : \(\big(e^{x^2}\big)'\) n'est pas \(e^{x^2}\) mais \(2x\,e^{x^2}\).</li>
<li><b>Dériver à l'intérieur</b> de la fonction extérieure : \((\ln u)'\) vaut \(\frac{u'}{u}\), pas \(\ln(u')\).</li>
<li><b>Confondre \(\sin(x^2)\) et \(\sin^2x\)</b> : \(\sin^2x=(\sin x)^2\) est une composée dans l'autre sens.</li>
</ol></div>

<h4>Dérivée seconde et produit de trois fonctions</h4>
<div class="ex"><span class="bt">Exemples résolus</span>
<b>Produit de trois :</b> \(F(x)=x\,e^x\ln x\) sur \(]0,+\infty[\). \(F'(x)=1\cdot e^x\ln x+x\,e^x\ln x+x\,e^x\cdot\frac1x=e^x\big(\ln x+x\ln x+1\big)\).<br>
<b>Dérivée seconde :</b> \(h(x)=e^{x^2}\). \(h'(x)=2x\,e^{x^2}\), puis \(h''(x)=2e^{x^2}+2x\cdot2x\,e^{x^2}=(2+4x^2)\,e^{x^2}\) (formule du produit, puis de la composée).</div>

<h3>6. Étude complète d'une fonction avec racine</h3>
<p>Voici une étude type de ce qu'on te demande souvent : \(g(x)=\dfrac{\sqrt x}{x+1}\).</p>
<ol class="steps">
<li><b>Domaine</b> : \(\sqrt x\) demande \(x\ge0\), et \(x+1\ne0\) est automatique. \(D_g=[0,+\infty[\).</li>
<li><b>Dérivable à droite en 0 ?</b> Taux : \(\dfrac{g(h)}h=\dfrac{\sqrt h}{h(h+1)}=\dfrac1{\sqrt h\,(h+1)}\to+\infty\). Non dérivable en 0 : <b>tangente verticale</b>.</li>
<li><b>Dérivée pour \(x>0\)</b> (quotient) : \(g'(x)=\dfrac{\frac1{2\sqrt x}(x+1)-\sqrt x}{(x+1)^2}=\dfrac{(x+1)-2x}{2\sqrt x\,(x+1)^2}=\dfrac{1-x}{2\sqrt x\,(x+1)^2}\).</li>
<li><b>Variations</b> : le signe de \(g'\) est celui de \(1-x\). Croissante sur \([0,1]\), décroissante sur \([1,+\infty[\). Maximum \(g(1)=\frac12\). En \(+\infty\), \(g(x)\to0\).</li>
</ol>
${plot({
  id: 3, w: 540, h: 290, max: 540, x: [0, 8], y: [0, 0.7], ticks: { x: [1, 2, 4, 6, 8], y: [0.25, 0.5] }, fmty: (t) => t, label: "graphe de sqrt(x)/(x+1)",
  curves: [{ f: (x) => Math.sqrt(x) / (x + 1), color: "acc" }],
  lines: [{ x1: 1, y1: 0, x2: 1, y2: 0.5, color: "ok", dash: "4 4" }, { x1: 0, y1: 0.5, x2: 1, y2: 0.5, color: "ok", dash: "4 4" }],
  points: [{ x: 1, y: 0.5, label: "max (1 ; 1/2)", color: "ok", dx: 8, dy: -8 }, { x: 0, y: 0, label: "", color: "acc" }],
  caption: "La courbe monte très vite au départ (tangente verticale en 0), atteint son maximum en \\(x=1\\), puis redescend vers 0.",
})}

<h3>7. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Ce qu'il faut savoir par cœur</span>
<ul class="sum">
<li>La table des dérivées usuelles et les règles (produit, quotient, inverse).</li>
<li>Tangente : \(y=f(a)+f'(a)(x-a)\). \(\sqrt x\) n'est pas dérivable en 0 (tangente verticale).</li>
<li>Domaine : dénominateur \(\ne0\), racine \(\ge0\), \(\ln\) \(>0\) ; on prend l'intersection des conditions.</li>
<li>Domaine de \(g\circ f\) : \(x\in D_f\) <b>et</b> \(f(x)\in D_g\).</li>
<li>\((g\circ f)'=f'\times g'\circ f\) : on dérive l'extérieur, puis on multiplie par la dérivée de l'intérieur.</li>
<li>Monotonie d'une composée : règle des signes.</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Quel est le domaine de \\(f(x)=\\ln(1-x^2)\\) ?", c: ["\\(\\mathbb{R}\\)", "\\(]-1,1[\\)", "\\([-1,1]\\)", "\\(]-\\infty,-1[\\cup]1,+\\infty[\\)"], r: 1, e: "Il faut \\(1-x^2>0\\), soit \\(x^2<1\\), soit \\(-1<x<1\\). Les bornes sont exclues car \\(\\ln\\) n'existe qu'en un nombre <b>strictement</b> positif." },
  { id: "q2", q: "Avec \\(f(x)=x+3\\) et \\(g(x)=x^2\\), que vaut \\((g\\circ f)(x)\\) ?", c: ["\\(x^2+3\\)", "\\((x+3)^2\\)", "\\(x^2+9\\)", "\\(x^3+3x^2\\)"], r: 1, e: "\\(g\\circ f\\) : on applique \\(f\\) d'abord, puis \\(g\\) : \\(g(f(x))=g(x+3)=(x+3)^2\\). \\(x^2+3\\) serait \\(f\\circ g\\)." },
  { id: "q3", q: "Que vaut la dérivée de \\(\\ln(x^2+1)\\) ?", c: ["\\(\\dfrac1{x^2+1}\\)", "\\(\\dfrac{2x}{x^2+1}\\)", "\\(2x\\ln(x^2+1)\\)", "\\(\\ln(2x)\\)"], r: 1, e: "\\((\\ln u)'=\\dfrac{u'}{u}\\) avec \\(u=x^2+1\\), \\(u'=2x\\). Oublier le facteur \\(u'=2x\\) donne la réponse A (fausse)." },
  { id: "q4", q: "Que vaut la dérivée de \\(h(x)=\\sqrt{x^2+3}\\) ?", c: ["\\(\\dfrac1{2\\sqrt{x^2+3}}\\)", "\\(\\dfrac{x}{\\sqrt{x^2+3}}\\)", "\\(2x\\sqrt{x^2+3}\\)", "\\(\\dfrac{2x}{\\sqrt{x^2+3}}\\)"], r: 1, e: "\\((\\sqrt u)'=\\dfrac{u'}{2\\sqrt u}=\\dfrac{2x}{2\\sqrt{x^2+3}}=\\dfrac{x}{\\sqrt{x^2+3}}\\). N'oublie pas de simplifier le 2." },
  { id: "q5", q: "Que vaut la dérivée de \\(\\cos(x^2+x)\\) ?", c: ["\\(-\\sin(x^2+x)\\)", "\\(-(2x+1)\\sin(x^2+x)\\)", "\\((2x+1)\\cos(x^2+x)\\)", "\\(\\sin(2x+1)\\)"], r: 1, e: "\\((\\cos u)'=-u'\\sin u\\) avec \\(u=x^2+x\\), \\(u'=2x+1\\). Le signe moins vient de la dérivée de \\(\\cos\\)." },
  { id: "q6", q: "Quel est le nombre dérivé en \\(x=1\\) de \\(f(x)=\\dfrac1{3x^2+1}\\) ?", c: ["\\(-\\dfrac38\\)", "\\(-\\dfrac{6}{4}\\)", "\\(\\dfrac38\\)", "\\(-\\dfrac{6}{16}\\cdot2\\)"], r: 0, e: "\\(\\left(\\frac1v\\right)'=-\\frac{v'}{v^2}\\) avec \\(v=3x^2+1\\), \\(v'=6x\\) : \\(f'(1)=-\\frac{6}{16}=-\\frac38\\)." },
  { id: "q7", q: "Que vaut la dérivée de \\((3x+2)e^x\\) en \\(x=0\\) ?", c: ["\\(2\\)", "\\(3\\)", "\\(5\\)", "\\(6\\)"], r: 2, e: "Produit : \\(3e^x+(3x+2)e^x=(3x+5)e^x\\). En 0 : \\(5\\)." },
  { id: "q8", q: "Quel est le domaine de \\(f(x)=\\ln(-5x+1)\\) ?", c: ["\\(]-\\infty,\\frac15[\\)", "\\(]\\frac15,+\\infty[\\)", "\\(]-\\frac15,+\\infty[\\)", "\\(\\mathbb{R}\\setminus\\{\\frac15\\}\\)"], r: 0, e: "\\(-5x+1>0\\iff -5x>-1\\iff x<\\frac15\\) : on <b>change le sens</b> en divisant par un nombre négatif." },
  { id: "q9", q: "\\(f\\) est décroissante et \\(g\\) est décroissante. Que dire de \\(g\\circ f\\) ?", c: ["décroissante", "croissante", "constante", "on ne peut pas savoir"], r: 1, e: "Règle des signes : « moins fois moins = plus ». Deux décroissantes composées donnent une croissante." },
  { id: "q10", q: "Pourquoi \\(\\sqrt x\\) n'est-elle pas dérivable en 0 ?", c: ["parce qu'elle n'est pas continue en 0", "parce que le taux d'accroissement \\(\\frac1{\\sqrt h}\\) tend vers \\(+\\infty\\)", "parce que \\(\\sqrt0\\) n'existe pas", "parce que sa dérivée vaut 0"], r: 1, e: "Elle est continue et définie en 0, mais la pente tend vers l'infini : tangente verticale, donc pas de nombre dérivé fini." },
  { id: "q11", q: "Quel est le domaine de \\(g\\circ f\\) pour \\(f(x)=\\sqrt{x-1}\\) et \\(g(x)=\\ln(3-x)\\) ?", c: ["\\([1,3[\\)", "\\([1,10[\\)", "\\(]-\\infty,10[\\)", "\\([1,+\\infty[\\)"], r: 1, e: "Il faut \\(x\\ge1\\) (pour \\(f\\)) et \\(3-\\sqrt{x-1}>0\\iff\\sqrt{x-1}<3\\iff x<10\\). Donc \\([1,10[\\)." },
  { id: "q12", q: "Que vaut la dérivée de \\(e^{x^2}\\) ?", c: ["\\(e^{x^2}\\)", "\\(2x\\,e^{x^2}\\)", "\\(x^2e^{x^2-1}\\)", "\\(e^{2x}\\)"], r: 1, e: "\\((e^u)'=u'e^u\\) avec \\(u=x^2\\). Il ne faut pas oublier le facteur \\(u'=2x\\)." },
  { id: "q13", q: "Quelle est l'équation de la tangente à la courbe de \\(f\\) en \\(a\\) ?", c: ["\\(y=f'(a)\\,x\\)", "\\(y=f(a)+f'(a)(x-a)\\)", "\\(y=f(a)(x-a)\\)", "\\(y=f'(a)+f(a)(x-a)\\)"], r: 1, e: "La tangente passe par le point \\((a,f(a))\\) et a pour pente \\(f'(a)\\) : \\(y=f(a)+f'(a)(x-a)\\)." },
  { id: "q14", q: "Quel est le domaine de \\(f(x)=\\dfrac1{x^2-3x+2}\\) ?", c: ["\\(\\mathbb{R}\\setminus\\{1,2\\}\\)", "\\(\\mathbb{R}\\setminus\\{-1,-2\\}\\)", "\\(\\mathbb{R}\\setminus\\{0\\}\\)", "\\(]1,2[\\)"], r: 0, e: "On interdit les valeurs qui annulent le dénominateur : \\(x^2-3x+2=(x-1)(x-2)=0\\iff x=1\\) ou \\(x=2\\)." },
], qcm));

const exemple = {
  titre: "Domaine, dérivée et tangente de \\(f(x)=\\ln(\\sqrt x-1)\\)",
  enonce: r`<p>Pour \(f(x)=\ln(\sqrt x-1)\) : (1) déterminer le domaine ; (2) calculer \(f'(x)\) ; (3) donner l'équation de la tangente au point d'abscisse 4.</p>`,
  corrige: r`
<p><b>Étape 1 : domaine.</b> Deux « choses dangereuses » : la racine \(\sqrt x\) demande \(x\ge0\), et le logarithme demande \(\sqrt x-1>0\), soit \(\sqrt x>1\), soit \(x>1\). On prend l'intersection : \(D_f=\,]1,+\infty[\).</p>
<p><b>Étape 2 : reconnaître la composée.</b> \(f=\ln\circ u\) avec \(u(x)=\sqrt x-1\) (la dernière opération est \(\ln\)).</p>
<p><b>Étape 3 : dériver.</b> \(\big(\ln u\big)'=\dfrac{u'}{u}\) et \(u'(x)=\dfrac1{2\sqrt x}\). Donc
\[f'(x)=\frac{\frac1{2\sqrt x}}{\sqrt x-1}=\frac1{2\sqrt x\,(\sqrt x-1)}.\]</p>
<p><b>Étape 4 : tangente en \(a=4\).</b> \(f(4)=\ln(2-1)=\ln1=0\) et \(f'(4)=\dfrac1{2\cdot2\cdot(2-1)}=\dfrac14\). La tangente a pour équation \(y=0+\frac14(x-4)\), soit \(y=\dfrac{x-4}4\).</p>
<p><b>À retenir :</b> (1) toujours le domaine d'abord ; (2) nommer \(u\) ; (3) appliquer la formule ; (4) pour une tangente, calculer \(f(a)\) <b>et</b> \(f'(a)\).</p>`,
};

const exos = [
  { id: "e1", titre: "Dérivée par la définition", enonce: r`<p>Calculer, avec la définition (taux d'accroissement), le nombre dérivé de \(f(x)=3x^2-x\) en \(a=2\).</p>`, indice: r`Calcule \(\dfrac{f(2+h)-f(2)}{h}\), développe, simplifie par \(h\), puis fais tendre \(h\) vers 0.`, corrige: r`<p>\(f(2)=12-2=10\). \(f(2+h)=3(4+4h+h^2)-(2+h)=12+12h+3h^2-2-h=10+11h+3h^2\).<br>Taux : \(\dfrac{f(2+h)-f(2)}{h}=\dfrac{11h+3h^2}{h}=11+3h\to11\). Donc \(f'(2)=11\). (Vérification avec la table : \(f'(x)=6x-1\), \(f'(2)=11\).)</p>` },
  { id: "e2", titre: "Domaines à plusieurs contraintes", enonce: r`<p>Déterminer le domaine de : (a) \(\sqrt{x^2-4x+3}\) ; (b) \(\dfrac{\ln(x-1)}{x-3}\) ; (c) \(\dfrac1{\ln(2-x)}\) ; (d) \(\sqrt{\ln x-1}\).</p>`, indice: "Liste toutes les conditions (racine ≥ 0, ln > 0, dénominateur ≠ 0) puis prends l'intersection.", corrige: r`<ol type="a">
<li>\(x^2-4x+3=(x-1)(x-3)\ge0\) : positif à l'extérieur des racines. \(D=\,]-\infty,1]\cup[3,+\infty[\).</li>
<li>\(\ln(x-1)\) : \(x>1\) ; dénominateur : \(x\ne3\). \(D=\,]1,3[\cup]3,+\infty[\).</li>
<li>\(\ln(2-x)\) : \(2-x>0\iff x<2\) ; dénominateur : \(\ln(2-x)\ne0\iff 2-x\ne1\iff x\ne1\). \(D=\,]-\infty,1[\cup]1,2[\).</li>
<li>\(\ln x\) : \(x>0\) ; racine : \(\ln x-1\ge0\iff \ln x\ge1\iff x\ge e\). \(D=[e,+\infty[\).</li></ol>` },
  { id: "e3", titre: "Domaine d'une composée", enonce: r`<p>Soit \(f(x)=\sqrt{x+2}\) et \(g(x)=\dfrac1{x-1}\). Déterminer le domaine de \(g\circ f\) et celui de \(f\circ g\).</p>`, indice: r`Pour \(g\circ f\) : \(x\in D_f\) et \(f(x)\in D_g\). Pour \(f\circ g\) : \(x\in D_g\) et \(g(x)\in D_f\).`, corrige: r`<p><b>\(g\circ f\)</b> : \((g\circ f)(x)=\dfrac1{\sqrt{x+2}-1}\). Conditions : \(x+2\ge0\iff x\ge-2\) et \(\sqrt{x+2}\ne1\iff x+2\ne1\iff x\ne-1\). \(D=[-2,-1[\cup]-1,+\infty[\).</p>
<p><b>\(f\circ g\)</b> : \((f\circ g)(x)=\sqrt{\frac1{x-1}+2}\). Conditions : \(x\ne1\) et \(\frac1{x-1}+2\ge0\iff\dfrac{1+2(x-1)}{x-1}=\dfrac{2x-1}{x-1}\ge0\). Un tableau de signes donne \(x\le\frac12\) ou \(x>1\). \(D=\,]-\infty,\frac12]\cup]1,+\infty[\).</p>` },
  { id: "e4", titre: "Écrire \\(f\\circ g\\) et dériver", enonce: r`<p>Écrire chaque fonction comme une composée, puis la dériver : (a) \(\sin(x^2)\) ; (b) \(\sqrt{1+e^{2x}}\) ; (c) \(\ln(\cos x)\) sur \(\left]-\frac\pi2,\frac\pi2\right[\) ; (d) \((\ln x)^3\).</p>`, indice: r`Quelle est la dernière opération ? C'est la fonction extérieure. Puis applique \((u\circ v)'=v'\times u'\circ v\).`, corrige: r`<ol type="a">
<li>\(\sin\circ(x\mapsto x^2)\). Dérivée : \(2x\cos(x^2)\).</li>
<li>\(\sqrt{u}\) avec \(u=1+e^{2x}\), \(u'=2e^{2x}\). Dérivée : \(\dfrac{2e^{2x}}{2\sqrt{1+e^{2x}}}=\dfrac{e^{2x}}{\sqrt{1+e^{2x}}}\).</li>
<li>\(\ln\circ\cos\). Dérivée : \(\dfrac{-\sin x}{\cos x}=-\tan x\).</li>
<li>\((\cdot)^3\circ\ln\). Dérivée : \(3(\ln x)^2\cdot\dfrac1x=\dfrac{3(\ln x)^2}{x}\).</li></ol>` },
  { id: "e5", titre: "Tangente à une composée", enonce: r`<p>Soit \(h(x)=\sqrt{2x+3}\). (1) Calculer \(h'(x)\) en identifiant les fonctions composées. (2) Donner l'équation de la tangente à la courbe de \(h\) au point d'abscisse \(x_0=3\).</p>`, indice: r`\(h=\sqrt{\ }\circ u\) avec \(u(x)=2x+3\). Pour la tangente : \(y=h(3)+h'(3)(x-3)\).`, corrige: r`<p>(1) \(h=\sqrt{u}\) avec \(u(x)=2x+3\), \(u'=2\). \(h'(x)=\dfrac{u'}{2\sqrt u}=\dfrac{2}{2\sqrt{2x+3}}=\dfrac1{\sqrt{2x+3}}\) (sur \(]-\frac32,+\infty[\)).</p>
<p>(2) \(h(3)=\sqrt9=3\), \(h'(3)=\dfrac1{\sqrt9}=\dfrac13\). Tangente : \(y=3+\frac13(x-3)=\dfrac x3+2\).</p>` },
  { id: "e6", titre: "Produit de trois et dérivée seconde", enonce: r`<p>(a) Calculer la dérivée de \(F(x)=x\,e^x\ln x\) sur \(]0,+\infty[\) avec la formule de \((uvw)'\). (b) Calculer la dérivée seconde de \(h(x)=e^{x^2}\).</p>`, indice: r`(a) \(u=x\), \(v=e^x\), \(w=\ln x\). (b) \(h'=2x\,e^{x^2}\) est un produit : dérive-le encore.`, corrige: r`<p>(a) \(F'=1\cdot e^x\ln x+x\,e^x\ln x+x\,e^x\cdot\frac1x=e^x\big(\ln x+x\ln x+1\big)\).</p>
<p>(b) \(h'(x)=2x\,e^{x^2}\) (composée). Puis, produit : \(h''(x)=2\,e^{x^2}+2x\cdot2x\,e^{x^2}=(2+4x^2)\,e^{x^2}\).</p>` },
  { id: "e7", titre: "Étude de \\(f(x)=\\dfrac{x\\sqrt x}{x+1}\\)", enonce: r`<p>Soit \(f(x)=\dfrac{x\sqrt x}{x+1}\) sur \([0,+\infty[\). (1) \(f\) est-elle dérivable à droite en 0 ? (2) Calculer \(f'(x)\) pour \(x>0\). (3) Étudier les variations de \(f\).</p>`, indice: r`(1) Taux : \(f(h)/h\). (2) Écris \(x\sqrt x=x^{3/2}\) (dérivée \(\frac32\sqrt x\)) puis le quotient.`, corrige: r`<p>(1) \(\dfrac{f(h)-f(0)}h=\dfrac{h\sqrt h}{h(h+1)}=\dfrac{\sqrt h}{h+1}\to0\). Donc \(f\) est dérivable à droite en 0, \(f'_d(0)=0\).</p>
<p>(2) \(u=x\sqrt x\), \(u'=\sqrt x+\dfrac{x}{2\sqrt x}=\dfrac32\sqrt x\). \(f'(x)=\dfrac{\frac32\sqrt x\,(x+1)-x\sqrt x}{(x+1)^2}=\dfrac{\sqrt x\,\big(\frac32x+\frac32-x\big)}{(x+1)^2}=\dfrac{\sqrt x\,(x+3)}{2(x+1)^2}\).</p>
<p>(3) Pour \(x>0\), \(\sqrt x>0\), \(x+3>0\) : \(f'(x)>0\). \(f\) est <b>strictement croissante</b> sur \([0,+\infty[\).</p>` },
  { id: "e8", titre: "Monotonie d'une composée sans dériver", enonce: r`<p>Sans dériver, montrer que \(f(x)=\dfrac1{1+e^{x}}\) est décroissante sur \(\mathbb{R}\).</p>`, indice: r`Décompose : \(x\mapsto e^x\), puis \(t\mapsto1+t\), puis \(t\mapsto\frac1t\). Donne la monotonie de chacune.`, corrige: r`<p>\(x\mapsto e^x\) est croissante ; \(t\mapsto1+t\) est croissante ; \(t\mapsto\dfrac1t\) est décroissante sur \(]0,+\infty[\) (et \(1+e^x>0\)). On compose deux croissantes puis une décroissante : \((+)(+)(-)=-\). Donc \(f\) est <b>décroissante</b>.</p>` },
];

export default {
  id: "calc1-2",
  duree: "environ 45 min de lecture",
  objectifs: [
    "Connaître la table des dérivées usuelles et appliquer les règles (produit, quotient, inverse).",
    "Calculer un nombre dérivé avec la définition et écrire l'équation d'une tangente.",
    "Déterminer le domaine d'une fonction, puis celui d'une composée.",
    "Reconnaître une fonction composée et la dériver avec la règle de la chaîne.",
    "Étudier les variations d'une fonction avec une racine ou un logarithme.",
  ],
  savoirFaire: [
    "Résoudre une équation et une inégalité du premier et du second degré (et changer le sens d'une inégalité en divisant par un négatif).",
    "Développer et factoriser un trinôme ; connaître le signe d'un trinôme (positif à l'extérieur des racines).",
    "Connaître les propriétés de \\(\\exp\\) et \\(\\ln\\) (\\(e^{a+b}=e^ae^b\\), \\(\\ln(ab)=\\ln a+\\ln b\\)).",
    "Connaître \\(\\sqrt{x^2}=|x|\\) et les puissances \\(x^{1/2}=\\sqrt x\\), \\(x^{-1}=\\frac1x\\).",
    "Savoir lire un tableau de signes et de variations.",
  ],
  cours, controles, exemple, exos,
};
