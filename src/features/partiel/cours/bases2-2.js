// Cours « Ensembles » (Math1-bases2, cours 2). Sources (jamais modifiées) : bases2 cm-3, td-2, polycopié chap. 2, feuille 2.
import { plot, rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/bases2-2.js";
import { EXOS } from "../bases2.exos.js";
const r = String.raw;

// Diagramme de Venn à deux ensembles : la zone coloriée dépend de `mode`.
function venn(mode, title) {
  const A = `<circle cx="78" cy="68" r="46"/>`, B = `<circle cx="132" cy="68" r="46"/>`;
  const defs = `<defs><clipPath id="vA${mode}">${A}</clipPath><clipPath id="vB${mode}">${B}</clipPath></defs>`;
  const fill = "rgba(96,165,250,.45)", st = "var(--acc)";
  let shade = "";
  if (mode === "union") shade = `<g fill="${fill}">${A}${B}</g>`;
  if (mode === "inter") shade = `<g clip-path="url(#vA${mode})"><circle cx="132" cy="68" r="46" fill="${fill}"/></g>`;
  if (mode === "diff") shade = `<rect x="0" y="0" width="210" height="136" fill="${fill}" clip-path="url(#vA${mode})"/><circle cx="132" cy="68" r="46" fill="var(--surface2,#161e2e)"/>`;
  if (mode === "sym") shade = `<g fill="${fill}">${A}${B}</g><g clip-path="url(#vA${mode})"><circle cx="132" cy="68" r="46" fill="var(--surface2,#161e2e)"/></g>`;
  if (mode === "comp") shade = `<rect x="4" y="4" width="202" height="128" fill="${fill}" rx="6"/><circle cx="78" cy="68" r="46" fill="var(--surface2,#161e2e)"/>`;
  return `<svg viewBox="0 0 210 150" style="width:100%;max-width:210px" role="img" aria-label="${title}"><rect x="4" y="4" width="202" height="128" rx="6" fill="none" stroke="var(--line)"/>${defs}${shade}<g fill="none" stroke="${st}" stroke-width="1.6">${A}${mode === "comp" ? "" : B}</g><text x="52" y="72" font-size="14" font-weight="700" fill="currentColor">A</text><text x="${mode === "comp" ? 0 : 150}" y="72" font-size="14" font-weight="700" fill="currentColor">${mode === "comp" ? "" : "B"}</text><text x="105" y="146" text-anchor="middle" font-size="12.5" font-weight="700" fill="${st}">${title}</text></svg>`;
}

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Un <b>ensemble</b> est une collection d'objets. Tout se construit dessus : les nombres, les fonctions, les relations. Ce cours te donne le <b>vocabulaire</b> (appartenir, être inclus), les <b>opérations</b> (union, intersection, complémentaire, produit) et les <b>méthodes de preuve</b> pour montrer qu'un ensemble est inclus dans un autre ou égal à un autre. La clé de tout : <b>traduire en logique</b> (\(x\in A\cap B\Leftrightarrow x\in A\) <i>et</i> \(x\in B\)) et utiliser le cours 1.</div>

<h3>1. Qu'est-ce qu'un ensemble ?</h3>
<div class="def"><span class="bt">Définition</span>Un <b>ensemble</b> est une collection d'objets <b>deux à deux distincts</b>, appelés ses <b>éléments</b>. On écrit \(x\in A\) (« \(x\) appartient à \(A\) ») ou \(x\notin A\). Il n'y a ni ordre ni répétition : \(\{1,2,2,3\}=\{3,1,2\}\).</div>
<h4>Deux façons de décrire un ensemble</h4>
<table class="tbl">
<tr><th>Façon</th><th>Principe</th><th>Exemple</th></tr>
<tr><td><b>En extension</b></td><td>on <b>liste</b> les éléments</td><td>\(A=\{1,2,4\}\)</td></tr>
<tr><td><b>En compréhension</b></td><td>on donne une <b>propriété</b> que doivent vérifier les éléments</td><td>\(B=\{n\in\mathbb{N}:\ n\le10\text{ et }n\text{ pair}\}=\{0,2,4,6,8,10\}\)</td></tr>
</table>
<div class="note"><span class="bt">Ensembles de nombres (à connaître)</span>\(\mathbb{N}=\{0,1,2,\dots\}\) ; \(\mathbb{N}^*=\mathbb{N}\setminus\{0\}\) ; \(\mathbb{Z}\) (relatifs) ; \(\mathbb{Q}=\left\{\frac pq:\ p\in\mathbb{Z},\ q\in\mathbb{N}^*\right\}\) ; \(\mathbb{R}\) ; \(\mathbb{C}\). Ils s'emboîtent : \(\mathbb{N}\subseteq\mathbb{Z}\subseteq\mathbb{Q}\subseteq\mathbb{R}\subseteq\mathbb{C}\).</div>
<div class="def"><span class="bt">L'ensemble vide</span>\(\varnothing=\{\}\) est l'ensemble qui n'a <b>aucun</b> élément.</div>
<div class="note"><span class="bt">Pour la culture · paradoxe de Russell</span>« L'ensemble de tous les ensembles » <b>n'existe pas</b>. Sinon \(A=\{x:\ x\notin x\}\) serait un ensemble et on aurait \(A\in A\Leftrightarrow A\notin A\) : contradiction. C'est pourquoi on se place toujours <b>dans un ensemble de référence</b>.</div>

<h3>2. Inclusion, égalité, ensemble des parties</h3>
<div class="def"><span class="bt">Définition · Inclusion</span>\(A\subseteq B\) (« \(A\) est inclus dans \(B\) », « \(A\) est une partie de \(B\) ») signifie que <b>tout élément de \(A\) est dans \(B\)</b> :
\[\forall x,\quad x\in A\ \Rightarrow\ x\in B.\]
Pour tout \(A\) : \(\varnothing\subseteq A\) et \(A\subseteq A\). Transitivité : \(A\subseteq B\) et \(B\subseteq C\) donnent \(A\subseteq C\).</div>
<div class="warn"><span class="bt">Attention · « \(\in\) » ≠ « \(\subseteq\) »</span>\(\in\) relie <b>un élément</b> à <b>un ensemble</b> ; \(\subseteq\) relie <b>deux ensembles</b>. Avec \(E=\{1,2,3\}\) : \(1\in E\) ✓, \(\{1\}\subseteq E\) ✓, mais \(\{1\}\notin E\) et \(1\nsubseteq E\) (1 n'est pas un ensemble).</div>
<div class="def"><span class="bt">Définition · Égalité par double inclusion</span>\(A=B\iff(A\subseteq B\ \text{et}\ B\subseteq A)\), c'est-à-dire \(\forall x,\ x\in A\Leftrightarrow x\in B\).</div>
<div class="def"><span class="bt">Définition · Ensemble des parties</span>\(\mathcal{P}(A)=\{X:\ X\subseteq A\}\) est l'ensemble de <b>tous les sous-ensembles</b> de \(A\). On a toujours \(\varnothing\in\mathcal{P}(A)\) et \(A\in\mathcal{P}(A)\).</div>
<div class="ex"><span class="bt">Exemples</span>
<ul>
<li>\(\mathcal{P}(\{1,2,3\})=\big\{\varnothing,\{1\},\{2\},\{3\},\{1,2\},\{1,3\},\{2,3\},\{1,2,3\}\big\}\) : <b>8</b> éléments. En général, si \(|A|=n\), alors \(|\mathcal{P}(A)|=2^n\) (chaque élément est « dedans » ou « dehors »).</li>
<li>\(\mathcal{P}(\varnothing)=\{\varnothing\}\) a <b>1</b> élément (il n'est pas vide : un tiroir qui contient un sac vide contient quelque chose !). \(\mathcal{P}(\mathcal{P}(\varnothing))=\{\varnothing,\{\varnothing\}\}\) : 2 éléments.</li>
</ul></div>

<h3>3. Les opérations sur les ensembles</h3>
<p>Dans toute la suite, \(A\) et \(B\) sont des parties d'un ensemble de référence \(\Omega\) (« l'univers »).</p>
<table class="tbl">
<tr><th>Opération</th><th>Notation</th><th>Définition (membre à membre)</th><th>Se lit</th></tr>
<tr><td>Union</td><td>\(A\cup B\)</td><td>\(x\in A\ \mathbf{ou}\ x\in B\)</td><td>dans \(A\) <b>ou</b> dans \(B\)</td></tr>
<tr><td>Intersection</td><td>\(A\cap B\)</td><td>\(x\in A\ \mathbf{et}\ x\in B\)</td><td>dans \(A\) <b>et</b> dans \(B\)</td></tr>
<tr><td>Différence</td><td>\(A\setminus B\)</td><td>\(x\in A\ \text{et}\ x\notin B\)</td><td>dans \(A\) <b>mais pas</b> dans \(B\)</td></tr>
<tr><td>Différence symétrique</td><td>\(A\,\Delta\,B\)</td><td>dans l'un des deux <b>seulement</b></td><td>\((A\cup B)\setminus(A\cap B)\)</td></tr>
<tr><td>Complémentaire</td><td>\(\overline A\)</td><td>\(x\in\Omega\ \text{et}\ x\notin A\)</td><td>tout ce qui n'est <b>pas</b> dans \(A\)</td></tr>
</table>
<figure>
<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
${venn("union", "A ∪ B")}${venn("inter", "A ∩ B")}${venn("diff", "A \\ B")}${venn("sym", "A Δ B")}${venn("comp", "complémentaire de A")}
</div>
<figcaption class="small muted">Diagrammes de Venn : la zone colorée est le résultat de l'opération. Le grand rectangle est l'univers \(\Omega\).</figcaption>
</figure>
<div class="ex"><span class="bt">Exemple chiffré</span>\(A=\{1,2,3,4\}\), \(B=\{3,4,5\}\). Alors \(A\cup B=\{1,2,3,4,5\}\) ; \(A\cap B=\{3,4\}\) ; \(A\setminus B=\{1,2\}\) ; \(B\setminus A=\{5\}\) ; \(A\,\Delta\,B=\{1,2,5\}\). Si \(\Omega=\{1,\dots,6\}\), \(\overline A=\{5,6\}\).</div>
<div class="def"><span class="bt">Ensembles disjoints</span>\(A\) et \(B\) sont <b>disjoints</b> si \(A\cap B=\varnothing\) (aucun élément commun).</div>

<h4>Les règles de calcul</h4>
<div class="retenir"><span class="bt">À connaître</span>
<ul class="sum">
<li>\(\cup\) et \(\cap\) sont <b>commutatives</b>, <b>associatives</b>, <b>idempotentes</b> (\(A\cup A=A\)) ; \(A\cup\varnothing=A\) ; \(A\cap\Omega=A\) ; \(A\cap\varnothing=\varnothing\).</li>
<li><b>Distributivité</b> : \(A\cap(B\cup C)=(A\cap B)\cup(A\cap C)\) et \(A\cup(B\cap C)=(A\cup B)\cap(A\cup C)\).</li>
<li><b>Lois de De Morgan</b> : \(\overline{A\cap B}=\overline A\cup\overline B\) et \(\overline{A\cup B}=\overline A\cap\overline B\). Et \(\overline{\overline A}=A\).</li>
<li>\(A\subseteq B\iff A\cap B=A\iff A\cup B=B\iff\overline B\subseteq\overline A\).</li>
</ul></div>
<div class="note"><span class="bt">Le lien avec la logique (le truc à retenir)</span>Union ↔ « ou », intersection ↔ « et », complémentaire ↔ « non », inclusion ↔ « implique », égalité ↔ « équivaut ». Les lois de De Morgan ensemblistes sont celles du cours 1, déguisées.</div>

<h3>4. Le produit cartésien</h3>
<div class="def"><span class="bt">Définition</span>\(A\times B=\{(a,b):\ a\in A,\ b\in B\}\) est l'ensemble des <b>couples</b> dont le premier élément est dans \(A\) et le second dans \(B\). Un couple est <b>ordonné</b> : \((a,b)\ne(b,a)\) si \(a\ne b\). Donc \(A\times B\ne B\times A\) en général. Pour \(k\) ensembles, on obtient des \(k\)-uplets ; \(A\times\dots\times A=A^k\).</div>
<div class="ex"><span class="bt">Exemple</span>\(E=\{1,2\}\), \(F=\{a,b,c\}\) : \(E\times F=\{(1,a),(1,b),(1,c),(2,a),(2,b),(2,c)\}\) : \(2\times3=6\) éléments. En général \(|A\times B|=|A|\cdot|B|\). \(\mathbb{R}\times\mathbb{R}=\mathbb{R}^2\) est le plan ; une couleur RVB est un élément de \(\{0,\dots,255\}^3\).</div>
${plot({
  id: 1, w: 420, h: 250, max: 420, x: [0, 3.4], y: [0, 3.4], ticks: { x: [1, 2], y: [1, 2, 3] }, label: "produit cartesien E fois F",
  curves: [],
  points: [1, 2].flatMap((a) => [1, 2, 3].map((b) => ({ x: a, y: b, color: "acc", label: `(${a},${"abc"[b - 1]})`, dx: 8, dy: -4 }))),
  texts: [{ x: 2.65, y: 0.2, t: "E = {1, 2}", color: "acc", bold: true }, { x: 0.1, y: 3.15, t: "F = {a, b, c}", color: "ok", bold: true }],
  caption: "\\(E\\times F\\) représenté par un <b>quadrillage</b> : \\(E\\) en abscisse, \\(F\\) en ordonnée. Les 6 points sont les 6 couples.",
})}

<h3>5. Comment démontrer sur les ensembles</h3>
<div class="retenir"><span class="bt">Méthode · prouver \(A\subseteq B\)</span>
<ol class="steps">
<li>« Soit \(x\in A\). »</li>
<li>Traduire \(x\in A\) en propriété logique, enchaîner des déductions.</li>
<li>Arriver à « donc \(x\in B\) ». Conclure \(A\subseteq B\).</li>
</ol></div>
<div class="retenir"><span class="bt">Méthode · prouver \(A=B\)</span>Soit par <b>double inclusion</b> (\(A\subseteq B\) puis \(B\subseteq A\)), soit par <b>équivalences</b> : \(x\in A\Leftrightarrow\dots\Leftrightarrow x\in B\) (alors on ne « suppose » pas \(x\in A\) : on part de la phrase \(x\in A\) et on enchaîne des équivalences).</div>
<div class="ex"><span class="bt">Exemple · \(\overline{A\cap B}=\overline A\cup\overline B\) (par équivalences)</span>\(x\in\overline{A\cap B}\iff\neg(x\in A\wedge x\in B)\iff(x\notin A)\vee(x\notin B)\iff x\in\overline A\cup\overline B\). La deuxième équivalence est De Morgan (logique). \(\square\)</div>
<div class="ex"><span class="bt">Exemple · \(A\subseteq B\Rightarrow A\cup C\subseteq B\cup C\) (par éléments)</span>Soit \(x\in A\cup C\). Deux cas : si \(x\in A\), alors \(x\in B\) (car \(A\subseteq B\)), donc \(x\in B\cup C\) ; si \(x\in C\), alors \(x\in B\cup C\). Dans les deux cas \(x\in B\cup C\). \(\square\)</div>
<div class="warn"><span class="bt">Pour réfuter une égalité ou une inclusion</span>Donne un <b>contre-exemple</b> avec de petits ensembles (par exemple \(A=\{1\}\), \(B=\{2\}\), \(C=\{1,2\}\)). Par exemple, \(A\cup B=A\cup C\) n'implique <b>pas</b> \(B=C\) : prendre \(A=\{1,2\}\), \(B=\{1\}\), \(C=\{2\}\).</div>

<h4>Fonctions caractéristiques (un outil de calcul)</h4>
<div class="def"><span class="bt">Définition</span>Pour \(A\subseteq\Omega\), \(\mathbf 1_A(x)=1\) si \(x\in A\) et \(0\) sinon. Alors \(\mathbf 1_{\overline A}=1-\mathbf 1_A\), \(\mathbf 1_{A\cap B}=\mathbf 1_A\cdot\mathbf 1_B\), \(\mathbf 1_{A\cup B}=\mathbf 1_A+\mathbf 1_B-\mathbf 1_A\mathbf 1_B\). Deux ensembles sont <b>égaux si et seulement si</b> leurs fonctions caractéristiques sont égales. Comme \(\mathbf 1_{A\Delta B}=\mathbf 1_A+\mathbf 1_B-2\mathbf 1_A\mathbf 1_B\), on peut prouver des égalités par simple calcul algébrique.</div>

<h3>6. Sous-ensembles de \(\mathbb{R}^2\) : la méthode « dessin »</h3>
<div class="retenir"><span class="bt">À savoir reconnaître</span>
<ul class="sum">
<li>\(\{y\ge ax+b\}\) : demi-plan <b>au-dessus</b> de la droite (bord compris si \(\ge\)).</li>
<li>\(\{x^2+y^2\le r^2\}\) : <b>disque</b> de rayon \(r\). Pour une conique, on <b>complète les carrés</b> : \(x^2+y^2-2x=0\iff(x-1)^2+y^2=1\).</li>
<li>Région entre deux courbes : \(\{(x,y):\ a\le x\le b,\ f_-(x)\le y\le f_+(x)\}\).</li>
</ul></div>
<div class="ex"><span class="bt">Réécrire une région dans l'autre ordre</span>Triangle \(D=\{(x,y):\ 0\le x\le1,\ 0\le y\le x\}\). On dessine : sommets \((0,0)\), \((1,0)\), \((1,1)\) (sous la droite \(y=x\)). En balayant par \(y\) d'abord : \(D=\{(x,y):\ 0\le y\le1,\ y\le x\le1\}\). Même chose pour \(\{1\le i<j\le n\}\) : \(=\{2\le j\le n,\ 1\le i\le j-1\}\) (échange de l'ordre d'une double somme).</div>
${plot({
  id: 2, w: 420, h: 280, max: 420, x: [-0.3, 1.5], y: [-0.3, 1.5], ticks: { x: [0.5, 1], y: [0.5, 1] }, label: "triangle sous la droite y egal x",
  curves: [{ f: (x) => x, color: "acc", from: 0, to: 1 }],
  lines: [{ x1: 1, y1: 0, x2: 1, y2: 1, color: "acc", w: 2.2 }, { x1: 0, y1: 0, x2: 1, y2: 0, color: "acc", w: 2.2 }, { x1: 0.55, y1: 0.55, x2: 1, y2: 0.55, color: "ok", dash: "4 3", w: 1.6 }, { x1: 0.8, y1: 0, x2: 0.8, y2: 0.8, color: "ko", dash: "4 3", w: 1.6 }],
  points: [{ x: 0, y: 0, color: "acc" }, { x: 1, y: 0, color: "acc" }, { x: 1, y: 1, color: "acc" }],
  texts: [{ x: 0.58, y: 0.16, t: "D", color: "acc", bold: true, size: 20 }, { x: 0.5, y: 1.1, t: "y = x", color: "acc" }, { x: 0.55, y: 0.6, t: "← y fixé : x de y à 1", color: "ok", size: 11 }, { x: 0.83, y: 0.3, t: "x fixé : y de 0 à x", color: "ko", size: 11 }],
  caption: "Le triangle \\(D\\) peut être décrit de deux façons : en fixant \\(x\\) (puis \\(0\\le y\\le x\\)) ou en fixant \\(y\\) (puis \\(y\\le x\\le1\\)). <b>Faire le dessin</b> évite les erreurs de bornes.",
})}

<h3>7. Exemple : les mots sur un alphabet</h3>
<div class="def"><span class="bt">Définitions</span>Un <b>alphabet</b> \(A\) est un ensemble fini de <b>lettres</b>. Un <b>mot</b> \(u=u_1u_2\dots u_n\) est une suite finie de lettres ; \(n=|u|\) est sa <b>longueur</b>. Le <b>mot vide</b> \(\varepsilon\) est de longueur 0. \(A^*\) est l'ensemble de tous les mots, \(A^+=A^*\setminus\{\varepsilon\}\). Un <b>langage</b> est une partie de \(A^*\). La <b>concaténation</b> \(u\cdot v\) (longueur \(|u|+|v|\)) met les mots bout à bout. \(v\) est un <b>préfixe</b> de \(u\) si \(u=v\cdot w\) pour un mot \(w\), un <b>suffixe</b> si \(u=w\cdot v\).</div>
<div class="ex"><span class="bt">Exemple</span>Sur \(A=\{0,1\}\) : \(A^*=\{\varepsilon,0,1,00,01,10,11,000,\dots\}\) ; il y a \(2^n\) mots de longueur \(n\). Le mot \(011\) a pour préfixes \(\varepsilon,0,01,011\) et pour suffixes \(\varepsilon,1,11,011\).</div>

<h3>8. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Ce qu'il faut savoir par cœur</span>
<ul class="sum">
<li>\(x\in A\) (élément) ≠ \(A\subseteq B\) (partie). \(\varnothing\subseteq A\), \(A\subseteq A\). \(|\mathcal{P}(A)|=2^{|A|}\).</li>
<li>\(A\subseteq B\iff(\forall x,\ x\in A\Rightarrow x\in B)\) ; \(A=B\iff A\subseteq B\) et \(B\subseteq A\).</li>
<li>\(\cup\leftrightarrow\) ou ; \(\cap\leftrightarrow\) et ; complémentaire \(\leftrightarrow\) non ; De Morgan : \(\overline{A\cap B}=\overline A\cup\overline B\), \(\overline{A\cup B}=\overline A\cap\overline B\).</li>
<li>\(A\times B\) : couples ordonnés, \(|A\times B|=|A||B|\), \(A\times B\ne B\times A\).</li>
<li>Prouver une inclusion : « soit \(x\in A\)… donc \(x\in B\) ». Prouver une égalité : double inclusion ou équivalences. Réfuter : contre-exemple.</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Avec \\(E=\\{1,2,3\\}\\), laquelle de ces affirmations est <b>fausse</b> ?", c: ["\\(1\\in E\\)", "\\(\\{1\\}\\subseteq E\\)", "\\(\\{1\\}\\in E\\)", "\\(\\varnothing\\subseteq E\\)"], r: 2, e: "\\(\\{1\\}\\) est un ensemble, pas un élément de \\(E\\) : \\(\\{1\\}\\in E\\) est faux. \\(\\in\\) relie élément et ensemble, \\(\\subseteq\\) relie deux ensembles." },
  { id: "q2", q: "Combien d'éléments a \\(\\mathcal{P}(\\{1,2,3\\})\\) ?", c: ["3", "6", "8", "9"], r: 2, e: "Chaque élément est dedans ou dehors : \\(2^3=8\\) parties (en comptant \\(\\varnothing\\) et l'ensemble lui-même)." },
  { id: "q3", q: "Que vaut \\(\\mathcal{P}(\\varnothing)\\) ?", c: ["\\(\\varnothing\\)", "\\(\\{\\varnothing\\}\\)", "\\(\\{0\\}\\)", "n'existe pas"], r: 1, e: "\\(\\varnothing\\) a une seule partie : lui-même. Donc \\(\\mathcal{P}(\\varnothing)=\\{\\varnothing\\}\\), qui a 1 élément (il n'est pas vide)." },
  { id: "q4", q: "Comment prouve-t-on \\(A\\subseteq B\\) ?", c: ["on prend \\(x\\in B\\) et on montre \\(x\\in A\\)", "on prend \\(x\\in A\\) quelconque et on montre \\(x\\in B\\)", "on donne un exemple d'élément de \\(A\\) dans \\(B\\)", "on montre \\(A\\cap B=\\varnothing\\)"], r: 1, e: "\\(A\\subseteq B\\) signifie \\(\\forall x,\\ x\\in A\\Rightarrow x\\in B\\) : on part d'un \\(x\\) quelconque dans \\(A\\)." },
  { id: "q5", q: "Comment prouve-t-on \\(A=B\\) ?", c: ["\\(A\\subseteq B\\) seulement", "\\(A\\subseteq B\\) et \\(B\\subseteq A\\) (double inclusion)", "\\(A\\cap B\\ne\\varnothing\\)", "\\(|A|=|B|\\)"], r: 1, e: "Deux ensembles sont égaux s'ils ont les mêmes éléments : double inclusion. Avoir le même cardinal ne suffit pas (\\(\\{1\\}\\ne\\{2\\}\\))." },
  { id: "q6", q: "\\(A=\\{1,2,3,4\\}\\), \\(B=\\{3,4,5\\}\\). Que vaut \\(A\\setminus B\\) ?", c: ["\\(\\{5\\}\\)", "\\(\\{1,2\\}\\)", "\\(\\{3,4\\}\\)", "\\(\\{1,2,5\\}\\)"], r: 1, e: "\\(A\\setminus B\\) = les éléments de \\(A\\) qui ne sont pas dans \\(B\\) : \\(\\{1,2\\}\\). (D est \\(A\\,\\Delta\\,B\\).)" },
  { id: "q7", q: "Même \\(A,B\\). Que vaut \\(A\\,\\Delta\\,B\\) (différence symétrique) ?", c: ["\\(\\{3,4\\}\\)", "\\(\\{1,2,5\\}\\)", "\\(\\{1,2,3,4,5\\}\\)", "\\(\\{1,2\\}\\)"], r: 1, e: "\\(A\\,\\Delta\\,B=(A\\cup B)\\setminus(A\\cap B)=\\{1,2,3,4,5\\}\\setminus\\{3,4\\}=\\{1,2,5\\}\\) : les éléments dans <b>un seul</b> des deux." },
  { id: "q8", q: "Que vaut \\(\\overline{A\\cup B}\\) ?", c: ["\\(\\overline A\\cup\\overline B\\)", "\\(\\overline A\\cap\\overline B\\)", "\\(\\overline{A}\\setminus B\\cup A\\)", "\\(A\\cap B\\)"], r: 1, e: "Loi de De Morgan : le complémentaire d'une union est l'intersection des complémentaires (comme « non (A ou B) = non A et non B »)." },
  { id: "q9", q: "Combien d'éléments a \\(\\{1,2\\}\\times\\{a,b,c\\}\\) ?", c: ["5", "6", "8", "9"], r: 1, e: "\\(|A\\times B|=|A|\\cdot|B|=2\\times3=6\\) couples." },
  { id: "q10", q: "Que peut-on dire de \\(A\\times B\\) et \\(B\\times A\\) ?", c: ["ils sont toujours égaux", "ils sont en général différents, car les couples sont ordonnés", "ils sont toujours disjoints", "l'un est inclus dans l'autre"], r: 1, e: "\\((a,b)\\ne(b,a)\\) si \\(a\\ne b\\) : le produit n'est pas commutatif. (Ils ont néanmoins le même nombre d'éléments.)" },
  { id: "q11", q: "Pour réfuter « \\(A\\cup B=A\\cup C\\Rightarrow B=C\\) », que faire ?", c: ["donner un contre-exemple, par ex. \\(A=\\{1,2\\},B=\\{1\\},C=\\{2\\}\\)", "démontrer la double inclusion", "calculer des cardinaux", "c'est vrai, on ne peut pas réfuter"], r: 0, e: "Avec ces ensembles, \\(A\\cup B=A\\cup C=\\{1,2\\}\\) mais \\(B\\ne C\\)." },
  { id: "q12", q: "Quelle équivalence est correcte ?", c: ["\\(A\\subseteq B\\iff A\\cup B=A\\)", "\\(A\\subseteq B\\iff A\\cap B=A\\)", "\\(A\\subseteq B\\iff A\\cap B=\\varnothing\\)", "\\(A\\subseteq B\\iff A\\setminus B=B\\)"], r: 1, e: "Si \\(A\\subseteq B\\), l'intersection est \\(A\\) tout entier. (Pour l'union : \\(A\\cup B=B\\).)" },
  { id: "q13", q: "Quelle fonction caractéristique correspond à \\(A\\cap B\\) ?", c: ["\\(\\mathbf 1_A+\\mathbf 1_B\\)", "\\(\\mathbf 1_A\\cdot\\mathbf 1_B\\)", "\\(1-\\mathbf 1_A\\)", "\\(\\max(\\mathbf 1_A,\\mathbf 1_B)\\)"], r: 1, e: "\\(x\\in A\\cap B\\) quand les deux indicatrices valent 1 : leur produit vaut 1, et 0 sinon. A est faux (vaudrait 2 dans l'intersection), D correspond à l'union." },
  { id: "q14", q: "Le triangle \\(\\{(x,y):0\\le x\\le1,\\ 0\\le y\\le x\\}\\) se réécrit…", c: ["\\(\\{0\\le y\\le1,\\ 0\\le x\\le y\\}\\)", "\\(\\{0\\le y\\le1,\\ y\\le x\\le1\\}\\)", "\\(\\{0\\le y\\le1,\\ 1\\le x\\le y\\}\\)", "\\(\\{0\\le y\\le x,\\ 0\\le x\\le y\\}\\)"], r: 1, e: "Le triangle a pour sommets \\((0,0),(1,0),(1,1)\\), sous la droite \\(y=x\\) : à \\(y\\) fixé, \\(x\\) va de \\(y\\) à 1." },
  { id: "q15", q: "Pourquoi « l'ensemble de tous les ensembles » pose-t-il problème ?", c: ["il est infini", "le paradoxe de Russell : \\(A=\\{x:x\\notin x\\}\\) donnerait \\(A\\in A\\Leftrightarrow A\\notin A\\)", "il n'a pas de complémentaire", "il est vide"], r: 1, e: "C'est le paradoxe de Russell : on aboutit à une contradiction. On évite le problème en travaillant dans un ensemble de référence." },
], qcm));

const exemple = {
  titre: "Prouver \\(A\\setminus(B\\cap C)=(A\\setminus B)\\cup(A\\setminus C)\\)",
  enonce: r`<p>Démontrer l'égalité d'ensembles \(A\setminus(B\cap C)=(A\setminus B)\cup(A\setminus C)\).</p>`,
  corrige: r`
<p><b>Étape 1 : choisir la méthode.</b> C'est une égalité d'ensembles faite d'opérations de base : la méthode <b>par équivalences</b> est la plus courte (chaque ligne est une équivalence logique).</p>
<p><b>Étape 2 : traduire.</b> Soit \(x\) un élément quelconque de l'univers.
\[x\in A\setminus(B\cap C)\iff x\in A\ \wedge\ \neg(x\in B\wedge x\in C).\]</p>
<p><b>Étape 3 : De Morgan.</b> \(\neg(x\in B\wedge x\in C)\iff(x\notin B)\vee(x\notin C)\). Donc
\[x\in A\setminus(B\cap C)\iff x\in A\ \wedge\ \big(x\notin B\ \vee\ x\notin C\big).\]</p>
<p><b>Étape 4 : distributivité du « et » sur le « ou ».</b>
\[\iff\big(x\in A\wedge x\notin B\big)\ \vee\ \big(x\in A\wedge x\notin C\big)\iff x\in(A\setminus B)\cup(A\setminus C).\]</p>
<p><b>Conclusion.</b> Les deux ensembles ont les mêmes éléments : ils sont égaux. \(\square\)</p>
<p><b>À retenir :</b> traduire chaque ensemble en phrase logique, appliquer De Morgan / distributivité, retraduire. <i>Vérification possible avec un contre-exemple ou un petit cas :</i> \(A=\{1,2,3\}\), \(B=\{1,2\}\), \(C=\{2,3\}\) : \(B\cap C=\{2\}\), \(A\setminus\{2\}=\{1,3\}\) ; \((A\setminus B)\cup(A\setminus C)=\{3\}\cup\{1\}=\{1,3\}\) ✓.</p>`,
};

const entrainement = [
  { id: "e1", titre: "Extension, compréhension et sous-ensembles de ℝ²", enonce: r`<p>(1) Écrire en extension : \(\{n\in\mathbb{N}:\ n^2<30\}\) ; \(\{x\in\mathbb{R}:\ x^2-3x+2=0\}\) ; \(\{n\in\mathbb{Z}:\ |n|\le2\}\). (2) Décrire et dessiner dans \(\mathbb{R}^2\) : \(\{y\ge x\}\) ; \(\{x^2+y^2\le4\}\) ; \(\{x^2+y^2-2x=0\}\).</p>`, indice: "Pour la dernière, complète le carré : \\(x^2-2x=(x-1)^2-1\\).", corrige: r`<p>(1) \(\{0,1,2,3,4,5\}\) ; \(\{1,2\}\) ; \(\{-2,-1,0,1,2\}\).</p><p>(2) \(\{y\ge x\}\) : demi-plan au-dessus de la droite \(y=x\), bord compris. \(\{x^2+y^2\le4\}\) : disque fermé de centre \(O\) et de rayon 2. \(x^2+y^2-2x=0\iff(x-1)^2+y^2=1\) : <b>cercle</b> de centre \((1,0)\) et de rayon 1.</p>` },
  { id: "e2", titre: "Réécrire une région dans les deux ordres", enonce: r`<p>Soit \(D=\{(x,y)\in\mathbb{R}^2:\ 0\le x\le1,\ x^2\le y\le x\}\). Dessiner \(D\), puis l'écrire sous la forme \(\{(x,y):\ c\le y\le d,\ g_-(y)\le x\le g_+(y)\}\).</p>`, indice: "Les courbes \\(y=x^2\\) et \\(y=x\\) se coupent en \\((0,0)\\) et \\((1,1)\\). Exprime \\(x\\) en fonction de \\(y\\).", corrige: r`<p>\(D\) est la lentille entre la parabole \(y=x^2\) (en dessous) et la droite \(y=x\) (au-dessus), entre \(x=0\) et \(x=1\). À \(y\) fixé dans \([0,1]\) : on est au-dessus de la parabole (\(y\ge x^2\iff x\le\sqrt y\)) et sous la droite (\(y\le x\)). Donc \(D=\{(x,y):\ 0\le y\le1,\ y\le x\le\sqrt y\}\).</p>` },
  { id: "e3", titre: "Ensemble d'indices et double somme", enonce: r`<p>Soit \(I=\{(i,j)\in\mathbb{N}^2:\ 1\le i<j\le n\}\). Décrire \(I\) en fixant d'abord \(j\), puis en fixant d'abord \(i\). En déduire que \(\displaystyle\sum_{i=1}^{n-1}\sum_{j=i+1}^{n}1=\sum_{j=2}^{n}\sum_{i=1}^{j-1}1=\frac{n(n-1)}2\).</p>`, indice: "Dessine les points \\((i,j)\\) dans un quadrillage : ils forment un triangle sans la diagonale.", corrige: r`<p>En fixant \(j\) : \(2\le j\le n\) et \(1\le i\le j-1\). En fixant \(i\) : \(1\le i\le n-1\) et \(i+1\le j\le n\). Le premier ordre donne \(\sum_{j=2}^n(j-1)=\sum_{k=1}^{n-1}k=\frac{n(n-1)}2\) ; c'est le nombre de couples \((i,j)\) avec \(i<j\) (le nombre de paires dans un ensemble à \(n\) éléments).</p>` },
  { id: "e4", titre: "Équivalences entre inclusions", enonce: r`<p>Montrer que \(A\subseteq B\iff A\cap B=A\iff A\cup B=B\iff\overline B\subseteq\overline A\).</p>`, indice: "Montre une chaîne : (1)⇒(2)⇒(3)⇒(4)⇒(1) ou chaque équivalence séparément.", corrige: r`<p>\(A\subseteq B\Rightarrow A\cap B=A\) : \(A\cap B\subseteq A\) toujours ; et si \(x\in A\) alors \(x\in B\), donc \(x\in A\cap B\). Réciproquement si \(A\cap B=A\), tout \(x\in A\) est dans \(A\cap B\subseteq B\).</p>
<p>Même schéma pour \(A\cup B=B\) (\(A\subseteq A\cup B=B\)). Pour la contraposée : \(x\in\overline B\Rightarrow x\notin B\Rightarrow x\notin A\) (car \(x\in A\Rightarrow x\in B\)) \(\Rightarrow x\in\overline A\) ; et réciproquement en appliquant le même raisonnement à \(\overline B\subseteq\overline A\).</p>` },
  { id: "e5", titre: "Lois de De Morgan ensemblistes", enonce: r`<p>Démontrer \(\overline{A\cup B}=\overline A\cap\overline B\) par équivalences, puis déduire \(\overline{A\cap B}=\overline A\cup\overline B\) sans refaire de preuve par éléments (indice : appliquer la première loi à \(\overline A\) et \(\overline B\)).</p>`, indice: "Pour la seconde, prends le complémentaire des deux membres de \\(\\overline{\\overline A\\cup\\overline B}=A\\cap B\\).", corrige: r`<p>\(x\in\overline{A\cup B}\iff\neg(x\in A\vee x\in B)\iff x\notin A\wedge x\notin B\iff x\in\overline A\cap\overline B\).</p>
<p>Appliquée à \(\overline A\) et \(\overline B\) : \(\overline{\overline A\cup\overline B}=\overline{\overline A}\cap\overline{\overline B}=A\cap B\). En passant au complémentaire : \(\overline A\cup\overline B=\overline{A\cap B}\).</p>` },
  { id: "e6", titre: "Fonctions caractéristiques et différence symétrique", enonce: r`<p>Montrer que \(\mathbf 1_{A\Delta B}=\mathbf 1_A+\mathbf 1_B-2\mathbf 1_A\mathbf 1_B\), puis que \(A\Delta(B\Delta C)=(A\Delta B)\Delta C\) en utilisant que deux ensembles sont égaux si leurs indicatrices le sont (on calcule modulo 2).</p>`, indice: "Regarde les 4 cas \\((\\mathbf 1_A,\\mathbf 1_B)\\in\\{0,1\\}^2\\). Pour l'associativité, compare les valeurs de la forme \\(a+b+c-2(ab+ac+bc)+4abc\\).", corrige: r`<p>\(x\in A\Delta B\) iff exactement un des deux contient \(x\) : \((1,0)\to1\), \((0,1)\to1\), \((1,1)\to1+1-2=0\), \((0,0)\to0\) ✓.</p>
<p>Pour trois ensembles, \(\mathbf 1_{A\Delta(B\Delta C)}\equiv a+b+c\pmod2\) (l'indicatrice de \(\Delta\) est la somme modulo 2), expression symétrique en \(a,b,c\) : elle vaut aussi \(\mathbf 1_{(A\Delta B)\Delta C}\). Donc les deux ensembles sont égaux.</p>` },
  { id: "e7", titre: "P(E) et P(P(E)) pour de petits ensembles", enonce: r`<p>Écrire \(\mathcal{P}(E)\) et \(\mathcal{P}(\mathcal{P}(E))\) pour \(E=\varnothing\), puis \(E=\{a\}\). Combien d'éléments pour \(E=\{a,b\}\) ?</p>`, indice: "Si \\(|E|=n\\), \\(|\\mathcal{P}(E)|=2^n\\) et \\(|\\mathcal{P}(\\mathcal{P}(E))|=2^{2^n}\\).", corrige: r`<p>\(E=\varnothing\) : \(\mathcal{P}(E)=\{\varnothing\}\), \(\mathcal{P}(\mathcal{P}(E))=\{\varnothing,\{\varnothing\}\}\).</p>
<p>\(E=\{a\}\) : \(\mathcal{P}(E)=\{\varnothing,\{a\}\}\) ; \(\mathcal{P}(\mathcal{P}(E))=\big\{\varnothing,\{\varnothing\},\{\{a\}\},\{\varnothing,\{a\}\}\big\}\) (4 éléments).</p>
<p>\(E=\{a,b\}\) : \(|\mathcal{P}(E)|=4\), \(|\mathcal{P}(\mathcal{P}(E))|=2^4=16\).</p>` },
  { id: "e8", titre: "P(E∩F), P(E∪F), P(E×F)", enonce: r`<p>Montrer que \(\mathcal{P}(E\cap F)=\mathcal{P}(E)\cap\mathcal{P}(F)\). Que dire de \(\mathcal{P}(E\cup F)\) et \(\mathcal{P}(E)\cup\mathcal{P}(F)\) ? Donner un exemple.</p>`, indice: "\\(X\\in\\mathcal{P}(E\\cap F)\\iff X\\subseteq E\\cap F\\). Pour l'union, essaie \\(E=\\{1\\}\\), \\(F=\\{2\\}\\).", corrige: r`<p>\(X\in\mathcal{P}(E\cap F)\iff X\subseteq E\cap F\iff(X\subseteq E\wedge X\subseteq F)\iff X\in\mathcal{P}(E)\cap\mathcal{P}(F)\).</p>
<p>Pour l'union, on a seulement \(\mathcal{P}(E)\cup\mathcal{P}(F)\subseteq\mathcal{P}(E\cup F)\), pas l'égalité : avec \(E=\{1\}\), \(F=\{2\}\), \(\{1,2\}\in\mathcal{P}(E\cup F)\) mais \(\{1,2\}\notin\mathcal{P}(E)\cup\mathcal{P}(F)\).</p>` },
];

// Exercices des feuilles de TD (énoncés d'origine, corrigés rédigés) puis quelques exercices d'entraînement complémentaires.
const exos = [...EXOS.filter((e) => e.topic === "Ensembles").map((e) => ({ id: e.id, titre: e.titre, source: e.source, enonce: e.enonce, indice: e.indice, corrige: e.corrige })), ...entrainement.filter((e) => [].includes(e.id))];

export default {
  id: "bases2-2",
  duree: "environ 50 min de lecture",
  objectifs: [
    "Décrire un ensemble en extension et en compréhension, et distinguer \\(\\in\\) de \\(\\subseteq\\).",
    "Calculer union, intersection, différence, différence symétrique, complémentaire et produit cartésien.",
    "Démontrer une inclusion ou une égalité d'ensembles (éléments, double inclusion, équivalences) et réfuter par contre-exemple.",
    "Décrire et dessiner des sous-ensembles de \\(\\mathbb{R}^2\\) et changer l'ordre de description d'une région.",
  ],
  savoirFaire: [
    "Connaître les connecteurs « et », « ou », « non », « ⇒ », « ⇔ » et De Morgan (cours 1).",
    "Savoir compléter un carré et reconnaître droites, cercles, paraboles.",
    "Savoir tracer un repère et placer des points.",
    "Connaître \\(\\mathbb{N},\\mathbb{Z},\\mathbb{Q},\\mathbb{R}\\).",
  ],
  cours, controles, exemple, exos,
};
