/* Habitants d'Idéon */
window.MV.habitants('ideon', String.raw`
=== mara | Mara | Chercheuse en biotechnologie
story: 1
poste: mara:poste/loupe*60
routine: mara:poste/loupe|note*30 ; mara:x1/cherche*16 ; mara:x2/pense*12 ; dehors:banc/tablette*16 ; cafe:siege7/boit*14
trait: Cherche un médicament depuis onze ans. Ne dort presque jamais.
--- debut
mara {happy} [invite]: Entre ! Mais ne touche à rien, s’il te plaît. Surtout pas à ce qui fume.
? 
- Pourquoi la fièvre grise ?
  mara {sad} [explique]: À cause d’une amie, à l’université. On révisait ensemble. Le lundi, elle avait mal à la tête. Le vendredi, elle était morte.
  mara {serious}: J’ai décidé de trouver un médicament. Je n’ai jamais arrêté depuis.
- Tu dors, parfois ? | rel mara 1
  mara {smirk} [hausse]: Un peu. Quand mes cellules me laissent tranquille.
.
--- publie | si fait('4.5')
mara {happy} [tablette]: Trois cent douze laboratoires utilisent déjà ma formule ! Il y en a même un sur une toute petite **île** !
? 
- Et tes dettes ?
  mara {smirk} [compte]: Je peux payer mon loyer, grâce à ma technique de culture. Et Théo m’apporte de l’engrais pour ma plante. C’est sa façon de s’excuser.
- Tu as bien fait. | rel mara 1
  mara {tender} [coeur]: La nuit, j’ai parfois peur d’avoir tout perdu. Et puis je me rappelle : une idée partagée, on ne la perd pas. On la **multiplie**.
.
--- retour
mara [loupe]: Cellule numéro deux cent quatre. Dis bonjour !
? 
- Bonjour, cellule deux cent quatre. | rel mara 1
  mara {happy} [rit]: Elle s’est divisée ! Tu lui plais.
- Je te laisse travailler.
  mara {smirk}: Tu peux rester. J’aime bien avoir de la compagnie.
.
=== calque | Théo Calque | Fabricant de génériques
story: 1
poste: calque:poste/vend*60
routine: calque:poste/vend*24 ; calque:x2/remue*14 ; dehors:porte/appelle|invite*12 ; brevets:x2/lit|note*16 ; dehors:etal/vend*14 ; cafe:client1/boit*10
trait: Copie les médicaments pour les vendre moins cher.
--- debut
calque {happy} [invite]: Entrez, entrez ! Ici, tout est moins cher !
? 
- Copier, ce n’est pas un métier.
  calque {serious} [explique]: Ah bon ? Avant l’imprimerie, les moines recopiaient les livres à la main. Sans eux, on aurait tout perdu !
- Vous vendez vraiment à quarante écus ? | rel calque 1
  calque {tender} [oui]: Oui. Et quand quelqu’un ne peut pas payer, j’oublie de compter.
.
? 
- Parlez-moi de votre frère. | rel calque 1
  calque {sad} [coeur]: Il s’appelait Bastide. Il avait neuf ans, et il collectionnait les étiquettes de confiture. J’ai gardé son album.
- Vous jouez vraiment de l’accordéon ?
  calque {smirk} [hausse]: Je connais **un seul** morceau, et je le joue très fort. Les clients se dépêchent d’acheter pour que ça s’arrête !
.
--- idee | si fait('4.5')
calque {worried} [note]: J’ai un problème : depuis le sirop à la cerise, j’ai plein d’idées ! Hier, j’ai fait un gobelet qui change de couleur quand la dose est bonne. **Je l’ai inventé tout seul !**
? 
- Félicitations, inventeur ! | rel calque 1
  calque {surprised} [nuque]: Chut ! … Bon, d’accord. Je l’ai même fait breveter. Au guichet, ils ont cru que c’était une blague.
- Et si quelqu’un le copie ?
  calque {smirk} [rit]: Eh bien… ce serait normal. J’ai fait pareil toute ma vie.
.
--- retour
calque {happy} [salut]: Vous revoilà ! Un sirop ? Goût cerise. Ou « presque cerise ».
? 
- Presque cerise, alors. | rel calque 1
  calque {happy} [tend]: Excellent choix !
- Comment va Mara ?
  calque {tender} [montre_cote]: Elle a encore travaillé jusqu’à cinq heures du matin. Je le sais parce que je suis passé lui apporter une couverture. Par hasard, bien sûr.
.
=== irene | Irène Vasseur | Directrice de la Fondation Pérenne
look: f skin=#f2d6c2 hair=bob hairColor=#d8d4cc top=suit outfit=#2b2b33 accent=#c9b27a acc=earrings legs=pants pants=#24242c shoes=#0e0e12 neck=necklace body=slim height=1.03
poste: fondation:poste
routine: fondation:poste/croise|dossier*24 ; fondation:x1/regarde_montre*12 ; dehors:horloge/pense*8 ; bourse:x2/note*14 ; cafe:siege3/boit*14
trait: Parle doucement et achète tous les laboratoires.
--- debut
irene {serious} [serre_main]: Bonjour. Vous dessinez la carte des pays, je crois ? Moi, j’essaie de les faire travailler ensemble.
? 
- En achetant des laboratoires ?
  irene {smirk} [explique]: Pour éviter que cent équipes cherchent la même chose chacune de leur côté. C’est du gaspillage. Avec un seul chef, tout irait plus vite.
  ??
  -- Mais plus personne ne publie. | rel irene -1
    irene {serious} [croise]: Publier, c’est donner ses idées à tout le monde. Même à des gens dangereux.
  -- L’idée n’est pas absurde. | rel irene 1
    irene {surprised} [oui]: Merci. D’habitude, on me traite de voleuse.
  ..
- À qui appartient la Fondation ?
  irene {serious} [regarde_montre]: À des gens qui pensent à l’avenir. Excusez-moi, j’ai un rendez-vous.
.
--- doute | si fait('4.5')
irene {tired} [soupire]: Vous avez lu l’acte de vente. Je le sais.
? 
- Vous saviez, pour le Cercle Zéro ? 
  irene {serious} [non]: On m’a dit que c’étaient des gens généreux, qui voulaient rester discrets. J’ai signé sans poser de questions. J’aurais dû en poser.
  ??
  -- Vous pouvez encore ouvrir les coffres. | rel irene 2 | flag irene_ouvre
    irene {worried} [pense]: Les ouvrir… Disons que je pourrais **perdre** quelques dossiers. Et que Mara pourrait les retrouver dans sa boîte aux lettres.
  -- Vous êtes complice. | rel irene -1
    irene {sad} [dos]: Oui. Je le sais, et je n’en suis pas fière.
  ..
- Je n’ai rien à vous dire.
  irene {serious}: C’est dommage. Presque plus personne ne me parle.
.
--- retour
irene {serious} [oui]: Bonjour.
? 
- Madame.
  [si f.irene_ouvre]
  irene {smirk} [bouche]: Il paraît que Mara a reçu un dossier avec onze découvertes. Quelle surprise, n’est-ce pas ?
  [sinon]
  irene {serious} [regarde_montre]: J’ai trois minutes. Pas une de plus.
  [fin]
- Vous avez l’air fatiguée. | rel irene 1
  irene {surprised} [visage]: … Merci de le remarquer. D’habitude, les gens ne regardent que ma signature.
.
=== kessler | Dr Ambre Kessler | Ancienne patronne du laboratoire Ambre
look: f skin=#eec3a0 hair=ponytail hairColor=#c4722e top=sweater outfit=#d98a2b accent=#5a3a1a acc=none legs=pants pants=#4a3a2e shoes=#2a1f18 body=regular
poste: dehors:banc
routine: dehors:banc/pense|soupire*30 ; dehors:plante/arrose*12 ; cafe:siege9/ecrit*20 ; dehors:affiche/lit*8 ; brevets:x1/croise*10
trait: A vendu son laboratoire à la Fondation. Le regrette.
--- debut
kessler {sad} [pense]: Vous voyez cette fenêtre, au troisième étage ? C’était mon bureau. Maintenant, il est vide.
? 
- Pourquoi avoir vendu ?
  kessler {tired} [compte]: Je ne pouvais plus payer mes onze salariés. Une dame très polie est arrivée avec un chèque. J’ai accepté en sept minutes, sans réfléchir.
- Vous regrettez ? | rel kessler 1
  kessler {serious} [oui]: Oui. On inventait un appareil pour aider les bébés nés trop tôt. Il marchait presque. Aujourd’hui, il est enfermé dans un coffre, et il ne sert à personne.
.
? 
- Vous pourriez recommencer.
  kessler {smirk} [cherche]: Mon contrat me l’interdit pendant dix ans. Mais j’ai le droit de **donner des cours** ! J’ai trois élèves très doués.
- Que feriez-vous autrement ? | rel kessler 1
  kessler {tender} [explique]: J’aurais parlé au laboratoire d’en face. Ils avaient l’argent, et moi l’idée. Mais on se voyait comme des ennemis.
.
--- clef | si f.irene_ouvre
kessler {happy} [lettre]: J’ai reçu une enveloppe sans nom. Dedans, il y a les plans de mon appareil ! Quelqu’un me les a **rendus** !
? 
- Je me demande qui. | rel kessler 1
  kessler {smirk} [oui]: Je crois que je sais. Mais je ne dirai rien. J’ai juste laissé une fleur devant la Fondation.
- Et maintenant ?
  kessler {determined} [poing]: Maintenant, on termine l’appareil. Et on sauve des bébés !
.
--- retour
kessler [salut]: Vous voulez vous asseoir ? Il y a de la place pour trois.
? 
- Avec plaisir. | rel kessler 1
  kessler {happy} [rit]: Vous voyez, une idée, tout le monde peut s’en servir en même temps. Un banc, non : à quatre, on est trop serrés !
- Comment vont vos élèves ?
  kessler {tender}: Ils me posent des questions auxquelles je ne sais pas répondre. C’est très bon signe !
.
=== tobias | Tobias Renn | Veilleur de nuit
look: m skin=#c99069 hair=afro hairColor=#1f1610 beard=stubble top=jacket outfit=#2d3a5a accent=#ffd97a acc=cap pants=#232c42 shoes=#15171f body=broad
poste: dehors:porte
routine: dehors:porte/lanterne*14 ; dehors:rue/pense*6 ; dehors:horloge/note*10 ; dehors:fontaine/ecoute*14 ; cafe:siege6/ecrit*20
trait: Surveille les laboratoires la nuit. Écrit des poèmes en cachette.
--- debut
tobias {happy} [salut]: Bonsoir ! Ou bonjour ? Je travaille la nuit, je ne sais jamais.
? 
- Que se passe-t-il ici, la nuit ?
  tobias {serious} [explique]: C’est calme. Parfois, vers trois heures du matin, quelqu’un crie « J’ai trouvé ! » Souvent, c’est juste la machine à café qui remarche.
- Vous écrivez ? | rel tobias 1
  tobias {worried} [bouche]: Comment vous le savez ? … Ah, j’ai de l’encre sur les doigts. Oui, j’écris des poèmes. J’en ai quatre cents. Personne ne les a jamais lus.
  ??
  -- Lisez-m’en un. | rel tobias 2
    tobias {tender} [lit]: Celui-ci parle d’une photocopieuse qui rêve d’inventer quelque chose. … Voilà. Il est très court.
    sora {tender}: C’est très beau.
    tobias {surprised} [nuque]: C’est la première fois que quelqu’un me dit ça. Je ne sais plus où me mettre !
  -- Il faut les montrer à quelqu’un. | rel tobias 1
    tobias {smirk} [non]: J’ai peur qu’on se moque. Si je ne les montre pas, je ne risque rien.
    sora {smirk}: Mais si personne ne les lit, ils ne feront plaisir à personne non plus.
  ..
.
--- retour
tobias {happy} [salut]: Tout est calme. Mais la lune est énorme, ce soir. Vous avez vu ?
? 
- Un nouveau poème ? | rel tobias 1
  tobias {tender} [lit]: Oui ! Sur une porte fermée depuis très longtemps. Je cherche encore la fin.
- Bonne nuit, Tobias.
  tobias {happy}: Bonne nuit ! Enfin, pour moi, bonne journée !
.
=== yuna | Yuna Park | Inventrice, 10 ans
look: f skin=#f1cfa8 hair=pigtails hairColor=#141118 top=overalls outfit=#3fa7c9 accent=#ff7a59 acc=visor legs=pants pants=#3fa7c9 shoes=#ffd23f body=slim height=0.9 back=backpack
vite: 1.25
poste: dehors:fontaine
routine: dehors:fontaine/cherche*10 ; dehors:rue/tablette*6 ; dehors:plante/loupe*8 ; dehors:banc/marteau*16 ; dehors:etal/prend*5 ; brevets:x1/ecrit*12
trait: A dix ans et déjà quarante-deux brevets.
--- debut
yuna {serious} [tablette]: Stop ! Tu as des lacets ?
sora: Euh… oui.
yuna {serious} [note]: Parfait. Combien de fois par jour ils se défont ?
? 
- Une ou deux fois.
  yuna {happy} [victoire]: GÉNIAL ! Donc mon invention va se vendre !
- Jamais. Ils sont solides. | rel yuna -1
  yuna {angry} [hanches]: Mince. Tu n’es pas un bon client.
.
? 
- Quelles sont tes inventions ? | rel yuna 1
  yuna {happy} [compte]: Un parapluie qui crie quand on l’oublie. Une fourchette pour gauchers. Et un robot qui range ma chambre. Mais il se met à pleurer.
- Que feras-tu avec tes brevets ?
  yuna {serious} [explique]: Je les donne ! Une dame très chic voulait m’acheter le parapluie. Je lui ai demandé combien elle allait en fabriquer. Elle a dit : « Zéro. » Alors j’ai refusé.
  sora {surprised} [pense]: Zéro ?
  yuna {angry}: Zéro ! Elle voulait l’acheter pour que **personne** ne l’ait ! C’est nul, non ?
.
--- retour
yuna {happy} [montre]: Brevet quarante-trois : la médaille pour les gens qui se sont trompés. Tu en veux une ?
? 
- J’en mérite plusieurs. | rel yuna 1
  yuna {happy} [tend]: Tiens, je t’en donne deux ! Hector, le monsieur qui répare les horloges, m’en a commandé une boîte entière.
  sora {surprised}: Tu connais mon grand-père ?!
  yuna {smirk}: Oui ! Il m’a aidée pour mon robot.
- Comment va ton robot ?
  yuna {smirk}: Il a rangé ma chambre. Dans la chambre de mon frère !
.
=== felix | Félix Aubin | Examinateur de brevets
look: m skin=#f4d4b9 hair=side hairColor=#5a4632 top=suit outfit=#7a7466 accent=#8c3b3b acc=glasses pants=#4c4840 shoes=#2a2620 neck=bowtie body=slim
poste: brevets:poste
routine: brevets:poste/note|dossier*40 ; brevets:x2/loupe*14 ; dehors:horloge/regarde_montre*5 ; cafe:siege2/mange*14
trait: A lu neuf mille inventions.
--- debut
felix {serious} [note]: Quel est votre numéro ?
? 
- Je n’ai pas de numéro.
  felix {worried} [front]: Sans numéro, je ne peux pas vous recevoir. … Bon. Que puis-je faire pour vous ?
- Quarante et un ? | rel felix 1
  felix {surprised}: C’est… c’est vraiment votre tour ! Quelle chance !
.
? 
- Quelle est la meilleure invention que vous ayez lue ? | rel felix 1
  felix {tender} [explique]: Une dame de Nox a inventé un filtre à eau, avec un vieux t-shirt et du charbon. Elle a écrit : « Je veux que tout le monde puisse s’en servir. » J’ai trouvé ça très beau.
- Et la pire ?
  felix {smirk} [soupire]: Un lit qui vous réveille en vous jetant par terre. Il marchait très bien. L’inventeur est arrivé avec un plâtre.
.
--- retour
felix [note]: Il vous faut un formulaire.
? 
- Lequel ? | rel felix 1
  felix {smirk} [compte]: Le formulaire pour demander un formulaire ! … C’était une blague. J’en fais trois par an.
- Bonne journée, monsieur Aubin.
  felix {surprised} [salue_bas]: Vous connaissez mon nom ? Merci. Personne ne s’en souvient jamais.
.
=== nour | Nour Haddad | Mère de Sami, traductrice
look: f skin=#d9a57c hair=hijab hairColor=#7f3f5a top=tunic outfit=#b56576 accent=#7f3f5a legs=pants pants=#5a3a48 shoes=#3a2430 body=regular
poste: dehors:arret
routine: dehors:arret/regarde_montre*14 ; calque:client1/prend*10 ; dehors:banc/livre*20 ; dehors:etal/achat*10 ; dehors:fontaine/pense*10
trait: Son fils Sami est malade. Elle attend le médicament.
--- debut
nour {worried} [joint]: Vous travaillez au laboratoire ? Vous savez s’il va bientôt ouvrir ?
? 
- Non, je ne sais pas. Vous attendez un médicament ? 
  nour {sad} [coeur]: Oui, pour mon fils, Sami. Il a six ans, et il a la fièvre grise. Quand il va bien, il dessine de grands bateaux. Quand il va mal, ils sont tout petits.
  ??
  -- Mara et Calque font tout ce qu’ils peuvent. | rel nour 1
    nour {tired} [oui]: Je sais. On me dit que Mara protège les malades de demain, et Calque ceux d’aujourd’hui. Mais mon fils, c’est **aujourd’hui** qu’il est malade.
  -- Je peux attendre avec vous, si vous voulez. | rel nour 2
    nour {tender} [essuie_larme]: … Oui, merci. À deux, c’est moins dur d’attendre.
  ..
- Je ne sais pas. Bon courage.
  nour {tired} [oui]: Merci. Il m’en faut beaucoup.
.
--- sami | si fait('4.5')
nour {happy} [coeur]: Sami n’a presque plus de fièvre ! Ce matin, il a demandé des tartines. Et il a dessiné un **immense** bateau !
? 
- C’est la plus belle nouvelle de la semaine. | rel nour 1
  nour {happy} [tend]: Tenez, il est pour vous. C’est vous qui conduisez le bateau. Il dit que vous savez où vous allez.
  sora {tender}: Il est très optimiste !
- Mara sera si heureuse.
  nour {tender}: Je le lui ai dit. Elle a fait semblant de regarder dans son microscope. Je crois qu’elle pleurait.
.
--- retour
nour {tender} [salut]: Bonjour, capitaine !
? 
- Comment va Sami ? | rel nour 1
  [si fait('4.5')]
  nour {happy} [rit]: Il est retourné à l’école ! Il a déjà perdu son bonnet et son goûter. Tout est redevenu normal. Ça fait tellement de bien !
  [sinon]
  nour {tired}: Il a mangé trois cuillères de soupe. C’est mieux qu’hier.
  [fin]
- Vous parlez vraiment six langues ?
  nour {smirk}: Sept, si on compte celle des papiers administratifs !
.
=== gustavo | Gustavo Prado | Barista, collectionneur d’erreurs
look: m skin=#c98a5c hair=dreads hairColor=#2a1a10 beard=full top=tshirt outfit=#2f6f5a accent=#f2c14e acc=headband pants=#3a3a3a shoes=#d9d2c0 body=round
poste: cafe:x1
routine: cafe:x1/verre|essuie*44 ; cafe:x2/ecoute*10 ; dehors:porte/etire*6 ; dehors:etal/achat*10
trait: Affiche au mur les idées ratées de ses clients.
--- debut
gustavo {happy} [montre]: Ici, un café se paie avec une idée ratée ! Vous en avez une ?
? 
- Je croyais que deux pour cent par an, ça ne changeait presque rien. | rel gustavo 1
  gustavo {happy} [applaudit]: Magnifique ! Je l’accroche juste à côté de « Le Soleil tourne autour de la Terre ».
- Je ne rate pas mes idées.
  gustavo {smirk} [hausse]: Alors vous n’essayez pas assez de choses. Ce sera deux écus !
.
? 
- Pourquoi collectionner les erreurs ? | rel gustavo 1
  gustavo {serious} [explique]: Ici, tout le monde parle de ses réussites, jamais de ses erreurs. Résultat : trois équipes ont fait la **même** erreur la même année ! Maintenant, elles lisent mon mur avant de commencer.
- Quelle est votre meilleure pièce ?
  gustavo {happy} [montre_haut]: « Les gens n’auront jamais envie d’avoir un téléphone dans la poche. » Signé : un ministre !
.
--- retour
gustavo {happy} [verre]: Vous revoilà ! Votre erreur a beaucoup de succès. Quelqu’un a écrit « moi aussi » dessous.
? 
- J’en ai une nouvelle. | rel gustavo 1
  gustavo {happy} [note]: Dites, dites ! Il reste de la place sur mon mur.
- Un café, simplement.
  gustavo: Tout de suite !
.
=== abel | Abel Toussaint | Jardinier, ancien mathématicien
look: m skin=#6b4630 hair=buzz hairColor=#bdbdbd beard=full old=1 top=overalls outfit=#4f7a4a accent=#c9a227 acc=hat pants=#4f7a4a shoes=#3a2f1f body=slim
vite: 0.85
poste: dehors:plante
routine: dehors:plante/arrose|creuse*30 ; dehors:fontaine/pense*12 ; dehors:banc/mange*14 ; dehors:rue/balaie*12
trait: Ancien mathématicien. Préfère maintenant s’occuper de son jardin.
--- debut
abel {happy} [arrose]: Attention à la pelouse, s’il vous plaît ! Je viens de semer.
? 
- Vous étiez mathématicien ?
  abel {smirk} [oui]: Pendant trente ans. Et puis un jour, j’ai eu envie de voir pousser quelque chose. Alors je suis devenu jardinier.
- Ce jardin est magnifique. | rel abel 1
  abel {tender} [montre]: Merci ! C’est un cercle parfait. Je l’ai calculé moi-même.
.
? 
- Les mathématiques ne vous manquent pas ?
  abel {happy} [explique]: Elles sont partout, même ici ! Comptez les pétales des fleurs : souvent cinq, huit ou treize. Ce sont des nombres qui se suivent.
- Un conseil de jardinier ? | rel abel 1
  abel {serious} [pense]: Un cerisier met des années à grandir. Quand on en plante un, on pense à ceux qui viendront après nous. À Solyra, vous verrez, c’est tout le problème.
.
--- retour
abel {happy} [salut]: Regardez, le cerisier a fait trois fleurs !
? 
- La suivante sera cinq ? | rel abel 1
  abel {happy} [rit]: Vous avez l’œil ! Oui, sûrement cinq. Et ensuite, huit.
- Je ne marche pas sur la pelouse.
  abel {smirk} [oui]: Merci, c’est gentil !
.
`);
