// Cours « Bijection réciproque, exponentielle et logarithme » (Math1-calc1, cours 4). Sources (jamais modifiées) : calc1 cm-4 et td-4.
import { plot, rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/calc1-4.js";
const r = String.raw;

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Une fonction bijective est une machine qu'on peut <b>faire tourner à l'envers</b> : à chaque sortie correspond une seule entrée. La machine inverse s'appelle la <b>bijection réciproque</b> \(f^{-1}\). On en connaît déjà une : le <b>logarithme</b> est l'inverse de l'<b>exponentielle</b>. Ce cours apprend à <b>trouver</b> une réciproque, à la <b>dessiner</b> (symétrie par rapport à la droite \(y=x\)) et surtout à la <b>dériver sans la connaître explicitement</b> : c'est le théorème de la bijection.</div>

<h3>1. La bijection réciproque</h3>
<div class="def"><span class="bt">Définition · Bijection réciproque</span>Si \(f:E\to F\) est <b>bijective</b>, chaque \(y\in F\) a <b>exactement un</b> antécédent. La fonction \(f^{-1}:F\to E\) qui envoie \(y\) sur cet antécédent est la <b>bijection réciproque</b> de \(f\). Elle vérifie
\[f^{-1}\big(f(x)\big)=x\ \ (x\in E)\qquad\text{et}\qquad f\big(f^{-1}(y)\big)=y\ \ (y\in F).\]
<i>En clair :</i> \(f^{-1}\) <b>défait</b> ce que \(f\) fait.</div>
<div class="warn"><span class="bt">Attention</span>\(f^{-1}(x)\) <b>n'est pas</b> \(\dfrac1{f(x)}\). L'exposant \(-1\) désigne ici la fonction réciproque, pas l'inverse d'un nombre. Et \(f^{-1}\) n'existe que si \(f\) est bijective (sinon, \(f^{-1}(B)\) est seulement une image réciproque, cours précédent).</div>

<h4>Comment calculer une réciproque : on résout \(y=f(x)\) en \(x\)</h4>
<div class="retenir"><span class="bt">Méthode</span>
<ol class="steps">
<li>Écrire \(y=f(x)\).</li>
<li><b>Isoler \(x\)</b> en fonction de \(y\).</li>
<li>Le résultat est \(f^{-1}(y)\). Vérifier avec les ensembles de départ et d'arrivée.</li>
</ol></div>
<div class="ex"><span class="bt">Exemples résolus</span>
<ul>
<li>\(f:\mathbb{R}\to\mathbb{R}\), \(f(x)=5-2x\). \(y=5-2x\iff x=\dfrac{5-y}2\). Donc \(f^{-1}(y)=\dfrac{5-y}2\).</li>
<li>\(f:\mathbb{R}\to\mathbb{R}\), \(f(x)=\dfrac x3-4\). \(y=\frac x3-4\iff x=3(y+4)\). \(f^{-1}(y)=3y+12\).</li>
<li>\(f:\,]2,+\infty[\to\,]0,+\infty[\), \(f(x)=\dfrac1{x-2}\). \(y=\frac1{x-2}\iff x-2=\frac1y\iff x=2+\dfrac1y\). \(f^{-1}(y)=2+\dfrac1y\) (pour \(y>0\)).</li>
<li>\(f:\mathbb{R}^+\to\mathbb{R}^+\), \(f(x)=x^2\). \(f^{-1}(y)=\sqrt y\). (C'est pour cela qu'on précise \(\mathbb{R}^+\) : sur \(\mathbb{R}\), \(x^2\) n'est pas bijective.)</li>
</ul></div>

<h4>Le graphe : une symétrie par rapport à la droite \(y=x\)</h4>
<p>Si le point \((a,b)\) est sur la courbe de \(f\) (donc \(b=f(a)\)), alors \((b,a)\) est sur celle de \(f^{-1}\) (car \(f^{-1}(b)=a\)). Échanger \(x\) et \(y\), c'est faire une <b>symétrie par rapport à la première bissectrice</b> \(y=x\).</p>
${plot({
  id: 1, w: 540, h: 360, max: 540, x: [0, 4.2], y: [0, 4.2], ticks: { x: [1, 2, 3, 4], y: [1, 2, 3, 4] }, label: "x carre et racine carree",
  curves: [{ f: (x) => x * x, color: "acc" }, { f: Math.sqrt, color: "ok" }],
  lines: [{ x1: 0, y1: 0, x2: 4.2, y2: 4.2, color: "mute", dash: "6 4", w: 1.8 }, { x1: 1.5, y1: 2.25, x2: 2.25, y2: 1.5, color: "ko", dash: "3 3", w: 1.5 }],
  points: [{ x: 1.5, y: 2.25, label: "(1,5 ; 2,25)", color: "acc", dx: 8, dy: 4 }, { x: 2.25, y: 1.5, label: "(2,25 ; 1,5)", color: "ok", dx: 8, dy: 14 }],
  texts: [{ x: 1.0, y: 3.9, t: "f(x)=x²", color: "acc", bold: true }, { x: 3.0, y: 3.2, t: "f⁻¹(x)=√x", color: "ok", bold: true }, { x: 3.5, y: 3.65, t: "y = x", color: "mute" }],
  caption: "Les deux courbes sont <b>symétriques par rapport à la droite en pointillés \\(y=x\\)</b> : le point \\((1{,}5;\\,2{,}25)\\) de \\(x^2\\) devient \\((2{,}25;\\,1{,}5)\\) sur \\(\\sqrt x\\).",
})}

<h3>2. L'exponentielle et le logarithme népérien</h3>
<div class="def"><span class="bt">Définition · Exponentielle</span>L'<b>exponentielle</b> \(\exp\) est l'<b>unique</b> fonction dérivable sur \(\mathbb{R}\) telle que \(\exp'=\exp\) et \(\exp(0)=1\). On note aussi \(e^x=\exp(x)\). Elle est strictement positive, strictement croissante, de limites \(0\) en \(-\infty\) et \(+\infty\) en \(+\infty\).</div>
<div class="thm"><span class="bt">Propriété fondamentale</span>Pour tous réels \(a,b\) : \(\exp(a+b)=\exp(a)\times\exp(b)\). En particulier \(\exp(2a)=\exp(a)^2\), \(\exp(-a)=\dfrac1{\exp(a)}\).</div>
<div class="ex"><span class="bt">Démonstration (à connaître) · avec seulement \(\exp'=\exp\), \(\exp(0)=1\) et l'unicité</span>Fixons \(a\) et posons \(u(x)=\dfrac{\exp(a+x)}{\exp(a)}\) (\(\exp(a)\ne0\)). Alors \(u'(x)=\dfrac{\exp(a+x)}{\exp(a)}=u(x)\) et \(u(0)=1\). Par <b>unicité</b>, \(u=\exp\), c'est-à-dire \(\exp(a+x)=\exp(a)\exp(x)\) pour tout \(x\). En prenant \(x=a\) : \(\exp(2a)=\exp(a)^2\). \(\square\)</div>
<div class="def"><span class="bt">Définition · Logarithme népérien</span>L'exponentielle est une bijection de \(\mathbb{R}\) sur \(]0,+\infty[\) (strictement croissante, continue, limites \(0\) et \(+\infty\)). Sa réciproque est le <b>logarithme népérien</b> :
\[\ln:\ ]0,+\infty[\ \to\ \mathbb{R},\qquad \ln(e^x)=x\ \ (x\in\mathbb{R}),\qquad e^{\ln y}=y\ \ (y>0).\]
</div>
<div class="retenir"><span class="bt">Les propriétés du logarithme (à connaître par cœur)</span>
<ul class="sum">
<li>\(\ln1=0\), \(\ln e=1\). \(\ln\) est définie sur \(]0,+\infty[\) uniquement.</li>
<li>\(\ln(ab)=\ln a+\ln b\) ; \(\ln\dfrac ab=\ln a-\ln b\) ; \(\ln\dfrac1b=-\ln b\) ; \(\ln(a^n)=n\ln a\) (pour \(a,b>0\)).</li>
<li>\(\ln\) est strictement croissante : \(\ln a<\ln b\iff a<b\).</li>
<li>Limites : \(\ln x\to-\infty\) quand \(x\to0^+\), et \(\ln x\to+\infty\) quand \(x\to+\infty\).</li>
</ul></div>
${plot({
  id: 2, w: 540, h: 360, max: 540, x: [-3, 4.2], y: [-3, 4.2], ticks: { x: [-2, -1, 1, 2, 3, 4], y: [-2, -1, 1, 2, 3, 4] }, label: "exponentielle et logarithme",
  curves: [{ f: Math.exp, color: "acc" }, { f: Math.log, color: "ok", from: 0.02 }],
  lines: [{ x1: -3, y1: -3, x2: 4.2, y2: 4.2, color: "mute", dash: "6 4", w: 1.8 }],
  points: [{ x: 0, y: 1, label: "(0 ; 1)", color: "acc", dx: 8, dy: -4 }, { x: 1, y: 0, label: "(1 ; 0)", color: "ok", dx: 6, dy: 16 }],
  texts: [{ x: 1.25, y: 3.8, t: "exp(x) = eˣ", color: "acc", bold: true }, { x: 2.5, y: 0.2, t: "ln(x)", color: "ok", bold: true }, { x: -2.9, y: -2.2, t: "y = x", color: "mute" }],
  caption: "\\(\\ln\\) est la réciproque de \\(\\exp\\) : les deux courbes sont symétriques par rapport à \\(y=x\\). La courbe de \\(\\exp\\) est toujours <b>au-dessus de l'axe des \\(x\\)</b> ; celle de \\(\\ln\\) est toujours <b>à droite de l'axe des \\(y\\)</b>.",
})}

<h3>3. Le théorème de la bijection</h3>
<div class="thm"><span class="bt">Théorème de la bijection (cas dérivable)</span>Soit \(f\) <b>continue et strictement monotone</b> sur un intervalle \(I\). Alors \(f\) est une <b>bijection de \(I\) sur l'intervalle \(J=f(I)\)</b>, et \(f^{-1}\) est continue et de même monotonie que \(f\).<br>
Si de plus \(f\) est dérivable en \(x_0\in I\) avec <b>\(f'(x_0)\ne0\)</b>, alors \(f^{-1}\) est dérivable en \(y_0=f(x_0)\) et
\[\boxed{\ \big(f^{-1}\big)'(y_0)=\frac1{f'\big(f^{-1}(y_0)\big)}=\frac1{f'(x_0)}\ }\]</div>
<div class="retenir"><span class="bt">Comment s'en souvenir</span>En dérivant \(f\big(f^{-1}(y)\big)=y\) avec la règle de la chaîne : \(f'\big(f^{-1}(y)\big)\times(f^{-1})'(y)=1\), d'où la formule. <b>Les pentes sont inverses l'une de l'autre</b> (la symétrie échange pente \(m\) et pente \(\frac1m\)).</div>
<div class="warn"><span class="bt">Attention</span>On évalue \(f'\) au point \(x_0=f^{-1}(y_0)\), <b>pas</b> en \(y_0\). Et si \(f'(x_0)=0\), \(f^{-1}\) n'est <b>pas dérivable</b> en \(y_0\) (tangente verticale).</div>

<h4>Exemples d'application</h4>
<div class="ex"><span class="bt">Dérivée du logarithme</span>\(f=\exp\), \(f^{-1}=\ln\). Pour \(y>0\) : \((\ln)'(y)=\dfrac1{\exp(\ln y)}=\dfrac1y\). On retrouve la dérivée de \(\ln\) <b>sans la supposer connue</b>.</div>
<div class="ex"><span class="bt">La racine cubique</span>\(f(x)=x^3\) est une bijection de \(\mathbb{R}\) sur \(\mathbb{R}\), \(f^{-1}=\sqrt[3]{\ }\). \(f'(x)=3x^2\) s'annule en \(x=0\). Donc \(\sqrt[3]{\ }\) est dérivable en tout \(y\ne0\) avec \((f^{-1})'(y)=\dfrac1{3(\sqrt[3]y)^2}=\dfrac1{3y^{2/3}}\), mais <b>non dérivable en 0</b> (tangente verticale).</div>
<div class="ex"><span class="bt">Un nombre dérivé sans connaître \(f^{-1}\)</span>\(f(x)=x+e^x\) est bijective de \(\mathbb{R}\) sur \(\mathbb{R}\) (\(f'=1+e^x>0\)). On ne sait pas écrire \(f^{-1}\), mais \(f(0)=1\) donc \(f^{-1}(1)=0\), et \(f'(0)=2\). Alors \((f^{-1})'(1)=\dfrac1{f'(0)}=\dfrac12\).</div>

<h3>4. Les fonctions hyperboliques (exercice classique)</h3>
<div class="def"><span class="bt">Définition</span>\(\operatorname{sh}x=\dfrac{e^x-e^{-x}}2\) (sinus hyperbolique), \(\operatorname{ch}x=\dfrac{e^x+e^{-x}}2\) (cosinus hyperbolique), \(\operatorname{th}x=\dfrac{\operatorname{sh}x}{\operatorname{ch}x}\). On a \(\operatorname{ch}^2x-\operatorname{sh}^2x=1\), \(\operatorname{sh}'=\operatorname{ch}\), \(\operatorname{ch}'=\operatorname{sh}\).</div>
<div class="ex"><span class="bt">Réciproque de sh · Argsh</span>\(\operatorname{sh}'=\operatorname{ch}>0\) : \(\operatorname{sh}\) est strictement croissante, bijective de \(\mathbb{R}\) sur \(\mathbb{R}\). Sa réciproque est \(\operatorname{Argsh}\). Dérivée : si \(y=\operatorname{sh}x\), \((\operatorname{Argsh})'(y)=\dfrac1{\operatorname{ch}x}=\dfrac1{\sqrt{1+\operatorname{sh}^2x}}=\dfrac1{\sqrt{1+y^2}}\).</div>
<div class="note"><span class="bt">Pour info</span>\(\operatorname{th}\) est une bijection de \(\mathbb{R}\) sur \(]-1,1[\), de réciproque \(\operatorname{Argth}\), de dérivée \(\dfrac1{1-y^2}\) sur \(]-1,1[\) (car \(\operatorname{th}'=1-\operatorname{th}^2\)).</div>

<h3>5. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Ce qu'il faut savoir par cœur</span>
<ul class="sum">
<li>\(f^{-1}\) existe si et seulement si \(f\) est bijective ; \(f^{-1}\circ f=\mathrm{id}\) et \(f\circ f^{-1}=\mathrm{id}\). Pour la calculer : résoudre \(y=f(x)\) en \(x\).</li>
<li>Les courbes de \(f\) et \(f^{-1}\) sont <b>symétriques par rapport à \(y=x\)</b>.</li>
<li>\(\exp'=\exp\), \(\exp(0)=1\), \(\exp(a+b)=\exp a\exp b\) ; \(\ln\) réciproque de \(\exp\), sur \(]0,+\infty[\) ; \(\ln(ab)=\ln a+\ln b\).</li>
<li>Théorème de la bijection : continue + strictement monotone sur un intervalle \(\Rightarrow\) bijection sur son image.</li>
<li>\((f^{-1})'(y_0)=\dfrac1{f'(f^{-1}(y_0))}\), à condition que \(f'(f^{-1}(y_0))\ne0\). \((\ln)'(y)=\frac1y\).</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Quelle est la réciproque de \\(f:\\mathbb{R}\\to\\mathbb{R}\\), \\(f(x)=5-2x\\) ?", c: ["\\(f^{-1}(y)=\\dfrac{y-5}2\\)", "\\(f^{-1}(y)=\\dfrac{5-y}2\\)", "\\(f^{-1}(y)=\\dfrac1{5-2y}\\)", "\\(f^{-1}(y)=2y-5\\)"], r: 1, e: "On résout \\(y=5-2x\\) en \\(x\\) : \\(2x=5-y\\), \\(x=\\frac{5-y}2\\). Ne confonds pas avec \\(\\frac1{f(x)}\\)." },
  { id: "q2", q: "Que représente la droite \\(y=x\\) pour les courbes de \\(f\\) et \\(f^{-1}\\) ?", c: ["un axe de symétrie : les deux courbes sont symétriques par rapport à elle", "une asymptote commune", "leur tangente commune", "elle ne joue aucun rôle"], r: 0, e: "Échanger \\(x\\) et \\(y\\) revient à faire une symétrie par rapport à la première bissectrice \\(y=x\\)." },
  { id: "q3", q: "Quelle est la relation entre \\(f\\) et \\(f^{-1}\\) ?", c: ["\\(f^{-1}(x)=\\dfrac1{f(x)}\\)", "\\(f^{-1}\\big(f(x)\\big)=x\\)", "\\(f^{-1}=-f\\)", "\\(f^{-1}\\circ f=0\\)"], r: 1, e: "\\(f^{-1}\\) défait \\(f\\) : \\(f^{-1}(f(x))=x\\) et \\(f(f^{-1}(y))=y\\). L'exposant \\(-1\\) ne signifie pas « inverse » au sens de \\(\\frac1{\\ }\\)." },
  { id: "q4", q: "Quel est l'ensemble de définition de \\(\\ln\\) ?", c: ["\\(\\mathbb{R}\\)", "\\([0,+\\infty[\\)", "\\(]0,+\\infty[\\)", "\\(\\mathbb{R}^*\\)"], r: 2, e: "\\(\\ln\\) est la réciproque de \\(\\exp\\), dont les valeurs sont strictement positives : \\(\\ln\\) est définie sur \\(]0,+\\infty[\\) (0 exclu)." },
  { id: "q5", q: "Que vaut \\(\\exp(a+b)\\) ?", c: ["\\(\\exp(a)+\\exp(b)\\)", "\\(\\exp(a)\\times\\exp(b)\\)", "\\(\\exp(ab)\\)", "\\(\\exp(a)^b\\)"], r: 1, e: "L'exponentielle transforme les <b>sommes</b> en <b>produits</b> : \\(e^{a+b}=e^ae^b\\). C'est sa propriété fondamentale." },
  { id: "q6", q: "Que vaut \\(\\ln(ab)\\) pour \\(a,b>0\\) ?", c: ["\\(\\ln a\\times\\ln b\\)", "\\(\\ln a+\\ln b\\)", "\\(\\ln(a+b)\\)", "\\(\\ln a-\\ln b\\)"], r: 1, e: "Le logarithme transforme les <b>produits</b> en <b>sommes</b> (réciproque de l'exponentielle) : \\(\\ln(ab)=\\ln a+\\ln b\\)." },
  { id: "q7", q: "Quelle hypothèse suffit pour dire que \\(f\\) est bijective de \\(I\\) sur \\(f(I)\\) ?", c: ["\\(f\\) dérivable seulement", "\\(f\\) continue et strictement monotone sur l'intervalle \\(I\\)", "\\(f\\) positive", "\\(f\\) paire"], r: 1, e: "C'est le théorème de la bijection : continue + strictement monotone sur un intervalle donne une bijection sur son image." },
  { id: "q8", q: "Quelle est la formule de dérivation de la réciproque ?", c: ["\\((f^{-1})'(y)=f'(y)\\)", "\\((f^{-1})'(y)=\\dfrac1{f'(f^{-1}(y))}\\)", "\\((f^{-1})'(y)=-f'(y)\\)", "\\((f^{-1})'(y)=\\dfrac1{f'(y)}\\)"], r: 1, e: "On évalue \\(f'\\) au point \\(f^{-1}(y)\\), pas en \\(y\\). L'option D est l'erreur classique." },
  { id: "q9", q: "Quand \\(f^{-1}\\) n'est-elle pas dérivable en \\(y_0=f(x_0)\\) ?", c: ["quand \\(f(x_0)=0\\)", "quand \\(f'(x_0)=0\\) (tangente verticale)", "quand \\(f\\) est croissante", "jamais"], r: 1, e: "Si la pente de \\(f\\) en \\(x_0\\) est nulle, la symétrique a une pente infinie (tangente verticale). Exemple : \\(\\sqrt[3]{\\ }\\) en 0." },
  { id: "q10", q: "\\(f(x)=x+e^x\\). Que vaut \\((f^{-1})'(1)\\) ?", c: ["1", "\\(\\dfrac12\\)", "2", "\\(e\\)"], r: 1, e: "\\(f(0)=1\\) donc \\(f^{-1}(1)=0\\). \\(f'(x)=1+e^x\\), \\(f'(0)=2\\). Alors \\((f^{-1})'(1)=\\frac1{f'(0)}=\\frac12\\)." },
  { id: "q11", q: "Que vaut la dérivée de \\(\\ln\\) en \\(y>0\\), d'après le théorème de la bijection ?", c: ["\\(\\ln y\\)", "\\(\\dfrac1y\\)", "\\(e^y\\)", "\\(\\dfrac1{e^y}\\)"], r: 1, e: "\\((\\ln)'(y)=\\dfrac1{\\exp'(\\ln y)}=\\dfrac1{\\exp(\\ln y)}=\\dfrac1y\\)." },
  { id: "q12", q: "Que vaut \\(e^{\\ln 5}\\) ?", c: ["\\(\\ln(e^5)\\)", "5", "\\(e^5\\)", "1"], r: 1, e: "\\(\\exp\\) et \\(\\ln\\) sont réciproques : \\(e^{\\ln y}=y\\) pour \\(y>0\\). Donc \\(e^{\\ln5}=5\\). (\\(\\ln(e^5)\\) vaut aussi 5, mais c'est l'autre égalité.)" },
  { id: "q13", q: "Quelle est la réciproque de \\(f:\\,]2,+\\infty[\\to\\,]0,+\\infty[\\), \\(f(x)=\\dfrac1{x-2}\\) ?", c: ["\\(f^{-1}(y)=y-2\\)", "\\(f^{-1}(y)=2+\\dfrac1y\\)", "\\(f^{-1}(y)=\\dfrac1y-2\\)", "\\(f^{-1}(y)=\\dfrac1{y+2}\\)"], r: 1, e: "\\(y=\\frac1{x-2}\\iff x-2=\\frac1y\\iff x=2+\\frac1y\\). Pour \\(y>0\\), on a bien \\(x>2\\)." },
  { id: "q14", q: "\\(f(x)=x^3\\) est bijective de \\(\\mathbb{R}\\) sur \\(\\mathbb{R}\\). Sa réciproque \\(\\sqrt[3]{\\ }\\) est dérivable…", c: ["partout sur \\(\\mathbb{R}\\)", "partout sauf en 0", "uniquement en 0", "nulle part"], r: 1, e: "\\(f'(x)=3x^2\\) s'annule en \\(x=0\\), donc \\(f^{-1}\\) n'est pas dérivable en \\(y=f(0)=0\\) (tangente verticale), mais l'est en tout \\(y\\ne0\\)." },
], qcm));

const exemple = {
  titre: "Réciproque et dérivée de la réciproque de \\(f(x)=\\dfrac1{x-2}\\)",
  enonce: r`<p>Soit \(f:\,]2,+\infty[\to\,]0,+\infty[\), \(f(x)=\dfrac1{x-2}\). (1) Montrer que \(f\) est bijective. (2) Calculer \(f^{-1}\). (3) Calculer \((f^{-1})'(1)\) de deux façons.</p>`,
  corrige: r`
<p><b>Étape 1 : bijective ?</b> \(f'(x)=-\dfrac1{(x-2)^2}<0\) sur \(]2,+\infty[\) : \(f\) est strictement décroissante et continue. Limites : \(f(x)\to+\infty\) quand \(x\to2^+\) et \(f(x)\to0\) quand \(x\to+\infty\). Donc \(f\) est une bijection de \(]2,+\infty[\) sur \(]0,+\infty[\).</p>
<p><b>Étape 2 : la réciproque.</b> On résout \(y=\dfrac1{x-2}\) en \(x\) : \(x-2=\dfrac1y\), donc \(x=2+\dfrac1y\). \(f^{-1}(y)=2+\dfrac1y\) sur \(]0,+\infty[\).</p>
<p><b>Étape 3 : \((f^{-1})'(1)\), première façon (on dérive la formule).</b> \((f^{-1})'(y)=-\dfrac1{y^2}\), donc en 1 : \(-1\).</p>
<p><b>Étape 3 bis : avec le théorème.</b> \(f^{-1}(1)=2+1=3\) (c'est \(x_0=3\), car \(f(3)=1\)). \(f'(3)=-\dfrac1{(3-2)^2}=-1\). Donc \((f^{-1})'(1)=\dfrac1{f'(3)}=\dfrac1{-1}=-1\). <b>Les deux méthodes donnent le même résultat</b> (bon réflexe de vérification).</p>
<p><b>À retenir :</b> montrer d'abord que \(f\) est bijective (dérivée de signe constant + limites), puis calculer \(f^{-1}\) en isolant \(x\) ; pour un nombre dérivé de \(f^{-1}\), chercher \(x_0\) tel que \(f(x_0)=y_0\).</p>`,
};

const exos = [
  { id: "e1", titre: "Montrer qu'elles sont bijectives et trouver la réciproque", enonce: r`<p>Montrer que ces fonctions sont bijectives et donner leur réciproque : (a) \(f:\mathbb{R}\to\mathbb{R}\), \(f(x)=5-2x\) ; (b) \(g:\mathbb{R}\to\mathbb{R}\), \(g(x)=\dfrac x3-4\) ; (c) \(h:\,]2,+\infty[\to\,]0,+\infty[\), \(h(x)=\dfrac1{x-2}\).</p>`, indice: r`Pour chaque fonction, pour \(y\) fixé, résous \(y=f(x)\) : si la solution existe et est unique dans le bon ensemble, c'est bijectif.`, corrige: r`<ol type="a"><li>\(y=5-2x\iff x=\frac{5-y}2\) : une seule solution pour tout \(y\). Bijective, \(f^{-1}(y)=\dfrac{5-y}2\).</li>
<li>\(y=\frac x3-4\iff x=3(y+4)\). Bijective, \(g^{-1}(y)=3y+12\).</li>
<li>\(y=\frac1{x-2}\iff x=2+\frac1y\), qui est \(>2\) si et seulement si \(y>0\). Bijective, \(h^{-1}(y)=2+\dfrac1y\).</li></ol>` },
  { id: "e2", titre: "Dérivée de la racine cubique", enonce: r`<p>Avec \(f(x)=x^3\) (bijection de \(\mathbb{R}\) dans \(\mathbb{R}\)), calculer la dérivée de \(f^{-1}=\sqrt[3]{\ }\). Où n'est-elle pas dérivable ? Interpréter graphiquement.</p>`, indice: r`\((f^{-1})'(y)=\dfrac1{f'(f^{-1}(y))}\) avec \(f'(x)=3x^2\) et \(f^{-1}(y)=\sqrt[3]y\).`, corrige: r`<p>\(f'(x)=3x^2\). \((f^{-1})'(y)=\dfrac1{3\big(\sqrt[3]y\big)^2}=\dfrac1{3y^{2/3}}\) pour \(y\ne0\).</p>
<p>En \(y=0\) : \(f^{-1}(0)=0\) et \(f'(0)=0\), donc \(f^{-1}\) n'est <b>pas dérivable en 0</b>. Graphiquement, la courbe de \(\sqrt[3]{\ }\) (symétrique de celle de \(x^3\) qui a une tangente horizontale en 0) a une <b>tangente verticale</b> à l'origine.</p>` },
  { id: "e3", titre: "\\(\\exp(2a)=\\exp(a)^2\\) par l'unicité", enonce: r`<p>Montrer que pour tout réel \(a\), \(\exp(2a)=\exp(a)^2\), en utilisant uniquement \(\exp'=\exp\), \(\exp(0)=1\) et l'unicité d'une fonction vérifiant cela.</p>`, indice: r`Fixe \(a\) et considère \(u(x)=\dfrac{\exp(a+x)}{\exp(a)}\). Montre que \(u'=u\) et \(u(0)=1\).`, corrige: r`<p>Fixons \(a\) et posons \(u(x)=\dfrac{\exp(a+x)}{\exp(a)}\) (on admet \(\exp(a)\ne0\)). Alors \(u'(x)=\dfrac{\exp(a+x)}{\exp(a)}=u(x)\) (dérivée d'une composée avec \(a+x\), de dérivée 1) et \(u(0)=\dfrac{\exp(a)}{\exp(a)}=1\). Par unicité, \(u=\exp\) : \(\exp(a+x)=\exp(a)\exp(x)\) pour tout \(x\). Pour \(x=a\) : \(\exp(2a)=\exp(a)^2\). \(\square\)</p>` },
  { id: "e4", titre: "Dérivée de la réciproque de \\(x^5+x+1\\)", enonce: r`<p>Soit \(f(x)=x^5+x+1\) sur \(\mathbb{R}\). On admet qu'elle est bijective de \(\mathbb{R}\) dans \(\mathbb{R}\) (pourquoi ?). Calculer \((f^{-1})'(1)\) et \((f^{-1})'(3)\).</p>`, indice: r`Cherche \(x_0\) tel que \(f(x_0)=1\), puis \(f(x_0)=3\) (essaie 0 et 1).`, corrige: r`<p><b>Pourquoi bijective ?</b> \(f'(x)=5x^4+1>0\) : \(f\) est strictement croissante et continue, avec limites \(\mp\infty\).</p>
<p>\(f(0)=1\) donc \(f^{-1}(1)=0\), \(f'(0)=1\) : \((f^{-1})'(1)=\dfrac1{f'(0)}=1\).<br>\(f(1)=3\) donc \(f^{-1}(3)=1\), \(f'(1)=6\) : \((f^{-1})'(3)=\dfrac16\).</p>` },
  { id: "e5", titre: "Étude d'une fonction homographique", enonce: r`<p>Soit \(g(x)=\dfrac{2x-1}{x+1}\) sur \(]-1,+\infty[\). (1) Calculer \(g'(x)\) et en déduire le sens de variation. (2) Déterminer l'image \(g(]-1,+\infty[)\). (3) En déduire que \(g\) est bijective et déterminer \(g^{-1}\).</p>`, indice: r`Limites : en \(-1^+\), le numérateur tend vers \(-3\) et le dénominateur vers \(0^+\). En \(+\infty\), \(g\to2\).`, corrige: r`<p>(1) \(g'(x)=\dfrac{2(x+1)-(2x-1)}{(x+1)^2}=\dfrac3{(x+1)^2}>0\) : \(g\) est strictement croissante.</p>
<p>(2) En \(-1^+\) : \(2x-1\to-3\), \(x+1\to0^+\), donc \(g\to-\infty\). En \(+\infty\) : \(g\to2\). Image : \(]-\infty,2[\).</p>
<p>(3) Continue, strictement croissante : bijection de \(]-1,+\infty[\) sur \(]-\infty,2[\). Réciproque : \(y=\frac{2x-1}{x+1}\iff y(x+1)=2x-1\iff x(y-2)=-1-y\iff x=\dfrac{1+y}{2-y}\). \(g^{-1}(y)=\dfrac{y+1}{2-y}\) sur \(]-\infty,2[\).</p>` },
  { id: "e6", titre: "\\((f^{-1})'(1)\\) avec \\(f(x)=x+e^x\\)", enonce: r`<p>Soit \(f(x)=x+e^x\), bijection de \(\mathbb{R}\) dans \(\mathbb{R}\). Calculer \(f(0)\), puis \((f^{-1})'(1)\).</p>`, indice: r`\(f^{-1}(1)\) est le \(x_0\) tel que \(f(x_0)=1\).`, corrige: r`<p>\(f(0)=0+e^0=1\), donc \(f^{-1}(1)=0\). \(f'(x)=1+e^x\), \(f'(0)=2\). Donc \((f^{-1})'(1)=\dfrac1{f'(0)}=\dfrac12\).</p>` },
  { id: "e7", titre: "Argsh : expression et dérivée", enonce: r`<p>On admet que \(\operatorname{sh}:\mathbb{R}\to\mathbb{R}\) est bijective, de réciproque \(\operatorname{Argsh}\). (1) Montrer que \(\operatorname{Argsh}(y)=\ln\!\big(y+\sqrt{y^2+1}\big)\). (2) Calculer la dérivée de \(\operatorname{Argsh}\) avec le théorème de la bijection, puis avec cette formule.</p>`, indice: r`(1) Pose \(t=e^x\) dans \(y=\frac{e^x-e^{-x}}2\) : tu obtiens \(t^2-2yt-1=0\), avec \(t>0\).`, corrige: r`<p>(1) \(y=\dfrac{e^x-e^{-x}}2\iff 2y=t-\dfrac1t\) (avec \(t=e^x>0\)) \(\iff t^2-2yt-1=0\). Discriminant \(4y^2+4>0\) ; racines \(y\pm\sqrt{y^2+1}\). Comme \(t>0\) et \(y-\sqrt{y^2+1}<0\), on garde \(t=y+\sqrt{y^2+1}\). Donc \(x=\ln\big(y+\sqrt{y^2+1}\big)\).</p>
<p>(2) <b>Théorème :</b> \((\operatorname{Argsh})'(y)=\dfrac1{\operatorname{ch}(x)}\) avec \(x=\operatorname{Argsh}y\) ; or \(\operatorname{ch}x=\sqrt{1+\operatorname{sh}^2x}=\sqrt{1+y^2}\). Donc \((\operatorname{Argsh})'(y)=\dfrac1{\sqrt{1+y^2}}\).<br>
<b>Avec la formule :</b> \(\dfrac{d}{dy}\ln(u)=\dfrac{u'}u\) avec \(u=y+\sqrt{y^2+1}\), \(u'=1+\dfrac y{\sqrt{y^2+1}}=\dfrac{\sqrt{y^2+1}+y}{\sqrt{y^2+1}}=\dfrac u{\sqrt{y^2+1}}\). D'où \(\dfrac{u'}u=\dfrac1{\sqrt{y^2+1}}\). Les deux coïncident.</p>` },
];

export default {
  id: "calc1-4",
  duree: "environ 50 min de lecture",
  objectifs: [
    "Calculer la bijection réciproque d'une fonction en isolant \\(x\\) dans \\(y=f(x)\\).",
    "Tracer et reconnaître la symétrie des courbes de \\(f\\) et \\(f^{-1}\\) par rapport à \\(y=x\\).",
    "Utiliser les propriétés de l'exponentielle et du logarithme népérien.",
    "Appliquer le théorème de la bijection pour montrer qu'une fonction est bijective.",
    "Dériver une réciproque sans la connaître explicitement, avec \\((f^{-1})'(y_0)=\\frac1{f'(f^{-1}(y_0))}\\).",
  ],
  savoirFaire: [
    "Savoir ce qu'est une fonction bijective (cours 3) et utiliser le signe de la dérivée pour la monotonie (cours 2).",
    "Isoler une variable dans une équation (équations du premier degré, fractions).",
    "Connaître les limites usuelles de \\(\\exp\\) et \\(\\ln\\).",
    "Dériver une composée (règle de la chaîne, cours 2).",
    "Résoudre une équation du second degré (discriminant).",
  ],
  cours, controles, exemple, exos,
};
