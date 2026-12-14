// Cours « Informatique graphique : les mondes numériques 3D » (SN, cours 6). Source (jamais modifiée) : sn cm-9-mw3qq5bf (CM5, Loïc Barthe, IRIT).
import { plot, rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/sn-6.js";
const r = String.raw;

// Maillage : sommets, arêtes, faces.
function maillage() {
  const P = [[70, 140], [170, 40], [270, 130], [370, 50], [470, 150], [250, 170]];
  const F = [[0, 1, 5], [1, 2, 5], [1, 3, 2], [3, 4, 2], [2, 4, 5]];
  const col = ["rgba(96,165,250,.40)", "rgba(34,197,94,.40)", "rgba(245,158,11,.40)", "rgba(168,85,247,.38)", "rgba(239,68,68,.35)"];
  let s = `<svg viewBox="0 0 560 210" style="width:100%;max-width:620px" role="img" aria-label="Maillage triangulaire">`;
  F.forEach((f, i) => (s += `<polygon points="${f.map((k) => P[k].join(",")).join(" ")}" fill="${col[i]}" stroke="var(--line)" stroke-width="1.6"/>`));
  P.forEach(([x, y], i) => (s += `<circle cx="${x}" cy="${y}" r="5" fill="var(--acc)"/><text x="${x + 8}" y="${y - 6}" font-size="11" fill="currentColor">S${i}(x,y,z)</text>`));
  return s + `<text x="14" y="200" font-size="11.5" fill="var(--muted)">Sommets (points 3D) reliés par des arêtes forment des faces (triangles) : 5 triangles, 6 sommets.</text></svg>`;
}

// Rastérisation contre lancer de rayons.
function rendu() {
  const g = (x, y) => { let s = ""; for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) s += `<rect x="${x + i * 22}" y="${y + j * 22}" width="22" height="22" fill="none" stroke="var(--line)"/>`; return s; };
  const tri = (x, y) => `<polygon points="${x + 22},${y + 88} ${x + 88},${y + 22} ${x + 110},${y + 100}" fill="rgba(34,197,94,.55)" stroke="var(--ok)" stroke-width="1.8"/>`;
  let s = `<svg viewBox="0 0 560 190" style="width:100%;max-width:620px" role="img" aria-label="Rastérisation et lancer de rayons"><defs><marker id="g1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ko,#c0392b)"/></marker></defs>`;
  s += `<text x="14" y="18" font-size="12" font-weight="700" fill="var(--acc)">Rastérisation : on projette les triangles et on remplit les pixels couverts</text>` + g(40, 30) + tri(40, 30);
  s += `<text x="300" y="18" font-size="12" font-weight="700" fill="var(--acc)">Lancer de rayons : un rayon par pixel</text>` + g(310, 30);
  s += `<polygon points="440,120 470,70 480,130" fill="rgba(34,197,94,.55)" stroke="var(--ok)" stroke-width="1.8"/><circle cx="310" cy="85" r="6" fill="var(--acc)"/><text x="300" y="150" font-size="11" fill="currentColor">œil (caméra)</text>`;
  [[345, 52], [345, 85], [345, 118]].forEach(([x, y]) => (s += `<line x1="310" y1="85" x2="${x + 100}" y2="${y < 85 ? 85 : y}" stroke="var(--ko,#c0392b)" stroke-width="1.4" marker-end="url(#g1)"/>`));
  return s + `<text x="14" y="182" font-size="11.5" fill="currentColor">Rastérisation : très rapide → temps réel (jeux) · Lancer de rayons : réaliste mais coûteux → films, simulation.</text></svg>`;
}

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> L'<b>informatique graphique</b> fabrique des <b>mondes 3D numériques</b> : on les <b>modélise</b> (formes, matériaux, lumières), on les <b>anime</b> (mouvement) et on les <b>affiche</b> (calcul des images, appelé <b>rendu</b>). Le cours montre ensuite que les <b>mathématiques</b> sont un outil de base : avec une <b>sphère</b>, une <b>distance</b> et une <b>somme de fonctions</b>, on sait déformer la peau d'un personnage au niveau des articulations.</div>

<h3>1. Savoir-faire</h3>
<ul class="sum"><li>Savoir calculer une <b>distance</b> entre deux points et élever au carré : \(d=\sqrt{(x-x_0)^2+(y-y_0)^2+(z-z_0)^2}\).</li><li>Savoir évaluer une fonction pour plusieurs valeurs (tableau de valeurs).</li><li>Savoir ce qu'est un pixel et une image.</li></ul>

<h3>2. Un monde numérique 3D</h3>
<p>Les modèles 3D sont représentés par des <b>maillages polygonaux</b>, souvent des <b>triangles</b> (ou quadrilatères). En stockant les <b>coordonnées (x, y, z) des sommets</b>, on stocke la <b>forme</b> des objets. Mais la forme ne suffit pas : il faut aussi stocker les <b>matériaux</b>, les <b>éclairages</b> et les <b>milieux participants</b> (fluides, feu, brouillard, nuages…).</p>
<figure>${maillage()}</figure>
<table class="tbl"><tr><th>Domaine</th><th>Contenu</th></tr>
<tr><td><b>Modélisation géométrique</b></td><td>représentation, création, édition d'un monde 3D (plutôt <b>statique</b>)</td></tr>
<tr><td><b>Animation</b></td><td>mise en mouvement, dynamique, déformations (<b>dynamique</b>)</td></tr>
<tr><td><b>Rendu</b></td><td>visualisation : calcul des images, de la propagation de la lumière, des interactions matériaux/lumière</td></tr></table>
<table class="tbl"><tr><th>Application</th><th>Contraintes</th></tr>
<tr><td><b>Jeu vidéo</b></td><td>le plus contraint : <b>temps réel</b>, <b>30 à 70 images par seconde</b>, en intégrant animation et intelligence artificielle</td></tr>
<tr><td><b>Film d'animation</b></td><td>images <b>pré-calculées</b> : ~20 minutes de calcul par image ; maillages très fins (un triangle de la taille d'un pixel)</td></tr>
<tr><td><b>Simulation</b></td><td>image la <b>plus réaliste</b> possible : plusieurs heures (parfois jours) de calcul ; simulation physique de la lumière et des matériaux</td></tr></table>
<div class="retenir"><span class="bt">À retenir</span>Plus on a de <b>temps de calcul par image</b>, plus l'image peut être réaliste : <b>jeu</b> (temps réel) &lt; <b>film</b> (~20 min/image) &lt; <b>simulation</b> (heures, voire jours).</div>

<h3>3. De la scène 3D à l'image</h3>
<p>Une image est une <b>grille de pixels</b> ; la <b>résolution</b> est le nombre de pixels (largeur × hauteur). <b>Full HD</b> : \(1920\times1080\approx2{,}1\) millions ; <b>4K</b> : \(3840\times2160\approx8{,}3\) millions. Le <b>rendu</b> calcule la <b>couleur de chaque pixel</b> à partir de la scène (formes, matériaux, lumières, point de vue).</p>
<table class="tbl"><tr><th>Notion</th><th>Idée</th></tr>
<tr><td><b>Maillage</b></td><td>sommets reliés par des arêtes forment des faces ; de quelques milliers de triangles (jeu) à plusieurs millions (film)</td></tr>
<tr><td><b>Pourquoi des triangles ?</b></td><td>3 points forment toujours un plan : forme la plus simple et rapide ; tout polygone se découpe en triangles</td></tr>
<tr><td><b>Normale</b></td><td>vecteur orthogonal à la surface en un point ; sert à calculer l'éclairage</td></tr>
<tr><td><b>Texture</b></td><td>image « plaquée » sur la surface avec des coordonnées 2D (u, v)</td></tr>
<tr><td><b>Matériau</b></td><td>comment la surface réagit à la lumière (mate, brillante, métallique, transparente)</td></tr>
<tr><td><b>GPU</b></td><td>processeur graphique : traite en parallèle un très grand nombre de pixels et de triangles</td></tr></table>
<figure>${rendu()}</figure>
<table class="tbl"><tr><th>Méthode</th><th>Principe</th><th>Usage</th></tr><tr><td><b>Rastérisation</b></td><td>projeter les triangles sur l'écran, remplir les pixels couverts ; le <b>z-buffer</b> garde pour chaque pixel le point visible le plus proche</td><td>très rapide : <b>temps réel</b> (jeux)</td></tr><tr><td><b>Lancer de rayons</b> (ray tracing)</td><td>un rayon par pixel, on cherche ce qu'il touche et on suit ses rebonds (reflets, ombres, transparences)</td><td>plus réaliste, plus coûteux : films, simulation</td></tr></table>
<div class="def"><span class="bt">Modèle d'éclairage de Phong</span>La lumière en un point = <b>somme de 3 composantes</b> : <b>ambiante</b> (fond uniforme), <b>diffuse</b> (dépend de l'angle entre la <b>normale</b> et la direction de la lumière : une surface face à la lumière est plus éclairée), <b>spéculaire</b> (reflet brillant, dépend aussi de la direction d'observation).</div>
<div class="ex"><span class="bt">Budget de temps d'une image</span>Cinéma : 24 images/s ; écran : souvent 60 Hz ; jeu : 30 à 70 images/s, donc <b>une image en 1/70 ≈ 14 ms à 1/30 ≈ 33 ms</b>.</div>
<p><b>Étapes d'un film d'animation :</b> cahier des charges → 3D numérique (modélisation, matériaux, éclairages, animation) → calcul et finalisation (rendu des images puis assemblage).</p>

<h3>4. Un peu de mathématiques : cercle et sphère</h3>
<div class="def"><span class="bt">Cercle et sphère</span><b>Cercle</b> de centre \(P_0(x_0,y_0)\) et de rayon \(R\) : \((x-x_0)^2+(y-y_0)^2-R^2=0\). <b>Sphère</b> de centre \(P_0(x_0,y_0,z_0)\) : \((x-x_0)^2+(y-y_0)^2+(z-z_0)^2-R^2=0\).</div>
<p>Avec \(d\) la distance euclidienne, c'est équivalent à \(d(P,P_0)=R\) : <b>la sphère est l'ensemble des points situés à la distance \(R\) du centre</b>. En faisant varier \(R\) on obtient <b>toutes</b> les sphères de centre \(P_0\) (\(R=0,1,2,3,4\ldots\)).</p>
<div class="retenir"><span class="bt">Deux idées à comprendre</span>(1) Chaque ensemble de points où \(d(P,P_0)\) vaut la même valeur est une sphère. (2) <b>Toute fonction \(f\) de \(d(P,P_0)\)</b> définit le <b>même ensemble de sphères</b> centrées en \(P_0\), mais avec des <b>équations différentes</b>.</div>
<table class="tbl"><tr><th>\(f(d)\)</th><th>\(d=0\)</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>\(d^2\)</td><td>0</td><td>1</td><td>4</td><td>9</td><td>16</td></tr><tr><td>\(16-d^2\)</td><td>16</td><td>15</td><td>12</td><td>7</td><td>0</td></tr><tr><td>\((16-d^2)/16\)</td><td>1</td><td>0,94</td><td>0,75</td><td>0,44</td><td>0</td></tr></table>
${plot({
  id: 1, w: 560, h: 300, max: 560, x: [0, 4.4], y: [-1, 17], ticks: { x: [0, 1, 2, 3, 4], y: [0, 4, 8, 12, 16] }, label: "fonctions de la distance",
  curves: [{ f: (d) => d * d, color: "ko" }, { f: (d) => 16 - d * d, color: "acc" }, { f: (d) => (16 - d * d) / 16, color: "ok", dash: "5 4" }],
  texts: [{ x: 3.3, y: 12.6, t: "d²", color: "ko", bold: true }, { x: 0.15, y: 14.5, t: "16 − d²", color: "acc", bold: true }, { x: 2.2, y: 2.2, t: "(16 − d²)/16 (de 1 à 0)", color: "ok", bold: true }],
  caption: "Trois fonctions de \\(d\\) : elles ne définissent pas les mêmes valeurs, mais chacune est constante sur une sphère centrée en \\(P_0\\).",
})}

<h3>5. Une surface comme une somme de sphères</h3>
<p>On place dans l'espace plusieurs fonctions \(f_i(d(P,P_i))\), chacune avec une mise à l'échelle \(v_i\), et on les additionne :</p>
\[f=v_1f_1+v_2f_2+\dots+v_nf_n\]
<p>La <b>surface cherchée</b> est l'ensemble des points où \(f\) prend une valeur fixée (surface <b>implicite</b>).</p>
<ul class="sum"><li>Avec \(f_i=(16-d(P,P_i)^2)/16\), la surface est <b>autour</b> des sphères.</li><li>Avec \(f_i=d(P,P_i)^3\), la surface <b>passe par les centres</b> des sphères.</li><li>Ce n'est pas un seul objet mais un <b>ensemble de surfaces</b>, comme pour les sphères.</li><li>On calcule la <b>normale</b> en tout point en <b>dérivant</b> l'équation de \(f\).</li></ul>
<table class="tbl"><tr><th>Représentation</th><th>Principe</th><th>Remarque</th></tr><tr><td><b>Maillage polygonal</b> (explicite)</td><td>liste de sommets et de faces</td><td>la plus utilisée, affichable par le GPU</td></tr><tr><td><b>Surface implicite</b></td><td>points P tels que \(f(P)=c\) ; l'intérieur correspond à \(f&lt;c\)</td><td>additionner des fonctions fusionne en douceur des formes (blobs, metaballs) ; à convertir en maillage ou voir par lancer de rayons</td></tr><tr><td><b>Paramétrique</b></td><td>courbes/surfaces par points de contrôle (Bézier, splines)</td><td>très utilisées en CAO</td></tr><tr><td><b>Voxels</b></td><td>grille 3D de petits cubes</td><td>imagerie médicale</td></tr></table>

<h3>6. Animer un personnage et déformer sa peau</h3>
<ul class="sum"><li><b>Images clés et interpolation</b> : l'animateur définit des poses clés ; l'ordinateur calcule les intermédiaires.</li><li><b>Squelette</b> : os et articulations ; déplacer les os suffit à poser le corps.</li><li><b>Skinning</b> : chaque sommet de la peau est lié à des os avec un <b>poids</b> ; la peau suit les os (moyenne pondérée).</li><li>Autres techniques : simulation physique, cinématique inverse, <b>capture de mouvement</b>.</li></ul>
<div class="warn"><span class="bt">Le défaut de la technique standard</span>Près des articulations (coude, épaule, poignet, doigts), la moyenne pondérée donne des déformations <b>lisses et trop molles</b> : la peau s'écrase, perd du volume ou se tord (« papier de bonbon »). On voudrait de vrais <b>plis</b>.</div>
<div class="retenir"><span class="bt">La démarche du cours (3 niveaux)</span><b>Application</b> (animer un personnage) → <b>ingénierie</b> (déformer la peau) → <b>recherche</b> (limites : déformations lisses, pas de déformation « osseuse », pas de contact au niveau des plis ; contribution : <b>déformation osseuse et contact</b> dans les plis, par des <b>sommes de fonctions sphériques</b>, par exemple sur la main). <b>Message :</b> les mathématiques (sphère, distance, somme de fonctions) sont un <b>support</b> aux sciences du numérique, jusque dans la recherche.</div>

<h3>7. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Les points clés</span>
<ul class="sum">
<li>3D = <b>maillages</b> (sommets x, y, z, triangles) + matériaux + éclairages + milieux ; 3 domaines : <b>modélisation, animation, rendu</b>.</li>
<li>Jeu = temps réel (30–70 images/s) ; film ≈ 20 min/image ; simulation = heures. <b>Plus de temps → plus de réalisme.</b></li>
<li>Rendu : <b>rastérisation</b> (rapide, z-buffer) ou <b>lancer de rayons</b> (réaliste). Phong = ambiante + diffuse + spéculaire.</li>
<li>Sphère : \(d(P,P_0)=R\) ; toute \(f(d)\) donne les mêmes sphères ; surface = somme \(\sum v_if_i\) = valeur fixée ; normale = dérivée.</li>
<li>Skinning classique : peau molle aux articulations → correction par sommes de fonctions sphériques.</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Comment représente-t-on la forme d'un objet 3D dans un maillage ?", c: ["par des images", "par les coordonnées (x, y, z) des sommets de polygones (souvent des triangles)", "par son poids", "par une équation unique"], r: 1, e: "Les sommets, reliés par des arêtes, forment des faces." },
  { id: "q2", q: "Pourquoi utilise-t-on des triangles ?", c: ["ils sont plus beaux", "trois points forment toujours un plan : forme la plus simple et rapide ; tout polygone se découpe en triangles", "ils sont plus grands", "ils économisent de la couleur"], r: 1, e: "C'est aussi ce que le GPU sait traiter le plus vite." },
  { id: "q3", q: "Quels sont les trois domaines fondamentaux de l'informatique graphique ?", c: ["son, image, vidéo", "modélisation géométrique, animation, rendu", "jeu, film, simulation", "pixels, normales, textures"], r: 1, e: "Jeu, film et simulation sont les trois familles d'applications." },
  { id: "q4", q: "Quelle application est la plus contrainte en temps ?", c: ["le film d'animation", "le jeu vidéo (temps réel, 30 à 70 images/s)", "la simulation", "la photographie"], r: 1, e: "Film ≈ 20 min par image ; simulation : heures voire jours." },
  { id: "q5", q: "En Full HD, combien de pixels environ ?", c: ["200 000", "2 millions", "8 millions", "20 millions"], r: 1, e: "1920 × 1080 ≈ 2,1 millions ; la 4K ≈ 8,3 millions." },
  { id: "q6", q: "Quelle méthode de rendu est la plus rapide (temps réel) ?", c: ["le lancer de rayons", "la rastérisation", "la simulation physique", "le skinning"], r: 1, e: "On projette les triangles et on remplit les pixels, avec un z-buffer." },
  { id: "q7", q: "À quoi sert le z-buffer ?", c: ["à stocker les textures", "à mémoriser pour chaque pixel le point visible le plus proche", "à animer le squelette", "à compresser l'image"], r: 1, e: "C'est ainsi que l'on gère la visibilité en rastérisation." },
  { id: "q8", q: "Quelles sont les 3 composantes de l'éclairage de Phong ?", c: ["rouge, vert, bleu", "ambiante, diffuse, spéculaire", "texture, normale, matériau", "directe, indirecte, nulle"], r: 1, e: "Fond uniforme, dépendance à la normale et à la lumière, reflet brillant." },
  { id: "q9", q: "Que vaut l'équation d'une sphère de centre P0 et de rayon R ?", c: ["x + y + z = R", "(x−x0)² + (y−y0)² + (z−z0)² = R²", "x² + y² = R", "d(P,P0) < R seulement"], r: 1, e: "Équivalent : d(P, P0) = R, l'ensemble des points à la distance R du centre." },
  { id: "q10", q: "Que vaut 16 − d² pour d = 3 ?", c: ["7", "9", "16", "13"], r: 0, e: "16 − 9 = 7." },
  { id: "q11", q: "Que vaut (16 − d²)/16 pour d = 2 ?", c: ["12", "0,75", "0,25", "4"], r: 1, e: "(16 − 4)/16 = 12/16 = 0,75." },
  { id: "q12", q: "Une fonction f(d(P,P0)) définit…", c: ["un seul point", "le même ensemble de sphères centrées en P0, avec des équations différentes", "un cube", "des sphères de centres différents"], r: 1, e: "f est constante sur chaque sphère centrée en P0." },
  { id: "q13", q: "Comment calcule-t-on la normale à une surface définie par f ?", c: ["en additionnant f", "en dérivant l'équation de f", "en prenant le maximum de f", "en divisant par R"], r: 1, e: "La normale est le vecteur orthogonal à la surface, obtenu par dérivation." },
  { id: "q14", q: "Quel est le défaut du skinning classique près des articulations ?", c: ["il est trop rapide", "il donne des déformations lisses et trop molles (volume perdu, papier de bonbon)", "il n'utilise pas de squelette", "il ne gère pas les couleurs"], r: 1, e: "Moyenne pondérée des mouvements des os : on voudrait de vrais plis." },
  { id: "q15", q: "Quel message mathématique retenir du cours ?", c: ["les maths ne servent pas", "la sphère, la distance et la somme de fonctions sont un support aux sciences du numérique", "il faut des intégrales", "seuls les triangles comptent"], r: 1, e: "Du cercle et de la sphère à la déformation de la peau d'un personnage." },
], qcm));

const exemple = {
  titre: "Calculer sur une sphère et sur un budget de temps",
  enonce: r`<p>(1) Un point \(P(3,4,0)\) et un centre \(P_0(0,0,0)\) : sur quelle sphère est-il ? (2) Calcule \(f(d)=(16-d^2)/16\) pour ce point. (3) Un jeu doit afficher 60 images par seconde : temps maximum par image ? (4) Une scène en 4K compte combien de pixels ?</p>`,
  corrige: r`
<p><b>(1) Distance.</b> \(d(P,P_0)=\sqrt{3^2+4^2+0^2}=\sqrt{25}=5\). Le point est sur la sphère de rayon \(R=5\) (équation \(x^2+y^2+z^2=25\)).</p>
<p><b>(2) Fonction.</b> \(d^2=25\) donc \(f=(16-25)/16=-9/16\approx-0{,}56\) : valeur <b>négative</b>, c'est-à-dire au-delà de la sphère où \(f=0\) (\(d=4\)). Le point est <b>à l'extérieur</b> de la sphère de rayon 4.</p>
<p><b>(3) Budget.</b> \(1/60\approx0{,}0167\) s, soit environ <b>17 ms</b> pour tout calculer (rendu, animation, IA).</p>
<p><b>(4) 4K.</b> \(3840\times2160=8\,294\,400\approx8{,}3\) millions de pixels.</p>
<p><b>À retenir :</b> distance = racine de la somme des carrés ; toute fonction de \(d\) est constante sur une sphère ; le budget d'une image = 1 / fréquence d'affichage.</p>`,
};

const exos = [
  { id: "e1", titre: "Rendu : quelle méthode ?", enonce: r`<p>Quelle méthode de rendu (rastérisation ou lancer de rayons) pour : (a) un jeu en temps réel ; (b) une image de film avec reflets et ombres très réalistes ?</p>`, indice: "Vitesse contre réalisme.", corrige: r`<p>(a) rastérisation ; (b) lancer de rayons (réalisme, avec plus de temps de calcul).</p>` },
  { id: "e2", titre: "Distance et sphère", enonce: r`<p>Centre \(P_0(1,2,2)\). Le point \(P(4,6,2)\) est-il sur la sphère de rayon 5 ?</p>`, indice: "Distance = √(Δx² + Δy² + Δz²).", corrige: r`<p>\(\Delta=(3,4,0)\), \(d=\sqrt{9+16+0}=5\) : oui.</p>` },
  { id: "e3", titre: "Triangles", enonce: r`<p>Un maillage a 6 sommets et 5 triangles. Pourquoi ne décrit-on pas la forme avec des quadrilatères quelconques à 4 sommets non coplanaires ?</p>`, indice: "Trois points définissent toujours un plan.", corrige: r`<p>Quatre points peuvent ne pas être dans un même plan : la face serait mal définie. Trois points forment toujours un plan ; tout polygone se découpe en triangles.</p>` },
  { id: "e4", titre: "Interpréter une somme de sphères", enonce: r`<p>On additionne deux fonctions sphériques de même échelle, centrées en deux points proches. Qu'obtient-on pour la surface ? Quel intérêt par rapport à un maillage ?</p>`, indice: "Fusion en douceur.", corrige: r`<p>Une surface lisse qui fusionne les deux formes (blobs/metaballs), difficile à obtenir avec des polygones ; elle est implicite et se convertit en maillage ou se voit par lancer de rayons.</p>` },
];

export default {
  id: "sn-6",
  duree: "environ 40 min de lecture",
  objectifs: [
    "Décrire un maillage 3D et les trois domaines (modélisation, animation, rendu).",
    "Comparer jeu, film et simulation selon le temps de calcul par image.",
    "Distinguer rastérisation et lancer de rayons ; citer pixel, texture, normale, Phong.",
    "Écrire et calculer l'équation d'une sphère ; comprendre qu'une fonction de la distance définit les mêmes sphères.",
    "Expliquer l'idée de la somme de fonctions sphériques et le défaut du skinning classique.",
  ],
  savoirFaire: [
    "Savoir calculer une distance avec une racine carrée.",
    "Savoir évaluer une fonction pour des valeurs données.",
    "Savoir ce qu'est une image numérique (pixels).",
  ],
  cours, controles, exemple, exos,
};
