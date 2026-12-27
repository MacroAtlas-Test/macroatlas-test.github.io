/* Chapitre 6 : Chronopolis, le bruit des crises */
window.MV.POINTS.chrono = { grille: [-3.2, -20.5, 0], ecran: [0, 32, 0], place: [0, -1.5, 0], depart: [0, -60, 3.14] };
window.MV.chapitre(6, {
  id: 'chrono', nom: 'Chronopolis', sous: 'Le bruit des crises', acte: 'II', couleur: '#b9793a',
  desc: 'Une ville d’horloges et d’usines. Ce matin, une aiguille a sauté, et tout s’est arrêté.',
  horizon: 'Moins de dix ans : le temps des vagues, pas celui des marées.',
  eco: { y: 94, tr: 100, L: 100000, N: 90500 },
  meteo: (p, E, fini) => ({ pluie: fini ? 0 : 0.3, gris: fini ? 0.15 : 0.6 }),
  indic: (p, E) => [
    { t: 'Production observée', v: p.y, f: MV.fr(p.y, 1) + ' (indice)', h: 'mercure', d: 'Ce que la ville produit vraiment cette année.' },
    { t: 'Tendance', v: p.tr, f: MV.fr(p.tr, 1) + ' (indice)', h: 'pierre', d: 'La moyenne des cinq années précédentes. Elle ne bouge presque pas.' },
    { t: 'Écart conjoncturel', v: p.y - p.tr, f: (p.y - p.tr > 0 ? '+' : '') + MV.fr(p.y - p.tr, 1), h: 'mercure', d: 'La vague : production observée moins tendance.' },
    { t: 'Taux de chômage', v: E.chomage(p.L, p.N), f: MV.pct(E.chomage(p.L, p.N), 1), h: 'mercure', d: 'Les personnes qui cherchent, divisées par la population active.' },
    { t: 'Personnes sans emploi', v: p.L - p.N, f: MV.fr(p.L - p.N), h: 'mercure', d: 'Le même chiffre, mais avec des gens dedans.' }],
  plot: p => ['cycle', { g: 0 }]
}, String.raw`
=== indice anticipe | Onze institutions parties trop tôt | auto
Trois mois **avant** la crise, onze grandes institutions ont retiré leur argent de Chronopolis. Leurs prévisions étaient bien meilleures que celles du Bureau de la conjoncture.
Hypothèse : quelqu’un les a prévenues avec des **informations secrètes**. Mais ce n’est qu’une hypothèse. « Quand une explication te met en colère, vérifie-la deux fois », disait Hector.
=== mission 6.1 | Le filtre du temps
niveau: 1
diapos: D6 p. 1-5 et 8
fiches: 6 6.1 6.1.3
statut: conforme | exacte | 1 | oui
--- aller ville:chrono | Rejoins Chronopolis | Première étape sans Hector. Le monorail part de la gare.
--- scene at=-3.2,-20.5,0 salim=-1.2,1.2 lou=2.4,2 sora=0.8,-5 mus=menace pluie=.3 jour=8.2
@ large
~ 1.4
lou {determined} [journal+appelle] >loin: *Le Quart*, demandez *Le Quart* ! L’usine de la Méridienne arrête ses machines ! Quatre mille cinq cents personnes perdent leur travail !
* salim tient caisse
*! sora va 0.5,-1 lent
@ gros salim
salim {tired} [-] >bas: Quinze ans de travail… et tout tient dans ce carton.
* salim lache tombe
# son casse
@ duo salim sora
* salim surprise
sora {surprised} [surprise]: Attendez, je vous aide avec votre carton !
*! sora va salim
* sora posture genou
* salim posture genou
~ 0.9
sora {tender} [-]: Il y a un dessin. Un soleil… avec des aiguilles d’horloge ?
salim {tender} [-]: C’est ma fille qui l’a fait. Elle a huit ans. Elle dit que dans cette ville, même le soleil doit arriver à l’heure au travail.
* salim posture stand
* sora posture stand
~ 0.4
*! sora donne lettre salim
salim {smirk} [coeur]: Merci. Je m’appelle Salim. J’étais monteur à l’usine. Jusqu’à ce matin.
* salim lache
@ gros salim
salim {serious} [explique]: Le plus bizarre, c’est que rien n’a changé. Les machines marchent. On connaît toujours notre métier. Mais **plus personne n’achète**. Alors l’usine s’est arrêtée.
sora {serious} [medaillon_]: C’est Mercure, le cadran du court terme. Il n’a jamais battu aussi vite.
? 
- Je suis {désolé|désolée}. Vraiment. | rel salim 1
  salim {tender} [oui]: Merci. Vous êtes la première personne qui ne me dit pas « ça va aller ».
- C’est peut-être passager ?
  salim {smirk} [hausse]: J’espère. Mais mon loyer, lui, il faut le payer tous les mois.
.
sora {serious} [pense]: Qui pourrait me dire si cette crise va durer, ou si c’est juste un mauvais moment ?
salim {surprised} [montre_cote]: Allez voir Nadia, au Bureau de la conjoncture. C’est elle qui suit la santé de l’économie, mois après mois.
*! salim ramasse caisse
~ 0.6
--- aller lieu:bureau | Entre au Bureau de la conjoncture | Le grand immeuble de verre, à l’est du mail.
--- scene lieu=bureau nadia=poste delorme=x1 sora=0,5.6 mus=bureaux
delorme {serious} [regarde_montre]: Nadia, à dix-huit heures, le ministre veut **un seul mot** pour décrire la situation. Pas un graphique. Un mot.
nadia {angry} [tape]: J’ai un chiffre. Mais je n’ai pas encore le bon mot.
*! delorme va siege1
delorme {worried} [nuque]: Dites « pause ». C’est joli, « pause ». Ça ne fait peur à personne.
*! sora va x2
sora [salut] >nadia: Bonjour ! Je voudrais savoir si cette crise va durer, ou si elle est passagère.
@ duo nadia sora
nadia {surprised} [hanches] >sora: Ah, une bonne question ! Je suis Nadia. Approchez.
*! nadia va sora
nadia {serious} [explique]: Pensez à la mer. Il y a la **marée**, qui monte ou descend lentement. Et il y a les vagues, qui vont vite. L’économie, c’est pareil. Mon travail, c’est de séparer les deux.
sora {serious} [pense]: La marée, c’est la **tendance**. Et les vagues, ce sont les **fluctuations**.
nadia {smirk} [precise]: Voilà ! Et pour les séparer, on utilise un outil tout simple : une **moyenne**.
--- donnees fictives | La production de Chronopolis (indice)
| il y a 5 ans | 4 ans | 3 ans | 2 ans | l’an dernier | cette année
Production \(Y\) | 100 | 104 | 98 | 96 | 102 | **94**
! La **tendance** d’une année est la moyenne des cinq années **précédentes** : \(Y_T^{struc} = \dfrac{1}{5}\displaystyle\sum_{t=T-5}^{T-1}Y_t\).
! La **fluctuation** est ce qui reste : \(f_T = Y_T - Y_T^{struc}\).
> Court terme : moins de 10 ans. Long terme : plus de 10 ans. La frontière est **approximative**.
plot: cycle g=0
--- objectif
Séparer la **vague** (le court terme) de la **marée** (le long terme), puis découvrir le défaut caché de la méthode.
--- travail
? tri meca | Marée ou vague ? Classe chaque phénomène.
cat: l=🌊 Marée : la tendance (structurel) | c=💧 Vague : la fluctuation (conjoncturel)
o l | Une population mieux formée qu’il y a trente ans :: Le capital humain bouge sur des décennies.
o c | Des commandes qui s’effondrent pendant trois trimestres :: Quelques trimestres : c’est une vague.
o l | De nouvelles machines installées année après année :: L’accumulation de capital, comme à Forgédon.
o c | Un mois de panique à la Bourse :: Beaucoup de bruit, peu de temps.
? num calcul | Calcule la **tendance** de cette année.
rappel: Les cinq années précédentes : 100, 104, 98, 96, 102 | Cette année : 94
rep: ECO.tendance5(D.cycle)
dec: 0
piege: 99 :: Tu as mis l’année en cours (94) dans la moyenne. On prend seulement les cinq années **précédentes**.
piege: 102 :: 102, c’est l’an dernier. Il faut la moyenne des cinq.
piege: 500 :: C’est la somme. Il reste à diviser par 5.
sol: \((100 + 104 + 98 + 96 + 102) \div 5 = 500 \div 5 = 100\).
? num calcul | Calcule la **fluctuation** de cette année, \(f = Y - Y^{struc}\).
rappel: \(Y = 94\) : la production de cette année | \(Y^{struc} = 100\) : la tendance (question 2)
rep: ECO.fluctuation(D.cycleNow, ECO.tendance5(D.cycle))
dec: 0
piege: 6 :: Le signe compte ! On est **sous** la tendance.
sol: \(94 - 100 = -6\). La ville produit 6 % de moins que sa tendance.
? trou modele | Qu’est-ce qui fixe la production **structurelle**, la marée ? Complète.
formule: Y^{struc} = [A] \times F\left([K],\,[L]\right)
jetons: A ; K ; L ; M ; P
indice: la technique, les machines, les travailleurs. Ni la monnaie, ni les prix.
sol: \(Y^{struc} = A \times F(K, L)\). Ce sont les **fondamentaux**. Aucun des trois n’a bougé, ce matin, à la grille de l’usine.
? curseur modele | Nadia imagine une ville **sans aucune crise**, qui grandit tranquillement. Règle sa croissance sur **2 %** et regarde ce que dit la passoire.
plot: cycle
param: g | 0.1 | 4 | 0.1 | 0.1 | Croissance régulière g | %
but: Math.abs(g - 2) < 0.05
repere: g=2
sol: La passoire affiche un écart **positif** (+6,3), alors qu’il n’y a aucune vague ! Une moyenne du passé est toujours **en retard** quand tout grandit.
? num calcul | Dans cette ville sans crise, la production vaut 110,41 et la moyenne des cinq années précédentes 104,08. Quel écart la passoire affiche-t-elle, **en % de la production actuelle** (110,41) ?
rep: (y => (y[5] - ECO.tendance5(y.slice(0, 5))) / y[5] * 100)([0, 1, 2, 3, 4, 5].map(i => 100 * Math.pow(1.02, i)))
unite: %
dec: 1
piege: 6.1 :: Tu as divisé par la **tendance** (104,08). Relis l’énoncé : on divise par la production actuelle.
piege: 6.3 :: 6,33, c’est l’écart en points d’indice. Il reste à diviser par 110,41.
indice: (110,41 − 104,08) ÷ 110,41.
sol: \(6{,}33 \div 110{,}41 \approx 5{,}7\,\%\). Rapporté à la tendance, on trouverait 6,1 %. Les deux sont justes : il faut toujours dire **par quoi** on divise.
? qcm interp | Il est 17 h 50. Que doit écrire Nadia ?
rappel: Production : 94 ; tendance : 100 (question 2) | Fluctuation : −6 (question 3)
+ « Récession » : la ville produit 6 % de moins que sa tendance. Et comme la passoire est en retard, le vrai trou est peut-être un peu plus grand :: Oui. Si la ville grandissait un peu, sa vraie tendance est au-dessus de 100. L’écart mesuré est alors trop optimiste.
- « Une pause » : 94, c’est presque 100 :: Six pour cent de la production d’une ville, ce sont des milliers de salaires.
- « La ruine » : la tendance s’est effondrée :: La tendance vaut 100, comme avant. Les machines et les savoir-faire sont toujours là.
--- correction
1. **Décomposition d’une série** en tendance (structurel) et fluctuation (conjoncturel), par moyenne mobile.
2. Fenêtre de cinq années, les cinq **précédentes**. Frontière approximative : moins de 10 ans pour les fluctuations, plus de 10 ans pour la tendance.
3. \[ Y_T^{struc} = \frac{1}{5}\sum_{t=T-5}^{T-1}Y_t \qquad f_T = Y_T - Y_T^{struc} \qquad Y^{struc} = A \times F(K,L) \]
4. \(Y^{struc} = (100+104+98+96+102)/5\) ; \(f = 94 - 100\). Ville sans crise : \((110{,}41 - 104{,}08)/110{,}41\).
5. - Tendance : **{{ECO.tendance5(D.cycle)|0}}**. Fluctuation : **{{ECO.fluctuation(D.cycleNow,100)|0}}**, soit −6 % de la tendance.
- Ville sans crise à 2 % : écart de +6,33, soit **+5,7 %** de la production actuelle (ou +6,1 % de la tendance).
6. Une production qui chute ne veut pas dire que l’économie est devenue moins **capable**. La marée (\(A\), \(K\), \(L\)) n’a pas bougé : c’est une vague. Mais une vague peut faire très mal.
7. - Mettre l’année en cours dans la moyenne.
- Oublier le signe moins.
- Lire un écart positif comme une « surchauffe », alors que l’économie ne fait que grandir.
- Donner un pourcentage sans dire par quoi on a divisé.
--- scene lieu=bureau nadia=poste delorme=x1 sora=x2 mus=tension jour=17.9
# son telephone
~ 0.8
nadia {determined} [telephone] >loin: Oui, monsieur le ministre. J’ai votre mot. C’est « récession ».
delorme {worried} [front]: Nadia…
nadia {serious} [telephone] >loin: Moins six pour cent. … Non, monsieur. Je ne peux pas dire zéro. Ce serait faux.
* nadia lache
~ 0.6
*! delorme va nadia
delorme {tired} [soupire]: Vous savez ce qui arrive quand on dit ce mot ? Les gens ont peur, ils achètent moins. Et demain, c’est **pire** !
nadia {serious} [croise]: Et si on ne le dit pas, ils le découvrent le jour où ils perdent leur travail.
@ gros delorme
delorme {sad} [visage]: Il y a douze ans, j’ai annoncé une crise des banques. Le lendemain, tout le monde faisait la queue pour retirer son argent. Je ne sais toujours pas si j’ai **prévu** la crise… ou si je l’ai **provoquée**.
~ 0.8
sora {serious} [pense]: Merci de le dire. Ce n’est pas facile à avouer.
nadia {serious} [precise]: {nom}, j’ai quelque chose d’étrange à vous montrer. Mais pas ici. Rejoignez-moi demain à la Tour des horloges.
--- suite
+ rel nadia 1
La vague a une taille : **−6**. À dix-huit heures, la radio ne parle plus que de cela.
=== mission 6.2 | Le calendrier des crises
niveau: 1
diapos: D6 p. 3-4 et 7-9
fiches: 6.1 6.1.2 6.1.3
statut: conforme | exacte | 1 | oui
--- aller lieu:tour | Rejoins Nadia à la Tour des horloges | Tout au bout du mail, au sud. On l’entend avant de la voir.
--- scene lieu=tour nadia=droite anatole=gauche sora=0,4.6 mus=mystere
# tictac 0.12
* anatole ecoute
@ large
~ 1.2
anatole {happy} [ecoute] >tous: Chut ! Écoutez… Voilà. La **Lente** vient de battre. Elle ne le fait qu’une fois par heure.
nadia {smirk} [hausse] >sora: Je vous présente Anatole, le gardien. Il parle à ses horloges.
anatole {happy} [montre_haut] >sora: Il y en a deux. La Lente avance d’un cran par génération. L’autre, la **Nerveuse**, saute à la moindre mauvaise nouvelle.
*! sora va 0,2
sora {surprised} [medaillon_]: Une lente et une rapide… Comme les deux cadrans de mon médaillon !
*! anatole va sora
@ gros anatole
anatole {surprised} [cherche]: Montrez-moi ça… Mais c’est le travail d’Hector Valère ! C’est lui qui a réglé la Lente, il y a trente ans. Comment va-t-il ?
~ 1.5
# musique silence
@ gros sora
sora {sad} [-]: Il est mort. Il y a huit jours.
~ 1.8
@ duo sora anatole
anatole {sad} [main_epaule]: Ah.
~ 1.6
*! anatole va gauche
* anatole geste depose
# tictac 0
@ large
~ 0.5
anatole {tender} [-]: Voilà. J’ai arrêté la Nerveuse. Une minute de silence, pour lui.
~ 3
nadia {tender} [-] >sora: On peut faire ça demain, {nom}.
sora {determined} [essuie_larme]: Non, ça va. Il n’aimait pas laisser une question sans réponse. Qu’est-ce que vous vouliez me montrer ?
# tictac 0.1
# musique etude2
nadia {serious} [dossier]: D’abord, aidez-moi à ranger ces articles. Un hiver trop froid, une panique des banques, une population qui vieillit : les journaux appellent tout ça « **la** crise ». Mais ce ne sont pas du tout les mêmes problèmes !
--- donnees fictives, avec des repères du cours | Le dossier de Nadia
Choc de **demande** | ce que les gens veulent (ou peuvent) acheter change
Choc d’**offre** | ce que l’économie peut produire, ou à quel coût, change
Évolution **structurelle** | les fondamentaux \(A\), \(K\), \(L\) changent, tout doucement
États-Unis, 1981 | inflation ≈ 15 %, taux directeur monté jusqu’à ≈ 18 %
États-Unis, 1979 à 1984 | 150 millions d’actifs, chômage : environ +4,5 points
Autres secousses | 2001 (bulle internet), 2008 (crise financière), 2020 (Covid-19)
! À court terme, \(A\), \(K\) et \(L\) sont **donnés** : ils bougent « à bas bruit ».
--- objectif
Ranger les crises par **nature** (qu’est-ce qui a bougé ?) et par **horizon** (quelle horloge regarder ?), puis mesurer ce que coûte la lutte contre l’inflation.
--- travail
? tri meca | **Par nature.** Qu’est-ce qui a bougé en premier ?
cat: d=🛒 La demande | o=🏭 L’offre | s=🌳 La structure
o d | Les familles ont peur et repoussent leurs achats :: Elles pourraient acheter, elles ne le font plus.
o d | La banque centrale monte ses taux d’un seul coup :: Emprunter coûte cher : on achète moins de maisons et de machines.
o o | Le prix du pétrole double en un mois :: Produire coûte plus cher, partout.
o o | Une sécheresse détruit la moitié des récoltes :: On ne peut tout simplement plus produire autant.
o s | La population vieillit un peu chaque année :: C’est \(L\) qui change, très lentement.
? tri meca | **Par horizon.** Quelle horloge faut-il regarder ?
cat: m=💧 La Nerveuse (moins de 10 ans) | p=🪨 La Lente (plus de 10 ans)
o m | Une panique à la Bourse :: Quelques semaines, quelques mois.
o m | Un confinement de trois mois :: Brutal, puis levé.
o p | Le départ à la retraite d’une génération très nombreuse :: Il se prépare pendant quarante ans.
o p | Les machines qui s’accumulent après une guerre :: C’est l’histoire de Forgédon.
? ordre meca | Remets dans l’ordre la vie d’une récession.
# Les familles et les entreprises dépensent moins
# Les entreprises vendent moins, leurs stocks s’empilent
# Elles produisent moins
# Elles arrêtent d’embaucher, puis licencient
# Les revenus baissent, et l’on dépense encore moins
indice: tout commence par la caisse du magasin, et tout y revient.
? num calcul | Aux États-Unis, il y a **150 millions** d’actifs. Le chômage augmente de **4,5 points**. Combien de chômeurs en plus ?
rep: 150 * 0.045
unite: millions
dec: 2
piege: 675 :: 4,5 % s’écrit 0,045, pas 4,5.
piege: 4.5 :: 4,5, ce sont des points de pourcentage. Un point, ici, c’est 1,5 million de personnes.
sol: Un point = 1 % de 150 millions = 1,5 million. Et \(4{,}5 \times 1{,}5 = 6{,}75\) millions de personnes.
? qcm interp | Au début des années 1980, la banque centrale américaine a monté son taux jusqu’à environ 18 % pour casser l’inflation. Quel est le bilan ?
+ L’inflation a baissé, mais avec une récession et des millions de chômeurs :: Oui. Le remède a marché, et il a fait très mal. On en reparlera à Aetheris : cela s’appelle le **ratio de sacrifice**.
- L’inflation a baissé, et personne n’a rien senti :: 6,75 millions de personnes l’ont senti.
- L’inflation a continué de monter :: Elle est passée d’environ 15 % à environ 3 % en une quinzaine d’années.
? qcm modele | Dans les chapitres 6 à 9, on fait comme si \(A\), \(K\) et \(L\) ne bougeaient pas. De quel droit ?
+ Sur moins de dix ans, ils bougent trop lentement pour expliquer une récession :: C’est une simplification honnête : on la choisit, et on la dit.
- Parce qu’ils ne changent jamais :: Tout l’Acte I raconte le contraire !
- Parce qu’on ne sait pas les mesurer :: On les mesure très bien. Ils sont juste lents.
--- correction
1. **Classification** des perturbations : nature (demande, offre, structure) et horizon (court ou long terme).
2. À court terme, les fondamentaux sont donnés. Une même nouvelle peut avoir plusieurs effets : on classe par ce qui bouge **en premier**.
3. \[ Y_t^{struc} = A_t \times F(K_t, L_t) \qquad \Delta\text{chômeurs} = \Delta u \times L \]
4. \(\Delta\text{chômeurs} = 0{,}045 \times 150\) millions.
5. **{{150*0.045|2}} millions** de personnes, en cinq ans.
6. Un choc de demande et un choc d’offre peuvent faire chuter la production tous les deux. Mais le premier fait **baisser** l’inflation, le second la fait **monter**. Le remède ne sera donc pas le même : confondre les deux, c’est soigner une jambe cassée avec du sirop.
7. - Appeler « crise » tout ce qui bouge.
- Confondre un point de pourcentage avec un pourcentage.
- Croire que casser l’inflation est gratuit.
--- scene lieu=tour nadia=droite anatole=gauche sora=0,2 mus=secret
# tictac 0.08
*! nadia va sora
nadia {serious} [tablette]: Voilà ce que je voulais vous montrer. Je ne pouvais pas en parler devant Delorme. Onze grandes institutions ont retiré leur argent d’ici **trois mois** avant la crise.
sora {surprised} [bouche]: Trois mois **avant** ? Comment pouvaient-elles savoir ?
nadia {worried} [hausse]: Soit elles ont très bien deviné. Soit quelqu’un les a prévenues.
@ gros sora
sora {angry} [poing]: Alors elles ont triché ! Elles ont gagné de l’argent pendant que Salim perdait son travail !
anatole {serious} [precise]: Doucement. Hector disait toujours : « Quand une explication te met en colère, vérifie-la deux fois. »
+ indice anticipe
nadia {tender} [main_epaule] >sora: Il devait être un peu pénible, ton grand-père.
sora {smirk} [oui]: Insupportable. Et il avait souvent raison.
~ 0.6
anatole {tender} [invite] >nadia: Venez, Nadia, je vais vous montrer le mécanisme. Laissons {nom} un moment avec le médaillon.
*! nadia sort
* anatole sort
# musique silence
@ large
~ 0.6
* sora tient lettre
@ gros sora
~ 0.6
sora {sad} [-]: Une lettre d’Hector. « À ouvrir quand Mercure s’affole. » … D’accord, grand-père. C’est maintenant.
# son papier
@ gros sora
hector {tender} [-]: Si tu lis cette lettre, c’est que je ne suis plus là. Ne sois pas triste trop longtemps.
@ large
hector {tender} [-]: Quand l’économie tombe, demande-toi d’abord si ça va durer, ou si ça va remonter. Et n’oublie jamais que derrière chaque chiffre, il y a des gens qui dorment mal.
@ gros sora
hector {tender} [-]: Tu as le droit de ne pas savoir. Et tu as le droit d’être triste.
~ 1.2
* sora humeur cry
~ 1.6
@ large
* sora lache
# son cloche
~ 2
sora {tender} [medaillon_]: L’horloge ne bat qu’une fois par heure. Et elle a choisi cet instant.
# tictac 0
+ ouvre l1
--- suite
+ rel anatole 1
+ rel nadia 1
Tu as ouvert la première lettre. Elle est rangée dans ton **Journal**.
Derrière chaque point de pourcentage, quelqu’un n’a pas dormi. Tu connais son nom.
=== mission 6.3 | Le chômage de Salim
niveau: 1
diapos: D6 p. 6
fiches: 6.1.1
statut: conforme | exacte | 1 | oui
--- aller lieu:agence | Retrouve Salim à l’Agence pour l’emploi | À l’est du mail. La file déborde.
--- scene lieu=agence oriel=x2 salim=x4 yannis=x6 sora=2.4,5 mus=triste
# son tampon
oriel {tired} [appelle]: Numéro quatre cent douze !
*! salim va client2
salim {worried} [lettre]: C’est moi. Voilà le formulaire B. Et le formulaire qui explique pourquoi je n’ai pas le formulaire A.
oriel {serious} [ecrit]: Votre métier ?
salim {serious} [coeur]: Monteur, depuis quinze ans. Je sais régler une horloge les yeux fermés.
oriel {tired} [cherche]: Je n’ai pas de case pour ça.
salim {smirk} [hausse]: Alors mettez « autre ».
*! sora va salim
sora {tender} [salut]: Salim ! Comment ça va ?
@ gros salim
salim {tired} [nuque]: Pas très bien. Ma femme et ma fille croient que je travaille encore. Je pars tous les matins avec mon repas, je m’assieds sur un banc, et je rentre à dix-sept heures.
~ 0.8
sora {sad} [-]: Vous ne leur avez rien dit ?
salim {sad} [non]: J’attends d’avoir une bonne nouvelle, pour leur annoncer la mauvaise en même temps.
@ duo oriel salim
oriel {serious} [montre_haut] >tous: Le taux de chômage est à neuf virgule cinq pour cent. Il y a des gens qui trouvent que c’est peu.
salim {angry} [precise] >sora: Mais neuf virgule cinq pour cent de **quoi**, {nom} ? J’aimerais savoir combien de personnes sont dans mon cas.
--- donnees fictives | Le marché du travail de Chronopolis
Population active | \(L\) | 100 000 personnes
En emploi, avant la crise | \(N\) | 95 000 personnes
En emploi, aujourd’hui | \(N\) | 90 500 personnes
! Population active = ceux qui **travaillent** + ceux qui **cherchent** un travail. Les enfants, les retraités et ceux qui ne cherchent plus n’en font pas partie.
! Pendant la crise, \(L\) ne change pas.
> \(u = \dfrac{L - N}{L}\) : parmi tous ceux qui veulent travailler, la part de ceux qui n’ont rien.
--- objectif
Calculer le taux de chômage avant et après, compter les **personnes** derrière les pourcentages, et ne plus jamais confondre **points** et **pourcents**.
--- travail
? num calcul | Quel était le taux de chômage **avant** la crise ?
rappel: Population active : 100 000 personnes | En emploi avant la crise : 95 000 | \(u = \dfrac{L - N}{L}\)
rep: ECO.chomage(D.salim.laborForce, D.salim.before) * 100
unite: %
dec: 1
piege: 5.3 :: Tu as divisé par les personnes en emploi. On divise par **toute** la population active.
piege: 95 :: 95 %, c’est la part de ceux qui **ont** un travail.
sol: \((100\,000 - 95\,000) \div 100\,000 = 5\,\%\).
? num calcul | Et **aujourd’hui** ?
rappel: Population active : toujours 100 000 | En emploi aujourd’hui : 90 500 | \(u = \dfrac{L - N}{L}\)
rep: ECO.chomage(D.salim.laborForce, D.salim.after) * 100
unite: %
dec: 1
piege: 10.5 :: Tu as divisé par 90 500. On divise par \(L = 100\,000\).
sol: \((100\,000 - 90\,500) \div 100\,000 = 9{,}5\,\%\).
? num calcul | De combien de **points** le chômage a-t-il augmenté ?
rappel: Avant la crise : 5 % (question 1) | Aujourd’hui : 9,5 % (question 2)
rep: (ECO.chomage(D.salim.laborForce, D.salim.after) - ECO.chomage(D.salim.laborForce, D.salim.before)) * 100
unite: points
dec: 1
piege: 90 :: +90 %, c’est la hausse **relative** : 9,5 est presque deux fois 5. En points, on fait une soustraction.
sol: \(9{,}5 - 5 = 4{,}5\) points.
? num calcul | Combien de personnes ont perdu leur emploi ?
rappel: En emploi avant la crise : 95 000 | En emploi aujourd’hui : 90 500
rep: D.salim.before - D.salim.after
unite: personnes
dec: 0
piege: 9500 :: 9 500, c’est **tous** les chômeurs. 5 000 cherchaient déjà avant la crise.
sol: \(95\,000 - 90\,500 = 4\,500\) personnes. Vérifie : 4,5 % de 100 000, c’est bien 4 500.
? qcm meca | Qui est compté comme **chômeur** ?
+ Yannis, diplômé, qui envoie dix candidatures par jour :: Il veut travailler, il cherche, il n’a rien : c’est la définition.
- Aya, huit ans, la fille de Salim :: Elle n’est pas dans la population active. Heureusement.
- Un ancien monteur qui a arrêté de chercher, découragé :: Il **sort** de la population active. Il n’a toujours pas de travail, mais la statistique ne le voit plus.
- Anatole, gardien de la tour :: Il travaille. Même si l’horloge fait presque tout.
? num modele | Le mois suivant, **1 000** chômeurs découragés cessent de chercher. Personne n’a été embauché. Quel est le nouveau taux ?
rappel: Aujourd’hui : 9 500 chômeurs sur 100 000 actifs (question 2) | Celui qui ne cherche plus ne compte plus dans la population active
rep: ECO.chomage(99000, 90500) * 100
unite: %
dec: 1
piege: 9.5 :: \(L\) a changé : ces 1 000 personnes ne comptent plus dans la population active.
piege: 8.5 :: Tu as bien 8 500 chômeurs, mais il faut diviser par 99 000.
indice: \(L = 99\,000\), \(N = 90\,500\).
sol: \(8\,500 \div 99\,000 \approx 8{,}6\,\%\). Le taux **baisse**, et pourtant personne n’a retrouvé de travail. Un bon chiffre peut cacher une mauvaise nouvelle.
? qcm interp | *Le Quart* titre : « Le chômage augmente de 4,5 % ». Que réponds-tu ?
rappel: Avant : 5 % ; aujourd’hui : 9,5 % (questions 1 et 2)
+ De 4,5 **points**. En pourcentage, il a presque doublé : +90 % :: Exactement. De 5 à 9,5, l’écart est de 4,5 points, et \(4{,}5 \div 5 = 90\,\%\).
- C’est exact :: Si le chômage de 5 % augmentait « de 4,5 % », il vaudrait 5,2 %. Presque rien.
- Il fallait écrire « 9,5 points » :: 9,5 %, c’est le **niveau**, pas la hausse.
--- correction
1. **Taux de chômage** : la part de la population active qui n’a pas d’emploi.
2. \(L\) constant pendant la crise. Sont comptés comme chômeurs ceux qui n’ont pas d’emploi **et** en cherchent un.
3. \[ u_t = \frac{L - N_t}{L} = 1 - \frac{N_t}{L} \]
4. Avant : \(\dfrac{100\,000 - 95\,000}{100\,000}\). Aujourd’hui : \(\dfrac{100\,000 - 90\,500}{100\,000}\). Avec 1 000 découragés : \(\dfrac{99\,000 - 90\,500}{99\,000}\).
5. - Avant : **{{ECO.chomage(100000,95000)|%1}}**. Aujourd’hui : **{{ECO.chomage(100000,90500)|%1}}**.
- Hausse : **+4,5 points**, soit **4 500 personnes**.
- Avec 1 000 découragés : **{{ECO.chomage(99000,90500)|%1}}**.
6. En récession, \(N\) baisse alors que \(L\) bouge à peine : le chômage monte vite. Le taux dit la **taille** du problème. Il ne dit ni combien de temps cela dure, ni qui n’est plus compté.
7. - Diviser par \(N\) au lieu de \(L\).
- Dire « +4,5 % » pour « +4,5 points ».
- Donner 9 500 au lieu de 4 500 : les emplois perdus ne sont pas tous les chômeurs.
--- scene lieu=agence oriel=x2 salim=client2 sora=1.2,-2.4 mus=gravite
salim {sad} [pense]: Quatre mille cinq cents personnes… Moi, je croyais que c’était ma faute. Que j’avais mal travaillé.
sora {tender} [non]: Quatre mille cinq cents personnes n’ont pas toutes mal travaillé le même matin. Ce n’est pas votre faute.
~ 0.6
@ gros salim
salim {determined} [regarde_montre]: Il est seize heures dix. D’habitude, j’attends dix-sept heures pour rentrer. … Vous voulez bien m’accompagner jusqu’à la maison ?
--- aller lieu:logis | Raccompagne Salim chez lui | L’immeuble de brique, de l’autre côté du mail.
--- scene lieu=logis aya=table1 yasmine=cuisine salim=0.6,3.6 sora=1.8,4.2 mus=confidence jour=16.4
* aya tient ecrit
@ large
~ 0.8
aya {happy} [montre]: Papa ! Tu es **en avance** ! Regarde, je dessine un…
~ 0.6
* salim tient caisse
@ gros aya
aya {serious} [montre]: Ta boîte est encore pleine. Tu n’as pas mangé ?
~ 1.2
* salim lache
*! salim va table0
@ duo salim aya
salim {sad} [-]: Aya… L’usine s’est arrêtée. Papa n’a plus de travail.
~ 1.4
aya {surprised} [-]: Depuis quand ?
salim {sad} [nuque]: Depuis huit jours.
* yasmine regarde salim
*! yasmine va -1.4,-1.2
yasmine {tender} [croise]: Je l’avais deviné. Depuis huit jours, tu es tellement perdu que tu mets du sucre dans la soupe.
salim {surprised} [visage]: Tu **savais** ?
yasmine {tender} [main_epaule]: J’attendais que tu sois prêt à en parler.
@ gros aya
aya {worried} [-] >salim: C’est parce que tu as mal travaillé ?
? Tout le monde se tait.
- « Non. Ton papa travaille très bien. C’est la demande qui est tombée. »
  aya {worried} [bouche] >sora: Elle s’est fait mal ?
  salim {happy} [rit]: Oui, ma puce. Elle s’est fait **très** mal.
- (Laisser Salim répondre.) | rel salim 1
  salim {tender} [non]: Non, ma puce. J’ai bien travaillé, et tous mes collègues aussi. Mais quand tout le monde arrête d’acheter en même temps, il n’y a plus assez de travail.
.
~ 0.6
aya {determined} [ecrit] >tous: Alors je refais mon dessin. Le soleil va se lever un peu plus tard, c’est tout.
* salim humeur cry
@ large
~ 1.6
yasmine {smirk} [-] >salim: Et demain, tu restes à la maison. Moi, je travaille la nuit. On va s’organiser, tous les deux.
salim {happy} [rit]: D’accord. Ça, je sais faire.
--- suite
+ rel salim 1
+ rel aya 1
+ rel yasmine 1
Derrière **+4,5 points**, il y a 4 500 personnes. Tu as mangé la soupe de l’une d’elles. Elle était sucrée.
=== mission 6.4 | Les deux horloges
niveau: 1
diapos: D6 p. 8-10
fiches: 6.1.3 6.1
statut: conforme | exacte (lecture graphique) | 1 | oui
--- aller lieu:usine | Rejoins Nadia et Salim à la Manufacture | L’usine est ouverte, mais les machines dorment.
--- scene lieu=usine perrin=poste salim=x1 nadia=x3 tomas=x2 cache=tomas sora=0.4,7.6 mus=ruines
*! sora va 0,2.2
@ large
perrin {tired} [montre_cote] >tous: Regardez : quarante machines en parfait état. Et elles ne servent à rien, parce que personne ne nous achète rien.
salim {angry} [poing]: Vous pourriez baisser vos prix, au lieu de licencier les gens !
*! perrin va -2.6,-3.4
perrin {serious} [dossier]: Je ne peux pas, Salim. Mes catalogues sont déjà imprimés. Les matériaux sont déjà payés. Les salaires sont déjà signés pour l’année. **Rien** ne peut changer en une semaine. Sauf les commandes.
nadia {serious} [precise] >tous: C’est ça, le problème : à court terme, les prix ne bougent presque pas. On dit qu’ils sont **visqueux**. Comme du miel qui coule très lentement.
# son door
*! tomas entre 1.6,4.6
@ large
tomas {happy} [appelle] >perrin: Livraison de Forgédon ! Une presse toute neuve, pour la Manufacture Méri… Oh.
sora {surprised} [bouche]: **Tomas** ?
*! tomas va sora vite
@ duo tomas sora
~ 0.6
tomas {sad} [nuque]: Maren m’a dit, pour ton grand-père. Je suis désolé.
* tomas calin
~ 1.6
@ duo sora tomas
sora {sad} [-]: Merci d’être là.
perrin {worried} [front] >tomas: Je suis désolé, monsieur. Cette presse, je n’en ai plus besoin. Je ne peux pas la prendre.
tomas {surprised} [hausse]: Mais… on l’a fabriquée exprès pour vous. On était trente à travailler dessus !
@ gros nadia
nadia {serious} [pense] >tous: Et ces trente personnes vont gagner moins, donc acheter moins. Vous voyez ? La crise **passe** d’une ville à l’autre.
salim {worried} [croise]: Alors, ça ne s’arrête jamais ?
sora {determined} [medaillon_] >tous: Si. Mais pour le comprendre, il faut regarder le court terme **et** le long terme.
--- donnees fictives | La carte des trois courbes
**DA**, la demande agrégée | elle **descend** : quand l’inflation est plus basse, on achète plus
**OACT**, l’offre de court terme | elle **monte** : prix visqueux et erreurs d’anticipation
**OALT**, l’offre de long terme | elle est **verticale** : prix flexibles, plus d’erreurs en moyenne
Départ | production 100 | inflation 2 %
Le choc | la demande recule de 6 | de 104 à 98
! Au départ, les trois courbes se croisent au même point.
> Ces courbes seront **construites** aux chapitres 7, 8 et 9. Aujourd’hui, on apprend à lire la carte.
plot: oada
--- objectif
Comprendre pourquoi un même choc de demande touche la **production** à court terme, et seulement les **prix** à long terme.
--- travail
? tri modele | Court terme ou long terme ?
cat: c=💧 Court terme | l=🪨 Long terme
o c | Les prix sont collants : catalogues, contrats, salaires signés :: C’est la **viscosité** des prix.
o c | On peut se tromper en prévoyant l’inflation :: Ce sont les **erreurs d’anticipation**.
o c | La demande décide de ce qu’on produit :: L’usine de Perrin pourrait produire. Elle n’a pas de clients.
o l | Les prix ont eu le temps de s’ajuster :: Le miel a coulé.
o l | La technique, les machines et les travailleurs décident de la production :: \(Y^{struc} = A \times F(K, L)\).
? curseur meca | Provoque la crise : fais reculer la demande de 104 à **98**, et regarde où elle croise l’offre de court terme.
plot: oada
param: a | 96 | 108 | 0.5 | 104 | Position de la demande (DA) |
but: Math.abs(a - 98) < 0.3
repere: a=98
sol: Le croisement glisse vers la **gauche** et vers le **bas** : moins de production, moins d’inflation.
? num calcul | Lis sur le graphique la production de **court terme** après le choc.
rappel: La demande a reculé de 104 à 98 (question 2) | Départ : production 100, inflation 2 %
plot: oada a=98
rep: ECO.oada.equilibre(D.oada, 98, 2).Y
dec: 0
tol: 0.3
piege: 100 :: 100, c’est la production de **long terme**. Regarde le croisement avec l’offre de court terme.
piege: 98 :: 98, c’est la position de la courbe de demande, pas le croisement.
sol: La production tombe à 97 et l’inflation à 0,5 %. La demande a reculé de 6, la production « seulement » de 3 : la baisse de l’inflation a amorti une partie du choc.
? num calcul | Et à **long terme**, quand les prix et les anticipations se sont ajustés, à combien revient la production ?
rappel: À court terme : production 97, inflation 0,5 % (question 3) | L’offre de long terme est verticale, à 100
plot: oada a=98 pa=-1
rep: ECO.oada.equilibre(D.oada, 98, -1).Y
dec: 0
piege: 97 :: 97, c’était à court terme. L’offre de court terme a glissé vers le bas.
sol: Elle revient à **100**, sa valeur structurelle. Ce qui a changé pour de bon, c’est l’inflation : elle est plus basse.
? qcm meca | Comment résumer l’effet d’un choc de demande ?
+ Un effet **réel** à court terme (la production), un effet **nominal** à long terme (les prix) :: C’est **la** phrase à retenir de tout l’Acte II.
- Un effet nominal à court terme, réel à long terme :: C’est l’inverse. À court terme, ce sont les usines qui ferment, pas les étiquettes qui changent.
- Aucun effet, puisque la production revient à 100 :: Demande à Salim si les mois du milieu n’existent pas.
? qcm interp | Les machines de Perrin sont intactes. Est-ce que l’offre de **long terme** a bougé ?
+ Non : technique, machines et savoir-faire sont toujours là. Mais si la crise dure et que l’usine rouille, cela pourrait changer :: Très juste. Une vague trop longue finit par abîmer la plage.
- Oui : une récession réduit toujours les capacités pour toujours :: Pas à court terme. Rien n’a été détruit, ce matin-là.
- Oui : moins de ventes veut dire moins de technologie :: On n’oublie pas un métier en un trimestre.
? choix avis | Salim demande : « Alors, il suffit d’attendre ? »
* Non. « Le long terme » peut durer des années, et l’on mange tous les jours. | choix attendre=agir | rel salim 1 :: Salim pose sa main sur la machine. « Merci. J’avais peur que tu me dises d’être patient. »
* L’économie se répare d’elle-même. Mais il faut protéger ceux qui attendent. | choix attendre=filet | rel salim 1 :: Salim réfléchit. « Un filet. Oui. On tombe mieux quand il y a un filet. »
* Je ne sais pas encore. Je veux voir ce que peuvent faire une banque centrale et un État. | choix attendre=voir | rel nadia 1 :: Nadia sourit. « La réponse la plus chère du monde : une réponse honnête. »
--- correction
1. **Modèle OA/DA**, présenté ici comme une carte : demande agrégée, offre de court terme, offre de long terme.
2. À court terme, prix visqueux et erreurs d’anticipation. À long terme, prix flexibles et anticipations justes en moyenne. Les fondamentaux \(A\), \(K\), \(L\) ne bougent pas.
3. \[ \text{court terme} : DA \cap OACT \qquad \text{long terme} : DA \cap OALT \qquad Y^{struc} = A \times F(K,L) \]
4. Demande de 104 à 98. Court terme : \(Y = 98 - 2\pi\) croise \(\pi = 2 + 0{,}5\,(Y - 100)\). Long terme : \(Y = 100\).
5. - Départ : production **100**, inflation **2 %**.
- Court terme : production **{{ECO.oada.equilibre(D.oada,98,2).Y|0}}**, inflation **{{ECO.oada.equilibre(D.oada,98,2).pi|1}} %**.
- Long terme : production **{{ECO.oada.equilibre(D.oada,98,-1).Y|0}}**, inflation **{{ECO.oada.equilibre(D.oada,98,-1).pi|0}} %**.
6. Dans la vraie vie, on n’observe **qu’un seul point** : le croisement du jour. Les courbes sont dans notre tête. À court terme, la demande commande. À long terme, ce sont les capacités. La question politique est : que faire **entre les deux** ?
7. - Lire l’équilibre de court terme sur l’offre de long terme.
- Croire que « ça revient à 100 » veut dire « ce n’était pas grave ».
- Confondre une usine **vide** (manque de demande) et une usine **détruite** (manque de capacité).
--- scene lieu=usine perrin=-2.6,-3.4 salim=x1 nadia=x3 tomas=1.6,3.4 sora=0,2.2 mus=espoir
tomas {serious} [cherche] >tous: Et moi, qu’est-ce que je fais de ma presse ? Elle pèse deux tonnes !
~ 0.6
*! salim va tomas
salim {serious} [ecoute]: Attendez, écoutez : elle fait un petit bruit. Vous l’avez réglée trop serré.
tomas {surprised} [front]: Comment vous savez ça ?
salim {smirk} [ecoute]: Je vous l’ai dit : je sais régler une machine les yeux fermés.
@ gros perrin
perrin {tired} [pense]: … Écoutez. Je ne peux pas vous payer. Mais je peux laisser l’atelier ouvert le jeudi. Vous pourriez vous en servir pour réparer des choses.
salim {surprised} [bouche]: Les grille-pain du quartier. Les vélos.
tomas {happy} [applaudit]: Et les **planches volantes** ! Celle de {nom} fait un drôle de bruit.
sora {surprised} [hanches]: Pas du tout !
nadia {happy} [rit]: Si, si. On t’entend arriver de loin.
@ large
~ 1.2
perrin {smirk} [oui] >tous: Au moins, ces machines serviront à quelque chose.
--- suite
+ rel salim 1
+ rel tomas 1
+ rel perrin 1
+ eco chrono y=95.5 N=91200
L’**atelier du jeudi** ouvre dans l’usine endormie. Ce n’est pas la fin de la crise. C’est une raison de se lever le jeudi.
=== scene fin at=0,-60,3.14 nadia=1.6,0.8 salim=-1.2,1.6 aya=-0.2,1.9 sora=0,-1.2 jour=18.6 mus=douceur
@ large
~ 1.2
nadia {serious} [dossier]: J’ai suivi l’argent des onze institutions. Tout est parti au même endroit : à **Bourselac**.
sora {serious} [pense]: La ville des banques !
*! nadia donne dossier sora
nadia {worried} [precise]: Attention, {nom}. Je vous donne des **dates**, pas des preuves. Ça ne suffit pas pour accuser quelqu’un.
sora {smirk} [oui]: Vous parlez comme mon grand-père.
* sora lache
nadia {surprised} [coeur]: … Je vais le prendre comme un compliment.
*! aya va sora
* aya donne lettre sora
@ gros aya
aya {happy} [montre_haut]: C’est pour toi ! J’ai dessiné deux soleils : un qui va vite et un qui va lentement. Comme ça, il fait toujours jour quelque part.
~ 0.8
* sora posture genou
sora {tender} [-]: C’est le plus beau graphique que j’aie jamais vu.
* sora posture stand
salim {tender} [serre_main]: Trouvez pourquoi les gens n’achètent plus. Ici, on a tous besoin de travailler.
# son train
*! sora va 0,-7 lent
@ large
sora {tender} [medaillon_] >loin: Le cadran bat toujours aussi vite. Mais maintenant, je sais séparer la vague et la marée.
~ 1.6
`);
