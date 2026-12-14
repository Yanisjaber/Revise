// Cours « Langage mathématique et récurrence » (Math1-calc1, cours 1). Rédigé de zéro pour un lecteur de niveau bas :
// chaque terme est expliqué, chaque méthode est illustrée. Sources (séances d'origine, jamais modifiées) :
// calc1 cm-1 et la partie « méthodes de raisonnement » de td-1 (la partie dérivées de td-1 est au cours 2).
const r = String.raw;

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Une démonstration, c'est un enchaînement d'étapes dont chacune est <b>sûre</b>. Pour qu'elle le soit, les mathématiques utilisent un langage très précis : chaque mot (« et », « ou », « tout », « il existe », « si… alors… ») a <b>un seul sens</b>, contrairement au français de tous les jours.<br>Ce cours t'apprend ce langage, puis les <b>5 méthodes</b> pour prouver quelque chose, puis la plus importante pour les suites et les sommes : la <b>récurrence</b>.</div>

<h3>1. Assertions et connecteurs</h3>
<div class="def"><span class="bt">Définition · Assertion</span>Une <b>assertion</b> (ou <b>proposition</b>) est une phrase mathématique qui est soit <b>vraie</b>, soit <b>fausse</b>, jamais les deux. On les note par des lettres : \(P\), \(Q\)…<br>
<i>Exemples :</i> « 3 est un nombre pair » est une assertion (fausse). « \(x+1=4\) » n'en est pas une tant qu'on ne sait pas qui est \(x\) : c'est un <b>prédicat</b> (une phrase qui dépend d'une variable).</div>

<p>Les <b>connecteurs</b> servent à fabriquer de nouvelles assertions à partir d'anciennes :</p>
<table class="tbl">
<tr><th>Connecteur</th><th>Se lit</th><th>Est vraie quand…</th></tr>
<tr><td><b>non P</b></td><td>négation de P</td><td>P est fausse (et inversement)</td></tr>
<tr><td><b>P et Q</b></td><td>P et Q</td><td>P <b>et</b> Q sont vraies toutes les deux</td></tr>
<tr><td><b>P ou Q</b></td><td>P ou Q</td><td>au moins une des deux est vraie, <b>y compris les deux</b></td></tr>
<tr><td><b>P ⇒ Q</b></td><td>P implique Q ; si P alors Q</td><td>voir la table ci-dessous</td></tr>
<tr><td><b>P ⇔ Q</b></td><td>P équivaut à Q ; P si et seulement si Q</td><td>P et Q sont <b>toutes les deux vraies ou toutes les deux fausses</b></td></tr>
</table>
<div class="warn"><span class="bt">Attention</span>Le « ou » mathématique est <b>inclusif</b> : « P ou Q » reste vrai si les deux sont vraies. Ce n'est pas le « fromage <i>ou</i> dessert » du restaurant (où il faut choisir).</div>

<h4>La table de vérité : l'outil de base</h4>
<p>Pour savoir quand une assertion est vraie, on liste <b>tous</b> les cas possibles (V = vrai, F = faux) :</p>
<table class="tbl">
<tr><th>P</th><th>Q</th><th>non P</th><th>P et Q</th><th>P ou Q</th><th>P ⇒ Q</th><th>P ⇔ Q</th></tr>
<tr><td>V</td><td>V</td><td>F</td><td>V</td><td>V</td><td>V</td><td>V</td></tr>
<tr><td>V</td><td>F</td><td>F</td><td>F</td><td>V</td><td><b>F</b></td><td>F</td></tr>
<tr><td>F</td><td>V</td><td>V</td><td>F</td><td>V</td><td>V</td><td>F</td></tr>
<tr><td>F</td><td>F</td><td>V</td><td>F</td><td>F</td><td>V</td><td>V</td></tr>
</table>

<h4>L'implication, expliquée avec une promesse</h4>
<p>La colonne « P ⇒ Q » déroute tout le monde, surtout les deux dernières lignes.</p>
<div class="ex"><span class="bt">Pour comprendre · la promesse</span>« <i>Si tu as 18, alors je t'offre un café</i> » (P : « tu as 18 », Q : « je t'offre un café »). Quand est-ce que j'ai <b>menti</b> ? Une seule fois : tu as 18 <b>et</b> pas de café (ligne 2). Si tu n'as pas 18, je n'ai rien promis pour ce cas : la promesse n'est pas brisée, que je t'offre un café ou non. Donc <b>« faux implique n'importe quoi » est vrai</b>.</div>
<div class="retenir"><span class="bt">À retenir</span><b>P ⇒ Q n'est fausse que quand P est vraie et Q fausse.</b></div>
<div class="def"><span class="bt">Vocabulaire · condition nécessaire, condition suffisante</span>Dans « P ⇒ Q » : \(P\) est une <b>condition suffisante</b> (il suffit que \(P\) soit vraie pour que \(Q\) le soit) et \(Q\) une <b>condition nécessaire</b> (si \(Q\) est fausse, \(P\) ne peut pas être vraie).<br><i>Exemple :</i> « être à Toulouse ⇒ être en France ». Être à Toulouse <b>suffit</b> pour être en France ; être en France est <b>nécessaire</b> pour être à Toulouse.</div>

<figure>
<svg viewBox="0 0 560 230" style="width:100%;max-width:560px" role="img" aria-label="P est contenu dans Q">
<rect x="10" y="10" width="540" height="210" rx="12" fill="none" stroke="var(--line)"/>
<ellipse cx="200" cy="120" rx="170" ry="85" fill="var(--accbg)" stroke="var(--acc)" stroke-width="2"/>
<ellipse cx="200" cy="130" rx="80" ry="45" fill="var(--okbg)" stroke="var(--ok)" stroke-width="2"/>
<text x="200" y="136" text-anchor="middle" fill="var(--ok)" font-weight="700" font-size="15">P vraie</text>
<text x="200" y="60" text-anchor="middle" fill="var(--acc)" font-weight="700" font-size="15">Q vraie</text>
<text x="400" y="70" fill="currentColor" font-size="13">Les cas où P est vraie</text>
<text x="400" y="88" fill="currentColor" font-size="13">sont <tspan font-weight="700">tous</tspan> des cas où</text>
<text x="400" y="106" fill="currentColor" font-size="13">Q est vraie : P ⇒ Q.</text>
<text x="400" y="140" fill="currentColor" font-size="13">En dehors de Q (Q fausse),</text>
<text x="400" y="158" fill="currentColor" font-size="13">P est forcément fausse :</text>
<text x="400" y="176" fill="currentColor" font-size="13">c'est la <tspan font-weight="700">contraposée</tspan>.</text>
</svg>
<figcaption class="small muted">« P ⇒ Q » se lit comme « P est un cas particulier de Q » : le petit ensemble est dans le grand.</figcaption>
</figure>

<h4>Réciproque et contraposée : à ne pas confondre</h4>
<div class="two">
<div class="no"><span class="bt">Réciproque · pas équivalente</span>La réciproque de « P ⇒ Q » est « <b>Q ⇒ P</b> ».<br>« S'il pleut, la rue est mouillée » est vrai, mais « si la rue est mouillée, il pleut » est faux (un camion-citerne est passé).</div>
<div class="yes"><span class="bt">Contraposée · équivalente</span>La contraposée de « P ⇒ Q » est « <b>non Q ⇒ non P</b> ».<br>« Si la rue n'est pas mouillée, alors il ne pleut pas ». Voir le dessin : en dehors du grand ensemble, on est forcément en dehors du petit.</div>
</div>

<h4>Les négations à connaître par cœur</h4>
<table class="tbl">
<tr><th>Assertion</th><th>Sa négation</th></tr>
<tr><td>P et Q</td><td>non P <b>ou</b> non Q</td></tr>
<tr><td>P ou Q</td><td>non P <b>et</b> non Q</td></tr>
<tr><td>P ⇒ Q</td><td><b>P et non Q</b> (le seul cas où l'implication est fausse)</td></tr>
<tr><td>P ⇔ Q</td><td>(P et non Q) ou (Q et non P)</td></tr>
</table>
<div class="thm"><span class="bt">Lois de De Morgan</span>Les deux premières lignes sont les <b>lois de De Morgan</b> : pour nier, on change « et » en « ou » (et « ou » en « et ») et on nie chaque morceau.<br><i>Exemple :</i> la négation de « il fait beau <b>et</b> je suis libre » est « il ne fait pas beau <b>ou</b> je ne suis pas libre ».</div>

<h3>2. Les quantificateurs</h3>
<div class="def"><span class="bt">Définition · Quantificateurs</span>Un <b>quantificateur</b> dit « pour combien d'éléments » une phrase est vraie :
<ul>
<li><b>∀</b> se lit « <b>pour tout</b> » (le A de « All » renversé). \(\forall x\in\mathbb{R},\ x^2\ge 0\) : le carré de n'importe quel réel est positif ou nul.</li>
<li><b>∃</b> se lit « <b>il existe (au moins un)</b> » (le E de « Exists » renversé). \(\exists x\in\mathbb{R},\ x^2=4\) : au moins un réel a pour carré 4 (en fait deux : 2 et −2). On écrit <b>∃!</b> pour « il existe un <b>unique</b> ».</li>
</ul></div>
<div class="note"><span class="bt">Rappel · les ensembles de nombres</span>\(\mathbb{N}\) : entiers naturels (0, 1, 2…) · \(\mathbb{Z}\) : entiers relatifs (… −1, 0, 1…) · \(\mathbb{Q}\) : fractions \(\frac pq\) · \(\mathbb{R}\) : tous les réels · \(\mathbb{N}^*\) : \(\mathbb{N}\) sans le 0.</div>

<h4>Nier une phrase avec quantificateurs</h4>
<div class="retenir"><span class="bt">Règle de négation</span><b>« pour tout » devient « il existe », « il existe » devient « pour tout », et on nie la fin.</b></div>
<ul>
<li>non(\(\forall x,\ P(x)\)) = \(\exists x,\ \text{non }P(x)\). « Tous les cygnes sont blancs » est niée par « il existe un cygne qui n'est pas blanc » (un seul cygne noir suffit).</li>
<li>non(\(\exists x,\ P(x)\)) = \(\forall x,\ \text{non }P(x)\). « Il existe un réel tel que \(x^2<0\) » est niée par « pour tout réel, \(x^2\ge 0\) ».</li>
</ul>
<div class="ex"><span class="bt">Exemple complet</span>non(\(\forall x\in\mathbb{R},\ x^2>x\)) = \(\exists x\in\mathbb{R},\ x^2\le x\).</div>
<div class="warn"><span class="bt">Attention</span>La négation de « &gt; » est « ≤ », <b>pas</b> « &lt; ».</div>

<h4>L'ordre des quantificateurs change tout</h4>
<p>Compare « <b>tout le monde</b> a <b>quelqu'un</b> qu'il aime » (chacun son amour, possiblement différent) et « <b>quelqu'un</b> est aimé de <b>tout le monde</b> » (une vedette unique). Ce n'est pas du tout la même phrase.</p>
<figure>
<svg viewBox="0 0 600 220" style="width:100%;max-width:600px" role="img" aria-label="ordre des quantificateurs">
<text x="130" y="22" text-anchor="middle" font-weight="700" fill="var(--ok)" font-size="14">∀x ∃y : x aime y</text>
<text x="450" y="22" text-anchor="middle" font-weight="700" fill="var(--ko,#c0392b)" font-size="14">∃y ∀x : tous aiment y</text>
<g fill="var(--accbg)" stroke="var(--acc)" stroke-width="1.5">
<circle cx="50" cy="60" r="14"/><circle cx="50" cy="110" r="14"/><circle cx="50" cy="160" r="14"/>
<circle cx="370" cy="60" r="14"/><circle cx="370" cy="110" r="14"/><circle cx="370" cy="160" r="14"/>
</g>
<g fill="var(--okbg)" stroke="var(--ok)" stroke-width="1.5">
<circle cx="210" cy="75" r="14"/><circle cx="210" cy="125" r="14"/><circle cx="210" cy="175" r="14"/>
<circle cx="530" cy="110" r="16"/>
</g>
<g stroke="var(--acc)" stroke-width="1.8" fill="none">
<line x1="64" y1="60" x2="196" y2="75"/><line x1="64" y1="110" x2="196" y2="175"/><line x1="64" y1="160" x2="196" y2="125"/>
<line x1="384" y1="60" x2="514" y2="105"/><line x1="384" y1="110" x2="514" y2="110"/><line x1="384" y1="160" x2="514" y2="115"/>
</g>
<text x="50" y="205" text-anchor="middle" font-size="12" fill="currentColor">les x</text><text x="210" y="205" text-anchor="middle" font-size="12" fill="currentColor">les y</text>
<text x="370" y="205" text-anchor="middle" font-size="12" fill="currentColor">les x</text><text x="530" y="205" text-anchor="middle" font-size="12" fill="currentColor">le y unique</text>
</svg>
<figcaption class="small muted">À gauche, chaque x a <b>son</b> y (des flèches vers des y différents) : c'est faisable. À droite, un <b>seul</b> y reçoit toutes les flèches : c'est beaucoup plus fort.</figcaption>
</figure>
<div class="ex"><span class="bt">Exemple dans ℝ</span>« pour tout \(x\), il existe \(y\) avec \(y>x\) » est <b>vrai</b> (prends \(y=x+1\)). Mais « il existe \(y\) tel que pour tout \(x\), \(y>x\) » est <b>faux</b> : aucun réel n'est plus grand que tous les autres.</div>
<div class="retenir"><span class="bt">À retenir</span>On <b>lit de gauche à droite</b> : ce qui vient après dépend de ce qui vient avant. Dans « \(\forall x,\ \exists y\) », le \(y\) peut dépendre de \(x\) ; dans « \(\exists y,\ \forall x\) », le \(y\) est choisi <b>avant</b> et ne dépend pas de \(x\).</div>

<h3>3. Les méthodes de preuve</h3>
<p>Voici les <b>5 méthodes</b>. Pour chacune : <b>quand l'utiliser</b> et <b>comment la rédiger</b>.</p>

<div class="meth"><div class="meth-h"><span class="n">1</span><b>Preuve directe</b><span class="when">Quand : le chemin est clair</span></div><div class="meth-b">
<p>On part des hypothèses et on enchaîne des étapes sûres jusqu'à la conclusion.</p>
<div class="ex"><span class="bt">Exemple</span><i>Montrer que « si \(n\) est pair, alors \(n^2\) est pair ».</i><br>Rappel : \(n\) pair signifie \(n=2k\) avec \(k\) entier.<br><b>Preuve.</b> Soit \(n\) pair, donc \(n=2k\). Alors \(n^2=4k^2=2\times(2k^2)\), c'est le double d'un entier : \(n^2\) est pair. \(\square\)</div></div></div>

<div class="meth"><div class="meth-h"><span class="n">2</span><b>Contraposée</b><span class="when">Quand : « non Q ⇒ non P » est plus facile</span></div><div class="meth-b">
<p>Prouver « P ⇒ Q » est pénible, mais « non Q ⇒ non P » est facile (souvent quand Q est une négation ou un « pair »). On prouve la contraposée : c'est équivalent. Rédaction type : « <i>Montrons la contraposée : …</i> ».</p>
<div class="ex"><span class="bt">Exemple</span><i>« Si \(n^2\) est pair, alors \(n\) est pair ».</i> Contraposée : « si \(n\) est impair, alors \(n^2\) est impair ».<br><b>Preuve.</b> Soit \(n\) impair, \(n=2k+1\). Alors \(n^2=4k^2+4k+1=2(2k^2+2k)+1\) : c'est un nombre impair. \(\square\)</div></div></div>

<div class="meth"><div class="meth-h"><span class="n">3</span><b>Raisonnement par l'absurde</b><span class="when">Quand : on ne voit pas de preuve directe</span></div><div class="meth-b">
<p>On veut prouver une assertion \(A\). On <b>suppose que \(A\) est fausse</b> et on en déduit une <b>contradiction</b> (quelque chose d'impossible). Donc \(A\) était vraie.</p>
<div class="ex"><span class="bt">Exemple célèbre · √2 est irrationnel (n'est pas une fraction)</span><b>Preuve.</b> Supposons le contraire : \(\sqrt2=\frac pq\) avec \(p,q\) entiers et la fraction <b>irréductible</b> (simplifiée au maximum). En élevant au carré : \(p^2=2q^2\), donc \(p^2\) est pair, donc \(p\) est pair (méthode 2) : \(p=2k\). Alors \(4k^2=2q^2\), soit \(q^2=2k^2\), donc \(q^2\) est pair, donc \(q\) est pair. Mais alors \(p\) et \(q\) sont tous les deux pairs : la fraction n'est pas irréductible. <b>Contradiction.</b> \(\square\)</div></div></div>

<div class="meth"><div class="meth-h"><span class="n">4</span><b>Contre-exemple</b><span class="when">Quand : prouver qu'un « pour tout » est faux</span></div><div class="meth-b">
<p>Il suffit d'<b>un seul</b> élément qui ne marche pas (c'est la négation de ∀).</p>
<div class="ex"><span class="bt">Exemple</span>« \(\forall x\in\mathbb{R},\ x^2>x\) » est fausse : pour \(x=\frac12\), \(x^2=\frac14<\frac12\).</div>
<div class="warn"><span class="bt">Attention</span>Un exemple qui marche ne prouve <b>jamais</b> un « pour tout » ; seul un contre-exemple prouve qu'il est faux.</div></div></div>

<div class="meth"><div class="meth-h"><span class="n">5</span><b>Disjonction de cas</b><span class="when">Quand : la preuve dépend de la situation</span></div><div class="meth-b">
<p>On découpe en cas qui <b>couvrent toutes les possibilités</b>, et on traite chaque cas.</p>
<div class="ex"><span class="bt">Exemple</span><i>\(n(n+1)\) est pair pour tout entier \(n\).</i><br><b>Cas 1 :</b> \(n\) pair, alors \(n(n+1)\) contient le facteur pair \(n\), donc est pair.<br><b>Cas 2 :</b> \(n\) impair, alors \(n+1\) est pair, donc \(n(n+1)\) est pair.<br>Tous les cas sont couverts. \(\square\)</div></div></div>

<h3>4. La récurrence</h3>
<p>On veut montrer qu'une propriété \(P(n)\) est vraie pour <b>tous</b> les entiers \(n\ge n_0\) (infiniment nombreux !). Impossible de vérifier un par un. L'idée : l'<b>effet domino</b>.</p>
<figure>
<svg viewBox="0 0 620 170" style="width:100%;max-width:620px" role="img" aria-label="effet domino de la récurrence">
<g>
<rect x="30" y="50" width="26" height="70" rx="3" fill="var(--okbg)" stroke="var(--ok)" stroke-width="2" transform="rotate(32 56 120)"/>
<rect x="110" y="50" width="26" height="70" rx="3" fill="var(--accbg)" stroke="var(--acc)" stroke-width="2"/>
<rect x="190" y="50" width="26" height="70" rx="3" fill="var(--accbg)" stroke="var(--acc)" stroke-width="2"/>
<rect x="270" y="50" width="26" height="70" rx="3" fill="var(--accbg)" stroke="var(--acc)" stroke-width="2"/>
<rect x="350" y="50" width="26" height="70" rx="3" fill="var(--accbg)" stroke="var(--acc)" stroke-width="2"/>
<rect x="430" y="50" width="26" height="70" rx="3" fill="var(--accbg)" stroke="var(--acc)" stroke-width="2"/>
</g>
<defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--acc)"/></marker></defs>
<g stroke="var(--acc)" stroke-width="2" fill="none" marker-end="url(#arr)">
<path d="M70 42 Q92 28 114 42"/><path d="M150 42 Q172 28 194 42"/><path d="M230 42 Q252 28 274 42"/><path d="M310 42 Q332 28 354 42"/><path d="M390 42 Q412 28 434 42"/>
</g>
<line x1="15" y1="122" x2="590" y2="122" stroke="currentColor" stroke-width="2"/>
<g font-size="13" fill="currentColor" text-anchor="middle">
<text x="55" y="146">P(n₀)</text><text x="123" y="146">P(n₀+1)</text><text x="203" y="146">P(n₀+2)</text><text x="283" y="146">P(n₀+3)</text><text x="363" y="146">P(n₀+4)</text><text x="443" y="146">…</text>
</g>
<text x="55" y="14" text-anchor="middle" font-weight="700" fill="var(--ok)" font-size="13">1. Initialisation :</text>
<text x="55" y="30" text-anchor="middle" fill="var(--ok)" font-size="12">le 1er tombe</text>
<text x="340" y="14" text-anchor="middle" font-weight="700" fill="var(--acc)" font-size="13">2. Hérédité : si le domino n tombe, il fait tomber le domino n+1</text>
</svg>
<figcaption class="small muted">Si le <b>premier</b> domino tombe (initialisation) et si <b>chaque domino fait tomber le suivant</b> (hérédité), alors <b>tous</b> tombent.</figcaption>
</figure>

<h4>4.1 Récurrence simple : la recette</h4>
<ol class="steps">
<li><b>Énoncer</b> la propriété : « Pour \(n\in\mathbb{N}\), on note \(P(n)\) la propriété : … ».</li>
<li><b>Initialisation</b> : vérifier \(P(n_0)\) (au premier rang, souvent \(n_0=0\) ou \(1\)), en calculant les deux côtés.</li>
<li><b>Hérédité</b> : « Soit \(n\ge n_0\) fixé. <b>Supposons \(P(n)\) vraie</b> (hypothèse de récurrence). Montrons \(P(n+1)\). » On part de \(P(n+1)\) et on fait apparaître \(P(n)\) pour utiliser l'hypothèse.</li>
<li><b>Conclusion</b> : « Par récurrence, \(P(n)\) est vraie pour tout \(n\ge n_0\). »</li>
</ol>
<div class="ex"><span class="bt">Exemple · montrons que pour tout \(n\ge1\), \(1+2+\dots+n=\dfrac{n(n+1)}{2}\)</span>
<b>Initialisation</b> (\(n=1\)) : à gauche 1, à droite \(\frac{1\times2}{2}=1\). Vrai.<br>
<b>Hérédité.</b> Soit \(n\ge1\) tel que \(1+\dots+n=\frac{n(n+1)}{2}\). Alors
\[1+\dots+n+(n+1)=\frac{n(n+1)}{2}+(n+1)=\frac{n(n+1)+2(n+1)}{2}=\frac{(n+1)(n+2)}{2}.\]
C'est exactement la formule au rang \(n+1\).<br>
<b>Conclusion.</b> Par récurrence, la formule est vraie pour tout \(n\ge1\). \(\square\)</div>
<div class="warn"><span class="bt">Les 3 pièges classiques</span>
<ol>
<li><b>Oublier l'initialisation</b> : l'hérédité seule ne prouve rien. La propriété « \(n=n+1\) » est héréditaire (si \(n=n+1\), en ajoutant 1 des deux côtés \(n+1=n+2\)), pourtant elle est fausse pour tout \(n\) : il n'y a pas de premier domino !</li>
<li><b>Supposer ce qu'on veut démontrer</b> : on suppose \(P(n)\), jamais \(P(n+1)\).</li>
<li><b>Écrire « pour tout \(n\) » dans l'hypothèse</b> : on suppose \(P(n)\) pour <b>un</b> \(n\) fixé, pas pour tous.</li>
</ol></div>

<h4>4.2 Récurrence forte (et double)</h4>
<p>Parfois le domino \(n+1\) a besoin de <b>plusieurs</b> dominos précédents, pas seulement du dernier.</p>
<div class="def"><span class="bt">Définition · Récurrence forte</span>L'hypothèse devient : « <b>\(P(k)\) est vraie pour tous les \(k\)</b> entre \(n_0\) et \(n\) ». On en déduit \(P(n+1)\).</div>
<ul>
<li><b>Cas typique : une suite</b> définie par \(u_{n+2}=\) (quelque chose avec \(u_{n+1}\) <b>et</b> \(u_n\)). Il faut alors <b>deux</b> initialisations (rangs 0 et 1), et on utilise \(P(n)\) et \(P(n+1)\) pour prouver \(P(n+2)\) : c'est la <b>récurrence double</b>.</li>
<li><b>Autre cas typique :</b> « tout entier \(\ge 2\) est un produit de nombres premiers ». Si \(n+1\) n'est pas premier, il s'écrit \(a\times b\) avec \(a,b\) plus petits que lui : on utilise l'hypothèse pour <b>\(a\) et \(b\)</b>, qui sont deux valeurs différentes de \(n+1\).</li>
</ul>
<div class="retenir"><span class="bt">Quelle récurrence choisir ?</span>Si la preuve de \(P(n+1)\) n'a besoin que de \(P(n)\) : <b>simple</b>. Si elle a besoin de \(P(n-1)\) ou de valeurs plus anciennes : <b>forte ou double</b>.</div>

<h3>5. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Ce qu'il faut savoir par cœur</span>
<ul class="sum">
<li>« P ⇒ Q » n'est fausse que si P vraie et Q fausse. <b>Contraposée = équivalente. Réciproque = pas équivalente.</b></li>
<li>non(∀) = ∃ non ; non(∃) = ∀ non ; non(et) = ou de non ; non(ou) = et de non ; non(P ⇒ Q) = P et non Q.</li>
<li>L'ordre « ∀ puis ∃ » ≠ « ∃ puis ∀ ».</li>
<li>5 méthodes : directe, contraposée, absurde, contre-exemple, disjonction de cas.</li>
<li>Récurrence : initialisation + hérédité + conclusion ; forte ou double si besoin de plusieurs prédécesseurs.</li>
</ul></div>
`;

const controles = [
  { id: "q1", q: "Quelle est la négation de « tous les étudiants ont validé le partiel » ?", c: ["aucun étudiant n'a validé le partiel", "tous les étudiants n'ont pas validé le partiel", "il existe un étudiant qui n'a pas validé le partiel", "il existe un étudiant qui a validé le partiel"], r: 2, e: "On change « tous » en « il existe » et on nie la suite. Un seul étudiant qui échoue suffit. L'option « aucun » est beaucoup trop forte, et « tous n'ont pas validé » est ambigu (elle peut vouloir dire « aucun »)." },
  { id: "q2", q: "L'implication « P ⇒ Q » est fausse exactement quand…", c: ["P est fausse et Q est vraie", "P est vraie et Q est fausse", "P et Q sont toutes les deux fausses", "P et Q sont différentes"], r: 1, e: "C'est la promesse brisée : on a la condition P, mais pas le résultat Q. Dans tous les autres cas, l'implication est vraie." },
  { id: "q3", q: "Si P est fausse, que peut-on dire de « P ⇒ Q » ?", c: ["elle est fausse", "elle est vraie, quelle que soit Q", "elle est vraie seulement si Q est vraie", "on ne peut pas savoir"], r: 1, e: "« Faux implique n'importe quoi » : la promesse n'est jamais brisée si la condition n'est pas remplie." },
  { id: "q4", q: "Quelle est la contraposée de « s'il pleut, alors la rue est mouillée » ?", c: ["si la rue est mouillée, alors il pleut", "s'il ne pleut pas, alors la rue n'est pas mouillée", "si la rue n'est pas mouillée, alors il ne pleut pas", "s'il pleut, alors la rue n'est pas mouillée"], r: 2, e: "Contraposée de P ⇒ Q : non Q ⇒ non P. A est la réciproque (qui n'est pas équivalente) et B est la « contraire » (aussi pas équivalente)." },
  { id: "q5", q: "Quelle est la négation de « ∀x ∈ ℝ, x² > 0 » ?", c: ["∀x ∈ ℝ, x² < 0", "∃x ∈ ℝ, x² < 0", "∃x ∈ ℝ, x² ≤ 0", "∀x ∈ ℝ, x² ≤ 0"], r: 2, e: "∀ devient ∃, et la négation de « > 0 » est « ≤ 0 » (et non « < 0 »). Cette négation est vraie : x = 0 convient." },
  { id: "q6", q: "Dans ℝ, laquelle de ces deux phrases est vraie ?", c: ["∃y ∈ ℝ, ∀x ∈ ℝ, y > x", "∀x ∈ ℝ, ∃y ∈ ℝ, y > x", "les deux", "aucune des deux"], r: 1, e: "Pour tout x, on peut prendre y = x + 1 : vrai. Mais aucun réel n'est plus grand que tous les autres : la première est fausse. L'ordre des quantificateurs change le sens." },
  { id: "q7", q: "Pour montrer qu'une phrase « pour tout x, … » est FAUSSE, il suffit de…", c: ["vérifier quelques valeurs de x pour lesquelles elle marche", "trouver un seul x pour lequel elle ne marche pas", "faire une récurrence", "supposer qu'elle est vraie"], r: 1, e: "C'est le contre-exemple : la négation de « ∀ » est « ∃ qui ne marche pas ». Des exemples qui marchent ne prouvent jamais un « pour tout »." },
  { id: "q8", q: "Quelle est la négation de « P ou Q » ?", c: ["non P ou non Q", "non P et non Q", "P et Q", "non P ⇒ non Q"], r: 1, e: "Loi de De Morgan : on change « ou » en « et » et on nie chaque morceau. Exemple : « il y a du pain ou du riz » est niée par « il n'y a ni pain, ni riz »." },
  { id: "q9", q: "Quelle est la négation de « P ⇒ Q » ?", c: ["non P ⇒ non Q", "Q ⇒ P", "P et non Q", "non P et Q"], r: 2, e: "P ⇒ Q est fausse seulement dans le cas « P vraie, Q fausse », donc sa négation est « P et non Q »." },
  { id: "q10", q: "Que fait-on dans un raisonnement par l'absurde ?", c: ["on suppose la conclusion vraie et on vérifie des exemples", "on suppose le contraire de ce qu'on veut prouver et on arrive à une contradiction", "on prouve la réciproque", "on teste le premier cas puis le suivant"], r: 1, e: "On nie ce qu'on veut démontrer, on en déduit quelque chose d'impossible : la négation était donc fausse, donc l'énoncé est vrai (exemple : √2 irrationnel)." },
  { id: "q11", q: "Dans une récurrence, l'hérédité consiste à…", c: ["vérifier P(0)", "supposer P(n) vraie pour un n fixé et démontrer P(n+1)", "supposer P(n+1) et démontrer P(n)", "vérifier P(n) pour beaucoup de valeurs de n"], r: 1, e: "On suppose P(n) (hypothèse de récurrence) pour un n quelconque fixé et on prouve P(n+1) : « si un domino tombe, le suivant tombe »." },
  { id: "q12", q: "La propriété « n = n + 1 » vérifie l'hérédité. Pourquoi n'est-elle pas vraie pour tout n ?", c: ["parce que l'hérédité est fausse", "parce qu'il manque l'initialisation : elle est fausse dès le premier rang", "parce qu'on n'a pas fait de récurrence forte", "elle est vraie pour tout n"], r: 1, e: "Sans premier domino qui tombe, l'effet domino ne démarre pas. Il faut toujours l'initialisation ET l'hérédité." },
  { id: "q13", q: "Quand utilise-t-on une récurrence forte ou double plutôt que simple ?", c: ["quand n est grand", "quand la preuve de P(n+1) a besoin de plusieurs rangs précédents (P(n) et P(n−1), …)", "quand il n'y a pas d'initialisation", "quand la propriété est fausse"], r: 1, e: "Exemple : u(n+2) dépend de u(n+1) et u(n). Il faut deux initialisations et on utilise l'hypothèse à deux rangs." },
  { id: "q14", q: "Que dit-on de la réciproque de « P ⇒ Q » ?", c: ["elle est toujours vraie si P ⇒ Q l'est", "c'est « Q ⇒ P » et elle n'est en général pas équivalente à « P ⇒ Q »", "c'est « non Q ⇒ non P »", "c'est la négation de P ⇒ Q"], r: 1, e: "La réciproque inverse les rôles. « Si c'est un carré alors c'est un rectangle » est vrai, mais pas la réciproque. C'est la contraposée qui est équivalente." },
];

// Répartit les bonnes réponses sur A, B, C, D (rotation fixe des choix, la bonne réponse suit).
controles.forEach((q, i) => { const k = (i * 3 + 1) % q.c.length, n = q.c.length; q.c = q.c.map((_, j) => q.c[(j - k + n) % n]); q.r = (q.r + k) % n; });

const exemple = {
  titre: "Récurrence : la somme des n premiers nombres impairs",
  enonce: r`<p>Montrer que pour tout entier \(n\ge1\) : \(1+3+5+\dots+(2n-1)=n^2\).</p>`,
  corrige: r`
<p><b>Étape 0 : lire l'énoncé.</b> La somme a \(n\) termes : le \(k\)-ième nombre impair est \(2k-1\). On veut montrer qu'elle vaut \(n^2\), pour <b>tous</b> les \(n\ge1\) : c'est typiquement un travail pour une <b>récurrence</b>.</p>
<p><b>Étape 1 : poser la propriété.</b> « Pour \(n\ge1\), on note \(P(n)\) : \(\displaystyle\sum_{k=1}^{n}(2k-1)=n^2\). »</p>
<p><b>Étape 2 : initialisation (n = 1).</b> À gauche : la somme n'a qu'un terme, \(2\times1-1=1\). À droite : \(1^2=1\). Les deux côtés sont égaux : \(P(1)\) est vraie.</p>
<p><b>Étape 3 : hérédité.</b> « Soit \(n\ge1\) fixé. On suppose \(P(n)\) : \(\sum_{k=1}^{n}(2k-1)=n^2\). Montrons \(P(n+1)\), c'est-à-dire \(\sum_{k=1}^{n+1}(2k-1)=(n+1)^2\). »<br>
<i>Astuce clé :</i> on sépare le <b>dernier terme</b> pour faire apparaître la somme du rang \(n\) :
\[\sum_{k=1}^{n+1}(2k-1)=\underbrace{\sum_{k=1}^{n}(2k-1)}_{=\,n^2\ \text{(hypothèse)}}+\underbrace{(2(n+1)-1)}_{=\,2n+1}=n^2+2n+1=(n+1)^2.\]
On reconnaît l'identité remarquable \((n+1)^2=n^2+2n+1\). Donc \(P(n+1)\) est vraie.</p>
<p><b>Étape 4 : conclusion.</b> « \(P(1)\) est vraie et \(P(n)\Rightarrow P(n+1)\) pour tout \(n\ge1\). Par récurrence, \(P(n)\) est vraie pour tout \(n\ge1\). » \(\square\)</p>
<p><b>À retenir pour tous tes exercices :</b> (1) écrire \(P(n)\) en toutes lettres ; (2) initialisation avec calcul des deux côtés ; (3) dans l'hérédité, <b>écrire ce qu'on suppose et ce qu'on veut montrer</b> ; (4) faire apparaître l'hypothèse de récurrence ; (5) conclure par une phrase.</p>`,
};

const exos = [
  { id: "e1", titre: "Nier des phrases", enonce: r`<p>Écrire la négation de chaque phrase, puis dire laquelle (de la phrase ou de sa négation) est vraie.</p><ol type="a"><li>\(\forall x\in\mathbb{R},\ x^2\ge x\)</li><li>\(\exists n\in\mathbb{N},\ n^2=2\)</li><li>\(\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ x+y=0\)</li><li>« \(n\) est pair <b>ou</b> \(n\) est un multiple de 3 »</li></ol>`, indice: "Change ∀ en ∃ (et inversement), puis nie la fin. Pour (d), utilise la loi de De Morgan.", corrige: r`<ol type="a">
<li>Négation : \(\exists x\in\mathbb{R},\ x^2<x\). Elle est <b>vraie</b> (\(x=\frac12\) : \(\frac14<\frac12\)). La phrase de départ est donc fausse.</li>
<li>Négation : \(\forall n\in\mathbb{N},\ n^2\ne2\). Elle est <b>vraie</b> (aucun entier n'a pour carré 2 car \(1^2=1\) et \(2^2=4\)).</li>
<li>Négation : \(\exists x\in\mathbb{R},\ \forall y\in\mathbb{R},\ x+y\ne0\). Elle est <b>fausse</b> : la phrase de départ est vraie (pour \(x\) donné, prendre \(y=-x\)).</li>
<li>Négation : « \(n\) est impair <b>et</b> \(n\) n'est pas un multiple de 3 ».</li></ol>` },
  { id: "e2", titre: "Vrai ou faux : preuve ou contre-exemple", enonce: r`<p>Pour chaque assertion, dire si elle est vraie ou fausse et le prouver (preuve ou contre-exemple).</p><ol type="a"><li>\(\forall x\in\mathbb{R},\ x\le x^2\)</li><li>\(\forall n\in\mathbb{N},\ n^2+n+41\ \text{est premier}\) (essaie \(n=0,1,2,\dots\))</li><li>\(\forall x\in\mathbb{R},\ x^2-2x+1\ge0\)</li></ol>`, indice: "Pour (a) et (b), cherche un contre-exemple. Pour (c), reconnais une identité remarquable.", corrige: r`<ol type="a"><li><b>Faux.</b> Contre-exemple : \(x=\frac12\), \(x^2=\frac14<\frac12\).</li>
<li><b>Faux.</b> Ça marche pour beaucoup de petites valeurs (c'est piégeux !) mais pas pour \(n=40\) : \(40^2+40+41=1681=41^2\), qui n'est pas premier. Un exemple qui marche ne prouve rien, un contre-exemple suffit à réfuter.</li>
<li><b>Vrai.</b> \(x^2-2x+1=(x-1)^2\ge0\) car un carré réel est toujours positif ou nul.</li></ol>` },
  { id: "e3", titre: "Contraposée", enonce: r`<p>Soient \(a\) et \(b\) deux entiers. Montrer que si \(a\times b\) est impair, alors \(a\) et \(b\) sont impairs.</p>`, indice: "Écris la contraposée : « si a est pair OU b est pair, alors ab est pair ». Utilise a = 2k.", corrige: r`<p>Montrons la <b>contraposée</b> : « si \(a\) est pair ou \(b\) est pair, alors \(ab\) est pair » (la négation de « \(a\) et \(b\) impairs » est « \(a\) pair ou \(b\) pair », et la négation de « \(ab\) impair » est « \(ab\) pair »).<br>
Supposons \(a\) pair : \(a=2k\). Alors \(ab=2kb=2(kb)\) est pair. De même si \(b\) est pair, \(b=2k\) et \(ab=2(ak)\) est pair. Dans les deux cas \(ab\) est pair. \(\square\)</p>` },
  { id: "e4", titre: "Absurde", enonce: r`<p>On admet que \(\sqrt2\) est irrationnel. Montrer que \(1+\sqrt2\) est irrationnel.</p>`, indice: "Suppose que 1+√2 est une fraction p/q et isole √2.", corrige: r`<p>Supposons par l'absurde que \(1+\sqrt2\) soit rationnel : \(1+\sqrt2=\frac pq\) avec \(p,q\) entiers, \(q\ne0\). Alors \(\sqrt2=\frac pq-1=\frac{p-q}{q}\), qui est une fraction d'entiers : \(\sqrt2\) serait rationnel. C'est <b>contradictoire</b> avec le fait que \(\sqrt2\) est irrationnel. Donc \(1+\sqrt2\) est irrationnel. \(\square\)</p>` },
  { id: "e5", titre: "Récurrence : somme des carrés", enonce: r`<p>Montrer que pour tout \(n\ge1\) : \(1^2+2^2+\dots+n^2=\dfrac{n(n+1)(2n+1)}{6}\).</p>`, indice: "Dans l'hérédité, sépare le dernier terme (n+1)² et mets tout sur le même dénominateur 6. Tu dois obtenir (n+1)(n+2)(2n+3)/6.", corrige: r`<p><b>Initialisation (\(n=1\))</b> : à gauche \(1^2=1\), à droite \(\frac{1\times2\times3}{6}=1\). Vrai.</p>
<p><b>Hérédité.</b> Soit \(n\ge1\) tel que \(\sum_{k=1}^{n}k^2=\frac{n(n+1)(2n+1)}{6}\). Alors
\[\sum_{k=1}^{n+1}k^2=\frac{n(n+1)(2n+1)}{6}+(n+1)^2=\frac{(n+1)\big[n(2n+1)+6(n+1)\big]}{6}=\frac{(n+1)(2n^2+7n+6)}{6}.\]
Or \(2n^2+7n+6=(n+2)(2n+3)\) (vérifie : \(2n^2+3n+4n+6\)). Donc la somme vaut \(\frac{(n+1)(n+2)(2n+3)}{6}\), qui est bien la formule au rang \(n+1\) (remplacer \(n\) par \(n+1\)).</p>
<p><b>Conclusion.</b> Par récurrence, la formule est vraie pour tout \(n\ge1\). \(\square\)</p>` },
  { id: "e6", titre: "Récurrence : divisibilité", enonce: r`<p>Montrer que pour tout \(n\in\mathbb{N}\), \(4^n-1\) est divisible par 3.</p>`, indice: "Divisible par 3 signifie « = 3k ». Écris 4^(n+1) − 1 = 4·4^n − 1 = 4(4^n − 1) + 3.", corrige: r`<p><b>Propriété.</b> \(P(n)\) : « il existe \(k\in\mathbb{Z}\) tel que \(4^n-1=3k\) ».</p>
<p><b>Initialisation (\(n=0\))</b> : \(4^0-1=0=3\times0\). Vrai.</p>
<p><b>Hérédité.</b> Soit \(n\) fixé avec \(4^n-1=3k\). Alors \(4^{n+1}-1=4\times4^n-1=4(4^n-1)+4-1=4\times3k+3=3(4k+1)\), qui est un multiple de 3 (car \(4k+1\) est entier). Donc \(P(n+1)\).</p>
<p><b>Conclusion</b> : par récurrence, \(3\) divise \(4^n-1\) pour tout \(n\). \(\square\)</p>` },
  { id: "e7", titre: "Récurrence double", enonce: r`<p>La suite \((u_n)\) est définie par \(u_0=1\), \(u_1=3\) et, pour tout \(n\ge0\), \(u_{n+2}=3u_{n+1}-2u_n\). Montrer que \(u_n=2^{n+1}-1\) pour tout \(n\in\mathbb{N}\).</p>`, indice: "Il faut deux initialisations (n=0 et n=1) et une hérédité qui utilise P(n) et P(n+1) pour montrer P(n+2).", corrige: r`<p><b>Propriété.</b> \(P(n)\) : \(u_n=2^{n+1}-1\). Comme \(u_{n+2}\) dépend de <b>deux</b> termes, on fait une récurrence <b>double</b>.</p>
<p><b>Initialisation.</b> \(n=0\) : \(2^1-1=1=u_0\). \(n=1\) : \(2^2-1=3=u_1\). Donc \(P(0)\) et \(P(1)\) sont vraies.</p>
<p><b>Hérédité.</b> Soit \(n\ge0\) tel que \(P(n)\) et \(P(n+1)\) soient vraies. Alors
\[u_{n+2}=3u_{n+1}-2u_n=3(2^{n+2}-1)-2(2^{n+1}-1)=3\cdot2^{n+2}-3-2^{n+2}+2=2\cdot2^{n+2}-1=2^{n+3}-1.\]
C'est \(P(n+2)\) (formule avec \(n+2\) : \(2^{(n+2)+1}-1\)).</p>
<p><b>Conclusion.</b> Par récurrence double, \(u_n=2^{n+1}-1\) pour tout \(n\). \(\square\)</p>` },
];

export default {
  id: "calc1-1",
  duree: "environ 40 min de lecture",
  objectifs: [
    "Lire et écrire une phrase mathématique avec « et », « ou », « ⇒ », « ⇔ », « ∀ » et « ∃ ».",
    "Écrire la négation d'une phrase (connecteurs et quantificateurs) sans se tromper.",
    "Choisir et rédiger la bonne méthode de preuve : directe, contraposée, absurde, contre-exemple, disjonction de cas.",
    "Démontrer une propriété par récurrence simple, double ou forte, avec une rédaction propre.",
  ],
  savoirFaire: [
    "Reconnaître et utiliser les ensembles de nombres \\(\\mathbb{N},\\mathbb{Z},\\mathbb{Q},\\mathbb{R}\\).",
    "Développer et factoriser avec les identités remarquables : \\((a+b)^2=a^2+2ab+b^2\\), \\((a-b)^2=a^2-2ab+b^2\\), \\(a^2-b^2=(a-b)(a+b)\\).",
    "Calculer avec des fractions (mettre au même dénominateur) et des puissances (\\(2^{n+1}=2\\times2^n\\)).",
    "Savoir ce qu'est un nombre pair (\\(2k\\)) et impair (\\(2k+1\\)), un multiple, un nombre premier.",
    "Lire la notation de somme \\(\\sum_{k=1}^{n}\\) : c'est « additionner les termes pour \\(k=1\\), puis 2, …, jusqu'à \\(n\\) ».",
    "Résoudre une équation ou une inégalité simple du premier ou du second degré.",
  ],
  cours, controles, exemple, exos,
};
