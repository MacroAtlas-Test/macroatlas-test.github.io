/* Habitants de Solyra-les-Mines */
window.MV.habitants('solyra', String.raw`
=== klara | Klara Voss-Meyer | Directrice de la mine
look: f skin=#eec4a2 hair=short hairColor=#a9a9a3 old=1 top=jacket outfit=#5a4636 accent=#d98a3a acc=helmet legs=pants pants=#3a332c shoes=#1e1a16 body=broad
story: 1
poste: direction:poste/dossier*60
routine: direction:poste/dossier|note*24 ; mine:x2/lanterne|precise*24 ; dehors:rue/dos*5 ; cafe:siege2/boit*18 ; dehors:banc/pense*14
trait: Note chaque soir ce qu’il reste dans la mine. N’en parle à personne.
--- debut
klara {serious} [croise]: Si vous venez me dire que la mine pollue, prenez un numéro. Il y a déjà du monde !
? 
- Je suis {venu|venue} écouter, pas juger. | rel klara 1
  klara {surprised} [hausse]: Ah, ça change. Alors asseyez-vous. Pas sur cette caisse-là : ce sont des explosifs.
- Vous vous disputez souvent avec Maya ?
  klara {tired} [soupire]: Tous les jours, depuis ses quinze ans. Elle a le même caractère que moi. C’est ça, le problème !
  ??
  -- Vous êtes fière d’elle. | rel klara 1
    klara {tender} [bouche]: Chut ! Elle pourrait vous entendre.
  -- Elle a peut-être raison.
    klara {serious} [oui]: Je sais qu’elle a raison pour le solaire. Mais je veux d’abord protéger les mineurs.
  ..
.
--- vote | si fait('5.5')
klara {tender} [note]: Déjà cent douze mineurs ont un nouveau contrat ! Il en reste deux cent quatre-vingt-huit. J’ai mal à la main à force de signer, mais je dors enfin.
? 
- Huit heures ! | rel klara 1
  klara {smirk} [oui]: Oui ! La première nuit, j’ai cru que j’étais malade.
- Hector serait content.
  klara {sad} [coeur]: Il m’avait dit : « Un grand changement, ça se fait un petit peu chaque jour. Comme remonter une horloge. » J’y pense tous les matins.
.
--- retour
klara [note]: Encore 2,88 % de minerai en moins. Comme tous les ans.
? 
- Tenez bon. | rel klara 1
  klara {smirk}: J’essaie. Merci.
- Où est Maya ?
  klara [montre_cote]: Sur sa colline, avec ses panneaux. Elle y passe toutes ses journées.
.
=== maya | Maya Voss-Meyer | Ingénieure solaire
look: f skin=#e8bb95 hair=ponytail hairColor=#8a5a34 top=tshirt outfit=#f2b134 accent=#2f6f8f acc=sunglasses legs=pants pants=#2f5a7a shoes=#d9cfae body=regular
story: 1
poste: pos:colline/montre_haut|note*60
routine: pos:colline/montre_haut*20 ; climat:x1/croise*18 ; dehors:rue/tablette*5 ; cafe:siege7/note*18 ; dehors:affiche/explique*8
trait: Rêve de son parc solaire depuis qu’elle a onze ans.
--- debut
maya {happy} [montre_haut]: On a deux mille cent heures de soleil par an. Gratuites ! Et nous, on continue à creuser **sous terre** !
? 
- Pourquoi ce n’est pas encore construit ?
  maya {tired} [compte]: Un parc solaire coûte très cher au début, et il rapporte seulement après. Les banques n’aiment pas attendre.
- Tu ne crains pas pour les mineurs ? | rel maya 1
  maya {serious} [coeur]: Bien sûr que si ! J’ai six oncles à la mine. Je ne veux pas leur prendre leur travail. Je veux qu’ils en aient un autre **après**.
.
--- parc | si fait('5.5')
maya {happy} [victoire]: Le premier panneau est posé ! C’est mon oncle Rolf qui l’a vissé. Il est tout fier, même s’il ne l’avouera jamais.
? 
- Félicitations, ingénieure. | rel maya 1
  maya {tender}: Maman est venue voir. Elle a regardé pendant une heure, et elle a dit : « Il est un peu de travers. » De sa part, c’est un immense compliment.
- Et la nuit, tu fais comment ?
  maya {smirk} [precise]: On garde l’énergie dans des batteries. Elles coûtent beaucoup moins cher qu’avant.
.
--- retour
maya {happy} [salut]: Tu as mis de la crème solaire ? Ici, ça tape !
? 
- Tu passes toutes tes journées ici ? | rel maya 1
  maya {smirk} [hausse]: Oui ! Je mesure le soleil heure par heure. Il est très régulier.
- Ta mère te cherche.
  maya {smirk}: Pour me crier dessus, ou pour m’apporter un pull ?
  sora {smirk}: Les deux, je crois.
.
=== nord | Dr Nord | Climatologue
look: m skin=#f3d6c0 hair=side hairColor=#d8dde2 beard=full old=1 top=sweater outfit=#3f5f73 accent=#e8eef2 acc=glasses pants=#33414d shoes=#22282d body=slim height=1.05
story: 1
poste: climat:poste/tape*60
routine: climat:poste/tape*30 ; climat:x2/montre_haut|pense*18 ; dehors:horloge/note*8 ; dehors:plante/loupe*10 ; cafe:siege11/ecrit*18
trait: Montre les mêmes courbes depuis dix-neuf ans. Voudrait tellement s’être trompé.
--- debut
nord {serious} [note]: Huit virgule deux degrés ce matin. Il y a trente ans, à la même date, il en faisait six virgule neuf. Vous voyez ?
? 
- Vous n’êtes jamais découragé ?
  nord {smirk} [pense]: Si, souvent. Alors je regarde une photo de la Terre vue de l’espace. On n’en a qu’une. Ça me redonne envie de travailler.
- Et si vous vous trompiez ? | rel nord 1
  nord {tender} [coeur]: J’en serais **tellement heureux** ! J’ai même une bouteille, prête pour ce jour-là. Elle attend depuis dix-neuf ans.
.
--- enfin | si fait('5.5')
nord {happy} [tape]: Regardez ! Si on pollue trois pour cent de moins chaque année, au lieu d’un virgule sept cinq, la température monte beaucoup moins. C’est… moins grave.
? 
- « Moins grave » ? | rel nord 1
  nord {smirk} [oui]: Je suis scientifique. Quand je dis « moins grave », c’est que je suis très content !
- Vous ouvrez la bouteille ?
  nord {tender} [non]: Pas encore. Mais je l’ai sortie du placard.
.
--- retour
nord [note]: Vous tombez bien. Dites-moi un nombre entre zéro et quatre.
? 
- Deux. | rel nord 1
  nord {happy} [oui]: Deux degrés de plus, pas davantage. C’est l’objectif !
- Quatre.
  nord {tired} [soupire]: Non. Pas quatre degrés de plus. S’il vous plaît.
.
=== hector | Hector Valère | Horloger, ton grand-père
story: 1
la: MV.done('4.5') && !MV.chapterDone(5)
poste: garde:fauteuil/livre*60
routine: garde:fauteuil/livre*80 ; garde:centre/dos*30
trait: Il répare les horloges et pose des questions. Il répond rarement aux tiennes.
--- vue
hector {tender}: Assieds-toi. À cette heure-ci, la montagne devient bleue. Ça dure onze minutes.
? 
- Tu as bien mangé ? | rel hector 1
  hector {smirk}: Oui, Klara m’a apporté une soupe. Elle fait semblant d’être dure, mais elle est très gentille.
- Raconte-moi quand maman était petite.
  hector {tender} [coeur]: Au spectacle, elle rangeait les autres enfants par taille, pour que tout le monde voie bien. Elle ne supportait pas l’injustice.
  hector {sad} [soupire]: Elle voulait aider les gens. C’est comme ça que tout a commencé, tu sais.
.
--- retour
hector {happy} [ecoute]: Écoute, l’horloge de la voisine. Elle a quatre secondes de retard. Je n’ose pas le lui dire.
? 
- Je reste un peu. | rel hector 1
  hector {peace}: Avec plaisir. Restons là, sans parler.
- Je dois y retourner. Repose-toi.
  hector {tender} [salut]: Va. Tu as encore beaucoup de choses à comprendre. Moi, je ne bouge pas d’ici.
.
=== rolf | Rolf Meyer | Mineur, trente-deux ans de fond
look: m skin=#e0ae88 hair=buzz hairColor=#77706a beard=mustache top=overalls outfit=#4a4f57 accent=#f2c14e acc=helmet pants=#4a4f57 shoes=#1c1a18 body=broad height=1.05
poste: mine:x1
routine: mine:x1/marteau|creuse*36 ; dehors:rue/etire*5 ; cafe:client1/boit*20 ; dehors:banc/mange*14 ; dehors:fontaine/essuie*6
trait: Connaît la mine mieux que sa propre maison.
--- debut
rolf {happy} [essuie]: Ne me serrez pas la main, elle est noire de charbon !
? 
- Ça fait longtemps ! | rel rolf 1
  rolf {smirk} [oui]: Mon père disait : « La mine, j’y vais pour cinq ans. » Il y est resté quarante ans.
- Vous avez peur que ça ferme ?
  rolf {serious} [pense]: Oui, j’ai peur de perdre mon travail. Mais quand je tousse, j’ai peur aussi pour ma santé. Je ne sais pas ce qui est le pire.
.
? 
- Que feriez-vous d’autre ? | rel rolf 1
  rolf {surprised} [nuque]: On ne m’a jamais posé la question ! … J’aime réparer des choses. Et j’aime le ciel. En hiver, je ne le vois qu’une heure par jour.
- Vous sifflez, au fond ?
  rolf {happy} [rit]: Toujours ! Si l’écho change, c’est que le tunnel est fragile. Alors je sors en courant !
.
--- ciel | si fait('5.5')
rolf {happy} [montre_haut]: Hier, j’ai travaillé dehors **toute la journée** ! J’ai même pris un coup de soleil. C’est le premier de ma vie, et j’ai cinquante et un ans !
? 
- Il vous va très bien. | rel rolf 1
  rolf {tender} [visage]: Ma femme veut me prendre en photo.
- La mine ne vous manque pas ?
  rolf {serious} [oui]: Si, un peu. Surtout les copains. Alors on a créé une chorale ! On chante dans le vieux tunnel.
.
--- retour
rolf {happy} [salut]: Vous entendez l’écho ? Aujourd’hui, le tunnel est solide.
? 
- Je siffle avec vous. | rel rolf 1
  rolf {happy} [applaudit]: Oh là là, vous chantez très faux ! Le tunnel va s’écrouler !
- Bon courage, Rolf.
  rolf [oui]: Merci ! On en a besoin.
.
=== edda | Edda Lind | Institutrice
look: f skin=#f4d8c4 hair=braids hairColor=#d9b26a top=dress outfit=#4a7a8a accent=#f2e2b0 acc=flower legs=skirt pants=#3a5f6b shoes=#5a4632 body=slim
poste: dehors:fontaine
routine: dehors:fontaine/explique*14 ; dehors:plante/montre*12 ; dehors:affiche/lit*8 ; cafe:siege4/note*16 ; dehors:rue/livre*5
trait: Fait classe dehors, même quand il neige.
--- debut
edda {happy} [explique]: « On coupe des arbres, et il en repousse d’autres… » Oh ! Vous venez assister au cours ?
? 
- Je peux rester ? | rel edda 1
  edda {happy} [invite]: Bien sûr ! Voici le problème : il y a mille arbres. Chaque année, on en coupe cinquante, et il en repousse trente. Dans combien d’années n’y en aura-t-il plus ?
  sora {smirk} [compte]: On en perd vingt par an… donc cinquante ans.
  edda {smirk} [oui]: Exact ! Mais mes élèves répondent qu’il faut agir tout de suite. Et ils ont raison aussi.
- Vous enseignez dehors ?
  edda {tender} [montre_haut]: Oui. Avec la mine, les enfants dessinaient le soleil en gris. Alors j’ai décidé de les faire sortir.
.
--- retour
edda {happy} [salut]: Question du jour : comment un arbre se souvient-il des années de pluie ?
? 
- Avec des cercles dans le bois ? | rel edda 1
  edda {happy} [applaudit]: Bravo ! Un cercle par année. S’il a beaucoup plu, le cercle est plus large.
- Il en parle aux oiseaux ?
  edda {tender} [coeur]: C’est faux, mais c’est joli. Je vais l’écrire au tableau !
.
=== ivo | Ivo Strand | Contremaître, délégué des mineurs
look: m skin=#d8a075 hair=short hairColor=#3a2a1c beard=short top=jacket outfit=#7a3b2e accent=#e8d2a0 acc=beanie pants=#3b3f46 shoes=#201c18 body=broad
poste: conseil:x1
routine: conseil:x1/croise|menace*14 ; dehors:affiche/croise*10 ; cafe:siege5/table|boit*22 ; mine:x2/precise*16 ; dehors:rue/hanches*4
trait: Défend les mineurs. Crie fort, mais il a surtout peur pour eux.
--- debut
ivo {angry} [hanches]: Vous aussi, vous venez nous dire que notre métier détruit la planète ?
? 
- Non. Je veux comprendre de quoi vous avez besoin. | rel ivo 1
  ivo {surprised} [croise]: … D’un contrat. D’un salaire. Et qu’on nous respecte.
- Votre métier abîme la vallée, c’est vrai. | rel ivo -1
  ivo {angry} [menace]: Et votre téléphone, il est fabriqué avec quoi ? Avec ce qu’on sort de la mine !
  sora {worried} [nuque]: … C’est vrai.
.
? 
- De quoi avez-vous peur, vraiment ? | rel ivo 1
  ivo {serious} [nuque]: J’ai quarante-quatre ans. On m’a déjà promis trois fois de m’apprendre un autre métier, et ça n’a rien donné. J’ai peur qu’on nous dise merci, et puis qu’on nous oublie.
- Que demandez-vous au conseil ?
  ivo {determined} [compte]: Que chaque mineur ait un nouveau travail **avant** de quitter la mine. Klara dit que c’est impossible. Mais elle commence à changer d’avis.
.
--- signe | si fait('5.5')
ivo {happy} [lettre]: J’ai signé mon contrat ! « Chef d’équipe, parc solaire. » Je l’ai relu trois fois pour trouver le piège.
? 
- Et alors ? | rel ivo 1
  ivo {tender} [bouche]: Il n’y a pas de piège ! Je n’ai plus de raison de crier. Ça me fait tout drôle.
- Vous avez gagné.
  ivo {serious} [non]: On a **négocié**. Et cette fois, tout le monde y gagne.
.
--- retour
ivo [salut]: Ah, c’est vous ! Je croyais que c’était encore un journaliste.
? 
- Vous criez moins fort qu’avant ! | rel ivo 1
  ivo {happy} [rit]: Ne vous inquiétez pas, je peux recommencer.
- Les gars tiennent le coup ?
  ivo {serious} [oui]: Ça va. On se serre les coudes.
.
=== petra | Petra Halloran | Patronne du Refuge
look: f skin=#f0c3a0 hair=wavy hairColor=#7a2f1f top=sweater outfit=#6a3a4a accent=#f2d9a0 legs=skirt pants=#4a2a36 shoes=#2f2018 body=round
poste: cafe:x1
routine: cafe:x1/verre|essuie*44 ; cafe:x3/balaie*12 ; dehors:porte/ecoute*8 ; dehors:etal/achat*10
trait: Dans son café, les mineurs et les ingénieurs s’assoient à la même table.
--- debut
petra {happy} [invite]: Ici, il y a une seule règle : on ne se dispute pas !
? 
- Ça marche ? | rel petra 1
  petra {smirk} [hausse]: Oui ! En neuf ans, on n’a cassé qu’une seule chaise. Et c’était le chat.
- Pour qui êtes-vous ? La mine ou le solaire ?
  petra {serious} [verre]: Mon mari est mort à la mine. Et ma fille veut installer des panneaux solaires. Alors je ne suis ni pour ni contre. Je veux juste que tout le monde ait du travail.
  ??
  -- Pardon. Ma question était bête. | rel petra 1
    petra {tender} [main_epaule]: Ne vous excusez pas. C’est juste plus compliqué que ça.
  -- Il doit vous manquer.
    petra {tender} [coeur]: Tous les soirs, à dix-huit heures dix. C’est l’heure où il rentrait. Je regarde encore la porte.
  ..
.
--- retour
petra {happy} [verre]: Un chocolat chaud ? Je le fais très sucré. Exprès !
? 
- Avec plaisir. | rel petra 1
  petra {happy}: Voilà. Ça répare presque tout !
- Quelles nouvelles ?
  [si fait('5.5')]
  petra {happy} [rit]: Hier soir, Ivo et Maya ont chanté **ensemble** ! Ils chantaient très mal. C’était magnifique.
  [sinon]
  petra {serious} [bouche]: Klara est venue toute seule. Elle s’inquiète beaucoup, mais elle ne veut pas le montrer.
  [fin]
.
=== lucio | Lucio Ferran | Guide de montagne
look: m skin=#b97f55 hair=curly hairColor=#2f2118 beard=stubble top=jacket outfit=#c0562f accent=#f4e2b8 acc=headband pants=#5a5f4a shoes=#5a3a22 body=slim back=backpack
vite: 1.15
poste: dehors:panneau
routine: dehors:panneau/montre*10 ; dehors:rue/etire*5 ; dehors:fontaine/prend*6 ; dehors:plante/ecoute*12 ; dehors:champ/montre_haut*14 ; cafe:siege9/mange*14
trait: Emmène les gens voir un glacier qui recule chaque année.
--- debut
lucio {happy} [montre_haut]: Vous voulez voir le glacier ? Il y a quatre heures de marche. À l’époque de mon grand-père, il y en avait une seule.
? 
- Votre grand-père marchait plus vite ?
  lucio {sad} [non]: Non, c’est le glacier qui fond ! Il recule chaque année. On a planté des piquets avec les dates, pour montrer où il s’arrêtait avant.
- Vous faites un beau métier. | rel lucio 1
  lucio {smirk} [hausse]: Oui, mais un peu triste : je montre quelque chose qui disparaît.
.
? 
- Que dites-vous aux enfants ? | rel lucio 1
  lucio {tender} [explique]: De toucher la glace, pour s’en souvenir. Quand ils seront vieux, ils pourront raconter comment c’était.
- Je peux venir, un jour ?
  lucio {happy} [oui]: Avec plaisir ! Prenez de bonnes chaussures.
.
--- retour
lucio {happy} [salut]: Ce matin, j’ai planté un nouveau piquet devant le glacier.
? 
- Qu’est-ce que tu as écrit dessus ? | rel lucio 1
  [si fait('5.5')]
  lucio {tender} [montre]: « Cette année, la vallée a voté pour le parc solaire. » Je voulais qu’on s’en souvienne.
  [sinon]
  lucio {serious}: Rien, pour l’instant. J’espère que le glacier reculera moins vite.
  [fin]
- Bonne marche !
  lucio: Merci ! Et reposez-vous aussi, de temps en temps.
.
=== wilma | Wilma Oster | Infirmière, spécialiste des poumons
look: f skin=#8c5a3c hair=short hairColor=#191210 top=labcoat outfit=#eaf1f0 accent=#c0392b acc=earrings legs=pants pants=#50706a shoes=#f2f2f2 body=regular
poste: dehors:porte
routine: dehors:porte/telephone*8 ; dehors:rue/dossier*4 ; direction:x1/note*12 ; dehors:banc/ecrit*14 ; cafe:siege7/boit*12
trait: Soigne les poumons des mineurs. Les connaît tous.
--- debut
wilma {serious} [ecoute]: Respirez… Encore… Non, pas vous ! Le monsieur, derrière. Je l’entends tousser d’ici.
? 
- Il y a beaucoup de malades ?
  wilma {serious} [compte]: Un mineur sur cinq, après vingt ans de travail. Le minerai se vend quarante écus la tonne. Mais personne ne compte le prix des médicaments.
  sora {serious} [note]: C’est une externalité : un coût que la mine ne paie pas.
  wilma {tired} [hausse]: Moi, je pense surtout à Ernst. C’est mon patient, et il a quatre petits-enfants.
- Vous les connaissez tous ? | rel wilma 1
  wilma {tender} [oui]: Oui, tous. Je les reconnais même à leur façon de respirer.
.
? 
- Si vous dirigiez la vallée… ?
  wilma {determined} [precise]: Je ferais payer les soins par ceux qui vendent le minerai. C’est simple, non ?
- Merci pour ce que vous faites. | rel wilma 1
  wilma {surprised} [coeur]: D’habitude, on me dit : « J’espère ne jamais vous revoir ! » C’est gentil aussi.
.
--- retour
wilma {happy} [salut]: Vous respirez très bien. Bravo !
? 
- Comment va Ernst ? | rel wilma 1
  [si fait('5.5')]
  wilma {happy}: Il a un nouveau travail, au grand air ! Il m’a apporté une **fleur** pour me remercier.
  [sinon]
  wilma {tired}: Il se fatigue vite. L’an dernier, il montait vingt marches sans s’arrêter. Maintenant, douze.
  [fin]
- Bonne journée, Wilma.
  wilma [oui]: Merci. Et n’oubliez pas de respirer !
.
`);
