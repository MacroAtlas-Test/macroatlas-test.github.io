/* Habitants de Kinetik-Ville */
window.MV.habitants('kinetik', String.raw`
=== bastian | Bastian Korr | Soudeur, 22 ans
look: m skin=#f2cdab hair=spiky hairColor=#c98a45 top=hoodie outfit=#6b7f4a accent=#f0d38a pants=#46505c shoes=#7a4a2c body=slim height=1.04
story: 1
poste: emploi:banc2/lettre*50
routine: emploi:banc2/lettre|regarde_montre*18 ; dehors:rue/dos*4 ; dehors:banc/ecrit*14 ; residence:siege3/ecrit*18 ; manufacture:x1/marteau*22
trait: Cherche du travail depuis des mois. Dessine en attendant son tour.
--- debut
bastian {smirk} [compte]: Ça fait cent quatre-vingt-dix-huit jours que je cherche du travail. Je les compte dans mon carnet. Et je dessine.
? 
- Je peux voir tes dessins ? | rel bastian 1
  bastian {surprised} [carnet]: Tu… Bon, d’accord. Ça, c’est l’usine Duroc. Et ça, c’est une dame qui dort dans le bus.
  sora {happy} [applaudit]: Elle est magnifique !
  bastian {tender} [nuque]: Elle ronflait très fort. Mais ça, je ne sais pas le dessiner !
- Tu n’as jamais pensé à partir ?
  bastian {serious} [non]: Non. Ma grand-mère habite au quatrième étage, sans ascenseur. Si je pars, qui montera ses courses ?
.
? 
- Qu’est-ce que les gens te disent ?
  bastian {tired} [hausse]: « Quand on veut, on peut. » « Tu as essayé internet ? » Au début, je répondais. Maintenant, je souris, et je rentre chez moi.
- Tu sais faire quoi, exactement ? | rel bastian 1
  bastian {happy} [explique]: Souder ! Le fer, l’acier, tout ! C’est un travail très précis : si on le fait mal, tout **tombe**.
.
--- embauche | si fait('8.3')
bastian {happy} [marteau]: Je passe devant la même grille, tous les matins. Mais maintenant, **j’entre** !
? 
- Et ton carnet ? | rel bastian 1
  bastian {tender} [carnet]: Je ne compte plus les jours. Je compte les casseroles ! J’en suis à deux cent douze. J’ai offert la première à mamie.
- Tu es content ?
  bastian {happy} [oui]: J’ai mal au dos, je me lève à cinq heures, et je suis **très heureux** !
.
--- retour
bastian {happy} [salut]: Salut ! Tu veux une casserole ? C’est moi qui l’ai soudée !
? 
- La soupe de Céleste, tu l’as goûtée ? | rel bastian 1
  bastian {worried} [bouche]: Oui, une fois. Plus jamais ! Ne le lui dis pas.
- Comment va ta grand-mère ? | rel bastian 1
  bastian {happy}: Très bien ! Elle dit que je sens la fumée, comme mon grand-père. Ça lui rappelle des souvenirs.
.
=== lina | Lina Okafor | Conseillère à la Maison de l’emploi
look: f skin=#6f4630 hair=curly hairColor=#1b1210 top=jacket outfit=#d9632f accent=#ffe2a0 acc=earrings legs=pants pants=#37414d shoes=#efe7d6 body=regular
story: 1
vite: 1.35
poste: emploi:x3/telephone*50
routine: emploi:x3/telephone|note*20 ; emploi:x4/montre|dossier*16 ; emploi:x6/tablette*10 ; dehors:rue/telephone*3 ; cafe:client2/mange*8 ; dehors:affiche/note*8
trait: Aide les gens à trouver du travail. N’oublie jamais personne.
--- debut
lina {happy} [telephone]: Deux secondes ! Oui, allô ? … Je vous rappelle ! … Voilà. À vous !
? 
- Vous faites toujours trois choses à la fois ?
  lina {smirk} [compte]: Quatre, même ! Je viens de penser à mon loyer.
- Asseyez-vous une minute. | rel lina 1
  lina {surprised} [front]: M’asseoir ? … Oh, c’est agréable. Attention, si je reste, je m’endors !
.
? 
- Pourquoi ce travail ?
  lina {serious} [pense]: Mon père a perdu son travail quand j’étais petite. Il a attendu un appel pendant deux ans, et personne n’a appelé. Alors moi, **j’appelle** les gens.
- Qu’est-ce qui vous met en colère ? | rel lina 1
  lina {angry} [poing]: Quand on me dit : « Il n’a pas le bon profil. » Les gens ne sont pas des profils ! Il faut les **rencontrer** !
.
--- mur | si fait('8.3')
lina {happy} [montre]: Depuis qu’on range les offres par métier, quatorze mille personnes ont trouvé un travail ! En trois semaines !
? 
- Bravo ! | rel lina 1
  lina {tender} [coeur]: C’est grâce à Bastian ! Il cherchait à la lettre S. Je le raconte à tout le monde, et il devient tout rouge.
- Et ceux pour qui il n’y a pas de poste ?
  lina {serious} [soupire]: Je leur dis la vérité : « Ce n’est pas votre faute. Il n’y a pas assez de postes. » Souvent, ça les soulage.
.
--- retour
lina {happy} [appelle]: {nom} ! J’ai pensé à vous ! J’ai un poste à Solyra, avec vue sur la montagne !
? 
- J’ai déjà un travail, merci. | rel lina 1
  lina {happy} [note]: Je vous le garde quand même. On ne sait jamais !
- Vous avez mangé, aujourd’hui ?
  lina {smirk} [bouche]: J’ai mordu mon stylo. Ça compte ?
.
=== marco | Marco Bellini | Délégué syndical, ténor
look: m skin=#e2ad80 hair=slick hairColor=#241a17 beard=mustache top=jacket outfit=#a3312c accent=#f3dca0 acc=scarf pants=#33363d shoes=#1c1614 body=round height=1.02
story: 1
poste: syndicat:poste/explique*50
routine: syndicat:poste/explique|poing*20 ; syndicat:x2/note*14 ; dehors:affiche/croise*8 ; cafe:siege6/table|mange*18 ; dehors:rue/salut*4
trait: Défend les ouvriers. Adore chanter dans les escaliers.
--- debut
marco {happy} [invite]: Entre, entre ! Tu es pour les ouvriers, ou pour les patrons ?
? 
- Je suis pour un accord juste.
  marco {surprised} [hausse]: … Bonne réponse ! Assieds-toi.
- Pour l’ouvrier, bien sûr. | rel marco 1
  marco {smirk} [croise]: Et si Céleste te pose la même question demain, tu lui diras quoi ? … Ha, tu rougis !
.
? 
- Vous chantez vraiment ?
  marco {tender} [coeur]: Oui ! À vingt ans, je devais entrer à l’opéra. Mais ma famille avait besoin d’argent, alors je suis allé à l’usine. Depuis, je chante dans les escaliers.
- Céleste, c’est l’ennemie ? | rel marco 1
  marco {happy} [rit]: Non ! On se dispute tous les jeudis depuis dix-huit ans. Mais si elle partait, elle me manquerait.
.
--- accord | si fait('8.4')
marco {happy} [lettre]: L’accord est signé ! À sept heures du matin. Céleste était en avance, juste pour **m’énerver** !
? 
- C’est un bon accord ? | rel marco 1
  [si choix.compromis === 'salaire']
  marco {serious} [oui]: On gagnera un tout petit peu moins, mais cinquante mille personnes de plus auront un travail. J’en suis **fier**.
  [sinon]
  [si choix.compromis === 'marge']
  marco {happy} [applaudit]: On garde nos vingt paniers par jour, et c’est Céleste qui baisse ses prix ! Elle a accepté. Je n’en reviens pas.
  [sinon]
  marco {tender} [oui]: Chacun a fait un pas vers l’autre. C’est comme ça qu’on trouve un bon accord.
  [fin]
  [fin]
- Chantez-nous quelque chose !
  marco {happy} [coeur]: Pas ici ! Viens mardi, dans mon escalier, au troisième étage. Et apporte une chaise.
.
--- retour
marco {happy} [salut]: Ah, te revoilà ! Sur ta carte des pays, tu dessines aussi les gens ?
? 
- J’essaie de ne jamais les oublier. | rel marco 1
  marco {happy} [applaudit]: Bonne réponse ! Tu devrais entrer au syndicat.
- Et l’inflation, vous en pensez quoi ?
  marco {worried} [nuque]: Si je demande peu et que les prix montent, les ouvriers perdent. Si je demande beaucoup, je **fais** monter les prix. Je ne sais plus quoi faire !
.
=== celeste | Céleste Duroc | Patronne de la Manufacture
look: f skin=#f5d5bd hair=bun hairColor=#5a3a2a top=overalls outfit=#3f5670 accent=#e98a4b acc=headband legs=pants pants=#3f5670 shoes=#2c221c body=broad
story: 1
poste: manufacture:x1/precise*50
routine: manufacture:x1/precise|essuie*20 ; manufacture:x3/remue*12 ; manufacture:poste/dossier*18 ; dehors:rue/dos*3 ; cafe:siege11/dossier*12
trait: Fabrique les meilleures casseroles. Cuisine très mal.
--- debut
celeste {smirk} [remue]: J’ai fait de la soupe : navet, chou-fleur, et… je ne sais plus. Vous goûtez ?
? 
- Avec plaisir… | rel celeste 1
  celeste {happy} [montre]: Vous êtes {courageux|courageuse} ! Personne n’a jamais fini son assiette.
- J’ai déjà mangé !
  celeste {smirk} [croise]: C’est ce qu’ils disent tous. Même à neuf heures du matin.
.
? 
- Comment êtes-vous devenue patronne ?
  celeste {serious} [pense]: Mon père est mort quand j’avais dix-sept ans. Le lendemain, cent vingt ouvriers attendaient devant la porte. J’avais la **clé**. Alors j’ai ouvert.
- Vous gagnez beaucoup ? | rel celeste 1
  celeste {smirk} [explique]: Pas autant qu’on le croit. Sur une casserole à cinquante écus, il m’en reste dix. Et avec ces dix-là, je dois payer les machines, les impôts et les mauvaises années.
.
--- gabarit | si fait('8.6')
celeste {happy} [montre]: Regardez l’outil de Bastian ! Il marche tellement bien qu’une concurrente a essayé de le copier.
? 
- Vous êtes fière de lui. | rel celeste 1
  celeste {tender} [oui]: Très ! Et dire que je l’ai cherché pendant sept mois, alors qu’il passait tous les jours **devant ma fenêtre** !
- Et votre soupe ?
  celeste {smirk} [hausse]: Zofia m’a donné sa recette. J’ai tout suivi, et c’est toujours aussi mauvais. Je ne comprends pas !
.
--- retour
celeste {happy} [salut]: Vous avez l’air d’avoir faim. J’ai de la soupe ! Non, je plaisante, **restez** !
? 
- Les commandes reprennent ? | rel celeste 1
  celeste {serious} [dossier]: Oui, mais le fer coûte plus cher. Mon fournisseur l’a augmenté de cinq pour cent, « puisque c’est prévu ». Prévu par **qui** ? Il ne savait même pas.
- Marco va bien ?
  celeste {smirk} [ecoute]: Écoutez… On l’entend chanter d’ici. Il chante aussi fort qu’il négocie !
.
=== zofia | Zofia Korr | Grand-mère, ouvrière retraitée
look: f skin=#f1cbb0 hair=braids hairColor=#eceae6 old=1 top=sweater outfit=#6f5a8a accent=#f2c9a0 acc=glasses legs=skirt pants=#4b3f60 shoes=#3a2f36 body=round height=0.93
story: 1
poste: residence:siege1/ecrit*50
routine: residence:poste/remue*24 ; residence:siege1/lit*22 ; syndicat:banc3/note*20 ; dehors:banc/pense*14 ; dehors:etal/achat*8
trait: Tricote tout le temps. A connu quatre crises.
--- debut
zofia {smirk} [-]: Vous avez froid aux oreilles, vous. Je le vois d’ici.
? 
- Un peu… | rel zofia 1
  zofia {happy} [tend]: Tenez, je vous ai tricoté un bonnet. Il y a un petit trou, désolée. Je l’ai fait en écoutant Marco.
- Vous tricotez depuis longtemps ?
  zofia {serious} [compte]: Depuis la grande grève. Elle a duré onze semaines. Il fallait bien s’occuper ! J’ai tricoté onze pulls.
.
? 
- Vous avez travaillé où ?
  zofia {serious} [explique]: Trente-quatre ans chez Duroc, le père de Céleste. Un jour, il a doublé nos salaires. Du coup, plus personne ne voulait partir, et on travaillait mieux. Il y a gagné, lui aussi !
- Bastian vous adore. | rel zofia 1
  zofia {tender} [coeur]: Il monte mes courses en deux fois, exprès, pour rester plus longtemps. Il croit que je ne l’ai pas remarqué !
.
--- retour
zofia {happy} [salut]: Alors, ma soupe est meilleure que celle de Céleste ?
? 
- Mille fois. | rel zofia 1
  zofia {happy} [rit]: La pauvre ! Elle fait les **plus belles** casseroles du monde, et elle ne sait pas s’en servir.
- Vous croyez aux prévisions ?
  zofia {smirk} [non]: J’ai soixante-dix-neuf ans, et j’en ai entendu beaucoup. La plupart étaient fausses !
.
=== theodora | Théodora Lenk | Directrice du Bureau de prévision
look: f skin=#f7e0d0 hair=long hairColor=#d8c08a top=suit outfit=#4a4f6a accent=#e8ebf5 acc=necklace legs=skirt pants=#363a52 shoes=#1a1b26 body=slim height=1.05
poste: prevision:poste/dossier*60
routine: prevision:poste/dossier*30 ; prevision:x1/dos*18 ; dehors:rue/telephone*4 ; dehors:fontaine/regarde_montre*8
trait: Ne dit jamais « peut-être ».
--- debut
theodora {smirk} [invite]: Vous vouliez me demander si je suis sûre de mes chiffres, n’est-ce pas ?
? 
- Oui.
  theodora {serious} [hausse]: Les gens ne veulent pas savoir si un chiffre est juste. Ils veulent être **rassurés**. Alors je les rassure.
- Non. Je voulais savoir si vous dormez bien. | rel theodora 1
  theodora {surprised} [nuque]: … On ne me demande jamais ça. Non. Pas très bien.
.
? 
- Vous avez déjà eu tort ?
  theodora {serious} [-]: Une fois. J’avais écrit : « entre un et quatre pour cent ». C’était honnête. Mais une usine n’a retenu que le « un », et elle a fermé. Depuis, je ne donne plus qu’un seul chiffre.
- Vous connaissez ma mère ? | rel theodora 1
  theodora {serious} [pense]: Oui. Après cette erreur, elle est venue me voir. Elle m’a dit : « Ce n’est pas votre faute. C’est l’**incertitude** qui fait du mal aux gens. » Elle était la seule à me soutenir.
.
--- retour
theodora {smirk} [regarde_montre]: Vous arrivez plus tôt que prévu.
? 
- Alors votre prévision était fausse.
  theodora {serious} [croise]: … Disons qu’elle était presque juste.
- Vous pourriez de nouveau écrire « entre un et quatre ». | rel theodora 1
  theodora {sad} [-]: Ce serait plus honnête, je le sais. … Partez, maintenant. J’ai du travail.
.
=== emil | Emil Strand | Jeune prévisionniste
look: m skin=#e9c8ae hair=side hairColor=#5b4634 top=sweater outfit=#8a9a5b accent=#f0e6c8 acc=glasses pants=#4a4d57 shoes=#2b2a2d body=slim height=1.0
story: 1
poste: prevision:siege5/ecrit*50
routine: prevision:siege5/ecrit*24 ; prevision:siege1/tablette*16 ; dehors:banc/ecrit*12 ; cafe:siege3/boit|ecrit*16 ; dehors:rue/nuque*4
trait: Refait ses calculs onze fois pour être sûr.
--- debut
emil {worried} [note]: Pardon, vous marchez sur mes calculs ! Je les ai étalés par terre.
? 
- Oh, pardon ! Il y en a beaucoup. | rel emil 1
  emil {surprised} [coeur]: C’est normal, je les refais onze fois. Je préfère être sûr.
- Vous avez l’air inquiet.
  emil {worried} [nuque]: J’ai toujours l’air inquiet. Mais aujourd’hui, je le suis vraiment.
.
? 
- Vous aimez votre travail ?
  emil {serious} [explique]: Avant, oui. Une bonne prévision dit : « Voilà ce que je crois, et voilà **de combien** je peux me tromper. » Mais ici, on m’interdit d’écrire la deuxième partie.
- Pourquoi rester ? | rel emil 1
  emil {tired} [soupire]: Mon oncle Ivo est mineur à Solyra. Il m’a dit : « Si les gens honnêtes partent, il ne restera que les autres. »
.
--- tiroir | si fait('8.5')
emil {determined} [dossier]: J’ai gardé une copie de toutes les enveloppes. Il y en a cinquante-deux. Je les ai cachées chez Zofia.
? 
- C’est courageux. | rel emil 1
  emil {worried} [nuque]: J’ai tellement peur que j’en suis malade. C’est encore du courage, ça ?
  sora {tender} [oui]: Oui. C’est même exactement ça, le courage.
- Attention à vous.
  emil {serious} [oui]: Merci. Je fais attention.
.
--- retour
emil {happy} [salut]: Bonjour ! Je suis très content de vous voir. Et j’en suis sûr à **cent pour cent** !
? 
- Moi aussi, Emil. | rel emil 1
  emil {tender} [bouche]: Oh. Merci. Ça me fait très plaisir.
- L’inflation, c’est toujours trois pour cent ?
  emil {serious} [note]: Un peu plus, maintenant : trois et demi. Parce que tout le monde **croit** qu’elle sera de cinq.
.
=== priya | Priya Nair | Livreuse, trois emplois
look: f skin=#a86c45 hair=ponytail hairColor=#15100e top=jacket outfit=#2f9d8a accent=#ffd166 acc=helmet legs=pants pants=#2c3440 shoes=#e2503c body=slim height=0.98 back=backpack
vite: 1.7
poste: dehors:arret
routine: dehors:arret/telephone*6 ; dehors:rue/colis*2 ; dehors:porte/colis*5 ; cafe:client1/prend*5 ; dehors:etal/colis*5 ; dehors:banc/etire*7
trait: Livre des colis toute la journée. A trois emplois.
--- debut
priya {determined} [colis]: Je suis en retard ! Mais je vous écoute, parlez vite !
? 
- Trois emplois ?!
  priya {serious} [compte]: Oui : je livre le matin, l’après-midi et le soir. Les statistiques disent que « j’ai un emploi ». Mais elles ne disent pas que je suis épuisée.
- Je porte ce colis avec vous. | rel priya 1
  priya {surprised} [coeur]: … Merci ! Personne ne fait jamais ça. C’est au troisième étage, la porte bleue.
.
? 
- Vous aimeriez faire autre chose ?
  priya {tender} [pense]: Un travail avec des horaires fixes. Et une soirée libre. Une **vraie**, sans rien à faire.
- Quand vous reposez-vous ? | rel priya 1
  priya {smirk} [hausse]: Quand le feu est rouge.
.
--- retour
priya {happy} [salut]: Hé, c’est vous ! La dernière fois, vous m’avez fait gagner quatre minutes. Je vous les offre !
? 
- Alors, asseyons-nous. | rel priya 1
  priya {tender} [soupire]: Bonne idée ! Ça fait des mois que je ne me suis pas assise sur un banc.
- Du nouveau ?
  [si fait('8.4')]
  priya {happy} [lettre]: Oui ! Lina m’a trouvé un travail à l’usine, avec des **horaires fixes** ! Mardi soir, je n’ai rien fait du tout. C’était génial.
  [sinon]
  priya {tired} [telephone]: Un quatrième emploi ! Je n’ai plus le temps de dormir.
  [fin]
.
=== raoul | Raoul Desmarais | Éclusier du canal
look: m skin=#cf9670 hair=long hairColor=#8b8178 beard=full old=1 top=sweater outfit=#35506b accent=#e6d9b8 acc=beret pants=#4a4437 shoes=#2f2a22 body=broad
vite: 0.8
poste: dehors:quai
routine: dehors:quai/croise|montre*24 ; dehors:banc/mange*18 ; dehors:rue/dos*5 ; cafe:siege9/boit*18 ; dehors:plante/arrose*8
trait: Fait monter et descendre les bateaux du canal. Ne se presse jamais.
--- debut
raoul {serious} [montre]: Doucement ! Un bateau ne peut pas changer de niveau d’un coup. Il faut fermer une porte, attendre que l’eau monte, puis ouvrir l’autre.
? 
- Ça prend du temps ?
  raoul {smirk} [hausse]: Dix-huit minutes. Les gens s’énervent, mais ça ne sert à rien : l’eau monte à sa vitesse.
- Comme les prix, qui changent lentement ! | rel raoul 1
  raoul {surprised} [croise]: Ah, moi, je ne connais que les bateaux.
.
? 
- Vous n’êtes jamais pressé ? | rel raoul 1
  raoul {tender} [pense]: Une fois. J’ai voulu aller trop vite, et la porte s’est cassée. Le canal a été fermé trois jours. Depuis, je prends mon temps.
- Que pensez-vous des cinq pour cent affichés partout ?
  raoul {serious} [montre_haut]: C’est comme si on ouvrait toutes les portes en même temps. Après, on s’étonne que ça déborde !
.
--- retour
raoul {happy} [salut]: Le prochain bateau arrive dans onze minutes. Asseyez-vous !
? 
- (S’asseoir et regarder l’eau) | rel raoul 1
  raoul {peace}: Regardez bien. On dirait qu’il ne se passe rien. Mais l’eau monte, tout doucement.
- Comment va votre fille ?
  raoul {happy} [coeur]: Elle est devenue capitaine ! Elle passe ici tous les jours, à seize heures dix. Et elle attend dix-huit minutes, comme tout le monde !
.
=== norbert | Norbert Quille | Cuisinier de la Cantine des Écluses
look: m skin=#f4cdb2 hair=buzz hairColor=#b0593a beard=full top=tshirt outfit=#e9e4da accent=#a3312c acc=cap pants=#4d5560 shoes=#2a2522 body=broad height=1.08
poste: cafe:x1/remue*50
routine: cafe:x1/remue|verre*36 ; cafe:x3/table|balaie*14 ; dehors:etal/achat*10 ; dehors:porte/essuie*8
trait: Nourrit quatre cents personnes par jour, avec le même menu depuis onze ans.
--- debut
norbert {happy} [table]: Lundi, des lentilles. Mardi, des lentilles avec un œuf. Mercredi, des lentilles !
? 
- Pourquoi toujours le même menu ?
  norbert {serious} [explique]: Quand tout change autour d’eux, les gens sont contents de retrouver quelque chose qui ne change pas.
- Des lentilles, s’il vous plaît ! | rel norbert 1
  norbert {happy} [tend]: Voilà ! Trois écus. Le même prix depuis onze ans !
.
? 
- Comment faites-vous, si tout augmente ?
  norbert {worried} [bouche]: Je fais des portions un peu plus petites chaque année. Ne le dites à personne ! Mais Marco l’a remarqué. Il a mesuré son assiette.
- Tout le monde mange ici ? | rel norbert 1
  norbert {tender} [montre]: Oui, les patrons, les ouvriers, les chômeurs. Et ceux qui ne peuvent pas payer, je leur offre le repas.
.
--- retour
norbert {happy} [salut]: {nom} ! Vous venez manger, ou vous venez discuter ?
? 
- On mange. | rel norbert 1
  norbert {happy} [remue]: Des lentilles !
  sora {smirk}: Avec un œuf ?
  norbert {surprised}: Ah non ! L’œuf, c’est le **mardi**.
- Discuter. Et vos prix ?
  [si vu('norbert') > 3]
  norbert {tired} [croise]: Trois écus dix. J’ai tenu onze ans, mais j’ai dû augmenter un peu. Un client a écrit sous l’étiquette : « On comprend. »
  [sinon]
  norbert {worried} [nuque]: Mon livreur a augmenté ses prix de cinq pour cent, « comme à la télé ». Moi, je tiens encore. Mais pas pour longtemps.
  [fin]
.
`);
