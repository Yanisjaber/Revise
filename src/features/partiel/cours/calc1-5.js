// Cours « Réciproques des fonctions trigonométriques » (Math1-calc1, cours 5). Sources (jamais modifiées) : calc1 cm-5 et td-5.
import { plot, rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/calc1-5.js";
const r = String.raw;
const PI = Math.PI;
const pif = (t) => { const k = Math.round((t / PI) * 4) / 4; const s = { 0: "0", 1: "π", [-1]: "−π", 2: "2π", [-2]: "−2π", 0.5: "π/2", [-0.5]: "−π/2", 0.25: "π/4", [-0.25]: "−π/4", 1.5: "3π/2", [-1.5]: "−3π/2" }[k]; return s ?? t.toFixed(2); };

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> \(\sin\), \(\cos\) et \(\tan\) ne sont pas bijectives sur \(\mathbb{R}\) (elles sont périodiques : la même valeur se répète). Pour pouvoir les « défaire », on les <b>restreint</b> à un intervalle bien choisi où elles sont strictement monotones : on obtient trois bijections et leurs réciproques <b>arccos</b>, <b>arcsin</b> et <b>arctan</b>. L'idée à garder : <b>\(\arcsin y\) est « l'angle dont le sinus vaut \(y\) »</b>, mais <b>un seul angle</b>, celui qui est dans l'intervalle choisi.</div>

<h3>1. Arccosinus</h3>
<div class="def"><span class="bt">Définition · arccos</span>La fonction \(\cos\) est strictement <b>décroissante</b> et continue sur \([0,\pi]\), et prend toutes les valeurs de \([-1,1]\). C'est donc une bijection \(\cos:[0,\pi]\to[-1,1]\). Sa réciproque est
\[\arccos:[-1,1]\to[0,\pi],\qquad \arccos(y)=\text{l'unique angle de }[0,\pi]\text{ dont le cosinus vaut }y.\]</div>
<div class="retenir"><span class="bt">Les deux relations de réciprocité</span>
<ul class="sum">
<li>\(\cos(\arccos y)=y\) pour <b>tout</b> \(y\in[-1,1]\).</li>
<li>\(\arccos(\cos x)=x\) <b>seulement si</b> \(x\in[0,\pi]\) (sinon il faut d'abord ramener \(x\) dans \([0,\pi]\), voir partie 4).</li>
</ul></div>
<div class="thm"><span class="bt">Dérivée de arccos</span>\(\arccos\) est dérivable sur \(]-1,1[\) et \(\displaystyle(\arccos)'(y)=-\frac1{\sqrt{1-y^2}}\). Elle n'est <b>pas dérivable en \(\pm1\)</b> (tangente verticale).</div>
<div class="ex"><span class="bt">Pourquoi cette formule ?</span>Théorème de la bijection : \((\arccos)'(y)=\dfrac1{\cos'(x)}=\dfrac1{-\sin x}\) avec \(x=\arccos y\in[0,\pi]\), donc \(\sin x\ge0\) et \(\sin x=\sqrt{1-\cos^2x}=\sqrt{1-y^2}\). En \(y=\pm1\), \(x=0\) ou \(\pi\) et \(\sin x=0\) : division par 0, d'où la tangente verticale.</div>

<h3>2. Arcsinus</h3>
<div class="def"><span class="bt">Définition · arcsin</span>La fonction \(\sin\) est strictement <b>croissante</b> sur \(\left[-\frac\pi2,\frac\pi2\right]\) et y prend toutes les valeurs de \([-1,1]\). Sa réciproque est
\[\arcsin:[-1,1]\to\left[-\tfrac\pi2,\tfrac\pi2\right],\qquad \arcsin(y)=\text{l'unique angle de }\left[-\tfrac\pi2,\tfrac\pi2\right]\text{ dont le sinus vaut }y.\]</div>
<div class="retenir"><span class="bt">Relations de réciprocité</span>
<ul class="sum">
<li>\(\sin(\arcsin y)=y\) pour tout \(y\in[-1,1]\).</li>
<li>\(\arcsin(\sin x)=x\) <b>seulement si</b> \(x\in\left[-\frac\pi2,\frac\pi2\right]\).</li>
</ul></div>
<div class="thm"><span class="bt">Dérivée de arcsin</span>\(\arcsin\) est dérivable sur \(]-1,1[\) et \(\displaystyle(\arcsin)'(y)=\frac1{\sqrt{1-y^2}}\). Non dérivable en \(\pm1\). C'est une fonction <b>impaire</b> : \(\arcsin(-y)=-\arcsin y\).</div>

<h3>3. Arctangente</h3>
<div class="def"><span class="bt">Définition · arctan</span>La fonction \(\tan\) est strictement <b>croissante</b> sur l'intervalle <b>ouvert</b> \(\left]-\frac\pi2,\frac\pi2\right[\) et y prend toutes les valeurs réelles (elle tend vers \(\pm\infty\) aux bornes). Sa réciproque est
\[\arctan:\mathbb{R}\to\left]-\tfrac\pi2,\tfrac\pi2\right[,\qquad \arctan(y)=\text{l'unique angle de }\left]-\tfrac\pi2,\tfrac\pi2\right[\text{ dont la tangente vaut }y.\]</div>
<div class="thm"><span class="bt">Propriétés de arctan</span>
<ul>
<li>Dérivable <b>sur tout \(\mathbb{R}\)</b> : \(\displaystyle(\arctan)'(y)=\frac1{1+y^2}\) (toujours \(>0\) : strictement croissante).</li>
<li>Impaire : \(\arctan(-y)=-\arctan y\).</li>
<li>Limites : \(\arctan y\to\dfrac\pi2\) quand \(y\to+\infty\), et \(\to-\dfrac\pi2\) quand \(y\to-\infty\) (deux asymptotes horizontales).</li>
</ul></div>
${plot({
  id: 1, w: 560, h: 340, max: 560, x: [-3.6, 3.6], y: [-2, 3.6], ticks: { x: [-3, -2, -1, 1, 2, 3], y: [-1.5708, 1.5708, 3.1416] }, fmty: pif, label: "arcsin arccos arctan",
  curves: [{ f: Math.asin, color: "acc", from: -1, to: 1 }, { f: Math.acos, color: "ok", from: -1, to: 1 }, { f: Math.atan, color: "ko" }],
  lines: [{ x1: -3.6, y1: PI / 2, x2: 3.6, y2: PI / 2, color: "ko", dash: "5 4", w: 1.2 }, { x1: -3.6, y1: -PI / 2, x2: 3.6, y2: -PI / 2, color: "ko", dash: "5 4", w: 1.2 }],
  points: [{ x: 0, y: 0, color: "acc" }, { x: 1, y: 0, label: "arccos(1)=0", color: "ok", dx: 6, dy: 16 }, { x: -1, y: PI, label: "arccos(−1)=π", color: "ok", dx: 8, dy: 4 }],
  texts: [{ x: 1.15, y: -0.55, t: "arcsin", color: "acc", bold: true }, { x: 0.15, y: 2.55, t: "arccos", color: "ok", bold: true }, { x: 2.6, y: 1.25, t: "arctan", color: "ko", bold: true }, { x: 2.0, y: 1.8, t: "asymptote y = π/2", color: "ko", size: 11 }],
  caption: "\\(\\arcsin\\) (bleu) et \\(\\arccos\\) (vert) n'existent que sur \\([-1,1]\\) ; \\(\\arctan\\) (rouge) existe sur tout \\(\\mathbb{R}\\) et reste enfermée entre \\(-\\frac\\pi2\\) et \\(\\frac\\pi2\\). \\(\\arcsin\\) et \\(\\arctan\\) sont impaires ; \\(\\arccos\\) est <b>décroissante</b>.",
})}
<table class="tbl">
<tr><th></th><th>Définie sur</th><th>Valeurs dans</th><th>Dérivée</th><th>Sens</th></tr>
<tr><td>\(\arccos\)</td><td>\([-1,1]\)</td><td>\([0,\pi]\)</td><td>\(-\dfrac1{\sqrt{1-y^2}}\) sur \(]-1,1[\)</td><td>décroissante</td></tr>
<tr><td>\(\arcsin\)</td><td>\([-1,1]\)</td><td>\(\left[-\frac\pi2,\frac\pi2\right]\)</td><td>\(\dfrac1{\sqrt{1-y^2}}\) sur \(]-1,1[\)</td><td>croissante</td></tr>
<tr><td>\(\arctan\)</td><td>\(\mathbb{R}\)</td><td>\(\left]-\frac\pi2,\frac\pi2\right[\)</td><td>\(\dfrac1{1+y^2}\) sur \(\mathbb{R}\)</td><td>croissante</td></tr>
</table>

<h3>4. Calculs avec arccos, arcsin et arctan</h3>
<h4>4.1 Valeurs remarquables</h4>
<table class="tbl">
<tr><th>Angle \(\theta\)</th><th>0</th><th>\(\frac\pi6\)</th><th>\(\frac\pi4\)</th><th>\(\frac\pi3\)</th><th>\(\frac\pi2\)</th></tr>
<tr><td>\(\cos\theta\)</td><td>1</td><td>\(\frac{\sqrt3}2\)</td><td>\(\frac{\sqrt2}2\)</td><td>\(\frac12\)</td><td>0</td></tr>
<tr><td>\(\sin\theta\)</td><td>0</td><td>\(\frac12\)</td><td>\(\frac{\sqrt2}2\)</td><td>\(\frac{\sqrt3}2\)</td><td>1</td></tr>
<tr><td>\(\tan\theta\)</td><td>0</td><td>\(\frac1{\sqrt3}\)</td><td>1</td><td>\(\sqrt3\)</td><td>—</td></tr>
</table>
<div class="ex"><span class="bt">Exemples résolus</span>
<ul>
<li>\(\arccos\frac12=\frac\pi3\) ; \(\arccos\frac{\sqrt2}2=\frac\pi4\) ; \(\arccos0=\frac\pi2\) ; \(\arccos(-\frac12)=\pi-\frac\pi3=\frac{2\pi}3\) (car \(\arccos(-y)=\pi-\arccos y\)).</li>
<li>\(\arcsin\frac12=\frac\pi6\) ; \(\arcsin\frac{\sqrt2}2=\frac\pi4\) ; \(\arcsin(-\frac12)=-\frac\pi6\) (impaire).</li>
<li>\(\arctan1=\frac\pi4\) ; \(\arctan\sqrt3=\frac\pi3\) ; \(\arctan(-1)=-\frac\pi4\).</li>
</ul></div>
<div class="retenir"><span class="bt">Truc</span>Pour \(\arccos(-y)\), utilise \(\arccos(-y)=\pi-\arccos(y)\). Pour \(\arcsin(-y)\) et \(\arctan(-y)\), elles sont impaires : on met un moins devant.</div>

<h4>4.2 Simplifier une composée « dans le mauvais sens »</h4>
<div class="warn"><span class="bt">Le piège central du chapitre</span>\(\arcsin(\sin x)\) <b>n'est pas toujours égal à \(x\)</b>. Cette égalité n'est vraie que si \(x\) est dans l'intervalle d'arrivée de \(\arcsin\). Exemple : \(\arcsin(\sin\pi)=\arcsin0=0\), pas \(\pi\).</div>
<div class="retenir"><span class="bt">Méthode · pour calculer \(\arccos(\cos x)\), \(\arcsin(\sin x)\) ou \(\arctan(\tan x)\)</span>
<ol class="steps">
<li>Calculer la <b>valeur</b> de \(\cos x\) (ou \(\sin x\), \(\tan x\)).</li>
<li>Trouver un angle \(x'\) <b>dans le bon intervalle</b> qui a la <b>même valeur</b> (en utilisant \(2\pi\)-périodicité, parité, \(\sin(\pi-x)=\sin x\), \(\cos(-x)=\cos x\), etc.).</li>
<li>Alors \(\arccos(\cos x)=x'\).</li>
</ol></div>
<div class="ex"><span class="bt">Exemples résolus</span>
<ul>
<li>\(\arccos\left(\cos\frac{5\pi}3\right)\) : \(\cos\frac{5\pi}3=\cos\left(2\pi-\frac\pi3\right)=\cos\frac\pi3=\frac12\), et \(\frac\pi3\in[0,\pi]\). Résultat : <b>\(\frac\pi3\)</b>.</li>
<li>\(\arcsin\left(\sin\frac{7\pi}6\right)\) : \(\sin\frac{7\pi}6=-\frac12\). Dans \(\left[-\frac\pi2,\frac\pi2\right]\), l'angle de sinus \(-\frac12\) est \(-\frac\pi6\). Résultat : <b>\(-\frac\pi6\)</b>.</li>
<li>\(\arcsin\left(\sin\frac{3\pi}4\right)\) : \(\sin\frac{3\pi}4=\sin\left(\pi-\frac{3\pi}4\right)=\sin\frac\pi4\), donc <b>\(\frac\pi4\)</b>.</li>
<li>\(\arccos\left(\cos\left(-\frac\pi5\right)\right)=\arccos\left(\cos\frac\pi5\right)=\frac\pi5\) (cos est paire).</li>
</ul></div>
${plot({
  id: 2, w: 600, h: 300, max: 600, x: [-2 * PI, 2 * PI], y: [-1.9, 3.7], ticks: { x: [-2 * PI, -PI, -PI / 2, 0, PI / 2, PI, 2 * PI], y: [-PI / 2, PI / 2, PI] }, fmtx: pif, fmty: pif, label: "arcsin(sin x) et arccos(cos x)",
  curves: [{ f: (x) => Math.asin(Math.sin(x)), color: "acc", w: 2.6 }, { f: (x) => Math.acos(Math.cos(x)), color: "ok", w: 2.6, dash: "7 4" }],
  texts: [{ x: -5.9, y: -1.65, t: "arcsin(sin x) : en zigzag entre −π/2 et π/2", color: "acc", bold: true }, { x: -5.9, y: 3.45, t: "arccos(cos x) : en zigzag entre 0 et π", color: "ok", bold: true }],
  caption: "Les composées « dans le mauvais sens » ne valent \\(x\\) que sur <b>un seul morceau</b> (\\(x\\in[-\\frac\\pi2,\\frac\\pi2]\\) pour \\(\\arcsin(\\sin x)\\), \\(x\\in[0,\\pi]\\) pour \\(\\arccos(\\cos x)\\)) puis elles se replient : ce sont des fonctions <b>périodiques en zigzag</b> (de période \\(2\\pi\\)).",
})}

<h4>4.3 Relations entre les trois fonctions</h4>
<div class="thm"><span class="bt">Relations à connaître</span>
<ul>
<li>\(\arccos x+\arcsin x=\dfrac\pi2\) pour tout \(x\in[-1,1]\).</li>
<li>\(\arctan x+\arctan\dfrac1x=\dfrac\pi2\) si \(x>0\), et \(=-\dfrac\pi2\) si \(x<0\).</li>
<li>\(\sin(\arccos x)=\cos(\arcsin x)=\sqrt{1-x^2}\) pour \(x\in[-1,1]\).</li>
<li>\(\tan(\arcsin x)=\dfrac x{\sqrt{1-x^2}}\) pour \(x\in\,]-1,1[\).</li>
</ul></div>
<div class="ex"><span class="bt">Pourquoi \(\arccos x+\arcsin x=\frac\pi2\) ?</span>La dérivée de \(\arccos x+\arcsin x\) vaut \(-\frac1{\sqrt{1-x^2}}+\frac1{\sqrt{1-x^2}}=0\) sur \(]-1,1[\) : la fonction est <b>constante</b>. En \(x=0\) : \(\frac\pi2+0=\frac\pi2\). (Aux bornes \(\pm1\), on vérifie directement.) <i>Dessin :</i> dans un triangle rectangle, les deux angles aigus font \(\frac\pi2\) à eux deux.</div>
<div class="ex"><span class="bt">Pourquoi \(\sin(\arccos x)=\sqrt{1-x^2}\) ?</span>Posons \(\theta=\arccos x\in[0,\pi]\). Alors \(\cos\theta=x\) et \(\sin^2\theta=1-x^2\). Comme \(\theta\in[0,\pi]\), \(\sin\theta\ge0\), donc \(\sin\theta=+\sqrt{1-x^2}\) (le signe est <b>imposé</b> par l'intervalle).</div>

<h4>4.4 Dériver des composées avec une réciproque</h4>
<div class="ex"><span class="bt">Exemples résolus (règle de la chaîne : \((\arctan u)'=\dfrac{u'}{1+u^2}\), \((\arcsin u)'=\dfrac{u'}{\sqrt{1-u^2}}\), \((\arccos u)'=-\dfrac{u'}{\sqrt{1-u^2}}\))</span>
<ul>
<li>\(f(x)=\arctan(2x)\) : dérivable sur \(\mathbb{R}\), \(f'(x)=\dfrac{2}{1+4x^2}\).</li>
<li>\(g(x)=\arcsin(x^2)\) : il faut \(x^2\in\,]-1,1[\), soit \(x\in\,]-1,1[\). \(g'(x)=\dfrac{2x}{\sqrt{1-x^4}}\). (Non dérivable en \(\pm1\) où \(x^2=1\).)</li>
<li>\(h(x)=\arccos(e^x)\) : définie si \(e^x\le1\), soit \(x\le0\) ; dérivable si \(e^x<1\), soit \(x<0\). \(h'(x)=-\dfrac{e^x}{\sqrt{1-e^{2x}}}\).</li>
</ul></div>

<h3>5. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Ce qu'il faut savoir par cœur</span>
<ul class="sum">
<li>\(\arccos:[-1,1]\to[0,\pi]\) ; \(\arcsin:[-1,1]\to[-\frac\pi2,\frac\pi2]\) ; \(\arctan:\mathbb{R}\to]-\frac\pi2,\frac\pi2[\).</li>
<li>Dérivées : \(-\frac1{\sqrt{1-y^2}}\), \(\frac1{\sqrt{1-y^2}}\), \(\frac1{1+y^2}\).</li>
<li>\(\arccos(\cos x)=x\) seulement si \(x\in[0,\pi]\) ; \(\arcsin(\sin x)=x\) seulement si \(x\in[-\frac\pi2,\frac\pi2]\) ; sinon on se ramène à l'intervalle.</li>
<li>\(\arccos x+\arcsin x=\frac\pi2\) ; \(\arccos(-y)=\pi-\arccos y\) ; \(\arcsin\) et \(\arctan\) impaires.</li>
<li>Les valeurs remarquables (tableau en 4.1) et \(\sin(\arccos x)=\sqrt{1-x^2}\).</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Dans quel intervalle prend ses valeurs \\(\\arccos\\) ?", c: ["\\([-1,1]\\)", "\\([0,\\pi]\\)", "\\(\\left[-\\frac\\pi2,\\frac\\pi2\\right]\\)", "\\(\\mathbb{R}\\)"], r: 1, e: "\\(\\arccos\\) renvoie un <b>angle</b> de \\([0,\\pi]\\) (l'intervalle où \\(\\cos\\) est bijective). Elle est définie sur \\([-1,1]\\) mais prend ses valeurs dans \\([0,\\pi]\\)." },
  { id: "q2", q: "Quel est l'ensemble de définition de \\(\\arcsin\\) ?", c: ["\\(\\mathbb{R}\\)", "\\([-1,1]\\)", "\\(]-1,1[\\)", "\\(\\left[-\\frac\\pi2,\\frac\\pi2\\right]\\)"], r: 1, e: "\\(\\arcsin y\\) cherche un angle de sinus \\(y\\) ; un sinus est toujours dans \\([-1,1]\\), donc \\(\\arcsin\\) est définie sur \\([-1,1]\\) (bornes comprises)." },
  { id: "q3", q: "Que vaut \\(\\arcsin\\left(-\\dfrac12\\right)\\) ?", c: ["\\(\\dfrac\\pi6\\)", "\\(-\\dfrac\\pi6\\)", "\\(\\dfrac{7\\pi}6\\)", "\\(-\\dfrac\\pi3\\)"], r: 1, e: "\\(\\arcsin\\) est impaire : \\(\\arcsin(-\\frac12)=-\\arcsin\\frac12=-\\frac\\pi6\\). \\(\\frac{7\\pi}6\\) a aussi un sinus de \\(-\\frac12\\) mais n'est pas dans \\([-\\frac\\pi2,\\frac\\pi2]\\)." },
  { id: "q4", q: "Que vaut \\(\\arctan(1)\\) ?", c: ["\\(\\dfrac\\pi3\\)", "\\(\\dfrac\\pi4\\)", "\\(\\dfrac\\pi6\\)", "\\(1\\)"], r: 1, e: "\\(\\tan\\frac\\pi4=1\\) et \\(\\frac\\pi4\\in\\left]-\\frac\\pi2,\\frac\\pi2\\right[\\), donc \\(\\arctan1=\\frac\\pi4\\)." },
  { id: "q5", q: "Que vaut \\(\\arccos\\left(\\cos\\dfrac{5\\pi}3\\right)\\) ?", c: ["\\(\\dfrac{5\\pi}3\\)", "\\(\\dfrac\\pi3\\)", "\\(-\\dfrac\\pi3\\)", "\\(\\dfrac{2\\pi}3\\)"], r: 1, e: "\\(\\cos\\frac{5\\pi}3=\\frac12\\) et l'unique angle de \\([0,\\pi]\\) de cosinus \\(\\frac12\\) est \\(\\frac\\pi3\\). \\(\\frac{5\\pi}3\\) n'est pas dans \\([0,\\pi]\\)." },
  { id: "q6", q: "Que vaut \\(\\arcsin\\left(\\sin\\dfrac{7\\pi}6\\right)\\) ?", c: ["\\(\\dfrac{7\\pi}6\\)", "\\(\\dfrac\\pi6\\)", "\\(-\\dfrac\\pi6\\)", "\\(-\\dfrac{7\\pi}6\\)"], r: 2, e: "\\(\\sin\\frac{7\\pi}6=-\\frac12\\) ; l'angle de \\([-\\frac\\pi2,\\frac\\pi2]\\) de sinus \\(-\\frac12\\) est \\(-\\frac\\pi6\\)." },
  { id: "q7", q: "Quelle est la dérivée de \\(\\arctan\\) ?", c: ["\\(\\dfrac1{\\sqrt{1-y^2}}\\)", "\\(\\dfrac1{1+y^2}\\)", "\\(-\\dfrac1{1+y^2}\\)", "\\(1+\\tan^2y\\)"], r: 1, e: "\\((\\arctan)'(y)=\\dfrac1{1+y^2}\\) : toujours positive, définie sur tout \\(\\mathbb{R}\\). (D est la dérivée de \\(\\tan\\), pas de \\(\\arctan\\).)" },
  { id: "q8", q: "Quelle est la dérivée de \\(\\arccos\\) sur \\(]-1,1[\\) ?", c: ["\\(\\dfrac1{\\sqrt{1-y^2}}\\)", "\\(-\\dfrac1{\\sqrt{1-y^2}}\\)", "\\(-\\dfrac1{1+y^2}\\)", "\\(\\dfrac1{1-y^2}\\)"], r: 1, e: "\\(\\arccos\\) est décroissante, donc sa dérivée est négative : \\(-\\frac1{\\sqrt{1-y^2}}\\). C'est l'opposée de celle de \\(\\arcsin\\)." },
  { id: "q9", q: "Quelle relation lie \\(\\arccos x\\) et \\(\\arcsin x\\) ?", c: ["\\(\\arccos x=\\arcsin x\\)", "\\(\\arccos x+\\arcsin x=\\dfrac\\pi2\\)", "\\(\\arccos x\\times\\arcsin x=1\\)", "\\(\\arccos x-\\arcsin x=\\pi\\)"], r: 1, e: "La somme est constante, égale à \\(\\frac\\pi2\\) (sa dérivée est nulle et la valeur en 0 est \\(\\frac\\pi2\\))." },
  { id: "q10", q: "Quelle est la limite de \\(\\arctan y\\) quand \\(y\\to+\\infty\\) ?", c: ["\\(+\\infty\\)", "\\(\\dfrac\\pi2\\)", "\\(\\pi\\)", "0"], r: 1, e: "\\(\\arctan\\) est bornée entre \\(-\\frac\\pi2\\) et \\(\\frac\\pi2\\) et tend vers \\(\\frac\\pi2\\) : asymptote horizontale \\(y=\\frac\\pi2\\)." },
  { id: "q11", q: "Pour quels \\(x\\) a-t-on \\(\\arcsin(\\sin x)=x\\) ?", c: ["pour tout réel \\(x\\)", "seulement pour \\(x\\in\\left[-\\frac\\pi2,\\frac\\pi2\\right]\\)", "seulement pour \\(x\\in[0,\\pi]\\)", "seulement pour \\(x\\in[-1,1]\\)"], r: 1, e: "\\(\\arcsin\\) est la réciproque de la restriction de \\(\\sin\\) à \\([-\\frac\\pi2,\\frac\\pi2]\\) : l'égalité n'y est vraie que sur cet intervalle." },
  { id: "q12", q: "Que vaut \\(\\sin(\\arccos x)\\) pour \\(x\\in[-1,1]\\) ?", c: ["\\(x\\)", "\\(\\sqrt{1-x^2}\\)", "\\(-\\sqrt{1-x^2}\\)", "\\(1-x^2\\)"], r: 1, e: "Avec \\(\\theta=\\arccos x\\in[0,\\pi]\\), \\(\\sin\\theta\\ge0\\) et \\(\\sin^2\\theta=1-x^2\\) : \\(\\sin\\theta=\\sqrt{1-x^2}\\)." },
  { id: "q13", q: "Quelle est la dérivée de \\(f(x)=\\arctan(2x)\\) ?", c: ["\\(\\dfrac1{1+4x^2}\\)", "\\(\\dfrac2{1+4x^2}\\)", "\\(\\dfrac2{1+2x^2}\\)", "\\(\\dfrac{2}{\\sqrt{1-4x^2}}\\)"], r: 1, e: "\\((\\arctan u)'=\\dfrac{u'}{1+u^2}\\) avec \\(u=2x\\), \\(u'=2\\), \\(u^2=4x^2\\) : \\(\\dfrac{2}{1+4x^2}\\)." },
  { id: "q14", q: "Pourquoi \\(\\arcsin\\) n'est-elle pas dérivable en 1 ?", c: ["parce qu'elle n'est pas continue en 1", "parce que \\(\\sin'(\\frac\\pi2)=\\cos\\frac\\pi2=0\\) : la tangente est verticale", "parce qu'elle n'est pas définie en 1", "elle est dérivable en 1"], r: 1, e: "\\(\\arcsin(1)=\\frac\\pi2\\) et \\(\\sin'(\\frac\\pi2)=0\\) : d'après le théorème de la bijection, la réciproque a une tangente verticale (\\(\\frac1{\\sqrt{1-y^2}}\\to+\\infty\\))." },
], qcm));

const exemple = {
  titre: "Calculer \\(\\arccos\\!\\big(\\cos\\tfrac{7\\pi}4\\big)\\) et dériver \\(\\arcsin(x^2)\\)",
  enonce: r`<p>(1) Calculer \(\arccos\left(\cos\frac{7\pi}4\right)\). (2) Donner l'ensemble de dérivabilité et la dérivée de \(g(x)=\arcsin(x^2)\).</p>`,
  corrige: r`
<p><b>(1) Étape 1 : la valeur.</b> \(\cos\frac{7\pi}4=\cos\left(2\pi-\frac\pi4\right)=\cos\left(-\frac\pi4\right)=\cos\frac\pi4=\frac{\sqrt2}2\).</p>
<p><b>Étape 2 : l'angle dans le bon intervalle.</b> On cherche \(\theta\in[0,\pi]\) avec \(\cos\theta=\frac{\sqrt2}2\) : c'est \(\frac\pi4\) (valeur remarquable). Donc \(\arccos\left(\cos\frac{7\pi}4\right)=\boxed{\dfrac\pi4}\). <i>(Surtout pas \(\frac{7\pi}4\) : il n'est pas dans \([0,\pi]\).)</i></p>
<p><b>(2) Étape 1 : où \(g\) existe.</b> \(\arcsin(x^2)\) demande \(x^2\in[-1,1]\), soit \(x^2\le1\), soit \(x\in[-1,1]\).</p>
<p><b>Étape 2 : où \(g\) est dérivable.</b> \(\arcsin\) n'est dérivable qu'en \(]-1,1[\) : il faut \(x^2<1\), soit \(x\in\,]-1,1[\). (En \(\pm1\), \(g\) existe mais n'est pas dérivable.)</p>
<p><b>Étape 3 : la dérivée.</b> \((\arcsin u)'=\dfrac{u'}{\sqrt{1-u^2}}\) avec \(u=x^2\), \(u'=2x\) : \(g'(x)=\dfrac{2x}{\sqrt{1-x^4}}\) pour \(x\in\,]-1,1[\).</p>
<p><b>À retenir :</b> pour une composée \(\arccos(\cos x)\), on commence par la <b>valeur</b> ; pour une dérivée, on distingue <b>l'existence</b> (bornes comprises) et la <b>dérivabilité</b> (bornes exclues pour \(\arcsin\) et \(\arccos\)).</p>`,
};

const exos = [
  { id: "e1", titre: "Exprimer sans fonction trigonométrique", enonce: r`<p>Exprimer sans fonction trigonométrique : (1) \(\sin(\arccos x)\) pour \(x\in[-1,1]\) ; (2) \(\tan(\arcsin x)\) pour \(x\in\,]-1,1[\) ; (3) \(\cos(\arctan x)\) pour \(x\in\mathbb{R}\).</p>`, indice: "Pose \\(\\theta\\) = l'angle (par exemple \\(\\theta=\\arccos x\\)), écris \\(\\cos\\theta=x\\) et utilise \\(\\cos^2+\\sin^2=1\\), puis le signe imposé par l'intervalle de \\(\\theta\\).", corrige: r`<p>(1) \(\theta=\arccos x\in[0,\pi]\), \(\cos\theta=x\), \(\sin\theta\ge0\) : \(\sin\theta=\sqrt{1-x^2}\).</p>
<p>(2) \(\theta=\arcsin x\in]-\frac\pi2,\frac\pi2[\), \(\sin\theta=x\), \(\cos\theta>0\) : \(\cos\theta=\sqrt{1-x^2}\), donc \(\tan\theta=\dfrac x{\sqrt{1-x^2}}\).</p>
<p>(3) \(\theta=\arctan x\in]-\frac\pi2,\frac\pi2[\), \(\tan\theta=x\), \(\cos\theta>0\). Comme \(1+\tan^2\theta=\dfrac1{\cos^2\theta}\), \(\cos\theta=\dfrac1{\sqrt{1+x^2}}\).</p>` },
  { id: "e2", titre: "Simplifier des composées", enonce: r`<p>Simplifier (réponses en fonction de \(\pi\)) : (a) \(\arccos\left(\cos\frac{5\pi}3\right)\) ; (b) \(\arcsin\left(\sin\frac{7\pi}6\right)\) ; (c) \(\arcsin\left(\sin\frac{3\pi}4\right)\) ; (d) \(\arccos\left(\cos\left(-\frac\pi5\right)\right)\) ; (e) \(\arctan\left(\tan\frac{3\pi}4\right)\).</p>`, indice: "Calcule d'abord la valeur du cos/sin/tan, puis cherche l'angle dans le bon intervalle.", corrige: r`<ol type="a"><li>\(\cos\frac{5\pi}3=\frac12\) : \(\boxed{\frac\pi3}\).</li><li>\(\sin\frac{7\pi}6=-\frac12\) : \(\boxed{-\frac\pi6}\).</li><li>\(\sin\frac{3\pi}4=\frac{\sqrt2}2\) : \(\boxed{\frac\pi4}\).</li><li>\(\cos\) est paire : \(\boxed{\frac\pi5}\).</li><li>\(\tan\frac{3\pi}4=-1\) ; l'angle de \(]-\frac\pi2,\frac\pi2[\) de tangente \(-1\) est \(-\frac\pi4\) : \(\boxed{-\frac\pi4}\).</li></ol>` },
  { id: "e3", titre: "Dérivabilité et dérivées", enonce: r`<p>Donner l'ensemble de dérivabilité et la dérivée de : (a) \(f(x)=\arctan(2x)\) ; (b) \(g(x)=\arcsin(x^2)\) ; (c) \(h(x)=\arccos(e^x)\).</p>`, indice: "Applique \\((\\arctan u)'=\\frac{u'}{1+u^2}\\), \\((\\arcsin u)'=\\frac{u'}{\\sqrt{1-u^2}}\\), \\((\\arccos u)'=-\\frac{u'}{\\sqrt{1-u^2}}\\), et regarde où \\(|u|<1\\).", corrige: r`<ol type="a"><li>\(\mathbb{R}\) ; \(f'(x)=\dfrac2{1+4x^2}\).</li>
<li>\(x\in\,]-1,1[\) ; \(g'(x)=\dfrac{2x}{\sqrt{1-x^4}}\).</li>
<li>Il faut \(e^x<1\) : \(x<0\) ; \(h'(x)=-\dfrac{e^x}{\sqrt{1-e^{2x}}}\).</li></ol>` },
  { id: "e4", titre: "Valeurs remarquables", enonce: r`<p>Calculer (en fonction de \(\pi\)) : \(\arccos\frac{\sqrt2}2\), \(\arcsin\left(-\frac12\right)\), \(\arctan(-1)\), \(\arccos\left(-\frac12\right)\), \(\arccos\frac12\), \(\arcsin\frac{\sqrt2}2\), \(\arctan\sqrt3\).</p>`, indice: "Utilise le tableau des valeurs remarquables et les symétries (parité, \\(\\arccos(-y)=\\pi-\\arccos y\\)).", corrige: r`<p>\(\arccos\frac{\sqrt2}2=\frac\pi4\) ; \(\arcsin(-\frac12)=-\frac\pi6\) ; \(\arctan(-1)=-\frac\pi4\) ; \(\arccos(-\frac12)=\pi-\frac\pi3=\frac{2\pi}3\) ; \(\arccos\frac12=\frac\pi3\) ; \(\arcsin\frac{\sqrt2}2=\frac\pi4\) ; \(\arctan\sqrt3=\frac\pi3\).</p>` },
  { id: "e5", titre: "Étude de \\(\\arcsin\\!\\big(\\frac{x^2-1}{x^2+1}\\big)\\)", enonce: r`<p>Soit \(f(x)=\arcsin\left(\dfrac{x^2-1}{x^2+1}\right)\). Calculer \(f'\) sur \(\mathbb{R}^*\), puis en déduire une expression simple de \(f\).</p>`, indice: "Pose \\(u=\\frac{x^2-1}{x^2+1}\\), calcule \\(1-u^2\\) : tu dois trouver un carré parfait. Attention à \\(\\sqrt{x^2}=|x|\\).", corrige: r`<p>\(u=\dfrac{x^2-1}{x^2+1}=1-\dfrac2{x^2+1}\), donc \(u'=\dfrac{4x}{(x^2+1)^2}\). Puis \(1-u^2=\dfrac{(x^2+1)^2-(x^2-1)^2}{(x^2+1)^2}=\dfrac{4x^2}{(x^2+1)^2}\), donc \(\sqrt{1-u^2}=\dfrac{2|x|}{x^2+1}\).</p>
<p>\(f'(x)=\dfrac{u'}{\sqrt{1-u^2}}=\dfrac{4x}{(x^2+1)^2}\cdot\dfrac{x^2+1}{2|x|}=\dfrac{2x}{|x|(x^2+1)}=\dfrac{2\,\mathrm{sgn}(x)}{1+x^2}\). Donc \(f'=\dfrac{2}{1+x^2}\) si \(x>0\) (c'est la dérivée de \(2\arctan x\)) et \(-\dfrac2{1+x^2}\) si \(x<0\).</p>
<p>Constantes : \(f(1)=\arcsin0=0=2\arctan1-\frac\pi2\). Donc \(f(x)=2\arctan x-\dfrac\pi2\) pour \(x>0\). \(f\) est paire, donc \(f(x)=2\arctan|x|-\dfrac\pi2\) pour tout \(x\ne0\).</p>` },
  { id: "e6", titre: "Deux identités", enonce: r`<p>(1) Montrer que \(\arccos x+\arcsin x=\dfrac\pi2\) sur \([-1,1]\). (2) Calculer \(\arctan x+\arctan\dfrac1x\) pour \(x\in\mathbb{R}^*\).</p>`, indice: "Dérive la somme sur l'intervalle ouvert, trouve la constante, puis vérifie aux bornes. Pour (2), la constante peut dépendre du signe de \\(x\\).", corrige: r`<p>(1) Sur \(]-1,1[\), la dérivée de \(\arccos x+\arcsin x\) est \(-\frac1{\sqrt{1-x^2}}+\frac1{\sqrt{1-x^2}}=0\) : constante. En \(x=0\) : \(\frac\pi2+0=\frac\pi2\). Aux bornes : \(\arccos1+\arcsin1=0+\frac\pi2\) et \(\arccos(-1)+\arcsin(-1)=\pi-\frac\pi2\) : vrai.</p>
<p>(2) \(\varphi(x)=\arctan x+\arctan\frac1x\), \(\varphi'(x)=\frac1{1+x^2}+\frac{-1/x^2}{1+1/x^2}=\frac1{1+x^2}-\frac1{x^2+1}=0\) sur chaque intervalle \(]0,+\infty[\) et \(]-\infty,0[\). Sur \(]0,+\infty[\), \(\varphi(1)=\frac\pi4+\frac\pi4=\frac\pi2\). Sur \(]-\infty,0[\), \(\varphi(-1)=-\frac\pi2\) (impaire). La constante change avec le signe !</p>` },
  { id: "e7", titre: "Retrouver \\(\\arcsin\\)", enonce: r`<p>Soit \(f(x)=\arctan\left(\dfrac x{\sqrt{1-x^2}}\right)\) sur \(]-1,1[\). Montrer que \(f'(x)=\dfrac1{\sqrt{1-x^2}}\), puis que \(f=\arcsin\).</p>`, indice: "\\(\\frac{x}{\\sqrt{1-x^2}}=x(1-x^2)^{-1/2}\\). Calcule \\(1+u^2\\) : tu dois trouver \\(\\frac1{1-x^2}\\).", corrige: r`<p>\(u=\dfrac x{\sqrt{1-x^2}}\), \(1+u^2=\dfrac{1-x^2+x^2}{1-x^2}=\dfrac1{1-x^2}\). \(u'=(1-x^2)^{-1/2}+x^2(1-x^2)^{-3/2}=(1-x^2)^{-3/2}\). Alors \(f'=\dfrac{u'}{1+u^2}=(1-x^2)\cdot(1-x^2)^{-3/2}=\dfrac1{\sqrt{1-x^2}}\).</p>
<p>\(f\) et \(\arcsin\) ont la même dérivée sur l'intervalle \(]-1,1[\) : elles diffèrent d'une constante. En \(0\) : \(f(0)=\arctan0=0=\arcsin0\). Donc \(f=\arcsin\) sur \(]-1,1[\). \(\square\)</p>` },
  { id: "e8", titre: "Tracer deux composées", enonce: r`<p>Donner l'expression de \(\arcsin(\sin x)\) et de \(\arccos(\cos x)\) sur \([0,2\pi]\), puis dessiner leurs graphes sur \([-2\pi,2\pi]\).</p>`, indice: "\\(\\arccos(\\cos x)=x\\) sur \\([0,\\pi]\\) ; sur \\([\\pi,2\\pi]\\), \\(\\cos x=\\cos(2\\pi-x)\\) et \\(2\\pi-x\\in[0,\\pi]\\).", corrige: r`<p><b>\(\arccos(\cos x)\) sur \([0,2\pi]\)</b> : \(=x\) sur \([0,\pi]\) ; \(=2\pi-x\) sur \([\pi,2\pi]\). Zigzag entre 0 et \(\pi\), paire, \(2\pi\)-périodique.</p>
<p><b>\(\arcsin(\sin x)\) sur \([0,2\pi]\)</b> : \(=x\) sur \([0,\frac\pi2]\) ; \(=\pi-x\) sur \([\frac\pi2,\frac{3\pi}2]\) (car \(\sin x=\sin(\pi-x)\) et \(\pi-x\in[-\frac\pi2,\frac\pi2]\)) ; \(=x-2\pi\) sur \([\frac{3\pi}2,2\pi]\). Zigzag entre \(-\frac\pi2\) et \(\frac\pi2\), impaire, \(2\pi\)-périodique.</p>
<p>Les deux graphes sont des « dents de scie » faites de segments de pente \(\pm1\) (voir la figure du cours, partie 4.2).</p>` },
];

export default {
  id: "calc1-5",
  duree: "environ 50 min de lecture",
  objectifs: [
    "Définir arccos, arcsin et arctan (ensembles de départ et d'arrivée) et connaître leurs dérivées.",
    "Calculer les valeurs remarquables et utiliser les symétries (parité, \\(\\arccos(-y)=\\pi-\\arccos y\\)).",
    "Simplifier \\(\\arccos(\\cos x)\\), \\(\\arcsin(\\sin x)\\), \\(\\arctan(\\tan x)\\) sans se tromper d'intervalle.",
    "Dériver une composée contenant arccos, arcsin ou arctan, en précisant l'ensemble de dérivabilité.",
    "Utiliser les relations \\(\\arccos x+\\arcsin x=\\frac\\pi2\\) et \\(\\sin(\\arccos x)=\\sqrt{1-x^2}\\).",
  ],
  savoirFaire: [
    "Connaître le cercle trigonométrique, \\(\\sin\\), \\(\\cos\\), \\(\\tan\\) et leurs valeurs en \\(0,\\frac\\pi6,\\frac\\pi4,\\frac\\pi3,\\frac\\pi2\\).",
    "Connaître la parité, la périodicité et les symétries (\\(\\cos(-x)=\\cos x\\), \\(\\sin(\\pi-x)=\\sin x\\)).",
    "Utiliser le théorème de la bijection et la dérivée d'une réciproque (cours 4).",
    "Dériver une composée (cours 2) et connaître \\(\\sqrt{x^2}=|x|\\).",
    "Savoir qu'une fonction de dérivée nulle sur un intervalle est constante.",
  ],
  cours, controles, exemple, exos,
};
