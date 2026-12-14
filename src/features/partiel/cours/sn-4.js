// Cours « Sécurité et vie privée en ligne » (SN, cours 4). Source (jamais modifiée) : sn cm-1 (CM1 Protection et sécurité).
import { rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/sn-4.js";
const r = String.raw;

const ARR = (id) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs>`;

// Recoupement d'indices → identité.
function recoupement() {
  const ind = ["photo d'arrêt de bus", "heure de la photo", "ton surnom habituel", "ton quartier", "ton lycée"];
  let s = `<svg viewBox="0 0 560 220" style="width:100%;max-width:620px" role="img" aria-label="Recoupement d'indices">${ARR("r1")}<text x="14" y="18" font-size="12" font-weight="700" fill="var(--acc)">Chaque indice est anodin… leur ensemble désigne UNE personne</text>`;
  ind.forEach((t, i) => { const y = 32 + i * 34; s += `<rect x="14" y="${y}" width="190" height="28" rx="14" fill="rgba(96,165,250,.35)" stroke="var(--line)"/><text x="109" y="${y + 19}" text-anchor="middle" font-size="12" fill="currentColor">${t}</text><line x1="204" y1="${y + 14}" x2="360" y2="115" stroke="var(--acc)" stroke-width="1.4" marker-end="url(#r1)"/>`; });
  return s + `<circle cx="420" cy="115" r="52" fill="rgba(239,68,68,.35)" stroke="var(--line)"/><text x="420" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">IDENTITÉ</text><text x="420" y="130" text-anchor="middle" font-size="11" fill="currentColor">retrouvée</text></svg>`;
}

// Chiffrer / signer avec une paire de clefs.
function clefs() {
  const bx = (x, y, w, t, f) => `<rect x="${x}" y="${y}" width="${w}" height="34" rx="8" fill="${f}" stroke="var(--line)"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-size="12" fill="currentColor">${t}</text>`;
  const ar = (x1, y, x2, t) => { const [a, b] = t.split("|"); return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="var(--acc)" stroke-width="2" marker-end="url(#c1)"/><text x="${(x1 + x2) / 2}" y="${y - 15}" text-anchor="middle" font-size="10" fill="var(--acc)">${a}</text><text x="${(x1 + x2) / 2}" y="${y - 4}" text-anchor="middle" font-size="10" fill="var(--acc)">${b}</text>`; };
  return `<svg viewBox="0 0 560 228" style="width:100%;max-width:620px" role="img" aria-label="Chiffrer et signer">${ARR("c1")}`
    + `<text x="14" y="14" font-size="12" font-weight="700" fill="var(--ok)">CHIFFRER = confidentialité (que le destinataire lise)</text>`
    + bx(14, 30, 110, "Alice (émettrice)", "rgba(96,165,250,.35)") + ar(124, 47, 250, "chiffre avec la clef|PUBLIQUE de Bob") + bx(250, 30, 110, "message chiffré", "rgba(148,163,184,.30)") + ar(360, 47, 430, "déchiffre avec|sa clef PRIVÉE") + bx(430, 30, 116, "Bob (lit)", "rgba(34,197,94,.35)")
    + `<text x="14" y="124" font-size="12" font-weight="700" fill="var(--ko,#c0392b)">SIGNER = authenticité (que l'émetteur soit prouvé)</text>`
    + bx(14, 150, 110, "Alice (signe)", "rgba(96,165,250,.35)") + ar(124, 167, 250, "signe avec|SA clef PRIVÉE") + bx(250, 150, 110, "message signé", "rgba(148,163,184,.30)") + ar(360, 167, 430, "vérifie avec la clef|PUBLIQUE d'Alice") + bx(430, 150, 116, "Bob (vérifie)", "rgba(34,197,94,.35)")
    + `<text x="14" y="214" font-size="11.5" fill="var(--muted)">Clef publique = le numéro de téléphone connu de tous ; clef privée = le téléphone greffé sur toi.</text></svg>`;
}

// Chaîne de certificats.
function chaine() {
  const bx = (x, y, w, t, s, f) => `<rect x="${x}" y="${y}" width="${w}" height="52" rx="8" fill="${f}" stroke="var(--line)"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">${t}</text><text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" font-size="10.5" fill="currentColor">${s}</text>`;
  return `<svg viewBox="0 0 560 150" style="width:100%;max-width:620px" role="img" aria-label="Chaîne de certificats">${ARR("h1")}`
    + bx(14, 20, 150, "Autorité A1", "dans la liste du navigateur", "rgba(34,197,94,.40)") + `<line x1="164" y1="46" x2="196" y2="46" stroke="var(--acc)" stroke-width="2" marker-end="url(#h1)"/><text x="180" y="38" text-anchor="middle" font-size="9.5" fill="var(--acc)">signe</text>`
    + bx(198, 20, 160, "Autorité A2", "certificat signé par A1", "rgba(245,158,11,.40)") + `<line x1="358" y1="46" x2="390" y2="46" stroke="var(--acc)" stroke-width="2" marker-end="url(#h1)"/><text x="374" y="38" text-anchor="middle" font-size="9.5" fill="var(--acc)">signe</text>`
    + bx(392, 20, 154, "Site du webmail", "certificat signé par A2", "rgba(96,165,250,.40)")
    + `<text x="14" y="104" font-size="12" fill="var(--ok)">✓ on remonte jusqu'à une autorité reconnue : cadenas, le site s'ouvre</text><text x="14" y="124" font-size="12" fill="var(--ko,#c0392b)">✗ impossible de remonter jusqu'à une autorité connue : barre rouge, refus</text><text x="14" y="144" font-size="12" fill="var(--muted)">Certificat auto-signé : « B certifie que la clef est celle de B » → ne prouve rien.</text></svg>`;
}

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Ce cours t'apprend à <b>ne pas être naïf en ligne</b> : ce qui paraît invisible, gratuit ou anonyme ne l'est pas. Cinq idées : (1) <b>ce qui se passe en ligne a des effets réels</b> ; (2) l'<b>anonymat est relatif</b> et les <b>indices se recoupent</b> ; (3) le <b>cadenas HTTPS</b> prouve que l'échange est chiffré, pas que le site est le bon ; (4) en cryptographie, <b>le problème est la confiance</b>, pas la technique ; (5) les <b>logiciels malveillants</b> et les <b>objets connectés</b> ouvrent des portes.</div>

<h3>1. Savoir-faire</h3>
<ul class="sum"><li>Savoir ce qu'est un navigateur, une adresse de site (URL), un mot de passe, un mail.</li><li>Savoir faire la différence entre un programme et un fichier.</li><li>Aucun calcul : ce cours se raisonne avec des <b>questions à se poser</b>.</li></ul>

<h3>2. Les enjeux : le droit, l'anonymat, la vie privée</h3>
<div class="ex"><span class="bt">Le fait divers du cours</span>Un numéro d'aide aux victimes de harcèlement est saturé d'appels par des membres d'un forum : des personnes en détresse ne peuvent plus le joindre. Trois jours plus tard, on retrouve les auteurs : <b>l'action elle-même les a dénoncés</b>.</div>
<ul class="sum"><li><b>Les actes en ligne ont des effets réels.</b> Le cyber-harcèlement est puni ; sont punis à la fois des comportements purement informatiques (intrusion) et des comportements jugés d'après leur lien avec des activités hors informatique. <b>Il n'existe pas de « zone informatique » sans droit.</b></li><li><b>L'anonymat est relatif.</b> Il vaut vis-à-vis des <b>autres utilisateurs</b>, pas vis-à-vis de l'infrastructure : sites web et fournisseurs d'accès (FAI) peuvent retrouver les personnes <b>sur demande de la justice</b>.</li><li><b>Tokuteichu</b> (Japon) : ~500 000 utilisateurs s'y spécialisent dans l'identification de personnes à partir de leurs publications ; d'où le conseil de <b>changer souvent de surnom</b>. Aucun piratage : de la patience et le <b>recoupement</b> d'informations publiques.</li></ul>
<div class="def"><span class="bt">Définitions</span><b>Identité</b> : une chose liée à une <b>unique personne</b> ; la connaître permet d'apprendre beaucoup sur elle. <b>Vie privée</b> (<i>privacy</i>) : le problème <b>inverse</b> — des qualificatifs <b>indirects</b> peuvent suffire à retrouver l'identité. Aucun ne te nomme ; <b>ensemble</b>, ils ne désignent plus que toi. <b>Sécurité</b> : protection des <b>personnes</b> (vie privée, prévention des crimes) et des <b>biens</b> (vol, destruction).</div>
<figure>${recoupement()}<figcaption class="small muted">L'exemple du cours : une photo d'arrêt de bus sans personne dessus. Chaque indice est anodin ; leur recoupement identifie.</figcaption></figure>
<div class="note"><span class="bt">Un espace partagé</span>Une machine mal protégée met en danger son propriétaire <b>et les autres</b> : elle devient un <b>relais</b> pour propager un logiciel malveillant ou participer, à son insu, à une attaque.</div>

<h3>3. Croyance et réalité</h3>
<p>L'informatique réussit à être <b>invisible</b> : on raisonne par analogie avec le monde physique (aller chez un commerçant, lire son courrier, discuter dans un bar). En réalité, on <b>lit un écran et on écrit au clavier</b> : la seule certitude est qu'on interagit avec <b>une application sur son ordinateur</b>. Tout le reste (l'identité du site, de l'interlocuteur) doit être <b>prouvé</b>.</p>
<table class="tbl"><tr><th>Dans un bar</th><th>Sur Internet</th></tr><tr><td>une personne rencontrée ne sait rien de toi</td><td>ce que tu écris <b>reste écrit pour toujours</b></td></tr><tr><td>la conversation s'efface</td><td>archivée, indexée, <b>reliée à toi</b> plus tard par des outils qui n'existaient pas encore (IA)</td></tr></table>
<div class="retenir"><span class="bt">Règles de bon sens</span><b>Réseaux sociaux</b> : n'interagis qu'avec des personnes que tu connais ; pour le reste, la bonne réponse est « non, je n'utilise pas XYZ » (confirmer, c'est déjà donner un indice). <b>Forums</b> : « l'anonymat s'en va, les écrits restent » ; comporte-toi comme dans la rue, devant des gens qui peuvent te reconnaître.</div>

<h3>4. Lire son mail : HTTPS, TLS et le cadenas</h3>
<div class="def"><span class="bt">Définition · HTTPS</span>Le protocole HTTP dont les messages sont transmis avec le protocole <b>TLS</b> (<i>Transport Layer Security</i>) pour sécuriser l'échange (webmail, site marchand).</div>
<p>Le cadenas signifie : <i>« d'après ton navigateur, tu es en communication sécurisée »</i>. Cette phrase cache <b>deux failles</b> :</p>
<table class="tbl"><tr><th>Erreur 1 : le navigateur</th><th>Erreur 2 : toi</th></tr><tr><td>il se trompe d'interlocuteur : comment authentifie-t-il le site ?</td><td>tu te trompes de site (adresse ressemblante)</td></tr></table>
<div class="warn"><span class="bt">Piège</span>Le cadenas garantit que la communication est <b>chiffrée</b>, pas qu'elle va <b>au bon endroit</b>. Un site frauduleux à l'adresse ressemblante peut afficher un cadenas : la liaison avec l'escroc sera très bien protégée.</div>
<div class="def"><span class="bt">Authentifier</span>Avoir une <b>preuve de l'identité</b>. Pour un site Internet, <b>l'identité, c'est l'adresse affichée</b>. On obtient une preuve avec de la cryptographie, au sein de PKI sûres dans certaines limites.</div>
<p>Historiquement, la sécurité informatique est arrivée <b>a posteriori</b> : on a vendu des usages pratiques, on a vu que les vendeurs étaient trop optimistes, la sécurité est arrivée « en service après-vente ».</p>

<h3>5. Cryptographie à clefs publiques</h3>
<p>Analogie : la <b>clef privée</b> (secrète) est un téléphone greffé sur toi, personne d'autre ne peut s'en servir ; la <b>clef publique</b> est le numéro de ce téléphone, connu de tous.</p>
<figure>${clefs()}</figure>
<table class="tbl"><tr><th></th><th>Chiffrer</th><th>Signer</th></tr><tr><td>Analogie</td><td>tu laisses un message au numéro de quelqu'un : lui seul peut l'écouter</td><td>tu lui demandes de t'appeler : le numéro affiché prouve son identité</td></tr><tr><td>Clef utilisée</td><td><b>clef publique du destinataire</b></td><td><b>clef privée de l'émetteur</b></td></tr><tr><td>Propriété</td><td><b>confidentialité</b> : personne d'autre ne peut lire</td><td><b>authenticité</b> : lui seul a pu produire ceci</td></tr></table>
<div class="retenir"><span class="bt">À ne pas confondre</span>Le <b>sens</b> d'usage de la paire de clefs décide de la propriété obtenue : clef publique du destinataire → <b>chiffrer</b> ; clef privée de l'émetteur → <b>signer</b>.</div>

<h3>6. Les PKI : le vrai problème est la confiance</h3>
<p>L'analogie laisse une question : <b>l'annuaire</b>. Associer <i>avec certitude</i> une personne à un numéro, c'est tout autre chose que la technique. La <b>cryptographie</b> assure techniquement chiffrement et signature (ses problèmes actuels portent sur l'efficacité plus que sur la sécurité). Une <b>PKI</b> (infrastructure à clefs publiques) est <b>un annuaire associant une clef publique à une personne</b>.</p>
<table class="tbl"><tr><th>Type</th><th>Énoncé</th></tr><tr><td><b>Certificat</b></td><td>l'autorité <b>A</b> certifie que la clef K est associée à l'identité <b>B</b></td></tr><tr><td><b>Certificat auto-signé</b></td><td>l'autorité <b>B</b> certifie que la clef K est associée à l'identité <b>B</b></td></tr></table>
<div class="warn"><span class="bt">Différence cruciale</span>Un certificat <b>auto-signé</b> ne prouve rien à un inconnu : c'est l'équivalent d'une <b>carte d'identité fabriquée à la maison</b>.</div>
<p><b>Ce que fait ton navigateur :</b> il possède une <b>liste d'autorités</b>. Il demande au site son certificat ; le site présente un certificat signé par A2. Si A2 est dans la liste : bon. Sinon il remonte la chaîne (A2 signée par A1, etc.) jusqu'à une autorité connue.</p>
<figure>${chaine()}</figure>
<div class="warn"><span class="bt">L'attaque par fausse autorité</span>Toute la construction repose sur <b>la liste d'autorités de ton navigateur</b>. Si quelqu'un la contrôle (par exemple l'entreprise sur l'ordinateur qu'elle te fournit) il peut y ajouter une autorité qui délivre de <b>faux certificats</b>. Sur une machine que tu ne contrôles pas, <b>le cadenas ne prouve plus rien vis-à-vis du propriétaire de la machine</b> (il te protège encore d'un attaquant extérieur).</div>
<div class="retenir"><span class="bt">La phrase du cours</span>« <b>Le problème n'est pas la cryptographie, mais en qui on a confiance.</b> »</div>

<h3>7. Les logiciels malveillants (malware)</h3>
<p>Trois types, qui se distinguent par <b>la façon dont ils arrivent et se propagent</b>, pas par ce qu'ils font ensuite.</p>
<table class="tbl"><tr><th></th><th>Cheval de Troie</th><th>Virus</th><th>Ver (worm)</th></tr>
<tr><td><b>Définition</b></td><td>logiciel en apparence inoffensif qui contient une fonction malveillante</td><td>se réplique puis se propage en s'insérant dans des programmes ou documents légitimes (hôtes)</td><td>se propage <b>sans support</b> ; un « virus réseau »</td></tr>
<tr><td><b>Arrivée</b></td><td><b>tu l'installes toi-même</b></td><td>dans un fichier <b>hôte</b></td><td>par le <b>réseau</b></td></tr>
<tr><td><b>Effet</b></td><td>installe un parasite : espion (spyware), virus</td><td>se réplique, part avec l'hôte</td><td>se propage seul vers d'autres machines</td></tr>
<tr><td><b>A besoin de</b></td><td>toi</td><td>d'un hôte</td><td>de rien</td></tr>
<tr><td><b>Variantes</b></td><td>logiciels « crackés »</td><td>secteur d'amorçage, fichier, macro, script</td><td>réseau, e-mail, messagerie instantanée, Internet, partage de fichiers</td></tr></table>
<div class="note"><span class="bt">Question qui les distingue</span>De quoi a-t-il besoin pour arriver jusqu'à toi ? Le cheval de Troie a besoin de <b>toi</b> ; le virus d'un <b>hôte</b> ; le ver de <b>rien</b> (d'où sa vitesse). <b>Les logiciels crackés peuvent être des chevaux de Troie</b> : demande-toi ce que gagne celui qui te les offre.</div>
<h4>Comment se protéger (reconstitution)</h4>
<ul class="sum"><li><b>Mettre à jour</b> système et applications (les vers exploitent des failles connues).</li><li>N'installer que des logiciels d'<b>origine sûre</b>.</li><li>Se méfier des <b>pièces jointes et liens</b>, même d'un contact.</li><li>Vérifier l'<b>adresse</b> avant de saisir un mot de passe (pas seulement le cadenas).</li><li><b>Sauvegarder</b> ses données.</li><li>Ne pas faire confiance à une machine fournie par un tiers.</li></ul>

<h3>8. Objets connectés et capteurs</h3>
<div class="def"><span class="bt">Définition · objet connecté</span>Matériel électronique qui peut communiquer avec un smartphone, une tablette, une montre, un ordinateur ou une télévision.</div>
<ul class="sum"><li><b>Risque 1 :</b> utilisation commerciale des données personnelles, atteintes à la vie privée (garantir l'anonymat des données collectées).</li><li><b>Risque 2 :</b> <b>piratage</b> d'objets conçus sans spécialistes de la sécurité. <b>BlueBorne</b> (septembre 2017) : exécution de code et vol de données sur enceintes et assistants vocaux.</li></ul>
<table class="tbl"><tr><th>Capteur</th><th>Ce qu'il révèle</th></tr><tr><td><b>Caméra</b> (même en tâche de fond si autorisée)</td><td>ton environnement, les personnes présentes</td></tr><tr><td><b>Microphone</b> (« OK Google », « Dis Siri », « Alexa »)</td><td>tes conversations, qui est là</td></tr><tr><td><b>GPS, gyroscope, boussole</b></td><td>où tu es, comment tu te déplaces, vers où tu regardes</td></tr></table>
<div class="note"><span class="bt">Le « (uniquement ?) »</span>Un micro qui doit entendre son mot d'activation est, par construction, <b>un micro allumé en permanence</b>. Ce qu'il fait du reste dépend de la <b>confiance</b> accordée au constructeur.</div>

<h3>9. Résumé : les questions à se poser</h3>
<table class="tbl"><tr><th>Question</th><th>Réponse du cours</th></tr><tr><td>Suis-je anonyme ?</td><td>Vis-à-vis des utilisateurs, en partie ; vis-à-vis des sites et FAI, non (justice).</td></tr><tr><td>Cette photo est-elle anodine ?</td><td>Aucun indice seul ne t'identifie ; leur recoupement, si.</td></tr><tr><td>Le cadenas suffit-il ?</td><td>Il prouve un échange chiffré, pas le bon site ni une liste d'autorités saine.</td></tr><tr><td>Ce logiciel gratuit est-il sûr ?</td><td>Un logiciel cracké peut être un cheval de Troie.</td></tr><tr><td>Comment ce malware est-il arrivé ?</td><td>Par toi (cheval de Troie), un hôte (virus) ou seul (ver).</td></tr><tr><td>Cet objet me surveille-t-il ?</td><td>Il en a les moyens ; cela dépend de la confiance accordée à son concepteur.</td></tr></table>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Que retient l'informaticien du fait divers du numéro d'aide saturé ?", c: ["Internet est un espace sans droit", "ce qui se passe en ligne a des répercussions dans la vie réelle", "l'anonymat est total", "seul le matériel est puni"], r: 1, e: "Des personnes en détresse n'ont pas pu joindre le service : il n'existe pas de « zone informatique » où le droit ne s'appliquerait pas." },
  { id: "q2", q: "L'anonymat en ligne vaut…", c: ["vis-à-vis de tous, toujours", "vis-à-vis des autres utilisateurs, pas vis-à-vis de l'infrastructure (sites, FAI) sur demande de la justice", "seulement avec un VPN", "jamais"], r: 1, e: "Sites web et FAI peuvent retrouver les personnes sur demande de la justice." },
  { id: "q3", q: "Quelle est la définition d'une identité ?", c: ["un nom d'utilisateur", "une chose liée à une unique personne", "un mot de passe", "une adresse mail"], r: 1, e: "La connaître permet d'apprendre beaucoup de choses sur la personne." },
  { id: "q4", q: "Que montre l'exemple de la photo d'arrêt de bus ?", c: ["qu'une photo sans personne est sans risque", "que des indices anodins recoupés peuvent identifier quelqu'un", "que les photos sont chiffrées", "que les arrêts de bus sont publics"], r: 1, e: "C'est le recoupement des indices qui produit l'identification : le mécanisme contre lequel la notion de vie privée protège." },
  { id: "q5", q: "Quelle est la bonne réponse sur les réseaux sociaux à un inconnu qui demande si vous utilisez XYZ ?", c: ["oui, pour être poli", "non, je n'utilise pas XYZ", "oui avec un faux nom", "ça dépend de l'heure"], r: 1, e: "Confirmer, c'est donner un qualificatif indirect de plus à quelqu'un qui cherche à vous identifier." },
  { id: "q6", q: "Que signifie le cadenas dans le navigateur ?", c: ["le site est honnête", "la communication est chiffrée (TLS) selon le navigateur", "le site est légal", "aucun virus"], r: 1, e: "Il ne garantit pas que l'on parle au bon site." },
  { id: "q7", q: "Pour un site Internet, l'identité, c'est…", c: ["son cadenas", "l'adresse affichée", "son adresse IP", "son nom de serveur"], r: 1, e: "D'où l'importance de vérifier l'adresse avant de saisir un mot de passe." },
  { id: "q8", q: "Pour envoyer un message que seul Bob pourra lire, on chiffre avec…", c: ["la clef privée de Bob", "la clef publique de Bob", "la clef privée d'Alice", "la clef publique d'Alice"], r: 1, e: "Chiffrer = clef publique du destinataire (confidentialité)." },
  { id: "q9", q: "Pour prouver que le message vient bien d'Alice, elle…", c: ["chiffre avec la clef publique de Bob", "signe avec sa clef privée", "signe avec la clef publique de Bob", "efface sa clef"], r: 1, e: "Signer = clef privée de l'émetteur (authenticité)." },
  { id: "q10", q: "Qu'est-ce qu'une PKI ?", c: ["un antivirus", "un annuaire associant une clef publique à une personne", "un type de chiffrement", "un réseau privé"], r: 1, e: "Le problème n'est pas la cryptographie mais en qui on a confiance." },
  { id: "q11", q: "Pourquoi un certificat auto-signé ne prouve-t-il rien à un inconnu ?", c: ["il est trop vieux", "c'est l'intéressé lui-même qui affirme son identité", "il est chiffré", "il est trop long"], r: 1, e: "C'est l'équivalent d'une carte d'identité fabriquée à la maison." },
  { id: "q12", q: "Que fait le navigateur quand le certificat du site est signé par A2, absente de sa liste ?", c: ["il refuse tout de suite", "il vérifie la clef de A2 signée par A1 et remonte la chaîne jusqu'à une autorité reconnue", "il accepte", "il demande un mot de passe"], r: 1, e: "Chaîne complète : cadenas ; impossible de remonter : barre rouge." },
  { id: "q13", q: "Pourquoi le cadenas peut-il ne rien prouver sur l'ordinateur fourni par son entreprise ?", c: ["l'entreprise est lente", "elle peut y avoir ajouté une fausse autorité de certification", "le réseau est interne", "TLS est cassé"], r: 1, e: "Si quelqu'un contrôle la liste d'autorités, il contrôle ce que le cadenas veut dire." },
  { id: "q14", q: "Quelle est la différence entre cheval de Troie, virus et ver ?", c: ["ce qu'ils font une fois en place", "de quoi ils ont besoin pour arriver : toi, un hôte, rien (réseau)", "leur taille", "leur éditeur"], r: 1, e: "Cheval de Troie : tu l'installes ; virus : s'insère dans un hôte ; ver : se propage seul par le réseau." },
  { id: "q15", q: "Pourquoi se méfier d'un logiciel « craqué » gratuit ?", c: ["il est trop lent", "il peut être un cheval de Troie : demande-toi ce que gagne celui qui le distribue", "il est interdit partout", "il pèse trop"], r: 1, e: "Quelqu'un a passé du temps à le modifier pour te le donner." },
  { id: "q16", q: "Pourquoi un assistant vocal est-il un micro allumé en permanence ?", c: ["par défaut de conception", "il doit entendre son mot d'activation", "il ne l'est pas", "pour économiser de l'énergie"], r: 1, e: "Ce qu'il fait du reste dépend de la confiance accordée au constructeur." },
], qcm));

const exemple = {
  titre: "Analyser une situation : mail suspect et site au cadenas",
  enonce: r`<p>Tu reçois un mail « Votre compte universitaire expire, cliquez ici ». Le lien mène à <code>https://webmail-univ-t1ouse3.fr</code> avec un cadenas vert ; la page demande ton login et ton mot de passe. (1) Que prouve le cadenas ? (2) Quelle erreur du cours risques-tu ? (3) Quels réflexes appliquer ? (4) Si tu avais ouvert un fichier joint qui s'est copié tout seul sur d'autres machines du réseau, de quel type de malware s'agirait-il ?</p>`,
  corrige: r`
<p><b>(1) Cadenas.</b> Il prouve que la communication avec ce site est <b>chiffrée</b> (TLS). Il ne prouve ni que le site est le bon, ni qu'il est honnête.</p>
<p><b>(2) Erreur n° 2 du cours : « vous vous trompez de site ».</b> Pour un site, l'identité, c'est l'<b>adresse affichée</b> : ici <code>t1ouse3</code> (un « 1 » à la place du « l ») : adresse <b>ressemblante</b> mais fausse. L'escroc a un certificat valide : sa liaison avec toi est très bien protégée.</p>
<p><b>(3) Réflexes.</b> Ne rien saisir ; vérifier l'adresse caractère par caractère ; ne pas cliquer sur un lien reçu par mail mais taper l'adresse ou utiliser ses favoris ; mettre à jour ; en cas de doute, prévenir le service informatique.</p>
<p><b>(4) Type de malware.</b> Un logiciel qui se propage <b>seul par le réseau</b>, sans hôte, est un <b>ver</b> (de courrier électronique ici). Un cheval de Troie aurait besoin que tu l'installes ; un virus de s'insérer dans un hôte.</p>
<p><b>À retenir :</b> cadenas = chiffrement, pas authenticité ; vérifier l'adresse ; distinguer les malwares par la manière d'arriver.</p>`,
};

const exos = [
  { id: "e1", titre: "Chiffrer ou signer ?", enonce: r`<p>(a) Alice veut que seul Bob lise son message. (b) Alice veut que Bob soit sûr que le message vient d'elle. Quelle clef pour chaque cas ?</p>`, indice: "Publique du destinataire / privée de l'émetteur.", corrige: r`<p>(a) <b>chiffrer</b> avec la clef <b>publique de Bob</b> ; (b) <b>signer</b> avec la clef <b>privée d'Alice</b>.</p>` },
  { id: "e2", titre: "Chaîne de certificats", enonce: r`<p>Le navigateur reçoit un certificat du site S signé par A3, signé par A2, signé par A1 ; seul A1 est dans sa liste. Que se passe-t-il ? Et si A2 était signé par une autorité inconnue X ?</p>`, indice: "On remonte la chaîne.", corrige: r`<p>La chaîne remonte jusqu'à A1, reconnue : cadenas, le site s'ouvre. Avec X inconnue, on ne peut pas remonter jusqu'à une autorité connue : barre rouge, le navigateur refuse.</p>` },
  { id: "e3", titre: "Classer des malwares", enonce: r`<p>(a) Un jeu craqué contient un espion. (b) Un programme infecte tous les .doc d'un PC. (c) Un programme se propage seul via le réseau d'une entreprise. Donne le type de chacun.</p>`, indice: "Toi, un hôte, rien.", corrige: r`<p>(a) cheval de Troie ; (b) virus (hôtes : les documents) ; (c) ver.</p>` },
  { id: "e4", titre: "Anonymat", enonce: r`<p>Un ami dit : « sur un forum je suis anonyme, je peux écrire ce que je veux ». Corrige en trois points.</p>`, indice: "Justice, permanence, recoupement.", corrige: r`<p>(1) Anonymat seulement vis-à-vis des autres utilisateurs : sites et FAI peuvent le retrouver sur demande de la justice. (2) Les écrits restent. (3) Des indices anodins se recoupent pour identifier ; le droit s'applique en ligne comme ailleurs.</p>` },
];

export default {
  id: "sn-4",
  duree: "environ 45 min de lecture",
  objectifs: [
    "Expliquer pourquoi l'anonymat est relatif et comment les indices se recoupent.",
    "Dire ce que prouve (et ne prouve pas) le cadenas HTTPS ; authentifier un site par son adresse.",
    "Distinguer chiffrer (clef publique du destinataire) et signer (clef privée de l'émetteur).",
    "Expliquer certificat, autorité, chaîne, auto-signé, fausse autorité.",
    "Distinguer cheval de Troie, virus, ver et citer des protections ; connaître les risques des objets connectés.",
  ],
  savoirFaire: [
    "Savoir ce qu'est une adresse de site, un navigateur, un mail.",
    "Savoir ce qu'est un fichier ou un programme installé.",
    "Avoir une idée de ce qu'est un réseau (cours 3).",
  ],
  cours, controles, exemple, exos,
};
