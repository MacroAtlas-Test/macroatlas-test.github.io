/* LE POULS DES NATIONS · Terra Oeconomica — les petits textes des objets (MVI.T) : journaux, ardoises, portes, vitrines, socles, écrans, longues-vues…
   Une phrase ou deux, justes, en français simple, en lien avec le lieu ou le cours. Aucun indice de mission ici : on peut tout lire ou ne rien lire.
   Une entrée est un texte ou une liste ; MVI.dit(o, cle, ville) choisit toujours le même pour un même objet, puis passe au suivant si on insiste. */
(() => {
  'use strict';
  const MVI = window.MVI; if (!MVI) return; const T = MVI.T = {};

  /* ---------- journaux du kiosque : une page par ville ---------- */
  T.une = {
    lumina: ['La production de la région augmente de 2 % cette année. À ce rythme, elle double en 35 ans.', 'Le PIB compte le pain vendu, pas le repas préparé à la maison. Les statisticiens le rappellent.', 'Lumina vit mieux que Nox. L’écart s’est creusé lentement, un petit pourcentage après l’autre.'],
    cendre: ['Bonne récolte, beaucoup de naissances : dans vingt ans, il n’y aura pas plus de pain par personne.', 'Toujours la même surface de terre, toujours plus de bras : chaque bras de plus rapporte un peu moins.', 'Un moulin mieux réglé donne plus de farine sans une parcelle de plus.'],
    forge: ['Une dixième machine aide moins que la première : la Forge découvre les rendements décroissants.', 'Épargner plus élève le niveau de vie de demain, mais ne fait pas croître la ville plus vite pour toujours.', 'Académia : une année d’études de plus, c’est aussi un investissement.'],
    ideon: ['Une recette peut servir à mille personnes en même temps. Une marmite, non.', 'Brevet accordé pour vingt ans. Ensuite, l’invention sera à tout le monde.', 'Plus de chercheurs, plus d’idées ; mais les idées faciles ont déjà été trouvées.'],
    solyra: ['La taxe carbone augmente un peu chaque année, pour laisser le temps de changer.', 'Un sol épuisé met des dizaines d’années à redevenir fertile.', 'Le gaz émis aujourd’hui réchauffera encore l’air des petits-enfants.'],
    chrono: ['La ville produit plus que d’habitude : les machines chauffent, les prix commencent à bouger.', 'Deux mois calmes ne font pas une récession. Les experts attendent d’autres chiffres.', 'Après la fête, le creux : l’activité revient toujours vers sa tendance.'],
    bourse: ['La banque centrale baisse son taux : emprunter coûte moins cher, les projets sortent des tiroirs.', 'Quand les taux montent, le prix des obligations déjà émises baisse.', 'Tout le monde veut garder du liquide : le taux d’intérêt monte.'],
    kinetik: ['Moins de chômeurs, plus d’annonces : pour embaucher, il faut mieux payer.', 'Une personne qui ne cherche plus d’emploi n’est pas comptée comme chômeuse.', 'Les salaires se négocient une fois par an ; les prix, eux, n’attendent pas.'],
    aetheris: ['La banque centrale promet 2 % d’inflation. Si chacun la croit, le travail est à moitié fait.', 'Quand tout le monde attend une hausse des prix, elle a déjà commencé.', 'Le pétrole flambe : les prix montent et la production ralentit en même temps.'],
    port: ['La dette se compare au revenu du pays : c’est son poids qui compte, pas seulement son montant.', 'Quand le taux d’intérêt dépasse la croissance, la dette peut faire boule de neige.', 'Un nouvel emprunt pour rembourser l’ancien : le port a déjà vu ce bateau passer.'],
    '': ['Nouvelles des dix régions : ici, on compte en années ; là-bas, en trimestres.', 'Le train direct relie toujours les dix villes. Départ à chaque gare.']
  };
  /* ---------- ardoises de café et de marché ---------- */
  T.ardoise = {
    lumina: ['Plat du jour : 6 écus. Servi chaud, compté dans le PIB.', 'Tarte aux pommes : 3 écus. Celle de grand-mère est meilleure, mais elle n’est pas dans les comptes.'],
    cendre: ['Soupe, pain, fromage : 3 écus. Le blé a été bon cette année.', 'Pain de la vallée : 1 écu. Une miche par famille, les familles sont grandes.'],
    forge: ['Première assiette : quel délice. Deuxième : bonne. Troisième : à vos risques. 4 écus chacune.', 'Soupe du forgeron : 4 écus. Elle entretient la machine humaine.'],
    ideon: ['Recette maison, jamais brevetée. Copiez-la : il en restera toujours autant.', 'Café des chercheurs : 2 écus. Une idée offerte pour deux tasses.'],
    solyra: ['Légumes du village : 5 écus. Peu de route, peu de fumée.', 'Bouteille consignée : 1 écu rendu au retour.'],
    chrono: ['Menu du midi : 9 écus. Écrit à la craie : ici, les prix changent vite.', 'Café debout 2 écus, café assis 3 écus. Le temps se paie.'],
    bourse: ['Le café suit le cours du jour : 3 écus et 10 centimes.', 'On ne fait pas crédit. Les taux sont trop hauts, dit le patron.'],
    kinetik: ['Plat du travailleur : 6 écus. On cherche aussi un cuisinier.', 'Formule rapide : 5 écus. Service en dix minutes, pause comprise.'],
    aetheris: ['Café : 3 écus. Prix garanti jusqu’à la fin du mois, promis.', 'Changer cette ardoise coûte du temps : on ne le fait que si ça en vaut la peine.'],
    port: ['Poisson du matin : 7 écus. Celui d’hier : 4.', 'La maison ne fait plus crédit. Le tableau des ardoises est plein.'],
    '': ['Soupe du jour : 4 écus.', 'Pain, fromage, pomme : 3 écus.']
  };
  /* ---------- on frappe à une porte ---------- */
  T.porte = {
    '': ['Personne. On entend seulement une horloge.', '« Une minute, j’ai les mains dans la farine ! » La minute passe. Rien.', '« Merci, on n’a besoin de rien ! »', 'Un chien aboie, puis se rendort.', '« Ce n’est pas ici, c’est la porte d’à côté. » À côté, on dit la même chose.', 'Une chaise racle le sol, puis plus un bruit. Quelqu’un écoute aussi.', '« Revenez dimanche, on sera là ! »'],
    lumina: ['« Si c’est pour le recensement, on a déjà répondu ! »', '« Ma fille travaille à Nox, mon fils ici. Devinez qui paie le téléphone. »'],
    cendre: ['« On est neuf à table, il n’y a plus de chaise ! »', '« Les hommes sont au champ, et le champ est loin. »'],
    forge: ['« Je dors, je suis de l’équipe de nuit ! »', '« Mon aîné est à Académia. On se serre la ceinture, mais il apprend. »'],
    ideon: ['« Silence, s’il vous plaît : j’ai presque une idée ! »', '« C’est ouvert ! Non, attendez, c’est un prototype de porte. »'],
    solyra: ['« Entrez par le jardin, je replante. »', '« Fermez bien, on garde la fraîcheur. »'],
    chrono: ['« Pas le temps ! »', '« Vous avez trois minutes d’avance. Repassez dans trois minutes. »'],
    bourse: ['« Achetez ! Non… vendez ! » C’était pour le téléphone.', '« On ne signe rien sur le pas de la porte. »'],
    kinetik: ['« Vous venez pour l’annonce ? Elle est pourvue depuis ce matin. »', '« Je cherche du travail, pas des visiteurs ! »'],
    aetheris: ['« Je vous attendais. » Elle disait déjà cela hier, à quelqu’un d’autre.', '« Tout ira bien l’an prochain. C’est écrit dans le journal. »'],
    port: ['« Si c’est pour la dette, je paie vendredi ! »', '« Glissez la facture sous la porte, comme les autres. »']
  };
  /* ---------- vitrines, par mot du nom de la boutique ---------- */
  T.vitrine = [
    [/boulang|pain/i, ['Les miches sortent du four. L’odeur, elle, est gratuite.', 'Farine, four, bras : trois facteurs de production, et une bonne tarte.']],
    [/caf|thé/i, ['Une carafe, trois tasses, un habitué qui lit le journal depuis une heure.', 'Le prix du café n’a pas bougé depuis un an. Celui du sucre, si.']],
    [/librair|papet/i, ['Un livre se lit seul, mais ses idées peuvent servir à tout le monde.', 'Des cahiers, de l’encre, et un vieux manuel d’économie, à moitié prix.']],
    [/fleur/i, ['Tulipes à 2 écus. Autrefois, un bulbe a coûté le prix d’une maison, puis plus rien.']],
    [/pharma|savon/i, ['Des flacons bien rangés, et une affiche : « Vivre plus longtemps, c’est aussi du développement. »']],
    [/coiff/i, ['Une coupe prend le même temps qu’il y a cent ans. Son prix, lui, a grandi avec les salaires.']],
    [/fromag|épic|fruit|huile|olive|glac/i, ['Tout vient d’ici ou presque : ce qui vient de loin coûte un peu plus.', 'Deux étiquettes corrigées ce matin : les prix ne bougent pas tous en même temps.']],
    [/galer|bijou/i, ['Rare, donc cher ; utile, on en discute.']], [/optic/i, ['Des lunettes de toutes les tailles. Pour voir loin, il faut aussi un modèle.']],
    [/répar|serrur|ferraill/i, ['Réparer compte peu dans le PIB. Pourtant, rien n’est jeté.', 'Une montre, un moulin à café, un grille-pain : ils attendent leur deuxième vie.']],
    [/friper|tissu|tapis/i, ['Un manteau qui a déjà servi : vendu deux fois, produit une seule.', 'Des étoffes pliées par couleur, comme un nuancier.']], [/tabac|bazar|souk/i, ['Un peu de tout, et le prix se discute.']], [/laver/i, ['Huit machines qui tournent. Un seul panier attend encore son propriétaire.']],
    [/poisson/i, ['La pêche du matin sur de la glace. Ce soir, elle vaudra moitié moins.']], [/cord|voil/i, ['Cordes, poulies, toile : de quoi réparer un bateau, pas une dette.']], [/lampe/i, ['Des dizaines de lampes allumées. La facture doit être belle.']],
    [/banq|chang|bours/i, ['Un tableau des taux. La troisième décimale change pendant qu’on regarde.']], [/journ|press/i, ['Les titres du jour, encore humides d’encre.']],
    [/./, ['Quelqu’un arrange la vitrine et fait un petit signe.', 'Ton reflet, la rue derrière toi, et trois objets bien éclairés.', 'Fermé pour inventaire : on compte les stocks avant de produire plus.']]
  ];
  /* ---------- socles, statues, monuments ---------- */
  T.statue = {
    lumina: ['« À celles et ceux qui ont compté avant nous. » Le registre de pierre est ouvert à l’année 1.'], cendre: ['« Au semeur inconnu, qui gardait un grain sur cinq. »'], forge: ['« Aux premières machines, et aux mains qui les ont faites. »'], ideon: ['« À la première copie, sans qui l’original serait oublié. »'],
    solyra: ['« Aux arbres plantés par des gens qui ne se sont jamais assis à leur ombre. »'], chrono: ['« À l’heure juste. » Quelqu’un a corrigé l’horloge du socle au crayon.'], bourse: ['« À la confiance, monnaie de toutes les monnaies. »'], kinetik: ['« À la première journée de huit heures. »'], aetheris: ['« À la parole tenue. »'], port: ['« Aux navires revenus, et à ceux que l’on attend encore. »'],
    '': ['« Passant, prends ton temps : c’est le seul bien qui ne se rend pas. »', 'Les lettres sont usées. On lit encore : « …et leurs enfants après eux. »']
  };
  T.obelisque = ['Une ligne gravée par génération. Les dernières sont plus serrées : les choses vont plus vite.'];
  T.globe = ['Le globe tourne sous la main. Toutes les frontières sont en relief, sauf celles d’ici.', 'Un petit clou brillant marque Lumina ; un autre, presque effacé, marque Nox.'];
  T.balance = ['Les deux plateaux reviennent à l’équilibre. Il suffit de peu pour les faire pencher.', 'D’un côté ce que l’on offre, de l’autre ce que l’on demande.'];
  /* ---------- écrans et bornes ---------- */
  T.ecran = {
    lumina: ['Production de la région : la courbe monte, avec de petites marches. De loin, on ne voit plus les marches.'], bourse: ['Des taux, des cours, des flèches. Une seule question compte : à quel prix prête-t-on demain ?', 'Indice du jour : en hausse. Personne n’est d’accord sur la raison.'], chrono: ['Activité de la ville : au-dessus de la tendance ce trimestre, en dessous le précédent.'], kinetik: ['Offres d’emploi : 412. Personnes qui cherchent : 530. Elles ne cherchent pas toutes le même métier.'], aetheris: ['« Inflation prévue : 2 %. » C’est une prévision, et un peu une promesse.'], port: ['Arrivées, départs, échéances. La colonne des échéances est la plus longue.'], ideon: ['Brevets déposés cette semaine : 14. Idées perdues faute de crayon : inconnu.'], solyra: ['Température moyenne : un peu plus haute que celle des grands-parents.'], '': ['Des chiffres défilent. Le dernier vient de changer.']
  };
  /* ---------- longues-vues et belvédères ---------- */
  T.vue = {
    lumina: 'Lumina brille, Nox reste dans l’ombre. Même colline, même pluie : ce qui les sépare s’est construit année après année.', cendre: 'Des champs jusqu’au bord de la vallée. Plus une parcelle à défricher : la terre ne grandira plus.', forge: 'Les cheminées de Forgédon d’un côté, les toits d’Académia de l’autre : les machines et les savoirs.', ideon: 'Des coupoles, des serres, des lumières tardives. Ici, on produit surtout ce qui ne pèse rien.', solyra: 'Le lagon, les toits clairs, les arbres. Et la ligne d’eau, un peu plus haute sur les pontons qu’autrefois.',
    chrono: 'Toute la ville tourne autour de ses horloges. De loin, les hauts et les bas s’effacent.', bourse: 'Les tours, le lac, les écrans. D’ici, on n’entend pas les ordres qui fusent.', kinetik: 'Des toits d’usine en dents de scie, des grues, des fenêtres allumées : l’équipe du soir arrive.', aetheris: 'La ville haute semble posée sur ce que les gens croient. Tant qu’ils y croient, elle tient.', port: 'Des quais, des grues, des navires chargés de promesses à tenir.', '': 'L’île entière, et au loin la mer de nuages.'
  };
  /* ---------- petites choses ---------- */
  T.fontaine = ['La pièce coule. Une pièce au fond de l’eau ne circule plus : l’économie d’ici vient de ralentir d’un écu.', 'Un vœu, un plouf. Le gardien ramasse tout le lundi, et les pièces repartent faire leur travail.', 'Au fond, une centaine de pièces. Une petite réserve de monnaie qui dort.'];
  T.malle = ['Deux cordes, une étiquette effacée : « Port-Créance, à rembourser ».', 'Vide, sauf une bonne odeur de cèdre et un ticket de train.', 'Des couvertures pliées, un jeu de cartes, une pomme.', 'Un livre de comptes. Dernière ligne : « il nous reste l’essentiel ».'];
  T.poubelle = ['Une boulette de papier, un panier parfait.', 'Le ramassage passe demain. Ce service-là compte bien dans le PIB.', 'Le papier ira au recyclage. Une feuille peut servir plusieurs fois.'];
  T.benne = ['Ça sonne creux : elle est presque vide.', 'Ça sonne plein. Les travaux avancent.'];
  T.citerne = ['Bong. À moitié pleine, d’après le bruit.', 'Bong. Pleine : une réserve pour les mois secs.', 'Bong… presque vide. Il faudra la remplir avant l’hiver.'];
  T.solaire = ['Un coup de chiffon : un panneau propre produit mieux.', 'Pas de carburant à acheter : tout le coût est au début.'];
  T.foyer = ['Les braises reprennent. Quelqu’un a dormi ici cette nuit.', 'Une étincelle monte et s’éteint. Le bois est encore chaud.'];
  T.tente = ['Un sac de couchage roulé, une lampe, une carte des sentiers.', 'Deux tasses, un carnet : « jour 3, on voit presque les dix villes ».'];
  T.puits = ['L’eau est froide et claire. La nappe se remplit lentement : mieux vaut ne pas puiser plus vite qu’elle.', 'Un seau plein. Au fond, on voit un rond de ciel.'];
  T.hydrant = ['L’eau jaillit ! Les enfants du quartier auraient adoré.'];
  T.etal = ['Une pomme, un écu. Bien mûre : demain, elle en vaudra moins.', 'Le marchand fait bonne mesure. « Deux pour le prix d’une, il est tard. »', 'On goûte avant d’acheter, c’est la règle ici.'];
  T.pain = ['Le pain est encore chaud. Le prix du blé a baissé, celui du pain attend un peu.', 'Une miche dorée. Un écu, comme l’an dernier.'];
  T.tapis = ['Mille nœuds par paume : une journée de travail tient dans ce coin de tapis.', 'De la laine, douce et serrée. Le vendeur sourit déjà.'];
  T.feu = ['Bip. Le petit bonhomme va passer au vert.', 'Bip. Tout le monde s’arrête chacun son tour : une règle simple, et ça circule.'];
  T.velo = ['Dring ! Personne ne réclame le vélo.', 'Dring ! La selle est encore tiède.'];
  T.voiture = ['Les clignotants s’affolent, puis plus rien. Sage alarme.', 'La portière est fermée. Sur le siège, une carte de l’île.', 'Encore chaude : elle vient d’arriver.'];
  T.abribus = ['Prochain passage : 6 minutes. Il y a une minute, c’était déjà 6 minutes.', 'La carte des lignes. Chaque ville est à un train des neuf autres.'];
  T.fouille = ['Des pierres taillées à la main, marque par marque. On les payait à la pièce.', 'Sous la poussière, le bord d’une assiette.'];
  T.cabane = ['Un coffre, une corde, une vue sur les arbres.'];
  T.cairn = ['Une pierre de plus. Personne n’a bâti ce cairn, et pourtant tout le monde l’a fait.'];
  T.coffre = ['Une médaille en bois, une bille, une carte dessinée à la main. Tout est remis en place.'];
  T.boite = ['Vide. Le facteur passe le matin.', 'Une carte postale d’Aetheris : « Ici, tout le monde dit que tout ira bien. »', 'Une facture, une publicité, une lettre d’amour. L’enveloppe reste fermée.', 'Le journal d’hier. Les chiffres ont déjà été corrigés.', 'Un paquet de graines commandé à Cendréblé.'];
  T.arrosoir = ['Les tomates boivent. Récolte dans quelques semaines : investir, c’est attendre un peu.', 'La terre devient sombre et sent bon.', 'Dix litres d’eau, trois salades sauvées.'];
  T.cadran = ['L’ombre est entre deux traits. À Chronopolis, même le soleil a l’air pressé.'];
  T.ruche = ['Ça bourdonne. Les abeilles travaillent aussi pour le verger du voisin, sans facture.'];
  T.miel = ['Un pot de miel de lavande. Doux, un peu fumé.'];
  T.fossile = ['Une spirale dans la pierre. Elle a vu passer bien plus que dix générations.'];
  T.livreor = ['« Venu à pied, reparti plus léger. » Tu ajoutes ton nom.', '« On voit loin d’ici. » Quelqu’un a répondu : « Dans l’espace, ou dans le temps ? »'];
  T.echo = ['« Ohé ! » … « Ohé… » … « …hé… » La montagne répond un peu moins fort à chaque fois.'];
  T.contrat = ['« Je reçois la moitié de la récolte, bonne ou mauvaise. » Le risque était partagé, le travail aussi.'];
  T.manche = ['Le vent vient de l’ouest, plutôt régulier. Bon jour pour les éoliennes.'];
  T.ecriteau = ['« Terre commune. Prenez un peu, laissez-en aux autres. »'];
  T.table = ['Dix flèches gravées, dix villes. La plus lointaine se devine dans la brume.'];
  T.meule = ['La pierre a tourné trois cents ans. La farine d’une journée tenait dans deux sacs.'];
  T.montgolfiere = ['La flamme ronfle, la toile se gonfle. Une amarre la retient encore.'];
  T.moulin = ['Les ailes prennent le vent. Mieux réglées, elles moudraient davantage avec le même vent.'];
  T.eolienne = ['Le mât vibre doucement. Quand le vent tombe, une autre prend le relais, plus loin.'];
  T.grue = ['Le treillis résonne. En haut, quelqu’un déplace une poutre comme une allumette.'];
  T.echafaudage = ['Des barres bien serrées. Panneau : « Livraison prévue au printemps », corrigé deux fois.'];
  T.phare = ['La grande lentille renvoie ton visage à l’envers.'];
  T.bateau = ['Le bateau tire sur son amarre et revient.', 'La coque sonne plein : la cale est chargée.', 'Une étiquette sur la bâche : « payé d’avance ».'];
  T.conteneur = ['Bong. D’après l’étiquette : jouets, pièces de vélo, thé. Un magasin entier.', 'Scellé. Parti il y a trois semaines, arrivé ce matin.'];
  T.portique = { lumina: ['« Lumina-Nox. Tu entres d’un côté, tu sors de l’autre. »'], cendre: ['« Cendréblé, terre de blé. »'], forge: ['« Forgédon et Académia : la main et l’esprit. »'], '': ['La pierre est lisse à hauteur d’épaule : des milliers de gens se sont appuyés là.'] };
  T.fosse = ['Des couches de terre, de la plus jeune à la plus vieille. Descendre d’un mètre, c’est remonter de plusieurs siècles.'];
  T.bouee = ['Dong. Une chaîne descend dans l’eau verte. Elle marque l’entrée du chenal.'];
  T.navette = ['La coque est tiède, comme si elle venait de se poser.', 'Une rangée de hublots, et une pancarte : « Aetheris, 40 minutes ».'];
  T.kiosqueT = 'La Gazette des Nations';
})();

/* ================= intérieurs ================= */
(() => {
  'use strict';
  const MVI = window.MVI; if (!MVI || !MVI.T) return; const T = MVI.T;
  /* livres : de vrais auteurs, une idée chacun */
  T.livre = {
    lumina: ['Adam Smith, « La Richesse des nations » (1776). Diviser le travail en petites tâches rend un atelier bien plus productif.', 'Un traité sur le PIB. Page marquée : « ce qu’il ne mesure pas ».', 'Un atlas des niveaux de vie. En deux siècles, les cartes n’ont plus la même couleur.'],
    cendre: ['Thomas Malthus, « Essai sur le principe de population » (1798). La population pousserait plus vite que le blé.', 'Un almanach des récoltes. Les mauvaises années sont soulignées deux fois.', 'Un registre de paroisse : beaucoup de naissances, beaucoup d’enterrements.'],
    forge: ['Robert Solow, 1956. Sans progrès technique, accumuler des machines finit par ne plus suffire.', 'Gary Becker, « Le Capital humain » (1964). Apprendre, c’est investir en soi.', 'Un manuel d’atelier : comment entretenir une machine pour qu’elle dure.'],
    ideon: ['Paul Romer, 1990. Une idée sert à tous en même temps : c’est elle qui entretient la croissance.', 'Joseph Schumpeter, 1942. Le neuf chasse l’ancien : il appelle cela la destruction créatrice.', 'Un recueil de brevets expirés. Tout est libre de droits, donc très lu.'],
    solyra: ['Elinor Ostrom, « Gouverner les biens communs » (1990). Des villages gèrent leur eau sans l’épuiser.', 'Arthur Pigou, 1920. Faire payer la pollution à celui qui la cause.', 'Un herbier du siècle dernier. Trois des plantes ont disparu d’ici.'],
    chrono: ['Clément Juglar, « Des crises commerciales » (1862). Un des premiers à décrire des cycles qui reviennent.', 'Burns et Mitchell, 1946. Pour mesurer un cycle, il faut d’abord bien compter.', 'Un horaire de trains, lu comme un roman.'],
    bourse: ['John Maynard Keynes, « Théorie générale » (1936). Quand personne ne dépense, quelqu’un doit commencer.', 'Walter Bagehot, « Lombard Street » (1873). En pleine panique, une banque centrale doit prêter.', 'John Hicks, 1937. Il résume Keynes en deux courbes, encore dans tous les manuels.'],
    kinetik: ['William Beveridge, 1944 : « Du travail pour tous dans une société libre ».', 'A. W. Phillips, 1958. Moins de chômage, des salaires qui montent plus vite : il l’a vu dans cent ans de chiffres.', 'Un guide des métiers. La moitié n’existaient pas à la naissance de l’auteur.'],
    aetheris: ['Kydland et Prescott, 1977. Une promesse n’aide que si l’on ne peut pas facilement la trahir.', 'John Muth, 1961. Les gens n’ont pas toujours raison, mais ils ne se trompent pas toujours dans le même sens.', 'Recueil de prévisions pour l’an dernier. On rit beaucoup.'],
    port: ['Reinhart et Rogoff, « Cette fois, c’est différent » (2009). Huit siècles de crises où l’on disait la même chose.', 'David Ricardo, 1817. Il se demande déjà qui paiera la dette de demain.', 'Un livre de bord. Colonne de gauche, ce qui est dû ; colonne de droite, ce qui est arrivé.'],
    '': ['Un roman. Quelqu’un a corné la page 112.']
  };
  T.dossier = {
    lumina: ['Fiches de recensement, triées par rue.', 'Un tableau de chiffres et une note : « vérifier Nox ».'], cendre: ['Des parts de récolte, notées à la plume.', 'Un acte de partage : une ferme, sept enfants.'], forge: ['Plan d’une presse, avec trois corrections au crayon rouge.', 'Des carnets d’apprentis, notes en marge.'], ideon: ['Une demande de brevet pour une machine à plier les brevets.', 'Des croquis. Le plus beau est au dos d’une facture.'], solyra: ['Relevés de température, un par jour depuis quarante ans.', 'Une carte des zones à replanter.'],
    chrono: ['Des graphiques en dents de scie, classés par décennie.', 'Une pile de prévisions, une pile plus haute d’excuses.'], bourse: ['Des contrats de prêt. Le taux est toujours écrit en petit.', 'Ordres d’achat et de vente, dans le même tiroir.'], kinetik: ['Des candidatures. Quelqu’un a dessiné un cœur sur l’une d’elles.', 'Conventions de salaires, valables un an.'], aetheris: ['Discours, version 1 à 14. La 14 est la plus courte.', 'Des sondages : « à combien voyez-vous les prix dans un an ? »'], port: ['Échéancier : lundi, vendredi, puis lundi encore.', 'Des reconnaissances de dette, nouées d’un ruban.'], '': ['Des papiers bien rangés.', 'Trois crayons, une gomme, une clé.']
  };
  T.tiroir = ['Trois crayons, une gomme et un ticket de train.', 'Un tampon, de l’encre, et une pomme oubliée.', 'Une règle graduée et une photo de famille.', 'Un élastique, des trombones, une promesse d’augmentation.', 'Un carnet : « penser à demander à Nox ».', 'Un paquet de biscuits, entamé. Le secret reste ici.'];
  T.tableauMur = ['Un paysage de l’île, avant les routes.', 'Le portrait d’une dame qui regarde ailleurs. Ce qu’elle voit intrigue tout le monde.', 'Une nature morte : pain, pommes, balance.', 'Une ville la nuit. Le peintre a compté les fenêtres allumées.', 'Une moisson. Au premier plan, quelqu’un dort.'];
  T.ordi = { lumina: ['Une feuille de calcul, 312 lignes. La dernière : « total, enfin ».'], ideon: ['Un simulateur d’idées. Il répond : « essayez l’inverse ».'], solyra: ['Un modèle du climat tourne. Encore 41 minutes.'], chrono: ['Un tableau de bord. Tout est vert, sauf un voyant qui hésite.'], bourse: ['Des cours en direct. Quand on lit le chiffre, il est déjà ancien.'], kinetik: ['1 poste ouvert, 27 candidatures, 1 café renversé.'], aetheris: ['Un message en brouillon : « Rassurez-vous ». Effacé, réécrit, effacé.'], port: ['Un simulateur de remboursement. Durée proposée : 30 ans.'], forge: ['Un plan en trois dimensions. La pièce tourne sur elle-même.'], cendre: ['Un relevé de stocks de grain, tapé à deux doigts.'], '': ['Un mot de passe est demandé. L’indice : « comme d’habitude ».'] };
  T.telephone = ['« Allô ? … Non, ici c’est le 12. » On raccroche en même temps.', 'La tonalité, grave et régulière.', '« Votre temps d’attente est estimé à huit minutes. » Il l’était déjà tout à l’heure.', '« Tu rapportes du pain ? » Mauvais numéro, bonne idée.'];
  T.radio = ['« …et maintenant, la météo des dix villes. »', 'Une valse, un peu voilée.', '« L’indice des prix est stable ce mois-ci. » Puis de la musique.'];
  T.tele = ['Un débat. Ils parlent tous des chiffres, aucun du même.', 'Un documentaire sur les abeilles.', 'Les nouvelles de la région, puis la météo, puis encore la météo.'];
  T.machine = ['La machine ronronne. Bien entretenue, elle sert vingt ans ; oubliée, cinq.', 'Une machine de plus produit plus. La dixième aide moins que la première.', 'Un voyant passe au vert. Quelqu’un, au fond, lève le pouce.'];
  T.serveur = ['Les voyants clignotent comme une ville la nuit.', 'Il fait tiède ici : calculer, ça chauffe.']; T.labo = ['La fiole passe du bleu au clair. Quelqu’un note l’heure.', 'Dix essais ratés, bien rangés. Le onzième profitera d’eux.', 'Au microscope : une forêt minuscule.'];
  T.comptoir = { cafe: ['Un café, trois écus. Il compte dans le PIB. Le sourire, non.', 'Servi en deux minutes. Le patron connaît déjà ton prénom, on se demande comment.'], banque: ['Une clochette, puis des pas. « On arrive ! »', '« Numéro 47 ? » Personne ne bouge.'], '': ['Le bois est poli par des années de coudes.', 'Une clochette, un registre, un stylo attaché par une ficelle.'] };
  T.meuble = ['De la vaisselle, rangée par taille.', 'Des draps pliés, un brin de lavande.', 'Des boîtes, une par année. Il en manque une.', 'Un manteau, un parapluie, un chapeau sans propriétaire.', 'Des bocaux étiquetés à la main.']; T.outils = ['Chaque outil a sa place dessinée au mur. Il manque la clé de 12.', 'Un marteau, une lime, un mètre pliant. Tout est propre.', 'Des forets classés par taille, sauf un.'];
  T.miroir = ['Une mèche de travers. Voilà, c’est mieux.', 'Tu te fais signe. Le reflet aussi, avec un temps de retard. Ou pas.']; T.echiquier = ['Un pion avance. Ton adversaire a tout son temps.', 'Une partie entamée. Les blancs peuvent gagner en trois coups, mais personne ne le dit.'];
  T.lingots = ['Lourd, froid, et sans aucun intérêt : un lingot ne rapporte rien tant qu’il dort.', 'De l’or. Sa valeur tient aussi à ce que chacun la croie.']; T.cordon = ['Une file d’attente : une règle simple, sans gardien, et ça marche.']; T.pupitre = ['Un discours commence par « Mes chers… » et s’arrête là.', 'Un verre d’eau, un micro éteint, trois feuilles numérotées.'];
  T.fenetre = { lumina: 'Dehors, Lumina. Plus bas, les toits de Nox.', cendre: 'Dehors, les champs, jusqu’au bord de la vallée.', forge: 'Dehors, les cheminées et les toits de l’école.', ideon: 'Dehors, une coupole et des arbres en fleurs.', solyra: 'Dehors, le lagon, d’un bleu très clair.', chrono: 'Dehors, une horloge. Puis une autre, d’accord avec la première.', bourse: 'Dehors, les tours se renvoient la lumière.', kinetik: 'Dehors, la rue de l’usine. L’équipe change.', aetheris: 'Dehors, la ville haute et beaucoup de ciel.', port: 'Dehors, les grues et un bateau qui manœuvre.', '': 'Dehors, la lumière a un peu tourné.' };
  T.affiche = { lumina: ['« Recensement : chaque personne compte. »'], cendre: ['« Fête des moissons, dimanche. Apportez un plat. »'], forge: ['« Cours du soir gratuits. La main apprend, la tête aussi. »'], ideon: ['« Concours d’idées : aucune n’est ridicule avant d’être essayée. »'], solyra: ['« Réunion publique : l’eau du bassin, qui décide ? »'], chrono: ['« Soyez à l’heure : tout le monde y gagne. »'], bourse: ['« Un rendement élevé cache toujours un risque. »'], kinetik: ['« On recrute ! Formation payée. »'], aetheris: ['« Notre objectif : des prix stables. Notre méthode : le dire, puis le faire. »'], port: ['« Emprunter, c’est décider pour demain. »'], '': ['« Merci de laisser cet endroit comme vous l’avez trouvé. »'] };
  T.extincteur = ['Vérifié ce mois-ci. On espère ne jamais s’en servir : c’est le principe d’une assurance.']; T.vestiaire = ['Trois manteaux, un parapluie. Dehors, il fait beau : quelqu’un est prudent.'];
  T.craie = { lumina: ['« PIB = tout ce qu’on produit et qu’on vend ici en un an. » Souligné trois fois.', 'Une craie a dessiné une petite courbe qui monte, et un chat.'], forge: ['« Une machine s’use. Il faut en remplacer une partie chaque année, juste pour ne pas reculer. »'], ideon: ['« Non rival : tu l’utilises, il en reste autant. »'], cendre: ['Une addition : bras, terre, blé. Le total est souligné en rouge.'], solyra: ['« Le ciel est à tout le monde : qui le nettoie ? »'], chrono: ['Des vagues à la craie, et une ligne droite qui passe au milieu : « la tendance ».'], bourse: ['« Si le taux monte, on emprunte moins, on dépense moins. » Une flèche, puis une autre.'], kinetik: ['« Taux de chômage = ceux qui cherchent ÷ (ceux qui travaillent + ceux qui cherchent) »'], aetheris: ['« Prix attendus → salaires → prix. » Une boucle, avec un point d’interrogation.'], port: ['« Dette ÷ PIB. » Quelqu’un a ajouté : « et le temps ? »'], '': ['Une addition, à moitié effacée.'] };
  T.murs = {
    gdp: ['Production, année après année', 'De près, des marches. De loin, une pente : c’est la croissance.'], nations: ['Niveaux de vie', 'Dix courbes, parties presque du même point. Un petit écart chaque année finit en grand écart.'], log: ['Échelle logarithmique', 'Ici, une croissance régulière devient une ligne droite.'], solow: ['Capital et usure', 'L’épargne construit, l’usure grignote. Là où les courbes se croisent, le capital ne bouge plus.'],
    ticker: ['Cours du jour', 'Ça défile. Quand on a lu le prix, il a déjà changé.'], candle: ['Bougies', 'Chaque bâton dit le prix du début, de la fin, le plus haut et le plus bas.'], gold: ['Cours de l’or', 'Il brille, il rassure, il ne produit rien.'], echeance: ['Échéances', 'Les remboursements, mois par mois. Les bâtons les plus hauts sont devant nous.'], islm: ['Taux et revenu', 'Une courbe pour les biens, une pour la monnaie. Elles se croisent là où les deux marchés sont d’accord.'], oada: ['Offre et demande globales', 'Leur croisement donne la production et le niveau des prix.'], wsps: ['Salaires et prix', 'Ce que les salariés obtiennent, ce que les entreprises acceptent : au croisement, le chômage d’équilibre.'],
    cycle: ['Cycle', 'Expansion, sommet, récession, creux… autour d’une tendance.'], unemp: ['Chômage', 'La part de ceux qui cherchent, parmi ceux qui travaillent ou qui cherchent.'], jobs: ['Offres d’emploi', '« Débutants acceptés. » « Expérience exigée. » Parfois sur la même ligne.'], heures: ['Heures travaillées', 'Moins par personne qu’il y a un siècle, pour une production bien plus grande.'], climate: ['Gaz carbonique', 'La courbe monte, avec un petit souffle chaque année : c’est la respiration des forêts.'], radar: ['Radar', 'Une averse à l’ouest. Elle sera là dans une heure, peut-être.'], patent: ['Brevet', 'Protégé vingt ans, puis à tout le monde. En échange, le dessin est public dès aujourd’hui.'], code: ['Programme', 'Écrit une fois, copié mille fois, presque sans frais.'], dna: ['Double hélice', 'Une recette, recopiée dans chaque cellule.'], prism: ['Lumière', 'Du blanc entre, des couleurs sortent.'], old: ['Vieille photo', 'La même rue, sans voitures. Quelqu’un a bougé pendant la pose.']
  };
  T.globePiece = ['Le globe tourne. Dix points dorés : les dix villes.']; T.lit = ['Cinq minutes, pas plus. Le repos aussi entretient ce qui produit.'];
})();

/* ================= les 43 trouvailles, dans l’ordre de W.cachettes : [objet, ce qu’on lit ou devine, lieu] ================= */
(() => {
  'use strict';
  const MVI = window.MVI; if (!MVI || !MVI.T) return; MVI.T.trouvailles = [
    ['Une lentille fêlée', 'Elle coupe la lumière en deux. Le gardien l’avait gardée « au cas où ».', 'Phare de l’Horizon'], ['Un demi-jeton', 'Cassé exprès : chacun gardait sa moitié, comme preuve du partage.', 'Chapelle du Partage'], ['Un sac de meunier', 'Brodé dessus : « un seizième pour le moulin ». Le salaire était en farine.', 'Moulin de la Rente'], ['Un clou forgé', 'Fait à la main. Un bon forgeron en sortait huit cents par jour.', 'Ruines de Vieille-Dîme'], ['Une jarre scellée', 'Une gerbe sur dix, mise de côté il y a quatre siècles.', 'Ruines de Vieille-Dîme'],
    ['Un thermomètre cassé', 'Arrêté à 40 degrés. La source, elle, n’a jamais baissé.', 'Bains fumants'], ['Une pierre à encoches', 'Vingt-neuf traits : une lune entière. Compter a commencé comme cela.', 'Cercle des Anciens'], ['Une tirelire en terre', 'Intacte et vide. On épargne, ou on décore.', 'Lavandes de l’Épargne'], ['Le trésor d’un écureuil', 'Trois cents glands : l’épargne de tout un hiver, oubliée.', 'Cabane dans les arbres'], ['Une liste de cargaison', 'Épices, laine, vaisselle. Rien n’est arrivé, tout a été payé.', 'Épave du Galion'],
    ['Une étiquette de plante', '« Premier café poussé ici, an 41. » La graine venait de l’autre bout du monde.', 'Grande serre'], ['Une ardoise de dettes', 'Neuf noms, neuf petites sommes. Toutes barrées, sauf une.', 'Halte du Carrefour'], ['Une plume de héron', 'Grise, parfaite. Il en a d’autres.', 'Roselières'], ['Un grelot cabossé', 'Il a perdu sa brebis, ou l’inverse.', 'Bergerie des Hauts'], ['Une lampe de mineur', 'Une entaille par journée de travail. La dernière n’est pas finie.', 'Vieille galerie'],
    ['Un ruban rose', 'Noué à une branche : « revenir l’an prochain ». L’encre est très pâle.', 'Bosquet rose'], ['Un bateau de papier', 'Plié dans une page de comptes. Il flotte mieux qu’eux.', 'Étang aux Nénuphars'], ['Un carnet de vols', 'Essai 1 : non. Essai 2 : non. Essai 27 : « presque ».', 'Falaise de l’Envol'], ['Une promesse nouée', '« Je te rends ta charrue au printemps. » Deux croix en guise de signatures.', 'Chêne des Contrats'], ['Un hameçon en os', 'Assez grand pour laisser filer les jeunes poissons. Quelqu’un pensait à demain.', 'Embarcadère du lac'],
    ['Une pelote de fil', 'Le bout est attaché… à la sortie. Trop tard.', 'Labyrinthe vert'], ['Un coquillage gravé', 'Autrefois, on payait avec. Personne ne pouvait en fabriquer.', 'Arche de la Côte'], ['Un pain de cire', 'Marqué d’une abeille. Elles travaillaient déjà pour le verger du voisin.', 'Rucher des Tilleuls'], ['Un marteau de tailleur', 'Trois manches changés, deux têtes. C’est toujours le même marteau.', 'Carrière blanche'], ['Une carte gelée', 'Tous les sentiers y sont, sauf celui qui t’a mené ici.', 'Refuge des Crêtes'],
    ['Un niveau à bulle', 'La pierre penche vraiment. D’un cheveu par siècle.', 'Pierre qui penche'], ['Un recensement d’enfant', 'Dix villes, et tous les gens comptés en bâtons. À Nox, il en manque.', 'Belvédère des Lanternes'], ['Un épi mis de côté', 'Le plus beau de la récolte : on le gardait pour le semer.', 'Butte aux Érables'], ['Un engrenage poli', 'Trop usé pour tourner, trop beau pour être jeté.', 'Butte des Cheminées'], ['Une idée pliée en quatre', 'Un croquis sans nom. Au dos : « à qui le voudra ».', 'Tertre des Cerisiers'],
    ['Une tranche de mélèze', 'Cent douze cernes, dont trois très fins : trois étés sans pluie.', 'Replat des Mélèzes'], ['Un ressort de montre', 'Il pousse encore, des années après la dernière heure.', 'Colline des Heures'], ['Un ordre d’achat', '« Acheter au plus bas. » Daté de la veille du plus bas.', 'Tertre aux Lucioles'], ['Une fiche de pointage', 'Arrivée : 6 h 02. Départ : une tache de café.', 'Colline aux Bouleaux'], ['Une reconnaissance de dette', '« Je dois un service à celui qui lira ceci. » Signature illisible.', 'Butte des Voiles'],
    ['Une bouteille roulée', 'Dedans : « Un écu demain vaut un peu moins qu’un écu aujourd’hui. »', 'Cascade de l’Escompte'], ['Un galet percé', 'L’eau a mis mille ans. Un peu chaque jour suffit.', 'Cascade du Dividende'], ['Une fiole bouchée', 'Étiquette : « la dernière goutte, celle qui fait déborder ».', 'Cascade de la Marge'], ['Une noix de coco sculptée', 'Un visage qui rit, taillé au couteau, avec du temps devant soi.', 'Premier îlot'], ['Un troc inachevé', 'Trois poissons séchés contre une corde. La corde n’est jamais venue.', 'Îlot du milieu'],
    ['Un hamac rapiécé', 'Un trou réparé, deux trous neufs. L’entretien, toujours l’entretien.', 'Îlot aux palmiers'], ['Un message sans bouteille', '« L’eau monte un peu plus haut qu’avant. » La même phrase, recopiée chaque année.', 'Îlot du sud'], ['Un filet à grandes mailles', 'Il laisse passer les petits. Il a servi longtemps, et le lac aussi.', 'Îlot des roselières']
  ];
})();
