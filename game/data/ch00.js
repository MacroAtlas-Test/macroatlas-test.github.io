/* Prologue : L’atelier des heures */
window.MV.distribution(String.raw`
hector | Hector Valère | Horloger, ton grand-père | m skin=#e6bf9c hair=side hairColor=#ece7dc beard=full old=1 top=sweater outfit=#6b4326 accent=#c9a227 acc=glasses pants=#3a2c22 shoes=#2b1d14 body=slim height=0.97
elena | Elena Voss | Économiste, ta mère | f skin=#e3b48c hair=bun hairColor=#3a2a20 top=suit outfit=#28303f accent=#bfe6ff legs=pants pants=#1c222e shoes=#111318 body=slim height=1.02
fille | Une jeune fille | Visiteuse | f skin=#8a5a3c hair=pigtails hairColor=#1b120c top=hoodie outfit=#d96a4a accent=#ffd166 legs=skirt pants=#355e7d body=slim height=0.9
`);
window.MV.chapitre(0, { id: '', nom: 'Prologue', sous: 'L’atelier des heures', acte: '', couleur: '#8a6a35' }, String.raw`
=== mission 0 | Les deux temporalités
niveau: 1
diapos: D1 p. 4-7 ; D6 p. 3-4
fiches: 1.1.1 6 6.1
statut: conforme | exacte | 1 | sans calcul
--- scene lieu=atelier hector=etabli jour=17.6 pluie=0.8 mus=atelier
# tictac 0.6
* hector devant montre
* hector tient marteau
* hector absorbe
@ large
~ 1.6
*! sora entre centre
sora [hausse]: Bonjour Hector ! Tu voulais me voir ? Encore une horloge à réparer ?
* hector lache
* hector remarque
* hector tourne sora
hector {smirk} [oui]: Non, pas une horloge. Un objet qui va t’aider à comprendre l’économie d’un pays.
sora {happy} [croise]: L’économie ? Ça a l’air compliqué.
hector {smirk} [precise]: Pas si on commence par le début. Tiens, prends ce médaillon.
* hector prend medaillon_main
*! hector va sora
*! hector donne medaillon_main sora
@ gros sora
sora {surprised} [medaillon_]: Il y a deux cadrans… et ils n’indiquent pas la même chose. Il est cassé ?
hector [non]: Non, c’est normal. Chaque cadran montre une partie différente de l’économie.
sora [medaillon_]: Laquelle ?
hector {serious} [compte+explique]: Le cadran de **Pierre** montre le **long terme** : ce qui change lentement, en dizaines d’années. Les machines, les études, les inventions. Le cadran de **Mercure** montre le **court terme** : ce qui bouge en quelques mois. L’emploi, les prix, les taux d’intérêt.
sora [pense]: Donc pour savoir si un pays va bien, je regarde lequel ?
hector [montre+explique]: Les deux ! Un pays peut avoir une mauvaise année et rester solide. Un autre peut avoir une bonne année et être fragile. Beaucoup de gens confondent les deux.
* sora tient medaillon
# medaillon tremble
@ gros sora
~ 1.4
sora {worried} [medaillon_]: Tiens, les aiguilles se séparent. C’est grave ?
* hector va fenetre
hector {tired} [soupire]: Pas forcément. Une économie n’est pas une montre bien réglée. Les économistes utilisent des **modèles**, c’est-à-dire des versions simplifiées de la réalité. Ça aide à comprendre, mais ça ne dit pas tout.
# son tiroir
~ 0.6
# son papier
* sora lache
* sora tourne etabli
*! sora va etabli
* sora prend lettre
@ gros sora
sora {surprised} [lit_]: Une lettre signée « Elena Voss »… Mais c’est maman ! Elle t’a écrit ?
* hector humeur worried
@ large
*! hector va sora vite
* sora lache
* hector prend lettre
hector {sad} [dos]: Oui. Il y a longtemps, avant de partir.
sora {serious}: Et tu ne m’en as jamais parlé ? Qu’est-ce qu’elle dit ?
hector {tired} [soupire]: Pas aujourd’hui, {nom}. Je t’expliquerai quand ce sera le bon moment.
*! hector pose lettre
? Que fais-tu ?
- Lui demander pourquoi il garde cette lettre | rel hector 1 | flag lettre | choix prologue=lettre
  sora {tender}: Tu gardes cette lettre à portée de main. Elle compte pour toi ?
  * hector assis fauteuil
  hector {sad} [coeur]: Beaucoup. Je la relis certains soirs. Et je n’ai jamais su quoi lui répondre.
  sora {tender}: Tu me la feras lire, un jour ?
  hector {tender}: Oui, promis. Le jour où elle pourra vraiment t’aider.
- Plaisanter sur le médaillon | rel hector 1 | choix prologue=blague
  sora {smirk} [medaillon]: Deux cadrans, et aucun ne donne l’heure ! Tu as déjà vendu un truc pareil ?
  hector {happy} [rit]: Oui, à un ministre. Il est revenu se plaindre. Je lui ai dit que l’appareil marchait très bien, et que c’était son pays qui était en retard !
  sora {happy} [rit]: Tu es impossible.
- Se préparer à partir tout de suite | choix prologue=partir
  sora {determined}: Bon. Par où est-ce que je commence ?
  hector {smirk} [nuque]: Tu es {pressé|pressée}, comme ta mère. Reste encore deux minutes, il te manque quelque chose.
.
* sora va centre
* hector debout
*! hector va etabli
* hector prend carnet
*! hector donne carnet sora
hector {serious} [precise]: Voici ton carnet : tu y noteras tout ce que tu apprends. Avant de partir, montre-moi que tu sais lire les deux cadrans.
--- donnees fictives | Huit nouvelles arrivées à l’atelier
Cadran de Pierre | le **long terme** : ce qui change lentement
Cadran de Mercure | le **court terme** : ce qui bouge vite
! Le long terme, c’est ce que l’économie est **capable** de produire : machines, compétences, idées, ressources.
! Le court terme, ce sont les écarts **autour** de cette capacité : production, emploi, prix, taux d’intérêt.
> Imagine une baignoire. Le cadran de Pierre mesure la **taille de la baignoire**. Le cadran de Mercure mesure les **vagues** à la surface.
--- objectif
Associer chaque nouvelle au bon cadran, dire pourquoi, puis comprendre les **limites** de ce classement.
--- travail
? tri meca | Sur quel cadran ranges-tu chaque nouvelle ?
cat: p=🪨 Pierre (long terme) | m=💧 Mercure (court terme)
o p | Des chercheurs découvrent une nouvelle technologie. :: Une découverte reste. Elle augmente durablement ce que l’on sait produire.
o m | La banque centrale relève brusquement ses taux directeurs. :: Emprunter coûte plus cher tout de suite : les achats et les chantiers ralentissent en quelques mois.
o p | Le pays construit des usines et des ponts, année après année. :: C’est l’accumulation de capital physique. Elle est lente, et elle dure.
o m | Les clients se ruent sur les banques pour retirer leur argent. :: Une panique bancaire est un choc brutal de confiance. Elle bouge en quelques jours.
o p | Les familles ont moins d’enfants et la population vieillit. :: Une transformation démographique prend des décennies.
o m | Les prix montent soudain plus vite que prévu. :: C’est une variation inattendue de l’inflation : le cadran de Mercure réagit d’abord.
o p | Les élèves vont plus longtemps à l’école, et apprennent mieux. :: C’est du capital humain. Il faut une génération pour en voir tout l’effet.
o m | Pendant un trimestre, les ménages achètent beaucoup moins. :: C’est un choc temporaire de demande. La capacité de produire, elle, n’a pas changé.
indice: demande-toi : est-ce que cela change la taille de la baignoire, ou seulement les vagues ?
? qcm modele | Une région perd 5 % de sa production en un an. Ses usines, ses écoles et ses savoirs sont intacts. Quel cadran regardes-tu en premier ?
+ Le cadran de Mercure : c’est un écart autour d’une capacité qui n’a pas bougé :: Exactement. La baignoire a la même taille, c’est une vague vers le bas.
- Le cadran de Pierre : une baisse de production est toujours structurelle :: Non : ici, rien de ce qui fait la capacité de produire n’a changé.
- Aucun : une seule année ne veut rien dire :: Une année suffit pour voir une fluctuation. C’est justement le métier du cadran de Mercure.
? num calcul | Cette région produisait 200. Elle perd 5 % en un an, sans que sa capacité change. Combien produit-elle maintenant, et quelle est la taille de la « vague » ? Écris la **nouvelle production**.
rep: 200 * (1 - 0.05)
dec: 0
unite: unités
piege: 195 :: Tu as retiré 5 **unités**. On retire 5 **pour cent** de 200, c’est-à-dire 10.
piege: 210 :: Elle perd 5 %, elle ne les gagne pas.
sol: \(200 \times (1 - 0{,}05) = 190\). La capacité reste à 200 : la vague mesure −10. C’est l’écart que surveille le cadran de Mercure.
? qcm interp | Quelle est la **limite** de ce classement en deux cadrans ?
+ Une même nouvelle peut toucher les deux : une longue crise finit par abîmer les compétences et les machines :: Oui. Au bout de plusieurs années de chômage, on perd des savoir-faire. Le court terme peut laisser une trace longue.
- Le long terme commence toujours après exactement dix ans :: Non. La durée dépend du modèle utilisé : moins de 10 ans pour les fluctuations, jusqu’à 25 ans pour la convergence de Solow, une génération chez Malthus.
- Le court terme ne sert à rien si le long terme va bien :: Une récession coûte cher à ceux qui la vivent, même quand l’avenir est bon.
? choix avis | Hector te demande ce que tu surveillerais en priorité si tu dirigeais une région.
* Le cadran de Pierre : préparer l’avenir | choix priorite=pierre :: Hector hoche la tête. « Bien. N’oublie pas ceux qui ont faim ce mois-ci. »
* Le cadran de Mercure : protéger les gens maintenant | choix priorite=mercure :: Hector hoche la tête. « Bien. N’oublie pas ceux qui naîtront dans vingt ans. »
* Les deux, même si c’est épuisant | choix priorite=deux :: Hector sourit. « Alors tu dormiras peu. Mais tu dormiras bien. »
--- correction
1. Il n’y a pas encore de formule ici. On utilise une **distinction** du cours : le **long terme** (la tendance, les capacités de production) et le **court terme** (les fluctuations autour de cette tendance).
2. On regarde l’effet **principal** de chaque nouvelle, celui qui arrive en premier. On suppose que le choc est isolé : une seule chose change à la fois.
3. Pas de calcul, mais une règle claire :
- la nouvelle change ce que l’on **peut** produire (machines, compétences, idées, ressources, population) : cadran de **Pierre** ;
- la nouvelle change l’**utilisation** de ce que l’on peut produire (demande, taux d’intérêt, prix, emploi) : cadran de **Mercure**.
4. Quatre nouvelles vont sur la Pierre : découverte technologique, usines et ponts, démographie, école. Quatre vont sur le Mercure : taux directeurs, panique bancaire, surprise d’inflation, baisse passagère des achats.
5. Pour chaque ligne, on se pose toujours la même question : « dans dix ans, est-ce que cela aura changé la capacité du pays ? » Oui : Pierre. Non : Mercure.
6. Une économie a **deux horloges**. Une crise passagère peut toucher un pays en pleine forme. Et un pays peut sembler calme alors que ses fondations s’usent.
7. - Croire que « grave » veut dire « long terme ». Une panique bancaire est très grave, et pourtant très rapide.
- Croire que les deux cadrans sont séparés pour toujours : une crise qui dure abîme aussi la capacité de produire.
- Fixer une durée magique. Chaque modèle a son propre horizon.
--- scene lieu=atelier hector=fenetre sora=centre jour=18.4 pluie=0.5 mus=atelier
# tictac 0.5
hector {tender} [oui]: Bravo, tu as compris. Maintenant, un conseil pour la route.
*! hector va sora
hector {serious} [compte]: Quand on te montre un chiffre, pose trois questions : qu’est-ce qu’il mesure ? Qu’est-ce qu’on a supposé ? Et qu’est-ce qu’on a oublié ?
sora {worried} [nuque]: Et si je me trompe ?
hector {tender} [main_epaule]: Ce n’est pas grave, si tu comprends pourquoi. C’est comme ça qu’on apprend.
# medaillon
# musique mystere
* sora tient medaillon
@ gros sora
~ 1.2
sora {surprised} [medaillon_]: Le médaillon s’allume ! On dirait une carte, avec dix points de lumière. Et celui du nord-ouest clignote.
@ duo sora hector
sora {surprised}: C’est la ville de Lumina-Nox.
hector {serious} [montre_cote]: Alors c’est ta première étape. Dans cette ville, il y a un quartier riche, Lumina, et un quartier pauvre, Nox. Va comprendre pourquoi.
*! hector assis fauteuil
hector {tired} [visage]: Moi, je reste ici, à l’atelier.
@ gros hector
~ 1.3
@ duo sora hector
sora {tender}: Je t’écrirai !
hector {smirk}: Écris-moi surtout tes erreurs. Ce sont elles qui m’intéressent.
--- suite
+ rel hector 1
Tu as reçu le **médaillon** et le **Carnet**. La touche **I** consulte le médaillon, la touche **C** ouvre le Carnet.
Dix régions t’attendent. La première est toute proche : Lumina-Nox, au bout du chemin.
`);
