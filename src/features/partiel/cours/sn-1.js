// Cours « Architecture des ordinateurs » (SN, cours 1). Source (jamais modifiée) : sn cm-9-mw3r0owe (CM6 Architecture des systèmes informatiques).
import { rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/sn-1.js";
const r = String.raw;

const ARR = (id) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs>`;

// Modèle de von Neumann avec les trois bus.
function neumann() {
  const b = (x, y, w, h, t, s, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${f}" stroke="var(--line)"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">${t}</text>${s ? `<text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" font-size="10.5" fill="currentColor">${s}</text>` : ""}`;
  return `<svg viewBox="0 0 560 280" style="width:100%;max-width:620px" role="img" aria-label="Modèle de von Neumann">${ARR("n1")}`
    + b(14, 20, 230, 100, "UNITÉ CENTRALE (CPU)", "", "rgba(96,165,250,.20)") + b(26, 56, 100, 50, "unité de commande", "", "rgba(96,165,250,.45)") + b(134, 56, 100, 50, "ALU (calcule)", "", "rgba(245,158,11,.45)")
    + b(316, 20, 230, 100, "MÉMOIRE", "programme ET données, en binaire", "rgba(34,197,94,.35)")
    + `<rect x="14" y="150" width="532" height="14" rx="7" fill="rgba(148,163,184,.30)" stroke="var(--line)"/><text x="280" y="161" text-anchor="middle" font-size="10.5" fill="currentColor">BUS : commandes · données · adresses</text>`
    + `<line x1="129" y1="120" x2="129" y2="150" stroke="var(--acc)" stroke-width="2"/><line x1="431" y1="120" x2="431" y2="150" stroke="var(--acc)" stroke-width="2"/>`
    + b(14, 190, 530, 60, "ENTRÉES-SORTIES", "clavier, souris, écran, disque, réseau (via des contrôleurs et des pilotes)", "rgba(168,85,247,.28)")
    + `<line x1="280" y1="164" x2="280" y2="190" stroke="var(--acc)" stroke-width="2"/><text x="14" y="272" font-size="11.5" fill="var(--muted)">Le programme est stocké en mémoire comme les données : c'est le modèle de von Neumann (1945).</text></svg>`;
}

// Hiérarchie mémoire en pyramide.
function pyramide() {
  const n = [["Registres", "dans le CPU · ~ 1 Kio · le plus rapide", "rgba(239,68,68,.45)"], ["Cache L1 (64–128 Kio / cœur)", "50 Gio/s", "rgba(245,158,11,.45)"], ["Cache L2 (512 Kio – 6 Mio)", "30 Gio/s", "rgba(234,179,8,.40)"], ["Cache L3 (4–64 Mio, partagé)", "20 Gio/s", "rgba(34,197,94,.40)"], ["RAM (4–128 Gio)", "10 Gio/s · volatile", "rgba(59,130,246,.40)"], ["Mémoire de masse : SSD, disque dur (Tio)", "~150 Mio/s (HDD) · non volatile", "rgba(168,85,247,.40)"]];
  let s = `<svg viewBox="0 0 560 290" style="width:100%;max-width:620px" role="img" aria-label="Hiérarchie mémoire">`;
  n.forEach(([t, d, f], i) => { const w = 200 + i * 60, x = 280 - w / 2, y = 10 + i * 44; s += `<rect x="${x}" y="${y}" width="${w}" height="38" rx="6" fill="${f}" stroke="var(--line)"/><text x="280" y="${y + 17}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${t}</text><text x="280" y="${y + 31}" text-anchor="middle" font-size="10.5" fill="currentColor">${d}</text>`; });
  return s + `<text x="8" y="22" font-size="11" fill="var(--ok)">▲ plus rapide, plus cher, plus petit</text><text x="8" y="284" font-size="11" fill="var(--acc)">▼ plus grand, plus lent, moins cher</text></svg>`;
}

// Trois bus entre CPU et mémoire.
function bus() {
  const b = (x, w, t, f) => `<rect x="${x}" y="30" width="${w}" height="90" rx="10" fill="${f}" stroke="var(--line)"/><text x="${x + w / 2}" y="80" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">${t}</text>`;
  const L = (y, t, c, dir) => `<line x1="${dir === "r" ? 140 : 400}" y1="${y}" x2="${dir === "r" ? 400 : 140}" y2="${y}" stroke="${c}" stroke-width="2.2" marker-end="url(#b1)"/><text x="270" y="${y - 5}" text-anchor="middle" font-size="11.5" fill="${c}">${t}</text>`;
  return `<svg viewBox="0 0 560 150" style="width:100%;max-width:620px" role="img" aria-label="Les trois bus">${ARR("b1")}` + b(14, 126, "CPU", "rgba(96,165,250,.35)") + b(420, 126, "MÉMOIRE", "rgba(34,197,94,.35)") + L(52, "bus d'ADRESSES : l'adresse de la case voulue", "var(--acc)", "r") + L(80, "bus de COMMANDES : lire / écrire", "var(--ko,#c0392b)", "r") + L(108, "bus de DONNÉES : la valeur (dans les deux sens)", "var(--ok)", "l") + `</svg>`;
}

// Les trois phases d'une instruction.
function phases() {
  const p = (x, n, t, s, f) => `<rect x="${x}" y="30" width="170" height="104" rx="10" fill="${f}" stroke="var(--line)"/><text x="${x + 85}" y="52" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">${n}. ${t}</text>` + s.map((l, i) => `<text x="${x + 85}" y="${74 + i * 16}" text-anchor="middle" font-size="11" fill="currentColor">${l}</text>`).join("");
  return `<svg viewBox="0 0 560 170" style="width:100%;max-width:620px" role="img" aria-label="Phases d'une instruction">${ARR("p1")}`
    + p(8, 1, "Recherche", ["PC → bus d'adresses", "lecture de la case", "instruction → registre RI"], "rgba(96,165,250,.35)")
    + p(195, 2, "Décodage", ["l'unité de commande", "traduit RI en commandes", "cherche l'opérande"], "rgba(245,158,11,.35)")
    + p(382, 3, "Exécution", ["ALU calcule le résultat", "flags Z, C, N, V, P mis à jour", "PC → instruction suivante"], "rgba(34,197,94,.35)")
    + `<line x1="178" y1="82" x2="193" y2="82" stroke="var(--acc)" stroke-width="2" marker-end="url(#p1)"/><line x1="365" y1="82" x2="380" y2="82" stroke="var(--acc)" stroke-width="2" marker-end="url(#p1)"/>`
    + `<text x="14" y="156" font-size="11.5" fill="var(--muted)">Et on recommence avec la suivante : c'est la boucle du processeur.</text></svg>`;
}

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Un ordinateur, c'est un <b>processeur</b> qui exécute des instructions stockées dans une <b>mémoire</b>, avec des <b>périphériques</b> pour communiquer, le tout relié par des <b>bus</b>. Ce cours explique : qui fait quoi (CPU, mémoire, bus, chipset), pourquoi il y a <b>plusieurs mémoires</b> (vite/petit contre lent/grand), comment <b>calculer</b> avec les unités (Kio, Gio, débit) et comment une instruction s'exécute en trois phases.</div>

<h3>1. Savoir-faire : binaire, hexadécimal, puissances de 2</h3>
<div class="def"><span class="bt">Rappel</span>Avec <b>\(n\) bits</b> on représente <b>\(2^n\)</b> valeurs différentes : 8 bits → \(2^8=256\) valeurs (de 0 à 255). <b>Binaire → décimal</b> : chaque bit vaut une puissance de 2, ex. \(1011_2=8+0+2+1=11\). <b>Hexadécimal</b> (base 16) : chiffres 0–9 puis A (10) à F (15) ; <b>un chiffre hexa = 4 bits</b>, donc un octet = 2 chiffres : \(\text{FF}_{16}=15\times16+15=255\).</div>
<table class="tbl"><tr><th>Unité</th><th>Valeur</th><th>Préfixe décimal</th></tr><tr><td>1 octet</td><td>8 bits</td><td></td></tr><tr><td>1 Kio (kibioctet)</td><td>\(2^{10}=1\,024\) octets</td><td>1 ko = 1 000 octets</td></tr><tr><td>1 Mio</td><td>\(2^{20}\) octets</td><td>1 Mo = \(10^6\)</td></tr><tr><td>1 Gio</td><td>\(2^{30}\) octets</td><td>1 Go = \(10^9\)</td></tr><tr><td>1 Tio</td><td>\(2^{40}\) octets</td><td>1 To = \(10^{12}\)</td></tr></table>
<div class="warn"><span class="bt">Kio ≠ ko</span>Préfixes <b>binaires</b> (kibi, mébi, gibi…) = puissances de <b>2</b>. Préfixes <b>décimaux</b> (kilo, méga, giga) = puissances de <b>10</b>. Et <b>1 octet = 8 bits</b> : pensez au facteur 8 pour passer en bits.</div>
<div class="ex"><span class="bt">Exemple</span>Une barrette de 8 Gio contient \(8\times2^{30}=2^{33}\) octets, soit \(2^{33}\times8=2^{36}=68\,719\,476\,736\) bits.</div>

<h3>2. Généralités : le modèle de von Neumann</h3>
<div class="def"><span class="bt">Définitions</span><b>Système informatique</b> : ensemble de matériel (<i>hardware</i>) et de logiciels (<i>software</i>) qui traite des informations automatiquement. <b>Instruction</b> : ordre élémentaire donné à l'ordinateur. <b>Logiciel / programme</b> : suite d'instructions. <b>Architecture</b> : organisation des unités et de leurs interconnexions (toujours un <b>compromis</b> : performances contre coût, etc.).</div>
<figure>${neumann()}</figure>
<table class="tbl"><tr><th>Élément</th><th>Rôle</th></tr><tr><td><b>Unité centrale</b> (unité de contrôle + UAL)</td><td>exécute les instructions</td></tr><tr><td><b>Mémoire</b></td><td>stocke en binaire <b>données ET instructions</b> (le programme est en mémoire)</td></tr><tr><td><b>Entrées-sorties</b></td><td>gèrent les périphériques et la communication avec l'extérieur</td></tr><tr><td><b>Bus</b></td><td>font communiquer ces éléments</td></tr></table>
<p><b>Machine virtuelle :</b> entre l'utilisateur et le matériel on empile <i>applications → système d'exploitation → matériel</i>. Ce que voit l'utilisateur masque les caractéristiques physiques du matériel et offre des fonctions ergonomiques.</p>
<table class="tbl"><tr><th>Type de machine</th><th>Caractéristiques</th></tr><tr><td><b>Mainframe</b> (supercalculateur)</td><td>très grande puissance de calcul, grandes capacités d'E/S, très haute fiabilité (météo, simulation…)</td></tr><tr><td><b>Station de travail</b> / <b>serveur</b></td><td>performants, fiables, beaucoup de mémoire ; le serveur fournit des services sur un réseau</td></tr><tr><td><b>Ordinateur personnel</b></td><td>de bureau (carte-mère dans un boîtier) ou portable</td></tr></table>

<h3>3. Le microprocesseur (CPU)</h3>
<div class="def"><span class="bt">Définition · microprocesseur</span>Le cœur de l'ordinateur : il <b>récupère, décode puis exécute</b> les instructions d'un programme (en mémoire) pour traiter les données (en mémoire aussi). Il intègre plusieurs <b>cœurs</b>.</div>
<ul class="sum"><li><b>UAL / ALU</b> (unité arithmétique et logique) : réalise les calculs (+, −, ×, /, ET, OU, NON).</li><li><b>Unité de commande</b> : coordonne tous les composants pour exécuter les instructions ; décode.</li><li><b>Registres</b> : petites mémoires <b>dans le processeur</b> qui stockent les opérandes et résultats de l'ALU (les plus rapides de toutes).</li></ul>
<div class="def"><span class="bt">Instruction et jeu d'instructions</span>Une <b>instruction</b> a deux champs : le <b>code opération</b> (l'action) et le <b>code opérande</b> (les paramètres : donnée ou adresse). Ex. <code>SHL AX, 01</code> : <code>SHL</code> = décalage à gauche, <code>AX, 01</code> = le registre et 1 bit. Le <b>jeu d'instructions</b> est l'ensemble des opérations élémentaires du processeur ; 4 catégories : <b>accès mémoire</b> (lectures, écritures, transferts entre registres) ; <b>arithmétiques</b> ; <b>logiques</b> (ET, OU, OU exclusif, NON) ; <b>contrôle</b> (séquence, branchements conditionnels).</div>
<h4>Mesurer la puissance</h4>
<ul class="sum"><li><b>Fréquence d'horloge</b> (en Hz) : nombre de « tops » par seconde ; <b>1 cycle = 1 période</b> : \(P=\dfrac1f\) et \(f=\dfrac1P\). \(1\text{ GHz}=10^9\) Hz, \(1\text{ ns}=10^{-9}\) s. Ex. 2,7 GHz → un top dure \(1/2{,}7\cdot10^{9}\approx0{,}37\) ns ; un top toutes les 0,5 ns → 2 GHz.</li><li><b>MIPS</b> : millions d'instructions par seconde. À fréquence égale, plus de cœurs = plus de MIPS.</li></ul>
<div class="note"><span class="bt">La fréquence ne suffit pas</span>Core i9 (18 cœurs, 3–4,5 GHz, 412 090 MIPS) contre Ryzen Threadripper 3990X (64 cœurs, 2,9–4,3 GHz, 2 356 230 MIPS) : fréquence plus basse mais près de <b>6 fois plus de MIPS</b> grâce aux cœurs.</div>
<p><b>Pour aller plus loin :</b> le <b>pipeline</b> (travail à la chaîne : pendant qu'une instruction s'exécute, la suivante est décodée et la suivante lue) ; le <b>multi-cœur</b> ; <b>CISC</b> (nombreuses instructions complexes : x86 d'Intel/AMD) contre <b>RISC</b> (peu d'instructions simples et rapides : ARM, Apple M1/M2).</p>

<h3>4. La mémoire</h3>
<div class="def"><span class="bt">Définition · mémoire</span>Composant qui stocke des informations (données, instructions), formé de <b>mots-mémoire</b> (cases de \(n\) bits) identifiés chacun par une <b>adresse</b>. Une adresse sur \(n\) bits désigne au plus \(2^n\) cases (d'adresses 0 à \(2^n-1\)). Ex. 16 bits → \(2^{16}=65\,536\) cases ; adresses de 32 bits et cases d'un octet → \(2^{32}\) octets = <b>4 Gio</b> (d'où la limite des systèmes 32 bits).</div>
<p><b>Caractéristiques :</b> <b>capacité</b> ; <b>temps d'accès</b> (entre le lancement d'une lecture/écriture et la disponibilité de la première information) ; <b>temps de cycle</b> (intervalle minimum entre deux demandes) ; <b>débit</b> ; <b>volatilité</b> (garde-t-elle ses informations sans courant ?).</p>
<h4>La hiérarchie mémoire</h4>
<p>La mémoire idéale serait grande, rapide, à fort débit et non volatile. En pratique : <b>grande = lente, rapide = chère</b>. On combine donc plusieurs mémoires en pyramide.</p>
<figure>${pyramide()}</figure>
<ul class="sum"><li><b>Registres</b> : dans le processeur, les plus rapides (64 bits pour les entiers).</li><li><b>Caches</b> : petites mémoires rapides qui gardent les données les plus utilisées pour accélérer l'accès à la RAM. L1 (par cœur, séparé données/instructions), L2, L3 (partagé entre cœurs). Plus le niveau est élevé, plus le cache est grand… et plus lent.</li></ul>
<table class="tbl"><tr><th></th><th>RAM (mémoire vive)</th><th>ROM (mémoire morte)</th></tr><tr><td>Accès</td><td>lecture <b>et</b> écriture</td><td>lecture seulement</td></tr><tr><td>Volatile ?</td><td><b>oui</b> : perdue à l'extinction</td><td>non</td></tr><tr><td>Contenu</td><td>données et programmes en cours d'exécution</td><td>programme d'initialisation (BIOS), accès aux périphériques</td></tr></table>
<p>La RAM des PC est de la <b>DRAM</b> (dynamique) : barrettes peu coûteuses mais à <b>rafraîchissement</b> régulier.</p>
<table class="tbl"><tr><th>Mémoire de masse</th><th>Exemples</th></tr><tr><td>Magnétique</td><td>disque dur (HDD, jusqu'à 20 To), bandes</td></tr><tr><td>Optique</td><td>CD 700 Mo, DVD 4,7 Go, Blu-ray 25–50 Go</td></tr><tr><td>Électronique</td><td>clé USB / flash, <b>SSD</b> (512 Go à 16 To)</td></tr></table>
<div class="note"><span class="bt">HDD ou SSD ?</span>Le <b>HDD</b> est <b>mécanique</b> (plateaux magnétiques qui tournent, tête de lecture). Le <b>SSD</b> est en mémoire flash, <b>sans pièce mobile</b> : beaucoup plus rapide et résistant aux chocs, mais plus cher par Go.</div>

<h3>5. Les bus, le chipset et les périphériques</h3>
<div class="def"><span class="bt">Définition · bus</span>Ensemble de conducteurs reliant les composants (pistes du circuit imprimé). Trois bus <b>logiques</b> :</div>
<figure>${bus()}</figure>
<table class="tbl"><tr><th>Bus</th><th>Transporte</th></tr><tr><td><b>Commandes</b></td><td>les signaux de commande (issus des instructions)</td></tr><tr><td><b>Données</b></td><td>les données</td></tr><tr><td><b>Adresses</b></td><td>l'adresse du mot-mémoire visé (lecture ou écriture)</td></tr></table>
<div class="retenir"><span class="bt">Débit d'un bus</span>\[\text{débit}=\text{capacité (largeur)}\times\text{vitesse}\] en b/s (<b>bits</b>) ou B/s (<b>octets</b>). <b>Temps de transfert = quantité de données ÷ débit.</b></div>
<div class="ex"><span class="bt">Exemples</span>Bus de 64 bits à 100 MHz : \(64\times100\cdot10^{6}=6{,}4\cdot10^{9}\) bits/s = 800 millions d'octets/s. <br>Bus de 8 bits (1 octet) à 500 MHz : débit \(1\times500\cdot10^{6}\) = 500 Mo/s ; 4 Mio = \(4\times2^{20}\approx4{,}19\cdot10^{6}\) octets → \(\approx8{,}4\) ms.</div>
<p><b>Le chipset</b> (« processeur de la carte-mère ») : <b>Northbridge</b> = communications <b>rapides</b> (processeur, RAM, carte graphique), de plus en plus intégré au processeur ; <b>Southbridge</b> = contrôleur des <b>entrées-sorties</b> (USB, SATA, PCI, Ethernet, audio), indépendant du processeur.</p>
<p><b>Les périphériques</b> sont reliés par un <b>contrôleur</b> (avec un pilote) qui les connecte au bus de données et gère les échanges (ex. contrôleur SATA pour un disque). Les <b>cartes d'extension</b> (son, wi-fi, réseau, graphique) se branchent sur les ports PCI / PCI Express. <b>Liaison série</b> : bits un par un sur un seul conducteur, longues distances (USB, SATA, PCI Express, Thunderbolt) ; <b>liaison parallèle</b> : bits d'un mot simultanément sur plusieurs lignes, courtes distances (interférences). La série a pris le dessus à haut débit.</p>

<h3>6. Exécuter une instruction</h3>
<p><b>Un programme :</b> (1) chargé de la mémoire de masse en mémoire centrale ; (2) exécuté instruction par instruction ; (3) les données sont chargées, lues pour traitement, les résultats écrits en mémoire centrale, puis enregistrés sur le disque.</p>
<figure>${phases()}</figure>
<ol class="steps"><li><b>Recherche</b> : le registre <b>PC</b> (compteur de programme) contient l'adresse de l'instruction suivante ; l'unité de commande la met sur le bus d'adresses et ordonne la lecture ; après le temps d'accès, l'instruction arrive par le bus de données dans le registre <b>RI</b> (registre instruction).</li><li><b>Décodage</b> : l'unité de commande transforme l'instruction en commandes élémentaires ; si besoin, elle récupère l'opérande en mémoire dans un registre.</li><li><b>Exécution</b> : le micro-programme est exécuté (par l'ALU) ; les <b>drapeaux</b> du registre d'état sont mis à jour ; le PC est positionné sur l'instruction suivante.</li></ol>
<table class="tbl"><tr><th>Drapeau</th><th>À 1 si le résultat…</th></tr><tr><td><b>Z</b> (Zero)</td><td>est nul</td></tr><tr><td><b>C</b> (Carry)</td><td>a produit une retenue</td></tr><tr><td><b>N</b> (Negative)</td><td>est négatif</td></tr><tr><td><b>V</b> (Overflow)</td><td>dépasse la capacité du registre</td></tr><tr><td><b>P</b> (Parity)</td><td>a un nombre pair de bits à 1</td></tr></table>

<h3>7. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Les points clés</span>
<ul class="sum">
<li><b>von Neumann</b> : UC (commande + ALU), mémoire (programme + données), E/S, bus.</li>
<li><b>CPU = ALU</b> (calcule) <b>+ unité de commande</b> (décode, coordonne) <b>+ registres</b>. Instruction = code opération + opérande ; jeu : mémoire, arithmétique, logique, contrôle.</li>
<li>\(P=1/f\) ; MIPS ≠ fréquence (les cœurs comptent). Kio = \(2^{10}\) octets ; 1 octet = 8 bits ; \(n\) bits → \(2^n\) valeurs/adresses.</li>
<li>Hiérarchie : registres → L1 → L2 → L3 → RAM → masse (de plus en plus grand, lent, bon marché). RAM volatile ; ROM lecture seule (BIOS) ; SSD sans pièce mobile.</li>
<li>3 bus (commandes, données, adresses) ; débit = largeur × vitesse ; Northbridge rapide, Southbridge E/S.</li>
<li>Instruction : recherche (PC → RI), décodage, exécution (flags, PC suivant).</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Dans le modèle de von Neumann, où sont stockés le programme et les données ?", c: ["le programme dans le CPU, les données en mémoire", "tous deux dans la mémoire, en binaire", "le programme sur le disque seulement", "dans les bus"], r: 1, e: "Le programme est en mémoire, comme les données : c'est le point clé du modèle." },
  { id: "q2", q: "Quelles sont les deux unités essentielles du microprocesseur ?", c: ["la RAM et la ROM", "l'unité arithmétique et logique et l'unité de commande", "le Northbridge et le Southbridge", "le cache et le bus"], r: 1, e: "L'UAL calcule ; l'unité de commande décode et coordonne. Les registres complètent le CPU." },
  { id: "q3", q: "Qu'est-ce qu'un registre ?", c: ["une mémoire de masse", "une petite mémoire très rapide située dans le processeur", "un bus", "un fichier du système"], r: 1, e: "Les registres stockent opérandes et résultats de l'ALU ; ce sont les mémoires les plus rapides." },
  { id: "q4", q: "Quelles sont les quatre catégories du jeu d'instructions ?", c: ["lire, écrire, copier, supprimer", "accès mémoire, arithmétiques, logiques, contrôle", "entrée, sortie, bus, cache", "ET, OU, NON, XOR"], r: 1, e: "Accès à la mémoire, opérations arithmétiques, opérations logiques, contrôle (séquence, branchements)." },
  { id: "q5", q: "Une horloge à 2 GHz : combien dure un top ?", c: ["2 ns", "0,5 ns", "5 ns", "0,2 ns"], r: 1, e: "P = 1/f = 1/(2×10⁹) = 0,5×10⁻⁹ s = 0,5 ns." },
  { id: "q6", q: "Un top d'horloge toutes les 0,5 ns : quelle fréquence ?", c: ["0,5 GHz", "2 GHz", "5 GHz", "20 GHz"], r: 1, e: "f = 1/P = 1/(0,5×10⁻⁹) = 2×10⁹ Hz = 2 GHz." },
  { id: "q7", q: "Combien de valeurs différentes avec 8 bits ?", c: ["8", "64", "256", "255"], r: 2, e: "2⁸ = 256 valeurs (de 0 à 255)." },
  { id: "q8", q: "Que vaut FF en hexadécimal ?", c: ["16", "155", "255", "256"], r: 2, e: "F = 15 : 15×16 + 15 = 255." },
  { id: "q9", q: "Quelle différence entre un mébioctet et un mégaoctet ?", c: ["aucune", "1 Mio = 2²⁰ octets, 1 Mo = 10⁶ octets", "1 Mio = 10⁶ octets", "1 Mo = 2²⁰ octets"], r: 1, e: "Préfixes binaires (kibi, mébi, gibi) = puissances de 2 ; préfixes décimaux (kilo, méga, giga) = puissances de 10." },
  { id: "q10", q: "Combien de bits dans un tébioctet ?", c: ["2⁴⁰", "2⁴³", "2³⁰", "10¹²"], r: 1, e: "1 Tio = 2⁴⁰ octets = 2⁴⁰ × 8 = 2⁴³ bits." },
  { id: "q11", q: "Parmi ces mémoires, laquelle est la plus rapide ?", c: ["la RAM", "le cache L3", "le cache L1", "le SSD"], r: 2, e: "Registres > L1 > L2 > L3 > RAM > mémoire de masse." },
  { id: "q12", q: "Quelle assertion sur les mémoires est FAUSSE ?", c: ["le registre a le temps d'accès le plus court", "le cache est plus rapide que la mémoire centrale", "le cache L3 est plus lent que le L1", "le cache est plus lent que la mémoire centrale"], r: 3, e: "Le cache est plus rapide que la RAM (c'est son rôle) et plus proche du CPU." },
  { id: "q13", q: "La RAM est…", c: ["non volatile, en lecture seule", "volatile, en lecture et écriture", "non volatile, en lecture et écriture", "volatile, en lecture seule"], r: 1, e: "RAM = vive, volatile, lecture/écriture ; ROM = morte, lecture seule (BIOS)." },
  { id: "q14", q: "Un bus de 8 bits à 100 MHz : quel débit ?", c: ["800 Mo/s", "100 Mo/s", "8 Mo/s", "100 Mbit/s"], r: 1, e: "Largeur 1 octet × 100×10⁶ Hz = 100 Mo/s (soit 800 Mbit/s)." },
  { id: "q15", q: "Quel est le rôle du Northbridge ?", c: ["gérer les entrées-sorties USB", "assurer les communications rapides entre CPU, RAM et carte graphique", "chauffer la carte-mère", "stocker le BIOS"], r: 1, e: "Northbridge = communications rapides ; Southbridge = entrées-sorties (USB, SATA, Ethernet…)." },
  { id: "q16", q: "Dans quel registre est rangée l'instruction lue en mémoire ?", c: ["PC", "RI", "AX", "le registre d'état"], r: 1, e: "Le PC donne l'adresse de la prochaine instruction ; elle est rangée dans le registre instruction (RI)." },
  { id: "q17", q: "Que signifie le drapeau Z à 1 ?", c: ["retenue", "résultat nul", "résultat négatif", "dépassement"], r: 1, e: "Z (Zero) : résultat nul. C retenue, N négatif, V dépassement, P parité." },
], qcm));

const exemple = {
  titre: "Calculer un débit, une capacité et un temps de transfert",
  enonce: r`<p>Un bus de <b>32 bits</b> fonctionne à <b>200 MHz</b>. (1) Quel est son débit en Mo/s ? (2) Combien de temps pour transférer un fichier de <b>8 Mio</b> ? (3) Avec des adresses de 24 bits et des cases d'un octet, quelle taille de mémoire peut-on adresser ?</p>`,
  corrige: r`
<p><b>(1) Débit.</b> Largeur en octets = \(32/8=4\) octets. Débit = largeur × vitesse = \(4\times200\cdot10^{6}=800\cdot10^{6}\) octets/s = <b>800 Mo/s</b> (= 6,4 Gbit/s).</p>
<p><b>(2) Temps.</b> \(8\text{ Mio}=8\times2^{20}=8\,388\,608\) octets. Temps = quantité ÷ débit = \(8\,388\,608/800\cdot10^{6}\approx\) <b>10,5 ms</b>. (Attention : Mio en puissances de 2, Mo/s en puissances de 10.)</p>
<p><b>(3) Mémoire adressable.</b> 24 bits d'adresse → \(2^{24}=16\,777\,216\) cases d'un octet = <b>16 Mio</b>.</p>
<p><b>À retenir :</b> toujours repasser en <b>octets</b> et en <b>puissances</b> cohérentes avant de diviser ; débit = largeur × vitesse ; \(n\) bits d'adresse → \(2^n\) cases.</p>`,
};

const exos = [
  { id: "e1", titre: "Ordonner des mémoires", enonce: r`<p>Classe de la plus rapide à la plus lente : RAM, registre, cache L2, SSD, cache L1. Puis par capacité croissante.</p>`, indice: "Pyramide : plus proche du CPU = plus rapide et plus petit.", corrige: r`<p>Vitesse : registre &gt; L1 &gt; L2 &gt; RAM &gt; SSD. Capacité croissante : registre &lt; L1 &lt; L2 &lt; RAM &lt; SSD.</p>` },
  { id: "e2", titre: "Phases d'une instruction", enonce: r`<p>Le PC contient 0x200. Décris, dans l'ordre, ce qui se passe pour exécuter l'instruction à cette adresse jusqu'à la mise à jour du PC.</p>`, indice: "Recherche, décodage, exécution.", corrige: r`<p>(1) l'unité de commande place 0x200 sur le bus d'adresses et ordonne une lecture ; la case arrive par le bus de données dans RI. (2) Décodage : traduction en commandes élémentaires, récupération éventuelle de l'opérande. (3) Exécution par l'ALU, mise à jour des flags, PC placé sur l'instruction suivante.</p>` },
  { id: "e3", titre: "Taille mémoire", enonce: r`<p>(a) Combien de cases adresse-t-on avec 20 bits ? (b) Combien de bits d'adresse faut-il pour 64 Kio d'octets ?</p>`, indice: "2^n ; 64 Kio = 2^6 × 2^10.", corrige: r`<p>(a) \(2^{20}=1\,048\,576\) cases (1 Mio si cases d'un octet). (b) 64 Kio = \(2^{16}\) octets → <b>16 bits</b>.</p>` },
];

export default {
  id: "sn-1",
  duree: "environ 50 min de lecture",
  objectifs: [
    "Décrire le modèle de von Neumann et le rôle de l'UAL, de l'unité de commande, des registres.",
    "Calculer avec les puissances de 2, les unités (Kio/ko), la période et la fréquence d'horloge.",
    "Placer les mémoires dans la hiérarchie (registres, caches, RAM, masse) et distinguer RAM/ROM, HDD/SSD.",
    "Distinguer les trois bus, calculer un débit et un temps de transfert, situer Northbridge/Southbridge.",
    "Décrire les trois phases d'exécution d'une instruction et les drapeaux.",
  ],
  savoirFaire: [
    "Savoir lire des puissances de 2 et de 10 (2¹⁰ = 1024, 10⁶…).",
    "Savoir convertir une valeur binaire en décimal et un chiffre hexadécimal en 4 bits.",
    "Savoir ce qu'est un processeur, une mémoire, un périphérique (vu au lycée / cours BAS).",
  ],
  cours, controles, exemple, exos,
};
