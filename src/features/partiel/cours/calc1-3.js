// Cours « Image, injection, surjection, bijection » (Math1-calc1, cours 3). Sources (jamais modifiées) : calc1 cm-3 et td-3.
import { plot, rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/calc1-3.js";
const r = String.raw;

// Petit schéma « flèches entre deux ensembles ». A et B = listes d'étiquettes ; pairs = [indice dans A, indice dans B].
function arrows(title, A, B, pairs, color = "var(--acc)") {
  const w = 190, h = 40 + Math.max(A.length, B.length) * 34, yA = (i) => 42 + i * 34, yB = (j) => 42 + j * 34;
  let s = `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:210px" role="img" aria-label="${title}"><text x="${w / 2}" y="16" text-anchor="middle" font-size="12.5" font-weight="700" fill="${color}">${title}</text>`;
  s += `<ellipse cx="38" cy="${h / 2 + 8}" rx="30" ry="${(A.length * 34 + 20) / 2}" fill="var(--accbg)" stroke="var(--acc)"/><ellipse cx="152" cy="${h / 2 + 8}" rx="30" ry="${(B.length * 34 + 20) / 2}" fill="var(--okbg)" stroke="var(--ok)"/>`;
  for (const [i, j] of pairs) s += `<line x1="54" y1="${yA(i) + 4}" x2="136" y2="${yB(j) + 4}" stroke="${color}" stroke-width="1.8"/><polygon points="136,${yB(j) + 4} 128,${yB(j) - 1 + (yA(i) < yB(j) ? 0 : 5)} 128,${yB(j) + 9 - (yA(i) < yB(j) ? 5 : 0)}" fill="${color}"/>`;
  A.forEach((t, i) => (s += `<circle cx="38" cy="${yA(i) + 4}" r="3.5" fill="var(--acc)"/><text x="28" y="${yA(i) + 8}" text-anchor="end" font-size="12" fill="currentColor">${t}</text>`));
  B.forEach((t, j) => (s += `<circle cx="152" cy="${yB(j) + 4}" r="3.5" fill="var(--ok)"/><text x="162" y="${yB(j) + 8}" font-size="12" fill="currentColor">${t}</text>`));
  return s + "</svg>";
}

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Une fonction \(f\) envoie chaque élément \(x\) d'un ensemble de départ vers un élément \(f(x)\) d'un ensemble d'arrivée. Ce cours répond à deux questions : <b>(1)</b> « <i>où vont des parties entières d'ensembles</i> ? » (images, images réciproques) ; <b>(2)</b> « <i>la fonction est-elle sans doublon (injective) ? atteint-elle tout (surjective) ?</i> ». Une fonction qui fait les deux est une <b>bijection</b> : on peut alors la « défaire » (c'est le cours suivant).</div>

<h3>1. Antécédents</h3>
<div class="def"><span class="bt">Définition · Antécédent</span>Soit \(f:E\to F\) (de l'ensemble de départ \(E\) vers l'ensemble d'arrivée \(F\)) et \(y\in F\). Un <b>antécédent</b> de \(y\) est un \(x\in E\) tel que \(f(x)=y\). On ne dit pas « l'antécédent » : \(y\) peut en avoir <b>plusieurs, un seul, ou aucun</b>.</div>
<div class="ex"><span class="bt">Exemple · \(f(x)=x^2\) de \(\mathbb{R}\) dans \(\mathbb{R}\)</span>L'antécédent de 4 : \(x^2=4\), donc \(2\) <b>et</b> \(-2\) (deux antécédents). Celui de 0 : seulement \(0\). Celui de \(-1\) : <b>aucun</b>, car un carré n'est jamais négatif.</div>
<div class="retenir"><span class="bt">Méthode</span>Pour trouver les antécédents de \(y\), on <b>résout l'équation \(f(x)=y\)</b> d'inconnue \(x\). Le nombre de solutions est le nombre d'antécédents. Sur le graphe : on trace la droite horizontale à la hauteur \(y\) et on compte combien de fois elle coupe la courbe.</div>

<h3>2. Image directe et image réciproque d'une partie</h3>
<div class="def"><span class="bt">Définition · Image directe</span>Si \(A\subset E\), l'<b>image directe</b> de \(A\) est l'ensemble de toutes les images des éléments de \(A\) :
\[f(A)=\{f(x)\ :\ x\in A\}=\{y\in F\ :\ \exists x\in A,\ f(x)=y\}.\]
<i>En clair :</i> « je prends toutes les valeurs de \(x\) de \(A\), je regarde ce que \(f\) en fait ».</div>
<div class="def"><span class="bt">Définition · Image réciproque</span>Si \(B\subset F\), l'<b>image réciproque</b> de \(B\) est l'ensemble de tous les \(x\) dont l'image tombe dans \(B\) :
\[f^{-1}(B)=\{x\in E\ :\ f(x)\in B\}.\]
<i>En clair :</i> « je cherche tous les \(x\) qui atterrissent dans \(B\) ».</div>
<div class="warn"><span class="bt">Attention · \(f^{-1}(B)\) n'est pas la fonction réciproque</span>La notation \(f^{-1}(B)\) <b>existe toujours</b>, même si \(f\) n'est pas bijective : c'est juste un ensemble de \(x\). La <b>fonction réciproque</b> \(f^{-1}\) (cours suivant) n'existe, elle, que si \(f\) est bijective. Ne confonds pas les deux, même si la notation est la même.</div>
<div class="note"><span class="bt">Notation</span>\(f(A)\) est une partie de \(F\) (des valeurs de \(y\)) ; \(f^{-1}(B)\) est une partie de \(E\) (des valeurs de \(x\)). Pour un seul point, \(f^{-1}(\{y\})\) est l'<b>ensemble de ses antécédents</b> (qui peut être vide).</div>

<h4>Un exemple suivi : \(f(x)=x^2-5x+6=(x-2)(x-3)\)</h4>
<p>On l'écrit sous forme canonique : \(f(x)=\left(x-\frac52\right)^2-\frac14\). C'est une parabole tournée vers le haut, de <b>sommet</b> \(\left(\frac52,-\frac14\right)\), qui coupe l'axe des \(x\) en 2 et en 3.</p>
${plot({
  id: 1, w: 560, h: 300, max: 560, x: [-0.5, 5.5], y: [-1.5, 8], ticks: { x: [1, 2, 3, 4, 5], y: [0, 2, 4, 6] }, label: "x au carre moins 5x plus 6",
  curves: [{ f: (x) => x * x - 5 * x + 6, color: "acc" }],
  lines: [{ x1: 1, y1: -1.5, x2: 1, y2: 2, color: "ok", dash: "4 4" }, { x1: 3, y1: -1.5, x2: 3, y2: 0, color: "ok", dash: "4 4" }, { x1: -0.5, y1: -0.25, x2: 2.5, y2: -0.25, color: "ko", dash: "4 4" }, { x1: -0.5, y1: 2, x2: 1, y2: 2, color: "ko", dash: "4 4" }],
  points: [{ x: 2.5, y: -0.25, label: "sommet (5/2 ; −1/4)", color: "ko", dx: 8, dy: 18 }, { x: 1, y: 2, label: "f(1)=2", color: "ok", dx: -52, dy: -6 }],
  texts: [{ x: 0.1, y: 5.6, t: "f([1,3]) = [−1/4 ; 2]", color: "ko", bold: true }, { x: 3.6, y: 7.2, t: "f(x)=x²−5x+6", color: "acc" }],
  caption: "On lit l'image directe sur l'axe vertical. Sur \\([1,3]\\) la courbe descend de \\(f(1)=2\\) jusqu'au sommet \\(-\\frac14\\) (en \\(x=\\frac52\\)), puis remonte jusqu'à \\(f(3)=0\\) : l'image est \\([-\\frac14,\\,2]\\). Le <b>minimum</b> est au sommet, pas aux bornes !",
})}
<div class="ex"><span class="bt">Les 9 questions types sur cette fonction</span>
<ol>
<li><b>Injective ?</b> Non : \(f(2)=f(3)=0\) (deux antécédents de 0). Plus généralement \(f(x)=f(5-x)\) (la parabole est symétrique par rapport à \(x=\frac52\)).</li>
<li><b>Surjective de \(\mathbb{R}\) dans \(\mathbb{R}\) ?</b> Non : \(f(x)\ge-\frac14\) pour tout \(x\), donc \(-1\) n'a aucun antécédent. L'image de \(\mathbb{R}\) est \([-\frac14,+\infty[\).</li>
<li><b>\(f([1,3])\) :</b> \([-\frac14,\,2]\) (voir figure).</li>
<li><b>\(f([0,+\infty[)\) :</b> \(f(0)=6\), le sommet est atteint : \([-\frac14,+\infty[\).</li>
<li><b>\(f([1,4])\) :</b> \(f(1)=2\), \(f(4)=2\), sommet \(-\frac14\) : \([-\frac14,\,2]\).</li>
<li><b>\(f^{-1}([0,+\infty[)\) :</b> \(f(x)\ge0\iff(x-2)(x-3)\ge0\iff x\le2\) ou \(x\ge3\) : \(]-\infty,2]\cup[3,+\infty[\).</li>
<li><b>\(f^{-1}([-1,+\infty[)\) :</b> \(f(x)\ge-1\) est toujours vrai (\(f\ge-\frac14\)) : tout \(\mathbb{R}\).</li>
<li><b>\(f^{-1}(\{5\})\) :</b> \(x^2-5x+6=5\iff x^2-5x+1=0\), \(\Delta=21\) : \(\left\{\frac{5-\sqrt{21}}2,\frac{5+\sqrt{21}}2\right\}\).</li>
<li><b>\(f^{-1}([1,2])\) :</b> \(1\le f(x)\le2\). \(f(x)\le2\iff x^2-5x+4\le0\iff1\le x\le4\) ; \(f(x)\ge1\iff x^2-5x+5\ge0\iff x\le\frac{5-\sqrt5}2\) ou \(x\ge\frac{5+\sqrt5}2\). Intersection : \(\left[1,\frac{5-\sqrt5}2\right]\cup\left[\frac{5+\sqrt5}2,4\right]\).</li>
</ol></div>
<div class="retenir"><span class="bt">À retenir pour une fonction réelle</span>(1) Écris la forme canonique pour repérer le <b>sommet</b>. (2) Pour une image directe \(f([a,b])\), compare les <b>valeurs aux bornes ET au sommet</b> s'il est dans \([a,b]\). (3) Pour une image réciproque, <b>résous l'inéquation</b> \(f(x)\in B\).</div>

<h3>3. Injection et surjection</h3>
<div class="def"><span class="bt">Définition · Injective</span>\(f:E\to F\) est <b>injective</b> si deux éléments différents ont toujours deux images différentes. Autrement dit :
\[\forall x,x'\in E,\quad f(x)=f(x')\ \Rightarrow\ x=x'.\]
<i>En clair :</i> « pas de doublon à l'arrivée » : chaque \(y\) a <b>au plus un</b> antécédent.</div>
<div class="def"><span class="bt">Définition · Surjective</span>\(f:E\to F\) est <b>surjective</b> si tout élément de l'arrivée est atteint :
\[\forall y\in F,\ \exists x\in E,\quad f(x)=y.\]
<i>En clair :</i> « on remplit tout l'arrivée » : chaque \(y\) a <b>au moins un</b> antécédent. De façon équivalente, \(f(E)=F\).</div>
<div class="def"><span class="bt">Définition · Bijective</span>\(f\) est <b>bijective</b> si elle est <b>à la fois injective et surjective</b> : chaque \(y\) a <b>exactement un</b> antécédent.</div>
<figure>
<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">
${arrows("Injective, pas surjective", ["a", "b", "c"], ["1", "2", "3", "4"], [[0, 0], [1, 1], [2, 3]])}
${arrows("Surjective, pas injective", ["a", "b", "c", "d"], ["1", "2", "3"], [[0, 0], [1, 0], [2, 1], [3, 2]])}
${arrows("Bijective", ["a", "b", "c"], ["1", "2", "3"], [[0, 1], [1, 2], [2, 0]], "var(--ok)")}
${arrows("Ni l'une ni l'autre", ["a", "b", "c"], ["1", "2", "3"], [[0, 0], [1, 0], [2, 1]], "var(--ko,#c0392b)")}
</div>
<figcaption class="small muted">Injective : <b>jamais deux flèches</b> vers le même point. Surjective : <b>tout point d'arrivée</b> reçoit au moins une flèche.</figcaption>
</figure>

<h4>Comment démontrer</h4>
<table class="tbl">
<tr><th>Propriété</th><th>Pour la démontrer</th><th>Pour la réfuter</th></tr>
<tr><td>Injective</td><td>Supposer \(f(x)=f(x')\), en déduire \(x=x'\)</td><td>Trouver <b>deux</b> \(x\ne x'\) avec même image (un contre-exemple)</td></tr>
<tr><td>Surjective</td><td>Fixer \(y\), <b>résoudre</b> \(f(x)=y\) et montrer qu'une solution existe dans \(E\)</td><td>Trouver un \(y\) <b>sans antécédent</b></td></tr>
</table>
<div class="ex"><span class="bt">Exemple · \(f(x)=3x-2\) de \(\mathbb{R}\) dans \(\mathbb{R}\)</span>
<b>Injective :</b> si \(3x-2=3x'-2\), alors \(3x=3x'\), donc \(x=x'\). <b>Surjective :</b> pour \(y\) donné, \(3x-2=y\iff x=\frac{y+2}3\), qui existe toujours dans \(\mathbb{R}\). Donc \(f\) est <b>bijective</b>.</div>
<div class="ex"><span class="bt">Exemple · \(f(x)=x^2\) de \(\mathbb{R}\) dans \(\mathbb{R}\)</span>
<b>Pas injective :</b> \(f(-2)=f(2)=4\). <b>Pas surjective :</b> \(-1\) n'a pas d'antécédent. Mais si on <b>change les ensembles</b>, tout change : \(x\mapsto x^2\) de \(\mathbb{R}^+\) dans \(\mathbb{R}^+\) est <b>bijective</b>.</div>
<div class="warn"><span class="bt">Attention · l'ensemble de départ et d'arrivée font partie de la fonction</span>Dire « \(x^2\) est surjective » n'a pas de sens sans préciser les ensembles. Pour rendre une fonction surjective, on <b>restreint l'arrivée à son image</b> ; pour la rendre injective, on <b>restreint le départ</b> à une zone où elle est strictement monotone.</div>

<h4>Les tests visuels sur le graphe</h4>
${plot({
  id: 2, w: 560, h: 310, max: 560, x: [-2.6, 2.8], y: [-3.2, 6], ticks: { x: [-2, -1, 1, 2], y: [-2, 2, 5] }, label: "x au cube moins 3x",
  curves: [{ f: (x) => x ** 3 - 3 * x, color: "acc" }],
  lines: [{ x1: -2.6, y1: 0, x2: 2.8, y2: 0, color: "ok", dash: "5 4", w: 1.8 }, { x1: -2.6, y1: 2, x2: 2.8, y2: 2, color: "amber", dash: "5 4", w: 1.8 }, { x1: -2.6, y1: 5, x2: 2.8, y2: 5, color: "ko", dash: "5 4", w: 1.8 }],
  points: [{ x: -Math.sqrt(3), y: 0, color: "ok" }, { x: 0, y: 0, color: "ok" }, { x: Math.sqrt(3), y: 0, color: "ok" }, { x: -1, y: 2, color: "amber" }, { x: 2, y: 2, color: "amber" }, { x: 2.1038, y: 5, color: "ko" }],
  texts: [{ x: -2.5, y: 0.55, t: "y=0 : 3 antécédents", color: "ok", bold: true }, { x: -2.5, y: 2.55, t: "y=2 : 2 antécédents (−1 et 2)", color: "amber", bold: true }, { x: -2.5, y: 5.55, t: "y=5 : 1 antécédent", color: "ko", bold: true }],
  caption: "Pour \\(f(x)=x^3-3x\\) : <b>test de la droite horizontale</b>. Si une horizontale coupe la courbe plus d'une fois, \\(f\\) n'est pas injective ; si certaines horizontales ne la coupent jamais, \\(f\\) n'est pas surjective. Ici, \\(f\\) est surjective de \\(\\mathbb{R}\\) dans \\(\\mathbb{R}\\) mais pas injective.",
})}
<div class="note"><span class="bt">Pour \(f(x)=x^3-3x\)</span>\(y=2\) : \(x^3-3x-2=(x+1)^2(x-2)=0\) : les solutions sont \(-1\) (double) et \(2\) : <b>2 antécédents</b>. \(y=0\) : \(x(x^2-3)=0\) : \(0,\pm\sqrt3\) : 3. \(y=5\) : un seul antécédent (\(\approx2{,}10\)), car 5 dépasse le maximum local \(f(-1)=2\).</div>

<h3>4. Bijection</h3>
<div class="thm"><span class="bt">Théorème · Une fonction réelle strictement monotone est injective</span>Si \(f\) est <b>strictement croissante</b> (ou strictement décroissante) sur un intervalle \(I\), alors elle est <b>injective</b> sur \(I\) : deux \(x\) distincts ont deux images distinctes. Si de plus elle est <b>continue</b>, elle est une <b>bijection de \(I\) sur son image \(f(I)\)</b>, qui est aussi un intervalle.</div>
<div class="retenir"><span class="bt">Méthode · montrer qu'une fonction est bijective</span>
<ol class="steps">
<li>Calculer \(f'\) et montrer qu'elle est <b>de signe constant</b> (strictement positive ou strictement négative) sur l'intervalle : \(f\) est strictement monotone.</li>
<li>Calculer les <b>limites aux bornes</b> (ou les valeurs aux extrémités) pour trouver l'<b>image</b> \(f(I)\).</li>
<li>Conclure : \(f\) est une bijection de \(I\) sur \(f(I)\).</li>
</ol></div>
<div class="ex"><span class="bt">Exemple · \(f(x)=x^3+x^2+x+1\) est bijective de \(\mathbb{R}\) dans \(\mathbb{R}\)</span>\(f'(x)=3x^2+2x+1\) a pour discriminant \(\Delta=4-12=-8<0\) : elle est toujours du signe de son coefficient dominant, donc \(f'>0\). \(f\) est strictement croissante et continue. Limites : \(f(x)\to-\infty\) en \(-\infty\) et \(+\infty\) en \(+\infty\). Donc \(f(\mathbb{R})=\mathbb{R}\) : <b>bijective</b>.</div>
<div class="ex"><span class="bt">Exemple · trouver un domaine qui rend bijective \(f(x)=x^2+4x\)</span>\(f(x)=(x+2)^2-4\), sommet en \(x=-2\). \(f\) est strictement croissante sur \([-2,+\infty[\) : c'est le plus grand intervalle contenant 0 sur lequel elle l'est. Image : \(f([-2,+\infty[)=[-4,+\infty[\). Donc \(f:[-2,+\infty[\to[-4,+\infty[\) est une <b>bijection</b>.</div>

<h4>Composée et bijection</h4>
<div class="thm"><span class="bt">Théorème · Composée</span>Si \(g\circ f\) est <b>injective</b>, alors \(f\) est <b>injective</b>. Si \(g\circ f\) est <b>surjective</b>, alors \(g\) est <b>surjective</b>. Si \(g\circ f\) est bijective, on sait donc que \(f\) est injective et \(g\) surjective.</div>
<div class="ex"><span class="bt">Pourquoi ?</span>Si \(f(x)=f(x')\), alors \(g(f(x))=g(f(x'))\), donc \(x=x'\) (par injectivité de \(g\circ f\)) : \(f\) est injective. Et si tout \(z\) est de la forme \(g(f(x))\), alors tout \(z\) est de la forme \(g(\text{quelque chose})\) : \(g\) est surjective.</div>

<h4>Comparer les cardinaux (ensembles finis)</h4>
<div class="def"><span class="bt">Définition · Cardinal</span>Le <b>cardinal</b> \(|E|\) d'un ensemble fini est son nombre d'éléments.</div>
<ul>
<li>Si \(f:E\to F\) est <b>injective</b>, alors \(|E|\le|F|\) (chaque élément de \(E\) a sa propre place à l'arrivée).</li>
<li>Si \(f\) est <b>surjective</b>, alors \(|E|\ge|F|\) (au moins autant de départs que d'arrivées).</li>
<li>Si \(f\) est <b>bijective</b>, alors \(|E|=|F|\). Si \(|E|=|F|\) (finis), injective \(\iff\) surjective \(\iff\) bijective.</li>
</ul>

<h3>5. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Ce qu'il faut savoir par cœur</span>
<ul class="sum">
<li>Antécédents de \(y\) : on résout \(f(x)=y\) (0, 1 ou plusieurs solutions).</li>
<li>\(f(A)=\{f(x):x\in A\}\) (des \(y\)) ; \(f^{-1}(B)=\{x:f(x)\in B\}\) (des \(x\)) ; ne pas confondre avec la fonction réciproque.</li>
<li>Injective : \(f(x)=f(x')\Rightarrow x=x'\) (au plus 1 antécédent). Surjective : tout \(y\) a un antécédent. Bijective : exactement 1.</li>
<li>Pour réfuter une injection : deux antécédents. Pour réfuter une surjection : un \(y\) sans antécédent.</li>
<li>Strictement monotone + continue sur un intervalle \(\Rightarrow\) bijection sur son image.</li>
<li>Image d'un intervalle par une parabole : regarder les bornes <b>et le sommet</b>.</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Que signifie « \\(x\\) est un antécédent de \\(y\\) par \\(f\\) » ?", c: ["\\(f(y)=x\\)", "\\(f(x)=y\\)", "\\(x=y\\)", "\\(f'(x)=y\\)"], r: 1, e: "Un antécédent de \\(y\\) est un \\(x\\) <b>qui a pour image</b> \\(y\\) : \\(f(x)=y\\). Pour les trouver, on résout cette équation en \\(x\\)." },
  { id: "q2", q: "\\(f(x)=x^2\\) de \\(\\mathbb{R}\\) dans \\(\\mathbb{R}\\). Que peut-on dire ?", c: ["injective et surjective", "injective mais pas surjective", "ni injective ni surjective", "surjective mais pas injective"], r: 2, e: "Pas injective (\\(f(-2)=f(2)\\)) et pas surjective (\\(-1\\) n'a pas d'antécédent)." },
  { id: "q3", q: "Comment réfute-t-on l'injectivité de \\(f\\) ?", c: ["en trouvant un \\(y\\) sans antécédent", "en trouvant deux \\(x\\) différents ayant la même image", "en calculant la dérivée", "en trouvant un \\(x\\) sans image"], r: 1, e: "Injective : « pas de doublon ». Un contre-exemple est donc deux valeurs \\(x\\ne x'\\) avec \\(f(x)=f(x')\\). L'option A réfute la surjectivité." },
  { id: "q4", q: "Comment réfute-t-on la surjectivité de \\(f:E\\to F\\) ?", c: ["en trouvant deux \\(x\\) de même image", "en trouvant un \\(y\\in F\\) qui n'a aucun antécédent", "en montrant que \\(f\\) est décroissante", "en trouvant un \\(x\\) avec plusieurs images"], r: 1, e: "Surjective : « tout \\(y\\) est atteint ». Il suffit d'un \\(y\\) non atteint. Un \\(x\\) avec plusieurs images est impossible pour une fonction." },
  { id: "q5", q: "Pour \\(f(x)=|x|\\) sur \\(\\mathbb{R}\\), que vaut \\(f([-2,1])\\) ?", c: ["\\([-2,1]\\)", "\\([0,2]\\)", "\\([1,2]\\)", "\\([0,1]\\)"], r: 1, e: "\\(|x|\\) vaut 0 en \\(x=0\\) (qui est dans l'intervalle) et au plus \\(|-2|=2\\). L'image est \\([0,2]\\)." },
  { id: "q6", q: "Pour \\(f(x)=|x|\\), que vaut \\(f^{-1}(\\{-1\\})\\) ?", c: ["\\(\\{-1\\}\\)", "\\(\\{1\\}\\)", "\\(\\{-1,1\\}\\)", "l'ensemble vide"], r: 3, e: "On cherche les \\(x\\) avec \\(|x|=-1\\) : impossible, une valeur absolue est positive ou nulle. L'image réciproque est vide : \\(\\varnothing\\)." },
  { id: "q7", q: "Combien d'antécédents a \\(y=5\\) par \\(f(x)=x^3-3x\\) ?", c: ["0", "1", "2", "3"], r: 1, e: "Le maximum local est \\(f(-1)=2\\), le minimum local \\(f(1)=-2\\). Comme 5 dépasse 2, l'horizontale \\(y=5\\) ne coupe la courbe qu'une fois (à droite)." },
  { id: "q8", q: "La définition « \\(f(x)=f(x')\\Rightarrow x=x'\\) » est celle de…", c: ["la surjectivité", "l'injectivité", "la bijectivité", "la continuité"], r: 1, e: "C'est l'injectivité : deux éléments qui ont la même image sont forcément égaux." },
  { id: "q9", q: "Qu'est-ce qu'une fonction bijective ?", c: ["une fonction continue", "une fonction injective ET surjective : chaque \\(y\\) a exactement un antécédent", "une fonction croissante", "une fonction dérivable"], r: 1, e: "Bijective = injective (au plus un antécédent) + surjective (au moins un) = exactement un." },
  { id: "q10", q: "\\(f\\) est dérivable sur un intervalle \\(I\\) avec \\(f'>0\\) sur \\(I\\). Que peut-on conclure ?", c: ["\\(f\\) est injective sur \\(I\\)", "\\(f\\) est surjective sur \\(I\\)", "\\(f\\) est paire", "\\(f\\) est constante"], r: 0, e: "\\(f'>0\\) donne \\(f\\) strictement croissante, donc injective. Elle est surjective <b>sur son image</b> (si on prend l'image comme arrivée), pas forcément sur \\(\\mathbb{R}\\)." },
  { id: "q11", q: "Quelle est la plus grande plage contenant 0 où \\(f(x)=x^2+4x\\) est strictement monotone ?", c: ["\\(\\mathbb{R}\\)", "\\([-2,+\\infty[\\)", "\\([0,+\\infty[\\) uniquement", "\\(]-\\infty,-2]\\)"], r: 1, e: "\\(f(x)=(x+2)^2-4\\) a son sommet en \\(x=-2\\). Elle croît sur \\([-2,+\\infty[\\), qui contient 0 (et c'est le plus grand tel intervalle)." },
  { id: "q12", q: "Si \\(g\\circ f\\) est injective, que sait-on ?", c: ["\\(g\\) est injective", "\\(f\\) est injective", "\\(f\\) est surjective", "\\(g\\) est surjective"], r: 1, e: "Si \\(f(x)=f(x')\\), alors \\(g(f(x))=g(f(x'))\\) donc \\(x=x'\\) : c'est \\(f\\) qui est injective. (La surjectivité de \\(g\\circ f\\) donne celle de \\(g\\).)" },
  { id: "q13", q: "Pour deux ensembles finis \\(E,F\\) et \\(f:E\\to F\\) injective, on a…", c: ["\\(|E|\\ge|F|\\)", "\\(|E|\\le|F|\\)", "\\(|E|=|F|\\)", "aucune relation"], r: 1, e: "Chaque élément de \\(E\\) a une image distincte dans \\(F\\) : il faut au moins autant de places à l'arrivée. \\(|E|\\le|F|\\)." },
  { id: "q14", q: "Que vaut \\(f^{-1}([0,+\\infty[)\\) pour \\(f(x)=x^2-5x+6\\) ?", c: ["\\([2,3]\\)", "\\(]-\\infty,2]\\cup[3,+\\infty[\\)", "\\(]2,3[\\)", "\\(\\mathbb{R}\\)"], r: 1, e: "On résout \\((x-2)(x-3)\\ge0\\) : un trinôme à coefficient dominant positif est \\(\\ge0\\) à l'extérieur des racines." },
  { id: "q15", q: "Pourquoi \\(f(x)=\\dfrac{2x+1}{x-1}\\) (sur \\(\\mathbb{R}\\setminus\\{1\\}\\)) n'est-elle pas surjective sur \\(\\mathbb{R}\\) ?", c: ["parce qu'elle n'est pas continue", "parce que \\(y=2\\) n'a pas d'antécédent : \\(\\frac{2x+1}{x-1}=2\\) donne \\(1=-2\\), impossible", "parce qu'elle est décroissante", "elle est surjective"], r: 1, e: "\\(2x+1=2(x-1)\\) donne \\(1=-2\\) : impossible. La valeur 2 est la limite en \\(\\pm\\infty\\) mais n'est jamais atteinte. L'image est \\(\\mathbb{R}\\setminus\\{2\\}\\)." },
], qcm));

const exemple = {
  titre: "Étudier \\(f(x)=x^2-2x\\) : images et images réciproques",
  enonce: r`<p>Soit \(f:\mathbb{R}\to\mathbb{R}\), \(f(x)=x^2-2x\). (1) \(f\) est-elle injective ? surjective ? (2) Déterminer \(f([0,3])\). (3) Déterminer \(f^{-1}([0,3])\).</p>`,
  corrige: r`
<p><b>Étape 0 : forme canonique.</b> \(f(x)=(x-1)^2-1\) : parabole de sommet \((1,-1)\), tournée vers le haut. C'est <b>l'outil qui résout tout</b>.</p>
<p><b>Étape 1 : injective ? surjective ?</b> \(f(0)=0=f(2)\) : deux \(x\) différents, même image. <b>Pas injective.</b> Et \(f(x)\ge-1\) pour tout \(x\) : le réel \(-2\) n'a pas d'antécédent. <b>Pas surjective</b> sur \(\mathbb{R}\).</p>
<p><b>Étape 2 : \(f([0,3])\).</b> Le sommet \(x=1\) est dans \([0,3]\) : minimum \(-1\). Aux bornes : \(f(0)=0\) et \(f(3)=9-6=3\). Le maximum est 3. Comme \(f\) est continue, \(f([0,3])=[-1,3]\).</p>
<p><b>Étape 3 : \(f^{-1}([0,3])\).</b> On résout \(0\le(x-1)^2-1\le3\), soit \(1\le(x-1)^2\le4\), soit \(1\le|x-1|\le2\).<br>
\(|x-1|\ge1\) : \(x\le0\) ou \(x\ge2\). \(|x-1|\le2\) : \(-1\le x\le3\). Intersection : \([-1,0]\cup[2,3]\).<br>
<b>Vérification :</b> \(f(-1)=3\), \(f(0)=0\), \(f(2)=0\), \(f(3)=3\) : les bords tombent bien sur 0 ou 3.</p>
<p><b>À retenir :</b> forme canonique d'abord ; pour une image, bornes <b>et</b> sommet ; pour une image réciproque, une inéquation.</p>`,
};

const exos = [
  { id: "e1", titre: "Injective, surjective, bijective ?", enonce: r`<p>Pour chaque fonction de \(\mathbb{R}\) dans \(\mathbb{R}\), dire si elle est injective, surjective, bijective (justifier) : (a) \(f(x)=3x-2\) ; (b) \(f(x)=x^2\) ; (c) \(f(x)=e^x\) ; (d) \(f(x)=x^3\) ; (e) \(f(x)=\sin x\).</p>`, indice: "Injective : cherche deux antécédents. Surjective : cherche une valeur non atteinte (regarde l'image).", corrige: r`<ol type="a">
<li>\(3x-2\) : bijective (\(x=\frac{y+2}3\) est l'unique antécédent de \(y\)).</li>
<li>\(x^2\) : ni l'une ni l'autre (\(f(2)=f(-2)\) ; \(-1\) non atteint).</li>
<li>\(e^x\) : injective (strictement croissante) mais <b>pas surjective</b> (\(e^x>0\), donc \(0\) et les négatifs ne sont jamais atteints).</li>
<li>\(x^3\) : bijective (strictement croissante, limites \(\mp\infty\) ; \(x=\sqrt[3]y\)).</li>
<li>\(\sin x\) : ni l'une ni l'autre (\(\sin0=\sin\pi\) ; \(2\) n'est pas atteint).</li></ol>` },
  { id: "e2", titre: "Images et images réciproques d'une parabole", enonce: r`<p>Soit \(f(x)=x^2-4x+3=(x-1)(x-3)\). Déterminer \(f([0,3])\), \(f^{-1}(\{3\})\), \(f^{-1}([-1,0])\). \(f\) est-elle injective sur \([2,+\infty[\) ?</p>`, indice: r`Forme canonique : \(f(x)=(x-2)^2-1\), sommet \((2,-1)\).`, corrige: r`<p>\(f(x)=(x-2)^2-1\), sommet \((2,-1)\).</p>
<p><b>\(f([0,3])\)</b> : sommet dans \([0,3]\) : min \(-1\) ; \(f(0)=3\), \(f(3)=0\) : max 3. Image : \([-1,3]\).</p>
<p><b>\(f^{-1}(\{3\})\)</b> : \(x^2-4x+3=3\iff x(x-4)=0\) : \(\{0,4\}\).</p>
<p><b>\(f^{-1}([-1,0])\)</b> : \(-1\le f(x)\) est toujours vrai ; \(f(x)\le0\iff(x-1)(x-3)\le0\iff1\le x\le3\). Résultat : \([1,3]\).</p>
<p>\(f\) est strictement croissante sur \([2,+\infty[\) (après le sommet), donc <b>injective</b> sur cet intervalle.</p>` },
  { id: "e3", titre: "Rendre une fonction bijective", enonce: r`<p>Soit \(f(x)=x^2+4x\). Trouver le plus grand intervalle \(I\) contenant 0 et un intervalle \(J\) tels que \(f:I\to J\) soit bijective.</p>`, indice: "Forme canonique pour repérer le sommet, puis monotonie.", corrige: r`<p>\(f(x)=(x+2)^2-4\). Le sommet est en \(x=-2\) ; \(f\) est strictement croissante sur \([-2,+\infty[\), qui contient 0. C'est le plus grand tel intervalle : \(I=[-2,+\infty[\). Image : \(f(-2)=-4\) et \(f(x)\to+\infty\) : \(J=[-4,+\infty[\). Donc \(f:[-2,+\infty[\to[-4,+\infty[\) est bijective.</p>` },
  { id: "e4", titre: "Images avec une valeur absolue", enonce: r`<p>Soit \(f(x)=|x|\) sur \(\mathbb{R}\). Donner : (a) \(f([-2,1])\) ; (b) \(f^{-1}([1,4])\) ; (c) \(f^{-1}(\{-1\})\).</p>`, indice: r`Dessine la courbe en V. Pour (b) : \(1\le|x|\le4\).`, corrige: r`<ol type="a"><li>\(f([-2,1])=[0,2]\) (le minimum 0 est atteint en \(x=0\), le maximum \(|-2|=2\)).</li>
<li>\(1\le|x|\le4\) : \(x\in[-4,-1]\cup[1,4]\).</li>
<li>\(|x|=-1\) est impossible : \(\varnothing\).</li></ol>` },
  { id: "e5", titre: "Nombre d'antécédents", enonce: r`<p>Soit \(f(x)=x^3-3x\). Combien d'antécédents ont \(y=0\), \(y=2\), \(y=5\) ? (Indice : étudie les variations de \(f\).)</p>`, indice: r`\(f'(x)=3x^2-3\) s'annule en \(\pm1\). Calcule \(f(-1)\) et \(f(1)\), puis compare avec \(y\).`, corrige: r`<p>\(f'(x)=3(x-1)(x+1)\) : \(f\) croît sur \(]-\infty,-1]\), décroît sur \([-1,1]\), croît sur \([1,+\infty[\). Maximum local \(f(-1)=2\), minimum local \(f(1)=-2\).</p>
<p>\(y=0\) : \(x(x^2-3)=0\) : \(0,\pm\sqrt3\) : <b>3</b> antécédents. \(y=2\) : \(x^3-3x-2=(x+1)^2(x-2)=0\) : \(-1\) et \(2\) : <b>2</b>. \(y=5\) : \(5>2\), un seul croisement à droite : <b>1</b>.</p>` },
  { id: "e6", titre: "Surjectivité d'une fonction homographique", enonce: r`<p>Soit \(f:\mathbb{R}\setminus\{1\}\to\mathbb{R}\), \(f(x)=\dfrac{2x+1}{x-1}\). (1) \(f\) est-elle surjective ? (2) Quelle est son image ? (3) Est-elle injective ?</p>`, indice: r`Résous \(f(x)=y\) en \(x\) et regarde pour quels \(y\) il y a une solution.`, corrige: r`<p>\(\dfrac{2x+1}{x-1}=y\iff 2x+1=yx-y\iff x(2-y)=-y-1\iff x=\dfrac{-y-1}{2-y}=\dfrac{y+1}{y-2}\) (si \(y\ne2\)).</p>
<p>(1)(2) Si \(y=2\) : \(2x+1=2x-2\), impossible : <b>2 n'a pas d'antécédent</b>. \(f\) n'est pas surjective sur \(\mathbb{R}\) ; son image est \(\mathbb{R}\setminus\{2\}\). (Pour \(y\ne2\), \(x=\frac{y+1}{y-2}\) existe et est différent de 1 : il convient.)</p>
<p>(3) Pour \(y\ne2\), il y a <b>un seul</b> antécédent \(x=\frac{y+1}{y-2}\) : \(f\) est injective. Donc \(f:\mathbb{R}\setminus\{1\}\to\mathbb{R}\setminus\{2\}\) est bijective.</p>` },
  { id: "e7", titre: "Composée de bijections", enonce: r`<p>Soient \(f:A\to B\), \(g:B\to C\), \(h:C\to D\). On suppose que \(g\circ f\) et \(h\circ g\) sont bijectives. Montrer que \(g\) est bijective.</p>`, indice: r`Utilise : \(g\circ f\) surjective \(\Rightarrow\) \(g\) surjective ; \(h\circ g\) injective \(\Rightarrow\) \(g\) injective.`, corrige: r`<p><b>\(g\) surjective</b> : \(g\circ f\) est bijective donc surjective, donc \(g\) est surjective (tout \(z\in C\) s'écrit \(g(f(x))\), donc est une image par \(g\)).</p>
<p><b>\(g\) injective</b> : \(h\circ g\) est bijective donc injective, donc \(g\) est injective (si \(g(b)=g(b')\), alors \(h(g(b))=h(g(b'))\), d'où \(b=b'\)).</p>
<p>Injective et surjective : \(g\) est <b>bijective</b>. \(\square\)</p>` },
  { id: "e8", titre: "Une fonction qui n'est pas injective", enonce: r`<p>Soit \(f(x)=\dfrac{1-x^2}{1+x^2}\) sur \(\mathbb{R}\). (1) Donner deux antécédents distincts de 0. (2) Que peut-on dire de l'injectivité ? (3) Montrer que \(f(x)\in\,]-1,1]\) pour tout \(x\).</p>`, indice: r`(3) \(\dfrac{1-x^2}{1+x^2}=\dfrac{2}{1+x^2}-1\).`, corrige: r`<p>(1) \(f(x)=0\iff1-x^2=0\iff x=\pm1\) : deux antécédents. (2) \(f(1)=f(-1)=0\) avec \(1\ne-1\) : <b>pas injective</b> (en fait \(f\) est paire : \(f(x)=f(-x)\)).</p>
<p>(3) \(\dfrac{1-x^2}{1+x^2}=\dfrac{2-(1+x^2)}{1+x^2}=\dfrac2{1+x^2}-1\). Comme \(1+x^2\ge1\), \(0<\dfrac2{1+x^2}\le2\), donc \(-1<f(x)\le1\). L'image est \(]-1,1]\).</p>` },
];

export default {
  id: "calc1-3",
  duree: "environ 50 min de lecture",
  objectifs: [
    "Trouver les antécédents d'un nombre et décrire l'image directe et l'image réciproque d'une partie.",
    "Démontrer ou réfuter qu'une fonction est injective, surjective, bijective.",
    "Calculer l'image d'un intervalle par une parabole (bornes ET sommet) et résoudre une inéquation pour une image réciproque.",
    "Choisir des ensembles de départ et d'arrivée qui rendent une fonction bijective.",
    "Utiliser les résultats sur la composée et la comparaison des cardinaux.",
  ],
  savoirFaire: [
    "Mettre un trinôme sous forme canonique \\((x-\\alpha)^2+\\beta\\) et repérer le sommet.",
    "Résoudre une équation et une inéquation du second degré (signe d'un trinôme).",
    "Connaître la notation d'intervalle (ouvert, fermé) et la valeur absolue (\\(|x|\\le a\\iff -a\\le x\\le a\\)).",
    "Étudier le sens de variation d'une fonction avec sa dérivée (cours 2).",
    "Calculer une limite simple en \\(\\pm\\infty\\).",
  ],
  cours, controles, exemple, exos,
};
