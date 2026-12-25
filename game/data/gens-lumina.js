/* Habitants de Lumina-Nox et de l’atelier : chacun a sa vie, son caractère, ses opinions. */
window.MV.habitants('lumina', String.raw`
=== hector | Hector Valère | Horloger, ton grand-père
look: m skin=#e6bf9c hair=side hairColor=#ece7dc beard=full old=1 top=sweater outfit=#6b4326 accent=#c9a227 acc=glasses pants=#3a2c22 shoes=#2b1d14 body=slim height=0.97
story: 1
la: !MV.done('4.5')
poste: atelier:etabli/marteau|ecrit*60
routine: atelier:etabli/marteau|loupe*40 ; atelier:fauteuil/livre*30 ; atelier:centre/regarde_montre*6
trait: Il répare les horloges et pose des questions. Il répond rarement aux tiennes.
--- debut
hector {happy}: Encore là ? Tu ne vas pas rencontrer beaucoup de monde en restant dans mon atelier !
? 
- Tu vas bien ? | rel hector 1
  hector {tired} [soupire]: Je vais comme mes vieilles horloges : un peu lentement, mais je marche.
  ??
  -- Tu devrais voir un médecin.
    hector {smirk} [non]: J’en ai vu un. Il a passé tout le rendez-vous à regarder sa montre. J’ai fini par la lui réparer.
  -- Repose-toi, alors.
    hector {tender} [oui]: Promis. Juste après cette vis.
  ..
- Parle-moi de toi, avant les horloges.
  hector {serious} [explique]: J’étais économiste, je faisais des prévisions. Je disais toujours : « Ça arrivera **si** telle chose se passe. » Les gens retenaient le chiffre, et ils oubliaient le « si ».
  hector {smirk}: Une horloge, au moins, on voit tout de suite quand elle se trompe.
- À quoi sert vraiment ce médaillon ?
  hector [precise]: À te rappeler qu’il faut toujours regarder les deux : le court terme **et** le long terme. La plupart des gens n’en regardent qu’un.
.
--- lettres | si fait('1.4')
hector {serious} [ecoute]: Nila, Kaito, Arven… Tu parles déjà d’eux comme de vieux amis.
? 
- On a découvert quarante mille personnes effacées des registres. Il y avait un cercle, dessiné en bas de page.
  hector {worried} [bouche]: Un cercle ?
  hector {worried} [dos]: Il était complètement fermé, ou pas tout à fait ?
  ??
  -- Pas tout à fait fermé. Tu connais ce signe ? | flag hector_cercle | rel hector 1
    hector {sad} [non]: … Non. Je dois confondre avec autre chose.
    sora {serious} [croise]: Tu mens très mal, grand-père.
    hector {tired} [soupire]: Je sais. Laisse-moi un peu de temps, et je t’en parlerai.
  -- Aucune importance. Repose-toi. | rel hector 1
    hector {tender}: Merci. Mais ne sois pas trop {gentil|gentille} : quand quelqu’un évite une question, il faut la reposer.
  ..
- Tu serais fier de Nila. | rel hector 1
  hector {happy} [rit]: Une enfant qui pose d’aussi bonnes questions ! J’aurais aimé l’avoir comme élève.
.
--- retour
hector {happy}: Alors, tu as fait une belle erreur aujourd’hui ?
? 
- Plusieurs. | rel hector 1
  hector {happy} [applaudit]: Formidable ! C’est comme ça qu’on apprend.
- Aucune !
  hector {smirk} [pense]: Alors tu n’as rien essayé. Recommence !
- Je passais juste te voir. | rel hector 1
  hector {tender} [coeur]: C’est la meilleure raison du monde.
.
=== nila | Nila | Écolière de Nox, 12 ans
look: f skin=#9a6a45 hair=braids hairColor=#1a110b top=hoodie outfit=#e0793f accent=#ffd166 legs=shorts pants=#35506e shoes=#e8e2d2 body=slim height=0.9 back=backpack
story: 1
vite: 1.12
poste: pos:nila/salut|pense*60
routine: dehors:rue/etire*6 ; ecole:eleve1/ecrit*30 ; dispensaire:attente/lit*20 ; dehors:banc/lit*20 ; dehors:fontaine/jongle*10
trait: Veut devenir médecin. Déteste les réponses vagues.
--- debut
nila {happy} [salut]: Salut ! Tu cherches quelque chose ?
? 
- Je cherche à comprendre cette ville.
  nila {smirk}: Bon courage. Moi, ça fait douze ans.
- Pourquoi veux-tu être médecin ? | rel nila 1
  nila {serious} [coeur]: Une nuit, mon petit frère était malade. Le docteur de Lumina a refusé de venir : « On ne traverse pas le pont après vingt heures. » Alors j’ai couru chercher le médicament moi-même.
  nila {determined} [poing]: Un jour, le docteur, ce sera moi. Et je traverserai le pont à n’importe quelle heure.
- Tu devrais être en classe. | rel nila -1
  nila {angry} [hanches]: Je voudrais bien ! Mais on a une seule maîtresse pour deux écoles. Et aujourd’hui, elle est dans l’autre.
.
--- apres | si fait('1.4')
nila {happy}: Ma rue est revenue dans les livres ! Le facteur a même retrouvé notre numéro.
? 
- Et ton idée de devenir médecin ? | rel nila 1
  nila {determined} [compte]: Encore six ans d’école, puis sept ans d’études. Je serai docteure à vingt-cinq ans. J’ai déjà commencé à compter les jours.
- Tu m’écriras ? | rel nila 1
  nila {happy} [oui]: Une lettre par ville. Et toi, tu réponds, sinon j’arrête.
.
--- retour
nila {happy} [salut]: Te revoilà ! Alors, qu’est-ce qu’on mesure aujourd’hui ?
? 
- Rien. Je viens t’écouter. | rel nila 1
  nila {surprised}: Oh. Personne ne me dit jamais ça. Alors je t’avoue un truc : j’ai peur des piqûres. Pour une future médecin, c’est embêtant. Ne le répète pas !
- Tu travailles bien ?
  nila {smirk} [livre]: Mieux que toi, je parie. Os du poignet : scaphoïde, lunatum, triquetrum, pisiforme. À toi !
  sora {worried} [nuque]: … Euh. Coude ?
  nila {happy} [rit]: Perdu.
.
=== kaito | Maître Kaito | Archiviste
look: m skin=#d9ac7f hair=bun hairColor=#5a5f68 beard=goatee old=1 top=tunic outfit=#23406b accent=#c9a227 acc=glasses pants=#1f2a44 shoes=#2a2018 body=slim
story: 1
poste: archives:kaito/dossier|loupe*60
routine: archives:kaito/dossier*30 ; archives:classeur/cherche|loupe*16 ; cafe:siege1/boit*18 ; dehors:banc/lit*18 ; biblio:x1/livre*16
trait: Garde des archives pour que personne ne soit oublié.
--- debut
kaito {serious} [oui]: Vous n’avez pas rendez-vous ? Bon, asseyez-vous. Je ferai comme si je n’avais rien vu.
? 
- Pourquoi aimez-vous tant les archives ?
  kaito {tender} [explique]: Quand j’étais enfant, une inondation a détruit tous les papiers de mon village. Mon père a mis quatre ans à prouver qu’il existait.
  kaito {serious} [precise]: Depuis, je garde les papiers qui prouvent que les gens existent.
- Vous n’avez jamais envie de tout brûler ? | rel kaito 1
  kaito {surprised} [bouche]: Si, tous les vendredis soir. Puis je me fais un thé, et ça passe.
- Je peux vous aider à ranger ? | rel kaito 1
  kaito {happy} [invite]: C’est gentil. Personne ne me le propose jamais. Mais je suis le seul à m’y retrouver !
.
--- scandale | si fait('1.4')
kaito {tired} [visage]: Quelle semaine ! Trois journalistes, deux avocats, et une dame qui voulait savoir si son chat était dans mes registres.
? 
- Vous regrettez d’avoir tout ouvert ?
  kaito {determined} [non]: Pas du tout. Ça fait du bruit pendant un mois. Mais cacher la vérité, ça fait du mal pendant trente ans.
- Avez-vous trouvé qui a dessiné ce cercle ? | rel kaito 1
  kaito {worried} [cherche]: Non. Mais le papier est très cher, et ce n’est pas celui de la ville. Quelqu’un de riche est derrière tout ça.
.
--- retour
kaito {serious} [regarde_montre]: Vous arrivez juste pour le thé. Parfait !
? 
- Une anecdote d’archiviste ?
  kaito {smirk} [compte]: En 1911, un agent a compté deux fois la même famille : elle avait déménagé entre-temps ! Retenez ça : même un chiffre officiel peut être faux.
- Je repasserai.
  kaito [salue_bas]: Je le noterai.
.
=== arven | Dr Dario Arven | Chercheur en développement
look: m skin=#8f5f3c hair=curly hairColor=#22160e beard=short top=suit outfit=#4a5a3a accent=#e9bf5f acc=none pants=#2d2f33 shoes=#2a1c12 body=regular height=1.04
story: 1
poste: institut:poste/dossier|pense*60
routine: institut:poste/dossier*24 ; institut:x1/montre_haut|pense*14 ; musee:frise/montre_haut|croise*20 ; dehors:horloge/pense*8 ; cafe:siege7/note*18
trait: Se méfie de tous ceux qui disent « c’est simple, il suffit de… ».
--- debut
arven {happy} [serre_main]: Ah, vous tombez bien ! Une petite question : pourquoi les gens riches ont-ils de plus grands parapluies ?
? 
- Parce qu’ils ont plus d’argent ?
  arven {smirk} [precise]: Peut-être. Ou parce qu’il pleut plus chez eux ? Ou parce que les magasins de parapluies s’installent dans leur quartier ? Vous voyez : un seul fait, et déjà trois explications possibles !
- C’est une vraie question ? | rel arven 1
  arven {happy} [rit]: Non, je l’ai inventée. Mais vous avez tout de suite voulu répondre ! C’est comme ça qu’on se trompe : on trouve une explication trop vite.
- Je n’ai pas le temps. | rel arven -1
  arven {tired} [soupire]: Un ministre m’a dit la même chose. Il a décidé en neuf minutes, et on répare encore les dégâts.
.
--- note | si fait('1.4')
arven {happy} [journal]: Ça y est, ma note est publiée ! En tout petit, page quatorze, mais elle est publiée !
? 
- Félicitations ! | rel arven 1
  arven {tender} [coeur]: Une maîtresse d’école va la lire à ses élèves. Rien que pour ça, je suis content.
- Est-ce que cela change quelque chose ?
  arven {serious} [pense]: Pas tout de suite. Mais la prochaine fois que quelqu’un dira « Nox est pauvre parce qu’il y fait chaud », on lui répondra : « Prouvez-le ! »
.
--- retour
arven {smirk} [pense]: J’ai lu que les pays où on mange beaucoup de chocolat ont plus de prix Nobel.
? 
- Alors je vais manger du chocolat.
  arven {happy} [rit]: Allez-y ! Mais ça ne marchera pas : ce n’est pas le chocolat qui donne les prix Nobel.
- Les deux dépendent de la richesse du pays. | rel arven 1
  arven {happy} [applaudit]: Exactement ! Un pays riche achète plus de chocolat **et** paie plus de chercheurs. L’un ne cause pas l’autre.
.
=== leonie | Léonie Brac | Cheffe de gare
look: f skin=#f0c8a8 hair=short hairColor=#a0522d top=coat outfit=#7a1f2b accent=#ffd166 acc=cap legs=pants pants=#22252e shoes=#111318
la: !(f.leonie_mer && MV.done('9.8'))
poste: dehors:horloge
routine: dehors:horloge/regarde_montre*18 ; dehors:affiche/precise*10 ; dehors:arret/appelle*14 ; cafe:client1/boit*12
trait: Elle connaît tous les horaires, mais n’a jamais pris le train.
--- debut
leonie {serious} [regarde_montre]: Neuf heures douze ! Si vous marchez aussi lentement, vous allez rater votre train.
? 
- Vous chronométrez les gens ?
  leonie [precise]: Seulement ceux qui traînent. C’est gratuit !
  -> train
- Vous aimez les trains ? | rel leonie 1
  leonie {happy} [coeur]: Beaucoup ! Ce monorail relie dix villes avec un seul rail. C’est magnifique, non ?
  -> train
.
--- train
? 
- Quelle est la plus belle gare ?
  leonie {worried} [nuque]: On dit que c’est Port-Créance. La mer arrive jusqu’au quai.
  sora [pense]: « On dit » ? Vous n’y êtes jamais allée ?
  leonie {sad} [bouche]: Non… Ça fait dix-neuf ans que je fais partir les autres. Si je monte dans le train, qui sifflera le départ ?
  ??
  -- Le train partira quand même. Et vous, vous verrez la mer. | rel leonie 2 | flag leonie_mer
    leonie {surprised} [coeur]: Ça me fait un peu peur. Mais vous avez raison. Et j’ai trente-deux jours de congé à prendre…
  -- Quelqu’un doit bien rester. | rel leonie 1
    leonie {smirk} [oui]: Voilà. Si personne ne reste à quai, aucun train ne part.
  ..
- Bonne journée.
  leonie [salut]: Neuf heures quatorze.
.
--- mer | si f.leonie_mer && fait('3.1')
leonie {happy} [billets]: Regardez ! J’ai acheté mon billet pour Port-Créance ! Il est dans ma poche depuis huit jours. Je vérifie tout le temps qu’il est encore là.
? 
- Quand partez-vous ? | rel leonie 1
  leonie {smirk} [regarde_montre]: Quand j’aurai moins peur. Jeudi, je pense.
- Vous m’enverrez une carte ? | rel leonie 1
  leonie {happy} [oui]: Promis. Et elle arrivera à l’heure !
.
--- retour
leonie [regarde_montre]: Vous revoilà ! Et vous marchez plus vite que la dernière fois.
? 
- Je m’améliore.
  leonie {happy} [oui]: Bravo ! Je vais le noter.
- Un train est en retard ?
  leonie {angry} [hanches]: En retard ? Ici, jamais ! On ne prononce pas ce mot.
.
=== oumar | Oumar Sall | Boulanger de Nox
look: m skin=#5a3a26 hair=buzz hairColor=#120c08 beard=full top=shirt outfit=#e9e2d0 accent=#b5651d acc=none pants=#5a4a3a shoes=#2b1d14 body=strong
poste: dehors:porte
routine: dehors:porte/balaie*14 ; dehors:etal/vend|pain*40 ; dehors:rue/caisse*8 ; cafe:siege5/mange*16
trait: Vend le meilleur pain de Nox. Fait crédit, puis oublie de le noter.
--- debut
oumar {happy} [pain]: Goûte ! Non, ne paie pas. Goûte d’abord, tu me diras après.
? 
- Il est délicieux ! | rel oumar 1
  oumar {happy} [applaudit]: De la farine de Cendréblé, l’eau d’ici, et beaucoup d’amour !
  -> prix
- Combien coûte-t-il ?
  oumar {serious} [compte]: Six nox. À Lumina, le même pain coûte un écu. Avec un écu, chez moi, tu en achètes deux !
  -> prix
.
--- prix
? 
- Pourquoi est-il moins cher ici ? | rel oumar 1
  oumar [explique]: Mon loyer est plus petit, mon fils travaille avec moi, et mes clients n’ont pas beaucoup d’argent. Alors je vends moins cher.
- Vous gagnez votre vie ?
  oumar {tired} [nuque]: Pas beaucoup. Madame Dia a trois enfants, et le vieux Sam ne peut plus travailler. Je leur fais crédit, je l’écris à la craie… et la pluie efface tout.
  ??
  -- Notez-les à l’encre. Sinon, vous fermerez, et ils n’auront plus de pain. | flag oumar_encre | rel oumar 1
    oumar {surprised} [pense]: C’est vrai. Si je donne tout, je devrai fermer, et ils n’auront plus de pain du tout. Ma femme dit la même chose !
  -- Laissez la pluie faire son travail. | flag oumar_craie | rel oumar 1
    oumar {happy} [rit]: Ha ! Je savais que tu avais du cœur. Tiens, un deuxième pain.
  ..
.
--- suite | si fait('2.2')
oumar {serious}: Tu reviens de Cendréblé, on m’a dit ? La farine arrive en retard ce mois-ci.
? 
- La récolte a été bonne, puis tout le monde a eu faim en même temps. | rel oumar 1
  oumar {sad} [oui]: Mon grand-père venait de là-bas. Il disait : « Chez nous, quand la récolte est bonne, il y a plus de monde à table. Alors chacun mange pareil. »
- Vous allez augmenter vos prix ?
  [si f.oumar_encre]
  oumar {determined}: De dix pour cent. J’ai prévenu tout le monde, et personne n’a râlé. Une dame m’a même dit : « Il était temps ! »
  [sinon]
  oumar {worried} [nuque]: Je n’ose pas. Alors j’ai fait des pains plus petits, au même prix. Tu crois que ça se voit ?
  sora {smirk} [oui]: Payer pareil pour en avoir moins, c’est une hausse de prix cachée. Les économistes connaissent bien ça !
  oumar {surprised}: Ah bon ? Je croyais l’avoir inventé !
  [fin]
.
--- retour
oumar {happy} [pain]: Tu as l’air d’avoir faim, toi ! Assieds-toi.
? 
- Deux pains, s’il vous plaît. | rel oumar 1
  oumar {happy} [tend]: Je t’en mets trois. Le troisième, tu le donneras à quelqu’un qui en a besoin.
- Non merci, je sors de table.
  oumar {surprised} [coeur]: … Je fais comme si je n’avais rien entendu.
.
=== wendel | Aristide Wendel | Professeur à la retraite
look: m skin=#efcfb4 hair=bald hairColor=#d8d8d8 beard=mustache old=1 top=vest outfit=#5b4a6b accent=#d9c27a acc=monocle pants=#33302e shoes=#1c1512 body=round
poste: dehors:banc
routine: dehors:banc/livre*40 ; dehors:fontaine/pense*12 ; biblio:siege1/lit*30 ; cafe:siege9/boit*20
trait: A enseigné quarante ans. Corrige encore les fautes de tout le monde.
--- debut
wendel {serious} [precise]: Vous alliez dire « bonjour », n’est-ce pas ? Il est midi trois. On dit « bon après-midi ».
sora {surprised}: Je n’ai encore rien dit.
wendel {smirk} [oui]: Je préfère corriger à l’avance.
? 
- Vous étiez professeur ?
  wendel {tender} [explique]: Quarante ans, à l’école de Nox. J’ai appris à lire à la moitié du conseil de la ville.
  ??
  -- Quel élève vous a le plus marqué ? | rel wendel 1
    wendel {sad} [livre]: Un garçon, Ismaël. Il était très fort en maths. Mais à quatorze ans, il a dû partir travailler à l’usine, pour aider sa famille.
    wendel {serious}: On compte les usines qui ferment. Mais personne ne compte les enfants doués qui n’ont pas pu étudier.
  -- Vous devez être fier. 
    wendel {smirk} [hausse]: Oui, surtout quand ils n’écrivent plus « plutot » sans accent.
    sora {smirk}: « Plutôt », avec un accent sur le o.
    wendel {happy} [applaudit]: Très bien ! Un point pour vous.
  ..
- Que lisez-vous ?
  wendel [livre]: Un livre sur la patience. Je n’ai jamais réussi à le finir.
- Je préfère m’en aller. | rel wendel -1
  wendel {smirk}: Dites plutôt : « Je préfère partir. » C’est plus court.
.
--- ismael | si rel('wendel')>0 && fait('3.4')
wendel {happy} [lettre]: J’ai reçu une lettre d’Ismaël, mon ancien élève ! Il a trente-huit ans, et il a repris ses études. C’est un certain Léo qui lui a donné envie.
? 
- Je connais Léo ! | rel wendel 1
  wendel {surprised}: Vraiment ? Alors remerciez-le de ma part. Et dites à Ismaël que je suis très fier de lui.
- Il n’est jamais trop tard.
  wendel {tender} [essuie_larme]: D’habitude, je déteste cette phrase. Mais là, vous avez raison.
.
--- retour
wendel [livre]: Asseyez-vous. Dites-moi un mot que vous avez appris hier.
? 
- « Proximal ». | rel wendel 1
  wendel {happy} [oui]: Du latin « proximus » : le plus proche. Très bien, vous pouvez rester.
- « Croissanterie ».
  wendel {angry} [front]: Ça n’existe pas ! Sortez.
  wendel {smirk}: … Revenez. Est-elle bonne, au moins ?
.
=== ines | Inès Laporte | Infirmière au dispensaire
look: f skin=#c98f63 hair=ponytail hairColor=#2a1a10 top=labcoat outfit=#eef3f7 accent=#3aa0a0 acc=none legs=pants pants=#3aa0a0 shoes=#ffffff
poste: dispensaire:comptoir
routine: dispensaire:soin/ecrit*16 ; dispensaire:comptoir/note|telephone*20 ; dispensaire:soigne/prend*10 ; dehors:banc/telephone*10
trait: Soigne cent personnes par jour, et voudrait en soigner plus.
--- debut
ines {tired} [front]: C’est grave ? Alors je vous soigne tout de suite. Sinon, revenez mardi, je suis débordée !
? 
- C’est une question. Mais je peux attendre. | rel ines 1
  ines {surprised}: Merci ! D’habitude, ceux qui peuvent attendre sont ceux qui crient le plus fort.
  -> soin
- Vous avez l’air épuisée. | rel ines 1
  ines {tender} [soupire]: On est trois infirmières pour trente mille habitants. À Lumina, elles sont soixante ! Le problème, ce n’est pas moi. C’est qu’on n’est pas assez.
  -> soin
.
--- soin
? 
- De quoi avez-vous le plus besoin ?
  ines {serious} [compte]: De temps ! Avec une infirmière de plus, on pourrait **empêcher** les gens de tomber malades, au lieu de seulement les soigner.
- Pourquoi rester ici ?
  ines {tender} [coeur]: On m’a proposé un travail à Lumina : le double du salaire, et deux fois moins de patients. J’avais dit oui. Et puis, le dernier jour, une petite fille m’a offert un dessin.
  ines {smirk}: Alors j’ai déchiré le contrat, et je suis restée. Mon banquier est encore fâché.
  ??
  -- Vous avez bien fait. | rel ines 1
    ines [hausse]: Je crois, oui. Mais certains soirs, je pense à l’appartement que j’aurais eu.
  -- Vous auriez pu partir sans honte. | rel ines 2
    ines {surprised} [essuie_larme]: … On ne me l’avait jamais dit. Merci. Ça m’aide à être vraiment contente d’être restée.
  ..
.
--- retour
ines {happy} [salut]: Pas de fièvre ? Rien de cassé ? Alors tu viens juste me voir ! Ça me fait plaisir, assieds-toi.
? 
- Comment va le dispensaire ?
  [si fait('1.4')]
  ines {happy} [compte]: Beaucoup mieux ! Depuis que les trois rues sont revenues dans les registres, on reçoit quarante mille vaccins de plus. On a corrigé un tableau, et des gens sont protégés !
  [sinon]
  ines {worried} [nuque]: On reçoit des vaccins pour deux cent soixante mille habitants. Pourtant, je suis sûre qu’on est trois cent mille. Il doit y avoir une erreur dans les chiffres.
  [fin]
- Je file, ne te surmène pas. | rel ines 1
  ines {smirk}: Trop tard ! Mais c’est gentil.
.
=== vance | Théodule Vance | Agent immobilier
look: m skin=#f2cdb0 hair=side hairColor=#3a2a1c beard=none top=suit outfit=#2e4d8f accent=#ff7a59 acc=sunglasses pants=#1d2438 shoes=#0f0f12
poste: dehors:vitrine
routine: dehors:vitrine/invite*20 ; dehors:rue/telephone*10 ; dehors:ecran/pense*10 ; cafe:siege2/telephone*20 ; dehors:affiche/precise*10
trait: Pourrait vendre un parapluie en plein désert.
--- debut
vance {happy} [invite]: Vous, vous cherchez un appartement ! Je le vois tout de suite.
sora {surprised}: Pas du tout.
vance {smirk} [precise]: Ils disent tous ça, au début.
? 
- Que vendez-vous ?
  vance {happy} [montre_cote]: « Bel appartement lumineux, avec vue sur Nox. »
  sora {serious}: Sur les gens qui n’ont pas de lumière ?
  vance {worried} [nuque]: Euh… Disons que c’est très calme, le soir.
  -> nox
- Vous avez déjà vendu à Nox ?
  vance {surprised} [rit]: À Nox ? Les gens n’ont pas d’argent. Ils me paieraient avec du pain !
  -> nox
.
--- nox
? 
- Vous y êtes déjà allé, au moins ?
  vance {worried} [bouche]: Pas depuis longtemps… En fait, j’y suis né. Rue des Lampes. Mais je ne le dis pas à mes clients.
  ??
  -- Vous devriez en être fier. | rel vance 1 | flag vance_nox
    vance {sad} [soupire]: Ma mère y habite encore. Elle croit que je suis notaire. Je n’ai jamais osé lui dire la vérité.
  -- Un secret comme ça vaut une remise, non ? | rel vance 1
    vance {happy} [rit]: Vous êtes {doué|douée} en affaires, vous ! Vous devriez travailler avec moi.
  ..
- Votre métier est immoral. | rel vance -2
  vance {angry} [croise]: Je vends des appartements, c’est tout. Ce n’est pas moi qui décide que Lumina est riche et Nox pauvre.
.
--- mere | si f.vance_nox && fait('1.4')
vance {tender} [coeur]: J’ai lu le journal. La rue des Lampes faisait partie des rues effacées. Officiellement, ma mère n’existait plus ! Elle m’a appelé pour savoir si c’était grave.
? 
- Et que lui avez-vous répondu ? | rel vance 1
  vance {happy}: Que j’arrivais, avec des fleurs. Et je lui ai avoué mon vrai métier. Elle a ri pendant dix minutes ! « Je le savais. Tu n’as jamais su mentir. »
- Vendez-lui un ascenseur.
  vance {happy} [rit]: Au rez-de-chaussée ? … Attendez, je vais trouver un argument !
.
--- retour
vance {happy} [salut]: Ah, vous revoilà ! Toujours pas décidé à acheter ?
? 
- Quoi de neuf ?
  vance {smirk} [telephone]: Un studio de neuf mètres carrés. Tellement petit qu’on touche les deux murs en même temps ! Je dis que c’est « pratique ».
- Toujours pas acheteur.
  vance {smirk} [oui]: Un jour, vous direz oui !
.
=== suzanne | Suzanne Aubry | Doyenne du quartier, 84 ans
look: f skin=#f0d2ba hair=bun hairColor=#f2f2ee old=1 top=robe outfit=#6f5a8a accent=#e8d9a0 acc=glasses legs=skirt pants=#4a3f5c shoes=#3a2f2a body=round height=0.93 neck=scarf
vite: 0.72
poste: dehors:banc
routine: dehors:banc/livre|regarde_montre*50 ; dehors:plante/arrose*14 ; dehors:fontaine/pense*12 ; ecole:tableau/lit*10
trait: A connu la ville quand Lumina et Nox n’en faisaient qu’une.
--- debut
suzanne {happy}: Viens t’asseoir, mon petit. J’aime bien avoir de la visite.
? 
- Avec plaisir. | rel suzanne 1
  suzanne {happy} [rit]: À la bonne heure ! Les gens passent toujours trop vite.
  -> avant
- Vous habitez ici depuis longtemps ?
  suzanne {tender} [oui]: Depuis toujours : quatre-vingt-quatre ans ! La ville a changé trois fois de nom. Moi, une seule fois, quand je me suis mariée.
  -> avant
.
--- avant
suzanne {tender} [montre_cote]: Avant, Lumina et Nox, c’était la même ville. Le dimanche, on dansait tous ensemble sur le pont.
? 
- Que s’est-il passé ?
  suzanne {serious} [pense]: Rien de spectaculaire. Pas de guerre, pas de mur. À Lumina, on a construit une université. À Nox, on a dit : « L’année prochaine. » Et ça a duré soixante ans.
  suzanne {smirk}: On cherche toujours un grand coupable. Mais parfois, c’est juste un petit retard, répété chaque année.
- Avec qui dansiez-vous ? | rel suzanne 2
  suzanne {happy} [coeur]: Avec un ingénieur de Lumina. Il dansait très mal ! Il m’a écrit pendant deux ans, et puis plus rien.
  ??
  -- Vous avez gardé ses lettres ?
    suzanne {tender}: Toutes. Même celle où il s’est trompé de prénom !
  -- Vous auriez pu traverser le pont.
    suzanne {sad} [soupire]: Lui aussi. Chacun attendait que l’autre fasse le premier pas. Ne fais jamais ça, mon petit.
  ..
.
--- retour
suzanne {happy} [invite]: Ah, te revoilà ! Tu restes cinq minutes, ou tu es encore {pressé|pressée} ?
? 
- Cinq minutes. | rel suzanne 1
  suzanne {tender}: Alors écoutons les oiseaux, sans parler. … … Voilà. C’était très bien.
- Un conseil pour ma route ?
  suzanne {smirk} [precise]: Méfie-toi des gens qui disent « c’était mieux avant ». J’y étais ! On avait froid aux pieds.
.
=== basile | Basile Oriol | Violoniste de rue
look: m skin=#e3b48c hair=wavy hairColor=#6b3f22 beard=short top=vest outfit=#7a3f2e accent=#f2c14e acc=hat pants=#3b4a3f shoes=#4a2f1d body=slim
poste: dehors:fontaine
routine: dehors:fontaine/violon*50 ; dehors:rue/salue_bas*6 ; dehors:arret/violon*30 ; cafe:x2/violon*30
trait: Transforme les courbes de l’économie en musique.
--- debut
basile {happy} [salue_bas]: Une chanson ? Une valse ? Une crise économique ? Je sais tout jouer !
? 
- Une récession ? Au violon ?
  basile {happy} [violon]: Facile ! Je joue de plus en plus grave, je m’arrête, puis je remonte **lentement**. Comme dans une vraie crise : on tombe vite, et on remonte doucement.
- Jouez-moi Lumina-Nox. | rel basile 1
  basile {serious} [violon]: Deux mélodies qui commencent sur la même note. L’une monte d’un pour cent, l’autre de deux. Au début, elles vont bien ensemble. À la fin, elles n’ont plus rien à voir.
  sora {surprised}: C’est exactement ce que j’ai calculé.
  basile {smirk}: Eh bien moi, je l’ai mis en musique !
.
? 
- Vous vivez de votre musique ?
  basile {smirk} [compte]: Ça dépend des jours. Lundi, onze nox. Mardi, quatre écus. En moyenne ça va, mais je ne sais jamais ce que je gagnerai demain.
  ??
  -- Et le mercredi ?
    basile {happy} [rit]: Rien du tout. Il pleuvait.
  -- Vous avez pensé à un vrai travail ? | rel basile -1
    basile {sad} [hausse]: J’ai été comptable pendant six ans. Je m’ennuyais tellement que je chantais les additions.
  ..
- Tenez, une pièce. | rel basile 1
  basile {happy} [salue_bas]: Mille mercis ! Ce soir, je mange chaud.
.
--- retour
basile {happy} [violon]: J’ai écrit un morceau sur toi ! Il commence bien, il s’arrête d’un coup, et il finit par une question.
? 
- Et la fin ?
  basile {smirk}: Elle n’est pas écrite. Ça dépend de ce que tu vas faire !
- Joue-le. | rel basile 1
  basile {tender} [violon]: … Voilà. Tu as entendu ? À la fin, on dirait que la musique attend une réponse.
.
=== kim | Kim Dao | Coursière
look: f skin=#e8bd92 hair=bob hairColor=#17120e top=hoodie outfit=#2f8f6b accent=#ffd23f acc=headphones legs=shorts pants=#23272f shoes=#ff7a3d back=backpack body=slim
vite: 1.35
poste: dehors:rue
routine: dehors:porte/tend*5 ; dehors:rue/telephone*4 ; dehors:etal/prend*6 ; dehors:porte/colis*5 ; dehors:arret/etire*6 ; cafe:client2/boit*8
trait: Livre partout, très vite. Rêve d’ouvrir son propre atelier.
--- debut
kim {happy} [colis]: Pardon, pardon, je suis pressée ! Bon, j’ai trente secondes. Vas-y, parle !
? 
- Où cours-tu comme ça ?
  kim [compte]: Au dispensaire, puis à la gare. Dix-huit colis avant midi ! Je traverse le pont vingt fois par jour.
- Tu ne t’arrêtes jamais ?
  kim {smirk} [etire]: Si, la nuit. Et encore, je dors vite !
.
? 
- C’est quoi, ton rêve ? | rel kim 1
  kim {tender} [coeur]: Ouvrir un atelier de vélos-cargos ! J’ai les plans, et déjà trois clients. Il me manque juste l’argent pour commencer.
  kim {angry} [hanches]: La banque de Lumina a refusé de me prêter. Ils ont regardé mon adresse, à Nox, et c’était fini.
  ??
  -- Demande un prêt avec tes trois clients comme preuve. | rel kim 1 | flag kim_preuve
    kim {surprised} [pense]: Leur montrer mes commandes, pour prouver que je peux rembourser… Bonne idée !
  -- C’est injuste. | rel kim 1
    kim [hausse]: Oui, c’est injuste. Mais se plaindre ne suffit pas : il me faut une autre solution.
  ..
- Tu as de belles chaussures.
  kim {happy}: C’est ma troisième paire cette année ! Elles s’usent, comme les machines. Et il faut les remplacer.
.
--- atelier | si f.kim_preuve && fait('3.1')
kim {happy} [victoire]: ILS ONT DIT OUI ! Une petite banque m’a prêté l’argent ! J’ai mon atelier ! Le toit fuit, mais c’est MON toit !
? 
- Bravo, patronne ! | rel kim 2
  kim {happy} [rit]: Redis-le ? … Encore une fois ? … Bon, j’y vais, j’ai du travail !
- Pense à remplacer tes outils quand ils s’useront. | rel kim 1
  kim {smirk} [precise]: Déjà prévu ! Je mets dix pour cent de côté chaque mois pour ça.
.
--- retour
kim [telephone]: J’ai trente secondes pour toi. Vas-y !
? 
- Tu vas battre ton record ?
  kim {determined}: Hier, vingt-deux colis. Demain, vingt-trois ! Si j’augmente comme ça tous les jours, dans un mois j’en livre quatre-vingts !
  sora {smirk}: C’est la croissance composée : un petit plus, chaque jour, et ça va très vite.
  kim {happy}: Quoi ? Pas le temps, je file !
- Prends une pause. | rel kim 1
  kim {surprised}: Une… quoi ? … C’est bizarre, j’entends les oiseaux. Ils chantent toujours comme ça ?
.
=== anselme | Anselme Roque | Gardien du musée
look: m skin=#d8a47a hair=short hairColor=#7d7d7d beard=full old=1 top=coat outfit=#3b3f58 accent=#b0843c acc=cap pants=#2a2d3a shoes=#17181f body=strong
poste: musee:frise
routine: musee:visite/dos*20 ; musee:frise/croise|soupire*20 ; musee:visite2/pense*16 ; dehors:porte/etire*8
trait: Garde le musée le jour. La nuit, il y ajoute des dessins en cachette.
--- debut
anselme {serious} [dos]: Regardez, mais ne touchez pas aux courbes, s’il vous plaît !
? 
- C’est votre préférée, celle-là ?
  anselme {tender} [montre_haut]: La troisième en partant du bas. Elle reste plate pendant cent cinquante ans… et d’un coup, elle monte. Ça me redonne le moral.
- Vous vous ennuyez ? | rel anselme 1
  anselme {smirk} [hausse]: Jamais. J’aime regarder les visiteurs. Hier, un monsieur venu d’Argentine a pleuré devant la courbe de son pays. Je lui ai prêté mon mouchoir.
.
? 
- Vous avez de la peinture sur les doigts. | rel anselme 1
  anselme {worried} [bouche]: Chut ! … La nuit, je dessine de tout petits personnages le long des courbes. Pour rappeler que derrière les chiffres, il y a des gens.
  ??
  -- Je ne dirai rien. | rel anselme 1 | flag anselme_secret
    anselme {happy} [oui]: Merci ! Regardez l’année 1846, sur la courbe du blé. J’ai dessiné un papa qui tient la main de son enfant.
  -- Il faut le dire au directeur ! | rel anselme -1
    anselme {smirk} [croise]: Il le sait déjà. Il m’a même demandé d’ajouter un chien !
  ..
- Bonne garde.
  anselme [oui]: Merci. Bonne visite !
.
--- retour
anselme [dos]: Vous revenez voir les courbes, ou mes petits personnages ?
? 
- Les bonshommes. | rel anselme 1
  anselme {happy} [montre_haut]: J’en ai ajouté un nouveau. Il a une montre à deux cadrans, il voyage beaucoup, et il pose des questions à tout le monde. Ça vous rappelle quelqu’un ?
- Les courbes.
  anselme {smirk}: Elles n’ont pas bougé depuis hier. C’est normal, ce sont des courbes sur deux cents ans !
.
`);
