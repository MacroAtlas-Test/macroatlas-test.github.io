/* Habitants de Bourselac */
window.MV.habitants('bourse', String.raw`
=== camille | Camille Ferrand | Architecte
look: f skin=#f2d1b3 hair=short hairColor=#7b3f24 top=jacket outfit=#3d5a57 accent=#e7a94a acc=scarf legs=pants pants=#4a4a52 shoes=#6b3f27 body=regular
story: 1
poste: atelier:planche1/ecrit*60
routine: atelier:planche1/ecrit|loupe*30 ; atelier:canape/dossier*14 ; dehors:rue/dos*4 ; dehors:fontaine/ecrit*12 ; cafe:siege8/telephone*14
trait: Dessine des immeubles. Ajoute toujours un petit chien dans ses maquettes.
--- debut
camille {serious} [loupe]: Attention où vous marchez, il y a des maquettes par terre !
? 
- Pourquoi des petits chiens dans vos maquettes ? | rel camille 1
  camille {tender} [montre]: Petite, j’habitais au septième étage, et on n’a jamais pu avoir de chien. Alors j’en mets un dans chacun de mes projets. Il s’appelle Virgule.
- Votre projet est vraiment bloqué ?
  camille {angry} [compte]: Oui. Le taux est monté à cinq et demi, et la banque ne me répond plus. Trois cent douze familles attendent leur logement. Elles m’écrivent, et je n’ose plus ouvrir les lettres.
.
? 
- Pourquoi ne pas construire plus petit ?
  camille {serious} [explique]: Un projet comme ça se rembourse sur vingt-cinq ans. Si le taux monte d’un seul point, ça coûte autant qu’un étage entier !
- Vous devriez ouvrir une de ces lettres. | rel camille 1
  camille {worried} [lettre]: … « Bonjour, madame. Est-ce que le petit chien existe en vrai ? Mon fils voudrait savoir. »
  ~ 0.6
  camille {tender} [essuie_larme]: Bon. Donnez-moi un crayon, je me remets au travail.
.
--- chantier | si fait('7.4')
[si choix.islm === 'taux']
camille {happy} [dossier]: Les trois premiers bâtiments sont commencés ! Ce matin, je me suis promenée toute seule dans les futures chambres.
[sinon]
[si choix.islm === 'masse']
camille {worried} [telephone]: Le chantier avance, mais petit à petit. Chaque matin, j’attends de savoir si je peux continuer.
[sinon]
camille {tired} [croise]: J’ai gardé une seule grue. Les gens d’ici lui ont même donné un prénom !
[fin]
[fin]
? 
- Et le petit chien ? | rel camille 1
  camille {happy} [rit]: J’en ai adopté un vrai, au refuge ! Je l’ai appelé Virgule.
- Vous m’en voulez ?
  camille {serious} [non]: Non. Vous m’avez expliqué ce que le modèle disait, et aussi ce qu’il ne disait pas. C’est honnête.
.
--- retour
camille {happy} [salut]: Vous tombez bien ! Cette fenêtre, je la mets au soleil, ou sur la cour ?
? 
- Au sud ! | rel camille 1
  camille {smirk} [ecrit]: Très bien ! Une famille aura chaud grâce à vous.
- Sur la cour, pour surveiller les enfants. | rel camille 1
  camille {tender} [ecrit]: … C’est gentil d’y penser. Je note !
.
=== jeanne | Jeanne Aubert | Gouverneure de la Banque centrale
look: f skin=#8a5a3b hair=afro hairColor=#d9d6d0 old=1 top=suit outfit=#1f2f4a accent=#d9b44a acc=necklace legs=skirt pants=#1b273c shoes=#14161c body=slim height=1.04
story: 1
la: !MV.done('8.6') || MV.chapterDone(9)
poste: banque:poste/dossier*60
routine: banque:poste/dossier|ecrit*30 ; banque:x4/croise|pense*12 ; dehors:fontaine/dos*10 ; cafe:siege11/lit*14 ; dehors:rue/regarde_montre*4
trait: Choisit chaque mot avec soin. Nourrit les canards en secret.
--- debut
jeanne {serious} [-]: Avant de commencer : je ne parle ni des taux, ni de la météo, ni de ma santé. Tout ce que je dis fait bouger les prix.
? 
- Je voulais juste vous dire bonjour. | rel jeanne 1
  jeanne {surprised} [coeur]: … Bonjour. Merci. D’habitude, quand on me parle, c’est pour me soutirer une information.
- Vous avez le droit de rire, parfois ?
  jeanne {smirk} [bouche]: Une fois par an, et en secret ! La dernière fois que j’ai ri en public, la Bourse a monté de trois pour cent.
.
? 
- Est-ce que c’est lourd, de décider pour tout le monde ?
  jeanne {serious} [pense]: Oui. Je ne décide que d’**un seul chiffre**, le taux d’intérêt. Mais il change la vie de tout le monde.
- Que faites-vous pour vous détendre ? | rel jeanne 1
  jeanne {happy} [ecoute]: Je nourris les canards. Tous les jours, à la même heure. Maintenant, ils arrivent cinq minutes avant moi ! C’est ça, la confiance : ils savent ce que je vais faire.
.
--- voix | si fait('7.6')
jeanne {tender} [-]: J’ai réécouté l’enregistrement. Votre mère avait posé la bonne question.
? 
- Mais pas donné la bonne réponse ?
  jeanne {serious} [explique]: Non. Elle veut **deviner** ce que les gens vont faire. Moi, je préfère leur dire ce que **je** vais faire. Comme ça, ils me font confiance.
- Merci de m’avoir laissé l’écouter. | rel jeanne 1
  jeanne {tender} [main_epaule]: Je vous en ai fait faire une copie. Gardez-la.
.
--- retour
jeanne {smirk} [regarde_montre]: Il est presque dix-sept heures dix. Excusez-moi, on m’attend.
? 
- Avec les canards ? | rel jeanne 1
  jeanne {serious} [-]: Je n’ai rien dit.
  jeanne {happy}: … Il y a sept petits.
- Un mot sur les taux ?
  jeanne {smirk} [non]: C’est affiché dans l’entrée !
.
=== fabien | Fabien Lacombe | Ministre des Finances
look: m skin=#f4d2b8 hair=curly hairColor=#a5662f top=suit outfit=#6a3f52 accent=#f0c95a acc=tie pants=#4c2f3d shoes=#2b1d22 body=round
story: 1
la: !MV.chapterDone(9)
poste: finances:poste/dossier*50
routine: finances:poste/dossier|front*24 ; dehors:etal/achat|mange*10 ; dehors:rue/telephone*4 ; cafe:siege5/mange*22 ; dehors:fontaine/explique*10
trait: Promet tout à tout le monde. Apprend à dire non.
--- debut
fabien {happy} [serre_main]: Un impôt en moins ? Une route en plus ? Demandez-moi quelque chose, je dis oui !
? 
- Vous dites oui à tout le monde ?
  fabien {worried} [nuque]: Oui, et c’est terrible ! J’ai promis **onze** piscines. Et il n’y a que neuf villages.
- Pourquoi avoir choisi ce métier ? | rel fabien 1
  fabien {tender} [coeur]: Ma mère tenait une cantine, et elle ne laissait personne repartir le ventre vide. Je voulais faire pareil. Mais j’avais oublié qu’il faut aussi **payer** la nourriture.
.
--- ardoise | si fait('7.5')
fabien {happy} [note]: Regardez ma main, j’y ai écrit la formule ! « Ce que l’État dépense en trop, il faut l’emprunter, ou fabriquer de la monnaie. » Je la relis tous les jours.
? 
- Et les onze piscines ? | rel fabien 1
  fabien {serious} [compte]: J’ai rappelé tous les maires. On construira une piscine par an, et j’ai expliqué **comment** on va les payer. Il y en a un qui a pleuré de joie !
- Vous avez déjà pensé à refuser ?
  fabien {surprised} [bouche]: J’ai essayé hier, devant mon miroir. C’est très difficile !
.
--- retour
fabien {happy} [salut]: {nom} ! Vous prenez un croissant ? C’est moi qui paie. **Moi**, pas le ministère !
? 
- Avec plaisir. | rel fabien 1
  fabien {happy} [tend]: Tenez ! Et je le note dans mon carnet de dépenses. Je note tout, maintenant.
- Comment va le budget ?
  fabien {worried} [dossier]: Je le regarde tous les soirs. On commence à se comprendre, lui et moi.
.
=== ilan | Ilan Sorek | Opérateur de marché, 23 ans
look: m skin=#dba97f hair=short hairColor=#1f1a18 top=suit outfit=#38507a accent=#7fd1ae acc=headphones pants=#2b3b59 shoes=#191a20 body=slim height=1.02
vite: 1.25
poste: marches:x1/telephone*50
routine: marches:x1/telephone|montre_haut*24 ; marches:x3/tablette|visage*12 ; dehors:rue/telephone*3 ; cafe:client1/boit*8 ; dehors:ecran/regarde_montre*6
trait: Achète et vend toute la journée. Toujours pressé.
--- debut
ilan {worried} [telephone]: Vite ! Plus que soixante secondes ! Non, cinquante-huit !
? 
- Respire. | rel ilan 1
  ilan {surprised} [coeur]: … Oh. Ça fait du bien. Merci.
- Que se passe-t-il dans cinquante-huit secondes ?
  ilan {serious} [explique]: Peut-être rien ! Mais tout le monde **croit** qu’il va se passer quelque chose. Alors tout le monde achète ou vend, et du coup, il se passe quelque chose !
.
? 
- Tu aimes ce métier ?
  ilan {happy} [explique]: J’adore ! Hier, en une minute, j’ai gagné autant que mon père en un an. … Et je l’ai reperdu en deux minutes. Lui, il est facteur, et il n’a jamais rien perdu.
- Tu as des amis, ici ? | rel ilan 1
  ilan {sad} [nuque]: Solange. Elle a soixante et onze ans. Elle m’apporte de la soupe et elle me dit d’être patient. Je ne l’écoute jamais, mais la soupe est très bonne.
.
--- retour
ilan {happy} [salut]: J’ai réussi à attendre, hier ! Quatre minutes **entières** !
? 
- Et alors ? | rel ilan 1
  ilan {happy} [victoire]: Le prix a baissé. J’ai économisé beaucoup d’argent en ne faisant **rien** ! Personne ne nous apprend ça.
- Tu as branché ton téléphone ?
  ilan {smirk} [telephone]: Oui. Le problème, c’est que maintenant, il sonne.
.
=== solange | Solange Mirabel | Gérante de fonds, spécialiste des parapluies
look: f skin=#efd0b6 hair=bob hairColor=#dfe3e8 old=1 top=suit outfit=#6d3b47 accent=#e9d9b2 acc=glasses legs=skirt pants=#4f2b35 shoes=#241519 body=slim height=0.98
poste: marches:x2/croise*50
routine: marches:x2/croise|lit*26 ; marches:x3/pense*12 ; dehors:plante/arrose*8 ; dehors:banc/lit*16 ; cafe:siege7/boit*14
trait: A déjà vécu sept grandes crises. Reste toujours calme.
--- debut
solange {smirk} [livre]: J’ai connu sept crises financières. Et à chaque fois, les gens disent : « Cette fois, c’est différent. »
? 
- Vous n’avez jamais tout perdu ?
  solange {serious} [oui]: Si, une fois, à trente ans. J’avais mis tout mon argent au même endroit. Ne faites jamais ça.
- Quel est votre secret ? | rel solange 1
  solange {smirk} [precise]: J’achète des parapluies quand il fait beau, parce qu’ils ne coûtent presque rien. Et je les vends quand il pleut !
.
? 
- Pourquoi aider Ilan ?
  solange {tender} [soupire]: Il me rappelle mon fils. Il est parti vivre à Port-Créance, et il ne m’écrit presque plus.
- Vous pourriez lui écrire, vous. | rel solange 1
  solange {surprised} [lettre]: … Qu’est-ce que je risque ? Le prix d’un timbre. Vous avez raison. Je vais le faire.
.
--- retour
solange {smirk} [ecoute]: Tout le monde est content, les prix montent. C’est le moment d’acheter des parapluies !
? 
- Des nouvelles de votre fils ? | rel solange 1
  solange {happy} [lettre]: Il m’a répondu ! « Maman, il fait beau. Je répare des grues. J’ai un chat. Tu peux venir. » Vous vous rendez compte ? Je peux venir !
- La courbe se redresse ?
  solange {serious} [montre_haut]: Oui, un peu. C’est bon signe.
.
=== theophile | Théophile Pinchon | Boulanger à la retraite
look: m skin=#f3c9aa hair=balding hairColor=#cfc8bd beard=mustache old=1 top=sweater outfit=#8c6b3f accent=#f1e3bd acc=cap pants=#5b5247 shoes=#3a2d22 body=round height=0.96
poste: banque:client2/sac*40
routine: banque:client1/lettre|sac*18 ; dehors:banc/joint|compte*14 ; cafe:siege10/compte*12 ; dehors:rue/regarde_montre*4 ; dehors:etal/pain*10
trait: A très peur que sa banque ferme. Cache son argent partout.
--- debut
theophile {worried} [bouche]: Chut ! Parlez moins fort. On pourrait nous entendre !
? 
- Qui ça, « ils » ?
  theophile {serious} [cherche]: Je ne sais pas. C’est bien ça qui m’inquiète !
- Vous avez vécu une crise, autrefois ? | rel theophile 1
  theophile {sad} [visage]: J’avais huit ans. Mon père a fait la queue toute la journée pour retirer ses économies. Quand son tour est arrivé, la banque a **fermé**. Il avait tout perdu. Je n’ai jamais oublié.
.
? 
- Cette banque-ci ne fermera pas. | rel theophile 1
  theophile {worried} [nuque]: C’est ce qu’on lui avait dit aussi. Mais vous avez l’air sincère. Merci.
- Où cachez-vous vos économies ?
  theophile {smirk} [croise]: Ha ! Je ne vous le dirai pas ! … Au fait, vous n’auriez pas vu une boîte à biscuits bleue ?
.
--- retour
theophile {happy} [salut]: J’ai retrouvé ma boîte bleue ! Elle était cachée dans la boîte rouge !
? 
- Et si vous la remettiez à la banque ? | rel theophile 1
  [si fait('7.6')]
  theophile {tender} [oui]: C’est fait ! Madame Jeanne m’a donné sa parole. **Et** un lingot en chocolat.
  [sinon]
  theophile {worried} [sac]: D’accord, mais seulement la moitié. L’autre moitié reste avec moi.
  [fin]
- Vous faites encore du pain ? | rel theophile 1
  theophile {happy} [pain]: Oui, la nuit ! Pour les canards de madame Jeanne. Mais ne le lui dites pas.
.
=== samia | Samia Haddad | Guichetière à la Banque centrale
look: f skin=#cf9d76 hair=long hairColor=#2a1a16 top=suit outfit=#2f5b57 accent=#ecd08a acc=earrings legs=pants pants=#24423f shoes=#1a1c1c body=regular
poste: banque:comptoir1/billets*50
routine: banque:comptoir1/billets|ecrit*36 ; banque:x4/dossier*10 ; dehors:banc/mange*12 ; cafe:siege2/telephone*12 ; dehors:rue/etire*4
trait: Compte les billets et rassure les gens.
--- debut
samia {tired} [billets]: Quatre-vingt-dix-huit, quatre-vingt-dix-neuf, cent. Bonjour ! Vous voulez retirer, déposer, ou juste parler ?
? 
- De parler. | rel samia 1
  samia {happy} [invite]: Excellent choix ! C’est gratuit.
- Vous voyez passer beaucoup de peur ?
  samia {serious} [oui]: Oui, tous les jours. Les gens tiennent leur reçu tellement fort qu’il est tout froissé.
.
? 
- Que leur dites-vous ?
  samia {tender} [explique]: Je compte leurs billets **lentement**, en souriant. Quand ils voient que je ne suis pas pressée, ils se calment.
- Votre rêve, à vous ? | rel samia 1
  samia {smirk} [bouche]: Ouvrir un guichet où on dépose ses soucis. On les laisse là, et on repart sans.
.
--- retour
samia {happy} [salut]: Guichet numéro un. On dépose ici ses billets… ou ses soucis !
? 
- Je dépose un souci. | rel samia 1
  samia {serious} [tape]: … Voilà, c’est noté. Vous pouvez repartir {léger|légère} !
- La file a diminué, non ?
  [si fait('7.6')]
  samia {happy} [oui]: Oui ! Onze personnes ce matin, et huit sont venues **déposer** leur argent. Les gens reprennent confiance !
  [sinon]
  samia {tired} [soupire]: Non. Elle continue juste derrière le coin de la rue.
  [fin]
.
=== cyprien | Cyprien Tournel | Garçon de café, futur patron
look: m skin=#b77b52 hair=slick hairColor=#1c1411 beard=mustache top=suit outfit=#f2efe6 accent=#22262e acc=bowtie pants=#22262e shoes=#15161a body=slim height=1.05
vite: 1.1
poste: cafe:x1/verre*40
routine: cafe:x1/verre|essuie*26 ; cafe:x2/note*12 ; cafe:x3/tasse*12 ; dehors:porte/balaie*10 ; dehors:etal/achat*6
trait: Rêve d’acheter le café où il travaille.
--- debut
cyprien {happy} [note]: Table quatre, un café. Table six, deux thés. Et pour vous ?
? 
- Vous écoutez toutes les conversations ?
  cyprien {smirk} [hausse]: Je ne fais pas exprès ! Les gens parlent devant moi comme si je n’étais pas là.
- Un chocolat, et votre histoire. | rel cyprien 1
  cyprien {surprised} [coeur]: … Mon histoire ? J’économise pour acheter ce café. Il me manque quarante mille écus. Mais chaque année, son prix monte aussi vite que mes économies !
.
? 
- Vous courez, et vous n’avancez pas. | rel cyprien 1
  cyprien {happy} [rit]: Exactement ! Et avec un plateau dans les mains !
- Vous n’avez pas demandé de prêt ?
  cyprien {serious} [non]: Si. Le banquier était assis juste là, à la table deux. Il a dit non, et il m’a demandé l’addition.
.
--- retour
cyprien {happy} [appelle]: Je vous ai gardé la table près de la fenêtre !
? 
- Et votre projet d’acheter le café ? | rel cyprien 1
  [si fait('7.5')]
  cyprien {happy} [lettre]: Ça avance ! Le ministre m’a payé, et un **vendredi**, en plus ! La propriétaire veut bien en reparler au printemps.
  [sinon]
  cyprien {smirk} [compte]: Il me manque encore trente-neuf mille huit cents écus. Petit à petit !
  [fin]
- Que dit-on, aux tables ?
  cyprien {serious} [bouche]: À la table neuf, on dit que les prix vont monter. La table dix l’entend et s’inquiète. Et la table onze augmente déjà ses prix ! C’est comme ça que ça commence.
.
=== clemence | Clémence Vasseur | Archiviste sonore
look: f skin=#f6dcc9 hair=bun hairColor=#c65f3a top=sweater outfit=#7a6aa0 accent=#f3e0a8 acc=headphones legs=skirt pants=#54497a shoes=#33293f body=round
poste: banque:x4/ecoute*50
routine: banque:x4/ecoute|note*30 ; banque:x3/colis*10 ; dehors:fontaine/ecoute*12 ; dehors:kiosque/ecoute*7 ; cafe:siege4/ecoute*14
trait: Enregistre tous les sons et les garde dans des boîtes.
--- debut
clemence {happy} [ecoute]: Oh ! Refaites ce bruit, avec votre manteau. J’adore !
? 
- (Refaire le bruit) | rel clemence 1
  clemence {happy} [applaudit]: Merci ! Je l’ajoute à ma collection.
- Vous enregistrez tout ?
  clemence {serious} [explique]: Oui : les discours, les réunions, même les ascenseurs ! Un chiffre ne dit pas tout. Mais une voix, on entend si elle **tremble**.
.
? 
- Quel est votre plus beau son ? | rel clemence 1
  clemence {tender} [coeur]: Un silence. Pendant la crise, on a demandé à l’ancien gouverneur : « Est-ce que vous savez quoi faire ? » Il n’a rien dit pendant onze secondes. Et puis il a répondu : « **Non.** »
- Vous n’êtes pas trop seule, avec vos cassettes ?
  clemence {smirk} [hausse]: Seule ? J’ai quatre mille voix dans mes armoires !
.
--- bande | si fait('7.6')
clemence {tender} [colis]: Je vous ai fait une copie de l’enregistrement. Écoutez bien : juste avant sa dernière phrase, votre mère respire deux fois.
? 
- Qu’est-ce que ça veut dire ? | rel clemence 1
  clemence {serious} [ecoute]: Je crois qu’elle hésitait. Elle espérait peut-être que quelqu’un l’arrêterait.
- Merci, Clémence.
  clemence {tender} [oui]: C’est mon métier : je garde les voix des gens.
.
--- silence | si fait('9.6')
clemence {serious} [colis]: Vous vous souvenez de la cassette vide, avec le nom de votre mère ? Je l’ai écoutée **en entier**. Quarante minutes.
~ 0.6
clemence {tender} [ecoute]: Tout à la fin, on entend un téléphone qu’on décroche. Quelqu’un respire. Et une toute petite voix dit : « Papa ? »
? 
- (Ne rien dire) | flag bande_papa | rel clemence 1
  ~ 1
  clemence {sad} [-]: Et puis elle raccroche. C’est tout. Elle voulait appeler Hector, et elle n’a pas osé lui parler.
- Quand a-t-elle été enregistrée ? | flag bande_papa
  clemence {serious} [loupe]: Il y a onze ans. Un dimanche.
.
--- retour
clemence {happy} [ecoute]: Chut… Vous entendez ? Le soir, quand il fait plus frais, le toit fait « toc ».
? 
- C’est joli. | rel clemence 1
  clemence {happy}: Vous trouvez aussi ? D’habitude, tout le monde s’en moque !
- Vous avez d’autres enregistrements de ma mère ?
  clemence {worried} [non]: J’en ai un autre, avec son nom sur la boîte. Mais on n’entend rien pendant quarante minutes. Je vais l’écouter jusqu’au bout, et je vous dirai si je trouve quelque chose.
.
=== amadou | Amadou Okoye | Cireur de chaussures
look: m skin=#5e3b28 hair=buzz hairColor=#8f8a84 beard=short old=1 top=jacket outfit=#7d5a2c accent=#e9cf96 acc=beanie pants=#3e3a35 shoes=#1a1512 body=regular
poste: dehors:kiosque
routine: dehors:kiosque/essuie*20 ; dehors:banc/essuie*18 ; dehors:fontaine/invite*8 ; dehors:rue/dos*4 ; cafe:siege9/lit*14
trait: Devine si l’économie va bien en regardant les chaussures des gens.
--- debut
amadou {happy} [essuie]: Vos chaussures sont usées à l’avant. Ça veut dire que vous courez beaucoup !
? 
- On voit tout ça sur une chaussure ?
  amadou {smirk} [explique]: Et même plus ! Quand tout va bien, les gens achètent des chaussures neuves. Quand ça va mal, ils font cirer les vieilles. Et quand ça va **très** mal, je n’ai plus de clients.
- Vous ne voulez pas vous asseoir, vous aussi ? | rel amadou 1
  amadou {surprised} [coeur]: … Ça fait quarante ans que je propose cette chaise aux autres. C’est la première fois qu’on me la propose à moi. Merci !
.
? 
- Vous donnez des conseils de placement ?
  amadou {serious} [non]: Jamais ! Un jour, un homme m’en a demandé un. J’ai répondu : « Mettez-vous au soleil. » Il a acheté des **panneaux solaires**. Il est devenu très riche !
- Cirez les miennes, s’il vous plaît. | rel amadou 1
  amadou {happy} [essuie]: Et voilà ! Elles brillent.
.
--- retour
amadou {happy} [salut]: Ce matin, j’ai vu trois personnes avec des chaussures **neuves** ! L’économie repart, doucement.
? 
- Votre indicateur est meilleur que beaucoup d’autres. | rel amadou 1
  amadou {smirk} [bouche]: Chut ! Ne le dites à personne, ils me demanderaient d’écrire des rapports.
- Bonne journée, Amadou.
  amadou {tender} [oui]: Bonne journée ! Et prenez soin de vos chaussures !
.
`);
