// Évaluations blanches de Sciences du numérique (3 sujets, 1h30, sans correction). Barème sur 20.
const r = String.raw;
const PDF = (n) => `src/features/partiel/evals/pdf/sn-eval-${n}.pdf`;
const entete = r`<div class="note"><b>Consignes. </b>Durée : <b>1h30</b>. Aucun document, <b>calculatrice interdite</b>. Les réponses doivent être <b>justifiées</b> (une phrase ou un calcul suffit quand c'est indiqué). Barème sur 20 (indicatif). Les parties sont indépendantes.</div>`;

const eval1 = {
  titre: "Architecture, systèmes, réseaux, sécurité, droit, 3D, calculabilité",
  pdf: PDF(1),
  html: entete + r`
<h3>Partie A — Architecture des ordinateurs (3 points)</h3>
<p><b>1.</b> (1 pt) Schématiser l'architecture de von Neumann (unités et bus) et dire où se trouvent programmes et données.</p>
<p><b>2.</b> (1 pt) Un disque transfère 400 Mo/s ; on y lit un fichier de 6 Go. Durée de lecture ? Même question pour une mémoire à 24 Go/s.</p>
<p><b>3.</b> (1 pt) Décrire les phases d'exécution d'une instruction (chargement, décodage, exécution…) et expliquer pourquoi la mémoire cache accélère l'ensemble.</p>

<h3>Partie B — Systèmes d'exploitation (3 points)</h3>
<p><b>1.</b> (1 pt) Rôles d'un système d'exploitation (au moins trois) et différence entre noyau et interface utilisateur.</p>
<p><b>2.</b> (1 pt) Droits Unix : que signifie <code>rwxr-x--x</code> ? Donner la valeur <b>octale</b> et celle de <code>rw-r-----</code>.</p>
<p><b>3.</b> (1 pt) Diagramme des états d'un processus (prêt, élu, bloqué) avec les transitions.</p>

<h3>Partie C — Réseaux (3 points)</h3>
<p><b>1.</b> (1 pt) Donner les couches du modèle TCP/IP et un protocole par couche. Qu'est-ce que l'encapsulation ?</p>
<p><b>2.</b> (1 pt) Une machine a l'adresse <code>192.168.10.37/24</code>. Donner le masque, l'adresse du réseau et l'adresse de diffusion. <code>192.168.11.5</code> est-elle dans le même réseau ?</p>
<p><b>3.</b> (1 pt) Différence entre <b>TCP</b> et <b>UDP</b> ; un exemple d'usage pour chacun.</p>

<h3>Partie D — Sécurité et vie privée (3 points)</h3>
<p><b>1.</b> (1 pt) Alice veut envoyer un message que seul Bob lira et dont Bob soit sûr qu'il vient d'elle. Quelles clés utilise-t-elle (dans quel ordre) ?</p>
<p><b>2.</b> (1 pt) Que prouve le cadenas HTTPS, et que ne prouve-t-il pas ? Citer deux erreurs possibles.</p>
<p><b>3.</b> (1 pt) Distinguer cheval de Troie, virus et ver (comment arrivent-ils ?).</p>

<h3>Partie E — Droit du numérique (3 points)</h3>
<p><b>1.</b> (1 pt) Droit d'auteur, brevet, licence : que protège chacun pour un logiciel ?</p>
<p><b>2.</b> (1 pt) Différence entre GPL, LGPL et BSD pour un logiciel qui intègre une bibliothèque. Un logiciel libre est-il forcément gratuit ?</p>
<p><b>3.</b> (1 pt) Un site collecte nom, e-mail et date de naissance « au cas où ». Quels principes du RGPD sont violés ? La pseudonymisation suffit-elle à sortir du RGPD ?</p>

<h3>Partie F — Informatique graphique (2 points)</h3>
<p><b>1.</b> (1 pt) Rastérisation et lancer de rayons : principe et usage de chacun.</p>
<p><b>2.</b> (1 pt) Montrer que le point \((3,4,12)\) est sur la sphère de centre l'origine et de rayon 13.</p>

<h3>Partie G — Calculabilité (3 points)</h3>
<p><b>1.</b> (1 pt) Décidable, calculable, indécidable : définitions et un exemple de chacun.</p>
<p><b>2.</b> (1 pt) Le PCP \([(a,ab),(b,ba)]\) a-t-il une solution ? Justifier avec la longueur des mots.</p>
<p><b>3.</b> (1 pt) La conjecture de Goldbach est-elle indécidable ? Expliquer « indécidable ≠ irrésolu ».</p>`,
};

const eval2 = {
  titre: "Calculs et raisonnements : débits, adressage, permissions, ordonnancement, 3D",
  pdf: PDF(2),
  html: entete + r`
<h3>Partie A — Architecture (3 points)</h3>
<p><b>1.</b> (1 pt) Un écran Full HD (1920 × 1080) affiche 60 images par seconde en 24 bits par pixel. Quel débit (en Mo/s) pour le transfert ? Combien de temps pour calculer chaque image dans un jeu en temps réel ?</p>
<p><b>2.</b> (1 pt) Convertir \(1011\,0110_2\) en décimal et en hexadécimal, puis \(0xB7\) en binaire.</p>
<p><b>3.</b> (1 pt) Expliquer la pyramide mémoire (registres, cache, RAM, disque) : taille et vitesse ; pourquoi ne met-on pas tout en registres ?</p>

<h3>Partie B — Systèmes (3 points)</h3>
<p><b>1.</b> (1,5 pt) Trois processus P1 (arrivée 0, durée 5), P2 (arrivée 1, durée 2), P3 (arrivée 2, durée 1) ; ordonnancement FCFS puis SJF (sans réquisition). Temps de séjour moyen de chacun.</p>
<p><b>2.</b> (1,5 pt) Droits : donner la commande en <b>octal</b> qui rend un fichier lisible et modifiable par son propriétaire, lisible par son groupe, inaccessible aux autres. Même chose pour un script exécutable seulement par le propriétaire. Interpréter <code>chmod 755</code>.</p>

<h3>Partie C — Réseaux (3 points)</h3>
<p><b>1.</b> (1,5 pt) Réseau <code>10.0.0.0/22</code> : masque, nombre d'adresses utilisables pour des machines, première et dernière adresse utilisable, adresse de diffusion.</p>
<p><b>2.</b> (1,5 pt) Décrire ce qui se passe quand on tape <code>www.univ.fr</code> dans un navigateur (rôle du DNS, du TCP, de HTTP, des routeurs).</p>

<h3>Partie D — Sécurité (3 points)</h3>
<p><b>1.</b> (1 pt) Qu'est-ce qu'un certificat ? Pourquoi un certificat auto-signé ne prouve-t-il rien à un inconnu ?</p>
<p><b>2.</b> (1 pt) Une photo d'arrêt de bus, un surnom et un lycée permettent de retrouver quelqu'un : expliquer pourquoi (recoupement) et ce qu'on peut faire pour limiter le risque.</p>
<p><b>3.</b> (1 pt) Pourquoi un assistant vocal est-il « un micro allumé en permanence » ? Un risque d'objet connecté.</p>

<h3>Partie E — Droit (2,5 points)</h3>
<p><b>1.</b> (1 pt) Cas : Léa utilise une bibliothèque GPL dans son application qu'elle veut garder fermée. Peut-elle ? Et avec une bibliothèque LGPL ?</p>
<p><b>2.</b> (1,5 pt) Définir donnée personnelle, traitement, finalité. Le fichier d'un standard d'entreprise (« Compagnie A, 05 61 00 00 00, contact@a.fr ») est-il concerné ?</p>

<h3>Partie F — Informatique graphique (2,5 points)</h3>
<p><b>1.</b> (1 pt) Pour \(f(d)=(16-d^2)/16\), calculer \(f(0),f(2),f(3),f(4)\). Sur quelle sphère \(f=0\) ?</p>
<p><b>2.</b> (1,5 pt) Un film est calculé à 20 min par image ; combien de temps pour 5 secondes d'animation à 24 images/s ? Comparer avec un jeu à 60 images/s.</p>

<h3>Partie G — Calculabilité (3 points)</h3>
<p><b>1.</b> (1 pt) Montrer que \(\mathbb N\) et \(\mathcal P(\mathbb N)\) n'ont pas la même cardinalité (idée de la diagonale).</p>
<p><b>2.</b> (1 pt) Énoncer le théorème de l'arrêt et le principe de sa preuve.</p>
<p><b>3.</b> (1 pt) Jeu de la vie : une cellule vivante a 1, 2, 3 ou 4 voisines vivantes : que devient-elle ? Une morte a 2 ou 3 voisines : que devient-elle ?</p>`,
};

const eval3 = {
  titre: "Études de cas : vie privée, licences, réseau, jeu de la vie",
  pdf: PDF(3),
  html: entete + r`
<h3>Partie A — Architecture et systèmes (4 points)</h3>
<p><b>1.</b> (1,5 pt) Dérouler l'exécution de <code>c = a + b</code> sur une machine de von Neumann (chargements, addition, rangement) et préciser le rôle des registres.</p>
<p><b>2.</b> (1,5 pt) Qu'est-ce qu'un appel système ? Pourquoi le noyau s'exécute-t-il en mode privilégié ?</p>
<p><b>3.</b> (1 pt) Qu'est-ce qu'un processus bloqué ? Donner un exemple de cause pour la transition « élu → bloqué » et pour « bloqué → prêt ».</p>

<h3>Partie B — Réseaux (4 points)</h3>
<p>Une entreprise a un réseau <code>172.16.0.0/16</code> à découper en 4 sous-réseaux égaux.</p>
<p><b>1.</b> (1,5 pt) Quel masque pour chaque sous-réseau ? Donner les quatre adresses de réseau.</p>
<p><b>2.</b> (1 pt) Combien de machines par sous-réseau ? Adresse de diffusion du premier.</p>
<p><b>3.</b> (1,5 pt) Qu'est-ce qu'une passerelle ? Que fait un routeur d'un paquet destiné à une adresse hors du réseau local ? Rôle du DNS.</p>

<h3>Partie C — Vie privée et sécurité (4 points)</h3>
<p>Camille reçoit un mail « Votre compte expire, cliquez ». Le lien mène à <code>https://webmail-univ-toulouse3.com</code> avec un cadenas.</p>
<p><b>1.</b> (1 pt) Que prouve le cadenas ici ? Quelle « erreur » du cours Camille risque-t-elle de faire ?</p>
<p><b>2.</b> (1 pt) Quels réflexes avoir (au moins trois) ?</p>
<p><b>3.</b> (1 pt) Si elle ouvre une pièce jointe qui se propage ensuite seule sur le réseau de l'université, de quel type de malware s'agit-il ?</p>
<p><b>4.</b> (1 pt) Expliquer pourquoi l'ordinateur fourni par son employeur peut afficher un cadenas pour un faux certificat.</p>

<h3>Partie D — Droit du numérique (3 points)</h3>
<p><b>1.</b> (1 pt) Une start-up veut distribuer un logiciel dont elle garde le code secret en reprenant un programme sous licence BSD. Est-ce permis ? Et pour un programme sous GPL ?</p>
<p><b>2.</b> (1 pt) Un utilisateur demande à un site la copie de toutes ses données et l'effacement de son compte. Quels droits du RGPD ? Quel organisme peut sanctionner et jusqu'à combien ?</p>
<p><b>3.</b> (1 pt) Placer sur un tableau « libre / gratuit » : Linux, Word, Acrobat Reader, une distribution Linux vendue.</p>

<h3>Partie E — Informatique graphique et calculabilité (5 points)</h3>
<p><b>1.</b> (1,5 pt) Soit un maillage de 12 triangles. Combien de sommets au minimum pour un cube triangulé (donner le raisonnement) ? Pourquoi stocke-t-on les coordonnées \((x,y,z)\) des sommets ?</p>
<p><b>2.</b> (1,5 pt) Comparer jeu, film, simulation (temps par image, réalisme). Que fait le skinning et quel est son défaut aux articulations ?</p>
<p><b>3.</b> (2 pts) Jeu de la vie : le « blinker » (trois cellules alignées horizontalement) : donner la génération suivante et la période. L'atteignabilité est-elle décidable en général ? Et pour cette configuration précise ?</p>`,
};

export default [eval1, eval2, eval3];
