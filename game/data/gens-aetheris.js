/* Habitants d'Aetheris-Fédéral */
window.MV.habitants('aetheris', String.raw`
=== mireille | Mireille Lavigne | Retraitée, « institut de statistique »
look: f skin=#f3d3bd hair=wavy hairColor=#e9e6e0 old=1 top=jacket outfit=#7a8fb8 accent=#f4d9a6 acc=glasses legs=skirt pants=#55627f shoes=#3f3a44 body=round height=0.95
story: 1
poste: dehors:banc
routine: dehors:banc/note*16 ; dehors:etal/achat|note*10 ; dehors:plante/pense*8 ; cafe:siege2/boit*14 ; dehors:rue/dos*4
trait: Note le prix du même panier tous les jours. Adore offrir des livres.
--- debut
mireille {serious} [note]: Un pain, deux œufs, une orange. Une seconde, je termine mon calcul.
? 
- Je peux voir votre carnet ? | rel mireille 1
  mireille {surprised} [carnet]: Oh ! On ne me le demande jamais. Tenez. À la page 40, j’ai collé une fleur : c’est l’année où l’orange a baissé.
- Pourquoi ce panier-là ?
  mireille {tender} [coeur]: C’était notre petit-déjeuner du dimanche, avec mon mari. Il n’est plus là, mais je continue à noter les prix. J’ai l’impression de lui parler.
.
? 
- Vous arrivez à payer vos courses ?
  mireille {smirk} [compte]: C’est difficile. J’ai arrêté d’acheter des œufs le mercredi, puis le mardi. Ça se fait **petit à petit**, alors personne ne s’en rend compte.
- Vous connaissez bien Rémi ? | rel mireille 1
  mireille {happy} [oui]: C’est mon voisin ! Il monte mes courses, et je tricote des chaussons pour son futur bébé. J’en ai déjà fait neuf paires.
.
--- livre | si fait('9.6')
mireille {happy} [livre]: Ma petite-fille a lu le livre en une nuit ! Elle m’a appelée à six heures du matin pour me raconter la fin.
? 
- Ça vaut plus que tous les chiffres ! | rel mireille 1
  mireille {tender} [note]: Oui ! Je l’ai noté dans mon carnet. Dans la colonne des prix, j’ai mis un cœur.
- Et le panier, aujourd’hui ?
  mireille {serious} [note]: Un écu dix-neuf. Il a **baissé** ! J’ai recompté trois fois. Et pour fêter ça, j’ai mangé l’orange.
.
--- retour
mireille {happy} [salut]: Ah, vous revoilà ! Vous mangez bien, au moins ?
? 
- J’ai pris un pain, deux œufs, une orange. | rel mireille 1
  mireille {tender} [bouche]: … Mon panier ! Vous allez me faire pleurer.
- Que dit le carnet ?
  mireille {serious} [note]: Que les prix montent un tout petit peu chaque jour. Et à la fin, ça fait beaucoup.
.
=== remi | Rémi Castel | Emprunteur, futur papa
look: m skin=#e3b18a hair=curly hairColor=#4a2f1d beard=stubble top=hoodie outfit=#3f8a78 accent=#f7dba0 pants=#3b4654 shoes=#e8e2d4 body=regular
vite: 1.15
story: 1
poste: dehors:porte
routine: dehors:porte/porte*10 ; dehors:rue/telephone*4 ; dehors:etal/achat*6 ; dehors:banc/lit*12 ; cafe:siege9/ecrit*12
trait: Va bientôt être papa. A emprunté pour acheter son appartement.
--- debut
remi {happy} [porte]: Pardon ! Je monte un lit de bébé ! Il y a quarante-deux vis sur la notice, et j’en ai trouvé quarante-**trois** !
? 
- Félicitations ! C’est pour quand ? | rel remi 1
  remi {happy} [coeur]: En mars ! On ne sait pas encore si c’est une fille ou un garçon. On garde la surprise.
- Il vous reste une vis en trop.
  remi {worried} [cherche]: Oui, et ça m’inquiète. D’où elle **vient** ?
.
? 
- L’inflation vous aide, il paraît ?
  remi {worried} [nuque]: Oui. Je rembourse toujours la même somme, alors que mon salaire monte un peu. Donc c’est de plus en plus facile. Mais madame Mireille, elle, en souffre. Ça me gêne.
- Vous n’avez rien fait de mal. | rel remi 1
  remi {tender} [oui]: Non. J’ai juste eu de la chance. J’ai emprunté au bon moment.
.
--- retour
remi {happy} [salut]: Le lit du bébé est monté ! Il penche un peu.
? 
- Et la vis en trop ? | rel remi 1
  remi {smirk} [montre]: Je l’ai gardée. On ne sait jamais !
- Comment va votre voisine ?
  [si fait('9.6')]
  remi {happy} [oui]: On s’entraide. Quand les prix montent, c’est moi qui achète les œufs. Quand ils baissent, c’est elle.
  [sinon]
  remi {worried} [bouche]: Elle n’achète plus d’œufs le mardi. Elle croit que je ne l’ai pas remarqué.
  [fin]
.
=== victor | Victor Hallgren | Ancien gouverneur
look: m skin=#efcbb0 hair=side hairColor=#dcdad5 beard=mustache old=1 top=suit outfit=#39424f accent=#9c2f34 acc=bowtie pants=#2b323c shoes=#17191d body=slim height=1.04
story: 1
poste: victor:bureau/lettre*60
routine: victor:bureau/lettre*36 ; victor:jeu1/pense*20 ; dehors:banc/lit*14 ; dehors:plante/dos*8 ; dehors:rue/dos*4
trait: A fait baisser l’inflation, mais beaucoup de gens ont perdu leur travail.
--- debut
victor {serious} [lettre]: Lettre numéro neuf mille cent quatre. « Monsieur, mon fils voulait devenir pilote… » Pardon. Je finis toujours de lire avant de parler.
? 
- Vous leur répondez ? | rel victor 1
  victor {tender} [ecrit]: À tous. Je leur écris : « Vous avez raison. »
- Vous le referiez ?
  victor {serious} [pense]: Je ne sais pas. Le matin, je me dis que oui. Le soir, je me dis que non.
.
? 
- Vous avez connu ma mère ?
  victor {serious} [oui]: Oui, quand elle était étudiante. Elle m’a demandé **combien** de lettres j’avais reçues. Mais elle n’a jamais demandé ce qu’il y avait dedans. J’aurais dû lui en lire une.
- Apprenez-moi à jouer aux échecs. | rel victor 1
  victor {smirk} [croise]: Première règle : regardez votre adversaire, pas les pièces. Vous le faites déjà très bien !
.
--- retour
victor {smirk} [invite]: Ah, vous revoilà ! On rejoue ? Je m’attends à zéro inflation. Vous choisissez combien ?
? 
- Zéro. | rel victor 1
  victor {tender} [serre_main]: Voilà. Vous avez tenu parole. C’est simple à dire, et très difficile à faire !
- Deux.
  victor {happy} [rit]: Aïe ! Vous m’avez trompé. La prochaine fois, je ne vous croirai plus.
.
=== jeanne | Jeanne Aubert | Gouverneure, en mission à Aetheris
story: 1
la: MV.done('8.6') && !MV.chapterDone(9)
poste: banque:poste/dossier*60
routine: banque:poste/dossier|ecrit*36 ; banque:x1/croise|telephone*16 ; dehors:fontaine/dos*8 ; cafe:siege11/lit*12
--- debut
jeanne {tired} [front]: Il n’y a pas de canards, ici. J’ai cherché partout. Ça me manque.
? 
- Qui les nourrit, à Bourselac ? | rel jeanne 1
  jeanne {tender} [telephone]: Théophile. Il croit que je ne le sais pas ! Il leur donne du pain encore **chaud**.
- Vous tenez le coup ?
  jeanne {serious} [oui]: On me demande de baisser mes taux dix-neuf fois par jour. Je réponds toujours : « Lisez la règle, elle est affichée dans l’entrée. »
.
--- tenir | si fait('9.5')
[si choix.taux === 'ceder']
jeanne {sad} [croise]: J’ai cédé. Les emplois sont sauvés, mais ils annoncent déjà sept pour cent pour le mois prochain. J’ai peur que ça ne s’arrête plus.
[sinon]
jeanne {tired} [soupire]: J’ai tenu bon. Des gens m’en veulent, et je les comprends. Mais si j’avais cédé, tout le monde aurait payé plus tard.
[fin]
? 
- Je suis avec vous. | rel jeanne 1
  jeanne {tender} [main_epaule]: Merci. Ça m’aide beaucoup.
- Et maintenant ?
  jeanne {serious} [regarde_montre]: Maintenant, je fais exactement ce que j’ai **promis**. C’est comme ça qu’on gagne la confiance des gens.
.
--- retour
jeanne {serious} [-]: Pas de commentaire ! … Oh, pardon, c’est l’habitude. Bonjour, {nom}.
? 
- Bonjour, Jeanne. | rel jeanne 1
  jeanne {happy} [coeur]: Un simple bonjour, sans question derrière ! J’adore ça.
- Dites-moi un secret.
  jeanne {smirk} [bouche]: Vous vous souvenez du lingot en chocolat ? Je l’ai mangé. J’ai mis une pierre peinte à la place.
.
=== aurore | Aurore Lindqvist | Présidente de l’Assemblée fédérale
look: f skin=#f1d8c6 hair=bob hairColor=#6d5a4c old=1 top=suit outfit=#5b2f4d accent=#e7cf96 acc=earrings legs=skirt pants=#44233a shoes=#231820 body=regular height=1.02
poste: audience:juge/dossier*50
routine: audience:juge/dossier|table*28 ; audience:barre/pense*8 ; dehors:rue/dossier*4 ; dehors:fontaine/telephone*8 ; cafe:siege7/lit*12
trait: Fait taire trois cents élus avec un marteau.
--- debut
aurore {serious} [table]: Vous pouvez rester deux minutes ? Mais sans parler. Mon médecin veut que je me repose un peu.
? 
- (Se taire avec elle) | rel aurore 1
  ~ 1.2
  aurore {peace}: … Merci. Ici, personne n’arrive à se taire aussi longtemps !
- C’est difficile, de présider ?
  aurore {smirk} [hausse]: Il y a dix régions, et chacune a de bonnes raisons. Mon travail, c’est de les faire discuter sans qu’elles se fâchent.
.
? 
- Vous connaissez l’Architecture Zéro, le système du Cercle ?
  aurore {serious} [pense]: On me l’a proposé. Une seule personne déciderait de tout, et il n’y aurait plus de disputes. J’étais très fatiguée, ce soir-là. J’ai failli signer.
  aurore {serious} [non]: Et puis mon chat s’est assis sur le contrat, et il n’a plus voulu bouger. Ça m’a laissé le temps de réfléchir. Je n’ai pas signé.
- Vous avez encore des doutes ? | rel aurore 1
  aurore {tender} [oui]: Tous les jours ! Et c’est bien. Il faut se méfier des chefs qui ne doutent jamais.
.
--- retour
aurore {smirk} [regarde_montre]: On se repose encore deux minutes ?
? 
- Deux minutes. | rel aurore 1
  ~ 1
  aurore {happy}: Bravo ! Vous avez battu le record.
- L’Assemblée est calme ?
  aurore {tired} [soupire]: Pas du tout ! Ils ont discuté pendant quatre heures. La démocratie, c’est lent. Mais au moins, tout le monde peut parler.
.
=== casimir | Casimir Poix | Huissier du Palais
look: m skin=#f5d8c2 hair=bald beard=full hairColor=#8c7d6c top=suit outfit=#1f2430 accent=#c9a23a acc=monocle neck=tie pants=#1f2430 shoes=#0f1116 body=broad height=1.08
poste: audience:temoin1/dos*40
routine: audience:temoin1/dos*22 ; audience:barre2/regarde_montre*8 ; dehors:porte/dos*12 ; dehors:horloge/regarde_montre*6 ; cafe:siege10/mange*12
trait: Annonce les visiteurs d’une voix énorme. Dans la vie, il chuchote.
--- debut
casimir {serious} [appelle]: **{nom} !** … Pardon. Quand quelqu’un entre, je dois l’annoncer très fort. C’est mon travail.
? 
- C’était impressionnant ! | rel casimir 1
  casimir {tender} [bouche]: *(tout bas)* Merci. En vrai, j’ai une toute petite voix.
- Vous m’avez fait peur !
  casimir {worried} [nuque]: *(tout bas)* Je suis désolé. Moi aussi, je me fais peur.
.
? 
- Vous avez vu passer beaucoup de monde ?
  casimir {serious} [montre_cote]: Oui, depuis quarante ans ! Regardez cette barre en bois : elle est creusée là où les gens posent leurs mains. Tout le monde a peur, quand il vient ici.
- Quel nom préférez-vous annoncer ? | rel casimir 1
  casimir {happy} [coeur]: Ceux des enfants, quand les écoles viennent visiter. L’an dernier, une petite fille m’a demandé **mon** nom à moi. Ça m’a beaucoup touché.
.
--- retour
casimir {serious} [appelle]: **{nom} ! DE RETOUR !**
? 
- **CASIMIR POIX !** | rel casimir 1
  casimir {surprised} [bouche]: … *(tout bas)* Oh ! Alors c’est ça que ça **fait**, d’être annoncé !
- Chut !
  casimir {tender} [oui]: *(tout bas)* Avec plaisir.
.
=== wanda | Wanda Osei | Jardinière des dix parterres
look: f skin=#5a3826 hair=braids hairColor=#17100d top=overalls outfit=#5f7f3f accent=#f3c14b acc=hat legs=pants pants=#5f7f3f shoes=#4a3423 body=broad
poste: dehors:plante
routine: dehors:plante/arrose*16 ; dehors:plante/creuse*12 ; dehors:fontaine/remue*8 ; dehors:banc/mange*12 ; dehors:plante/loupe*10
trait: S’occupe de dix jardins, un pour chaque région.
--- debut
wanda {happy} [arrose]: Restez sur le chemin, s’il vous plaît ! Ici, c’est le jardin de Cendréblé. J’y ai semé du blé.
? 
- Il y a un parterre pour chaque région ?
  wanda {serious} [montre]: Oui, dix ! Et aucun ne pousse pareil. Regardez celui de Lumina-Nox : il a doublé cette année, depuis que Nox est revenue dans les registres !
- Je peux vous aider ? | rel wanda 1
  wanda {happy} [tend]: Avec plaisir ! Tenez, l’arrosoir. Doucement : trop d’eau, et la graine se noie.
.
? 
- On ne vous a jamais demandé de mettre partout la même fleur ?
  wanda {smirk} [croise]: Si ! Un monsieur trouvait ça plus simple. Je l’ai fait. Au premier gel, elles sont **toutes** mortes, le même matin. Depuis, je garde dix jardins différents.
- Laquelle est votre préférée ? | rel wanda 1
  wanda {tender} [bouche]: Celui de Port-Créance. Il n’y a que des herbes sauvages. On les arrache, et elles **repoussent** toujours !
.
--- retour
wanda {happy} [creuse]: Vous tombez bien, les fleurs de Lumina viennent de s’ouvrir ! Elles sont toujours en avance sur les autres.
? 
- Je m’occupe de Cendréblé. | rel wanda 1
  wanda {tender} [oui]: Merci ! C’est celui qui en a le plus besoin.
- Qu’est-ce que vous plantez ?
  [si fait('9.4')]
  wanda {happy} [loupe]: Des tournesols, pour le jardin de Solyra. C’est une dame de la mine qui m’a donné les graines.
  [sinon]
  wanda {serious} [creuse]: Rien pour l’instant. J’attends que ça pousse. Il faut être patient !
  [fin]
.
=== igor | Igor Belski | Technicien du Centre de coordination
look: m skin=#edc9ae hair=buzz hairColor=#59493d beard=stubble top=labcoat outfit=#dfe8ef accent=#3d6fb0 acc=headset pants=#3c4757 shoes=#24272d body=round
poste: dehors:porte
routine: dehors:porte/tablette*10 ; dehors:banc/mange*14 ; dehors:rue/telephone*3 ; cafe:siege12/boit*18 ; dehors:arret/etire*6
trait: Surveille les dix régions sur dix écrans. Ne sort jamais.
--- debut
igor {tired} [visage]: Il est quelle heure, dehors ? Moi, je regarde des écrans toute la journée, alors je ne sais plus.
? 
- Il est l’heure de rentrer dormir. | rel igor 1
  igor {smirk} [non]: Je ne peux pas. Si un prix bouge pendant que je dors, on me demandera pourquoi je ne l’ai pas vu.
- Que voit-on, sur ces écrans ?
  igor {serious} [montre_haut]: Tout : le blé, les salaires, les trains. Hier, j’ai vu une dame tomber, et des passants l’aider à se relever. Mais l’ordinateur, lui, a seulement noté : « Ralentissement, quatre minutes. »
.
? 
- Vous connaissez Elena Voss ?
  igor {serious} [bouche]: Oui. Elle ne crie jamais, et elle nous apporte du café. La nuit, elle regarde un vieil atelier sur l’écran de Lumina-Nox. Elle vérifie que la lumière est **allumée**.
  ~ 0.8
  igor {sad} [-]: Il y a quelques semaines, la lumière s’est éteinte. Elle est restée devant l’écran jusqu’au matin.
- Allez voir la mer. | rel igor 1
  igor {surprised} [coeur]: La mer… Je la vois tous les jours, sur mon écran. … Mais ce n’est pas pareil, hein ?
.
--- retour
igor {happy} [salut]: Hier, j’ai éteint un écran pendant une minute, pour voir. Et il ne s’est **rien** passé !
? 
- Essayez-en deux. | rel igor 1
  igor {smirk} [telephone]: … J’en suis à trois ! Mon cœur bat très vite. C’est génial !
- Et Elena, là-haut, comment va-t-elle ?
  [si fait('9.8')]
  igor {serious} [bouche]: Depuis votre visite, elle laisse sa porte ouverte. Avant, elle était toujours fermée.
  [sinon]
  igor {serious} [bouche]: Elle sait que vous êtes en ville. Elle m’a demandé si vous mangiez bien.
  [fin]
.
=== pelagie | Pélagie Courbet | Marchande de souvenirs
look: f skin=#e2a878 hair=pigtails hairColor=#8c3f22 top=dress outfit=#e07f3c accent=#fff0c2 acc=sunglasses legs=skirt pants=#a9562a shoes=#6b3a24 body=round
poste: dehors:etal
routine: dehors:etal/invite|vend*22 ; dehors:kiosque/appelle*10 ; dehors:banc/compte*10 ; cafe:client1/boit*8 ; dehors:rue/caisse*3
trait: Vend des souvenirs. Change ses prix tous les lundis.
--- debut
pelagie {happy} [invite]: Achetez la balance de la Justice en porte-clés ! Elle penche un peu, mais c’est pour faire **vrai** !
? 
- Combien ? | rel pelagie 1
  pelagie {smirk} [compte]: Deux écus. Enfin… deux dix. J’ai entendu « cinq pour cent » à la radio, alors j’ai augmenté mes prix, comme tout le monde.
- Vous vendez des prévisions en bocal ?
  pelagie {happy} [montre]: Oui, c’est ce que je vends le mieux ! Il n’y a rien dedans. C’est écrit derrière, mais personne ne le lit !
.
? 
- Vous changez souvent vos prix ?
  pelagie {tired} [soupire]: Avant, une fois par an. Maintenant, tous les lundis ! Je passe ma vie à refaire mes étiquettes. Et les clients hésitent, ils ne savent plus si c’est cher ou pas.
- Le bocal, c’est honnête ? | rel pelagie 1
  pelagie {serious} [croise]: Bien sûr ! Je le dis, moi, qu’il n’y a rien dedans.
.
--- retour
pelagie {happy} [appelle]: Hé, vous revoilà ! Mes boules à neige ne se vendent plus. Alors j’essaie les boules à **soleil** !
? 
- Donnez-m’en une. | rel pelagie 1
  pelagie {happy} [tend]: Tenez, je vous l’offre ! C’est une boule à neige, mais sans la neige.
- Et les étiquettes ?
  [si fait('9.5')]
  pelagie {tender} [oui]: Je n’ai rien changé, cette semaine ! La dame de la banque a dit à la radio qu’elle tiendrait bon. Et je l’ai **crue**.
  [sinon]
  pelagie {tired} [compte]: Encore plus cher : deux écus vingt. Ce n’est pas ma faute, tout augmente !
  [fin]
.
=== ferdinand | Ferdinand de Bréau | Diplomate, au conditionnel
look: m skin=#f6dbc8 hair=wavy hairColor=#b79a72 beard=goatee top=suit outfit=#7d8f86 accent=#f0e4c8 neck=scarf pants=#5f6f67 shoes=#2f322f body=slim height=1.06
poste: dehors:fontaine
routine: dehors:fontaine/dos*12 ; dehors:rue/salue_bas*4 ; audience:bancG2/note*18 ; cafe:siege8/tasse*16 ; dehors:affiche/pense*8
trait: Diplomate. Dit toujours « peut-être » et n’affirme jamais rien.
--- debut
ferdinand {smirk} [salue_bas]: Il ferait beau, peut-être. Et je m’appellerais Ferdinand. Peut-être.
? 
- Vous parlez toujours comme ça ?
  ferdinand {serious} [explique]: Oui… peut-être ! Quand on affirme quelque chose, les gens se fâchent. En disant « peut-être », j’ai évité deux guerres !
- Enchanté… peut-être ! | rel ferdinand 1
  ferdinand {happy} [rit]: Ah ! Nous pourrions devenir amis !
.
? 
- Il y a bien une chose dont vous êtes sûr ? | rel ferdinand 1
  ferdinand {tender} [bouche]: Une seule. Un jour, sur un quai de gare, j’ai dit « je t’aime ». Mais elle a cru que je plaisantais, et elle est partie.
- Que pensez-vous de l’Architecture Zéro, le système du Cercle ?
  ferdinand {serious} [non]: Ils disent : « On supprimera les crises, on décidera de tout. » Ils sont sûrs de tout. Moi, les gens sûrs de tout, ça m’inquiète.
.
--- retour
ferdinand {happy} [salue_bas]: Je serais peut-être content de vous revoir.
? 
- Moi, je **suis** {content|contente} de vous revoir. C’est sûr ! | rel ferdinand 1
  ferdinand {surprised} [coeur]: … Vous l’affirmez ? Comme ça, en pleine rue ?!
- Des nouvelles de la dame de la gare ?
  ferdinand {tender} [lettre]: Je lui ai écrit ! Et cette fois, sans « peut-être ». J’attends sa réponse.
.
=== dalia | Dalia Renko | Interprète des politiques
look: f skin=#c98f68 hair=long hairColor=#241713 top=suit outfit=#2f7f8f accent=#f2f2ea acc=headset legs=pants pants=#245f6b shoes=#1a2326 body=slim
poste: audience:bancD1/ecoute*30
routine: audience:bancD1/ecoute|note*24 ; dehors:rue/telephone*4 ; dehors:banc/lit*12 ; cafe:siege4/boit*14 ; dehors:kiosque/lit*8
trait: Traduit ce que disent les politiciens en mots simples.
--- debut
dalia {smirk} [ecoute]: Un ministre vient de dire : « Nous étudierons cette question avec attention. » Traduction : **non**.
? 
- Encore ! | rel dalia 1
  dalia {happy} [explique]: « La situation est sous contrôle. » Traduction : ça va très mal !
- C’est un vrai métier ?
  dalia {serious} [oui]: Bien sûr ! Avant, je traduisais des langues étrangères. C’était plus facile : les gens **voulaient** être compris.
.
? 
- Et Elena Voss, comment la traduisez-vous ?
  dalia {serious} [pense]: C’est étonnant : avec elle, il n’y a rien à traduire. Elle dit exactement ce qu’elle pense. C’est peut-être ça qui fait peur.
- Traduisez-moi une phrase d’économiste. | rel dalia 1
  dalia {smirk} [explique]: « Toutes choses égales par ailleurs. » Traduction : on change une seule chose à la fois, et on fait comme si le reste ne bougeait pas. C’est très pratique !
.
--- retour
dalia {happy} [salut]: Un sénateur vient de dire : « Je ne sais pas. » Il n’y avait rien à traduire ! C’était clair, et c’était honnête.
? 
- C’est rare ? | rel dalia 1
  dalia {tender} [coeur]: C’est la deuxième fois en neuf ans. Je crois que je vais voter pour lui !
- Traduisez-moi, alors.
  dalia {smirk} [ecoute]: Vous dites « ça va ». Traduction : vous êtes {fatigué|fatiguée}. Asseyez-vous cinq minutes.
.
=== mila | Mila Osei | Vendeuse de limonade, 10 ans
look: f skin=#5a3826 hair=pigtails hairColor=#17100d top=tshirt outfit=#f3c14b accent=#e0593f acc=cap legs=shorts pants=#3f6f8f shoes=#e0593f body=slim height=0.84
vite: 1.2
poste: dehors:etal
routine: dehors:etal/verre|vend*18 ; dehors:fontaine/verre*6 ; dehors:plante/arrose*6 ; dehors:banc/compte*9 ; dehors:rue/etire*2
trait: Vend de la limonade. A tout compris à l’inflation.
--- debut
mila {happy} [verre]: Limonade ! Vingt centimes ! Demain, vingt et un !
? 
- Pourquoi plus cher demain ?
  mila {serious} [explique]: La marchande de citrons augmente ses prix, parce que tout le monde dit que ça va monter. Alors j’augmente aussi. Et quand elle me voit faire, elle augmente encore !
  sora {surprised} [bouche]: … Tu viens d’expliquer l’inflation mieux que mes livres !
- Un verre, s’il te plaît. | rel mila 1
  mila {happy} [tend]: Voilà ! Il y a un pépin dedans. C’est cadeau !
.
? 
- Et si tu n’augmentais pas ton prix ? | rel mila 1
  mila {determined} [poing]: J’ai essayé, mardi ! J’ai écrit : « Vingt centimes toute la semaine, promis ! » Tout le monde est venu chez moi. Et la marchande de citrons a dit : « Bon, alors moi non plus, je n’augmente pas. »
- Tu économises pour quoi ?
  mila {tender} [bouche]: Pour un arrosoir. C’est pour maman, le sien a un trou.
.
--- retour
mila {happy} [appelle]: Vingt centimes ! **Toujours** vingt centimes ! J’ai promis !
? 
- La Banque centrale devrait t’embaucher ! | rel mila 1
  mila {serious} [hanches]: La dame de la banque est venue ! Elle m’a demandé comment j’avais fait. J’ai répondu : « J’ai promis, et après, j’ai tenu ma promesse. » Elle l’a noté !
- Et l’arrosoir ?
  mila {happy} [arrose]: Je l’ai acheté ! Il est tout neuf ! Maman a pleuré de joie.
.
`);
