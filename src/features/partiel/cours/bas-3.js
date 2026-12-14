// Cours « Expressions régulières et filtres » (BAS, cours 3). Sources (jamais modifiées) : bas cm-3 (regex), td-2, cm-6 (= CM5 : cut, tr, sed), tp-1 (grep, sort, cut).
import { rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/bas-3.js";
const r = String.raw;

// Tableau de correspondances : lignes de r.txt × motifs grep.
function matrice() {
  const lignes = ["aa", "bc", "45", "a$b", "aaa", "(vide)", "ab1", "xa"];
  const motifs = [["^..$", (l) => l.length === 2 && l !== "(vide)"], ["^a.*", (l) => l[0] === "a"], [".*a$", (l) => l.endsWith("a")], ["^a\\{3\\}$", (l) => l === "aaa"], ["^a*$", (l) => /^a*$/.test(l === "(vide)" ? "" : l)]];
  const W = 78, X0 = 120, Y0 = 52, H = 24;
  let s = `<svg viewBox="0 0 ${X0 + motifs.length * W + 14} ${Y0 + lignes.length * H + 12}" style="width:100%;max-width:620px" role="img" aria-label="Lignes et motifs grep"><text x="14" y="30" font-size="12" font-weight="700" fill="var(--acc)">Quelle ligne est affichée par quel motif ?</text>`;
  motifs.forEach(([m], j) => (s += `<text x="${X0 + j * W + W / 2}" y="${Y0 - 8}" text-anchor="middle" font-size="11" font-family="monospace" fill="currentColor">${m.replace(/\\/g, "\\")}</text>`));
  lignes.forEach((l, i) => {
    const y = Y0 + i * H;
    s += `<rect x="10" y="${y}" width="${X0 + motifs.length * W - 6}" height="${H - 2}" rx="5" fill="${i % 2 ? "transparent" : "var(--surface2,#161e2e)"}"/><text x="18" y="${y + 16}" font-size="12.5" font-family="monospace" fill="currentColor">${l.replace("$", "$")}</text>`;
    motifs.forEach(([, f], j) => { const ok = f(l); s += `<text x="${X0 + j * W + W / 2}" y="${y + 17}" text-anchor="middle" font-size="14" font-weight="700" fill="${ok ? "var(--ok)" : "var(--muted)"}">${ok ? "✓" : "·"}</text>`; });
  });
  return s + "</svg>";
}

// cut -c et cut -f sur une ligne de calepin.
function coupe() {
  const t = "DUPONT Jean 05.61.75.18.47";
  let s = `<svg viewBox="0 0 560 230" style="width:100%;max-width:620px" role="img" aria-label="cut par caractères et par champs"><text x="14" y="20" font-size="12" font-weight="700" fill="var(--acc)">Ligne : DUPONT Jean 05.61.75.18.47</text>`;
  const cw = 15.5, x0 = 14, y0 = 40;
  [...t].forEach((c, i) => {
    const col = i >= 2 && i <= 4 ? "rgba(245,158,11,.5)" : "var(--surface2,#161e2e)";
    s += `<rect x="${x0 + i * cw}" y="${y0}" width="${cw - 1}" height="24" rx="3" fill="${col}" stroke="var(--line)"/><text x="${x0 + i * cw + cw / 2 - 0.5}" y="${y0 + 16}" text-anchor="middle" font-size="12" font-family="monospace" fill="currentColor">${c === " " ? "␣" : c}</text>`;
    if ((i + 1) % 5 === 0 || i === 0) s += `<text x="${x0 + i * cw + cw / 2}" y="${y0 + 38}" text-anchor="middle" font-size="9.5" fill="var(--muted)">${i + 1}</text>`;
  });
  s += `<text x="14" y="${y0 + 62}" font-size="12" fill="currentColor"><tspan font-weight="700">cut -c 3-5</tspan> → PON (caractères en orange)</text>`;
  const champs = [["champ 1", "DUPONT", 14, 98, "rgba(96,165,250,.35)"], ["champ 2", "Jean", 118, 46, "rgba(34,197,94,.35)"], ["champ 3", "05.61.75.18.47", 170, 190, "rgba(245,158,11,.35)"]];
  champs.forEach(([a, b, x, w, f]) => { s += `<rect x="${x}" y="130" width="${w}" height="28" rx="6" fill="${f}" stroke="var(--line)"/><text x="${x + w / 2}" y="148" text-anchor="middle" font-size="12" font-family="monospace" fill="currentColor">${b}</text><text x="${x + w / 2}" y="174" text-anchor="middle" font-size="10.5" fill="var(--muted)">${a}</text>`; });
  s += `<text x="14" y="124" font-size="11.5" fill="currentColor">Délimiteur : l'espace (<tspan font-family="monospace">-d' '</tspan>)</text><text x="14" y="200" font-size="12" fill="currentColor"><tspan font-weight="700">cut -f2 -d' '</tspan> → Jean · <tspan font-weight="700">cut -f3- -d' '</tspan> → 05.61.75.18.47</text></svg>`;
  return s;
}

// sed : motif avec captures \1 \2 ; échange du dernier mot.
function sedCapture() {
  const bx = (x, y, w, t, f) => `<rect x="${x}" y="${y}" width="${w}" height="30" rx="6" fill="${f}" stroke="var(--line)"/><text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" font-size="12.5" font-family="monospace" fill="currentColor">${t}</text>`;
  return `<svg viewBox="0 0 560 210" style="width:100%;max-width:620px" role="img" aria-label="sed avec captures"><defs><marker id="fs" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs>`
    + `<text x="14" y="20" font-size="12" font-weight="700" fill="var(--acc)">sed -e 's/\\&#8203;(.*\\&#8203;) \\&#8203;(.*\\&#8203;)$/\\2 \\1/'  sur la ligne « ceci␣␣␣est »</text>`
    + bx(14, 36, 150, "ceci␣␣␣est", "rgba(148,163,184,.25)") + `<text x="176" y="56" font-size="12" fill="currentColor">coupée au dernier espace (le premier groupe prend le plus possible)</text>`
    + bx(14, 100, 120, "\\1 = ceci␣␣", "rgba(96,165,250,.35)") + bx(146, 100, 120, "\\2 = est", "rgba(34,197,94,.35)")
    + `<line x1="150" y1="68" x2="150" y2="96" stroke="var(--acc)" stroke-width="2" marker-end="url(#fs)"/>`
    + `<line x1="150" y1="132" x2="150" y2="156" stroke="var(--acc)" stroke-width="2" marker-end="url(#fs)"/>`
    + bx(14, 160, 252, "\\2 \\1  →  est␣ceci␣␣", "rgba(245,158,11,.30)") + `<text x="280" y="180" font-size="12" fill="currentColor">le dernier mot passe en tête</text></svg>`;
}

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Ce cours est une <b>boîte à outils pour trier, chercher et transformer du texte</b> : (1) les <b>expressions régulières</b>, une écriture compacte pour décrire <i>un modèle de ligne</i> (« une ligne qui commence par a », « exactement 3 a »…) ; (2) les <b>filtres</b> <code>cut</code>, <code>tr</code>, <code>sed</code> qui lisent des lignes, les transforment, et les écrivent — sans jamais modifier le fichier lu. Le piège numéro 1 : <b>les jokers des noms de fichiers (<code>*</code>, <code>?</code>) et ceux des expressions régulières ne sont pas les mêmes</b>.</div>

<h3>1. Savoir-faire : le rappel indispensable</h3>
<ul class="sum"><li>Un <b>filtre</b> lit stdin et écrit stdout ; on les enchaîne avec <code>|</code> (cours 2).</li><li><code>grep 'motif' fichier</code> affiche les <b>lignes</b> qui contiennent le motif.</li><li>Les apostrophes <code>' '</code> empêchent le shell d'interpréter les caractères spéciaux.</li></ul>

<h3>2. Les expressions régulières</h3>
<div class="def"><span class="bt">Définition · expression régulière</span>Chaîne qui définit un <b>modèle (pattern) de lignes de texte</b>. Une ligne y <b>correspond ou non</b>. Elle est composée de caractères normaux et de <b>métacaractères d'expressions régulières</b>. On les passe à des commandes comme <code>grep</code> (ou <code>expr</code>, <code>sed</code>).</div>
<div class="warn"><span class="bt">Deux systèmes distincts !</span>Les métacaractères des <b>expressions régulières</b> ≠ ceux du <b>shell</b>. Exemple : <code>*</code> dans un <b>nom de fichier</b> (shell) = « n'importe quelle chaîne » ; <code>*</code> dans une <b>expression régulière</b> = « le caractère <b>précédent</b> répété 0 fois ou plus ».</div>
<table class="tbl"><tr><th>Méta</th><th>Signification</th><th>Exemple</th></tr>
<tr><td><code>.</code></td><td>un caractère quelconque</td><td><code>..</code> : une ligne de 2 caractères quelconques</td></tr>
<tr><td><code>*</code></td><td>le caractère <b>qui précède</b> répété 0 fois ou plus</td><td><code>a*</code> : autant de a que l'on veut (même 0)</td></tr>
<tr><td><code>^</code></td><td>début de ligne</td><td><code>^a.*</code> : commence par a</td></tr>
<tr><td><code>$</code></td><td>fin de ligne</td><td><code>.*a$</code> : finit par a</td></tr>
<tr><td><code>\</code></td><td>protège le caractère suivant</td><td><code>a\$b</code> : la ligne <code>a$b</code> (le $ est littéral)</td></tr>
<tr><td><code>\{n\}</code></td><td>répète <b>n fois</b> le caractère précédent</td><td><code>a\{3\}</code> : trois a</td></tr>
<tr><td><code>[liste]</code></td><td>un caractère de la liste (énumération ou intervalle)</td><td><code>^[a1b2]</code> : commence par a, b, 1 ou 2</td></tr></table>
<div class="note"><span class="bt">Un point de lecture</span>Sans l'ancre <code>^</code>, <code>[a1b2]</code> cherche ces caractères <b>n'importe où</b> dans la ligne. <code>.*</code> = « n'importe quelle suite » (la plus longue possible). <code>grep</code> sans ancres trouve le motif <b>n'importe où</b> dans la ligne.</div>
<div class="ex"><span class="bt">Exemple vérifié · r.txt</span>Lignes : <code>aa, bc, 45, 6t, abc, xa, a$b, aaa, (ligne vide), ab1</code>
<pre><code>grep '^..$'      r.txt     exactement 2 caracteres : aa bc 45 6t xa
grep '^a.*'      r.txt     commence par a : aa abc a$b aaa ab1
grep '.*a$'      r.txt     finit par a : aa xa aaa
grep 'a\$b'      r.txt     le $ est litteral : a$b
grep '^a\{3\}$'  r.txt     exactement trois a : aaa
grep -c '^a*$'   r.txt     que des a (0 ou plus) : 3  (aa, aaa, la ligne vide)</code></pre></div>
<figure>${matrice()}<figcaption class="small muted">✓ = la ligne est affichée. Remarque : <code>^a*$</code> accepte la ligne <b>vide</b> (0 fois a).</figcaption></figure>
<div class="warn"><span class="bt">Toujours entre apostrophes</span><code>grep a* fichier</code> (sans apostrophes) : le <b>shell</b> développe d'abord <code>a*</code> en la liste des fichiers commençant par a ; grep ne reçoit pas du tout l'expression régulière voulue. Écris <code>grep 'a*' fichier</code>.</div>
<table class="tbl"><tr><th>Dans…</th><th><code>*</code> veut dire</th><th><code>?</code> veut dire</th></tr><tr><td>un nom de fichier (<b>shell</b>)</td><td>n'importe quelle chaîne</td><td>un caractère</td></tr><tr><td>une expression régulière</td><td>0 ou plus fois le caractère précédent</td><td>(pas un métacaractère ici : un « ? » littéral)</td></tr></table>

<h3>3. grep et sort : les options à connaître</h3>
<table class="tbl"><tr><th>Commande</th><th>Effet</th></tr>
<tr><td><code>grep -c 'm' f</code></td><td>affiche le <b>nombre</b> de lignes qui correspondent</td></tr>
<tr><td><code>grep -v 'm' f</code></td><td>affiche les lignes qui <b>ne correspondent pas</b></td></tr>
<tr><td><code>grep -i 'm' f</code></td><td>ignore la casse (majuscules/minuscules)</td></tr>
<tr><td><code>grep -n 'm' f</code></td><td>préfixe chaque ligne par son numéro</td></tr>
<tr><td><code>sort f</code></td><td>trie les lignes par ordre alphabétique ; <code>-r</code> inverse ; <code>-n</code> tri numérique ; <code>-u</code> supprime les doublons</td></tr></table>
<div class="note"><span class="bt">Piège du tri</span>Sans <code>-n</code>, <code>sort</code> trie comme du texte : <code>10</code> vient <b>avant</b> <code>9</code> (car « 1 » &lt; « 9 »). Pour trier des nombres : <code>sort -n</code>.</div>

<h3>4. Les filtres cut, tr et sed</h3>
<p>Ces trois commandes lisent du texte <b>ligne par ligne</b>, le transforment et l'affichent. <b>Elles ne modifient pas le fichier lu.</b> Fichiers d'exemple (␣ = espace) :</p>
<pre><code># calepin.txt                          # fich.txt
DUPONT Jean 05.61.75.18.47             ceci␣␣␣est
MARTIN Pierre 05.62.17.27.37           un␣␣texte
SMITH John 01.13.40.10.28              dans␣un␣fichier</code></pre>
<h4>4.1 <code>cut</code> : garder des caractères ou des champs</h4>
<ul class="sum"><li><b><code>-c</code></b> : par <b>position</b> de caractère (la première position est 1).</li><li><b><code>-f</code></b> : par <b>champ</b>. Un champ est séparé des autres par un <b>délimiteur</b> donné par <code>-d</code> (par défaut : la tabulation).</li><li>Listes : <code>1,4</code> (le 1 et le 4), <code>3-5</code> (de 3 à 5), <code>3-</code> (de 3 jusqu'à la fin).</li></ul>
<figure>${coupe()}</figure>
<table class="tbl"><tr><th>Commande</th><th>Résultat</th></tr>
<tr><td><code>cut -c 1 calepin.txt</code></td><td>D / M / S</td></tr>
<tr><td><code>cut -c 1,4 calepin.txt</code></td><td>DO / MT / ST</td></tr>
<tr><td><code>cut -c 3-5 calepin.txt</code></td><td>PON / RTI / ITH</td></tr>
<tr><td><code>cut -f2 -d' ' calepin.txt</code></td><td>Jean / Pierre / John</td></tr>
<tr><td><code>cut -f3- -d' ' calepin.txt</code></td><td>05.61.75.18.47 / …</td></tr>
<tr><td><code>cut -f3 -d' ' calepin.txt | cut -f2-4 -d'.'</code></td><td>61.75.18 / 62.17.27 / 13.40.10</td></tr></table>
<h4>4.2 <code>tr</code> : remplacer, supprimer, compresser des <b>caractères</b></h4>
<p><code>tr</code> travaille <b>caractère par caractère</b> (pas sur des mots) : <code>tr 'ce' 'to'</code> = chaque <code>c</code> devient <code>t</code>, chaque <code>e</code> devient <code>o</code>.</p>
<table class="tbl"><tr><th>Commande (sur fich.txt)</th><th>Effet</th></tr>
<tr><td><code>tr 'ce' 'to' &lt; fich.txt</code></td><td>toti␣␣␣ost / un␣␣toxto / dans␣un␣fithior</td></tr>
<tr><td><code>tr -d 'ce' &lt; fich.txt</code></td><td><b>supprime</b> tous les c et e : i␣␣␣st / un␣␣txt / dans␣un␣fihir</td></tr>
<tr><td><code>tr -s ' ' &lt; fich.txt</code></td><td><b>compresse</b> les suites d'espaces en une seule : ceci␣est / un␣texte…</td></tr>
<tr><td><code>tr -s '\n' ' ' &lt; fich.txt</code></td><td>remplace chaque saut de ligne par une espace, puis compresse : tout sur une ligne</td></tr>
<tr><td><code>tr -ds 'ce' ' ' &lt; fich.txt</code></td><td>supprime c et e (<code>-d</code> → 1er argument), puis compresse les espaces (<code>-s</code> → dernier argument)</td></tr></table>
<div class="warn"><span class="bt">Pièges de tr</span><b>tr ne lit que stdin</b> : on écrit <code>tr … &lt; fichier</code> ou <code>cmd | tr …</code>, <b>jamais</b> <code>tr … fichier</code> (cut et sed acceptent un nom de fichier). <code>-ds</code> = <code>-sd</code> : l'option <code>-s</code> se rapporte toujours au <b>dernier</b> argument.</div>
<div class="ex"><span class="bt">Combiner tr et cut</span>Dans <code>ls -l</code>, les colonnes sont séparées par un nombre <b>variable</b> d'espaces : <code>cut -d' '</code> se tromperait de champ. On compresse d'abord : <pre><code>$ ls -l *.txt | tr -s ' ' | cut -f9 -d' '
f.txt
f1.txt</code></pre> liste les <b>noms</b> (le 9<sup>e</sup> champ d'une ligne de <code>ls -l</code>).</div>
<h4>4.3 <code>sed</code> : l'éditeur de flux (substitution)</h4>
<p>La commande la plus utilisée : <code>s/motif/remplacement/</code> ; le motif est une <b>expression régulière</b>.</p>
<table class="tbl"><tr><th>Commande (sur fich.txt)</th><th>Effet</th></tr>
<tr><td><code>sed -e 's/ce/to/' fich.txt</code></td><td>remplace la <b>1re</b> occurrence de <code>ce</code> par <code>to</code> sur chaque ligne</td></tr>
<tr><td><code>sed -e 's/te//' fich.txt</code></td><td>supprime la 1re occurrence de <code>te</code></td></tr>
<tr><td><code>sed -e 's/te//g' fich.txt</code></td><td><code>g</code> (globale) : <b>toutes</b> les occurrences de la ligne</td></tr>
<tr><td><code>sed -e 's/e.*t/(&amp;)/' fich.txt</code></td><td><code>&amp;</code> = la partie reconnue : <code>c(eci␣␣␣est)</code></td></tr>
<tr><td><code>sed -e 's/\(.*\) \(.*\)$/\2 \1/' fich.txt</code></td><td>met le <b>dernier mot en tête</b></td></tr></table>
<ul class="sum"><li><code>\( … \)</code> <b>capture</b> une sous-chaîne, réutilisée dans le remplacement par <code>\1</code>, <code>\2</code>…</li><li><code>&amp;</code> dans le remplacement = tout le texte reconnu par le motif.</li><li>sed prend la correspondance qui commence <b>le plus à gauche</b>, puis la <b>plus longue</b> : sur <code>un␣␣texte</code>, <code>s/e.*t/(&amp;)/</code> donne <code>t(ext)e</code>.</li></ul>
<figure>${sedCapture()}</figure>
<div class="ex"><span class="bt">Script sed</span>Plusieurs commandes sed, une par ligne, dans un fichier :<pre><code>#!/bin/sed -f
s/à/\&amp;agrave;/g
s/é/\&amp;eacute;/g</code></pre><code>chmod u+x accents2html</code> puis <code>./accents2html texte</code> (ou <code>sed -f accents2html texte</code>) transforme <code>L'été à la plage.</code> en <code>L'&amp;eacute;t&amp;eacute; &amp;agrave; la plage.</code> Le <code>\&amp;</code> est nécessaire : sans antislash, <code>&amp;</code> serait remplacé par le texte reconnu.</div>

<h3>5. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Les points clés</span>
<ul class="sum">
<li>Regex : <code>.</code> n'importe quel caractère ; <code>*</code> 0+ fois le précédent ; <code>^</code>/<code>$</code> début/fin de ligne ; <code>[liste]</code> ; <code>\{n\}</code> ; <code>\</code> protège. <b>Distinctes</b> des jokers du shell : toujours entre apostrophes.</li>
<li><code>grep -c</code> compte, <code>-v</code> inverse, <code>-i</code> casse, <code>-n</code> numéros ; <code>sort -n</code> pour des nombres.</li>
<li><code>cut -c</code> positions, <code>cut -f -d</code> champs (listes <code>1,4</code>, <code>3-5</code>, <code>3-</code>) ; accepte un fichier.</li>
<li><code>tr</code> : remplacer / <code>-d</code> supprimer / <code>-s</code> compresser, <b>caractère par caractère</b>, <b>stdin uniquement</b>.</li>
<li><code>sed 's/motif/rempl/'</code> : 1re occurrence ; <code>g</code> toutes ; <code>&amp;</code> = reconnu ; <code>\(…\)</code> → <code>\1</code>, <code>\2</code> ; plus à gauche puis plus long.</li>
<li>Ces filtres <b>ne modifient pas</b> le fichier lu ; <code>ls -l | tr -s ' ' | cut -f9 -d' '</code> extrait les noms.</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Qu'est-ce qu'une expression régulière ?", c: ["un nom de fichier avec jokers", "un modèle de lignes de texte, composé de caractères normaux et de métacaractères", "une commande", "une variable du shell"], r: 1, e: "Une ligne y correspond ou non ; on la passe à grep, sed, expr…" },
  { id: "q2", q: "Que signifie * dans une expression régulière ?", c: ["n'importe quelle chaîne", "le caractère précédent répété 0 fois ou plus", "un caractère quelconque", "la fin de ligne"], r: 1, e: "Dans une regex, * répète le caractère qui précède. Dans un nom de fichier (shell), * est n'importe quelle chaîne." },
  { id: "q3", q: "Quelle ligne est affichée par grep '^a.*' ?", c: ["les lignes finissant par a", "les lignes commençant par a", "les lignes contenant exactement a", "les lignes vides"], r: 1, e: "^ ancre le début de ligne : a en premier, puis n'importe quelle suite." },
  { id: "q4", q: "Quel motif désigne exactement 2 caractères quelconques ?", c: [".*", "^..$", "..", "^2$"], r: 1, e: "^ et $ ancrent début et fin ; les deux points = exactement deux caractères." },
  { id: "q5", q: "Comment chercher littéralement la ligne a$b ?", c: ["grep a$b f", "grep 'a\\$b' f", "grep a*b f", "grep 'a.b' f"], r: 1, e: "Le \\ protège le $ dans la regex, et les apostrophes empêchent le shell de l'interpréter." },
  { id: "q6", q: "Que désigne ^a\\{3\\}$ ?", c: ["au moins 3 a", "exactement trois a", "un a suivi de 3 caractères", "3 lignes de a"], r: 1, e: "\\{3\\} répète trois fois le caractère précédent, ancré début et fin : la ligne aaa." },
  { id: "q7", q: "Pourquoi grep a* fichier est-il dangereux ?", c: ["il est trop lent", "le shell développe a* en liste de fichiers avant d'appeler grep", "il ne trouve rien", "il modifie fichier"], r: 1, e: "Sans apostrophes, le joker est interprété par le shell : grep ne reçoit pas la regex. Écrire grep 'a*' fichier." },
  { id: "q8", q: "Que fait grep -v 'e' f ?", c: ["compte les e", "affiche les lignes qui ne contiennent pas e", "affiche les lignes avec e", "supprime les e du fichier"], r: 1, e: "-v inverse la sélection. -c compte, -n numérote." },
  { id: "q9", q: "Que donne cut -c 3-5 sur DUPONT Jean… ?", c: ["DUP", "PON", "UPO", "ONT"], r: 1, e: "Caractères en position 3, 4 et 5 : D(1) U(2) P(3) O(4) N(5) → PON." },
  { id: "q10", q: "Que donne cut -f2 -d' ' sur « DUPONT Jean 05.61.75.18.47 » ?", c: ["DUPONT", "Jean", "05.61.75.18.47", "Jean 05.61.75.18.47"], r: 1, e: "Le champ 2 avec l'espace comme délimiteur est Jean." },
  { id: "q11", q: "Que fait tr -s ' ' ?", c: ["supprime les espaces", "compresse une suite d'espaces en une seule", "remplace l'espace par un saut de ligne", "met en majuscules"], r: 1, e: "-s (squeeze) compresse les répétitions du caractère indiqué (dernier argument)." },
  { id: "q12", q: "Quelle écriture est correcte pour tr ?", c: ["tr 'ce' 'to' fich.txt", "tr 'ce' 'to' < fich.txt", "tr fich.txt 'ce' 'to'", "tr -f fich.txt"], r: 1, e: "tr ne lit que l'entrée standard : redirection < ou pipe." },
  { id: "q13", q: "Que fait sed -e 's/te//g' ?", c: ["supprime la 1re occurrence de te", "supprime toutes les occurrences de te de chaque ligne", "remplace te par rien dans le fichier", "supprime les lignes contenant te"], r: 1, e: "g signifie globale : toutes les occurrences. Et le fichier lui-même n'est pas modifié." },
  { id: "q14", q: "Dans s/\\​(.*\\​) \\​(.*\\​)$/\\2 \\1/, que fait \\2 \\1 ?", c: ["double la ligne", "échange la dernière partie et le début : le dernier mot passe en tête", "supprime le dernier mot", "affiche le numéro de ligne"], r: 1, e: "\\​(…\\​) capture ; \\1 = début, \\2 = dernier mot. Les remettre dans l'ordre 2 puis 1 place le dernier mot en premier." },
  { id: "q15", q: "Quelle commande liste les noms des fichiers .txt d'après ls -l ?", c: ["ls -l | cut -f9 -d' '", "ls -l *.txt | tr -s ' ' | cut -f9 -d' '", "ls -l | grep 9", "ls -l | sed 9"], r: 1, e: "On compresse d'abord les espaces (largeur variable des colonnes), puis le nom est le 9e champ." },
], qcm));

const exemple = {
  titre: "Choisir et écrire la bonne commande de filtrage",
  enonce: r`<p>Le fichier <code>notes.txt</code> contient des lignes <code>NOM Prénom 12.5</code> (champs séparés par <b>un ou plusieurs espaces</b>). (1) Affiche les prénoms seulement. (2) Compte les lignes dont le nom commence par un D. (3) Transforme chaque ligne en <code>Prénom NOM</code>.</p>`,
  corrige: r`
<p><b>(1) Prénoms.</b> Les espaces sont en nombre variable : on <b>compresse</b> d'abord avec <code>tr</code> (qui ne lit que stdin), puis on prend le champ 2 :<pre><code>tr -s ' ' &lt; notes.txt | cut -f2 -d' '</code></pre></p>
<p><b>(2) Lignes dont le nom commence par D.</b> Ancre début de ligne et compteur : <pre><code>grep -c '^D' notes.txt</code></pre> (<code>'^D'</code> entre apostrophes ; sans <code>^</code>, on compterait tous les D n'importe où dans la ligne).</p>
<p><b>(3) Échanger deux mots.</b> Avec <code>sed</code> et deux captures : <pre><code>sed -e 's/^\([^ ]*\) *\([^ ]*\) .*$/\2 \1/' notes.txt</code></pre> Ici <code>\1</code> = nom, <code>\2</code> = prénom ; le reste de la ligne (la note) est supprimé. Version plus simple si une seule espace sépare les champs : <code>sed -e 's/\(.*\) \(.*\) .*/\2 \1/'</code>.</p>
<p><b>À retenir :</b> choisir l'outil par la nature du travail — <b>champs/positions → cut</b>, <b>caractères → tr</b>, <b>motif de ligne → grep</b>, <b>remplacer/réorganiser → sed</b> ; compresser les espaces avant cut si leur nombre varie.</p>`,
};

const exos = [
  { id: "e1", titre: "Quelle ligne correspond ?", enonce: r`<p>Lignes : <code>ab, a, , bab, aab, a1</code>. Pour chaque motif, donne les lignes affichées par <code>grep</code> : (1) <code>'^a*$'</code> ; (2) <code>'b$'</code> ; (3) <code>'^.a'</code> ; (4) <code>'a\{2\}'</code>.</p>`, indice: "Ancres ^ et $ : le motif doit couvrir toute la ligne.", corrige: r`<p>(1) <code>a</code>, la ligne vide (0 ou plus de a seulement). (2) <code>ab</code>, <code>bab</code>, <code>aab</code>. (3) le 2<sup>e</sup> caractère est un a : <code>bab</code> et <code>aab</code>. (4) deux a consécutifs n'importe où : <code>aab</code>.</p>` },
  { id: "e2", titre: "cut, c'est quoi ?", enonce: r`<p>Sur <code>DUPONT Jean 05.61.75.18.47</code>, donne le résultat de : (1) <code>cut -c 1-6</code> ; (2) <code>cut -f3 -d' ' | cut -f1 -d'.'</code> ; (3) <code>cut -c 8-</code>.</p>`, indice: "Compte les positions ; délimiteur espace puis point.", corrige: r`<p>(1) <code>DUPONT</code>. (2) champ 3 = <code>05.61.75.18.47</code>, puis champ 1 avec « . » : <code>05</code>. (3) à partir du caractère 8 : <code>Jean 05.61.75.18.47</code> (DUPONT=1-6, espace=7).</p>` },
  { id: "e3", titre: "tr : lequel ?", enonce: r`<p>Écris une commande <code>tr</code> qui : (1) met toutes les voyelles <code>a</code> en <code>A</code> ; (2) supprime tous les chiffres de <code>fich.txt</code> ; (3) transforme chaque suite d'espaces en un seul espace ; (4) remplace chaque saut de ligne par un espace.</p>`, indice: "tr ne lit que stdin ; -d supprime ; -s compresse.", corrige: r`<p>(1) <code>tr 'a' 'A' &lt; fich.txt</code> ; (2) <code>tr -d '0-9' &lt; fich.txt</code> ; (3) <code>tr -s ' ' &lt; fich.txt</code> ; (4) <code>tr '\n' ' ' &lt; fich.txt</code>.</p>` },
  { id: "e4", titre: "sed : prédire", enonce: r`<p>Ligne : <code>un␣␣texte</code>. Donne le résultat de : (1) <code>sed 's/e/E/'</code> ; (2) <code>sed 's/e/E/g'</code> ; (3) <code>sed 's/e.*t/(&amp;)/'</code> ; (4) <code>sed 's/\(.*\) \(.*\)$/\2 \1/'</code>.</p>`, indice: "Plus à gauche, puis plus long.", corrige: r`<p>(1) <code>un␣␣tExte</code> (1re occurrence : le premier e est dans « texte »). (2) <code>un␣␣tExtE</code>. (3) <code>un␣␣t(ext)e</code>. (4) <code>texte␣un␣</code> : on coupe au dernier espace ; \1 = « un␣ », \2 = « texte ».</p>` },
];

export default {
  id: "bas-3",
  duree: "environ 55 min de lecture",
  objectifs: [
    "Décrire un modèle de ligne avec une expression régulière (., *, ^, $, [liste], \\{n\\}).",
    "Distinguer métacaractères du shell et des expressions régulières.",
    "Utiliser grep (-c, -v, -i, -n) et sort (-n).",
    "Utiliser cut (caractères ou champs), tr (remplacer, supprimer, compresser) et sed (substitution).",
    "Enchaîner ces filtres avec des pipes pour extraire une information.",
  ],
  savoirFaire: [
    "Avoir lu le cours 2 : stdin/stdout, redirections, pipe, apostrophes.",
    "Savoir ce qu'est une ligne de texte, un champ, un délimiteur.",
    "Savoir lancer grep sur un fichier.",
  ],
  cours, controles, exemple, exos,
};
