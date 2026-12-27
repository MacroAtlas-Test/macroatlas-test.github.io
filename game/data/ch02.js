/* Chapitre 2 : Cendréblé-sur-Fief, la vallée qui ne grandit jamais */
window.MV.POINTS.cendre = { champ: [46, 40, -2.2], marche: [2, -4, 0], depart: [0, -62, 3.14], colline: [-44, 44, 0.8] };
window.MV.chapitre(2, {
  id: 'cendre', nom: 'Cendréblé-sur-Fief', sous: 'La vallée qui ne grandit jamais', acte: 'I', couleur: '#a8743a',
  desc: 'Des collines, du blé, et des familles qui portent le même prénom depuis dix générations. Les récoltes changent. La faim, elle, revient toujours.',
  horizon: 'Une génération, environ 25 ans.',
  eco: { A: 1, pop: 100, prev: 0 },
  meteo: (p, E, fini) => fini ? {} : { brume: 0.25 },
  indic: (p, E) => { const d = Object.assign({}, E.D.malthus, { preventive: p.prev }), M = E.malthus, y = M.income(d, p.pop, p.A); return [
    { t: 'Revenu par tête', v: y, f: MV.fr(y, 1) + ' sacs de blé', h: 'pierre', d: 'La récolte de la vallée divisée par le nombre d’habitants.' },
    { t: 'Revenu de subsistance \\(y^*\\)', v: M.yStar(d), f: MV.fr(M.yStar(d), 1) + ' sacs', h: 'pierre', d: 'Le niveau où les naissances compensent exactement les décès. Le revenu y revient toujours.' },
    { t: 'Population', v: p.pop, f: MV.fr(p.pop) + ' familles', h: 'pierre', d: 'Quand le revenu dépasse la subsistance, la population augmente.' },
    { t: 'Technique agricole \\(A\\)', v: p.A, f: MV.fr(p.A, 2), h: 'pierre', d: 'Ce que l’on sait tirer d’une même terre. 1,20 veut dire 20 % de plus qu’avant.' }]; },
  plot: p => ['ypop', { A: p.A, pop: p.pop }]
}, String.raw`
=== indice regis | Des pages arrachées à l’abbaye | inst zero
À l’abbaye, trente ans de registres ont été **recopiés par quelqu’un d’autre**. Dans cette copie, il n’y a plus aucune famine : la population semble augmenter tranquillement.
Effet : tout a l’air d’aller bien dans la vallée, alors que les gens avaient faim. Dans la marge, il y a encore ce **cercle** qui n’est pas fermé.
=== mission 2.1 | L’invention de Tomas
niveau: 1
diapos: D2 p. 12-15 et 23-24
fiches: 2.2 2.2.1 2.2.2 2.2.3 2.2.4 2.2.11
statut: conforme | exacte | 1 | oui
--- aller ville:cendre | Prends le monorail pour Cendréblé-sur-Fief | Ouvre la carte (M) ou va à la gare. Le voyage est gratuit : Léonie a sifflé pour toi.
--- scene at=46,40,-2.2 tomas=0,0.6,1.9 sora=0,-3.4 mus=village
* tomas tient pelle
* tomas absorbe bas
* tomas remarque 0.45
@ large
~ 1.4
sora [appelle]: Bonjour ! C’est bien ici, le village de Cendréblé ?
tomas {happy} [appelle]: Oui, vous y êtes ! Attention où vous marchez, il y a de la boue partout.
*! sora va tomas
* tomas lache
tomas {happy} [serre_main]: Moi, c’est Tomas, le forgeron. Et vous tombez bien : c’est le plus beau jour de ma vie !
sora {happy} [ecoute]: Qu’est-ce qui se passe ?
tomas {happy} [montre_cote]: Vous voyez ce champ ? Mon père y récoltait cinq sacs de blé. Moi, avec la nouvelle charrue que j’ai inventée, j’en récolte **six** ! Même terre, même pluie, et pourtant plus de blé.
sora {surprised} [compte]: Vingt pour cent de blé en plus… C’est énorme !
tomas {determined} [poing]: C’est surtout la fin de la faim. L’hiver dernier, mon grand-père est mort parce qu’on n’avait plus rien à manger. Mes enfants, eux, mangeront toute l’année.
@ gros sora
sora {tender}: Je l’espère, Tomas.
# medaillon
sora {worried} [medaillon_]: Bizarre : l’aiguille du long terme a bougé… puis elle est revenue à la même place. Pourquoi ?
tomas {smirk} [hausse]: Venez à ma forge, je vais vous montrer les plans de ma charrue. On y réfléchira ensemble.
--- aller lieu:forge | Rejoins Tomas à sa forge | Au nord du village, à droite de la place. On entend le marteau.
--- scene lieu=forge tomas=poste sora=0,4 mus=invention
* tomas devant marteau
* tomas tient marteau
* tomas absorbe
~ 1.6
*! sora va 0.3,-0.4
* tomas lache
* tomas absorbe 3.2,0.8
* tomas remarque 0.45
tomas {happy} [montre]: Voilà ma charrue. Je vais donner les plans à toute la vallée, gratuitement !
sora {serious} [pense]: Si tout le monde récolte vingt pour cent de plus, que va-t-il se passer ?
tomas {happy} [rit]: Eh bien, les gens mangeront mieux ! Moins de bébés mourront. Les jeunes se marieront plus tôt et feront plus d’enfants.
sora [note]: Donc il y aura plus de monde… mais toujours la même quantité de terre.
@ gros tomas
tomas {worried} [front]: … Oui. Toujours la même terre.
* tomas croise
tomas {serious}: Vous faites une drôle de tête. C’est une mauvaise nouvelle ?
sora {tender} [precise]: Peut-être. Faisons le calcul ensemble pour le savoir.
--- donnees fictives | La vallée avant et après la charrue
Terre cultivable | \(T\) | 100 parcelles, pas une de plus
Population au départ | \(pop_0\) | 100 familles
Technique, avant puis après | \(A\) | 1, puis 1,2
Revenu par tête | \(y\) | \(10 \times A \times \sqrt{T / pop}\) sacs
Natalité | \(b(y)\) | 4 % + 0,2 point par sac au-dessus de 10
Mortalité | \(m(y)\) | 4 % − 0,3 point par sac au-dessus de 10
! La quantité de terre est fixe.
! Plus on mange, plus il naît d’enfants, et moins on meurt : la démographie est **endogène**.
> Une cuisine avec un seul four : le deuxième cuisinier aide beaucoup, le dixième gêne. C’est cela, des **rendements décroissants**.
--- objectif
Calculer l’effet immédiat de la charrue sur le **revenu par tête**, puis suivre la population jusqu’au nouvel équilibre.
--- travail
? qcm meca | Pourquoi le revenu par tête baisse-t-il quand la population augmente, si la terre est fixe ?
+ Parce que chaque nouvelle famille cultive une part de terre plus petite : les rendements sont décroissants :: Oui. La récolte **totale** augmente, mais moins vite que le nombre de familles.
- Parce que la récolte totale diminue :: Non : plus de bras donnent plus de blé au total. C’est la part **de chacun** qui baisse.
- Parce que les nouvelles familles sont moins courageuses :: Le modèle ne dit rien de tel. C’est la terre qui manque, pas le courage.
? num calcul | Juste après l’invention, avec 100 familles et \(A = 1{,}2\), quel est le revenu par tête ?
rappel: Revenu par tête : \(y = 10 \times A \times \sqrt{T/pop}\) | Terre : \(T = 100\) parcelles
rep: ECO.malthus.income(D.malthus, 100, 1.2)
unite: sacs
dec: 1
piege: 10 :: C’est le revenu **avant** la charrue. Maintenant, \(A\) vaut 1,2.
indice: \(10 \times 1{,}2 \times \sqrt{100/100}\).
sol: \(10 \times 1{,}2 \times 1 = 12\) sacs. Pour l’instant, Tomas a raison : tout le monde mange mieux.
? num calcul | Avec 12 sacs par tête, de combien la **population** grandit-elle chaque année ? (natalité moins mortalité)
rappel: **12 sacs** : le revenu juste après la charrue (question 2) | Natalité : 4 % + 0,2 point par sac au-dessus de 10 | Mortalité : 4 % − 0,3 point par sac au-dessus de 10
rep: ECO.malthus.growth(D.malthus, 12) * 100
unite: % par an
dec: 1
piege: 4.4 :: 4,4 %, c’est la natalité. Il faut encore retirer les décès.
piege: 3.4 :: 3,4 %, c’est la mortalité. On cherche la différence.
indice: natalité = 4 + 0,2 × 2. Mortalité = 4 − 0,3 × 2.
sol: Natalité : \(4 + 0{,}2 \times 2 = 4{,}4\) %. Mortalité : \(4 - 0{,}3 \times 2 = 3{,}4\) %. La population gagne **1 % par an**.
? qcm modele | La population augmente. Que devient alors le revenu par tête, année après année ? Essaie chaque réponse sur le graphique.
rappel: Aujourd’hui : 100 familles, 12 sacs par tête (question 2) | La population grandit de 1 % par an (question 3)
plot: ypop A=1.2 pop=100
+ Il redescend le long de la courbe, jusqu’à la subsistance @ pop=144 :: Voilà la trappe : la vallée se remplit, et chacun revient à 10 sacs.
- Il reste à 12 sacs pour toujours @ pop=100 :: Il faudrait que la population ne bouge plus. Or, à 12 sacs, elle grandit de 1 % par an.
- Il continue de monter @ pop=75 :: Il faudrait que la population **diminue**.
? num calcul | Quand le revenu est revenu à 10 sacs, combien y a-t-il de familles ?
rappel: \(y = 10 \times A \times \sqrt{100/pop}\), avec \(A = 1{,}2\) depuis la charrue | **10 sacs** : le revenu d’avant la charrue, celui où la population ne bouge plus
rep: ECO.malthus.popStar(D.malthus, 1.2)
unite: familles
dec: 0
piege: 120 :: Tu as ajouté 20 %. Mais avec la racine carrée, il faut que \(\sqrt{100/pop} = 1/1{,}2\).
indice: on cherche pop tel que \(10 = 12 \times \sqrt{100 / pop}\).
sol: \(\sqrt{100/pop} = 10/12\), donc \(pop = 100 \times 1{,}2^2 = 144\) familles.
? qcm interp | Finalement, qu’a changé la charrue de Tomas, à très long terme ?
rappel: Avant la charrue : 100 familles, 10 sacs par tête | Longtemps après : 144 familles, 10 sacs par tête (question 5)
+ Il y a plus de monde dans la vallée, mais chacun mange autant qu’avant :: C’est la conclusion de Malthus : le progrès se transforme en population, pas en niveau de vie.
- Rien du tout :: Si : 44 familles vivent grâce à elle. Seul le revenu **par tête** n’a pas changé.
- Chacun mange 20 % de plus pour toujours :: C’est vrai la première année. L’effet est **transitoire**.
? choix avis | Tomas te demande s’il doit quand même donner ses plans.
* Oui : 44 familles de plus, c’est 44 familles vivantes | choix charrue=donner | rel tomas 1 :: Tomas respire. « Alors ce n’est pas rien. »
* Oui, mais en prévenant tout le monde de ce qui va suivre | choix charrue=prevenir | rel tomas 2 :: « Dire la vérité avec le cadeau », murmure Tomas. « Ça me plaît. »
* Non : mieux vaut les garder pour toi et t’enrichir | choix charrue=garder | rel tomas -1 :: Tomas secoue la tête. « On ne garde pas du pain sous clé. Pas ici. » Il les donnera quand même.
--- correction
1. Le **modèle de Malthus** : démographie endogène et rendements agricoles décroissants.
2. La terre est fixe (\(T = 100\)). La natalité monte avec le revenu, la mortalité descend. L’invention est permanente : \(A\) passe de 1 à 1,2.
3. \[ b_t = b(y_t) \ (+) \qquad m_t = m(y_t) \ (-) \qquad y_t = \frac{F(pop_t, T)}{pop_t} \ (-) \]
\[ \frac{\Delta pop_t}{pop_t} = b(y_t) - m(y_t) \]
Dans notre vallée fictive : \(y = 10\,A\sqrt{T/pop}\).
4. - Juste après : \(y = 10 \times 1{,}2 \times \sqrt{100/100}\).
- Croissance de la population : \((4 + 0{,}2 \times 2) - (4 - 0{,}3 \times 2)\).
- À la fin : \(10 = 10 \times 1{,}2 \times \sqrt{100/pop^*}\).
5. - Revenu immédiat : **{{ECO.malthus.income(D.malthus,100,1.2)|0}} sacs**.
- Population : 4,4 % − 3,4 % = **+{{ECO.malthus.growth(D.malthus,12)*100|0}} % par an**.
- Population finale : \(100 \times 1{,}2^2\) = **{{ECO.malthus.popStar(D.malthus,1.2)|0}} familles**, et le revenu est revenu à **10 sacs**.
6. Le progrès technique existe, et il est réel. Mais dans une économie agricole, il est **absorbé** par la population. Le revenu par tête monte, puis revient à la subsistance. C’est pour cela qu’on parle de **trappe**.
7. - Confondre la récolte **totale** (qui augmente) et le revenu **par tête** (qui revient à 10).
- Croire que l’effet est nul : il est **transitoire** sur le revenu, **permanent** sur la population.
- Oublier que la population réagit : elle n’est pas donnée d’avance.
--- scene lieu=forge tomas=poste sora=-1,-0.6 mus=trappe
@ gros tomas
tomas {sad} [visage]: 144 familles, et dix sacs par famille. Dix sacs… exactement comme avant ma charrue ! On est plus nombreux, mais personne ne mange mieux.
sora {tender}: C’est ce que dit le modèle. Il suppose qu’il n’y a qu’une seule richesse : la terre.
* tomas va 1.4,-1.2
tomas {angry} [table]: Mais ici, il n’y a **que** la terre !
~ 0.7
tomas {tired} [soupire]: Pardon, je ne suis pas en colère contre vous. J’étais si sûr que la faim était finie…
sora {serious} [precise]: Est-ce que c’est déjà arrivé, avant ? Quelqu’un pourrait nous le dire ?
tomas [pense]: Oui, Sœur Clotilde, à l’abbaye. Elle note toutes les naissances et tous les morts de la vallée depuis quarante ans.
--- suite
+ rel tomas 1
+ eco cendre A=1.2 pop=100
La vallée adopte la charrue de Tomas. Cette année, les greniers sont pleins. Mais tu sais ce que le cadran de Pierre prévoit.
=== mission 2.2 | La vallée de subsistance
niveau: 1
diapos: D2 p. 4-7 et 12-19
fiches: 2.1 2.1.1 2.1.2 2.1.3 2.2.5 2.2.6 2.2.7
statut: conforme | exacte | 1 | oui
--- aller lieu:monastere | Va voir Sœur Clotilde à l’abbaye des Registres | Tout au sud du village, après la place. La grande porte s’ouvre quand tu approches.
--- scene lieu=monastere clotilde=x1 sora=0,8 mus=souvenir
* clotilde devant
* clotilde tient ecrit
* clotilde absorbe
@ large
~ 1.6
*! sora va 0.4,-2.6
* clotilde lache
* clotilde remarque 0.12
clotilde {serious} [regarde_montre]: Bonjour. C’est Tomas qui vous envoie, je suppose ? Il vient encore de découvrir que sa charrue ne suffira pas.
sora {surprised} [salue_bas]: Oui. Comment le savez-vous ?
clotilde {smirk} [hausse]: Parce que tous les inventeurs du village finissent par venir me voir. Entrez.
*! clotilde va x2
clotilde {serious} [explique]: On me demande souvent : « Est-ce qu’on était plus riches autrefois ? » En l’an mille, personne ne notait les salaires. Alors je cherche des indices : les murs des maisons, les réserves de blé… et les os.
sora {surprised} [bouche]: Les… os ?
clotilde {smirk} [precise]: Oui. Un squelette montre si la personne mangeait bien ou non. Étudier l’histoire avec des chiffres, ça s’appelle la **cliométrie**.
--- donnees historiques et fictives | Ce que Clotilde sait mesurer
Taille des squelettes | stable pendant des siècles, jusqu’au 19e siècle *(historique)*
Salaire en blé, Angleterre vers 1790 | proche de celui de sociétés antiques *(historique)*
Dépenses d’une famille ouvrière anglaise, 1788-1792 | environ 69 % pour la nourriture *(historique)*
La vallée | \(y = 10\,A\sqrt{100/pop}\), \(b\) et \(m\) comme en 2.1 *(fictif)*
! Pour étudier la stabilité, on part d’un revenu différent de l’équilibre et on regarde où il va.
--- objectif
Relier chaque **trace ancienne** à ce qu’elle mesure, trouver l’équilibre de subsistance, puis montrer qu’il est **stable**.
--- travail
? tri modele | Que mesure chacune de ces traces ?
cat: c=🦴 Ce que mangeait chacun | s=🏘️ Le surplus agricole | t=👥 Le progrès transformé en habitants | w=🌾 Le pouvoir d’achat
o c | La taille des squelettes :: Elle dépend de l’énergie avalée chaque jour. C’est une trace des conditions de vie **individuelles**.
o s | La taille des villes :: Pour nourrir des citadins, il faut que les campagnes produisent plus que leur propre repas.
o t | La densité de la population :: Dans le régime malthusien, une meilleure technique se voit dans le **nombre** d’habitants, pas dans leur richesse.
o w | Le salaire journalier, compté en livres de blé :: En divisant le salaire par le prix du blé, on compare des époques sans se soucier de la monnaie.
? num calcul | Un maçon de 1500 gagne 12 deniers par jour. La livre de blé coûte 1,5 denier. Quel est son salaire **en blé** ?
rep: 12 / 1.5
unite: livres de blé par jour
dec: 0
piege: 18 :: Tu as multiplié. On cherche combien de livres on peut **acheter** : on divise.
sol: \(12 \div 1{,}5 = 8\) livres par jour. C’est un salaire **réel** : il parle de pain, pas de pièces.
? curseur meca | Trouve la population pour laquelle natalité et mortalité sont **égales** (avec \(A = 1\)).
rappel: Revenu : \(y = 10\,A\sqrt{100/pop}\) | Natalité : \(b = 4 + 0{,}2\,(y - 10)\), en % | Mortalité : \(m = 4 - 0{,}3\,(y - 10)\), en %
plot: bm A=1
param: pop | 60 | 220 | 5 | 160 | Population | familles
but: Math.abs(pop - 100) <= 5
repere: pop=100
indice: les deux points doivent se rejoindre à l’endroit où les droites se croisent.
sol: Avec 100 familles, \(y = 10\) sacs, et \(b = m = 4\,\%\). La population ne bouge plus : c’est l’**équilibre de subsistance**, noté \(y^*\).
? num calcul | Une mauvaise année fait tomber le revenu à **8 sacs**. Quelle est la croissance de la population ?
rappel: Natalité : \(b = 4 + 0{,}2\,(y - 10)\), en % | Mortalité : \(m = 4 - 0{,}3\,(y - 10)\), en % | L’équilibre est à 10 sacs (question 3)
rep: ECO.malthus.growth(D.malthus, 8) * 100
unite: % par an
dec: 1
piege: 1 :: Le chiffre est bon, mais pas le signe. Avec 8 sacs, il y a plus de décès que de naissances.
indice: \(b = 4 + 0{,}2 \times (8 - 10)\) et \(m = 4 - 0{,}3 \times (8 - 10)\).
sol: \(b = 3{,}6\,\%\) et \(m = 4{,}6\,\%\) : la population baisse de **1 % par an**.
? ordre meca | Le revenu est à 8 sacs. Remets dans l’ordre ce qui ramène la vallée à l’équilibre.
rappel: À 8 sacs, la population baisse de 1 % par an (question 4) | L’équilibre : 100 familles, 10 sacs par tête (question 3)
# On mange mal : il y a plus de décès que de naissances
# La population diminue
# Il y a plus de terre pour chaque famille
# Le revenu par tête remonte
# Quand il atteint 10 sacs, tout s’arrête
indice: commence par ce qui arrive aux corps, puis à la population, puis à la terre.
? qcm interp | Pourquoi dit-on que cet équilibre est **stable** ?
+ Parce que si l’on s’en éloigne, dans un sens ou dans l’autre, des forces y ramènent :: Oui. Comme une bille au fond d’un bol. C’est justement ce qui rend la trappe si difficile à quitter.
- Parce que rien ne change jamais dans la vallée :: Les revenus et la population bougent sans cesse. Mais ils tournent autour du même point.
- Parce que tout le monde y est heureux :: « Stable » ne veut pas dire « agréable ». Ici, c’est même le contraire.
--- correction
1. **Modèle de Malthus**, étudié comme un système dynamique, et **cliométrie** pour mesurer le passé.
2. Terre fixe, technique fixe (\(A = 1\)). La population réagit au revenu, et le revenu réagit à la population. Une période dure une génération, environ 25 ans.
3. \[ \frac{\Delta pop_t}{pop_t} = b(y_t) - m(y_t) \qquad \Delta y_t = \underbrace{y'(pop_t)}_{<0}\,\Delta pop_t \qquad b(y^*) = m(y^*) \]
4. - Équilibre : \(4 + 0{,}2(y^*-10) = 4 - 0{,}3(y^*-10)\).
- À 8 sacs : \(b = 4 - 0{,}4\) et \(m = 4 + 0{,}6\).
5. - \(0{,}5\,(y^* - 10) = 0\), donc \(y^* = \mathbf{ {{ECO.malthus.yStar(D.malthus)|0}} }\) **sacs**, avec 100 familles.
- À 8 sacs : \(3{,}6 - 4{,}6 = \) **−1 % par an**.
- Salaire du maçon : \(12 \div 1{,}5 = 8\) livres de blé.
6. Au-dessus de 10 sacs, la population monte et le revenu redescend. Au-dessous, la population baisse et le revenu remonte. Dans les deux cas, on revient à \(y^*\). Voilà pourquoi les squelettes ont gardé la **même taille** pendant des siècles.
7. - Croire que « subsistance » veut dire « juste assez pour ne pas mourir demain » : c’est le revenu où la population est **constante**.
- Lire \(y'(pop) < 0\) comme « la récolte totale baisse ».
- Utiliser des salaires en monnaie pour comparer des siècles.
--- scene lieu=monastere clotilde=x2 sora=0.8,0.6 mus=souvenir
* clotilde tient livre
clotilde {serious} [livre_]: Regardez cette page. En 1180, on construit un moulin : tout le monde est content. En 1230, il y a un tiers d’habitants en plus, et chacun mange… exactement la même chose qu’avant.
sora {sad} [ecoute]: Comme avec la charrue de Tomas.
clotilde {tender} [oui]: Oui. J’ai compté onze inventions comme la sienne. Et onze fois, c’est la même histoire : la population augmente, et chacun redevient aussi pauvre.
@ gros sora
sora {serious} [hausse]: Alors, il n’y a rien à faire ?
* clotilde lache
*! clotilde avance 0.7
clotilde {smirk} [precise]: Je n’ai pas dit ça. C’est un équilibre **stable** : on y revient toujours. Mais une fois, un grand choc l’a bousculé. Et pendant cent ans, les survivants ont mangé de la viande.
sora {worried}: Quel choc ?
clotilde {serious} [montre_cote]: La peste. Venez voir le grand registre, au fond de l’abbaye.
--- suite
+ rel clotilde 1
Tu sais mesurer la richesse sans fiche de paie, et tu as prouvé que l’équilibre de subsistance **attire** la vallée, quoi qu’il arrive.
=== mission 2.3 | La perturbation
niveau: 1
diapos: D2 p. 18-20
fiches: 2.2.7 2.2.8 2.1.4
statut: conforme | exacte | 1 | oui
--- aller point:registres | Examine le grand registre au fond de l’abbaye | Il est posé sur le lutrin, derrière Sœur Clotilde.
--- scene lieu=monastere clotilde=x1 sora=-0.55,-4.5 mus=gravite jour=17.8
* clotilde devant
* clotilde absorbe
* sora absorbe -1.4,-5.5
# son papier
clotilde {serious} [montre]: Nous sommes en 1348. Regardez : l’écriture change trois fois sur la même page.
sora {worried} [bouche]: Le moine qui écrivait est mort. Le suivant aussi. Et ensuite…
* sora remarque 0.3
* clotilde remarque 0.3
clotilde {sad} [salue_bas]: Ensuite, plus personne n’a écrit pendant onze mois.
* sora lache
~ 1.2
@ duo clotilde sora
sora {sad}: La peste noire.
clotilde {serious} [explique]: Entre 1347 et 1352, elle a tué entre trente et soixante pour cent des Européens. C’est tellement terrible que je ne trouve pas les mots. Alors, je compte.
sora [pense]: Et vous disiez qu’après, les survivants mangeaient mieux ? Comment c’est possible ?
clotilde {serious} [croise]: C’est une question difficile, parce qu’on parle de morts. Répondons-y avec des chiffres, sans jamais oublier que ce sont des personnes.
--- donnees fictives, avec un repère historique | La vallée, une génération après la charrue
Population avant l’épidémie | \(pop\) | 144 familles
Population après | \(pop\) | 100 familles (−30,6 %)
Technique | \(A\) | 1,2, inchangée
Revenu | \(y\) | \(10 \times A \times \sqrt{100/pop}\)
Repère historique | 1347-1352 | la peste emporte 30 à 60 % de la population européenne
! La terre, les outils et les règles sont intacts. Seul le nombre de familles a changé.
--- objectif
Distinguer une **perturbation** d’un changement de paramètre, puis suivre le retour à l’équilibre.
--- travail
? qcm modele | L’épidémie change la population, mais ni la terre, ni la technique, ni les courbes \(b\) et \(m\). Quel outil faut-il ?
+ L’ajustement dynamique : on s’est écarté de l’équilibre, et on regarde comment on y revient :: Oui. Les paramètres n’ont pas bougé, donc l’état stationnaire est **le même** qu’avant.
- La statique comparative : on compare l’ancien équilibre à un nouvel équilibre :: Ce serait le bon outil si un **paramètre** avait changé, comme \(A\) avec la charrue.
- Aucun : un modèle ne peut rien dire d’une épidémie :: Il ne dit rien de la douleur. Mais il prédit très bien ce qui arrive aux salaires.
? num calcul | Quel est le revenu par tête juste après l’épidémie ?
rappel: \(y = 10 \times A \times \sqrt{100/pop}\) | \(A = 1{,}2\), inchangée depuis la charrue | Il reste 100 familles, sur 144
rep: ECO.malthus.income(D.malthus, 100, 1.2)
unite: sacs
dec: 0
piege: 10 :: C’était le revenu **avant**, avec 144 familles.
sol: \(10 \times 1{,}2 \times \sqrt{100/100} = 12\) sacs, contre 10 avant l’épidémie.
? num calcul | De combien, en pourcentage, le revenu des survivants a-t-il augmenté ?
rappel: Avant l’épidémie : 10 sacs par tête, avec 144 familles | Après : 12 sacs par tête (question 2)
rep: 20
unite: %
dec: 0
piege: 2 :: 2, c’est la différence en **sacs**. Rapporte-la au revenu de départ.
sol: \((12 - 10) \div 10 = 20\,\%\). Moins de bras, donc des bras plus chers : les salaires réels montent.
? tri modele | **Perturbation** (l’équilibre reste le même) ou **changement de paramètre** (l’équilibre se déplace) ?
cat: p=🌊 Perturbation | c=🔧 Paramètre
o p | Une épidémie, une seule fois :: Le bol a été secoué, mais il a gardé sa forme.
o p | Une récolte exceptionnelle, cette année seulement :: L’année suivante, tout redevient comme avant.
o c | Une nouvelle charrue que tout le monde garde :: \(A\) change pour toujours : la courbe \(y(pop)\) se déplace.
o c | L’habitude durable de se marier plus tard :: La courbe \(b(y)\) descend : le revenu de subsistance change.
? qcm meca | Que montrent les données anglaises après 1348 ?
plot: vallee A=1.2 choc=1
+ Quand la population baisse, les salaires réels montent ; puis elle se reconstitue, et ils redescendent :: C’est la **prédiction testable** de Malthus : une relation inverse, puis un retour. Les données la confirment.
- Les salaires baissent en même temps que la population :: C’est l’inverse : les travailleurs deviennent rares, donc plus chers.
- Les salaires restent élevés pour toujours :: Ils redescendent en plusieurs générations, quand la population se reconstitue.
? qcm interp | Les survivants gagnent plus. Peut-on dire que l’épidémie a été « une bonne chose » ?
+ Non : le modèle décrit le revenu des survivants. Il ne juge pas, et il ne compte pas ceux qui sont morts :: Exact. Un résultat économique n’est pas un jugement moral. Clotilde ferme le livre, et te remercie de l’avoir dit.
- Oui : le revenu par tête a augmenté :: Attention. Une moyenne « par tête » monte aussi quand des têtes disparaissent. Cela dit quelque chose sur la moyenne, pas sur le bonheur.
- On ne peut rien dire des salaires, c’est trop triste :: On peut décrire **et** respecter. C’est même la seule façon d’apprendre du passé.
--- correction
1. **Modèle de Malthus**, étude d’une **perturbation** autour de l’état stationnaire.
2. Tous les paramètres restent les mêmes : terre, technique (\(A = 1{,}2\)), courbes \(b\) et \(m\). Seule la population est déplacée d’un coup.
3. \[ \Delta pop_t = \big(b(y_t) - m(y_t)\big)\,pop_t \qquad \Delta y_t = y'(pop_t)\,\Delta pop_t \]
4. Avant : \(y = 12 \times \sqrt{100/144}\). Après : \(y = 12 \times \sqrt{100/100}\).
5. - Avant : \(12 \times 10/12 =\) **10 sacs**.
- Après : **12 sacs**, soit **+20 %**.
- Puis la population repart à +1 % par an, et le revenu glisse lentement vers 10. Il faut plusieurs générations : au bout de 50 ans, il vaut encore {{ECO.malthus.path(D.malthus,100,50,1.2)[50].y|1}} sacs.
6. La prédiction est vérifiable : population et salaires réels bougent en **sens inverse**, puis reviennent. C’est ce qu’on observe en Angleterre après la peste noire. Le modèle passe le test.
7. - Confondre **ajustement dynamique** (même équilibre, on y revient) et **statique comparative** (l’équilibre change).
- Croire que le salaire monte parce que les gens travaillent mieux : ils sont simplement plus **rares**.
- Tirer une morale d’un signe +.
--- scene lieu=monastere clotilde=x1 sora=0.6,-3.4 mus=souvenir jour=18.6
*! clotilde va banc7
clotilde {tired}: Vous n’avez pas dit que la peste était « une bonne chose ». Merci. Expliquer, ce n’est pas se réjouir.
*! sora assis banc8
sora {tender}: Vous comptez depuis quarante ans. Vous n’êtes jamais découragée ?
clotilde {tender} [coeur]: Si, parfois. Mais chaque ligne est une personne. Tant que je les compte, on ne les oublie pas.
@ large
~ 1.3
clotilde {smirk}: Et puis j’attends la page où la courbe monte **sans jamais redescendre**. Il paraît que ça existe, ailleurs.
sora {determined}: Tomas doit voir ça !
--- suite
+ rel clotilde 1
Tu ne confonds plus une **secousse** et un **changement de règles**. Et tu as vu qu’un modèle peut être vérifié, même sept siècles après.
=== mission 2.4 | Les trois régimes
niveau: 1
diapos: D2 p. 8-10 et 26-30
fiches: 2.1.5 2.1.6 2.1.7 2.3.1 2.3.2 2.3.3 2.3.4 2.3.5 2.3.6
statut: conforme | exacte | 1 | oui
--- aller lieu:commune | Retrouve Tomas à la Maison commune | Sur la place, au nord. Tomas y affiche ses plans.
--- scene lieu=commune tomas=-1.6,0.4 clotilde=siege1 sora=0,3.6 mus=aube
* tomas tient journal
*! sora va 0.6,1
tomas {happy} [journal_]: Écoutez ça ! Un marchand m’a vendu ce journal. Dans la ville de Forgédon, un ouvrier gagne **deux fois** plus que son grand-père. Et ils sont trois fois plus nombreux !
clotilde {surprised}: Plus nombreux **et** plus riches ? C’est impossible. Relisez.
* tomas lache
tomas [oui]: J’ai relu onze fois. C’est bien écrit.
* clotilde debout
*! clotilde va 1.6,-0.4
clotilde {serious} [pense]: Alors là-bas, la richesse ne vient pas seulement de la terre.
sora {happy} [explique]: Elle vient des machines ! On ne peut pas fabriquer un deuxième champ. Mais une deuxième machine, si.
tomas {surprised} [front]: … Et on peut en fabriquer autant qu’on veut !
sora {determined} [precise] >tous: Voilà comment on sort de ce piège. Regardons comment des pays entiers ont réussi.
--- donnees historiques et stylisées | La grande frise du marchand
Avant 1760 environ | régime **malthusien** : revenu par tête stagnant
1760-1840, Royaume-Uni | décollage, régime **post-malthusien**
Ensuite | **croissance moderne**, qui se diffuse (Belgique, Europe, États-Unis)
Forgédon *(fictif)* | \(g_A = 1\,\%\), \(g_K = 3\,\%\), \(g_{pop} = 1\,\%\), \(\alpha = 0{,}5\)
! La production repose maintenant sur du **capital**, que l’on peut accumuler sans limite : \(y_t = A_t \left(\dfrac{K_t}{pop_t}\right)^{\alpha}\).
plot: regimes
--- objectif
Reconnaître les trois régimes, calculer la croissance hors de la trappe, et remettre dans l’ordre les **cinq étapes** de la transition démographique.
--- travail
? tri modele | À quel régime appartient chaque description ?
cat: a=🌾 Malthusien | b=🏭 Post-malthusien | c=🚀 Croissance moderne
o a | Le progrès technique ne fait qu’augmenter la population. :: Le revenu par tête reste proche de la subsistance.
o b | La production explose, la population augmente beaucoup, et le revenu par tête augmente **quand même**. :: C’est le décollage : la démographie réagit encore au revenu, mais elle ne suffit plus à tout absorber.
o c | Les familles ont moins d’enfants, les élèves étudient longtemps, et le revenu par tête croît régulièrement. :: La population et le revenu se sont **découplés**.
o b | Royaume-Uni, de 1760 à 1840. :: Industrialisation, urbanisation : la première sortie de trappe.
? qcm meca | Pourquoi le capital permet-il de sortir de la trappe, et pas la terre ?
+ Parce qu’on peut accumuler des machines sans limite, alors que la terre est fixe :: Exactement. Si \(K\) grandit plus vite que \(pop\), chacun a **plus** de capital, même quand la population augmente.
- Parce que les machines ne s’usent jamais :: Elles s’usent, tu le verras à Forgédon. Mais on peut les remplacer et en ajouter.
- Parce que la population cesse aussitôt d’augmenter :: Non : au début du décollage, elle augmente même très vite.
? num calcul | À Forgédon, de combien croît le revenu par tête chaque année ? \(g_y = g_A + \alpha\,(g_K - g_{pop})\)
rappel: \(g_A = 1\,\%\) : la technique | \(g_K = 3\,\%\) : le capital | \(g_{pop} = 1\,\%\) : la population | \(\alpha = 0{,}5\) : la part du capital
rep: ECO.sortieTrappe(0.01, 0.03, 0.01, 0.5) * 100
unite: % par an
dec: 1
piege: 4 :: Tu as additionné \(g_A\) et \(g_K\). Il faut d’abord retirer la population, puis multiplier par \(\alpha\).
piege: 3 :: Tu as oublié de multiplier par \(\alpha = 0{,}5\).
indice: 1 + 0,5 × (3 − 1).
sol: \(1 + 0{,}5 \times (3 - 1) = 2\) % par an. Et la population augmente **en même temps**. La trappe est ouverte.
? ordre meca | Remets dans l’ordre les cinq étapes de la **transition démographique**.
plot: transition
# Natalité et mortalité sont toutes les deux élevées :: la population est presque stable.
# La mortalité baisse, la natalité reste élevée :: la population explose.
# La natalité baisse à son tour :: la croissance de la population ralentit.
# Natalité et mortalité sont toutes les deux basses :: la population est de nouveau presque stable.
# La natalité passe sous la mortalité :: la population vieillit, puis diminue.
indice: ce sont d’abord les décès qui reculent. Les naissances suivent plus tard.
? qcm interp | Beaucoup de pays riches sont à la cinquième étape. Quelle est la **boucle de la faible fécondité** ?
+ Moins d’enfants, donc moins de parents plus tard, et une société qui s’organise sans enfants : la natalité reste basse :: Oui. La faible fécondité s’entretient elle-même. Conséquences : moins de travailleurs, plus de dépenses de santé et de retraite.
- Moins d’enfants, donc plus de terre pour chacun, donc plus d’enfants :: Ce serait la logique de Malthus. Mais elle ne s’applique plus quand revenu et démographie sont découplés.
- La population retombe à zéro en une génération :: Non : c’est un mouvement lent, sur plusieurs générations.
? qcm interp | Quelle phrase résume le **découplage** ?
+ À partir du décollage, les salaires réels et la population peuvent augmenter ensemble :: Oui : pendant des siècles, quand l’un montait, l’autre descendait. C’est fini.
- La population n’a plus aucune importance pour l’économie :: Elle compte toujours, par exemple pour les retraites. Mais elle n’absorbe plus tout le progrès.
- Les salaires ne dépendent plus de la production :: Ils en dépendent encore. C’est la **terre fixe** qui n’est plus au centre.
--- correction
1. Les **trois régimes** du développement (Galor) et une fonction de production avec du **capital accumulable**.
2. Le capital n’a pas de limite naturelle. \(\alpha = 0{,}5\) est la part du capital. Les taux sont petits, on peut donc les additionner.
3. \[ y_t = A_t\left(\frac{K_t}{pop_t}\right)^{\alpha} \qquad\Rightarrow\qquad g_y \approx g_A + \alpha\,(g_K - g_{pop}) \]
4. \(g_y = 1\,\% + 0{,}5 \times (3\,\% - 1\,\%)\)
5. \(1 + 0{,}5 \times 2 =\) **{{ECO.sortieTrappe(.01,.03,.01,.5)*100|0}} % par an**. Avec la règle des 70, le revenu double en 35 ans.
6. La sortie vient de la **transformation structurelle** : de l’agriculture vers l’industrie, puis vers les services. Le capital remplace la terre au centre de l’économie. Ensuite, la transition démographique fait baisser la natalité : le revenu et la population se découplent.
7. - Croire que la population cesse de croître **avant** le décollage : c’est l’inverse.
- Inverser les étapes 2 et 3 : la **mortalité** baisse d’abord.
- Penser que l’explosion démographique dure toujours : elle est temporaire.
--- scene lieu=commune tomas=-1.6,0.4 clotilde=1.6,-0.4 sora=0.6,1.4 mus=espoir
@ gros clotilde
clotilde {tender} [bouche]: Quarante ans que j’attends cette courbe. Et c’est un marchand qui l’avait dans sa poche !
tomas {happy} [main_epaule]: Ma sœur… vous pleurez ?
clotilde {smirk} [essuie_larme]: Non, non. C’est la poussière.
* tomas va -0.4,-1.2
tomas {serious} [pense]: Alors ma charrue n’est pas mauvaise. Mais ici, il n’y a pas assez de terre pour tout le monde.
@ gros tomas
tomas {worried} [regarde_montre] >tous: Le conseil de la vallée se réunit ce soir. Ils veulent savoir quoi faire. Et moi aussi.
--- suite
+ rel tomas 1
+ rel clotilde 1
Pour la première fois, Sœur Clotilde a une courbe qui monte et qui **ne redescend pas**. Elle l’a recopiée à l’encre rouge.
=== mission 2.5 | Le choix de la vallée
niveau: 1
diapos: D2 p. 21-24 et 30-35
fiches: 2.2.9 2.2.10 2.3 2.3.7 2.3.8 2.4
statut: conforme | exacte | 1 | oui
--- aller lieu:grenier | Le conseil se tient au grenier communal | À l’ouest de la place.
--- scene lieu=grenier tomas=1.6,-1.4 clotilde=-2,-1.2 sora=0,4.4 mus=debat jour=19.5
* tomas hanches
*! sora va 0.4,0.8
clotilde {serious} [compte] >sora: Il y a trois propositions. La première : se marier plus tard, pour avoir moins d’enfants.
tomas {smirk} [rit]: Allez dire ça aux jeunes !
clotilde {serious} [croise]: Je le leur dis. Certains m’écoutent.
clotilde {worried} [compte] >sora: La deuxième vient d’un vieux seigneur : « Envoyons les garçons à la guerre, il restera plus de pain pour les autres. »
sora {angry} [non]: Il a vraiment dit ça ?!
clotilde {tired} [oui]: Oui. Et dans l’histoire, on l’a souvent fait sans oser le dire.
* tomas avance 0.6
tomas {determined} [precise] >sora: La troisième, c’est la mienne : construire des ateliers ici. Ou partir là où il y en a.
sora {serious} [note] >tous: Comparons-les. Pas selon ce qu’on préfère, mais selon ce que chaque choix **change vraiment**.
--- donnees fictives | Les trois propositions
1. Mariages plus tardifs | la natalité baisse de 0,5 point, pour toujours
2. Plus de guerres et d’exils | la mortalité augmente de 0,5 point, pour toujours
3. Industrie | on accumule du capital, comme en 2.4
Situation de départ | \(A = 1{,}2\) ; \(b = 4 + 0{,}2(y-10)\) ; \(m = 4 - 0{,}3(y-10)\)
! Malthus appelait la première solution **preventive check** (freiner les naissances) et la deuxième **positive check** (hausse des décès). « Positive » ne veut pas dire « bonne ».
--- objectif
Calculer l’effet de chaque proposition sur le **revenu de subsistance**, puis dire laquelle peut lancer une croissance **durable**.
--- travail
? tri meca | *Preventive check* ou *positive check* ?
cat: b=👶 Preventive (moins de naissances) | m=⚔️ Positive (plus de décès ou de départs)
o b | Se marier à 26 ans au lieu de 18 :: La courbe \(b(y)\) descend.
o m | Croisades et guerres :: La courbe \(m(y)\) monte.
o b | Contrôle des naissances :: On freine **avant** la naissance : c’est préventif.
o m | Migration forcée :: Pour la vallée, un départ compte comme une perte de population.
? num calcul | Avec des mariages plus tardifs, quel est le **nouveau revenu de subsistance** ?
rappel: Natalité : \(b = 4 + 0{,}2\,(y - 10)\) ; les mariages tardifs la baissent de 0,5 point | Mortalité : \(m = 4 - 0{,}3\,(y - 10)\) | À l’équilibre, \(b = m\)
rep: ECO.malthus.yStar(Object.assign({}, D.malthus, { preventive: 0.005 }))
unite: sacs
dec: 0
piege: 10 :: C’était l’ancien. La courbe des naissances est descendue : le croisement s’est déplacé vers la droite.
piege: 9 :: Dans l’autre sens ! Moins de naissances, c’est plus de terre pour chacun.
indice: résous \(3{,}5 + 0{,}2(y-10) = 4 - 0{,}3(y-10)\).
sol: \(0{,}5\,(y - 10) = 0{,}5\), donc \(y^* = 11\) sacs. Cette fois, le gain est **permanent**.
? num calcul | Combien de familles la vallée compte-t-elle dans ce nouvel équilibre ? (avec \(A = 1{,}2\))
rappel: Le nouvel équilibre est à **11 sacs** (question 2) | \(y = 10 \times A \times \sqrt{100/pop}\) | L’ancien équilibre : 144 familles à 10 sacs
rep: ECO.malthus.popStar(Object.assign({}, D.malthus, { preventive: 0.005 }), 1.2)
unite: familles
dec: 0
piege: 144 :: C’est l’équilibre à 10 sacs. Ici, chacun en veut 11.
indice: \(11 = 12 \times \sqrt{100/pop}\).
sol: \(pop = 100 \times (12/11)^2 \approx 119\). Moins de monde, et un peu mieux nourri.
? qcm meca | Et avec plus de guerres et d’exils ? Essaie sur le graphique.
rappel: Les guerres augmentent la mortalité de 0,5 point | Avec les mariages tardifs, on trouvait 11 sacs et 119 familles (questions 2 et 3)
plot: bm A=1.2 pop=144
+ Le revenu de subsistance monte aussi à 11 sacs, mais parce qu’on meurt davantage @ pos=0.5 pop=119 :: C’est exact, et c’est glaçant. Même résultat sur le papier, pas du tout le même prix humain.
- Le revenu de subsistance baisse @ prev=0 pos=0 pop=144 :: La courbe de mortalité monte : le croisement se fait plus à droite, donc à un revenu plus élevé.
- Cela lance une croissance sans fin @ prev=0 pos=0 pop=100 :: Non : on passe d’un équilibre à un autre, puis tout s’arrête.
? qcm modele | Laquelle des trois propositions peut produire une croissance **durable** du revenu par tête ?
+ L’industrie : le capital s’accumule sans limite, et le progrès n’est plus absorbé :: Oui. Les deux autres changent un **niveau**, une seule fois. Celle-ci change la **trajectoire**.
- Les mariages tardifs :: Ils donnent un sac de plus, une fois pour toutes. C’est déjà bien, mais ce n’est pas une croissance.
- Les trois se valent :: Leurs effets sont très différents : deux sauts de niveau, et une pente.
? qcm interp | Certains pays ont décollé vers 1800, d’autres après 1950. Quelle est la conséquence ?
+ La **grande divergence** : l’avance accumulée explique l’essentiel des écarts actuels, même si certains ont rattrapé leur retard :: Oui. Quelques pays partis tard ont rattrapé les premiers. Pour d’autres, les écarts nés entre 1800 et 1950 ont du mal à se refermer.
- Tous les pays finissent forcément au même niveau :: L’Histoire dit non : les inégalités entre pays persistent.
- Partir tard est toujours un avantage :: On peut copier les techniques, c’est vrai. Mais cela ne suffit pas toujours, comme tu le verras à Idéon.
? choix avis | Le conseil te demande un avis. Que proposes-tu à la vallée ?
* Encourager les mariages tardifs et l’école, ici, doucement | choix vallee=ecole | rel clotilde 2 :: Clotilde incline la tête. « Une réponse lente. Les miennes le sont toutes. »
* Ouvrir le premier atelier de la vallée | choix vallee=atelier | rel tomas 1 :: Un murmure parcourt le grenier. Où trouver l’argent ? Personne ne sait encore.
* Laisser partir ceux qui le veulent, et garder le lien | choix vallee=partir | rel tomas 2 :: Tomas baisse les yeux. Tu viens de dire tout haut ce qu’il n’osait pas penser.
--- correction
1. **Statique comparative** dans le modèle de Malthus, puis comparaison avec la sortie par le capital.
2. Chaque proposition est **permanente** : elle déplace une courbe. La technique reste à \(A = 1{,}2\).
3. \[ b_{post}(y^*) = m(y^*) \qquad pop^* = T\left(\frac{10\,A}{y^*}\right)^2 \ \text{(vallée fictive)} \]
4. \(3{,}5 + 0{,}2(y^*-10) = 4 - 0{,}3(y^*-10)\), puis \(pop^* = 100 \times (12/11)^2\).
5. - \(y^* =\) **{{ECO.malthus.yStar(Object.assign({},D.malthus,{preventive:.005}))|0}} sacs**.
- \(pop^* \approx\) **{{ECO.malthus.popStar(Object.assign({},D.malthus,{preventive:.005}),1.2)|0}} familles**.
- Une hausse de la mortalité de 0,5 point donne exactement le même \(y^*\), à un tout autre prix.
6. Les « checks » **augmentent le revenu de subsistance**, une fois pour toutes. Une meilleure technique augmente la **population**. Seule l’accumulation de capital change la **croissance**. C’est ce que les pays partis tôt ont découvert les premiers : d’où la grande divergence.
7. - Traduire *positive check* par « contrôle positif, donc bon » : c’est une hausse de la **mortalité**.
- Confondre un gain de **niveau** et un gain de **croissance**.
- Croire que le modèle recommande une politique : il décrit des effets, à toi de juger.
--- scene lieu=grenier tomas=1.6,-1.4 clotilde=-2,-1.2 sora=0.4,0.8 jour=21 mus=mystere
clotilde {worried} [cherche]: Avant que vous partiez, je dois vous montrer quelque chose. J’ai découvert que mes registres ont été recopiés.
* clotilde tient livre
*! sora va clotilde
clotilde {serious} [livre_]: Trente années entières, d’une très belle écriture. Et d’après cette copie, il n’y a eu aucune famine. C’est faux ! J’étais là, **j’ai enterré les morts.**
sora {surprised} [bouche]: Quelqu’un a donc recopié vos registres… en effaçant les mauvaises années ?
clotilde {angry} [precise]: Oui, pour faire croire que tout allait bien. Et regardez ce qu’il a dessiné dans la marge.
# medaillon tremble
@ gros sora
sora {serious} [medaillon_]: Un cercle qui n’est pas tout à fait fermé. Le même qu’à Lumina-Nox !
+ indice regis
* tomas avance 0.8
tomas {angry} [poing] >clotilde: Alors on nous cache notre propre faim ?
clotilde {determined} [croise]: Oui. Mais j’ai gardé les originaux. Je les donne à {nom}. Et j’en accrocherai une copie sur la porte de l’abbaye, pour que tout le monde la voie.
? Que fais-tu des registres ?
- Les confier à Maître Kaito, qui saura les conserver | rel clotilde 1 | rel kaito 1 | flag regis_kaito
  clotilde {smirk} >sora: Très bien. Un archiviste saura en prendre soin.
- Les garder sur toi, pour comparer les cercles | rel clotilde 1 | flag regis_sora
  clotilde {serious} >sora: Alors ne les quittez jamais des yeux.
- Lui demander de les cacher ici | flag regis_abbaye | rel clotilde 1
  clotilde {smirk} [oui] >sora: Je les cacherai à la cave, sous les navets. Personne n’ira chercher là.
.
--- suite
+ eco cendre A=1.2 pop=119 prev=0.005
La vallée se marie un peu plus tard, et mange un peu mieux. Ce n’est pas encore le décollage.
**Deuxième anomalie** : des registres recopiés pour effacer les famines.
=== scene fin at=0,-60,3.14 tomas=0.6,0.6 clotilde=2.4,1.2 sora=-0.8,-1 jour=7.2 mus=aube
* tomas tient sac
@ large
~ 1.6
clotilde {serious} [croise]: Tu as pris du pain ? Une chemise propre ? Les plans de la charrue ?
tomas {smirk} [oui]: Le pain, oui. La chemise… presque propre.
@ gros tomas
tomas {worried} [coeur]: J’ai laissé la charrue à mon frère. Mes enfants me rejoindront au printemps, si je trouve du travail.
sora {tender} [main_epaule]: Tu vas à Forgédon ?
tomas {determined} [oui]: Oui. Là-bas, on peut toujours ajouter une machine de plus. Je veux voir ça de mes yeux !
*! clotilde va tomas
* clotilde donne lettre tomas
clotilde {tender}: Prends ton acte de naissance, l’original. Comme ça, personne ne pourra t’effacer.
* tomas lache
~ 0.8
tomas {sad} [calin]: Ma sœur…
clotilde {smirk} [essuie_larme]: C’est la poussière. Encore.
# son train
* tomas tient sac
*! tomas va 0.6,-6
@ large
sora [medaillon_]: Tomas change de vie, mais la vallée, elle, ne change presque pas. Pourtant, l’aiguille du long terme a bougé un tout petit peu.
~ 1.2
`);
