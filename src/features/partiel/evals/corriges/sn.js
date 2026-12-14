// Corrigés des évaluations blanches de Sciences du numérique (même ordre que ../sn.js).
const r = String.raw;

const c1 = r`
<h3>Partie A — Architecture</h3>
<p><b>1.</b> Von Neumann : une <b>unité centrale</b> (unité de commande + unité arithmétique et logique), une <b>mémoire</b> unique qui contient <b>à la fois les programmes et les données</b>, des <b>entrées/sorties</b>, reliées par des <b>bus</b> (adresses, données, contrôle).</p>
<p><b>2.</b> Disque : \(6\,000/400=15\) s. Mémoire : \(6/24=0{,}25\) s.</p>
<p><b>3.</b> Phases : <b>chargement</b> de l'instruction (adresse donnée par le compteur ordinal), <b>décodage</b>, <b>exécution</b>, <b>écriture</b> du résultat. Le <b>cache</b> est une petite mémoire très rapide près du processeur qui garde les données récemment utilisées : on évite beaucoup d'accès à la mémoire centrale, plus lente (principe de localité).</p>

<h3>Partie B — Systèmes</h3>
<p><b>1.</b> Rôles : gérer le processeur (ordonnancement), la mémoire, les fichiers, les périphériques ; protéger et partager les ressources ; fournir une interface. Le <b>noyau</b> est le cœur privilégié ; l'<b>interface</b> (shell, interface graphique) est un programme ordinaire.</p>
<p><b>2.</b> <code>rwxr-x--x</code> : 7, 5, 1 donc <b>751</b>. <code>rw-r-----</code> : 6, 4, 0 donc <b>640</b>.</p>
<p><b>3.</b> États <i>prêt</i>, <i>élu</i>, <i>bloqué</i> ; prêt → élu (ordonnanceur) ; élu → prêt (fin du quantum) ; élu → bloqué (attente d'E/S) ; bloqué → prêt (E/S terminée).</p>

<h3>Partie C — Réseaux</h3>
<p><b>1.</b> Application (HTTP, SMTP, DNS), Transport (TCP, UDP), Internet (IP), Accès réseau (Ethernet, wifi). <b>Encapsulation</b> : chaque couche ajoute son en-tête aux données reçues de la couche supérieure ; à la réception, chaque couche retire le sien.</p>
<p><b>2.</b> Masque <code>255.255.255.0</code> ; réseau <code>192.168.10.0</code> ; diffusion <code>192.168.10.255</code>. <code>192.168.11.5</code> n'est <b>pas</b> dans le même réseau (le troisième octet diffère : 11 ≠ 10).</p>
<p><b>3.</b> <b>TCP</b> : connecté, fiable, données ordonnées et retransmises (web, courrier). <b>UDP</b> : sans connexion, sans garantie, plus rapide (DNS, vidéo en direct, jeux).</p>

<h3>Partie D — Sécurité</h3>
<p><b>1.</b> Alice <b>signe</b> avec <b>sa clef privée</b> (authenticité), puis <b>chiffre</b> avec la <b>clef publique de Bob</b> (confidentialité). Bob déchiffre avec sa clef privée, puis vérifie la signature avec la clef publique d'Alice.</p>
<p><b>2.</b> Le cadenas prouve que l'échange est <b>chiffré</b> (TLS) selon le navigateur ; il ne prouve pas que le site est le <b>bon</b> ni honnête. Erreur 1 : le navigateur se trompe d'interlocuteur (authentification par les autorités). Erreur 2 : l'utilisateur se trompe de site (adresse ressemblante).</p>
<p><b>3.</b> <b>Cheval de Troie</b> : on l'installe soi-même (logiciel d'apparence inoffensive). <b>Virus</b> : s'insère dans un fichier hôte et se réplique avec lui. <b>Ver</b> : se propage seul par le réseau, sans hôte.</p>

<h3>Partie E — Droit</h3>
<p><b>1.</b> Droit d'auteur : le <b>code</b> du programme. Brevet : l'<b>invention</b> / l'effet (pas pour un logiciel « en tant que tel » en Europe). Licence : le <b>contrat</b> d'usage avec l'utilisateur.</p>
<p><b>2.</b> <b>GPL</b> : contaminante (le logiciel qui l'intègre doit être GPL). <b>LGPL</b> : on peut utiliser la bibliothèque (module dynamique) sans devenir LGPL. <b>BSD</b> : permissive, reprise possible dans un logiciel fermé. Un logiciel libre n'est <b>pas</b> forcément gratuit.</p>
<p><b>3.</b> Violés : <b>finalité</b> (collecte « au cas où »), <b>minimisation</b> (la date de naissance n'est pas nécessaire), <b>transparence</b> (pas d'information) et absence de base légale. La <b>pseudonymisation</b> ne suffit pas : les données restent personnelles, le RGPD s'applique ; seule l'anonymisation irréversible en sort.</p>

<h3>Partie F — Informatique graphique</h3>
<p><b>1.</b> <b>Rastérisation</b> : on projette les triangles sur l'écran et on remplit les pixels couverts (z-buffer pour la visibilité) ; très rapide : temps réel (jeux). <b>Lancer de rayons</b> : un rayon par pixel, on suit ses rebonds pour reflets et ombres ; plus réaliste mais coûteux : films, simulation.</p>
<p><b>2.</b> \(3^2+4^2+12^2=9+16+144=169=13^2\) : la distance à l'origine vaut 13.</p>

<h3>Partie G — Calculabilité</h3>
<p><b>1.</b> <b>Décidable</b> : un algorithme répond oui/non en temps fini (« 7 est-il premier ? »). <b>Calculable</b> : un algorithme calcule une fonction en temps fini (décomposer 42 en \([2,3,7]\)). <b>Indécidable</b> : aucun algorithme n'existe (problème de l'arrêt, PCP).</p>
<p><b>2.</b> À chaque domino le mot du bas est <b>plus long</b> que celui du haut (<code>ab</code> contre <code>a</code>, <code>ba</code> contre <code>b</code>) : le bas reste toujours plus long, jamais d'égalité : <b>aucune solution</b>.</p>
<p><b>3.</b> Non : Goldbach est <b>irrésolue</b> (ni prouvée ni réfutée), pas démontrée indécidable. <b>Indécidable</b> : impossible par principe (aucun algorithme n'existera) ; <b>irrésolu</b> : on ne sait pas encore.</p>`;

const c2 = r`
<h3>Partie A — Architecture</h3>
<p><b>1.</b> \(1920\times1080=2\,073\,600\) pixels, 3 octets chacun : \(\approx6{,}2\) Mo par image ; \(\times60\) : \(\approx373\) Mo/s. En temps réel, une image doit être calculée en \(1/60\approx16{,}7\) ms.</p>
<p><b>2.</b> \(10110110_2=128+32+16+4+2=182\) ; \(1011\,0110_2=\mathtt{B6}\) en hexadécimal. \(\mathtt{B7}=1011\,0111_2\).</p>
<p><b>3.</b> Du plus rapide au plus lent : registres (quelques octets, dans le processeur), cache (Ko–Mo), RAM (Go), disque (To). Plus c'est rapide, plus c'est cher et petit ; on ne peut pas tout mettre en registres (coût, taille), d'où la hiérarchie.</p>

<h3>Partie B — Systèmes</h3>
<p><b>1.</b> <b>FCFS</b> : P1 [0–5], P2 [5–7], P3 [7–8]. Séjours : 5, 6, 6 ; moyenne \(17/3\approx5{,}67\). <b>SJF</b> : P1 [0–5], P3 [5–6], P2 [6–8]. Séjours : P1 5, P3 4, P2 7 ; moyenne \(16/3\approx5{,}33\).</p>
<p><b>2.</b> Propriétaire lit et écrit, groupe lit, autres rien : <code>chmod 640 fichier</code>. Script exécutable seulement par le propriétaire : <code>chmod 700 script</code> (ou <code>100</code> si on ne veut pas non plus la lecture). <code>755</code> = <code>rwxr-xr-x</code> : tout pour le propriétaire, lecture et exécution pour les autres.</p>

<h3>Partie C — Réseaux</h3>
<p><b>1.</b> Masque <code>255.255.252.0</code> (22 bits). \(2^{10}=1024\) adresses, donc 1022 machines. Première : <code>10.0.0.1</code> ; dernière : <code>10.0.3.254</code> ; diffusion : <code>10.0.3.255</code>.</p>
<p><b>2.</b> Le <b>DNS</b> traduit <code>www.univ.fr</code> en adresse IP. Le navigateur ouvre une connexion <b>TCP</b> vers le serveur (port 443 ou 80), envoie une requête <b>HTTP</b> ; les paquets <b>IP</b> sont acheminés de routeur en routeur ; le serveur répond de la même façon ; chaque couche encapsule les données.</p>

<h3>Partie D — Sécurité</h3>
<p><b>1.</b> Un <b>certificat</b> est un document par lequel une autorité A certifie que la clef publique K appartient à l'identité B. Un certificat <b>auto-signé</b> (B certifie B) ne prouve rien à un inconnu : c'est une carte d'identité fabriquée soi-même.</p>
<p><b>2.</b> Chaque indice est anodin, mais leur <b>recoupement</b> ne désigne plus qu'une seule personne. Pour limiter le risque : ne pas publier d'indices croisables, changer souvent de surnom, n'interagir qu'avec des personnes connues, régler la confidentialité.</p>
<p><b>3.</b> Pour entendre son mot d'activation, le micro doit <b>écouter en permanence</b>. Risques : usage commercial des données, piratage (ex. BlueBorne).</p>

<h3>Partie E — Droit</h3>
<p><b>1.</b> <b>GPL</b> : non, elle est contaminante : l'application devrait être distribuée sous GPL (code ouvert). <b>LGPL</b> : oui, si la bibliothèque est utilisée comme module dynamique ; seules les modifications de la bibliothèque restent LGPL.</p>
<p><b>2.</b> <b>Donnée personnelle</b> : information permettant d'identifier une personne physique, directement ou indirectement. <b>Traitement</b> : toute opération sur ces données (collecte, conservation, consultation…), même sur papier. <b>Finalité</b> : l'objectif légal et légitime du traitement. Le fichier du standard d'une entreprise n'est <b>pas</b> concerné : aucune personne physique identifiable.</p>

<h3>Partie F — Informatique graphique</h3>
<p><b>1.</b> \(f(0)=1\), \(f(2)=\frac{12}{16}=0{,}75\), \(f(3)=\frac7{16}\approx0{,}44\), \(f(4)=0\). \(f=0\) sur la sphère de <b>rayon 4</b>.</p>
<p><b>2.</b> \(5\times24=120\) images \(\times20\) min \(=2400\) min \(=40\) h de calcul. Un jeu à 60 images/s doit produire 300 images en ces 5 s, chacune en 16,7 ms : plus de temps par image = plus de réalisme.</p>

<h3>Partie G — Calculabilité</h3>
<p><b>1.</b> Supposons \(f:\mathbb N\to\mathcal P(\mathbb N)\) surjective. Posons \(D=\{n\mid n\notin f(n)\}\) ; il existe \(d\) avec \(f(d)=D\). Si \(d\in D\), alors \(d\notin f(d)=D\) ; si \(d\notin D\), alors \(d\in D\) : contradiction. Idée : on inverse la diagonale du tableau pour fabriquer un ensemble absent de la liste.</p>
<p><b>2.</b> Il n'existe pas de programme qui décide, pour tout programme \(P\), si \(P(c_P)\) s'arrête. Preuve : supposons \(P_h\) ; le programme \(P_d(x)\) boucle indéfiniment si \(P_h(x)=1\) et s'arrête sinon. Alors \(P_d(c_{P_d})\) s'arrête \(\iff\) il ne s'arrête pas : contradiction.</p>
<p><b>3.</b> Vivante : 1 voisine → meurt (sous-population) ; 2 ou 3 → survit ; 4 → meurt (surpopulation). Morte : 2 voisines → reste morte ; 3 → naît.</p>`;

const c3 = r`
<h3>Partie A — Architecture et systèmes</h3>
<p><b>1.</b> <code>LOAD R1, a</code> : le compteur ordinal désigne l'instruction ; elle est chargée, décodée ; la valeur de <code>a</code> est lue en mémoire et rangée dans le registre R1. <code>LOAD R2, b</code> : idem pour R2. <code>ADD R1, R2</code> : l'UAL additionne, résultat dans R1. <code>STORE R1, c</code> : écriture de R1 en mémoire à l'adresse de <code>c</code>. Les <b>registres</b> sont des mémoires minuscules et ultra-rapides dans le processeur.</p>
<p><b>2.</b> Un <b>appel système</b> est une demande de service au noyau par un programme (lecture de fichier…) : trap, passage en mode kernel, exécution, retour en mode user. Le noyau est privilégié car lui seul doit accéder directement au matériel et à la mémoire de tous les processus : un programme ordinaire ne doit pas pouvoir tout casser.</p>
<p><b>3.</b> <b>Bloqué</b> : le processus attend un événement et ne peut pas progresser. Élu → bloqué : il demande une lecture disque. Bloqué → prêt : l'interruption signale la fin de l'E/S ; il rejoint la file des prêts.</p>

<h3>Partie B — Réseaux</h3>
<p><b>1.</b> Quatre sous-réseaux égaux : 2 bits de plus, donc <code>/18</code>, masque <code>255.255.192.0</code>. Réseaux : <code>172.16.0.0</code>, <code>172.16.64.0</code>, <code>172.16.128.0</code>, <code>172.16.192.0</code>.</p>
<p><b>2.</b> \(2^{14}=16\,384\) adresses, soit 16 382 machines. Diffusion du premier : <code>172.16.63.255</code>.</p>
<p><b>3.</b> La <b>passerelle</b> est le routeur du réseau local qui donne accès aux autres réseaux. Un routeur lit l'adresse IP de destination, consulte sa <b>table de routage</b> et transmet le paquet au prochain nœud. Le <b>DNS</b> traduit un nom en adresse IP.</p>

<h3>Partie C — Vie privée et sécurité</h3>
<p><b>1.</b> Le cadenas prouve que l'échange avec ce site est chiffré, pas que c'est le bon site. Camille risque l'<b>erreur 2</b> : se tromper de site, l'adresse ressemble à celle de l'université mais n'est pas la bonne.</p>
<p><b>2.</b> Vérifier l'adresse caractère par caractère ; ne pas cliquer sur un lien reçu par mail (taper l'adresse ou utiliser un favori) ; ne rien saisir ; se méfier des pièces jointes ; prévenir le service informatique ; tenir les logiciels à jour.</p>
<p><b>3.</b> Un <b>ver</b> (il se propage seul par le réseau, sans hôte).</p>
<p><b>4.</b> L'employeur contrôle la <b>liste des autorités</b> du navigateur : il peut y avoir ajouté une autorité qui délivre de faux certificats ; le navigateur remonte la chaîne jusqu'à elle et affiche un cadenas. Sur une machine qu'on ne contrôle pas, le cadenas ne prouve plus rien vis-à-vis de son propriétaire.</p>

<h3>Partie D — Droit</h3>
<p><b>1.</b> <b>BSD</b> : oui, licence permissive, la reprise dans un logiciel fermé est permise. <b>GPL</b> : non, elle est contaminante : la start-up devrait distribuer son logiciel sous GPL, donc ouvrir son code.</p>
<p><b>2.</b> Droit d'<b>accès</b> (obtenir la copie), droit à l'<b>effacement</b> (et portabilité pour récupérer ses données). La <b>CNIL</b> peut sanctionner : jusqu'à 20 millions d'euros ou 4 % du chiffre d'affaires mondial (le plus élevé).</p>
<p><b>3.</b> Linux : libre et gratuit. Word : ni libre ni gratuit. Acrobat Reader : gratuit mais pas libre. Distribution Linux vendue : libre mais pas gratuite.</p>

<h3>Partie E — Informatique graphique et calculabilité</h3>
<p><b>1.</b> Un cube a 6 faces, chacune coupée en 2 triangles : 12 triangles ; il a <b>8 sommets</b>. On stocke les coordonnées \((x,y,z)\) des sommets car elles définissent la position, donc la forme, des triangles et de la surface.</p>
<p><b>2.</b> <b>Jeu</b> : temps réel, 30 à 70 images/s, image la moins réaliste. <b>Film</b> : ~20 min par image, plus réaliste. <b>Simulation</b> : heures ou jours par image, le plus réaliste. <b>Skinning</b> : chaque sommet de la peau est lié à des os avec des poids ; la peau suit les os. Défaut : la moyenne pondérée donne aux articulations des déformations lisses et molles (perte de volume, « papier de bonbon »).</p>
<p><b>3.</b> Blinker horizontal (cellules \((0,-1),(0,0),(0,1)\)) : le centre a 2 voisines vivantes, il survit ; les extrémités n'en ont qu'une, elles meurent ; les cellules au-dessus et au-dessous du centre ont exactement 3 voisines vivantes, elles naissent. Génération suivante : trois cellules alignées <b>verticalement</b>. Elle redevient horizontale à l'étape suivante : <b>période 2</b>. L'atteignabilité est <b>indécidable en général</b> ; pour <b>cette</b> configuration précise elle est décidable : on calcule les générations (le blinker alterne entre deux états).</p>`;

export default [c1, c2, c3];
