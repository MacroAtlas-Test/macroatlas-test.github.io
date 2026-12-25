/* Habitants de Chronopolis */
window.MV.habitants('chrono', String.raw`
=== salim | Salim Benhadj | Monteur licencié
look: m skin=#c68f63 hair=short hairColor=#241812 beard=stubble top=jacket outfit=#4f6377 accent=#e0a85a acc=scarf pants=#3a3f47 shoes=#2a211a body=regular
story: 1
poste: dehors:banc
routine: dehors:banc/mange|pense*20 ; dehors:ecran/croise|pense*8 ; agence:x5/lettre*14 ; logis:table0/lit*18 ; usine:x1/marteau|essuie*20
trait: Sait réparer n’importe quelle machine. N’ose pas demander de l’aide.
--- debut
salim {smirk} [regarde_montre]: Je suis en pause. Depuis que l’usine a fermé.
? 
- Qu’est-ce que vous faites, sur ce banc ?
  salim {tired} [hausse]: Je regarde les gens passer. Ceux qui marchent vite ont un travail. Avant, moi aussi, je marchais vite.
- Vous voulez partager mon sandwich ? | rel salim 1
  salim {surprised} [coeur]: … C’est vrai ? Il est à quoi ?
  sora {smirk}: Au fromage.
  salim {happy} [mange]: Alors on va bien s’entendre !
.
? 
- Quinze ans à la Méridienne… Que montiez-vous ? | rel salim 1
  salim {happy} [explique]: Des horloges de clocher. Celle de l’hôpital, c’est moi qui l’ai montée. Quand ma fille est née, c’est **mon** horloge qui a sonné.
- Vous en voulez à votre patron ?
  salim {serious} [non]: Perrin ? Il pleurait en nous annonçant la nouvelle. J’aurais préféré qu’il soit méchant : ce serait plus facile de lui en vouloir.
.
--- jeudi | si fait('6.4')
salim {happy} [marteau]: Aujourd’hui, on a réparé quatorze grille-pain, deux vélos et une boîte à musique !
? 
- L’atelier du jeudi marche bien ! | rel salim 1
  salim {tender} [oui]: Ça ne paie pas le loyer. Mais quand Aya me demande où je vais, je peux lui dire **la vérité**.
- Et le reste de la semaine ?
  salim {tired} [lettre]: Je cherche du travail. J’ai envoyé trente et une lettres. J’ai reçu quatre réponses.
.
--- retour
salim {happy} [salut]: Alors, vous savez pourquoi les gens n’achètent plus ?
? 
- Je crois qu’ils ont peur de dépenser. | rel salim 1
  salim {smirk}: C’est vrai. Chez nous aussi, on garde le peu qui nous reste. Et si tout le monde fait ça, plus personne n’a de travail.
- Comment va Aya ? | rel salim 1
  salim {tender} [coeur]: Très bien ! Elle veut devenir horlogère. Ou panda. Elle hésite encore.
.
=== nadia | Nadia Ferhat | Analyste au Bureau de la conjoncture
look: f skin=#b07b52 hair=bun hairColor=#1d1512 top=sweater outfit=#2f4a5f accent=#e0a85a acc=glasses legs=pants pants=#2a2f38 shoes=#1b1b1f body=slim
story: 1
poste: bureau:poste/tape*60
routine: bureau:poste/tape|note*30 ; bureau:x2/tablette|croise*14 ; dehors:ecran/pense*8 ; tour:droite/ecoute*10 ; cafe:siege3/boit*14
trait: Compte tout, tout le temps, pour savoir si l’économie va mieux.
--- debut
nadia {serious} [note]: Ne bougez pas ! Vous êtes la trois cent douzième personne à passer ici depuis midi. Hier, il y en avait quatre cent six.
? 
- Vous comptez les passants ?
  nadia {serious} [precise]: Oui. Les vrais chiffres de l’économie arrivent trois mois trop tard. Alors je compte les passants et les camions : ça me donne une idée **tout de suite**.
- C’est votre manière de vous détendre ? | rel nadia 1
  nadia {surprised} [nuque]: … Oui. Il y en a qui font du sport, moi je compte.
.
? 
- Pourquoi ce métier ?
  nadia {serious} [pense]: Mon père prédisait l’avenir dans le marc de café. Il se trompait une fois sur deux, et les gens l’adoraient ! Moi, je veux faire mieux, avec de vrais chiffres.
- Vous n’avez pas peur, face à Delorme ? | rel nadia 1
  nadia {determined} [croise]: Si, un peu. Mais mes chiffres sont justes, alors je tiens bon.
.
--- onze | si fait('6.2')
nadia {worried} [tablette]: Je repense tout le temps à ces onze institutions. Elles sont toutes parties en même temps. Ça m’empêche de dormir.
? 
- Vous croyez à un complot ?
  nadia {serious} [non]: Pas encore. C’est peut-être un hasard. Ou elles ont peut-être bien deviné. Il faut vérifier tout ça avant d’accuser quelqu’un.
- Reposez-vous, Nadia. | rel nadia 1
  nadia {smirk}: Vous êtes {gentil|gentille}. Mais je veux comprendre !
.
--- retour
nadia [note]: Trois cent quarante-huit passants aujourd’hui : ça remonte ! Ou alors, c’est juste parce qu’il fait beau.
? 
- Vous tenez compte de la météo, j’espère ! | rel nadia 1
  nadia {happy} [rit]: Bien sûr ! … Enfin quelqu’un qui pose la bonne question !
- Je peux vous aider à compter ?
  nadia {tender} [invite]: Avec plaisir ! Prenez le trottoir de gauche. Et ne comptez pas les pigeons.
.
=== aya | Aya Benhadj | Écolière, 8 ans
look: f skin=#c68f63 hair=ponytail hairColor=#241812 top=dress outfit=#d9574a accent=#ffe08a acc=flower legs=skirt pants=#3f5877 shoes=#f1ead9 body=slim height=0.8
vite: 1.15
poste: logis:table1/ecrit*40
routine: logis:table1/ecrit*26 ; dehors:fontaine/jongle*10 ; dehors:horloge/regarde_montre*6 ; dehors:plante/loupe*8 ; dehors:banc/lit*10
trait: Collectionne les vieilles aiguilles d’horloge. Elle en a vingt-trois.
--- debut
aya {happy} [montre]: Tu veux voir ma collection ? Ce sont des aiguilles d’horloge cassées. Les gens les jettent, et moi je les garde.
? 
- Laquelle est ta préférée ? | rel aya 1
  aya {serious} [cherche]: Celle-là, elle est toute tordue. Papa dit qu’elle a essayé de tourner à l’envers !
- Tu fais quoi, avec ?
  aya {happy} [explique]: Des bonshommes ! La grande, c’est papa. La petite, c’est maman.
.
--- sait | si fait('6.3')
aya {serious} [compte]: Papa cherche du travail. Alors j’ai fait des affiches : « MON PAPA RÉPARE TOUT. » J’en ai collé sept !
? 
- C’est une très bonne idée ! | rel aya 1
  aya {happy}: Une dame a déjà téléphoné ! Mais elle voulait faire réparer son **chat**…
- Ton papa les a vues ?
  aya {smirk} [bouche]: Oui. Il est devenu tout rouge. Et il m’a corrigé une faute.
.
--- retour
aya {happy} [salut]: Vingt-quatre ! J’ai une nouvelle aiguille ! Je l’ai trouvée dans la fontaine !
? 
- Elle voulait nager. | rel aya 1
  aya {happy} [rit]: Oui, elle voulait apprendre à nager !
- Tu sais lire l’heure, toi ?
  aya {determined} [hanches]: Oui ! Et même à l’envers. Tu veux que je te montre ?
.
=== yasmine | Yasmine Benhadj | Aide-soignante de nuit
look: f skin=#b98058 hair=wavy hairColor=#2b1b14 top=labcoat outfit=#dfeaf0 accent=#5a86a8 acc=earrings legs=pants pants=#4d6377 shoes=#ffffff body=regular
poste: logis:cuisine/remue*40
routine: logis:cuisine/remue*22 ; logis:canape/lit*24 ; dehors:etal/achat*8 ; dehors:banc/etire*8 ; cafe:siege5/boit*10
trait: Travaille la nuit à l’hôpital. Remarque tout.
--- debut
yasmine {tired} [etire]: Pardon, je suis un peu fatiguée. Je travaille la nuit, et je n’ai pas encore dormi.
? 
- Je peux porter votre sac ? | rel yasmine 1
  yasmine {tender} [soupire]: Oh, merci. C’est très gentil.
- Votre travail est dur ?
  yasmine {serious} [explique]: La nuit, les malades ont peur. Alors je leur dis : « Il est trois heures. Dans quatre heures, il fera jour. » Ça les calme.
.
? 
- Comment tenez-vous, tous les trois ? | si fait('6.3') | rel yasmine 1
  yasmine {serious} [compte]: On a beaucoup moins d’argent. Alors plus de cinéma, et presque plus de viande. Mais on est ensemble, et on se dit tout, maintenant.
- Salim a de la chance de vous avoir. | rel yasmine 1
  yasmine {smirk} [hausse]: Il le sait ! Et moi aussi, j’ai de la chance. Même quand il met du sucre dans la soupe.
- Bonne nuit… enfin, bonne journée !
  yasmine {happy} [rit]: Merci ! Je vais enfin dormir.
.
--- retour
yasmine {tender} [salut]: Il est quinze heures vingt. Tout va bien.
? 
- Merci. Vous avez raison, ça calme. | rel yasmine 1
  yasmine {happy}: Vous voyez ? Ça marche avec tout le monde !
- Dormez un peu, Yasmine.
  yasmine {tired} [oui]: Merci. C’est la chose la plus gentille qu’on m’ait dite cette semaine.
.
=== lou | Lou | Crieuse de journaux, 16 ans
look: f skin=#f0cdae hair=bob hairColor=#b5522d top=hoodie outfit=#3f6b5c accent=#f3d27a acc=cap legs=shorts pants=#4a4038 shoes=#8a2f2a body=slim height=0.94 back=backpack
vite: 1.2
poste: dehors:kiosque
routine: dehors:kiosque/journal|appelle*12 ; dehors:rue/appelle*5 ; dehors:ecran/lit*7 ; dehors:arret/journal*9 ; cafe:siege9/compte*12 ; dehors:banc/lit*8
trait: Vend le journal dans la rue. Garde les bonnes nouvelles pour elle.
--- debut
lou {determined} [journal]: *Le Quart* ! « La crise va-t-elle durer ? » Un expert dit oui ! Un autre dit non, mais ça, c’est en page neuf.
? 
- Pourquoi en page neuf ?
  lou {smirk} [hausse]: Parce que les bonnes nouvelles, ça ne se vend pas. J’ai essayé : trois journaux vendus. Dont un à ma mère.
- Tu as lu ce que tu vends ? | rel lou 1
  lou {serious} [oui]: Tout ! Et le soir, je découpe les bonnes nouvelles pour les garder. Il n’y en a pas beaucoup.
.
? 
- Quand tu cries « crise », les gens font quoi ? | rel lou 1
  lou {worried} [pense]: Ils achètent le journal… et ils n’achètent plus rien d’autre, parce qu’ils ont peur. Le boulanger m’en veut. Tu crois que c’est **ma faute** ?
  ??
  -- Un peu. Mais ce n’est pas toi qui as créé la crise.
    lou {tender} [soupire]: Tu as raison. Mais j’essaierai de crier un peu moins fort.
  -- Non. Tu dis ce qui se passe. | rel lou 1
    lou {serious} [note]: Oui… Mais je peux le dire sans faire peur aux gens.
  ..
- Tu voudrais faire quoi, plus tard ?
  lou {happy} [montre_haut]: Journaliste ! Écrire les nouvelles, au lieu de les crier.
.
--- retour
lou {happy} [appelle]: Édition spéciale ! {nom} est de retour ! … Personne n’écoute. Les gens ne s’intéressent qu’aux mauvaises nouvelles.
? 
- Tu as une bonne nouvelle, aujourd’hui ? | rel lou 1
  [si fait('6.4')]
  lou {happy} [journal]: Oui ! « Un atelier de réparation ouvre le jeudi. » Et c’est en première page ! J’ai beaucoup insisté.
  [sinon]
  lou {smirk} [cherche]: « Un hérisson traverse la route. Il va bien. » C’est tout ce que j’ai.
  [fin]
- Un exemplaire, s’il te plaît.
  lou {happy} [journal]: Et voilà ! J’ai déjà fait les mots croisés, désolée.
.
=== anatole | Anatole Vrille | Gardien de la Tour des horloges
look: m skin=#ecc7a6 hair=balding hairColor=#e6e2d8 beard=mustache old=1 top=suit outfit=#4b3a4f accent=#d6b25e acc=bowtie pants=#33303a shoes=#1d1a1f body=slim height=1.04
poste: tour:gauche/essuie*50
routine: tour:gauche/essuie|loupe*26 ; tour:table/ecoute*12 ; dehors:horloge/regarde_montre*7 ; dehors:banc/lit*10 ; tour:droite/marteau*12
trait: S’occupe des deux horloges de la tour. Leur parle comme à des amies.
--- debut
anatole {happy} [ecoute]: Vous avez l’air triste. Vous portez quelque chose de lourd ?
? 
- Un médaillon. | rel anatole 1
  anatole {tender} [non]: Non, le médaillon est léger. Je parlais de votre peine.
- Comment connaissiez-vous mon grand-père ? | rel anatole 1
  anatole {happy} [rit]: Il est arrivé un soir, avec sa valise. Il ne voulait plus être économiste. Il a dit : « Je veux réparer des choses qu’on peut vraiment réparer. » Il est resté quatre mois.
.
? 
- Il vous a parlé de ma mère ?
  anatole {serious} [pense]: Une seule fois. Il m’a dit : « Ma fille veut construire un système parfait, où personne n’aurait plus rien à décider. »
  sora {surprised} [bouche]: … Et il trouvait ça drôle ?
  anatole {sad} [non]: Non. Il était très inquiet.
- Pourquoi deux horloges ?
  anatole {happy} [explique]: L’une montre ce qui change vite, l’autre ce qui change lentement. Beaucoup de gens confondent les deux.
.
--- retour
anatole {happy} [montre]: Vous voyez cette petite roue ? Je l’ai appelée Hector. Elle grince, mais elle ne s’arrête jamais.
? 
- (Écouter la petite roue) | rel anatole 1
  sora {tender} [ecoute]: … C’est vrai ! On dirait qu’il fait « hum ».
  anatole {tender}: Toujours. Juste avant de sonner l’heure.
- Merci, Anatole.
  anatole {tender} [salut]: Revenez quand vous voulez. Je suis toujours là.
.
=== delorme | Auguste Delorme | Directeur du Bureau de la conjoncture
look: m skin=#f0cfb4 hair=side hairColor=#8d8378 top=suit outfit=#3c4456 accent=#b9793a acc=glasses pants=#2f3543 shoes=#17181d body=round
poste: bureau:x1/croise*40
routine: bureau:x1/croise|front*16 ; bureau:siege2/dossier*20 ; dehors:rue/telephone*5 ; dehors:ecran/nuque*7 ; cafe:siege12/boit*14
trait: Fait très attention à chaque mot qu’il dit.
--- debut
delorme {serious} [nuque]: Avant de vous répondre : êtes-vous journaliste ?
? 
- Non, pas du tout.
  delorme {tired} [soupire]: Tant mieux. Quand je dis un mot de travers, les gens s’affolent, et la situation empire.
- Peut-être. | rel delorme -1
  delorme {worried} [front]: Alors je ne dirai rien.
.
? 
- Racontez-moi le jour où vous avez annoncé la crise des banques. | rel delorme 1
  delorme {sad} [visage]: Une banque avait un petit problème. Je l’ai écrit dans un rapport. Le lendemain, tout le monde est venu retirer son argent **en même temps**. Aucune banque ne peut survivre à ça. Elle a fermé.
  sora {serious} [pense]: Votre prévision était donc juste.
  delorme {sad} [non]: C’est ce qu’on me dit. Mais si je n’avais rien écrit, elle serait peut-être encore ouverte.
- Pourquoi avoir caché le mot « récession » ?
  delorme {worried} [explique]: Je ne voulais pas le cacher. Je cherchais comment le dire sans faire peur à tout le monde.
.
--- retour
delorme {serious} [dossier]: Nadia a publié « moins cinq virgule huit pour cent ». Je lui avais proposé « presque six ». Elle est fâchée.
? 
- Elle a raison d’être précise. | rel nadia 1
  delorme {smirk} [oui]: Elle a **toujours** raison. C’est très fatigant ! Ne le lui dites pas, mais je voudrais qu’elle me remplace un jour.
- Vous tenez à elle. | rel delorme 1
  delorme {tender} [bouche]: C’est la meilleure. Et elle est plus courageuse que moi.
.
=== oriel | Odile Oriel | Guichetière à l’Agence pour l’emploi
look: f skin=#f2d2ba hair=short hairColor=#9b7b5f top=jacket outfit=#7a5b6b accent=#e8d6b0 acc=necklace legs=skirt pants=#4b3f4a shoes=#2e2529 body=round
poste: agence:x2/ecrit*60
routine: agence:x2/ecrit|tape*36 ; agence:x3/dossier*12 ; dehors:banc/mange*12 ; dehors:rue/etire*4 ; cafe:siege6/boit*10
trait: Se souvient du prénom de chaque personne qu’elle reçoit.
--- debut
oriel {tired} [ecrit]: Votre numéro ? … Non, pardon. **Bonjour !** On recommence.
? 
- Bonjour ! | rel oriel 1
  oriel {happy} [oui]: Voilà, c’est mieux ! Les gens ne sont pas des numéros.
- Combien de dossiers, aujourd’hui ?
  oriel {tired} [compte]: Deux cent huit. J’ai six minutes par personne. C’est beaucoup trop court.
.
? 
- Comment vont les gens que vous recevez ?
  oriel {sad} [soupire]: Ils ont honte, alors qu’ils n’ont rien fait de mal ! Une dame m’a même apporté des gâteaux pour s’excuser de me déranger.
- Et vous, qui s’occupe de vous ? | rel oriel 1
  oriel {surprised} [coeur]: … Un plombier, monsieur Vasco. Il cherche du travail, lui aussi. Mais chaque mardi, il m’apporte une mandarine et il prend de mes nouvelles.
.
--- retour
oriel {happy} [appelle]: Ah, vous revoilà ! Bonjour !
? 
- Des bonnes nouvelles ? | rel oriel 1
  [si fait('6.4')]
  oriel {happy} [dossier]: Oui ! Onze personnes ont trouvé un travail ce matin. **Onze !** Pour fêter ça, j’ai fait sonner la petite cloche.
  [sinon]
  oriel {tired}: Pas vraiment. Douze offres d’emploi, pour quatre mille personnes qui cherchent. Mais la machine à café est réparée, c’est déjà ça.
  [fin]
- Courage, madame Oriel.
  oriel {tender} [oui]: Appelez-moi Odile. Ici, tout le monde a un prénom.
.
=== yannis | Yannis Wern | Diplômé sans poste, violoniste
look: m skin=#f3d6bd hair=long hairColor=#6b4a2f top=sweater outfit=#5b6f4e accent=#e9dcc0 acc=scarf pants=#4b4650 shoes=#3a2e26 body=slim height=1.03
poste: dehors:fontaine
routine: dehors:fontaine/violon*18 ; agence:x6/lettre*12 ; dehors:kiosque/lit*7 ; cafe:siege2/ecrit*18 ; dehors:banc/ecrit*10
trait: Cherche du travail. En attendant, joue du violon dans la rue.
--- debut
yannis {happy} [violon]: Une petite pièce, s’il vous plaît ? C’est pour le musicien !
? 
- Jouez quelque chose de gai. | rel yannis 1
  yannis {smirk} [violon]: C’est déjà un air gai. Mais je le joue lentement, parce que je n’ai pas encore mangé.
- Vous êtes musicien ?
  yannis {tired} [hausse]: Non, ingénieur ! J’étais le meilleur de ma classe. J’ai eu mon diplôme le jour où la crise a commencé. Le lendemain, l’entreprise qui devait m’embaucher a dit **non**.
.
? 
- Vous n’avez vraiment pas eu de chance.
  yannis {serious} [pense]: C’est vrai. Mon frère a le même diplôme, mais il l’a eu un an avant. Il a trouvé un très bon poste. Moi, je serai en retard sur lui pendant des années, juste à cause de la date.
- Pourquoi continuer à jouer ? | rel yannis 1
  yannis {tender} [violon]: Il y a une dame qui s’arrête tous les soirs pour m’écouter. Rien que pour elle, je continue.
.
--- retour
yannis {happy} [salut]: J’ai envoyé quarante-deux lettres pour trouver du travail !
? 
- Une réponse ? | rel yannis 1
  [si fait('6.4')]
  yannis {happy} [lettre]: Oui ! L’hôpital veut me prendre à l’**essai**, pour s’occuper de ses machines ! Et le jeudi, j’aide Salim à l’atelier.
  [sinon]
  yannis {smirk}: Une seule. Ils m’ont dit que j’étais trop diplômé. C’est absurde !
  [fin]
- Rejouez-moi l’air de l’autre fois. | rel yannis 1
  yannis {tender} [violon]: Avec plaisir ! Aujourd’hui, j’ai mangé. Écoutez, il va un peu plus vite.
.
=== perrin | Aldous Perrin | Patron de la Manufacture Méridienne
look: m skin=#e9c3a3 hair=slick hairColor=#5c544c beard=mustache old=1 top=jacket outfit=#6b4a3a accent=#e0c07a acc=tie pants=#3d3530 shoes=#221c18 body=broad
poste: usine:poste/dossier*50
routine: usine:poste/dossier|front*24 ; usine:x2/essuie*14 ; dehors:rue/dos*5 ; cafe:siege11/boit*16 ; usine:x3/ecoute*10
trait: A dû licencier ses ouvriers. Il en dort très mal.
--- debut
perrin {tired} [essuie]: Si vous cherchez du travail, je n’en ai pas. Et si vous venez m’insulter, vous n’êtes pas {le premier|la première}.
? 
- Je viens regarder les machines. | rel perrin 1
  perrin {surprised} [montre_cote]: … Ça me fait plaisir. Celle-ci, c’est la numéro 7. Mon père l’a achetée quand j’étais enfant.
- Pourquoi licencier, si les machines sont bonnes ?
  perrin {serious} [explique]: Parce que personne n’achète. J’ai payé tout le monde pendant quatre mois, sans rien vendre. Un mois de plus, et l’usine fermait **pour toujours**.
.
? 
- Vous l’avez expliqué aux ouvriers ? | rel perrin 1
  perrin {sad} [visage]: J’avais préparé un discours. Mais quand j’ai vu Salim au premier rang, je n’ai pas réussi à le dire.
- Pourquoi ne pas baisser vos prix ?
  perrin {tired} [dossier]: J’ai déjà imprimé quarante mille catalogues, et signé des contrats pour trois ans. Je ne pourrai changer mes prix qu’en janvier. Mais la crise, elle est là **aujourd’hui**.
.
--- retour
perrin {serious} [ecoute]: Vous entendez ? Rien. Quand une usine est silencieuse, ce n’est pas bon signe.
? 
- Et le jeudi ? | si fait('6.4') | rel perrin 1
  perrin {tender} [bouche]: Le jeudi, il y a du bruit, et des gens qui rient. Je les écoute depuis mon bureau. Ça me fait du bien.
- Tenez bon, monsieur Perrin. | rel perrin 1
  perrin {tired} [oui]: Merci. J’ai reçu une commande hier ! Une petite. Mais c’est la première depuis des mois.
.
=== roza | Roza Halm | Patronne du Quart d’Heure
look: f skin=#f1c9a8 hair=bun hairColor=#c9b48a old=1 top=dress outfit=#7d3f3a accent=#f0dcae acc=scarf legs=skirt pants=#4f2b28 shoes=#2b1d1a body=round
poste: cafe:x1/verre*50
routine: cafe:x1/verre|essuie*40 ; cafe:x3/balaie*12 ; dehors:porte/appelle*7 ; dehors:etal/achat*8 ; cafe:x2/note*10
trait: Fait crédit à ceux qui n’ont plus d’argent.
--- debut
roza {happy} [verre]: Asseyez-vous ! Ici, on reste au moins un quart d’heure.
? 
- Commencez tout de suite. | rel roza 1
  roza {serious} [croise]: Très bien ! Alors dites-moi : pourquoi avez-vous l’air triste ?
  sora {surprised} [nuque]: … Vous demandez ça à tout le monde ?
  roza {tender} [hausse]: Oui ! Après, je demande : « Avec ou sans sucre ? »
- Vos prix n’ont pas bougé, malgré la crise ?
  roza {smirk} [montre]: Non. J’ai fait imprimer mille cartes en mars, avec les prix dessus. Tant qu’il m’en reste, le café coûte deux écus !
  sora {happy} [rit]: C’est ce que Nadia appelle des « prix visqueux » : ils changent très lentement.
  roza {surprised}: Visqueux ? Mon café ?!
.
? 
- C’est quoi, cette liste de noms, au mur ? | rel roza 1
  roza {serious} [bouche]: Ceux qui me paieront plus tard. Il y en a dix-neuf. À la dernière crise, il y en avait trente. Et presque tous ont fini par payer.
- Il y a moins de monde qu’avant ?
  roza {tired} [compte]: Non, ils viennent toujours. Mais ils prennent **un** café pour deux. Avec deux cuillères.
.
--- retour
roza {happy} [verre]: Votre table vous attend !
? 
- Un café, deux cuillères. | rel roza 1
  roza {tender} [oui]: La deuxième, c’est pour quelqu’un qui vous manque, n’est-ce pas ? … Je la pose quand même.
- Et la liste de ceux qui vous doivent de l’argent ?
  roza {happy} [note]: Il n’y a plus que dix-sept noms ! Deux personnes ont payé cette semaine.
.
=== tomas | Tomas | Forgeron, en livraison
story: 1
la: MV.done('6.4')
poste: usine:x2/marteau*50
routine: usine:x2/marteau|essuie*26 ; cafe:siege1/mange*14 ; dehors:horloge/pense*7 ; dehors:rue/etire*4
--- debut
tomas {happy} [marteau]: Je devais livrer une presse et repartir le soir même. Ça fait quatre jours ! Salim m’apprend à écouter les machines pour savoir ce qui ne va pas.
? 
- Et Forgédon ?
  tomas {serious} [oui]: Maren m’a dit de rester : « On n’a plus de commandes non plus. » Tu vois, la crise est arrivée jusque chez nous.
- Je suis {content|contente} que tu sois là. | rel tomas 1
  tomas {tender} [main_epaule]: Dans mon village, quand quelqu’un est triste, on ne parle pas. On reste à côté. Alors me voilà.
.
--- retour
tomas {happy} [salut]: Tiens, je t’ai gardé du pain !
? 
- Merci, Tomas. | rel tomas 1
  tomas {smirk}: De rien. Mange, ça fait du bien.
- Tu repars quand ?
  tomas {serious} [pense]: Bientôt. Dès que j’aurai réglé ta planche volante !
.
`);
