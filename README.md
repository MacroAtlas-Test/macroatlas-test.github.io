# MACRO ATLAS

Site de révision en français pour **Analyse économique : Macroéconomie** (HEC Lausanne), avec le jeu **Le Pouls des Nations**.

## Démarrer

1. **Décompresser entièrement le fichier ZIP** (ne pas ouvrir `index.html` depuis l'archive).
2. Double-cliquer sur **`index.html`** pour le cours, ou sur **`jeu.html`** pour le jeu.
3. Dans le cours : choisir un chapitre, une section ou un sous-point dans le menu de gauche.

Aucune connexion Internet ni serveur n'est nécessaire : les formules (MathJax), les graphiques, la 3D et les musiques sont fournis dans le dossier. La progression est enregistrée dans le navigateur ; pour continuer la même partie du jeu sur un autre appareil : pause, « Continuer sur un autre appareil ».

## Version 33 (direction de la voiture)

- **Voiture** : avancer et reculer suivent toujours l'axe de la voiture. Gauche et droite tournent seulement les roues. La souris (ou le pouce droit) change seulement la vue, jamais la direction.
- Elle tourne moins vite : demi-tour en 2 secondes à 30 km/h, et un appui court corrige à peine.

## Version 32 (toutes les cartes graphiques, voiture comme l'hoverboard)

Cette version part de la version 31. L'histoire, les textes, les voix et les musiques n'ont pas changé.

- **Voiture** : elle se conduit exactement comme l'hoverboard. Les touches donnent la direction par rapport à la caméra, la vue se tourne en glissant la souris, et la souris n'est plus jamais capturée au volant. Deux différences voulues : gaz lâchés, elle garde son élan ; vers soi, elle freine puis recule.
- **Cartes graphiques modestes** (puces intégrées Intel ou AMD) : environ un quart de triangles en moins par image, ombres plus simples, réverbères calculés par une formule courte, terrain dessiné en dernier.
- **« Automatique »** : le jeu mesure ce qui coûte vraiment. Si ce sont les formes, il les simplifie au loin et garde l'image nette, au lieu de baisser la résolution pour rien. Sur une carte modeste, il ne porte plus plus loin que « Performance ».
- **Décor** : sur un ordinateur rapide, tout le monde est construit derrière l'écran de chargement. Sinon, la construction utilise le temps libre du processeur au lieu de 7 millisecondes fixes par image.
- **Réglages** : la carte graphique utilisée est écrite sous « Graphismes ».

## Version 31 (fluidité sur téléphone, voiture)

Cette version part de la version 30. L'histoire, les textes, les voix et les musiques n'ont pas changé.

- **Voiture** : elle tourne un peu moins vite. À la souris, elle ne suit le regard que **pendant le clic** ; sans clic, on regarde autour librement et la vue revient derrière la voiture.
- **Ce que la caméra ne voit pas n'est plus dessiné** : les ornements des bâtiments hors du champ de vue, ou cachés derrière d'autres bâtiments, sont retirés à chaque image. L'image reste la même (comparée point par point, avec et sans).
- **Routes, ponts et voie du monorail** : dessinés seulement à portée de vue.
- **Formes simples plus tôt sur les appareils légers** : ferronneries, balustres et balcons ouvragés (jusqu'à 18 000 triangles pièce), personnages éloignés, relief lointain, montgolfières.
- Mesuré sur le profil « téléphone » : 15 à 30 % de triangles et d'appels de dessin en moins selon les lieux.

Déjà en place avant cette version : regroupement des objets en lots, trois niveaux de détail des personnages et des objets, arbres lointains en images plates, éclairage du sol préparé à l'avance, maillages compacts, monde fabriqué par le programme.

## Version 30 (voiture, partie sur deux appareils, corps, carte)

Cette version part de la version 29. L'histoire, les textes, les voix, les musiques et les corrigés n'ont pas changé.

- **Voiture** : elle ne freine plus jamais toute seule, ni en virage, ni devant les gens, ni en ville. Elle ralentit seulement quand on freine, quand on lâche les gaz (très peu, sur son élan), dans une montée sans accélérer, ou contre un vrai obstacle. Elle **tourne là où on regarde** avec la souris, sans clic ; au doigt, avec le pouce droit. Les touches gauche et droite marchent toujours. À la même vitesse, le virage est deux à trois fois plus serré qu'avant, et elle accélère et freine plus fort. Contre un mur ou une autre voiture, elle glisse le long au lieu de se bloquer. Ce sont les passants qui s'écartent.
- **Continuer sur un autre appareil** : dans la pause ou dans « Mes parties ». Un code QR à viser avec le téléphone, ou un lien à s'envoyer : la même partie s'ouvre de l'autre côté, au même endroit, avec les missions, les choix et le personnage. Pas de compte, pas de fichier, pas de serveur : toute la partie est dans le lien. Si la partie existe déjà sur l'autre appareil, le jeu montre les deux et demande laquelle garder.
- **Parties gardées sur l'appareil** : elles s'enregistrent toutes seules, et une copie de secours dort dans une deuxième mémoire du navigateur.
- **Corps** : revue des 122 scènes de l'histoire avec les vrais maillages, une mesure toutes les 0,6 seconde.
  - Les jambes ne se traversent plus (assis chevilles croisées, course, demi-tours).
  - Les cheveux longs tombent devant ou derrière l'épaule : ils la traversaient chez tout le monde.
  - Assis, les mains se posent sur la jupe ou le manteau ; le bas des vêtements se pose sur le siège.
  - Les pans, écharpes et capes sont repoussés hors des bras, des jambes et du buste, point par point.
  - Coudes et genoux très pliés : plus de pointe de tissu qui ressort.
  - Main sur l'épaule : elle se pose sur l'épaule, plus dans le cou. On range d'abord ce qu'on tient : le classeur de Maître Kaito ne passe plus dans la tête de Sora.
- **Carte** : un repère « Toi » montre l'endroit exact et le sens du regard, avec la voiture garée et l'objectif. Un bouton « Ma position » y ramène. L'île entière ne s'affiche plus en blanc sur les téléphones, et la petite carte ronde est prête dès l'arrivée dans la première ville.

Limites : le code montre la partie telle qu'elle est au moment où on l'affiche ; ce n'est pas une synchronisation automatique. Sur un tissu très plissé, un léger contact peut encore se voir de très près.

## Version 29 — Dialogues

Sept personnages ont reçu un nouveau doublage français généré avec Sound. Les 177 enregistrements remplacés se répartissent entre Klara (42), Nour (12), Gaspard (10), Mireille (20), Kaito (29), Elena (50) et Matthias (14). Les durées et les mouvements de bouche ont été recalculés. Les prénoms personnalisés restent à l’écran et sont omis à l’oral.

Nila conserve les 42 enregistrements de la version 28. Le doublage de Perrin et le son des véhicules sont inchangés.

## Version 28 — Nouvelle voix de Perrin

Perrin a désormais la même nouvelle voix dans les scènes de l’usine et les conversations à Chronopolis. Les 14 enregistrements ont été produits avec Sound puis montés pour le jeu. Les durées et les mouvements de bouche suivent les nouvelles prises. Les autres voix et les voitures restent celles de la version 27.

## Version 27 — Qualité sonore des dialogues

742 répliques ont été retraitées à partir des fichiers de la version 25. Le nettoyage réduit le souffle aigu et les fréquences métalliques selon le spectre de chaque phrase. La hauteur et le rythme restent ceux des enregistrements sources. Ce traitement remplace celui des voix de la version 26. Les voitures conservent le son de la version 26.

Les 2 731 répliques utilisent les voix d’origine. L’essai de nouveau doublage pour Perrin est fourni séparément.

## Version 26 — Son du jeu

- 446 répliques ont été retravaillées à partir des enregistrements existants. Selon les défauts mesurés, le traitement atténue les sifflantes, clarifie les voix sourdes ou équilibre le niveau. Pour 160 répliques peu modulées, les accents de la voix ont aussi été renforcés sans changer la durée.
- La voiture combine les enregistrements de la version 25 avec quatre nouvelles boucles d’accélération. Le son dépend du modèle, du régime et de la charge. Pour essayer, monte avec F, accélère avec Maj et la touche de marche avant, puis relâche.
- Les voitures proches ont deux timbres et une légère variation de hauteur quand elles passent. Le son des moteurs baisse pendant les dialogues.
- Les nouvelles couches de moteur ont été générées avec Sound, puis découpées et stabilisées pour le jeu. Le site reste utilisable hors ligne.

## Version 25 (voiture personnelle, yeux, chemises, taxis, voix)

L'histoire, les textes, les corrigés et les musiques n'ont pas changé.

- **Ta voiture** : elle est garée tout près au début. La touche **F** (ou le bouton voiture) l'appelle : elle arrive par la rue et se gare près de toi. À côté, F ou E fait monter le personnage, qui est vraiment assis au volant. On conduit avec les touches de la marche, **Maj** pour aller vite, **Espace** pour klaxonner. Elle ne traverse rien, freine toute seule devant les gens et les voitures, suit les pentes et allume ses phares la nuit. Quatre modèles et dix couleurs se choisissent dans la pause. Sa place est gardée dans la partie. Le moteur vient de vrais enregistrements : il monte en régime, change de rapport et retombe au ralenti. Une tape sur gauche ou droite corrige à peine, une touche tenue braque fort, et la voiture se remet droite dans la rue quand on lâche.
- **Circulation** : les autres voitures contournent la tienne si tu la laisses sur la route.
- **Yeux** : un visage ne pouvait appliquer que seize déformations à la fois. Quand la bouche et les sourcils bougeaient beaucoup, la fermeture d'un œil était oubliée et l'autre se fermait seul. Il en applique maintenant vingt-quatre, et les yeux passent toujours en premier.
- **Costumes** : la chemise continue sous le gilet et sous la veste, et le col fait le tour du cou. On ne voit plus de trous, même de côté.
- **Intérieur des voitures** : un vrai plancher va d'une portière à l'autre et ferme l'avant ; on ne voit plus la route à travers.
- **Taxis** : l'enseigne est posée sur le toit.

Limite : les portières de la voiture ne s'ouvrent pas ; le personnage pose la main sur la poignée, puis il est assis.

## Version 24 (sprint, planche volante, barbes, regards, voix)

L'histoire, les textes, les corrigés et les musiques n'ont pas changé.

- **Sprint** : la tête reste droite et regarde la route. Avant, elle tournait d'environ 15° et penchait de 14° à chaque foulée. Les coudes partent loin derrière et les bras s'ouvrent : les mains passent maintenant derrière les hanches.
- **Planche volante** : on saute dessus et on en saute, à l'arrêt, en marchant ou en sprintant. La planche se glisse sous les pieds pendant le saut. En courant, le départ se fait toujours du pied gauche (moins d'une demi-seconde d'attente), pour que les jambes ne se croisent pas.
- **Barbes** : toutes les mèches sont pressées contre la peau et leur racine y plonge. Avant, presque aucune ne la touchait (de 1 à 10 mm de vide). Le poil continue sous les mèches jusqu'à l'oreille et sous la mâchoire, et suit la bouche quand la personne parle.
- **Yeux** : ce sont de vrais globes bombés, avec un iris en disque qui se tourne vers ce que la personne regarde. L'iris reste visible de profil. Les paupières glissent dessus.
- **Voix** : 229 répliques redites. Abel et Théophile, qui avaient une voix de femme, ont une voix d'homme. Marco, Viktor et Théo Calque ont aussi une nouvelle voix, plus naturelle. Les répliques qui sonnaient robotiques chez les autres personnages ont été rejouées avec leur voix habituelle.
- **Questions** : une réponse choisie reste lisible quand la souris est dessus (texte crème sur fond bleu).
- **Robes et jupes** : en pleine course, la jambe ne s'arrête plus au bord du tissu quand il remonte.

Limite : la planche apparaît et disparaît (elle grandit et rétrécit en un quart de seconde), elle n'est pas rangée dans le dos.

## Version 23 (caméra, scènes, contacts, rappels, calculatrice)

L'histoire, les textes dits, les corrigés et les musiques n'ont pas changé. Les voix de ta version « v22 (voix corrigées) » servent de base.

- **Caméra à la souris** : pendant qu'on tourne la vue, le curseur disparaît et reste sur place.
- **Sprint vu de derrière** : les mains ne balaient plus que 10 à 15 cm de gauche à droite, au lieu de 30 à 37.
- **Cinématiques** : une personne absorbée par son travail reste tournée vers lui jusqu'au moment où elle remarque le joueur. Celle qui écrit, tape ou examine quelque chose est placée devant une vraie table, avec l'objet visible.
- **Contacts entre personnes** : la main se pose sur la vraie surface du corps (épaule, main, dos), doigts repliés au contact. On marche vraiment jusqu'à l'autre avant de le toucher. Dans la moitié des scènes, le geste se faisait dans le vide.
- **Contacts avec les objets** : paumes à plat sur les caisses et les colis, poignée de valise relevée, chaises tirées vers les tables, hauteur d'assise rectifiée.
- **Questions** : les graphiques qui changent avec la réponse choisie ne se chevauchent plus. Un encadré « Rappel » donne l'origine des chiffres dans les questions qui en avaient besoin.
- **Portes** : l'image ne se fige plus au passage.
- **Calculatrice** : ce qu'on tape s'insère à l'endroit touché dans le calcul. La touche « exp » fonctionne.

Limites : pendant une étreinte, les manches des gros manteaux s'écrasent encore l'une contre l'autre sur 2 à 5 cm. La fluidité dépend de l'appareil.

## Version 22 (voix, dialogues en marchant, corps, contacts)

L'histoire, les questions, les corrigés, les textes et les musiques n'ont pas changé.

- **Voix trop fortes** : 145 répliques criées ont été rejouées d'un ton calme, avec exactement les mêmes mots. Les autres voix fortes ont été ramenées au niveau d'une conversation.
- **Mots répétés à la fin** : 31 enregistrements reprenaient le début de leur texte, ou ajoutaient un mot. Ils sont rognés. De plus, une voix terminée ne peut plus repartir toute seule.
- **Fins de phrases** : 125 répliques dont la dernière syllabe était avalée ont été rejouées en entier (260 voix rejouées au total, certaines étant à la fois criées et coupées).
- **Parler en marchant** : dans les cinématiques, on parle en se déplaçant. Il reste en moyenne moins d'une seconde entre deux répliques, contre 5 à 15 secondes lors de certains déplacements. Les silences voulus par le récit sont gardés.
- **Sprint** : bras refaits. Ils se balancent d'avant en arrière, coudes près du corps, de la même façon à gauche et à droite.
- **Corps** : nuque et cou reliés à la tête, tuniques des hommes sans pli raide sur la poitrine, jambes droites au repos, bras relâchés le long du corps, enfants compris.
- **Contacts** : les jambes sont mesurées sur le vrai corps habillé. Les poignées de main, les accolades et les mains sur l'épaule s'arrêtent à la surface. Il reste des contacts brefs de deux à cinq centimètres, surtout dans les accolades.
- **Questions sur téléphone** : la page ne défile plus toute seule.

## Version 21 (gestes, cinématiques, téléphone)

L'histoire, les questions, les corrigés, les voix et les musiques n'ont pas changé.

- **Contacts** : chaque partie du corps (tête, buste, bras, avant-bras, mains, cuisses, jambes) a sa propre forme solide, vêtements compris, et les personnages en tiennent compte entre eux. Il reste quelques contacts d'un ou deux centimètres quand deux personnes se tiennent ou s'embrassent.
- **Capes et écharpes** : elles tombent derrière les bras, passent par-dessus les vêtements et s'écartent quand un bras bouge.
- **Marche et course** : le corps reste droit, le premier pas n'est plus une grande fente, les bras se balancent moins, les virages et les arrêts sont arrondis.
- **Au repos** : plus d'essoufflement après l'effort, une respiration lente, très peu de mouvements.
- **Fluidité des gestes** : un geste accompagne toute la phrase au lieu de s'arrêter et de repartir, et il avance d'un pas régulier même quand l'écran saute une image.
- **Cinématiques** : les personnages sont déjà en train de vivre quand la scène s'ouvre, et celui qui parle se tourne vers la bonne personne (228 répliques corrigées). Par exemple, quand Maren se présente, elle serre la main de ton personnage et non celle de Tomas, qui travaille déjà avec elle.
- **Voix** : la fin de 232 répliques s'éteint maintenant en douceur au lieu de s'arrêter net.
- **Dehors** : 70 % de points clairs en moins dans l'air.
- **Téléphone** : la 3D s'affiche, l'écran se met en paysage et le jeu prend exactement la taille de l'écran, sans défilement. Le plein écran demande de toucher l'écran une fois : c'est une règle des navigateurs. Le bouton « Installer le jeu » permet ensuite de l'ouvrir directement en plein écran.
- **Un souci d'affichage sur un appareil ?** Ouvre `jeu.html?essai=1` : la page affiche ce que la carte graphique accepte ou refuse.

## Version 20 (fluidité, corps, mouvements, souris)

L'histoire, les questions, les corrigés et les musiques n'ont pas changé.

- **En ligne** : le site complet est aussi à l'adresse https://macroatlas-test.github.io (cours et jeu). Il s'ouvre sur ordinateur, tablette et téléphone, sans rien installer.
- **Téléphone et tablette** : pouce gauche pour marcher (à fond, tu cours), pouce droit pour tourner la vue, deux doigts pour rapprocher ou éloigner, boutons Sauter et Planche dans le coin droit. Les écrans du jeu ont une mise en page pour téléphone couché, une pour téléphone debout et une pour tablette. En entrant, le jeu passe en plein écran couché (réglage « Plein écran couché dès l'entrée »).
- **iPhone** : Safari n'autorise pas le plein écran. Ouvre l'adresse en ligne, touche Partager, puis « Sur l'écran d'accueil » : le jeu s'ouvre alors sans la barre d'adresse.
- **Fluidité** : le jeu tournait à moins de 2 images par seconde dans les rues, même avec une très bonne carte graphique. La cause (les poussières et les feuilles en suspension) est supprimée. Mesuré sur une RTX 4090 portable : de 108 à 139 images par seconde dans les dix villes, en qualité ultra. Les changements de plan des cinématiques ne bloquent plus l'image.
- **Tous les appareils** : la qualité se règle seule selon l'appareil, et baisse aussi quand le jeu devient très lent. Nouveau réglage **« Très léger »** pour les vieux ordinateurs.
- **Souris** : dans la ville, clique une fois puis bouge la souris pour tourner la caméra (Échap rend le curseur). On peut aussi glisser avec un bouton appuyé, ou faire défiler à deux doigts sur un pavé tactile. Réglage « Caméra à la souris ».
- **Bouton retour** (souris, clavier, téléphone) : il recule dans le jeu. À l'écran titre, il faut le demander deux fois pour revenir au cours.
- **Corps et vêtements** : bras redessinés, vêtements lisses et ajustés, un noir vraiment noir.
- **Objets en main** : l'objet est tourné vers celui qui le tient, les doigts se ferment dessus et le regard le suit.
- **Mouvements** : départs et arrêts progressifs, gestes plus doux, dialogues calmes (celui qui écoute reste presque immobile).
- **Pluie** : les sols et les tables à l'intérieur des bâtiments restent secs.
- **Carte** : bouton **« Toute l'île »** (ou molette) pour voir la carte entière, avec le nom des dix villes. Clique sur une ville pour t'en approcher.
- **Portes** : plus de morceau de façade visible dans l'ouverture.
- **Voitures** : celles qui roulent ne touchent plus celles garées au bord des routes.
- **Saut** : un bruit de saut, et plus de bruits de pas en l'air.
- **Voix** : une réplique n'est plus interrompue si sa voix a démarré en retard, et les fins trop sèches sont adoucies. Les 513 répliques dont la fin était coupée ont été rejouées en entier, avec les mêmes voix et les mêmes textes.

## Version 19 (le jeu entièrement redessiné)

L'histoire, les questions, les corrigés, les voix et les musiques n'ont pas changé. Tout le reste a été refait.

- **Ouverture** : si une page est ouverte depuis l'intérieur du ZIP, un message explique quoi faire (décompresser d'abord). Les voix sont regroupées en 46 fichiers au lieu de 2 731 : la décompression est beaucoup plus rapide.
- **Personnages en style anime** : les 108 personnages, le créateur et les portraits sont nouveaux (visages, yeux, 18 coiffures, barbes, vêtements dessinés, silhouettes, âges). Les vêtements se superposent sans se traverser, les cheveux, écharpes, manteaux et jupes bougent avec le vent et les gestes. Toutes les options de personnalisation sont gardées.
- **Mouvements** : la marche, la course, les attentes et les gestes viennent de vraies captures de mouvement. Chaque articulation a des limites réalistes, et les mains ne traversent plus le corps.
- **Le monde** : une île de 3,5 km de côté, avec montagnes enneigées, collines, lagon, rivières, cascades, 40 000 arbres, champs, hameaux et 38 lieux à découvrir entre les villes. Les dix villes ont chacune leur architecture, leurs matières, leur heure et leur lumière.
- **Lumière et ciel** : nuages en volume, mer de nuages, rayons du soleil, pluie, sol mouillé, reflets, brume colorée.
- **58 intérieurs** refaits un par un : murs, plafonds, fenêtres, meubles, lampes, objets.
- **Voitures, mobilier, animaux et objets** nouveaux ; plus aucun phare ne dépasse d'une voiture.
- **Tout réagit** : s'asseoir partout, allumer, ouvrir, lire, sonner, caresser les animaux, pousser des caisses et des ballons, regarder dans les longues-vues, trouver 43 cachettes.
- **Cinématiques** : la caméra suit ce qui se passe (quelqu'un entre, sort, montre un objet), elle respecte la place des personnages d'un plan à l'autre, et les changements d'image sont tous refaits.
- **Écran noir en hoverboard** : corrigé.
- **Interface** redessinée : dialogues, menus, carte, missions, créateur, écrans de chargement, icônes.
- **Fluidité** : la qualité se règle toute seule selon la carte graphique, puis en jouant. Pour voir les images par seconde : ouvrir `jeu.html?mesure=1`.

Changer la qualité dans les réglages recharge le jeu ; la partie reprend au même endroit. On peut aussi la choisir dans la barre d’adresse : `jeu.html?q=1` (léger) à `jeu.html?q=4` (le plus beau).

## Version 18.1

- **Le jeu est prêt pour les voix.** Il sait lire celles que fabrique le « Kit voix » (dossier `audio/voice`, liste dans `game/data/voices.js`). Tant que rien n'est installé, rien ne change.
- Une fois les voix installées, la bouche suit le vrai son, la musique s'efface doucement, et le silence entre deux répliques dépend de la scène (une riposte fuse, un aveu se fait attendre). Un réglage « Voix des personnages » apparaît.
- Trois répliques qui disaient toujours « Sora » utilisent maintenant le prénom choisi par le joueur.

## Nouveautés de la version 18 (le jeu)

- **Regarder autour de soi à la souris** fonctionne de nouveau partout dans la ville (glisser avec la souris) : l'affichage ne bloque plus les mouvements.
- **Musique dès l'entrée** : quand on ouvre le jeu depuis le site, elle commence tout de suite. Si le navigateur l'interdit (jeu ouvert directement), un écran « Entrer dans le jeu » s'affiche, et la musique part au moment où l'on entre.
- **Tous les bruitages sont refaits avec de vrais enregistrements** (pas, portes, papier, vaisselle, voitures, pluie, mer, oiseaux, foule…). Les voitures et le hoverboard sont doux et graves. Les pas changent selon le sol, et l'ambiance selon la ville, l'heure et la météo. Les sources sont citées en bas de cette page.
- **Dialogues réécrits plus simplement** : les 146 cinématiques et les conversations avec les habitants (phrases courtes, une idée à la fois, le contexte dès la première réplique). L'histoire, les choix, les questions, les chiffres et les corrections n'ont pas changé.
- **Cinématiques** :
  - les personnages vont vraiment chercher un objet (poche, manteau, sac, table, sol), le tiennent, le donnent de la main à la main, le posent ou le rangent ; un livre, une lettre ou un journal est tourné vers celui qui lit ;
  - ils s'assoient et se relèvent d'un mouvement continu, sans traverser le siège ; les manteaux et les jupes suivent les jambes ;
  - pause, retour et avance remettent au bon endroit le texte, la caméra, les personnages, les objets, la météo et la musique ; en pause, tout s'arrête ; une seule bouche bouge : celle de la personne qui parle ;
  - la caméra ne saute plus, ne traverse plus les personnages ni les meubles.
- **Circulation** : les voitures gardent leurs distances, se cèdent le passage aux carrefours, s'arrêtent pour les piétons et ne se traversent plus.
- **Portes** : il ne reste plus de morceaux de mur ni de jour dans l'ouverture, vue du dehors comme du dedans (les 57 portes ont été contrôlées une par une), et l'image ne saute plus au moment de franchir le seuil.
- **Zones de collision du décor** : les tas de gravats, les buissons, les haies et les cyprès arrêtent maintenant là où on les voit ; les branches basses des pins passent au-dessus des têtes.
- **Visages** : les yeux ne disparaissent plus après une cinématique.
- **Bouton « Cours complet »**, en haut à droite pendant les questions : il porte maintenant son nom, une bulle le montre à la première question, et il est proposé après une erreur. Il ouvre les notions utiles à la question, et tout le reste du cours par une liste.

## Nouveautés de la version 17

### Le cours

- **Comparaison complète avec le PDF officiel du cours** (376 diapositives, chapitres 1 à 10), notion par notion. Ce qui manquait a été ajouté au même format que le reste (une phrase simple, une image de la vie courante, les formules lues en français, un exemple chiffré, les graphiques).
- **Nouveau chapitre 10 : dynamique et soutenabilité de la dette publique** (4 sections, 12 points) : contrainte budgétaire, effet boule de neige, solde primaire qui stabilise la dette, la France de 2000 à 2025, taux d'intérêt contre croissance, règles budgétaires.
- **Autres ajouts** : 2.3.5 à 2.3.8 et 2.4 (les étapes de la transition démographique, la grande divergence, le rattrapage, la conclusion du chapitre), 9.1.5 à 9.1.9 (anticipations rationnelles, information parfaite et imparfaite), 9.3.4 à 9.3.6 (biais inflationniste et jeu de Barro-Gordon), 9.4 (cible de masse monétaire), et des compléments dans une vingtaine de pages existantes.
- **Point suivant / précédent** : l'ordre a été refait. On passe toujours au point qui suit (ou précède) immédiatement dans le cours, chapitres et sections compris : vérifié sur les 240 pages, dans les deux sens.
- **Entraînement** : 18 QCM et 3 exercices corrigés de plus, 12 nouveaux graphiques interactifs, 20 schémas du cours, 20 symboles dans le lexique.

### Le jeu : Le Pouls des Nations

Le modèle du jeu (monde 3D, villes, missions liées au cours) est gardé ; le scénario est entièrement nouveau et suit le document « Le Pouls des Nations » (version 5.3.1).

- **Dix chapitres, dix villes** : Lumina-Nox, Cendréblé-sur-Fief, Forgédon et Académia, Idéon, Solyra-les-Mines, Chronopolis, Bourselac, Kinetik-Ville, Aetheris-Fédéral et Port-Créance. 56 missions, 384 questions, cinq décisions finales, trois fins et un épilogue.
- **Tout le cours est couvert** : les 230 sections et sous-points du site sont rattachés à au moins une mission.
- **Chaque mission suit six étapes** : la situation, les données, l'objectif, le travail (QCM, calculs, graphiques à manipuler, tri, ordre…), la correction en sept points, puis la conséquence dans l'histoire. Une erreur fréquente reçoit une explication qui lui correspond.
- **Le médaillon** d'Hector flotte à côté de toi à la place d'Iris : il montre l'objectif et l'état du monde (long terme et court terme).
- **Carnet, journal d'enquête, révision, simulateurs** : les fiches du cours se remplissent au fil des missions, les indices se classent (et se reclassent), chaque mission peut être refaite.
- **Une centaine d'habitants à qui parler** : chacun a son histoire, son caractère et ses propres dialogues, avec des réponses au choix. La conversation change selon tes réponses, ce qu'il pense de toi et l'avancement de l'histoire.
- **Ils ont une vraie journée** : ils marchent sur les trottoirs d'un endroit à l'autre, ouvrent les portes, travaillent, s'assoient, bavardent, se tournent vers toi.
- **On entre directement dans les bâtiments** : la porte s'ouvre, on voit l'intérieur à travers, on franchit le seuil. Il n'y a plus d'écran noir.
- **Des voitures roulent** dans les villes (cinq au plus autour de toi). Elles s'arrêtent quand tu es sur la route ; certaines klaxonnent. Toutes les voitures sont maintenant posées sur la chaussée.
- **146 cinématiques animées** : les personnages entrent, marchent, s'assoient, manipulent des objets et font des gestes qui correspondent à ce qu'ils disent ; la caméra change de plan comme dans un film et garde toujours à l'image celui qui parle.
- **Musiques selon la situation** (exploration, tension, réflexion, souvenir, victoire…) et non plus selon le chapitre.
- **Voix** : les répliques s'affichent **sans voix** pour l'instant ; aucune voix robotique n'est utilisée. Le « Kit voix », fourni à part, sert à les fabriquer avec Drama 3 puis à les installer ici.
- **Sauvegardes** : six parties, plus un export et un import dans un fichier. Les anciennes parties de « Macroverse » ne peuvent pas continuer dans la nouvelle histoire (elles ne sont pas effacées du navigateur).

## Le jeu en bref

| Action | Clavier et souris | Téléphone |
| --- | --- | --- |
| Marcher | ZQSD, WASD ou flèches (Maj : courir) | joystick, ou toucher le sol |
| Regarder autour | glisser avec la souris | glisser |
| Parler, examiner | `E`, ou cliquer sur la personne | bouton d'action |
| Hoverboard | `V` | bouton rond, en bas à droite |
| Carte du monde | `M` | bouton « Carte », en haut |
| Consulter le médaillon | `I` | toucher le médaillon |
| Carnet, journal, pause | `C`, `J`, `P` | boutons en haut |
| Être conduit au but | bouton « Me guider » | bouton « Me guider » |

- **Bac à sable** (écran titre) : toutes les villes et toutes les missions sont ouvertes, dans une partie séparée.
- **Graphismes** : automatique, ou choisis dans les réglages (jusqu'au mode sans 3D). La finesse s'ajuste toute seule si l'appareil a du mal.
- Les exemples chiffrés des missions sont **fictifs** et choisis pour être faciles à calculer ; quand un chiffre est réel (la France en 2025, par exemple), c'est indiqué.

## Versions 9 à 16 du jeu

L'ancien jeu « Macroverse » (neuf régions, The Zero Council) est remplacé par « Le Pouls des Nations » depuis la version 17.

## Nouveautés de la version 8.1 (animations)

- **Changement de page** : la nouvelle page arrive en fondu, avec un léger glissement vers le haut.
- **Défilement** : les cartes (formules, schémas, graphiques, sections du sommaire, QCM, fiches du lexique) apparaissent une à une quand tu les atteins.
- **Surligneur** : l'idée clé se surligne au moment où tu l'atteins, et le point où tu te trouves se surligne dans le sommaire.
- **Menu** : les chapitres et les sections s'ouvrent et se ferment en glissant (sans redessiner tout le menu) ; le tiroir du téléphone glisse plus souplement.
- **Démonstrations, corrigés, loupe des schémas, cartes de révision** : le contenu s'ouvre en glissant ; la loupe s'ouvre et se ferme en fondu.
- **Entraînement** : la bonne réponse « pulse », la mauvaise tremble légèrement, puis l'explication glisse sous la question ; changer d'onglet se fait en fondu.
- **Mode sombre** : passage en fondu enchaîné (navigateurs récents).
- **Optimisation** : seules l'opacité et la position sont animées (travail fait par la carte graphique) ; un seul observateur pour tout le site ; les très grands blocs ne sont pas animés ; mesuré sans saccade supplémentaire sur un téléphone simulé 4 fois plus lent. Si ton appareil est réglé sur « réduire les animations », tout reste immobile.

## Nouveautés de la version 8 (nouvelle interface)

- **Nouvelle mise en page, inspirée d'un cours imprimé et annoté** : papier blanc, encre bleu-noir, bleu stylo pour la structure (numéros de chapitres et de points, liens), surligneur jaune pour l'idée clé et pour l'endroit où tu te trouves dans le sommaire, rouge pour « À ne pas confondre ».
- **Deux polices embarquées** (fonctionnent sans internet) : Literata pour lire le cours, Atkinson Hyperlegible (conçue pour être lisible) pour les menus, boutons et graphiques. Licences dans `fonts/`.
- **Accueil** : une page de garde et un vrai sommaire, en deux parties (long terme, court terme), puis les outils d'étude.
- **En-têtes de chapitre** : le titre, puis une phrase qui compte les points, formules, graphiques et schémas. L'ancien paragraphe d'introduction, qui répétait le texte de la page, est retiré.
- **Pages de points** : le numéro (3.1.4) est écrit en grand dans la marge ; plus d'icônes décoratives, plus de dégradés ni d'ombres ; les formules sont encadrées comme sur une feuille de formules.
- Le mode sombre, la barre latérale réductible et le menu mobile (y compris en mode paysage) fonctionnent comme avant.

## Nouveautés de la version 7 (explications très simples + mobile)

- **Toutes les explications du cours (209 entrées) ont été réécrites en langage très simple**, sans retirer d'information : chaque formule, chaque chiffre, chaque terme en gras, chaque schéma et chaque graphique de la version 6 est toujours là (vérifié par un programme qui compare l'ancienne et la nouvelle version, point par point).
- Chaque point commence par **« En une phrase »**, puis avance par petits blocs avec des sous-titres, des listes d'étapes numérotées, une **idée clé** encadrée (★) et souvent une **image de la vie courante** (encadré « Imagine… »).
- Chaque formule a une nouvelle ligne **« Comment la lire »** (la formule dite en mots), avant « En clair ».
- Les **79 graphiques interactifs** ont une description simple : l'idée en une phrase, puis les détails un par un.
- Les **83 explications de QCM** ont été réécrites de la même façon (l'idée, puis les étapes, puis les pièges).
- **Mobile** : textes plus grands et plus espacés, cartes aérées, tableaux lisibles ; les longues formules se coupent automatiquement sur plusieurs lignes pour tenir dans l'écran (sinon elles se réduisent légèrement ou défilent avec l'indication « ← fais glisser → ») ; curseurs des graphiques plus faciles à attraper au doigt.

- **Menu latéral** : chapitres et outils d'étude sont dans une seule liste qui défile (même sur téléphone en mode paysage). Les outils (Entraînement type examen, Laboratoire de graphiques, Lexique, Cartes de révision) sont affichés comme les chapitres, juste en dessous, dans des cartes vertes pour bien les distinguer. Le bloc « Progression » a été retiré du menu.

## Contenu (version 17)

- **10 chapitres, 240 pages** (chapitres, sections, sous-points), dont **189 sous-points numérotés**.
- **231 formules** : chacune avec (1) la formule, (2) « Comment la lire » et « En clair » (l'intuition), (3) « Que veut dire chaque lettre ? », (4) « Si une variable exogène change, que se passe-t-il ? » et (5) un exemple chiffré.
- **28 démonstrations** pas à pas (une ligne = une étape).
- **148 schémas du cours** (les graphiques du PDF, agrandissables au clic), avec une lecture simple.
- **91 graphiques interactifs** à **axes fixes** : les axes ne bougent jamais, seuls les courbes et les points se déplacent. Le **Laboratoire** les regroupe par chapitre.
- Rubrique « À retenir » pour chaque point, exemples concrets, mises en garde « À ne pas confondre ».
- **Lexique** de 454 notations, généré à partir des formules du cours (mêmes notations que le PDF).
- Recherche, mode sombre, révision par cartes, suivi des points maîtrisés.
- **Entraînement type examen** (page `#entrainement`) :
  - **101 QCM** au format des examens AEM (« laquelle est VRAIE / FAUSSE », 4 propositions), classés par chapitre et par difficulté, avec correction immédiate, explication et liens vers les points du cours ;
  - **34 exercices et questions de cours** avec **corrigé question par question**, barème et **graphiques interactifs** intégrés au corrigé ;
  - **simulation d'examen** : 8 QCM au barème réel (+5 / −1 / 0), ou examen blanc (QCM + un exercice de long terme + un exercice de court terme) ;
  - résultats enregistrés uniquement dans le navigateur (bouton de réinitialisation en bas de page).

## Organisation des fichiers

- `index.html` : structure et chargement des scripts.
- `style.css` : mise en page, thèmes clair/sombre, mobile.
- `fonts.css` et `fonts/` : polices embarquées (Literata, Atkinson Hyperlegible) et leurs licences SIL OFL.
- `script.js` : navigation, mise en forme du texte et des formules, lexique, révisions.
- `exam.js` : page « Entraînement type examen » ; `data/exam-bank.js` : la banque de questions (QCM et exercices avec corrigés).
- `motion.js` : les animations de transition (v8.1).
- `graphs.js` : moteur de graphiques (axes fixes, curseurs, animation, info-bulles).
- `graphs-ch12.js`, `graphs-ch3.js`, `graphs-ch45.js`, `graphs-ch67.js`, `graphs-ch89.js`, `graphs-ch10.js` : définitions des graphiques par chapitre ; `graphs-easy.js` : leurs descriptions en langage simple.
- `data/chapter-1.js` … `data/chapter-10.js` : contenu du cours ; `data/glossary.js` : lexique.
- `img/` : schémas extraits du PDF.
- `jeu.html` et `game/` : le jeu.
  - `game/data/ch00.js` … `ch10.js` : le scénario, les cinématiques et les missions, écrits dans un petit langage texte lisible ; `gens-*.js` : les habitants de chaque ville et leurs dialogues ; `lieux.js`, `music.js` : objets à examiner et choix des musiques.
  - `eco.js` : tous les calculs économiques (avec leurs tests) ; `core.js` : sauvegardes et progression ; `recit.js` : lecture du langage texte ; `mission.js`, `carnet.js`, `menus.js`, `app.js` : écrans ; `plot.js` : graphiques ; `audio.js` : musiques et bruitages.
  - `avatar.js`, `gestes.js` : les personnages et leurs gestes.
  - `sons.js` : les bruitages (enregistrements réels, dans un seul fichier pour marcher sans internet).
  - `game/monde/` : le monde ouvert (`carte.js`, `villes.js`, `campagne.js`, `batir.js`, `decor.js`, `interieurs.js`, `pieces1.js`, `pieces2.js`, `ajouts.js`…), les habitants (`habitants.js`), les voitures (`voitures.js`), la mise en scène (`scene.js`), les sièges (`assise.js`, `sieges.js`) et le moteur (`monde.js`, `moteur.js`).
- `audio/` : les musiques.

## À savoir (honnêteté sur les graphiques)

- Les **schémas du cours** (images) reproduisent le PDF. Les **graphiques interactifs** sont des simulations pédagogiques : leurs valeurs numériques sont **illustratives** (pas des données historiques). Ils servent à voir le **sens** des effets.
- Le modèle de Malthus, par exemple, utilise des fonctions simples choisies pour que les courbes aient la forme du cours (naissances croissantes et décès décroissants en fonction du revenu).
- Dans le chapitre 5, la fonction de dommage s'écrit dans le PDF D = 1/(θ₁ T^θ₂) ; la simulation utilise D = 1/(1 + θ₁ T²) (valeur 1 sans réchauffement), forme standard de Nordhaus — remarque indiquée dans le texte du chapitre.
- Quelques compléments pédagogiques ne figurent pas tels quels dans le PDF : le ratio de sacrifice sous la forme SR = 1/λ dans le modèle linéaire, les versions linéaires d'OA-DA et d'IS-LM utilisées pour dessiner les courbes.
- **Quelques diapositives contiennent de petites coquilles.** Le site et le jeu les signalent et utilisent la version corrigée. **À faire confirmer par l'enseignant avant l'examen** : la fonction de dommage climatique sans le « 1 + » (chapitre 5), le signe de la condition sur les capitaux internationaux (D4, p. 33, contredite par la page suivante), le rendement « espéré » au lieu de « promis » (D7, p. 15), Δi/Δi au lieu de Δi/ΔZ et un titre « masse monétaire » (D7, p. 29 et 33), l'écart de production du point 8.3.3. La liste complète suivie par le jeu est au § 19 du document du scénario.

- **Entraînement type examen** : les questions sont **originales** (aucune question d'annale ou de série n'est recopiée) ; elles reprennent la forme, la démarche attendue et le niveau des annales (surtout AEM Hiver 2023, 2025 et 2026) et des séries d'exercices. Les corrigés ont été rédigés puis **recalculés par programme** pour les valeurs numériques, mais ils ne sont pas des corrigés officiels : compare toujours avec le cours. Quelques exercices utilisent des extensions simples du cours, signalées dans leur énoncé (par exemple une règle de taux qui réagit aussi à l'écart de production, ou le paramètre B du modèle de Lucas).

## Adapter le contenu

Les données sont dans `data/chapter-N.js` (champs `id`, `title`, `type`, `explanation` (avec `####` sous-titre, `>` encadré « Imagine », `!>` idée clé), `example`, `warning`, `steps`, `formulas`, `proofs`, `figs`, `graphs`, `remember`). La banque de questions est dans `data/exam-bank.js` (`window.EXAM_BANK = {qcm:[…], open:[…]}`). Les graphiques sont des objets `GraphLab.register({...})` dans les fichiers `graphs-*.js`.


## Crédits des bruitages

Les bruitages sont des extraits courts d'enregistrements réels, coupés, filtrés et mis au même niveau. Les noms après les deux-points sont ceux des sons du jeu.

**Enregistrements de Freesound** (sélection ESC-50 de K. J. Piczak) :

- AdamWayneGistarb « Dirt & Rocks Footsteps SFX #3.wav » (n° 243025) — CC-BY : pasTerre
- aesqe « train_passing_by_fast.wav » (n° 138212) — CC-BY : train
- dobroide « 20100803.surf.seagulls.wav » (n° 102852) — CC-BY : mouette
- kellieskitchen « Small Clap » (n° 209989) — CC-BY : applaudit
- klankbeeld « audience clapping 06 130525_13.wav » (n° 189832) — CC-BY : applaudit
- soundmary « footsteps in long grass.mp3 » (n° 194979) — CC-BY : pasHerbe
- TheSoundcatcher « Wind in small Forrest_01.wav » (n° 136608) — CC-BY : air
- Toby_Crane « Tick Tock Clock - Close Mic.wav » (n° 181035) — CC-BY : tic, tac
- BigKahuna360 « Typing Laptop Keyboard 1.wav » (n° 155570) — CC0 : clavier
- genel « honk2.mp3 » (n° 178402) — CC0 : honk1
- guitarguy1985 « civildefense.wav » (n° 54084) — CC0 : alarme
- JarredGibb « Church Clock Strikes 12.wav » (n° 219044) — CC0 : cloche
- jpkweli « Car Engine Idling.wav » (n° 154758) — CC0 : moteur
- lovretta « Renault 19 underhood acceleration » (n° 141240) — CC0 : moteur de ta voiture (en marche)
- ReadeOnly « engine_idle_loop.wav » (n° 186935) — CC0 : moteur de ta voiture (ralenti)
- krissyeliot « car-horn.wav » (n° 125520) — CC0 : honk0, honk2
- MentalSanityOff « 01-21 Footsteps, sneakers on gravel and leaves.wav » (n° 218304) — CC0 : pasTerre
- mlsulli « Footsteps_Carpet.wav » (n° 234855) — CC0 : pasMou, pasHerbe
- Mydo1 « footsteps on wood » (n° 198962) — CC0 : pasBois
- scottc6115 « drinking from a cup (sipping) » (n° 204202) — CC0 : gorgee

**Autres banques** :

- 100 CC0 SFX (rubberduck) : porteFerme, tasse, casse, bande, ecran
- 100 CC0 SFX 2 (rubberduck) : coulisse, roule
- 100 CC0 wood & metal (rubberduck) : tiroir, pose, chute, effondre, marteau, maillet
- 75 CC0 breaking (rubberduck) : casse, effondre
- Android Open Source Project (Apache 2.0) : telephone
- BB Retail Therapy (CC0) : papier, assoit, effondre, planche, plancheFin
- Birds – kvgarlic (CC0) : oiseaux
- City – gezortenplotz (CC BY) : ville
- Coffee shop (domaine public, SoundBible) : foule
- Kenney RPG Audio (CC0) : pasPave, porte, porteFerme, livre, livreFerme, tissu, assoit, pose, tampon, pieces, montre
- Rain – alex36917 (CC BY) : pluie
- Seagulls – Moodist (Pixabay / CC0) : mouette
- Summer night – Lisa Redfern (domaine public) : nuit
- VSCO 2 Community Edition (CC0) : corne, ok, ko, indice, quete, niveau, montre
- Waves – Luftrum (CC BY) : mer
- Wind – felix.blume (CC0) : vent
- bb Books, Paper, Writing (CC0) : papier, ecrit, tampon, indice
- bb Chairmat (CC0) : coulisse, tiroir, planche
- bb Fans and Drones (CC0) : ecran, hover
- bb Organic Wooshes (CC0) : souffle
- bb Record Fuzzies (CC0) : bande
- bb Smol Mechanisms (CC0) : clic

## Crédits des images, modèles 3D et mouvements

Tous les éléments extérieurs du jeu sont libres (domaine public CC0, licence MIT ou CC-BY). La liste complète, avec les auteurs et les licences, est dans **`CREDITS.md`**.
