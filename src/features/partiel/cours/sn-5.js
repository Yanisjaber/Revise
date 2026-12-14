// Cours « Droit du numérique : logiciels, licences et données personnelles » (SN, cours 5). Sources (jamais modifiées) : sn cm-9 (CM3 licences), cm-9-mw3que2l (CM4 RGPD).
import { rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/sn-5.js";
const r = String.raw;

// Gratuit / libre : quatre cases.
function gratuitLibre() {
  const c = (x, y, t, s, f) => `<rect x="${x}" y="${y}" width="190" height="64" rx="10" fill="${f}" stroke="var(--line)"/><text x="${x + 95}" y="${y + 26}" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">${t}</text><text x="${x + 95}" y="${y + 46}" text-anchor="middle" font-size="11" fill="currentColor">${s}</text>`;
  return `<svg viewBox="0 0 560 230" style="width:100%;max-width:620px" role="img" aria-label="Gratuit et libre"><text x="215" y="36" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ok)">LIBRE</text><text x="425" y="36" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ko,#c0392b)">PAS LIBRE</text><text x="14" y="94" font-size="12.5" font-weight="700" fill="var(--ok)">GRATUIT</text><text x="14" y="174" font-size="12.5" font-weight="700" fill="var(--ko,#c0392b)">PAYANT</text>`
    + c(120, 50, "Linux, Debian", "libre ET gratuit", "rgba(34,197,94,.40)") + c(330, 50, "Acrobat Reader, macOS", "gratuit mais propriétaire", "rgba(245,158,11,.40)")
    + c(120, 130, "Distribution Linux vendue", "libre mais payant", "rgba(96,165,250,.40)") + c(330, 130, "Microsoft Word", "ni libre ni gratuit", "rgba(239,68,68,.35)") + `</svg>`;
}

// Licences : de la plus contaminante à la plus permissive.
function spectre() {
  const n = [["GPL", "copyleft fort : contaminante", "rgba(239,68,68,.45)"], ["LGPL", "copyleft faible : bibliothèque", "rgba(245,158,11,.45)"], ["CeCILL", "libre, droit français, compatible GPL", "rgba(234,179,8,.40)"], ["BSD · MIT · Apache", "permissives : reprise possible en propriétaire", "rgba(34,197,94,.45)"]];
  let s = `<svg viewBox="0 0 560 200" style="width:100%;max-width:620px" role="img" aria-label="Licences libres"><defs><marker id="s1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs><line x1="14" y1="34" x2="546" y2="34" stroke="var(--acc)" stroke-width="2" marker-end="url(#s1)"/><text x="14" y="22" font-size="11.5" fill="var(--muted)">plus contraignant</text><text x="546" y="22" text-anchor="end" font-size="11.5" fill="var(--muted)">plus permissif</text>`;
  n.forEach(([t, d, f], i) => { const x = 14 + i * 134; s += `<rect x="${x}" y="52" width="126" height="88" rx="10" fill="${f}" stroke="var(--line)"/><text x="${x + 63}" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${t}</text>`; d.match(/.{1,19}(\s|$)/g).forEach((l, k) => (s += `<text x="${x + 63}" y="${98 + k * 15}" text-anchor="middle" font-size="10.5" fill="currentColor">${l.trim()}</text>`)); });
  return s + `<text x="14" y="170" font-size="11.5" fill="currentColor">GPL (≈ 70 %) + LGPL (≈ 10 %) = plus de 80 % des projets libres.</text><text x="14" y="188" font-size="11.5" fill="currentColor">Copyleft : le logiciel redistribué reste sous la même licence libre.</text></svg>`;
}

// Pseudonymisation contre anonymisation.
function pseudo() {
  const b = (x, y, w, t, f) => `<rect x="${x}" y="${y}" width="${w}" height="34" rx="8" fill="${f}" stroke="var(--line)"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-size="12" fill="currentColor">${t}</text>`;
  const a = (x1, y, x2) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="var(--acc)" stroke-width="2" marker-end="url(#p1)"/>`;
  return `<svg viewBox="0 0 560 190" style="width:100%;max-width:620px" role="img" aria-label="Pseudonymisation et anonymisation"><defs><marker id="p1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs>`
    + `<text x="14" y="18" font-size="12" font-weight="700" fill="var(--acc)">Pseudonymisation : réversible → ENCORE des données personnelles</text>` + b(14, 28, 130, "Jean Dupont", "rgba(96,165,250,.35)") + a(144, 45, 200) + b(200, 28, 120, "client #4821", "rgba(245,158,11,.40)") + `<text x="332" y="50" font-size="11" fill="currentColor">+ table de correspondance (gardée à part)</text>`
    + `<text x="14" y="102" font-size="12" font-weight="700" fill="var(--ok)">Anonymisation : irréversible → PLUS des données personnelles</text>` + b(14, 112, 130, "Jean Dupont", "rgba(96,165,250,.35)") + a(144, 129, 200) + b(200, 112, 160, "« un homme de 30–40 ans »", "rgba(34,197,94,.40)") + `<text x="374" y="134" font-size="11" fill="currentColor">impossible de remonter</text>`
    + `<text x="14" y="176" font-size="11.5" fill="var(--muted)">Enlever le nom ne suffit pas : si on retrouve la personne en croisant les données, elles restent personnelles.</text></svg>`;
}

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Deux questions de droit : (1) <b>à qui appartient un logiciel</b> et qu'a-t-on le droit d'en faire ? (code protégé par le <b>droit d'auteur</b>, usage encadré par une <b>licence</b>, logiciel <b>libre</b> avec ses 4 libertés) ; (2) <b>que peut-on faire des données des personnes</b> ? (le <b>RGPD</b> encadre tout <b>traitement de données personnelles</b>). Il faut surtout apprendre à <b>ne pas confondre</b> : libre ≠ gratuit, pseudonymisé ≠ anonyme.</div>

<h3>1. Savoir-faire</h3>
<ul class="sum"><li>Savoir ce qu'est un <b>code source</b> (le texte du programmeur) et un <b>exécutable</b> (les 0 et 1 que le processeur lance).</li><li>Savoir ce qu'est une donnée, un fichier, une base de clients.</li><li>Aucun calcul : on apprend des définitions et à les appliquer à des cas.</li></ul>

<h3>2. Le logiciel</h3>
<div class="def"><span class="bt">Définition · logiciel</span>Suite d'instructions écrites dans un langage de programmation, généralement réparties dans plusieurs fichiers appelés <b>modules</b>. Deux formes : le <b>code source</b> (lisible par un humain) et le <b>code binaire / exécutable</b> (0 et 1).</div>
<table class="tbl"><tr><th>Opération</th><th>Sens</th></tr><tr><td><b>Compilation</b></td><td>code source → code binaire</td></tr><tr><td><b>Décompilation</b></td><td>code binaire → source (imparfaitement) ; juridiquement encadrée</td></tr></table>
<p><b>Chaîne :</b> scénario → algorithme → programmation (fichiers source) → compilation (un fichier objet par source) → édition de liens → exécutable.</p>
<table class="tbl"><tr><th></th><th>Module statique</th><th>Module dynamique</th></tr><tr><td>Résultat</td><td>logiciel + module = <b>un seul</b> exécutable</td><td>module = <b>un autre fichier</b> chargé à l'exécution</td></tr></table>
<div class="note"><span class="bt">Pourquoi c'est important</span>Cette distinction décide juridiquement si une licence « contamine » le logiciel qui utilise le module (GPL contre LGPL).</div>
<p><b>Un produit particulier :</b> coût de développement <b>élevé</b>, coût de production <b>quasi nul</b>, <b>facile à recopier</b> : d'où le besoin d'un cadre juridique propre. Les producteurs vivent de la vente, de l'installation, du conseil, de la formation, du SAV.</p>

<h3>3. Le cadre juridique : trois protections pour trois choses</h3>
<table class="tbl"><tr><th>Ce qu'on protège</th><th>Protection</th></tr><tr><td>le <b>programme lui-même</b> (son code)</td><td><b>droit d'auteur</b></td></tr><tr><td>l'<b>effet</b> du programme (invention, procédé)</td><td><b>brevet</b></td></tr><tr><td>le <b>contrat avec l'utilisateur</b></td><td><b>licence</b></td></tr></table>
<h4>Le droit d'auteur</h4>
<ul class="sum"><li><b>Droits patrimoniaux</b> (exploiter, vendre, autoriser la copie) et <b>droits moraux</b> (être reconnu comme auteur, respect de l'œuvre).</li><li><b>Deux conditions</b> : une <b>œuvre de l'esprit</b> (le Code de la propriété intellectuelle cite « les logiciels, y compris le matériel de conception préparatoire », art. L.112-2, 13°) et l'<b>originalité</b>.</li><li>Cadre international : <b>convention de Berne</b>. En France : en général 70 ans après la mort de l'auteur ; pour un salarié, les droits patrimoniaux reviennent à l'employeur.</li></ul>
<h4>Le brevet</h4>
<p>Contrat de <b>20 ans</b> : l'inventeur rend son invention publique en échange d'un <b>monopole d'exploitation</b>. Brevet logiciel <b>possible aux États-Unis et au Japon</b>, <b>pas en Europe</b> (exclu pour un logiciel « en tant que tel » ; une invention technique qui utilise un logiciel peut être brevetée). <b>Protégés</b> : architecture, code source, code objet, versions, écrans et interactivités originaux.</p>
<h4>Les licences propriétaires</h4>
<div class="def"><span class="bt">Définition · licence</span>Contrat entre le titulaire des droits et l'utilisateur, <b>imposé par l'éditeur</b> à l'acquisition. Une licence <b>propriétaire</b> restreint : la propriété (on achète un <b>droit d'usage</b>, pas le logiciel), l'utilisation et son contexte (nombre de postes), le prêt/la vente, la copie, l'étude, la décompilation, la modification.</div>
<table class="tbl"><tr><th>Action</th><th>Europe</th><th>États-Unis</th><th>Japon</th></tr><tr><td>Décompilation</td><td>autorisée pour l'<b>interopérabilité</b></td><td>interdite</td><td>autorisée (sauf logiciels américains)</td></tr><tr><td>Brevet sur logiciel / algorithme</td><td>interdit</td><td>autorisé</td><td>autorisé</td></tr><tr><td>Responsabilité de l'éditeur</td><td>oui (avec restrictions)</td><td>non</td><td>oui (avec restrictions)</td></tr></table>
<div class="note"><span class="bt">À retenir</span><b>Interopérabilité</b> : capacité à fonctionner avec d'autres logiciels ; c'est la seule raison pour laquelle on peut décompiler en Europe. En France, l'utilisateur légitime a droit à une <b>copie de sauvegarde</b> même si la licence l'interdit (la clause n'a pas de valeur).</div>

<h3>4. Gratuit, libre, domaine public : ne pas confondre</h3>
<figure>${gratuitLibre()}</figure>
<div class="warn"><span class="bt">Pièges classiques</span>Un <b>freeware</b> est gratuit mais pas libre (pas de code source, pas d'adaptation). Un logiciel libre n'est pas forcément gratuit (on peut vendre une distribution Linux). Un <b>shareware</b> s'essaie gratuitement puis il faut payer. Le <b>domaine public</b> = abandon des droits d'auteur : plus personne n'en est titulaire ; c'est le seul type toujours gratuit <b>et sans droit d'auteur</b>.</div>
<table class="tbl"><tr><th></th><th>Shareware</th><th>Freeware</th><th>Logiciel libre</th><th>Domaine public</th></tr><tr><td>Gratuit</td><td>non</td><td>oui</td><td>souvent</td><td>oui</td></tr><tr><td>Droit d'auteur</td><td>oui</td><td>oui</td><td>oui</td><td><b>non</b></td></tr><tr><td>Source disponible</td><td>rarement</td><td>rarement</td><td><b>oui</b></td><td>oui</td></tr><tr><td>Adaptation libre</td><td>non</td><td>non</td><td><b>oui</b></td><td>oui</td></tr></table>

<h3>5. Le logiciel libre</h3>
<p><b>Pourquoi :</b> coût des licences propriétaires (quasi-monopoles), raison culturelle (idées et algorithmes au domaine public), le secret freine la diffusion. <b>Exemple de brevet qui freine :</b> le format <b>JPEG</b> (brevet de Forgent Networks : 31 sociétés attaquées au Texas en 2004) ; le brevet du <b>GIF</b> (Unisys) est tombé dans le domaine public.</p>
<table class="tbl"><tr><th>Date</th><th>Événement</th></tr><tr><td>1960–70</td><td>tradition de partage au MIT</td></tr><tr><td>années 80</td><td>les éditeurs imposent codes fermés et standards</td></tr><tr><td>1984</td><td>Richard <b>Stallman</b> lance le projet <b>GNU</b></td></tr><tr><td>1985</td><td>fondation de la <b>FSF</b> (Free Software Foundation)</td></tr><tr><td>1994</td><td>première version de <b>GNU/Linux</b></td></tr><tr><td>1997</td><td>Perens et Raymond fondent l'<b>OSI</b> (« open source »)</td></tr></table>
<div class="def"><span class="bt">Définition · logiciel libre</span>Logiciel qui a bien un propriétaire (titulaire du droit d'auteur) mais est régi par une <b>licence libre</b> : GPL et LGPL (FSF), BSD (Berkeley), CeCILL (CEA, CNRS, INRIA).</div>
<div class="retenir"><span class="bt">Les 4 libertés</span><b>0</b> : exécuter le programme, pour tous les usages. <b>1</b> : étudier son fonctionnement et l'adapter (accès au code source). <b>2</b> : copier et distribuer des copies. <b>3</b> : l'améliorer et publier ses améliorations (accès au code source).</div>
<div class="def"><span class="bt">Définition · copyleft</span>(« gauche d'auteur », jeu de mots avec <i>copyright</i>) Clause imposant que le logiciel redistribué, modifié ou non, <b>reste sous la même licence libre</b> : on utilise le droit d'auteur pour <b>garantir</b> la liberté.</div>
<figure>${spectre()}</figure>
<table class="tbl"><tr><th>Licence</th><th>Copyleft ?</th><th>Effet</th></tr><tr><td><b>GNU GPL</b></td><td>oui</td><td><b>contaminante</b> : un logiciel qui intègre du code GPL doit être distribué sous GPL</td></tr><tr><td><b>LGPL</b></td><td>oui</td><td><b>non contaminante</b> : un logiciel peut utiliser une bibliothèque LGPL (module dynamique) sans devenir LGPL ; seules les modifications de la bibliothèque restent LGPL</td></tr><tr><td><b>BSD</b> (MIT, Apache)</td><td>non</td><td>permissives : reprise du code possible dans un logiciel fermé</td></tr><tr><td><b>CeCILL</b></td><td>—</td><td>traduit et adapte au <b>droit français</b> ; compatible GPL (si mélange, c'est la GPL qui s'applique)</td></tr></table>
<p><b>Fork</b> : scission — un groupe reprend le code d'un projet libre et le fait évoluer séparément, possible grâce aux libertés 1 à 3 (ex. LibreOffice issu d'OpenOffice). <b>Libre ou open source ?</b> Les deux donnent accès au code ; différence surtout philosophique : « libre » (FSF) = liberté de l'utilisateur ; « open source » (OSI) = efficacité du développement ouvert (licences plus permissives).</p>
<div class="note"><span class="bt">Creative Commons</span>Famille de licences pour les œuvres (texte, image, musique), options combinables : <b>BY</b> (citer l'auteur), <b>NC</b> (pas d'usage commercial), <b>ND</b> (pas de modification), <b>SA</b> (partage dans les mêmes conditions : l'équivalent du copyleft). Utilisée par Wikipédia. Modèle économique du libre : vendre des <b>services</b> autour du logiciel.</div>

<h3>6. Les données personnelles et le RGPD</h3>
<div class="def"><span class="bt">Définition · donnée personnelle</span>Toute information qui permet d'<b>identifier une personne physique</b> (un être humain, pas une entreprise), <b>directement</b> (nom, prénom) ou <b>indirectement</b> (n° client, téléphone, biométrie, voix, image, éléments de l'identité physique, génétique, économique, sociale…). L'identification peut venir d'<b>une seule donnée</b> (n° de sécurité sociale, ADN) ou du <b>croisement</b> de plusieurs.</div>
<div class="warn"><span class="bt">Piège</span><b>Enlever le nom ne rend pas une donnée anonyme.</b> Tant qu'on retrouve la personne en croisant les informations, ce sont des données personnelles (ex. une base marketing localisation + âge + goûts + achats).</div>
<div class="def"><span class="bt">Définition · traitement</span>Opération ou ensemble d'opérations sur des données personnelles, <b>quel que soit le procédé</b> : collecte, enregistrement, organisation, conservation, modification, consultation, utilisation, communication, rapprochement. <b>Pas forcément informatisé</b> : les fichiers papier sont concernés.</div>
<table class="tbl"><tr><th>Traitement ?</th><th>Exemple</th></tr><tr><td><b>Oui</b></td><td>fichier clients, collecte de coordonnées de prospects, mise à jour d'un fichier de fournisseurs</td></tr><tr><td><b>Non</b></td><td>fichier ne contenant que des coordonnées d'<b>entreprises</b> (standard, email générique) : aucune personne physique identifiable</td></tr></table>
<p><b>Finalité</b> : l'objectif du traitement ; il doit être <b>légal et légitime</b> ; interdit de collecter des données « au cas où ». Ex. un commerçant : livrer, facturer, carte de fidélité → finalité « gestion de la clientèle ».</p>
<div class="def"><span class="bt">RGPD</span><b>Règlement Général sur la Protection des Données</b> (GDPR). Encadre le traitement des données personnelles dans l'Union européenne, <b>applicable depuis le 25 mai 2018</b>. Il <b>prolonge la loi Informatique et Libertés (1978)</b>, renforce le contrôle des citoyens et <b>harmonise</b> les règles en Europe.</div>
<p><b>Qui est concerné ?</b> Tout organisme, <b>quelle que soit sa taille, son pays, son activité</b>, public ou privé, qui traite des données personnelles <b>s'il est établi dans l'UE ou si son activité cible des résidents européens</b>. Exemples : une société française qui exporte au Maroc doit respecter le RGPD (établie dans l'UE) ; une société chinoise avec un site e-commerce en français qui livre en France aussi (cible des résidents européens).</p>
<h4>Principes, acteurs, droits</h4>
<table class="tbl"><tr><th>Principe</th><th>Sens</th></tr><tr><td><b>Limitation des finalités</b></td><td>un but précis, légal, légitime ; pas d'autre usage</td></tr><tr><td><b>Minimisation</b></td><td>ne collecter que le nécessaire</td></tr><tr><td><b>Limitation de la conservation</b></td><td>supprimer/archiver quand l'objectif est atteint</td></tr><tr><td><b>Intégrité et confidentialité</b></td><td>protéger (accès, pertes, fuites)</td></tr><tr><td><b>Transparence</b></td><td>informer les personnes</td></tr></table>
<table class="tbl"><tr><th>Acteur</th><th>Rôle</th></tr><tr><td><b>Responsable de traitement</b></td><td>décide de la finalité et des moyens (ex. le commerçant)</td></tr><tr><td><b>Sous-traitant</b></td><td>traite pour le compte du responsable (ex. l'hébergeur)</td></tr><tr><td><b>Personne concernée</b></td><td>celle dont les données sont traitées</td></tr></table>
<ul class="sum"><li><b>Violation de données</b> (fuite, piratage) : notifier la CNIL en principe sous <b>72 heures</b>.</li><li><b>Données sensibles</b> (santé, génétique, biométrie, opinions politiques, religion, syndicat, origine, orientation sexuelle) : traitement en principe <b>interdit</b>, sauf exceptions (consentement explicite…).</li><li><b>Consentement valable</b> : <b>libre, spécifique, éclairé, univoque</b> (acte positif, jamais une case pré-cochée), <b>retirable à tout moment</b> ; ce n'est qu'une base légale parmi d'autres (contrat, obligation légale).</li><li><b>Droits</b> : <b>accès</b>, <b>rectification</b>, <b>effacement</b> (« droit à l'oubli »), <b>opposition</b>, <b>portabilité</b>.</li><li><b>AIPD</b> (analyse d'impact) : obligatoire avant un traitement à risque élevé (données sensibles à grande échelle, surveillance, profilage…).</li><li><b>CNIL</b> : autorité indépendante qui informe, reçoit les plaintes, contrôle, sanctionne ; amende jusqu'à <b>20 millions d'euros ou 4 % du chiffre d'affaires mondial</b> (le plus élevé).</li></ul>
<figure>${pseudo()}</figure>
<table class="tbl"><tr><th></th><th>Pseudonymisation</th><th>Anonymisation</th></tr><tr><td>Principe</td><td>remplacer l'identifiant par un code</td><td>rendre l'identification impossible</td></tr><tr><td>Réversible ?</td><td><b>oui</b> (table de correspondance)</td><td><b>non</b></td></tr><tr><td>RGPD ?</td><td><b>s'applique toujours</b></td><td>ne s'applique plus</td></tr></table>

<h3>7. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Les points clés</span>
<ul class="sum">
<li>Code → <b>droit d'auteur</b> ; invention → <b>brevet</b> (pas pour un logiciel en Europe) ; usage → <b>licence</b>.</li>
<li>Décompiler : autorisé en Europe pour l'<b>interopérabilité</b>, interdit aux États-Unis ; copie de sauvegarde permise en France.</li>
<li>Libre = <b>4 libertés</b> (exécuter, étudier, copier, améliorer) ; <b>libre ≠ gratuit</b> ; domaine public = plus de droit d'auteur.</li>
<li><b>GPL</b> contaminante ; <b>LGPL</b> non contaminante ; <b>BSD</b> sans copyleft ; <b>CeCILL</b> libre de droit français, compatible GPL ; Stallman : GNU (1984), FSF (1985) ; OSI (1997).</li>
<li><b>Donnée personnelle</b> : identifie une personne physique, même par croisement ; <b>traitement</b> = toute opération, papier compris ; <b>finalité</b> légale et légitime.</li>
<li><b>RGPD</b> : 25 mai 2018, UE ou cible de résidents européens ; consentement libre, spécifique, éclairé, univoque ; droits d'accès, rectification, effacement, opposition, portabilité ; CNIL, 72 h, 4 %.</li>
<li><b>Pseudonymisé = encore personnel</b> ; <b>anonymisé = plus personnel</b>.</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Que protège le droit d'auteur pour un logiciel ?", c: ["son effet (l'invention)", "le programme lui-même (son code)", "le contrat avec l'utilisateur", "son prix"], r: 1, e: "Code → droit d'auteur ; effet/invention → brevet ; contrat avec l'utilisateur → licence." },
  { id: "q2", q: "Un brevet logiciel est possible…", c: ["en Europe seulement", "aux États-Unis et au Japon, pas en Europe", "nulle part", "partout"], r: 1, e: "En Europe, on exclut le brevet sur un logiciel « en tant que tel »." },
  { id: "q3", q: "Pourquoi peut-on décompiler un logiciel en Europe ?", c: ["pour le copier", "à des fins d'interopérabilité", "pour le vendre", "jamais"], r: 1, e: "C'est la seule raison qui l'autorise en Europe ; interdit aux États-Unis." },
  { id: "q4", q: "Qu'est-ce que le copyleft ?", c: ["une copie illégale", "une clause imposant que le logiciel redistribué reste sous la même licence libre", "un brevet", "un droit moral"], r: 1, e: "« Gauche d'auteur » : on utilise le droit d'auteur pour garantir la liberté." },
  { id: "q5", q: "Quelle licence est « contaminante » ?", c: ["BSD", "LGPL", "GPL", "MIT"], r: 2, e: "Un logiciel qui intègre du code GPL doit être distribué sous GPL. LGPL : non contaminante ; BSD/MIT : permissives." },
  { id: "q6", q: "Combien de libertés définit le logiciel libre ?", c: ["2", "3", "4", "7"], r: 2, e: "Libertés 0 à 3 : exécuter, étudier, copier/distribuer, améliorer/publier." },
  { id: "q7", q: "Un logiciel libre est-il forcément gratuit ?", c: ["oui", "non : on peut vendre une distribution Linux", "oui sauf en Europe", "seulement en domaine public"], r: 1, e: "Libre ≠ gratuit. Un freeware est gratuit mais pas libre." },
  { id: "q8", q: "Qu'est-ce qui caractérise le domaine public ?", c: ["gratuit avec droit d'auteur", "abandon des droits d'auteur : plus personne n'est titulaire", "code fermé", "payant"], r: 1, e: "Le seul type toujours gratuit et sans droit d'auteur." },
  { id: "q9", q: "Qu'est-ce qu'une donnée personnelle ?", c: ["toute donnée chiffrée", "toute information permettant d'identifier une personne physique, directement ou indirectement", "un nom seulement", "une donnée d'entreprise"], r: 1, e: "Même sans nom, le croisement de données peut identifier : un nom retiré ne rend pas la donnée anonyme." },
  { id: "q10", q: "Un fichier contenant seulement des coordonnées d'entreprises (standard, email générique) est-il un traitement de données personnelles ?", c: ["oui", "non : aucune personne physique identifiable", "oui si l'email existe", "seulement s'il est informatisé"], r: 1, e: "Une donnée personnelle concerne une personne physique, pas une entreprise." },
  { id: "q11", q: "Un traitement de données personnelles doit-il être informatisé ?", c: ["oui", "non, les fichiers papier sont aussi concernés", "oui sauf en Europe", "seulement pour les entreprises"], r: 1, e: "Quel que soit le procédé : collecte, conservation, consultation… y compris papier." },
  { id: "q12", q: "Depuis quand le RGPD s'applique-t-il ?", c: ["1978", "25 mai 2018", "2000", "2024"], r: 1, e: "Il prolonge la loi Informatique et Libertés de 1978." },
  { id: "q13", q: "Qui doit respecter le RGPD ?", c: ["seulement les entreprises françaises", "tout organisme établi dans l'UE ou ciblant des résidents européens", "seulement les administrations", "seulement les grandes entreprises"], r: 1, e: "Taille, pays d'implantation et activité n'importent pas : une société chinoise ciblant la France est concernée." },
  { id: "q14", q: "Parmi ceux-ci, quel n'est PAS un critère du consentement valable ?", c: ["libre", "éclairé", "pré-coché par défaut", "univoque"], r: 2, e: "Il doit être libre, spécifique, éclairé, univoque (acte positif, jamais une case pré-cochée) et retirable." },
  { id: "q15", q: "Une donnée pseudonymisée est…", c: ["anonyme", "toujours une donnée personnelle", "hors RGPD", "supprimée"], r: 1, e: "Réversible avec la table de correspondance : le RGPD s'applique. Anonymisée = irréversible = plus personnelle." },
  { id: "q16", q: "Quelle sanction maximale de la CNIL avec le RGPD ?", c: ["1 000 €", "20 millions d'euros ou 4 % du chiffre d'affaires mondial (le plus élevé)", "1 million d'euros", "aucune"], r: 1, e: "La CNIL informe, contrôle, reçoit les plaintes et sanctionne." },
], qcm));

const exemple = {
  titre: "Choisir une licence et vérifier la conformité RGPD d'un petit projet",
  enonce: r`<p>Léa développe une application qui utilise une bibliothèque sous <b>GPL</b> et une autre sous <b>LGPL</b>, et veut garder son code <b>fermé</b>. Elle collecte nom, e-mail, âge et ville de ses utilisateurs « au cas où ça servirait », sans les informer. (1) Peut-elle garder son code fermé ? (2) Cite deux erreurs RGPD. (3) Si elle remplace les noms par un numéro, ses données deviennent-elles anonymes ?</p>`,
  corrige: r`
<p><b>(1) Licences.</b> <b>GPL = contaminante</b> : intégrer du code GPL oblige à distribuer le logiciel entier sous GPL, donc <b>code ouvert</b> : elle ne peut pas rester fermée avec cette bibliothèque. <b>LGPL = non contaminante</b> : utiliser la bibliothèque comme <b>module dynamique</b> ne l'oblige pas (seules les modifications de la bibliothèque restent LGPL). Il faut donc remplacer ou isoler la dépendance GPL, ou ouvrir son code.</p>
<p><b>(2) Erreurs RGPD.</b> (a) Collecte « au cas où » : pas de <b>finalité</b> légale et légitime (limitation des finalités) et collecte excessive (<b>minimisation</b>). (b) Pas d'information des personnes : défaut de <b>transparence</b>. (On pourrait ajouter l'absence de consentement ou d'une autre base légale.)</p>
<p><b>(3) Pseudonymiser ≠ anonymiser.</b> Remplacer le nom par un numéro est une <b>pseudonymisation</b> : la table de correspondance permet de revenir à la personne, et le croisement e-mail + âge + ville identifie aussi. Ce sont <b>toujours des données personnelles</b> : le RGPD s'applique.</p>
<p><b>À retenir :</b> GPL contamine, LGPL non ; finalité d'abord, puis minimisation et transparence ; pseudonymisé reste personnel.</p>`,
};

const exos = [
  { id: "e1", titre: "Libre ou gratuit ?", enonce: r`<p>Classe : (a) Linux ; (b) Acrobat Reader ; (c) Microsoft Word ; (d) une distribution Linux vendue en DVD. Libre ? Gratuit ?</p>`, indice: "Deux critères indépendants.", corrige: r`<p>(a) libre et gratuit ; (b) gratuit, pas libre ; (c) ni l'un ni l'autre ; (d) libre mais payant.</p>` },
  { id: "e2", titre: "Quelle licence ?", enonce: r`<p>Un projet veut que toute version modifiée reste libre. Une entreprise veut au contraire pouvoir reprendre le code dans un produit fermé. Quelle licence pour chacun ? Que dire d'une administration française qui veut une licence adaptée au droit français ?</p>`, indice: "Copyleft ou permissive.", corrige: r`<p>Copyleft : GPL (ou LGPL pour une bibliothèque). Reprise en produit fermé : licence permissive (BSD, MIT, Apache). Administration française : CeCILL (libre, droit français, compatible GPL).</p>` },
  { id: "e3", titre: "Donnée personnelle ou non ?", enonce: r`<p>(a) Adresse de messagerie générique contact@societe.fr ; (b) numéro de téléphone mobile d'un client ; (c) liste anonyme « 40 % des clients ont plus de 30 ans » ; (d) âge + code postal + profession d'une personne rare dans une petite ville.</p>`, indice: "Peut-on remonter à une personne physique ?", corrige: r`<p>(a) non (entreprise, générique) ; (b) oui (indirecte) ; (c) non (statistique agrégée) ; (d) oui probablement : le croisement identifie.</p>` },
  { id: "e4", titre: "Droits et principes", enonce: r`<p>Associe : (1) un client demande à savoir ce qu'on détient sur lui ; (2) il veut récupérer ses données pour un autre service ; (3) on garde des données 10 ans alors que la finalité est atteinte ; (4) on collecte la date de naissance pour envoyer une newsletter.</p>`, indice: "Droits de la personne, principes du RGPD.", corrige: r`<p>(1) droit d'accès ; (2) portabilité ; (3) violation de la limitation de la conservation ; (4) violation de la minimisation (donnée non nécessaire).</p>` },
];

export default {
  id: "sn-5",
  duree: "environ 55 min de lecture",
  objectifs: [
    "Distinguer droit d'auteur, brevet et licence ; savoir ce qui est permis en Europe, aux États-Unis, au Japon.",
    "Définir logiciel libre, les 4 libertés, copyleft, GPL, LGPL, BSD, CeCILL ; distinguer libre, gratuit, freeware, shareware, domaine public.",
    "Définir donnée personnelle, traitement, finalité, RGPD et son champ d'application.",
    "Énoncer les principes, le consentement valable, les droits des personnes, le rôle de la CNIL.",
    "Distinguer pseudonymisation et anonymisation.",
  ],
  savoirFaire: [
    "Savoir ce qu'est un code source et un exécutable.",
    "Avoir lu le cours de Sécurité (identité, recoupement d'indices).",
    "Savoir lire un tableau comparatif.",
  ],
  cours, controles, exemple, exos,
};
