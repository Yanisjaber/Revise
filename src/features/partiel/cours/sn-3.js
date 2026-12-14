// Cours « Réseaux et Internet » (SN, cours 3). Source (jamais modifiée) : sn cm-3 (= CM8 Réseaux).
import { rotate, withQcm } from "./_kit.js";
import qcm from "./qcm/sn-3.js";
const r = String.raw;

const ARR = (id) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs>`;

// Client/serveur contre pair à pair.
function modeles() {
  const c = (x, y, t, f) => `<circle cx="${x}" cy="${y}" r="17" fill="${f}" stroke="var(--line)"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="10.5" fill="currentColor">${t}</text>`;
  const l = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--line)" stroke-width="1.8"/>`;
  const cl = [[40, 60], [40, 140], [200, 60], [200, 140]];
  let s = `<svg viewBox="0 0 560 210" style="width:100%;max-width:620px" role="img" aria-label="Client serveur et pair à pair"><text x="120" y="20" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--acc)">Client / serveur</text><text x="430" y="20" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--acc)">Pair à pair (P2P)</text>`;
  cl.forEach(([x, y]) => (s += l(x, y, 120, 100)));
  cl.forEach(([x, y]) => (s += c(x, y, "client", "rgba(96,165,250,.40)")));
  s += `<rect x="92" y="84" width="56" height="32" rx="8" fill="rgba(34,197,94,.45)" stroke="var(--line)"/><text x="120" y="104" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">serveur</text>`;
  const p = [[380, 55], [490, 55], [350, 120], [430, 105], [510, 120], [400, 175], [480, 175]];
  [[0, 1], [0, 3], [1, 3], [1, 4], [2, 3], [3, 4], [2, 5], [3, 5], [3, 6], [4, 6], [5, 6], [0, 2]].forEach(([a, b]) => (s += l(p[a][0], p[a][1], p[b][0], p[b][1])));
  p.forEach(([x, y]) => (s += c(x, y, "pair", "rgba(245,158,11,.45)")));
  return s + `<text x="14" y="204" font-size="11" fill="var(--muted)">Chaque pair est à la fois client, serveur (et routeur) : robuste, mais temps de réponse plus lents.</text></svg>`;
}

// Modèles en couches avec encapsulation.
function couches() {
  const L = [["Application", "HTTP · SMTP · DNS · SSH", "données", "rgba(96,165,250,.40)"], ["Transport", "TCP · UDP (ports)", "+ en-tête TCP", "rgba(245,158,11,.40)"], ["Internet", "IP (adresses IP, routage)", "+ en-tête IP", "rgba(34,197,94,.40)"], ["Accès réseau", "Ethernet · wifi (adresses MAC)", "+ en-tête MAC", "rgba(168,85,247,.38)"]];
  let s = `<svg viewBox="0 0 560 230" style="width:100%;max-width:620px" role="img" aria-label="Modèle TCP/IP et encapsulation"><text x="14" y="18" font-size="11.5" fill="var(--muted)">Modèle TCP/IP (4 couches) ; chaque couche ajoute son en-tête à l'envoi (encapsulation)</text>`;
  L.forEach(([n, ex, e, f], i) => { const y = 28 + i * 50; s += `<rect x="14" y="${y}" width="240" height="42" rx="8" fill="${f}" stroke="var(--line)"/><text x="134" y="${y + 18}" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">${n}</text><text x="134" y="${y + 33}" text-anchor="middle" font-size="10.5" fill="currentColor">${ex}</text>`;
    const off = i * 34; s += `<rect x="${290 + (i ? 0 : 0)}" y="${y + 4}" width="${i * 34 + 80}" height="34" rx="4" fill="rgba(148,163,184,.25)" stroke="var(--line)"/><text x="${290 + 6}" y="${y + 25}" font-size="11" fill="currentColor">${e}</text>`; });
  return s + `</svg>`;
}

// Adresse IPv4 : 4 octets, réseau + hôte.
function ipv4() {
  const o = [["172", "10101100"], ["20", "00010100"], ["41", "00101001"], ["2", "00000010"]];
  let s = `<svg viewBox="0 0 560 170" style="width:100%;max-width:620px" role="img" aria-label="Adresse IPv4"><text x="14" y="20" font-size="12" font-weight="700" fill="var(--acc)">172.20.41.2 = 4 octets = 32 bits</text>`;
  o.forEach(([d, b], i) => { const x = 14 + i * 135; const f = i < 2 ? "rgba(96,165,250,.40)" : "rgba(34,197,94,.40)"; s += `<rect x="${x}" y="32" width="125" height="36" rx="8" fill="${f}" stroke="var(--line)"/><text x="${x + 62}" y="56" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">${d}</text><text x="${x + 62}" y="86" text-anchor="middle" font-size="11.5" font-family="monospace" fill="currentColor">${b}</text>`; });
  s += `<text x="14" y="112" font-size="12" fill="rgba(96,165,250,1)">◀ identificateur de RÉSEAU : 172.20 ▶</text><text x="284" y="112" font-size="12" fill="var(--ok)">◀ identificateur d'HÔTE : 41.2 ▶</text><text x="14" y="140" font-size="11.5" fill="currentColor">Chaque nombre va de 0 à 255 (2⁸ − 1) ; 2³² ≈ 4,3 milliards d'adresses au total.</text><text x="14" y="158" font-size="11.5" fill="currentColor">Masque /16 = 255.255.0.0 : les 16 premiers bits désignent le réseau.</text></svg>`;
  return s;
}

const cours = r`
<h3>0. L'idée générale</h3>
<div class="lead"><b>En bref.</b> Un <b>réseau</b> relie des machines pour qu'elles partagent des ressources et communiquent. Pour se comprendre, elles suivent des <b>protocoles</b> (règles). Ce cours répond à quatre questions : <b>comment classer</b> les réseaux (taille, débit, filaire ou non, modèle) ; <b>comment un message voyage</b> (adresses, routage, couches) ; <b>comment fonctionne Internet</b> (IP, TCP, DNS, IPv4 → IPv6) ; <b>quels risques</b> pour la sécurité et la vie privée.</div>

<h3>1. Savoir-faire</h3>
<ul class="sum"><li>Binaire et hexadécimal (cours d'Architecture) : un octet = 8 bits, 4 chiffres hexa = 2 octets.</li><li>Puissances de 2 : \(2^8=256\), \(2^{32}\approx4{,}3\) milliards, \(2^{128}\) énorme.</li><li><b>Débit en bits/s, taille en octets</b> : 1 octet = 8 bits.</li></ul>

<h3>2. Qu'est-ce qu'un réseau ?</h3>
<div class="def"><span class="bt">Définition · réseau</span>Ensemble de <b>ressources matérielles et logicielles</b> permettant à des utilisateurs distants de <b>coopérer</b> : échanger des informations, partager des logiciels, des imprimantes… <b>Matériel</b> : médias (câble, RJ 45, fibre optique, ondes wifi/4G/5G). <b>Logiciel</b> : les <b>protocoles</b>, structurés par deux modèles : <b>OSI</b> et <b>TCP/IP</b>.</div>
<p><b>À quoi ça sert :</b> partage de ressources, communication (messagerie, réseaux sociaux), réduction de coût, accès universel à l'information, fiabilité (duplication des données), commerce électronique, jeux. <b>Propriétés attendues :</b> portée, débit élevé, simplicité, robustesse, sécurité, temps de réponse borné, évolutivité, faible coût.</p>

<h3>3. Comment classer les réseaux</h3>
<table class="tbl"><tr><th>Critère</th><th>Catégories</th></tr>
<tr><td><b>Débit</b></td><td>faible (dizaines/centaines de Kb/s) · haut (quelques Mb/s à 100 Mb/s) · très haut (≥ 100 Mb/s à plusieurs Gb/s)</td></tr>
<tr><td><b>Étendue</b></td><td><b>PAN</b> personnel · <b>LAN</b> local (bâtiment, campus) · <b>MAN</b> ville · <b>WAN</b> pays/continent</td></tr>
<tr><td><b>Transmission</b></td><td><b>filaire</b> (paire torsadée, coaxial, fibre) · <b>sans fil</b> (wifi, Bluetooth, infrarouge, satellite…)</td></tr>
<tr><td><b>Topologie</b></td><td><b>point à point</b> (chaque ligne relie deux nœuds) · <b>à diffusion</b> (un canal partagé : le message est reçu par toutes les stations, celle qui a l'adresse l'accepte)</td></tr>
<tr><td><b>Modèle de communication</b></td><td><b>client/serveur</b> · <b>pair à pair</b></td></tr></table>
<p>Débits actuels : modem ≈ 56 kb/s ; ADSL 24 Mb/s en réception, 1 Mb/s en émission ; fibre 1 à 8 Gbit/s ; Ethernet spécialisé jusqu'à 100 Gbit/s.</p>
<table class="tbl"><tr><th>Sans fil</th><th>Caractéristiques</th></tr><tr><td><b>Wifi</b></td><td>réseau local sans fil (WLAN) ; théorique 9,6 Gb/s (wifi 6), réel plus faible ; quelques dizaines de mètres en intérieur</td></tr><tr><td><b>Bluetooth</b></td><td>réseau personnel (WPAN) ; sans ligne de vue ; v5.2 : 3 Mb/s ; portée ~100 m (classe I) à quelques mètres (III)</td></tr><tr><td><b>Infrarouge</b></td><td>WPAN, télécommandes ; jusqu'à 16 Mb/s ; émetteur et récepteur doivent se voir</td></tr></table>
<p>Un réseau est fait de <b>terminaux</b> (équipements de communication), de <b>nœuds</b> (commutateur, multiplexeur…) et de <b>liens physiques</b>.</p>
<figure>${modeles()}</figure>
<table class="tbl"><tr><th></th><th>Client / serveur</th><th>Pair à pair (P2P)</th></tr>
<tr><td>Principe</td><td>des <b>serveurs</b> puissants répondent aux requêtes des <b>clients</b> (web, messagerie, fichiers, impression…)</td><td>chaque nœud est à la fois client, serveur et routeur ; même responsabilité ; logiciel particulier</td></tr>
<tr><td>Avantages</td><td>centralisation des données</td><td>objets d'autant plus disponibles qu'ils sont populaires ; robustesse (censure/attaques difficiles) ; charge réduite ; décentralisation à faible coût</td></tr>
<tr><td>Inconvénients</td><td>serveur puissant et bon débit nécessaires (remède : sites miroirs)</td><td>temps de réponse plus lents</td></tr>
<tr><td>Usages</td><td>web, mail</td><td>partage de fichiers (Gnutella), mises à jour, Skype, streaming, calcul (SETI@home, BOINC)</td></tr></table>

<h3>4. Faire voyager un message</h3>
<div class="def"><span class="bt">Définition · protocole</span>Ensemble de <b>règles</b> pour réaliser une communication : règles <b>syntaxiques</b> (formats des messages), <b>sémantiques</b> (sens, contrôle, gestion d'erreurs) et de <b>synchronisation</b> (émission, acquittements, retransmission).</div>
<table class="tbl"><tr><th>Protocole</th><th>Rôle</th></tr><tr><td><b>TCP</b></td><td>transport fiable, avec connexion</td></tr><tr><td><b>IP</b></td><td>communication/adressage/routage d'Internet</td></tr><tr><td><b>HTTP / HTTPS</b></td><td>client/serveur pour le web (HTTPS = HTTP + chiffrement TLS)</td></tr><tr><td><b>FTP</b></td><td>transfert de fichiers</td></tr><tr><td><b>POP, SMTP</b></td><td>mails</td></tr><tr><td><b>TELNET</b> / <b>SSH</b></td><td>connexion à distance (SSH = sécurisé)</td></tr></table>
<div class="def"><span class="bt">Adressage et routage</span><b>Adresse</b> : identifie sans ambiguïté une entité de la communication — nom logique (<code>marine.cict.fr</code>, adresse IP <code>129.12.34.90</code>) ou nom physique (<b>adresse MAC</b> de la carte réseau). <b>Routage</b> : le chemin entre source et destination traverse plusieurs nœuds (une <b>route</b>) ; le routage <b>sélectionne le meilleur chemin</b> et achemine les paquets.</div>
<figure>${couches()}</figure>
<table class="tbl"><tr><th>OSI (7 couches)</th><th>TCP/IP (4)</th><th>Exemples</th></tr><tr><td>7 Application · 6 Présentation · 5 Session</td><td>Application</td><td>HTTP, FTP, SMTP, DNS, SSH</td></tr><tr><td>4 Transport</td><td>Transport</td><td>TCP, UDP</td></tr><tr><td>3 Réseau</td><td>Internet</td><td>IP</td></tr><tr><td>2 Liaison · 1 Physique</td><td>Accès réseau</td><td>Ethernet, wifi (MAC)</td></tr></table>
<table class="tbl"><tr><th>Équipement</th><th>Rôle</th></tr><tr><td>Carte réseau</td><td>connecte au réseau, porte l'adresse MAC</td></tr><tr><td>Hub</td><td>répète le signal vers <b>tous</b> les ports (couche 1)</td></tr><tr><td>Commutateur (switch)</td><td>envoie les trames vers le <b>bon port</b> d'après les adresses MAC (couche 2)</td></tr><tr><td>Routeur</td><td>relie des réseaux <b>différents</b>, achemine les paquets d'après les adresses IP (couche 3)</td></tr><tr><td>Box</td><td>modem + routeur + point d'accès wifi</td></tr></table>
<div class="ex"><span class="bt">Débit en bits, taille en octets</span>Télécharger 700 Mo avec une ADSL à 24 Mb/s : \(700\times8=5\,600\) Mb ; \(5\,600/24\approx233\) s ≈ <b>4 minutes</b>. La <b>latence</b> (aller-retour d'un message, en ms) est une autre mesure que le débit.</div>

<h3>5. Internet</h3>
<p>Internet est un <b>réseau mondial d'interconnexion de réseaux</b>. L'information est découpée en <b>datagrammes</b> auxquels on ajoute des en-têtes TCP/IP.</p>
<table class="tbl"><tr><th>Protocole</th><th>Rôle</th></tr><tr><td><b>IP</b></td><td>découpe en <b>paquets</b>, ajoute un en-tête (adresse IP de l'émetteur et du destinataire, somme de contrôle), assure le <b>routage</b> via des routeurs</td></tr><tr><td><b>TCP</b></td><td>assure la <b>fiabilité</b> : remise en ordre, retransmission des paquets perdus, reconstitution, délivrance à la bonne application (notion de <b>port</b>)</td></tr></table>
<table class="tbl"><tr><th></th><th>TCP</th><th>UDP</th></tr><tr><td>Connexion</td><td>oui (poignée de main en 3 temps : SYN, SYN-ACK, ACK)</td><td>non</td></tr><tr><td>Fiabilité</td><td>accusés de réception, retransmission, ordre</td><td>des paquets peuvent se perdre</td></tr><tr><td>Vitesse</td><td>plus lent</td><td>plus rapide, plus léger</td></tr><tr><td>Usages</td><td>web, mail, fichiers</td><td>visio, jeux en ligne, streaming, DNS</td></tr></table>
<h4>Les types d'adresses</h4>
<table class="tbl"><tr><th>Adresse</th><th>Description</th></tr><tr><td><b>IP</b></td><td>IPv4 <code>129.88.55.20</code> ; IPv6 <code>5001:db8:0:85a3::ac1f:8001</code></td></tr><tr><td><b>FQDN</b></td><td>nom de domaine complet : <code>elysee.fr</code></td></tr><tr><td><b>URL</b></td><td>lien complet : <code>http://fr.wikipedia.org/wiki/…</code></td></tr><tr><td><b>MAC</b></td><td>identifiant physique unique de la carte réseau, couche 2 ; 48 bits = 6 octets en hexadécimal : <code>5E:FF:56:A2:AF:15</code></td></tr></table>
<h4>L'adresse IPv4</h4>
<figure>${ipv4()}</figure>
<p>Forme <code>xxx.xxx.xxx.xxx</code>, chaque <code>xxx</code> de 0 à 255. L'adresse est une paire <b>(réseau, hôte)</b>. Il y a des <b>classes</b> A (grands réseaux), B, C (petits), D (multidiffusion), E (expérimental) ; les premiers bits donnent la classe (A : 0, B : 10, C : 110, D : 1110, E : 1111).</p>
<table class="tbl"><tr><th>Valeur particulière</th><th>Sens</th></tr><tr><td><code>0.0.0.0</code></td><td>« cet ordinateur » (au démarrage)</td></tr><tr><td><code>x.y.0.0</code></td><td>diffusion dirigée vers le réseau x.y</td></tr><tr><td><code>127.x.y.z</code></td><td>adresse de <b>bouclage</b> (tests sur sa propre machine)</td></tr></table>
<div class="note"><span class="bt">Cas du cours</span><code>6.324.12.15</code> n'est <b>pas valide</b> (324 &gt; 255). <code>141.115.0.0</code> est une adresse de <b>diffusion</b> vers le réseau 141.115, pas celle d'une machine.</div>
<p><b>Ports et sockets :</b> chaque application TCP/IP reçoit un <b>port</b> (16 bits) unique sur la machine ; <b>adresse IP + port = socket</b>. Ports courants : web 80, POP 110, SMTP 25, FTP 21. <b>DNS</b> : service qui retrouve l'adresse IP à partir d'un FQDN/URL ; il est <b>hiérarchique</b> : <code>www.univ-tlse3.fr</code> se lit de droite à gauche (<code>.fr</code>, puis <code>univ-tlse3</code>, puis la machine <code>www</code>).</p>
<h4>Adresses privées, NAT, DHCP, masque</h4>
<table class="tbl"><tr><th>Plage privée</th><th>Notation</th></tr><tr><td>10.0.0.0 à 10.255.255.255</td><td>10.0.0.0/8</td></tr><tr><td>172.16.0.0 à 172.31.255.255</td><td>172.16.0.0/12</td></tr><tr><td>192.168.0.0 à 192.168.255.255</td><td>192.168.0.0/16</td></tr></table>
<ul class="sum"><li><b>Adresse privée</b> : réservée aux réseaux locaux, non routée sur Internet. <b>Adresse publique</b> : joignable depuis Internet.</li><li><b>NAT</b> : la box remplace l'adresse privée des machines par <b>une seule adresse publique</b> ; il a retardé l'épuisement d'IPv4.</li><li><b>DHCP</b> : attribue automatiquement adresse IP, masque, passerelle et serveur DNS.</li><li><b>Masque</b> : sépare réseau et machine. <code>255.255.255.0</code> = <code>/24</code>. Dans <code>192.168.1.0/24</code> : <code>.0</code> = adresse du réseau, <code>.255</code> = diffusion, donc \(256-2=254\) machines (<code>.1</code> à <code>.254</code>). La <b>passerelle par défaut</b> est le routeur vers lequel on envoie ce qui n'est pas local.</li></ul>
<p><b>Commandes :</b> <code>ping</code> (la machine répond ? latence), <code>traceroute</code>/<code>tracert</code> (routeurs traversés), <code>nslookup</code> (DNS), <code>ipconfig</code> (Windows) ou <code>ifconfig</code>/<code>ip a</code> (Linux, macOS).</p>

<h3>6. De l'IPv4 à l'IPv6</h3>
<table class="tbl"><tr><th></th><th>IPv4</th><th>IPv6</th></tr><tr><td>Taille</td><td>32 bits</td><td>128 bits</td></tr><tr><td>Nombre d'adresses</td><td>\(2^{32}\approx4\) milliards (épuisées fin 2019)</td><td>\(2^{128}\approx340\) sextillions</td></tr><tr><td>Écriture</td><td>4 nombres 0–255 séparés par des points</td><td>8 groupes de 16 bits en hexa séparés par « : »</td></tr></table>
<div class="ex"><span class="bt">Simplifier une adresse IPv6</span><code>2001:0db8:0000:85a3:0000:0000:ac1f:8001</code><br>1) enlever des zéros non significatifs : <code>2001:db8:0:85a3:0:0:ac1f:8001</code><br>2) remplacer <b>une seule</b> suite de groupes nuls par <code>::</code> : <code>2001:db8:0:85a3::ac1f:8001</code><br><b>Invalide :</b> <code>2001:db8::85a3::ac1f:8001</code> (deux « :: » : ambigu).</div>

<h3>7. Sécurité et vie privée</h3>
<ul class="sum"><li><b>Cyberguerre et surveillance</b> : depuis les révélations d'<b>Edward Snowden (2013, PRISM de la NSA)</b>, la sécurité n'est plus garantie ; failles sur BGP, DNS, IP ; <b>rançongiciel WannaCry</b> (mai 2017).</li><li><b>Collecte, stockage, traitement</b> massifs (data centers, Big Data, IA).</li><li><b>Menaces sur la vie privée</b> : GPS, logiciels espions, reconnaissance faciale, caméras, smartphones, puces RFID, biométrie, profilage (Facebook, Google), traçage, écoutes, objets connectés (Shodan).</li><li><b>Contre-mesures</b> : chiffrement du disque et des communications, <b>Tor</b>, <b>VPN</b>, mots de passe, antivirus à jour, OS alternatif.</li></ul>
<table class="tbl"><tr><th>Menace</th><th>Réflexe</th></tr><tr><td><b>Hameçonnage</b> (phishing) : faux mail/site qui vole des identifiants</td><td>vérifier l'expéditeur et l'URL ; ne jamais donner un mot de passe par mail</td></tr><tr><td>Failles logicielles</td><td>mises à jour</td></tr><tr><td>Wifi public</td><td>éviter les opérations sensibles, HTTPS, éventuellement VPN</td></tr></table>
<div class="note"><span class="bt">HTTPS</span>Le cadenas protège la <b>confidentialité</b> de l'échange et <b>authentifie</b> le site ; il ne garantit pas que le site soit honnête.</div>

<h3>8. Résumé à retenir</h3>
<div class="retenir"><span class="bt">Les points clés</span>
<ul class="sum">
<li>Réseau = ressources matérielles + <b>protocoles</b> ; classé par débit, étendue (PAN/LAN/MAN/WAN), transmission, topologie, modèle (client/serveur, P2P).</li>
<li>Couches TCP/IP : application, transport (TCP/UDP), internet (IP), accès (MAC). Switch = MAC ; routeur = IP.</li>
<li>IP route des paquets ; TCP fiabilise (3 temps SYN, SYN-ACK, ACK) ; UDP plus rapide sans garantie.</li>
<li>IPv4 : 32 bits, 4 nombres ≤ 255 ; IPv6 : 128 bits, un seul « :: » ; MAC : 48 bits ; port 16 bits ; socket = IP + port.</li>
<li>Adresses privées 10/8, 172.16/12, 192.168/16 ; NAT ; DHCP ; masque /24 → 254 machines.</li>
<li>Débit en bits/s, taille en octets (×8). Sécurité : phishing, mises à jour, HTTPS, VPN/Tor, chiffrement.</li>
</ul></div>
`;

const controles = rotate(withQcm([
  { id: "q1", q: "Qu'est-ce qu'un protocole ?", c: ["un câble", "un ensemble de règles pour réaliser une communication", "un type de réseau", "une adresse"], r: 1, e: "Règles syntaxiques (formats), sémantiques (sens, erreurs) et de synchronisation (émission, acquittements, retransmission)." },
  { id: "q2", q: "Un réseau d'entreprise dans un bâtiment ou un campus est un…", c: ["PAN", "LAN", "MAN", "WAN"], r: 1, e: "PAN personnel, LAN local, MAN métropolitain (ville), WAN étendu (pays, continent)." },
  { id: "q3", q: "Dans un réseau à diffusion, que se passe-t-il quand une station envoie un message ?", c: ["il est reçu par la seule destinataire", "toutes les stations le reçoivent, celle qui possède l'adresse l'accepte", "il est perdu", "il passe par un serveur"], r: 1, e: "Un seul canal partagé : le message contient l'adresse de destination." },
  { id: "q4", q: "Quel est un inconvénient du pair à pair par rapport au client/serveur ?", c: ["moins robuste", "temps de réponse plus lents", "serveur très puissant nécessaire", "censure facile"], r: 1, e: "Le P2P est robuste et décentralisé, mais plus lent ; le client/serveur exige un serveur puissant." },
  { id: "q5", q: "Quel équipement relie des réseaux différents d'après les adresses IP ?", c: ["le hub", "le commutateur", "le routeur", "la carte réseau"], r: 2, e: "Routeur : couche 3 (IP). Switch : couche 2 (MAC). Hub : répète vers tous les ports." },
  { id: "q6", q: "Télécharger 600 Mo à 24 Mb/s prend environ…", c: ["25 s", "200 s", "600 s", "20 s"], r: 1, e: "600 × 8 = 4 800 Mb ; 4 800/24 = 200 s." },
  { id: "q7", q: "Quel est le rôle de TCP ?", c: ["découper en paquets et router", "assurer la fiabilité : remise en ordre, retransmission des paquets perdus", "traduire les noms de domaine", "attribuer des adresses"], r: 1, e: "IP route des paquets ; TCP fiabilise ; DNS traduit les noms ; DHCP attribue les adresses." },
  { id: "q8", q: "La poignée de main TCP se fait en…", c: ["1 temps", "2 temps", "3 temps : SYN, SYN-ACK, ACK", "4 temps"], r: 2, e: "SYN, SYN-ACK, ACK. UDP n'a pas de connexion." },
  { id: "q9", q: "Pour une visioconférence ou un jeu en ligne, on utilise plutôt…", c: ["TCP", "UDP", "FTP", "SMTP"], r: 1, e: "UDP est plus rapide et léger (des pertes sont tolérées)." },
  { id: "q10", q: "Combien de bits a une adresse MAC ?", c: ["32", "48", "64", "128"], r: 1, e: "48 bits = 6 octets, en hexadécimal séparés par « : ». IPv4 : 32 ; IPv6 : 128." },
  { id: "q11", q: "Quelle adresse IPv4 n'est PAS valide ?", c: ["192.168.0.1", "6.324.12.15", "10.0.0.255", "172.20.41.2"], r: 1, e: "324 dépasse 255 (chaque nombre va de 0 à 255)." },
  { id: "q12", q: "Que signifie 127.x.y.z ?", c: ["adresse de diffusion", "adresse de bouclage (sa propre machine)", "adresse privée", "adresse publique"], r: 1, e: "127.x.y.z sert aux tests sur un même ordinateur." },
  { id: "q13", q: "Combien de machines dans le réseau 192.168.1.0/24 ?", c: ["256", "255", "254", "24"], r: 2, e: "256 − 2 : on retire l'adresse du réseau (.0) et celle de diffusion (.255)." },
  { id: "q14", q: "À quoi sert le NAT ?", c: ["à attribuer des adresses", "à remplacer les adresses privées du réseau local par une adresse publique", "à chiffrer les échanges", "à traduire les noms en adresses"], r: 1, e: "Il a retardé l'épuisement des adresses IPv4. DHCP attribue ; DNS traduit." },
  { id: "q15", q: "Quelle écriture IPv6 est invalide ?", c: ["2001:db8::1", "2001:db8:0:85a3::ac1f:8001", "2001:db8::85a3::ac1f:8001", "::1"], r: 2, e: "On ne peut utiliser « :: » qu'une seule fois (sinon ambigu)." },
  { id: "q16", q: "Qu'est-ce que le hameçonnage ?", c: ["un virus qui chiffre les fichiers", "un faux mail ou faux site imitant un service pour voler des identifiants", "une panne de réseau", "un type de pare-feu"], r: 1, e: "Réflexe : vérifier l'expéditeur et l'URL, ne jamais donner son mot de passe par mail." },
], qcm));

const exemple = {
  titre: "Adresses, masque et temps de transfert dans un petit réseau",
  enonce: r`<p>Une box a l'adresse privée <code>192.168.1.1</code> et le masque <code>255.255.255.0</code>. (1) Quelle est l'adresse du réseau ? de diffusion ? Combien de machines au maximum ? (2) Ton PC a l'adresse <code>192.168.1.37</code> : est-il dans le même réseau que <code>192.168.2.37</code> ? (3) Combien de temps pour envoyer un fichier de 1,2 Go (1 Go = 1000 Mo) avec un débit montant de 8 Mb/s ?</p>`,
  corrige: r`
<p><b>(1) Réseau.</b> Masque <code>255.255.255.0</code> = <code>/24</code> : les 3 premiers nombres désignent le réseau. Adresse du réseau : <b><code>192.168.1.0</code></b> ; diffusion : <b><code>192.168.1.255</code></b> ; machines : \(256-2=\) <b>254</b> (de <code>.1</code> à <code>.254</code>).</p>
<p><b>(2) Même réseau ?</b> Les 24 premiers bits (192.168.1) contre (192.168.2) diffèrent : <b>non</b>, les deux machines sont dans des réseaux différents ; un <b>routeur</b> (la passerelle par défaut) est nécessaire pour qu'elles communiquent.</p>
<p><b>(3) Temps.</b> Attention aux unités : le débit est en <b>bits</b>, la taille en <b>octets</b>. \(1{,}2\text{ Go}=1\,200\text{ Mo}\) ; \(1\,200\times8=9\,600\) Mb ; \(9\,600/8=\) <b>1 200 s = 20 minutes</b>.</p>
<p><b>À retenir :</b> réseau = partie de l'adresse couverte par le masque ; adresse du réseau (hôte à 0) et de diffusion (hôte à 255) sont inutilisables pour une machine ; débit en bits ⇒ multiplier la taille en octets par 8.</p>`,
};

const exos = [
  { id: "e1", titre: "Classer", enonce: r`<p>Classe : (a) le réseau d'une ville ; (b) la liaison Bluetooth d'un casque ; (c) le wifi de la maison ; (d) Internet. Donne l'étendue.</p>`, indice: "PAN, LAN, MAN, WAN.", corrige: r`<p>(a) MAN ; (b) PAN (WPAN) ; (c) LAN sans fil (WLAN) ; (d) WAN.</p>` },
  { id: "e2", titre: "Simplifier une IPv6", enonce: r`<p>Simplifie <code>fe80:0000:0000:0000:0202:b3ff:fe1e:8329</code>.</p>`, indice: "Une seule suite de groupes nuls → ::", corrige: r`<p><code>fe80::202:b3ff:fe1e:8329</code> (zéros non significatifs supprimés, suite de trois groupes nuls remplacée par « :: »).</p>` },
  { id: "e3", titre: "TCP ou UDP ?", enonce: r`<p>Quel protocole de transport pour : (a) télécharger un fichier ; (b) un appel vidéo ; (c) consulter un site web ; (d) une requête DNS ? Justifie.</p>`, indice: "Fiabilité contre rapidité.", corrige: r`<p>(a) TCP (rien ne doit être perdu) ; (b) UDP (latence faible, pertes tolérées) ; (c) TCP ; (d) UDP (petit message, rapide).</p>` },
  { id: "e4", titre: "Temps de téléchargement", enonce: r`<p>Un film de 4 Go, une fibre à 1 Gb/s. Temps théorique ? (1 Go = 1000 Mo.)</p>`, indice: "Octets × 8.", corrige: r`<p>4 Go = 4 000 Mo = 32 000 Mb ; 32 000/1 000 = <b>32 s</b> (en théorie).</p>` },
];

export default {
  id: "sn-3",
  duree: "environ 55 min de lecture",
  objectifs: [
    "Définir réseau et protocole, classer les réseaux (étendue, débit, filaire/sans fil, topologie, client/serveur ou P2P).",
    "Placer protocoles et équipements dans le modèle TCP/IP (couches, encapsulation).",
    "Distinguer IP, TCP, UDP, DNS, DHCP, NAT et leurs rôles.",
    "Lire et construire des adresses IPv4/IPv6/MAC, calculer avec un masque et un débit.",
    "Citer les risques de sécurité et les bons réflexes.",
  ],
  savoirFaire: [
    "Savoir convertir octets et bits (×8) et utiliser les puissances de 2.",
    "Savoir lire un nombre entre 0 et 255 comme un octet.",
    "Avoir vu les notions de processus et de système d'exploitation.",
  ],
  cours, controles, exemple, exos,
};
