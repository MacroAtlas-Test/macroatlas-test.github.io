/* Habitants de Cendréblé-sur-Fief */
window.MV.habitants('cendre', String.raw`
=== tomas | Tomas | Forgeron et inventeur
look: m skin=#d9a679 hair=short hairColor=#4a2c18 beard=short top=overalls outfit=#6b4a2e accent=#c98b3a acc=none pants=#4a3a2c shoes=#2a1c12 body=broad height=1.04
story: 1
la: !MV.chapterDone(2)
poste: forge:poste/marteau*60
routine: forge:poste/marteau*40 ; dehors:etal/vend*12 ; dehors:betes/caisse*12 ; cafe:client1/boit*18 ; dehors:champ/creuse*24
trait: Parle fort, invente tout le temps, et cache ses doutes.
--- debut
tomas {happy} [salut]: Salut ! Vous avez vu ma nouvelle charrue ? La lame est tournée à gauche. **À gauche !** Mon frère disait que ça ne marcherait jamais.
? 
- Comment t’est venue l’idée ?
  tomas {smirk} [explique]: Je me suis coincé le pied dans un trou en labourant. J’ai crié pendant une heure, et puis j’ai dessiné pendant deux jours.
- Tu parles beaucoup de ton grand-père. | rel tomas 1
  tomas {sad} [nuque]: Il me donnait son pain, et il disait qu’il n’avait pas faim. Je l’ai cru jusqu’à mes douze ans.
  tomas {determined}: Quand j’ai compris, j’ai décidé de tout faire pour que plus personne n’ait faim.
.
--- doute | si fait('2.2')
tomas {worried} [pense]: Avant moi, il y a eu onze inventeurs dans la vallée. Et chaque fois, les gens sont redevenus pauvres. Vous croyez qu’ils le savaient ?
? 
- Ils ont nourri des gens. Ce n’est pas rien. | rel tomas 1
  tomas {tender} [oui]: C’est vrai. Grâce à ma charrue, quarante-quatre familles de plus pourront vivre ici. J’essaie de penser à elles.
- Peut-être qu’il faut poser la charrue ailleurs.
  tomas {surprised} [front]: Ailleurs… Vous savez, je n’ai jamais dormi loin de mon village.
.
--- retour
tomas {happy} [marteau]: Attendez, je finis ce clou… Voilà ! Alors, quoi de neuf ?
? 
- Je voulais voir si tu allais bien. | rel tomas 1
  tomas {happy}: Oui, ça va ! Quand je travaille, je ne pense plus à mes soucis.
- Un conseil pour ma carte ?
  tomas {smirk} [montre_cote]: Évitez la route du moulin. Il y a un âne qui mord tout le monde.
.
=== clotilde | Sœur Clotilde | Cliométricienne
look: f skin=#ecc8a6 hair=hijab hairColor=#e8e4da old=1 top=dress outfit=#4b4f5c accent=#e4e2da acc=glasses legs=skirt pants=#3a3d48 shoes=#1b1a1a body=slim height=0.98
story: 1
poste: monastere:x1/ecrit*60
routine: monastere:x1/ecrit*36 ; monastere:x2/livre*20 ; monastere:banc7/joint*14 ; dehors:plante/arrose*12 ; dehors:champ/note*14
trait: Compte tout ce qui se passe dans la vallée : pour elle, chaque personne est importante.
--- debut
clotilde {serious} [note]: Un instant. Quarante-sept… quarante-huit. Voilà, je comptais les oiseaux. Il y en a deux de moins qu’hier.
? 
- Est-ce important, deux corbeaux ?
  clotilde {smirk} [precise]: Aujourd’hui, peut-être pas. Mais un jour, quelqu’un aura besoin de ce chiffre. Alors je le note.
- Pourquoi compter, plutôt que prier ? | rel clotilde 1
  clotilde {tender} [joint]: Pour moi, c’est un peu la même chose. Je pense à chaque personne, l’une après l’autre.
.
--- encre | si fait('2.4')
clotilde {happy} [livre]: J’ai vidé une bouteille entière d’encre rouge ! À l’abbaye, on croit que j’écris un roman policier.
? 
- C’en est un, un peu.
  clotilde {smirk} [oui]: C’est vrai ! Et le coupable signe avec un cercle.
- Vous partirez voir ces pays, un jour ? | rel clotilde 1
  clotilde {tender} [non]: Je suis trop vieille pour voyager. Mais écrivez-moi, et donnez-moi des chiffres !
.
--- retour
clotilde [regarde_montre]: Bonjour ! Vous venez me voir, ou vous venez voir mes registres ?
? 
- Pour vous. | rel clotilde 1
  clotilde {surprised} [bouche]: … Oh, c’est gentil. Asseyez-vous, j’ai des biscuits. Ils sont un peu vieux.
- Pour les chiffres.
  clotilde {happy}: Très bien ! Prenez une chaise.
.
=== berthe | Berthe Moulineau | Aubergiste
look: f skin=#f0c4a0 hair=bun hairColor=#8a4a2a top=dress outfit=#8c3b3b accent=#f1e2c0 legs=skirt pants=#5a2f2f shoes=#3a2418 body=round
poste: cafe:x1/verre
routine: cafe:x1/verre|essuie*40 ; cafe:x2/balaie*16 ; dehors:etal/achat|prend*12 ; dehors:puits/porte*8 ; dehors:porte/hanches*8
trait: Connaît tous les secrets de la vallée… et les répète à tout le monde.
--- debut
berthe {happy} [invite]: Entrez, entrez ! Je ne suis pas curieuse, mais… vous venez d’où ? Vous allez où ? Vous mangez quoi ?
? 
- De la soupe, s’il vous plaît. | rel berthe 1
  berthe {happy} [tend]: Voilà ! Des navets, encore des navets, et une surprise.
  sora [boit]: … C’est un navet.
  berthe {smirk} [rit]: Surprise !
  -> potins
- Que se passe-t-il en ville ?
  berthe {smirk} [bouche]: Oh, moi, je ne dis jamais rien sur personne.
  -> potins
.
--- potins
berthe {smirk} [montre_cote]: Mais le meunier s’est acheté un chapeau neuf. **Un chapeau !** Avec quel argent, je vous le demande ?
? 
- Avec son salaire, j’imagine.
  berthe {angry} [hanches]: Impossible, il gagne à peine de quoi manger, comme son père ! Non, non. Soit il est amoureux, soit il a hérité.
- Et vous, Berthe, vos secrets ? | rel berthe 1
  berthe {worried} [nuque]: Moi ? … Bon. Je sais lire depuis un an. C’est sœur Clotilde qui m’apprend, le soir. Ne le dites à personne !
  ??
  -- C’est formidable ! | rel berthe 1
    berthe {tender} [coeur]: J’ai lu mon premier livre en entier ! C’était un calendrier. J’ai adoré le mois de mars.
  -- Votre secret mourra avec moi.
    berthe {smirk}: Oh, vous pouvez en parler un peu, quand même. J’en suis assez fière.
  ..
.
--- retour
berthe {happy}: Aujourd’hui, vous avez le choix : des navets, ou des navets !
? 
- Navets. | rel berthe 1
  berthe {happy} [rit]: Excellent choix. Il m’en reste quatre cents.
- Des nouvelles du chapeau ?
  berthe {smirk} [bouche]: Toujours sur la tête du meunier. Finalement, c’était un héritage.
.
=== gaspard | Gaspard Lenoir | Berger
look: m skin=#cf9a6e hair=dreads hairColor=#3a2415 beard=full top=tunic outfit=#7d7a5a accent=#c9b98a acc=hat pants=#5c5340 shoes=#3a2a1c body=slim
vite: 0.85
poste: dehors:betes
routine: dehors:betes/pense|ecoute*30 ; dehors:champ/ecoute*24 ; dehors:puits/boit*8 ; dehors:banc/mange*18
trait: Préfère parler à ses moutons : eux, ils l’écoutent.
--- debut
gaspard [ecoute]: Chut… Elle réfléchit.
sora {surprised}: Qui ça ?
gaspard {serious} [montre]: Marguerite. La grise.
? 
- À quoi réfléchit une brebis ? | rel gaspard 1
  gaspard {smirk} [pense]: Si elle mange toute l’herbe aujourd’hui, il n’y en aura plus demain. Mais si elle la laisse, une autre la mangera. Alors elle ne sait pas quoi faire.
- Je dérange, pardon.
  gaspard {tender} [non]: Non, restez. Vous parlez doucement, c’est agréable.
.
? 
- Combien de bêtes avez-vous ?
  gaspard [compte]: Quarante. Mon père en avait soixante, sur la même colline. Il y avait trop de moutons et pas assez d’herbe. Alors chacun mangeait moins.
  sora {smirk}: Plus il y a de moutons sur la même herbe, moins chacun en a. C’est comme les champs de la vallée !
  gaspard {happy} [rit]: Vous voyez, Marguerite l’avait compris avant les économistes.
- Vous n’êtes pas trop seul ? | rel gaspard 1
  gaspard {serious} [pense]: Non. Si j’ai cinq minutes de retard, tout le village me cherche. On n’est jamais seul, ici.
.
--- retour
gaspard {happy} [salut]: Marguerite vous a reconnue ! Regardez, elle a arrêté de manger pour vous dire bonjour.
? 
- Bonjour, Marguerite. | rel gaspard 1
  gaspard {smirk}: Elle trouve que vous avez l’air d’avoir faim.
- Le troupeau va bien ?
  gaspard [oui]: Quarante moutons, toujours quarante. Il n’y a pas assez d’herbe pour un de plus.
.
=== ysaline | Ysaline Perche | Couturière, future mariée
look: f skin=#e6b48c hair=long hairColor=#b0703a top=dress outfit=#c46a86 accent=#fff0d0 acc=flower legs=skirt pants=#a04f6c shoes=#5a3a2a body=slim
poste: dehors:porte
routine: dehors:etal/vend*20 ; dehors:porte/note*10 ; dehors:fontaine/pense*14 ; dehors:rue/colis*6 ; commune:siege1/ecrit*18
trait: Doit se marier en mai… mais elle hésite. Elle fait des listes.
--- debut
ysaline {worried} [note]: Vous qui voyagez : dans votre ville, on se marie à quel âge ?
? 
- Ça dépend des gens. Certains, jamais. | rel ysaline 1
  ysaline {surprised} [bouche]: Jamais ? On a le droit ?
  -> liste
- Pourquoi ? Tu hésites ?
  ysaline {worried} [oui]: J’ai dix-neuf ans, et Colin en a vingt. Le mariage est prévu en mai. J’ai fait une liste pour m’aider à décider.
  -> liste
.
--- liste
ysaline [lit]: « Pour : Colin me fait rire, et il cuisine bien. Contre : on est très jeunes, et la terre de son père est trop petite pour nourrir une famille. »
? 
- Et si vous attendiez quelques années ? | flag ysa_attendre | rel ysaline 1
  ysaline {surprised} [pense]: Attendre… Je pourrais ouvrir ma boutique d’abord. Et lui, finir son apprentissage. Vous croyez qu’on s’aimera encore dans quatre ans ?
  sora {smirk}: Si vous vous aimez vraiment, oui.
- Suis ton cœur ! | flag ysa_mai | rel ysaline 1
  ysaline {happy} [coeur]: Mon cœur dit « maintenant ». Mais ma tête dit « et on mangera quoi ? » Je suis perdue !
- C’est à toi de choisir, pas à la vallée. | flag ysa_attendre | rel ysaline 2
  ysaline {tender}: D’habitude, tout le monde me dit ce que **la vallée** attend de moi. Vous êtes la première personne à me demander ce que je veux, moi.
.
--- mai | si fait('2.5')
[si f.ysa_attendre]
ysaline {happy} [montre]: On a décidé d’attendre quatre ans ! Colin a dit : « Dans ma tête, on est déjà mariés. » J’ai pleuré de joie.
sora {happy}: Et la boutique ?
ysaline {determined} [poing]: Elle ouvre lundi ! J’ai déjà une cliente : Berthe.
[sinon]
ysaline {happy} [coeur]: Ça y est, on est mariés ! Il pleuvait, et Colin avait mis ses chaussures à l’envers. C’était parfait.
sora {happy}: Et pour nourrir la famille, avec si peu de terre ?
ysaline {serious} [compte]: On loue un champ de plus. Ça ira. Et je fais toujours des listes !
[fin]
--- retour
ysaline {happy} [note]: J’ai une nouvelle liste : « Questions à poser à quelqu’un qui voyage ».
? 
- Vas-y ! | rel ysaline 1
  ysaline [lit]: « Un : est-ce que la mer fait du bruit la nuit ? »
  sora {tender} [oui]: Oui, tout le temps ! Mais on s’habitue très vite.
  ysaline {tender}: Comme avec les voisins, alors !
- Plus tard, promis.
  ysaline [note]: Je le note : « Plus tard. » Et je n’oublie jamais rien !
.
=== colin | Colin Perrault | Apprenti meunier
look: m skin=#f0c8a2 hair=wavy hairColor=#c99a4a top=tshirt outfit=#e8ddc4 accent=#8a6a3a pants=#6a5a44 shoes=#4a3624 body=regular
poste: dehors:rue
routine: dehors:rue/caisse*6 ; grenier:x1/porte*14 ; dehors:etal/vend*14 ; dehors:puits/etire*6 ; cafe:siege5/mange*16
trait: Fiancé d’Ysaline. Rit de tout.
--- debut
colin {happy} [caisse]: Attention, sac de cinquante kilos ! … Non, je plaisante, il est vide.
? 
- Tu dois être le fiancé d’Ysaline. | rel colin 1
  colin {happy} [coeur]: Elle vous a parlé de moi ? Et de sa liste ? Je suis dans les « pour » ou dans les « contre » ?
  sora {smirk}: Dans les deux.
  colin {happy} [rit]: C’est tout moi !
- Le travail est dur, au moulin ?
  colin {smirk} [etire]: Le plus dur, c’est de ne pas éternuer ! Une fois, j’ai fait voler toute la farine. J’étais blanc comme un fantôme.
.
? 
- Tu aimerais partir d’ici ?
  colin {serious} [pense]: Tomas m’a parlé de Forgédon et de ses machines. Mais mon père veut que je reste. Le problème, c’est qu’on est neuf à travailler dans le même petit moulin.
  ??
  -- Neuf sur un moulin, ça fait beaucoup.
    colin {smirk} [compte]: Beaucoup trop ! Deux personnes suffiraient pour faire tourner le moulin. Les sept autres ne servent presque à rien. Moi, je raconte des blagues.
  -- Ton père a peut-être peur de te perdre. | rel colin 1
    colin {tender} [nuque]: Je crois que oui. Quand je parle de partir, il change de sujet.
  ..
- Tu ris toujours comme ça ?
  colin {happy}: Oui ! Même quand je tombe.
.
--- retour
colin {happy} [salut]: Attention, sac de cinquante kilos ! … Cette fois, c’est vrai. Aïe.
? 
- Je t’aide ? | rel colin 1
  colin {surprised}: Vous êtes {sûr|sûre} ? … Ouf, c’est lourd ! Bon, on le laisse ici.
- Courage !
  colin {happy}: Merci ! Il en faut.
.
=== mathurin | Mathurin Vallois | Propriétaire de la colline
look: m skin=#e9bd98 hair=side hairColor=#cfcfcf beard=mustache old=1 top=suit outfit=#4a3b52 accent=#c9a227 acc=hat pants=#2f2836 shoes=#1a1512 body=round
poste: dehors:champ
routine: dehors:champ/dos*20 ; dehors:rue/regarde_montre*5 ; commune:poste/tape*14 ; cafe:siege2/boit*18 ; dehors:kiosque/precise*10
trait: Possède presque la moitié des terres de la vallée.
--- debut
mathurin {serious} [dos]: Vous êtes sur mon chemin.
sora: Pardon, je vais…
mathurin {serious} [montre]: Non, restez. Je veux dire que ce chemin est **à moi**. Et l’autre aussi.
? 
- Tout vous appartient ?
  mathurin {smirk} [compte]: Presque la moitié des terres. Quand il y a beaucoup de monde dans la vallée, le blé se vend cher et les ouvriers acceptent de petits salaires. C’est très bon pour moi.
  sora {serious} [pense]: Donc vous préférez que la vallée soit très peuplée.
  mathurin {smirk} [hausse]: Disons que ça m’arrange. Après la peste, il n’y avait presque plus d’ouvriers. Mes ancêtres ont dû doubler les salaires !
  ??
  -- C’est horrible, ce que vous dites. | rel mathurin -1
    mathurin {serious}: C’est cruel, mais c’est vrai. Je préfère vous le dire franchement.
  -- Au moins, vous êtes honnête. | rel mathurin 1
    mathurin {surprised} [nuque]: Merci. D’habitude, les gens n’osent pas me répondre.
  ..
- Je prends l’autre chemin, alors.
  mathurin {smirk}: L’autre chemin est à moi aussi. Mais allez-y, je vous en prie.
.
--- atelier | si fait('2.5')
mathurin {worried} [regarde_montre]: Tomas est parti à Forgédon, et deux autres veulent le suivre. Résultat, mes ouvriers demandent une augmentation. **Une augmentation !**
? 
- Quand les bras deviennent rares, ils coûtent plus cher. | rel mathurin 1
  mathurin {tired} [soupire]: Je sais, je sais. J’espérais juste que mes ouvriers ne le sachent pas !
- Alors augmentez-les. | rel mathurin 1
  mathurin {serious} [pense]: … D’accord, un peu. Et je leur dirai que c’était mon idée.
.
--- retour
mathurin [dos]: Vous revoilà sur mes terres.
? 
- Je les trouve plus belles qu’avant. | rel mathurin 1
  mathurin {surprised}: Vraiment ? … J’ai repeint la barrière. Personne ne l’avait remarqué. Merci.
- Je ne fais que passer.
  mathurin {smirk}: Tout le monde ne fait que passer, ici.
.
=== ondine | Ondine Marais | Sage-femme
look: f skin=#8a5a3a hair=braids hairColor=#1c120b top=tunic outfit=#5f8a7a accent=#e8d9a0 legs=skirt pants=#3f5f54 shoes=#3a2a1c body=broad
vite: 1.15
poste: dehors:porte
routine: dehors:porte/appelle*6 ; dehors:rue/valise*5 ; dehors:puits/porte*8 ; cafe:siege6/boit*12 ; dehors:plante/prend*10
trait: A mis au monde la moitié de la vallée. Se souvient de tous les prénoms.
--- debut
ondine {tired} [visage]: Encore une naissance ! La troisième depuis lundi. Depuis la charrue de Tomas, on mange mieux, et il y a plus de bébés.
? 
- C’est une bonne nouvelle, non ?
  ondine {tender} [oui]: Oui, une **très** bonne nouvelle. L’an dernier, une maman avait perdu son bébé. Ce matin, elle a eu un petit garçon en pleine forme.
  -> rang
- Vous devez être épuisée. | rel ondine 1
  ondine {smirk} [hausse]: Un peu. Je dors quand les bébés me laissent dormir !
  -> rang
.
--- rang
? 
- On dit que plus de naissances finiront par ramener la faim.
  ondine {serious} [croise]: Clotilde me le dit aussi. Elle regarde les chiffres, et moi je vois les bébés. On en parle tous les jeudis, autour d’un thé.
  ??
  -- Vous avez raison toutes les deux. | rel ondine 1
    ondine {happy} [rit]: C’est ce qu’on se répète chaque jeudi !
  -- Que faudrait-il faire, d’après vous ?
    ondine {serious} [explique]: Que les filles aillent à l’école ! Celles qui savent lire ont moins d’enfants, et leurs enfants sont en meilleure santé. Je le vois tous les jours.
  ..
- Vous vous souvenez de toutes les naissances ?
  ondine {happy} [compte]: Toutes ! Mille cent douze bébés. Même le meunier : il est né les pieds devant.
.
--- retour
ondine {happy} [salut]: Bonjour ! Si vous n’avez mal nulle part, on peut parler tranquillement.
? 
- Combien, aujourd’hui ?
  ondine [compte]: Aucune. Ça fait bizarre, je ne sais plus quoi faire de mes mains !
- Prenez soin de vous. | rel ondine 1
  ondine {tender} [coeur]: Merci. On ne me le dit pas souvent.
.
=== perrine | Perrine | Petite fille, 8 ans
look: f skin=#eebf95 hair=pigtails hairColor=#a8662c top=dress outfit=#d6a83c accent=#fff legs=skirt pants=#b0862c shoes=#5a3a24 body=slim height=0.9 freckles=1
vite: 1.3
poste: dehors:fontaine
routine: dehors:rue/danse*8 ; dehors:betes/pense*12 ; dehors:puits/etire*5 ; dehors:champ/cherche*14 ; dehors:etal/montre*6
trait: Collectionne les cailloux qui ressemblent à des gens.
--- debut
perrine {happy} [tend]: Tu veux voir mon caillou ? Il ressemble au meunier !
? 
- Montre ! … C’est vrai, il a son nez. | rel perrine 2
  perrine {happy} [danse]: HA ! Je le savais ! Ma sœur dit que non, mais elle n’y connaît rien.
- Je suis {pressé|pressée}, petite. | rel perrine -1
  perrine {sad}: Les grands sont toujours pressés.
.
? 
- Tu fais quoi, comme métier, plus tard ?
  perrine {serious} [pense]: Reine, ou forgeronne. Mais Tomas dit qu’il n’y a pas beaucoup de travail comme reine.
- Tu en as combien, des cailloux ?
  perrine {happy} [compte]: Soixante et un ! Mais il n’y a plus de place sous mon lit. Alors chaque fois que j’en trouve un nouveau, je dois en jeter un.
  sora {surprised}: … C’est exactement comme la vallée : la place est limitée !
  perrine {smirk} [hausse]: Ben oui. Mon lit, il grandit pas !
.
--- retour
perrine {happy} [tend]: Regarde, ce caillou, c’est toi ! Il a l’air de chercher quelque chose.
? 
- Je peux le garder ? | rel perrine 1
  perrine {serious} [pense]: … D’accord. Mais tu me rapportes un caillou de chaque ville !
- Il est très ressemblant.
  perrine {happy} [danse]: Merci ! C’est mon préféré.
.
`);
