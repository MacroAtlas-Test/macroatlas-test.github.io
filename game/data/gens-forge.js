/* Habitants de Forgédon et d’Académia */
window.MV.habitants('forge', String.raw`
=== maren | Maren Holt | Cheffe de chantier
look: f skin=#e8b993 hair=short hairColor=#8c8f96 top=overalls outfit=#3f5a78 accent=#d98a3a acc=headband legs=pants pants=#3f5a78 shoes=#2a2018 body=broad height=1.03
story: 1
poste: ateliers:x1/note|precise*60
routine: ateliers:poste/marteau*20 ; ateliers:x1/note|montre*16 ; dehors:chantier/precise|hanches*18 ; plan:poste/dossier*16 ; dehors:gravats/pelle*10
trait: Pense à tout le monde, sauf à se reposer.
--- debut
maren {serious} [hanches]: Vous venez visiter, ou vous venez aider ? Parce qu’ici, on a besoin de bras !
? 
- Par ici, alors. | rel maren 1
  maren {smirk} [tend]: Tenez, prenez cette brique. Voilà ! Vous avez déjà fait plus que trois ministres.
- Comment tenez-vous le coup ?
  maren {tired} [soupire]: Je me lève, et je fais ce qu’il y a à faire. Puis je recommence le lendemain.
  ??
  -- Et Léo ? | rel maren 1
    maren {tender} [coeur]: Léo ? C’est ce que j’ai de plus précieux.
  -- Bon courage.
    maren [oui]: Merci. Il m’en faut un peu chaque matin.
  ..
.
--- refus | si fait('3.5')
maren {determined} [croise]: J’ai mal dormi. J’ai refusé beaucoup d’argent, et je me demande si j’ai eu raison.
? 
- Tu as eu raison. | rel maren 1
  maren {smirk}: Pourtant, il manque encore des fenêtres à la moitié des maisons. … Merci quand même.
- Tu auras froid plus longtemps. Mais chez toi. | rel maren 1
  maren {tender} [oui]: « Chez moi. » Oui, c’est exactement ça. C’est pour ça que j’ai dit non.
.
--- retour
maren [note]: Mille deux cent quarante briques posées aujourd’hui ! Hier, mille deux cents. On avance !
? 
- Et vous, vous vous reposez quand ? | rel maren 1
  maren {smirk} [pense]: Quand mon dos me dira d’arrêter.
- Où est Léo ?
  [si choix['leo'] === 'usine']
  maren {tender}: À l’usine. Il a trouvé une erreur dans les réglages du chef. Et le pire, c’est qu’il a raison !
  [sinon]
  maren {happy} [montre_cote]: À l’université, avec ses livres. Hier soir, il m’a expliqué une formule d’économie. Et j’ai tout compris ! J’étais très fière. De nous deux.
  [fin]
.
=== leo | Léo Holt | Fils de Maren
look: m skin=#ecc09a hair=curly hairColor=#7a4a28 top=hoodie outfit=#4f7a5a accent=#e9bf5f legs=pants pants=#2e3a4a shoes=#d9d2c0 body=slim height=1.02 freckles=1
story: 1
poste: universite:x2/livre|pense*60
routine: universite:x2/livre*20 ; dehors:banc/livre*18 ; cafe:siege6/ecrit*18 ; ateliers:x2/tape*18 ; dehors:rue/ecoute*6
trait: Démonte tout pour comprendre comment ça marche.
--- debut
leo {smirk} [pense]: Toi, tu as l’air de savoir ce que tu veux faire de ta vie. C’est comment ?
? 
- Je fais semblant. | rel leo 1
  leo {happy} [rit]: Enfin quelqu’un d’honnête ! Maman dit que ça s’arrange à trente ans.
- J’ai une mission.
  leo {smirk} [hausse]: Tu as de la chance. Moi, je dois choisir entre l’usine et l’université, et je n’y arrive pas.
  ??
  -- Tu vas jouer ta vie à pile ou face ?
    leo {serious} [non]: Presque ! Je lance la pièce, et quand elle est en l’air, je sens tout de suite ce que j’espère. C’est très pratique.
  -- Fais ce que tu aimes.
    leo {worried} [nuque]: Oui, mais il faut aussi de l’argent pour manger.
  ..
.
--- choix | si fait('3.4')
[si choix['leo'] === 'academia']
leo {happy} [livre]: Troisième semaine à l’université ! J’ai compris un théorème, perdu mon écharpe et mangé beaucoup de lentilles. Je n’ai jamais été aussi heureux !
[sinon]
[si choix['leo'] === 'usine']
leo {serious} [essuie]: À l’usine, ça va. J’ai proposé une amélioration. Le chef a dit non… puis il l’a faite. J’ai gardé la lettre de l’université, au cas où.
[sinon]
leo {tired} [front]: Je travaille à l’usine le matin, et j’étudie le soir. Je m’endors tellement souvent dans le tram que je me réveille au bout de la ligne !
[fin]
[fin]
? 
- Tu regrettes ? 
  leo {serious} [pense]: Un peu. En choisissant une chose, j’ai renoncé à l’autre. Les économistes appellent ça le **coût d’opportunité**. C’est exactement ce que je ressens.
- Je suis {fier|fière} de toi. | rel leo 1
  leo {tender} [coeur]: Arrête, je vais pleurer !
.
--- retour
leo {happy} [salut]: Devinette : qu’est-ce qui grandit quand on le partage ?
? 
- Une idée ? | rel leo 1
  leo {happy} [applaudit]: Oui ! Moi, je pensais aux poux, mais ta réponse est mieux.
- Aucune idée.
  leo {smirk}: … Tu as presque trouvé : la réponse, c’est « une idée » !
.
=== tomas | Tomas | Forgeron, nouvel ouvrier
story: 1
la: MV.chapterDone(2) && !MV.chapterDone(5)
poste: ateliers:x3/marteau*60
routine: ateliers:x3/marteau*30 ; dehors:chantier/marteau*18 ; cafe:client2/boit*16 ; dehors:arret/regarde_montre*12 ; foyer:table1/ecrit*14
trait: A quitté son village pour travailler à Forgédon.
--- ville
tomas {happy} [montre_cote]: Tu as vu cette grue ? En une minute, elle soulève ce que mon village porte en une semaine !
? 
- Tu ne regrettes pas la vallée ?
  tomas {tender} [pense]: Un peu. L’odeur du blé me manque. Mais ici, au moins, personne n’a faim l’hiver.
- Tu as trouvé où dormir ? | rel tomas 1
  tomas {happy} [rit]: Au foyer des ouvriers. On est six dans la chambre, et on parle cinq langues. Mais on ronfle tous pareil !
.
--- brevet | si fait('3.5')
tomas {happy} [lettre]: Regarde ! « Brevet numéro 4 112. Nouvelle charrue. Inventeur : Tomas. » C’est officiel, l’idée est à **moi** !
? 
- Avant toi, onze inventeurs n’ont jamais eu ce papier. | rel tomas 1
  tomas {tender} [coeur]: Je sais. J’ai écrit leurs prénoms au dos, pour ne pas les oublier.
- Tu vas devenir riche ?
  tomas {smirk} [hausse]: Assez pour m’acheter une deuxième chemise. C’est déjà bien !
.
--- retour
tomas {happy} [salut]: Tu veux du pain de la cantine ? Il est moins bon que chez moi. Mais ici, il y en a **tous les jours**.
? 
- Merci ! | rel tomas 1
  tomas {happy}: Prends-en deux ! J’ai un vrai contrat, maintenant. J’ai même des dimanches libres !
- Des nouvelles des enfants ?
  tomas {tender}: Oui ! La grande lit déjà mieux que moi. Et le petit a démonté le poêle. Un futur inventeur !
.
=== radek | Radek Novy | Grutier
look: m skin=#f0c7a6 hair=buzz hairColor=#b98a4a beard=short top=jacket outfit=#d97a2b accent=#ffe08a acc=helmet pants=#39424f shoes=#22201c body=broad height=1.08
poste: dehors:chantier
routine: dehors:chantier/precise|montre_haut*30 ; dehors:gravats/hanches*12 ; cafe:siege9/mange*18 ; dehors:banc/telephone*10
trait: Travaille à trente mètres de haut… et il a le vertige.
--- debut
radek {happy} [salut]: Vu d’en haut, vous étiez {tout petit|toute petite} !
? 
- Vous n’avez pas peur, là-haut ?
  radek {worried} [bouche]: Si, tous les jours. Mais ne le dites pas aux autres.
  ??
  -- Pourquoi continuer, alors ? | rel radek 1
    radek {tender} [montre_haut]: Parce que le soir, de là-haut, je vois les fenêtres s’allumer. Il y en a une de plus chaque semaine. Ça veut dire que des gens rentrent chez eux.
  -- Il faut changer de métier !
    radek {smirk} [non]: J’adore mon métier ! C’est seulement la hauteur que je n’aime pas.
  ..
- Vous avez construit tout ça ?
  radek {smirk} [hausse]: Moi, j’ai seulement soulevé les murs. On a tous construit la ville, ensemble.
.
--- retour
radek {happy} [montre_haut]: Trois cent trente et une fenêtres allumées, hier soir !
? 
- Laquelle est la vôtre ? | rel radek 1
  radek {tender}: Celle qui reste allumée toute la nuit. Ma fille a peur du noir.
- Bravo à vous tous.
  radek [oui]: Merci. On est fiers de nous !
.
=== hedda | Hedda Kranz | Professeure de mathématiques
look: f skin=#f3d3b8 hair=bun hairColor=#d9d9d4 old=1 top=suit outfit=#5b3f63 accent=#c9d27a acc=glasses legs=skirt pants=#3f2c46 shoes=#1c161f body=slim
poste: universite:chaire
routine: universite:chaire/tableau*30 ; universite:x1/pense*12 ; dehors:banc/lit*18 ; cafe:siege2/ecrit*16 ; dehors:horloge/regarde_montre*5
trait: Elle fait un peu peur, mais elle n’abandonne jamais un élève.
--- debut
hedda {serious} [precise]: Vous venez pour mon cours ?
sora {surprised}: Non, je visite seulement.
hedda {smirk}: Dommage. Il me reste une place au premier rang.
? 
- Vous croyez aux modèles, vous ?
  hedda {serious} [explique]: Je les utilise, mais sans y croire aveuglément. Un modèle, c’est un outil : on le change quand il ne marche plus.
- Vous connaissez Léo Holt ? | rel hedda 1
  hedda {happy} [oui]: Le garçon qui a corrigé mon calcul devant toute la classe ? Il avait raison. Il ira loin.
.
? 
- Pourquoi enseigner si longtemps ?
  hedda {tender} [pense]: L’an dernier, une femme m’a arrêtée dans la rue. Elle construit des ponts. Elle m’a dit : « J’étais nulle en maths, et vous m’avez attendue. »
  hedda {smirk} [essuie_larme]: Excusez-moi… j’ai de la craie dans l’œil.
- Un conseil ?
  hedda {smirk} [precise]: Méfiez-vous des calculs qui tombent juste du premier coup. Vérifiez toujours.
.
--- retour
hedda [tableau]: Un instant, je cherche mon erreur.
? 
- Je peux regarder ? | rel hedda 1
  hedda {surprised}: Bien sûr. Regarder quelqu’un se tromper, c’est très utile. Asseyez-vous.
- Je repasserai.
  hedda: D’accord. J’en ai jusqu’à jeudi !
.
=== bruno | Bruno Tedesco | Cuisinier de la cantine
look: m skin=#dba77c hair=curly hairColor=#241711 beard=mustache top=tshirt outfit=#f2eee2 accent=#c0392b acc=headband pants=#6b6f78 shoes=#2b2b2b body=round
poste: cafe:x1/verre
routine: cafe:x1/remue|verre*40 ; dehors:etal/achat*14 ; foyer:cuisine/remue*30 ; dehors:porte/essuie*6
trait: Nourrit huit cents ouvriers avec un tout petit budget.
--- debut
bruno {happy} [appelle]: À table ! … Ah non, il est trop tôt. Mais goûtez quand même !
? 
- C’est quoi ? | rel bruno 1
  bruno {smirk} [remue]: Un ragoût. Avec trois carottes et très peu de bœuf.
- Comment faites-vous avec si peu ?
  bruno {serious} [compte]: Depuis qu’on épargne plus, j’ai un tiers de viande en moins. Alors je mets deux fois plus d’épices ! C’est moins riche, mais c’est joyeux.
.
? 
- Les ouvriers ne se plaignent pas ?
  bruno {tender} [explique]: Si, tous les jours à midi ! Et cinq minutes plus tard, ils chantent. Tant qu’ils chantent, tout va bien.
- Vous cuisinez depuis longtemps ? | rel bruno 1
  bruno {sad} [nuque]: Oui. Avant la guerre, j’avais un restaurant avec douze tables. Il a été détruit. Je n’ai retrouvé qu’une seule fourchette. Celle-ci.
  sora {tender}: Vous la gardez toujours sur vous ?
  bruno {smirk}: Toujours. J’ai perdu mes murs, mais je sais toujours cuisiner. Ça, personne ne peut me le prendre.
.
--- retour
bruno {happy} [tend]: Ah, vous revoilà ! Aujourd’hui : lentilles !
? 
- C’est délicieux. | rel bruno 1
  bruno {happy} [coeur]: Vous mentez très bien, merci !
- Et le restaurant ?
  [si fait('3.5')]
  bruno {happy} [compte]: J’ai trouvé un local, avec quatre tables ! J’accrocherai ma fourchette au mur.
  [sinon]
  bruno {tender} [pense]: Un jour, je l’espère. Pour l’instant, je cuisine pour toute l’usine.
  [fin]
.
=== salome | Salomé Adeyemi | Étudiante en génie civil
look: f skin=#5c3a26 hair=afro hairColor=#17100b top=jacket outfit=#c9503f accent=#f4d35e legs=pants pants=#2b3350 shoes=#f1ede2 body=regular
vite: 1.1
poste: universite:x1
routine: universite:x1/carnet|note*20 ; dehors:gravats/note|precise*14 ; dehors:chantier/croise*10 ; cafe:siege7/tape*18 ; dehors:affiche/precise*6
trait: Future ingénieure. Remarque ce que personne ne regarde.
--- debut
salome {happy} [carnet]: Dites, ce mur… vous le trouvez droit ?
? 
- Euh… oui ?
  salome {smirk} [non]: Perdu ! Il penche de deux degrés. Mais tout le monde me dit « oui » sans regarder.
- Non, il penche. | rel salome 1
  salome {happy} [applaudit]: MERCI ! J’ai demandé à quatorze personnes. Vous êtes {le premier|la première} à **regarder vraiment** !
.
? 
- Pourquoi es-tu venue à Académia ?
  salome {serious} [montre_cote]: Je viens de Port-Créance. Là-bas, il n’y avait pas d’argent pour les écoles. Ici, on m’a donné une bourse. Un jour, je construirai des ports !
- Tu connais Léo ? | rel salome 1
  salome {happy} [rit]: Celui qui s’endort dans le tram ? Oui ! Il a corrigé mes notes de cours, et il a ajouté des **dessins** partout.
  sora {smirk}: Et ses corrections étaient justes ?
  salome {smirk} [bouche]: Oui, toutes. Même le dessin du hérisson était réussi.
.
--- retour
salome [note]: Je calcule en combien de temps on reconstruirait la ville si tout le monde avait fait plus d’études.
? 
- Et alors ? | rel salome 1
  salome {happy} [compte]: Au début, on perd deux ans, parce que les gens étudient au lieu de travailler. Mais ensuite, on en gagne onze ! Ça vaut le coup.
- Ton mur ?
  salome {smirk}: Il penche de trois degrés, maintenant. Personne ne m’écoute !
.
=== viktor | Viktor Lamm | Vétéran, joueur d’échecs
look: m skin=#e2b38f hair=side hairColor=#9b9b9b beard=stubble old=1 top=jacket outfit=#4c5a4a accent=#8a7a4a acc=beanie pants=#3a3f3a shoes=#1f1c18 body=slim
vite: 0.75
poste: dehors:banc
routine: dehors:banc/pense*50 ; dehors:gravats/dos*12 ; foyer:canape/lit*20 ; cafe:siege11/boit*20
trait: N’aime pas parler de la guerre. Joue aux échecs tout seul.
--- debut
viktor {serious} [pense]: Le cavalier en f3. … Oh, pardon. Je joue contre mon frère.
sora [cherche]: Mais… il n’y a personne en face de vous.
viktor {tired} [oui]: Je sais. Il est mort pendant la guerre.
? 
- Je peux prendre sa place ? | rel viktor 2 | flag viktor_echecs
  viktor {surprised}: Vous savez jouer ?
  sora {smirk}: Un peu. Mon grand-père m’a appris. Je perds presque toujours !
  viktor {tender} [invite]: Alors asseyez-vous. Mon frère aussi perdait tout le temps. Je crois qu’il le faisait exprès, pour me faire plaisir.
- Je vous laisse tranquille. | rel viktor 1
  viktor {tired} [salue_bas]: Merci. C’est gentil de le comprendre.
.
? 
- Vous étiez là, pendant les onze jours ?
  viktor {serious} [dos]: Oui.
  ~ 1
  viktor {serious}: On me demande toujours combien de bâtiments ont été détruits. Moi, je pense surtout au marché du samedi. Il y avait un marchand de ballons.
- La ville renaît, non ?
  viktor {tender} [montre_cote]: Oui. On a même planté un arbre, là où ma maison est tombée. Il pousse bien.
.
--- retour
viktor [pense]: Ah, vous revoilà ! On joue ?
? 
- Une partie ? | rel viktor 1
  [si f.viktor_echecs]
  viktor {happy} [invite]: J’ai trouvé votre point faible : vous protégez tous vos pions, comme si c’étaient des gens.
  sora {tender}: C’est peut-être ça, le plus important.
  viktor {tender} [oui]: Peut-être bien.
  [sinon]
  viktor {tender} [invite]: Asseyez-vous. Il fait encore jour, on a le temps.
  [fin]
- Comment allez-vous ?
  viktor {smirk}: Mieux qu’hier. Ce matin, j’ai vu un marchand de ballons.
.
=== greta | Greta Simm | Conseillère municipale
look: f skin=#f1cbb0 hair=wavy hairColor=#6e2f22 top=suit outfit=#2f4f4f accent=#e8c872 legs=pants pants=#223a3a shoes=#141a1a neck=necklace body=regular
poste: plan:x1
routine: plan:x1/note*16 ; plan:x2/explique*10 ; dehors:kiosque/lit*8 ; dehors:affiche/explique*10 ; cafe:siege4/telephone*14
trait: Voulait que la ville épargne soixante pour cent. N’aime pas qu’on le lui rappelle.
--- debut
greta {happy} [serre_main]: Bienvenue à Forgédon, la ville qui travaille dur ! Vous votez ici ?
? 
- Non, je suis de passage.
  greta {smirk} [oui]: Dommage !
  -> soixante
- Épargner soixante pour cent, c’était votre idée ? | rel greta -1
  greta {angry} [croise]: C’était juste une **proposition** !
  -> soixante
.
--- soixante
? 
- Pourquoi vouloir aller si loin ?
  greta {serious} [nuque]: Quand j’étais petite, l’usine a fermé et ma famille a manqué de tout. Je me suis promis que ça n’arriverait plus. Alors je veux toujours plus de machines !
  ??
  -- C’est compréhensible. | rel greta 1
    greta {tender} [soupire]: Merci. Mais Maren m’a répondu : « Les machines, ça ne se mange pas. » Et elle a raison.
  -- Il faut aussi vivre, entre-temps. | rel greta 1
    greta {smirk} [oui]: Mon fils de six ans m’a dit la même chose. Il voulait des chaussures neuves.
  ..
- Bonne chance pour la suite.
  greta {happy}: Merci ! J’en aurai besoin aux élections.
.
--- retour
greta {happy} [salut]: Vous revoilà ! Une phrase pour le journal ?
? 
- « Forgédon a refusé de vendre ses chiffres. » | rel greta 1 | si fait('3.5')
  greta {happy} [note]: Magnifique ! Je peux dire que c’est de moi ?
  sora {smirk}: Non, c’est de Maren.
  greta {tired}: … Évidemment.
- Sans commentaire.
  greta {smirk}: Vous feriez un très bon ministre !
.
=== odilon | Odilon Pike | Ferrailleur
look: m skin=#c68e62 hair=dreads hairColor=#4a3a2a beard=goatee top=hoodie outfit=#6b6b4a accent=#b5651d acc=none pants=#4a4438 shoes=#2f261c body=regular back=backpack
poste: dehors:gravats
routine: dehors:gravats/cherche|creuse*26 ; dehors:rue/caisse*6 ; dehors:etal/vend*16 ; dehors:chantier/depose*6 ; cafe:client1/boit*10
trait: Ramasse le métal dans les ruines. Rend gratuitement les photos qu’il trouve.
--- debut
odilon {happy} [creuse]: Du cuivre, un clou, encore un clou… Oh, une **photo** !
* odilon geste depose
sora [ecoute]: Vous cherchez quoi ?
odilon [explique]: Du métal, pour le revendre. Mais dans les ruines, je trouve aussi des souvenirs.
? 
- Que faites-vous des photos ? | rel odilon 1
  odilon {tender} [montre]: Je les accroche au mur du foyer, pour que les gens les retrouvent. La semaine dernière, une dame a retrouvé la photo de son mariage. Elle a pleuré de joie.
- Ça rapporte, la ferraille ?
  odilon {smirk} [compte]: Un peu. Même cassée, une machine vaut encore quelque chose : on peut fondre son métal.
  sora {smirk}: Donc elle perd de la valeur, mais jamais complètement.
  odilon {happy} [rit]: Voilà ! Vous le dites mieux que moi.
.
--- retour
odilon {happy} [salut]: J’ai trouvé un vieux réveil ! Il manque une pièce à l’intérieur, mais il marche !
? 
- … Donnez-le à Léo Holt. C’est le sien ! | rel odilon 1
  odilon {surprised}: Vous savez à qui il est ? Vous êtes {magicien|magicienne}, ou quoi ?
- Belle trouvaille.
  odilon {smirk}: Merci ! Mais il sonne à trois heures du matin, et je ne sais pas pourquoi.
.
`);
