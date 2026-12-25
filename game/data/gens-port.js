/* Habitants de Port-Créance */
window.MV.habitants('port', String.raw`
=== ada | Ada Keller | Directrice de l’Agence de la dette
look: f skin=#e8c3a2 hair=bun hairColor=#3c2b26 top=jacket outfit=#2d5a56 accent=#e9c46a acc=glasses legs=skirt pants=#234542 shoes=#1d2624 body=slim height=1.03
story: 1
poste: agence:poste/dossier*60
routine: agence:poste/dossier|livre*30 ; halle:registre/livre*18 ; dehors:affiche/precise*10 ; dehors:rue/dossier*4 ; cafe:siege7/lit*12
trait: Sait ce que chacun doit, et n’oublie jamais une date.
--- debut
ada {serious} [dossier]: Vous me devez deux minutes ! Je plaisante. C’est ma seule blague, alors je la garde pour les grandes occasions.
? 
- Elle est excellente ! | rel ada 1
  ada {smirk} [-]: Merci ! Une fois, quelqu’un m’a crue, et il m’a **remboursée**.
- Vous n’avez jamais envie de tout effacer ?
  ada {serious} [pense]: Non. Une dette, c’est aussi l’argent de quelqu’un qui a fait confiance. Si je l’efface, qu’est-ce que je dis à cette personne ?
.
? 
- Quand est votre anniversaire ? | rel ada 1
  ada {surprised} [-]: … Le 9 mai. Pourquoi ?
  sora {happy} [note]: C’est noté ! Je vous le souhaiterai le 9 mai, à neuf heures.
  ada {tender} [bouche]: Personne n’a jamais pensé à… Merci. Vraiment.
- Qu’est-ce qui vous fait peur ?
  ada {serious} [croise]: Les gens qui promettent « pour toujours ». Moi, je préfère une promesse avec une vraie date.
.
--- livre | si fait('10.1')
ada {happy} [montre]: Trois mille personnes sont venues lire mon livre ! Une dame m’a dit : « C’est la première fois qu’on nous montre **la vérité** sur les dettes. »
? 
- Vous aviez raison. | rel ada 1
  ada {smirk} [-]: Merci. On vient rarement me le dire.
- Et les autres régions ?
  ada {serious} [lettre]: Quatre d’entre elles font déjà pareil. Tout le monde y gagne !
.
--- retour
ada {serious} [-]: Vous êtes à l’heure ! J’aime beaucoup ça.
? 
- Votre anniversaire approche ! | rel ada 1
  ada {worried} [regarde_montre]: Le 9 mai, c’est encore loin. … Cent trente-huit jours. Oui, bon, j’ai compté.
- Tout va bien, pour la dette ?
  ada {serious} [oui]: Oui, pour l’instant. Mais il faut s’en occuper tous les jours.
.
=== fabien | Fabien Lacombe | Ministre, en quête d’une règle
story: 1
la: MV.chapterDone(9)
poste: agence:x2/dossier*50
routine: agence:x2/dossier|front*18 ; cafe:siege5/ecrit|mange*22 ; dehors:etal/mange*8 ; dehors:quai/pense*10 ; dehors:rue/telephone*4
--- debut
fabien {happy} [mange]: J’ai pris le bateau de cinq heures ! Et j’ai payé mon billet **moi-même** ! J’ai montré le reçu au capitaine, il était très surpris.
? 
- Vous avez beaucoup changé. | rel fabien 1
  fabien {tender} [coeur]: Oui ! Depuis que je vous connais, j’ai réussi à dire « non » quatorze fois.
- Vous avez trouvé votre règle ?
  fabien {worried} [dossier]: J’en ai écrit neuf ! Le problème, c’est qu’elles se contredisent.
.
--- regle | si fait('10.6')
fabien {serious} [ecrit]: Avant d’écrire ma règle, j’ai noté le nom des gens qu’elle va toucher : Salim, Mireille… Il n’y a presque plus de place pour la règle !
? 
- C’est peut-être la meilleure façon de commencer. | rel fabien 1
  fabien {surprised} [bouche]: Penser d’abord aux gens, et ensuite à la règle… {nom}, vous devriez faire de la politique !
  sora {surprised} [non]: Non merci !
- Et la nappe avec vos calculs ?
  fabien {happy} [montre]: Je l’ai encadrée ! Même avec la tache de café.
.
--- retour
fabien {happy} [salut]: {nom} ! On est vendredi, et je viens de payer Carmen !
? 
- Vous tenez vos promesses, maintenant. | rel fabien 1
  fabien {tender} [bouche]: Ma mère serait fière de moi. Tiens, je vais m’acheter une glace. Une **petite**.
- Bon courage pour ce soir.
  fabien {worried} [nuque]: Merci ! J’ai mis ma plus belle cravate. Elle a une tache, mais tant pis.
.
=== matthias | Matthias Mirabel | Grutier
look: m skin=#efc8a8 hair=wavy hairColor=#8d6a45 beard=short top=jacket outfit=#d9772f accent=#f7e3b0 acc=helmet pants=#3f4a57 shoes=#2a2622 body=broad height=1.06
poste: garage:poste/marteau*40
routine: garage:poste/marteau*18 ; dehors:quai/montre_haut*16 ; dehors:banc/mange*12 ; cafe:siege10/boit*14 ; dehors:rue/etire*4
trait: A quitté les bureaux de sa mère pour réparer des grues.
--- debut
matthias {serious} [montre_haut]: Vous voyez cette grue ? Elle soulève vingt tonnes ! Ma mère, elle, déplace des millions avec un **téléphone**. Moi, je préfère la grue.
? 
- Votre mère, c’est Solange ?
  matthias {surprised} [croise]: Vous la connaissez ? Elle va bien ? Enfin… ça ne m’intéresse pas. Je demande juste comme ça.
- C’est lourd, vingt tonnes ! | rel matthias 1
  matthias {smirk} [hausse]: Moins lourd qu’un repas de famille !
.
? 
- Elle parle de vous avec beaucoup de tendresse. | rel matthias 1
  matthias {sad} [nuque]: Elle ne me l’a jamais dit. Elle me donnait seulement des conseils d’argent.
  sora {tender} [oui]: C’était peut-être sa façon de dire qu’elle vous aime.
- Pourquoi votre chat s’appelle « Coupon » ?
  matthias {happy} [rit]: Un coupon, c’est l’argent qu’une obligation verse à date fixe. Mon chat, lui, revient toujours à la même heure ! … D’accord, je ressemble un peu à ma mère.
.
--- retour
matthias {happy} [salut]: Mon chat s’est endormi sur le grand livre d’Ada. Elle n’a pas osé le déplacer, alors elle a écrit **autour** !
? 
- Des nouvelles de votre mère ? | rel matthias 1
  [si vu('solange') > 0]
  matthias {happy} [lettre]: Elle arrive dimanche ! Elle va prendre le bateau exprès pour me voir. Je n’y croyais plus !
  [sinon]
  matthias {worried} [nuque]: Non. J’aimerais bien que quelqu’un aille la voir, à Bourselac. Moi, je n’ose pas.
  [fin]
- Le port travaille ?
  matthias {serious} [oui]: Oui ! Les bateaux reviennent. C’est bon signe : ça veut dire que les gens reprennent confiance.
.
=== ysolde | Ysolde Kermarec | Capitaine du port
look: f skin=#d9a07a hair=wavy hairColor=#c9c4ba old=1 top=jacket outfit=#22375c accent=#e6b94f acc=cap neck=scarf legs=pants pants=#1e2c48 shoes=#17191f body=broad height=1.02
poste: capitainerie:poste/precise*50
routine: capitainerie:poste/precise|telephone*22 ; capitainerie:x1/dos*12 ; dehors:quai/montre|dos*20 ; garage:x1/marteau*12 ; cafe:siege12/boit*12
trait: A grandi à Port-Neuf, un port qui n’existe plus.
--- debut
ysolde {happy} [appelle]: À gauche ! Non, l’autre gauche ! … Bonjour. Je parle à la mer. Elle ne m’obéit pas, mais elle **m’écoute**.
? 
- Vous avez toujours vécu ici ?
  ysolde {serious} [non]: Non, à Port-Neuf, de l’autre côté de la baie. Il n’en reste que le phare. Pourtant, on avait la même dette qu’ici.
- La mer est belle, ce matin. | rel ysolde 1
  ysolde {tender} [dos]: Oui. Mais il faut toujours s’en méfier, même quand elle est calme.
.
? 
- Que s’est-il passé, à Port-Neuf ?
  ysolde {sad} [bouche]: Pendant onze ans, tout allait bien. Et puis les taux d’intérêt ont monté, à peine. La dette est devenue trop lourde, et en trois mois, tout le monde est parti. Ma mère a gardé la clé d’une maison qui n’existe plus.
- Vous avez reconstruit votre vie. | rel ysolde 1
  ysolde {smirk} [hanches]: Oui. Et maintenant, je surveille la dette de ce port-ci, pour que ça n’arrive pas une deuxième fois.
.
--- retour
ysolde {happy} [salut]: Vent du sud-ouest, et taux d’intérêt à quatre pour cent ! J’annonce toujours les deux, maintenant.
? 
- Vous avez regardé le phare, hier soir ? | rel ysolde 1
  ysolde {tender} [dos]: Tous les soirs. Edgar l’allume pour les bateaux. Et un peu pour moi aussi, je crois.
- Et le bateau blanc ?
  [si fait('10.7')]
  ysolde {serious} [montre_cote]: Il est reparti à l’aube, sans rien dire.
  [sinon]
  ysolde {worried} [croise]: Il est toujours là. Il ne bouge pas, et personne n’en descend. Je n’aime pas ça.
  [fin]
.
=== nils | Nils | Écolier, 9 ans et demi
look: m skin=#f3d3b4 hair=wavy hairColor=#d8b060 top=tshirt outfit=#2f8fa8 accent=#ffd166 legs=shorts pants=#5a4b3c shoes=#c9503c body=slim height=0.82
vite: 1.25
poste: garage:x1/cherche*30
routine: garage:x1/cherche|depose*14 ; dehors:quai/jongle*10 ; dehors:fontaine/jongle*8 ; capitainerie:siege1/ecrit*14 ; dehors:rue/etire*2
trait: Joue aux billes et vérifie tous les calculs.
--- debut
nils {worried} [cherche]: Bouge pas ! Ma bille est **sous** toi ! … Non, c’était un bouton.
? 
- Je t’aide à chercher. | rel nils 1
  nils {happy} [montre]: Là ! … Non, ça, c’est celle que j’ai perdue hier. Et ça, celle de mardi ! Quand on cherche bien, on retrouve toujours les **autres**.
- Tu en as combien ?
  nils {serious} [compte]: Vingt-sept. Avant, j’en avais soixante, mais j’en ai prêté. J’écris tout dans mon carnet : à qui, et pour **quand**. C’est Ada qui m’a appris.
.
? 
- Et si quelqu’un ne te les rend pas ?
  nils {serious} [pense]: Alors je ne lui prête plus. Sauf à Lucas. Lui, il est triste en ce moment, alors j’ai écrit « quand il voudra ».
- Tu veux faire quoi, plus tard ? | rel nils 1
  nils {determined} [poing]: Vérificateur ! Tout le monde fait des erreurs de calcul, et personne ne regarde. Moi, je **regarde** !
.
--- retour
nils {happy} [salut]: J’ai trouvé une erreur dans le grand livre d’Ada ! Page 212 ! Elle avait écrit un sept à la place d’un un !
? 
- Qu’a dit Ada ? | rel nils 1
  nils {happy} [montre]: Elle est devenue toute rouge. Et puis elle m’a donné un vrai **tampon** ! Il y a écrit « VÉRIFIÉ » !
- Et la bille perdue sous la voiture ?
  nils {serious} [depose]: Elle y est toujours. Matthias dit qu’il faut une grue !
.
=== ottilie | Ottilie Brandt | Porteuse de trois titres
look: f skin=#f4dccb hair=bun hairColor=#f0eee9 old=1 top=dress outfit=#6e4b6e accent=#f0dcb0 acc=earrings neck=necklace legs=skirt pants=#523652 shoes=#2f2430 body=slim height=0.94
poste: dehors:banc
routine: dehors:banc/lettre|lit*18 ; agence:x1/lettre*10 ; dehors:plante/arrose*8 ; cafe:siege2/boit*14 ; dehors:etal/achat*8
trait: A prêté de l’argent à l’État le jour de son mariage.
--- debut
ottilie {happy} [lettre]: Vous voulez voir mes trésors ? Ce sont trois obligations. On me les remboursera en 2038. J’aurai cent un ans, et je viendrai chercher l’argent **moi-même** !
? 
- Des obligations, pour un mariage ? | rel ottilie 1
  ottilie {tender} [coeur]: Les autres offraient des bagues. Mon mari m’a dit : « Ça, c’est une promesse avec une date. » J’ai trouvé ça très romantique.
- Vous n’avez pas eu peur, ces jours-ci ?
  ottilie {serious} [non]: Si, un peu. J’ai même dormi avec mes papiers sous l’oreiller. Mais les coins **piquent** !
.
? 
- Que faites-vous avec les intérêts ?
  ottilie {happy} [compte]: Je paie mon loyer. Et chaque 2 juin, j’achète une boîte de chocolats. J’en laisse la moitié pour mon mari. Il n’est plus là, mais je continue.
- Votre petit-fils apprend à lire ? | rel ottilie 1
  ottilie {happy} [livre]: Il lit tout ! Hier, il a vu « AAA » sur mes papiers. Je lui ai expliqué : c’est la meilleure note. Ça veut dire qu’on est presque sûr d’être remboursé.
.
--- retour
ottilie {happy} [salut]: Vous revoilà ! Asseyez-vous, il fait un beau soleil.
? 
- Un vrai soleil, oui ! | rel ottilie 1
  ottilie {happy} [rit]: Et ça, au moins, ça ne coûte rien !
- Tout va bien, madame Ottilie ?
  [si fait('10.3')]
  ottilie {tender} [oui]: Oui ! Le ministre n’a pas touché aux écoles. Il est venu me le dire lui-même. Il avait de la confiture sur sa cravate.
  [sinon]
  ottilie {worried} [lettre]: Oui. J’attends le 2 juin, comme d’habitude.
  [fin]
.
=== juno | Juno Vale | Greffière des promesses
look: f skin=#7a4e36 hair=dreads hairColor=#1c1210 top=tunic outfit=#8a4b3a accent=#f2e2bc legs=pants pants=#4b2d25 shoes=#2a1b17 body=regular height=1.03
poste: halle:registre/ecrit*50
routine: halle:registre/ecrit*30 ; halle:porte/dos*8 ; dehors:etal/achat*7 ; dehors:quai/pense*12 ; cafe:siege4/ecrit*12
trait: Écrit à la main toutes les dettes du port.
--- debut
juno {serious} [ecrit]: Une seconde, je finis ma phrase. « … s’engage à rendre l’argent. » Voilà ! Je recopie toutes les dettes à la main.
? 
- Pourquoi à la main ?
  juno {smirk} [montre]: Parce que les gens réfléchissent davantage avant de signer. Sur un écran, on clique trop vite.
- C’est magnifique. | rel juno 1
  juno {tender} [coeur]: Merci ! Ma lettre préférée, c’est le P. « Promettre », « prêter », « payer », « pardonner »…
.
? 
- Quelle est la plus vieille dette, ici ?
  juno {serious} [montre_haut]: Elle a cent quarante ans ! Un pêcheur a écrit : « Je rendrai la barque. » Et chaque printemps, sa famille vient nous dire : « On y pense ! »
- Vous avez déjà cassé une promesse ? | rel juno 1
  juno {sad} [bouche]: Oui, une. J’avais promis à ma sœur de lui écrire tous les dimanches. J’écris toute la journée… et j’ai oublié de lui écrire, **à elle**.
.
--- retour
juno {happy} [ecrit]: Je recopie les dettes de 2031. Il y en a beaucoup ! Cette année-là, il faudra emprunter à nouveau.
? 
- Et votre sœur ? | rel juno 1
  juno {happy} [lettre]: Je lui ai écrit dimanche ! Une page entière. Elle était tellement contente !
- Et le contrat du Cercle, il est où ?
  [si fait('10.7')]
  juno {serious} [montre]: Dans mon registre. On garde tout, même les contrats que personne n’a **signés**.
  [sinon]
  juno {worried} [croise]: Sur ma table. Il est parfait. Trop parfait. On dirait que personne n’a **réfléchi** en l’écrivant.
  [fin]
.
=== carmen | Carmen Ibarra | Patronne de « La Bonne Échéance »
look: f skin=#d79c70 hair=long hairColor=#2a1713 top=dress outfit=#c9503c accent=#ffe2a8 acc=flower legs=skirt pants=#8f3427 shoes=#5a2219 body=round
poste: cafe:x1/verre*50
routine: cafe:x1/verre|essuie*32 ; cafe:x3/tasse*12 ; dehors:porte/appelle*8 ; dehors:etal/achat*8
trait: Fait crédit à ses clients, mais avec une date précise.
--- debut
carmen {happy} [invite]: Entrez, entrez ! Ici, je fais crédit. Mais je note toujours deux choses : combien, et surtout **quand** !
? 
- Et si quelqu’un ne paie pas à la date ?
  carmen {smirk} [hausse]: Il vient me prévenir **avant**. C’est tout ce que je demande. Comme ça, on trouve une solution.
- Et si tout le monde paie ? | rel carmen 1
  carmen {happy} [danse]: Je **danse** ! La dernière fois, j’ai cassé deux chaises.
.
? 
- Pourquoi ce nom, « La Bonne Échéance » ?
  carmen {tender} [coeur]: Une échéance, c’est la date où on doit payer. Mon mari est marin, et lui aussi, il me donne toujours une date. Il a dit : « Je reviens le 6. » Et il revient le 6 !
- Quel jour sommes-nous ? | rel carmen 1
  carmen {happy} [montre]: Le 5 ! Il rentre demain !
.
--- retour
carmen {happy} [appelle]: {nom} ! Il est rentré ! Le 6, exactement comme il l’avait dit !
? 
- (Danser avec elle) | rel carmen 1
  carmen {happy} [danse]: Voilà ! Attention à la chaise ! … Oups. Tant pis !
- Et vos clients, ils ont payé ?
  carmen {smirk} [note]: Le ministre a payé, le docker aussi. Il ne reste que Juno. Elle, elle me paie en belles lettres ! J’en ai tout un mur.
.
=== brahim | Brahim Saadi | Docker
look: m skin=#a87048 hair=curly hairColor=#17100e beard=full top=overalls outfit=#3f6f86 accent=#ecc168 acc=beanie pants=#3f6f86 shoes=#2a2521 body=broad height=1.09
poste: dehors:quai
routine: dehors:quai/caisse|etire*20 ; dehors:chantier/caisse*12 ; dehors:rue/porte*3 ; cafe:siege9/mange*18 ; dehors:banc/pense*10
trait: Décharge les bateaux. Regrette le temps des oranges.
--- debut
brahim {smirk} [caisse]: Cette caisse ? Du papier. Celle-là ? Encore du papier. Avant, je portais des oranges. Au moins, je **sentais bon** !
? 
- Où sont passées les oranges ?
  brahim {serious} [hausse]: Il y en a moins. Quand les gens ont peur, ils achètent moins, et les bateaux arrivent presque vides.
- Vous voulez un coup de main ? | rel brahim 1
  brahim {surprised} [coeur]: … Avec plaisir ! Prenez de ce côté. Pliez les genoux. **Les genoux !** Voilà, c’est très bien.
.
? 
- Vous avez des dettes, vous ?
  brahim {tender} [pense]: Une seule. Un vieil homme m’a appris à faire des nœuds. Il n’a pas voulu d’argent. Il m’a dit : « Apprends-le à quelqu’un d’autre. » Je l’ai déjà appris à quarante personnes !
- Apprenez-moi un nœud. | rel brahim 1
  brahim {happy} [montre]: D’accord ! Celui-ci est très solide, et il se défait d’une seule main. Regardez bien.
.
--- retour
brahim {happy} [salut]: Des oranges ! Ce matin ! **Un bateau entier !** Les affaires reprennent !
? 
- Ça change tout ! | rel brahim 1
  brahim {tender} [tend]: Tenez, je vous offre la plus belle ! Elle vient de Solyra. Elle a poussé à côté des panneaux solaires.
- Vous apprenez toujours vos nœuds aux gens ?
  brahim {smirk} [oui]: Oui, à Nils ! Et il a trouvé comment faire encore mieux. Il a neuf ans !
.
=== edgar | Edgar Noé | Gardien du phare de Port-Neuf
look: m skin=#e6bd9b hair=long hairColor=#d9d5cc beard=full old=1 top=sweater outfit=#e8e0cf accent=#b0413a acc=beanie pants=#4d5a66 shoes=#2f2b27 body=slim height=1.05
vite: 0.85
poste: dehors:quai
routine: dehors:quai/dos*24 ; dehors:banc/lit*18 ; dehors:rue/dos*5 ; cafe:siege11/boit*16 ; dehors:plante/pense*8
trait: Garde le phare d’une ville où plus personne n’habite.
--- debut
edgar {serious} [dos]: J’allume le phare dans sept minutes. Il n’y a plus de port, là-bas, mais il y a toujours des **rochers**.
? 
- Vous gardez le phare d’une ville vide ?
  edgar {tender} [oui]: Oui. La ville est vide, mais les bateaux ont encore besoin de lumière pour ne pas couler.
- Vous devez vous sentir seul. | rel edgar 1
  edgar {smirk} [pense]: Un peu. Mais j’ai cent douze marches à monter, et la mer pour me tenir compagnie.
.
? 
- Qu’avez-vous appris, à Port-Neuf ? | rel edgar 1
  edgar {serious} [explique]: Que le danger arrive souvent quand tout a l’air d’aller bien. Pendant onze ans, on se disait : « Regardez, ça **tient** ! » Et un jour, ça n’a plus tenu.
- Le soir, Ysolde regarde votre phare.
  edgar {surprised} [coeur]: Ah bon ? … De sa fenêtre ? … Alors je vais nettoyer la vitre, de ce côté-là.
.
--- retour
edgar {tender} [salut]: Hier soir, mon phare tournait un peu trop lentement. Quelqu’un me l’a fait remarquer, depuis le quai.
? 
- Je crois que c’était ma mère. | si fait('10.5') | rel edgar 1
  edgar {serious} [oui]: La dame en gris ? Elle est restée jusqu’à l’aube. Elle comptait les secondes. Et puis elle m’a dit **merci**. Je n’ai pas compris pourquoi.
- Et la vitre, du côté d’Ysolde ?
  edgar {happy} [bouche]: Toute propre ! Et hier, de sa fenêtre, elle m’a fait signe avec une lampe. Trois fois ! Je lui ai répondu.
.
=== leonie | Léonie Brac | Cheffe de gare, en vacances
la: f.leonie_mer && MV.done('9.8')
poste: dehors:quai
routine: dehors:quai/regarde_montre|etire*24 ; dehors:banc/lit*14 ; cafe:siege6/mange*12 ; dehors:etal/achat*6
--- debut
leonie {happy} [appelle]: {nom} ! C’est moi ! J’ai pris le train ! J’étais **dedans** !
? 
- Et la mer ? | rel leonie 2
  leonie {tender} [coeur]: Elle est magnifique. Je suis restée une heure entière sans regarder ma montre !
- Qui a sifflé, à Lumina ?
  leonie {smirk} [regarde_montre]: Personne ! Le train est parti sans moi pour siffler, et tout s’est bien passé. Au début, ça m’a un peu vexée.
.
--- retour
leonie {happy} [salut]: Il est neuf heures… environ ! Vous avez entendu ? J’ai dit « **environ** » !
? 
- Je suis {fier|fière} de vous. | rel leonie 1
  leonie {happy} [rit]: Je repars jeudi. Ou vendredi. Je ne sais pas encore, et ça me plaît !
- Vous m’aviez promis une carte postale.
  leonie {tender} [tend]: La voilà ! « La mer arrive jusqu’au quai. C’est vrai. » Je vous la donne en main propre : comme ça, elle est à l’heure !
.
=== salim | Salim Benhadj | Monteur, témoin invité
la: MV.done('10.5') && !MV.done('10.7')
poste: cafe:siege8/lit*40
routine: cafe:siege8/lit*18 ; dehors:quai/pense*14 ; garage:x1/marteau|ecoute*14 ; dehors:banc/telephone*8
--- debut
salim {happy} [ecoute]: Une de leurs grues faisait un drôle de bruit. J’ai proposé mon aide à Matthias, et on l’a réparée cette nuit !
? 
- Aya va bien ? | rel salim 1
  salim {tender} [telephone]: Très bien ! Elle a déjà vingt-neuf aiguilles. Elle m’a demandé de lui rapporter un coquillage.
- Merci d’être venu.
  salim {serious} [oui]: Le ministre m’a demandé de raconter ce que j’ai vécu. Et il m’a vraiment **écouté**. Je n’ai pas l’habitude !
.
--- retour
salim {serious} [pense]: Qu’est-ce que vous allez répondre à votre mère, ce soir ?
? 
- Je ne sais pas encore.
  salim {tender} [main_epaule]: C’est normal. Prenez le temps de bien réfléchir.
- Je penserai à vous. | rel salim 1
  salim {surprised} [coeur]: … Merci. Pensez aussi à tous ceux qui ont perdu leur travail avec moi.
.
=== elena | Elena Voss | Économiste, ta mère
story: 1
la: MV.done('10.5') && !MV.done('10.7')
poste: dehors:quai
routine: dehors:quai/dos*60 ; dehors:quai/croise*45 ; dehors:rue/pense*12
trait: A construit le Cercle Zéro pour empêcher les crises.
--- debut
elena {sad} [-]: Je venais souvent ici avec ton grand-père. Au bord de la mer, il oubliait un peu son travail.
? 
- Pourquoi es-tu partie ?
  elena {serious} [-]: Parce que je croyais que mon travail était plus important que tout. J’avais tort. Mais je l’ai compris **trop tard**.
  ??
  -- J’avais sept ans.
    elena {sad} [bouche]: Sept ans et quatre mois. La veille, tu avais perdu une dent. Je l’ai toujours gardée.
    -> suite
  -- Et maintenant, tu le sais ? | rel elena 1
    elena {tired} [oui]: Oui. Mais je ne sais pas comment réparer ça.
    -> suite
  ..
- Tu aurais pu m’écrire.
  elena {sad} [lettre]: Je l’ai fait. Je t’ai écrit cent quarante lettres. Je ne les ai jamais envoyées. J’attendais d’avoir **réussi**. C’était une erreur.
  -> suite
- (Rester à côté d’elle, sans parler) | rel elena 1
  ~ 2
  elena {tender} [-]: … Hector faisait ça, lui aussi. Il restait à côté de moi, sans rien dire.
  -> suite
.
--- suite
? 
- Parle-moi de lui.
  elena {tender} [-]: Il trichait aux cartes, exprès, pour me laisser gagner. Le jour où je l’ai compris, j’étais furieuse ! Je voulais gagner pour de **vrai**.
  sora {smirk} [oui]: Avec moi aussi ! Il cachait des cartes dans sa manche… et il les oubliait.
  elena {happy} [rit]: Alors il n’a pas changé.
  -> soir
- Pourquoi as-tu créé le Cercle Zéro ?
  elena {serious} [explique]: J’avais onze ans. Il pleuvait, et des gens attendaient devant une banque pour récupérer leur argent. Un homme a laissé passer une dame. Et la banque a fermé la porte **juste devant lui**. Je n’ai jamais oublié son visage.
  ??
  -- C’est une bonne raison. | rel elena 1
    elena {surprised} [-]: … Tu ne dis pas « mais » ?
    sora {serious} [-]: Il y a un « mais ». Je te le dirai ce soir.
    -> soir
  -- Tu voulais protéger les gens. Mais maintenant, tu décides à leur place.
    elena {sad} [front]: C’est ce qu’il me disait. Lui aussi, il pensait que j’allais trop loin.
    -> soir
  ..
- J’ai trouvé mon dessin. | rel elena 1
  elena {surprised} [bouche]: …
  ~ 1.4
  elena {cry} [visage]: Il est dans ma poche depuis onze ans. L’autre jour, il est tombé quand je suis partie. Je n’étais pas prête à ce que tu me **voies**.
  -> soir
- J’ai entendu l’enregistrement. Tu l’as appelé. | si f.bande_papa | rel elena 1
  elena {surprised} [-]: Clémence l’a gardé… Je ne savais pas.
  ~ 1
  elena {sad} [-]: Il a décroché. J’ai dit : « Papa ? » Et il m’a parlé comme si j’étais partie la veille. J’avais tellement honte que j’ai raccroché. Je n’ai jamais **rappelé**.
  -> soir
.
--- soir
elena {serious} [-]: Ce soir, je vais te demander de signer mon contrat. Je crois encore que j’ai raison. Je voulais te le dire **en face**.
? 
- Et moi, je vais te dire non. | rel elena 1
  elena {tender} [-]: Je sais. Tu as le même regard qu’Hector quand il disait non.
- Je ne sais pas encore.
  elena {serious} [oui]: C’est exactement ce qu’il aurait répondu, lui aussi.
- Mange quelque chose, d’abord. | rel elena 1
  elena {surprised} [bouche]: … Tu parles comme lui.
.
--- retour
elena {tender} [-]: Le phare fait un tour toutes les douze secondes. Mais ce soir, il en met treize. Il a du retard.
? 
- Tu comptes toujours. | rel elena 1
  elena {smirk} [-]: Toujours. Et toi aussi, je crois. C’est **de famille**.
- Encore une question. 
  -> suite
- À ce soir.
  elena {serious} [oui]: À ce soir, {nom}.
.
`);
