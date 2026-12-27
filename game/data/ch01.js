/* Chapitre 1 : Lumina-Nox, les deux visages de la prospérité */
window.MV.POINTS = window.MV.POINTS || {}; window.MV.POINTS.lumina = { nila: [6.5, 61, 2.6], pont: [3, 24, 0], quai: [-6, 40, 1.2] };
window.MV.chapitre(1, {
  id: 'lumina', nom: 'Lumina-Nox', sous: 'Les deux visages de la prospérité', acte: 'I', couleur: '#3f6fd1',
  desc: 'Une métropole coupée en deux. Au nord, Lumina brille toute la nuit. Au sud, Nox compte ses médicaments.',
  horizon: 'Croissance sur des générations : 25, 50, 100 ans.',
  eco: { gL: 0.02, gN: 0.01 },
  indic: (p, E) => { const D = E.D.nations, L = E.parTete(D.gdpLumina, D.popLumina), N = E.auChange(E.parTete(D.gdpNox, D.popNox), E.ppa(D.basketNox, D.basketLumina)); return [
    { t: 'PIB par tête de Lumina (PPA)', v: L, f: MV.fr(L) + ' écus', h: 'pierre', d: 'La production de l’année, divisée par le nombre d’habitants, en tenant compte des prix locaux.' },
    { t: 'PIB par tête de Nox (PPA)', v: N, f: MV.fr(N) + ' écus', h: 'pierre', d: 'La même mesure pour Nox. L’écart est réel, mais plus petit qu’au taux de change ordinaire.' },
    { t: 'Croissance de Nox', v: p.gN, f: MV.pct(p.gN) + ' par an', h: 'pierre', d: 'De combien le revenu par tête augmente chaque année. À 1 %, il double en 70 ans.' },
    { t: 'Doublement du revenu de Nox', v: E.doublement(p.gN), f: MV.fr(E.doublement(p.gN)) + ' ans', h: 'pierre', d: 'Temps nécessaire pour doubler, calculé exactement : ln 2 divisé par ln(1 + g).' }]; }
}, String.raw`
=== indice arch | Trois rues qui n’existent plus | inst zero
Dans les registres de Lumina-Nox, trois rues de Nox ont été rayées des habitations il y a trois ans. Environ **40 000 personnes** ne sont plus comptées, alors qu’elles habitent toujours là.
Effet : si l’on divise la même richesse par **moins** d’habitants, chacun paraît plus riche. On ne sait pas qui a demandé ce changement. La page est signée d’un simple cercle, tracé à la main.
=== mission 1.1 | Comparer deux nations
niveau: 1
diapos: D1 p. 8-11 et 15-19
fiches: 1.1 1.1.4 1.2 1.2.1 1.2.2 1.2.3
statut: conforme | exacte | 1 | oui
--- aller npc:nila | Va à Nox, au sud de la ville : quelqu’un agite la main | Traverse Lumina vers le sud. Nila t’attend au coin de la rue principale de Nox.
--- scene at=6.5,61,2.6 nila=0,0.9 sora=0,-1.4 mus=douceur
nila {happy} [appelle]: Hé, toi ! Tu viens du quartier riche, de l’autre côté ?
sora {happy} [salut]: Non, d’un atelier d’horloger, plus loin. Je m’appelle {nom}. Je voyage pour comprendre pourquoi certains endroits sont riches et d’autres pauvres.
nila [invite]: Moi, c’est Nila, j’ai douze ans et j’habite ici, à Nox. Justement, j’ai une question. Personne ne veut m’écouter.
sora [ecoute]: Moi, je t’écoute.
* nila tourne loin
nila {serious} [montre_haut]: À Lumina, les vitrines sont allumées toute la nuit. Ici, on coupe l’électricité à vingt heures, et je fais mes devoirs à la bougie. Alors pourquoi, à la radio, ils disent que « la ville » est riche ?
sora {surprised}: Parce qu’ils font une moyenne : ils mélangent les gens de Lumina et ceux de Nox.
nila {smirk} [croise]: Alors leur moyenne ne parle pas de nous.
? Que réponds-tu à Nila ?
- « Tu as peut-être raison. Aide-moi à vérifier. » | rel nila 2
  nila {happy} [poing]: Super ! Je connais un monsieur qui garde tous les chiffres de la ville.
- « Une moyenne n’est pas un mensonge, tu sais. » | rel nila 1
  nila {smirk} [hanches]: Si j’ai deux pains et toi zéro, on a un pain chacun « en moyenne ». Mais toi, tu n’as rien mangé !
  sora {happy} [nuque]: … D’accord. Tu marques un point.
- « Pourquoi veux-tu savoir ça ? » | rel nila 1 | flag nila_reve
  nila {serious} [coeur]: Je veux devenir médecin. On m’a dit que c’est possible dans une ville riche. Alors je veux savoir si la mienne l’est vraiment.
.
nila [montre+appelle]: Va aux Archives statistiques, sur la grande place de Lumina. Demande Maître Kaito, et dis-lui que tu viens de ma part.
* nila sort court
sora {smirk} [pense]: Une seule ville, et deux niveaux de vie très différents. Allons voir les chiffres.
--- aller lieu:archives | Entre aux Archives statistiques, sur la place de Lumina | Remonte vers le nord. Le bâtiment porte l’enseigne « Archives statistiques ». Les portes s’ouvrent toutes seules.
--- scene lieu=archives kaito=0.1,-3.2,3.14 sora=0,4.2 mus=souvenir
* kaito devant
* kaito tient loupe
* kaito absorbe
* kaito remarque 0.6
sora [salue_bas]: Bonjour, vous êtes Maître Kaito ? C’est Nila qui m’envoie.
* kaito lache
kaito {smirk} [oui]: Ah, Nila ! Elle m’envoie tous les gens qui posent de bonnes questions.
*! kaito va kaito
kaito [invite]: Je garde ici cinquante ans de chiffres sur la ville : combien d’habitants, combien ils gagnent, combien coûtent les choses.
*! sora va kaito
sora {serious} [precise]: Je voudrais comparer Lumina et Nox. Quel quartier est le plus riche, et de combien ?
kaito {serious} [compte]: Attention, il y a trois pièges. Les deux quartiers n’ont pas la même population, pas la même monnaie, et pas les mêmes prix. Si tu compares les chiffres directement, tu te trompes.
sora {determined} [note]: Alors, comment on fait ?
kaito {tender} [explique]: En trois étapes. On divise par le nombre d’habitants. On convertit dans la même monnaie. Puis on tient compte des prix, pour savoir ce que les gens peuvent **vraiment acheter**. À toi !
--- donnees fictives | Lumina et Nox, la même année
 | Lumina | Nox
PIB nominal | 900 milliards d’écus | 3 600 milliards de nox
Population | 20 millions | 30 millions
Le même panier de courses | 1 écu | 6 nox
Taux de change | 1 écu s’échange contre | 12 nox
! Le panier est le même des deux côtés : même pain, même lampe, même visite chez le médecin.
> **PIB** : tout ce qu’un pays produit en un an. **Nominal** : aux prix du moment. **PPA** (parité de pouvoir d’achat) : on convertit avec le prix d’un même panier, pas avec le taux de change des banques.
--- objectif
Calculer le PIB **par tête** des deux côtés, le convertir de deux façons, puis dire ce que ce chiffre **montre** et ce qu’il **oublie**.
--- travail
? qcm meca | Nox produit 3 600 milliards, Lumina 900 milliards. Peut-on dire que Nox est quatre fois plus riche ?
+ Non : les monnaies sont différentes, et il faut aussi diviser par le nombre d’habitants :: C’est ça. On ne compare que des choses mesurées dans la même unité, et par personne.
- Oui : 3 600 est plus grand que 900 :: Ce sont des nox d’un côté et des écus de l’autre. C’est comme comparer des centimètres et des kilomètres.
- Oui, mais seulement si les deux pays ont le même climat :: Le climat n’a rien à voir avec l’unité de mesure.
? num calcul | Calcule le PIB par tête de **Lumina**.
rappel: PIB de Lumina : 900 milliards d’écus | Population de Lumina : 20 millions d’habitants | PIB par tête = PIB ÷ population
rep: ECO.parTete(D.nations.gdpLumina, D.nations.popLumina)
unite: écus par habitant
dec: 0
piege: 45 :: Tu as oublié que les milliards contiennent neuf zéros et les millions six : 900 milliards ÷ 20 millions = 45 **mille**.
indice: 900 milliards ÷ 20 millions.
sol: \(\dfrac{900\,000\,000\,000}{20\,000\,000} = 45\,000\) écus par habitant.
? num calcul | Nox a un PIB par tête de 120 000 nox. Convertis-le en écus avec le **taux de change** (12 nox pour 1 écu).
rappel: **120 000 nox** par habitant : c’est le PIB de Nox (3 600 milliards) divisé par sa population (30 millions) | PIB par tête de Lumina : 45 000 écus (question 2)
rep: ECO.auChange(120000, 12)
unite: écus
dec: 0
piege: 1440000 :: Tu as multiplié. Un écu vaut 12 nox : il y a donc **moins** d’écus que de nox.
sol: \(120\,000 \div 12 = 10\,000\) écus. Avec le taux de change, Lumina semble 4,5 fois plus riche.
? num calcul | Maintenant, convertis ces 120 000 nox en **PPA**, avec le prix du panier : 6 nox à Nox, 1 écu à Lumina.
rappel: **120 000 nox** par habitant : 3 600 milliards de nox ÷ 30 millions d’habitants | PIB par tête de Lumina : 45 000 écus (question 2)
rep: ECO.auChange(120000, ECO.ppa(6, 1))
unite: écus PPA
dec: 0
piege: 10000 :: C’est le résultat avec le taux de change. Ici, on utilise le prix du panier : 6 nox pour ce qui coûte 1 écu.
indice: le même panier coûte 6 nox ou 1 écu. Combien de paniers peut-on acheter avec 120 000 nox ?
sol: \(120\,000 \div 6 = 20\,000\). Un habitant de Nox peut acheter 20 000 paniers. L’écart réel avec Lumina est de 2,25, pas de 4,5.
? qcm modele | Quelle mesure choisir pour comparer les **niveaux de vie** ?
+ Le PIB réel par tête en PPA :: Oui : « réel » enlève la hausse des prix, « par tête » tient compte de la population, « PPA » tient compte des prix locaux.
- Le PIB nominal total :: Il mélange les prix, la taille du pays et la monnaie.
- Le PIB par tête au taux de change :: Il oublie que le même panier coûte moins cher à Nox. Avec 100 écus, on n’achète pas la même chose des deux côtés.
? num calcul | Cette année, le PIB nominal de Nox a augmenté de **6 %**, ses prix de **4 %** et sa population de **1 %**. De combien augmente à peu près le PIB **réel par tête** ?
rep: (D.nations.gNominal - D.nations.gPrice - D.nations.gPop) * 100
unite: % par an
dec: 0
tol: 0.06
piege: 6 :: C’est la hausse nominale : elle contient la hausse des prix.
piege: 2 :: Tu as enlevé les prix, mais pas la population : il y a plus de monde pour partager le gâteau.
piege: 11 :: Tu as additionné. Pour un **quotient**, on soustrait les taux de croissance.
indice: pour une division, on soustrait les taux : \(g_{x/y} \approx g_x - g_y\).
sol: \(6 - 4 - 1 = 1\) % par an. On utilise \(g_{x/y} \approx g_x - g_y\), valable pour de petits taux.
? multi interp | Que **ne voit pas** bien le PIB par tête ? (plusieurs réponses)
+ Comment la richesse est partagée entre les habitants :: une moyenne cache les écarts, comme les deux pains de Nila.
+ L’espérance de vie et l’éducation : c’est pour cela qu’on regarde aussi l’IDH :: l’IDH réunit revenu, santé et éducation.
+ Ce que les gens ressentent : on le mesure avec l’échelle de Cantril, une note que chacun donne à sa vie :: c’est une mesure **subjective** du bonheur.
- La quantité de biens et de services produits en un an :: c’est justement ce que le PIB mesure.
sol: Le PIB par tête est un bon résumé, car il est **fortement corrélé** à l’IDH et au bonheur déclaré. Mais un résumé n’est pas tout le livre.
--- correction
1. Il n’y a pas de modèle ici, mais une **mesure** : le PIB par tête, corrigé des prix.
2. Le panier est identique des deux côtés, les populations sont bien comptées, et les prix sont ceux de la même année.
3. \[ y = \frac{\text{PIB}}{\text{population}} \qquad y^{PPA}_{Nox} = \frac{y_{Nox}}{\text{prix du panier à Nox} / \text{prix du panier à Lumina}} \qquad g_{x/y} \approx g_x - g_y \]
4. Lumina : 900 milliards ÷ 20 millions. Nox : 3 600 milliards ÷ 30 millions, puis ÷ 12 (change) ou ÷ 6 (PPA).
5. - Lumina : **{{ECO.parTete(D.nations.gdpLumina,D.nations.popLumina)|0}} écus** par tête.
- Nox au taux de change : 120 000 ÷ 12 = **{{ECO.auChange(120000,12)|0}} écus**. Écart : 4,5 fois.
- Nox en PPA : 120 000 ÷ 6 = **{{ECO.auChange(120000,6)|0}} écus**. Écart : 2,25 fois.
- Croissance réelle par tête de Nox : 6 − 4 − 1 = **1 %** environ (exactement {{((1.06/1.04/1.01)-1)*100|2}} %).
6. Nox est bien plus pauvre que Lumina, mais **deux fois moins** que ne le dit le taux de change. Le prix d’un panier local compte. Et ce chiffre reste une moyenne : il ne dit pas qui a froid le soir.
7. - Comparer des PIB **totaux** au lieu de PIB **par tête**.
- Comparer deux monnaies sans les convertir.
- Oublier l’inflation : une hausse nominale de 6 % avec des prix à +4 % ne fait que 2 % de réel.
- Prendre une corrélation avec le bonheur pour une preuve que l’argent **fait** le bonheur.
--- scene lieu=archives kaito=kaito sora=-0.4,-2.2 mus=mystere
kaito {smirk} [applaudit]: Tu vois : Lumina est **deux fois** plus riche que Nox, pas quatre fois comme on le lit partout.
sora [hausse]: Pourquoi les journaux disent « quatre fois », alors ?
kaito {serious} [explique]: Parce qu’ils oublient que tout coûte moins cher à Nox. Et puis « quatre fois », ça fait un plus gros titre.
*! kaito va classeur
* kaito cherche
kaito {worried} [cherche]: Tiens, c’est bizarre. Il manque un dossier : « Nox sud, habitations ».
sora [ecoute]: C’est grave ?
kaito {worried} [nuque]: Un dossier ne disparaît pas tout seul. Je vais le chercher. Pendant ce temps, va voir Nila à l’école : elle a une autre question pour toi.
--- suite
+ rel kaito 1
Tu sais maintenant **comparer** deux pays sans te faire piéger : par tête, sans l’inflation, et au prix du panier local.
=== mission 1.2 | Les années de Nila
niveau: 1
diapos: D1 p. 20-24
fiches: 1.2.3 1.2.4 1.2.6
statut: conforme | exacte (règle des 70 : approchée) | 1 | oui
--- aller lieu:ecole | Rejoins Nila à l’École de Nox | L’école est au sud, dans le quartier de Nox.
--- scene lieu=ecole nila=1.6,-4.92,3.14 kaito=maitre sora=0,3.6 mus=douceur
* nila tient craie
* nila absorbe droit
nila {serious} [tableau]: 1 000, plus un pour cent. Plus un pour cent. Plus un pour cent… Maître, je vais y passer la nuit !
kaito {smirk} [croise]: Patience, Nila. Tu vas voir : ce petit calcul explique beaucoup de choses.
*! sora va -1.4,-2.2
* nila remarque 0.35
sora {happy} [salut] >nila: Alors, Nila, c’est quoi ta nouvelle question ?
* nila lache
*! nila va sora
nila {serious} [explique]: Ma grand-mère dit qu’avant, Nox et Lumina se ressemblaient : les mêmes maisons, les mêmes salaires. Alors comment l’un est devenu riche et pas l’autre ?
kaito [precise]: Prenons un exemple simple. Deux pays partent de 1 000. Le premier grandit de 1 % par an, le second de 2 % par an.
nila {smirk} [hausse]: Un pour cent d’écart ? C’est rien du tout !
sora [pense]: Sur une année, oui. Mais sur trente-cinq ans ? Tu auras quel âge, toi, dans trente-cinq ans ?
nila {surprised} [compte]: Quarante-sept ans ! Je serai médecin depuis longtemps.
kaito {tender} [invite]: Alors calculons où en seront les deux pays quand tu auras quarante-sept ans.
--- donnees fictives | Deux économies, un même départ
Revenu initial par habitant | \(y_0\) | 1 000 unités
Croissance de l’économie A | \(G_A\) | 1 % par an
Croissance de l’économie B | \(G_B\) | 2 % par an
Durée | \(t\) | 35 ans
! Les taux restent les mêmes chaque année.
! Aucun choc extérieur ne vient troubler la route.
> Chaque année, la croissance s’applique au revenu **déjà atteint** l’année d’avant. C’est comme une boule de neige qui roule.
--- objectif
Calculer le revenu de A et de B au bout de 35 ans, estimer leur **temps de doublement**, et expliquer la portée de cet écart.
--- travail
? num calcul | D’abord, écris **2 %** sous forme décimale.
rep: 0.02
dec: 2
tol: 0.0001
piege: 2 :: 2, ce serait 200 % ! « Pour cent » veut dire « divisé par 100 ».
piege: 0.2 :: 0,2, c’est 20 %. Il faut deux décimales : 2 ÷ 100.
sol: \(2\,\% = 2 \div 100 = 0{,}02\).
? trou modele | Complète la relation de **croissance composée**.
formule: y_t = [y_0] \times (1 + [g])^{ [t] }
jetons: y_t ; G ; 100 ; g \times t
indice: on part du revenu initial, et on multiplie par (1 + g) une fois par an.
sol: \[ y_t = y_0\,(1+g)^t \] Chaque année multiplie par \((1+g)\). Après \(t\) années, on a multiplié \(t\) fois.
? num calcul | Calcule le revenu de **A** après 35 ans.
rappel: Revenu de départ : \(y_0 = 1\,000\) | Croissance de A : 1 % par an, soit \(g = 0{,}01\) | Formule de la question 2 : \(y_t = y_0\,(1+g)^t\)
rep: ECO.croissance(1000, 0.01, 35)
unite: unités
dec: 0
tol: 0.45
piege: 1350 :: Tu as **additionné** : 35 × 1 % = 35 %. Mais chaque année s’applique au revenu déjà augmenté.
piege: 1416 :: Presque ! 1 416,60 s’arrondit à 1 417, pas à 1 416.
indice: 1000 × 1,01^35 (la calculatrice est en haut).
sol: \(1\,000 \times 1{,}01^{35} = 1\,416{,}60 \approx 1\,417\) unités.
? num calcul | Et le revenu de **B** après 35 ans ?
rappel: Même départ : \(y_0 = 1\,000\) | Croissance de B : 2 % par an, soit \(g = 0{,}02\) (question 1) | \(y_t = y_0\,(1+g)^t\) | Pour comparer, A arrive à 1 417 (question 3)
rep: ECO.croissance(1000, 0.02, 35)
unite: unités
dec: 0
tol: 1.1
piege: 1700 :: \(1\,000 \times (1 + 35 \times 0{,}02) = 1\,700\) : c’est l’erreur classique. On n’additionne pas les taux, on multiplie.
sol: \(1\,000 \times 1{,}02^{35} = 1\,999{,}89 \approx 2\,000\) unités. B a **doublé**.
? qcm meca | Pourquoi l’économie B gagne-t-elle **plus d’unités** la 35e année que la première, avec le même taux de 2 % ?
rappel: B part de 1 000 et arrive à 2 000 après 35 ans (question 4) | Elle grandit de 2 % chaque année
+ Parce que 2 % d’un revenu plus grand, cela fait plus d’unités :: Oui : 2 % de 1 000 font 20, mais 2 % de 1 960 font 39. La boule de neige grossit parce qu’elle est déjà grosse.
- Parce que le taux augmente avec le temps :: Le taux reste à 2 %. C’est la **base** qui grandit.
- Parce que la population augmente :: On raisonne par habitant : la population est déjà prise en compte.
? num calcul | Avec la **règle des 70**, en combien d’années A double-t-elle ?
rappel: Croissance de A : 1 % par an ; celle de B : 2 % | Règle des 70 : temps de doublement ≈ \(70 \div G\), avec \(G\) en %
rep: ECO.regle70(1)
unite: ans
dec: 0
piege: 7000 :: Tu as fait 70 ÷ 0,01. Dans la règle des 70, \(G\) s’écrit en **pourcentage** : 70 ÷ 1.
sol: \(70 \div 1 = 70\) ans pour A, et \(70 \div 2 = 35\) ans pour B. Le calcul exact donne {{ECO.doublement(.01)|2}} et {{ECO.doublement(.02)|2}} ans : la règle est excellente pour les petits taux.
? curseur interp | Bouge les deux taux. Trouve un réglage où B devient **trois fois** plus riche que A après 70 ans.
plot: croissance n=70
param: ga | 0 | 3 | 0.5 | 1 | Croissance de A | %
param: gb | 0 | 4 | 0.5 | 2 | Croissance de B | %
but: ECO.croissance(1,gb/100,70)/ECO.croissance(1,ga/100,70) >= 2.85
repere: ga=1 gb=3
indice: regarde l’encadré « B par rapport à A » sous le graphique. Il suffit de peu.
sol: Avec 1 % et 3 %, l’écart de **deux petits points** suffit à créer un rapport de presque 4 en 70 ans. C’est la force de la croissance composée.
? qcm interp | Nila demande : « Est-ce que doubler prend plus longtemps quand on part de plus haut ? »
+ Non : le temps de doublement ne dépend que du taux, pas du niveau de départ :: Oui. Passer de 1 000 à 2 000 ou de 50 000 à 100 000 prend le même temps, au même taux.
- Oui : plus on est riche, plus c’est long :: Regarde la formule : \(2y_0 = y_0(1+g)^t\). Le \(y_0\) disparaît des deux côtés.
- Oui : les pauvres doublent toujours plus vite :: Certains, oui, mais c’est parce que leur **taux** est plus grand, pas parce que leur départ est plus bas.
--- correction
1. **Croissance composée** à taux annuel constant : les gains d’une année s’ajoutent au revenu déjà atteint l’année précédente.
2. Taux constants (\(g_A = 0{,}01\) et \(g_B = 0{,}02\)), aucun choc extérieur, même revenu initial (\(y_0 = 1\,000\)). La règle des 70 utilise \(\ln(1+g) \approx g\) et \(100\ln 2 \approx 69{,}3\), arrondi à 70. *Complément facultatif : à 1 %, les deux approximations se compensent en partie, d’où 69,66 ans.*
3. \[ y_t = y_0(1+g)^t \qquad t_2 = \frac{\ln 2}{\ln(1+g)} \ \text{(exact)} \qquad t_2 \approx \frac{70}{G} \ \text{(règle des 70, G en \%)} \]
4. - A : \(1\,000 \times (1+0{,}01)^{35}\) et \(70 \div 1\).
- B : \(1\,000 \times (1+0{,}02)^{35}\) et \(70 \div 2\).
5. - A : \(1\,000 \times 1{,}01^{35} = {{ECO.croissance(1000,.01,35)|2}} \approx\) **1 417** unités ; doublement en **70 ans** environ (exact : {{ECO.doublement(.01)|2}} ans).
- B : \(1\,000 \times 1{,}02^{35} = {{ECO.croissance(1000,.02,35)|2}} \approx\) **2 000** unités ; doublement en **35 ans** (exact : {{ECO.doublement(.02)|2}} ans).
6. Un seul point de pourcentage d’écart par an crée près de **583 unités** de différence en une génération : B a un niveau de vie supérieur de 41 % à celui de A. Et il divise par deux le temps nécessaire pour doubler.
7. - Additionner les taux : \(1\,000 \times (1 + 35 \times 0{,}02) = 1\,700\) est faux.
- Confondre 2 % et 0,02, ou utiliser \(70/g\) au lieu de \(70/G\).
- Tronquer 1 416,60 en 1 416 au lieu d’arrondir à 1 417.
- Confondre PIB total et PIB par habitant.
--- scene lieu=ecole nila=eleve1 kaito=maitre sora=-1.4,-2.2 mus=douceur
@ gros nila
nila {serious} [compte]: Donc grand-mère a raison ! On est partis du même endroit. Et un tout petit pour cent de plus, chaque année, a fini par tout changer.
kaito {tender} [oui]: Exactement. Un petit écart de croissance, pendant longtemps, donne un écart énorme.
* nila debout
*! nila va sora
nila {worried} [hausse]: Mais pourquoi Nox n’a pas eu ce petit pour cent en plus ?
sora {surprised} [nuque]: Je… je ne sais pas encore.
nila {smirk} [croise]: Tu es la première grande personne qui me dit « je ne sais pas ».
@ duo sora nila
sora {tender}: Tu veux qu’on cherche ensemble ?
nila {happy} [poing]: Oui ! J’ai déjà mis mes chaussures.
kaito [montre_cote] >sora: Allez au Musée des Nations, sur la grande place. Le docteur Arven étudie pourquoi certains pays s’enrichissent et d’autres non.
--- suite
+ rel nila 1
+ eco lumina gN=0.01
Tu sais désormais que de **petites différences de taux** font de **grandes différences de niveau**. La question suivante vient toute seule : pourquoi certaines régions grandissent-elles plus vite ?
=== mission 1.3 | Le musée des nations
niveau: 1
diapos: D1 p. 4-7, 20-24 et 26-34
fiches: 1.2.4 1.2.5 1.3 1.3.1 1.3.2 1.3.3 1.3.4 1.3.5 1.1.2 1.1.3
statut: conforme | approchée (petits taux) | 1 | oui
--- aller lieu:musee | Entre au Musée des Nations | Il donne sur la grande place de Lumina.
--- scene lieu=musee arven=frise nila=visite2 sora=0,5 mus=chiffres
* arven absorbe haut
* arven montre_haut
arven {angry} [hanches] >loin: Non, non et non ! Ce graphique est illisible. Le début est tout écrasé, et la fin sort du mur !
*! sora va -1.2,3.4
sora [salut]: Docteur Arven ? Maître Kaito nous envoie. On cherche pourquoi certains pays deviennent riches et pas d’autres.
* arven remarque
arven {happy} [serre_main]: Dario Arven, enchanté ! C’est justement ma question à moi aussi.
nila {happy} [montre]: Alors on peut vous aider ?
arven {smirk} [invite]: Avec plaisir. Ce musée montre la richesse des pays depuis deux siècles. Mais pour bien la dessiner, il faut choisir la bonne **échelle**.
*! arven va visite
arven {serious} [explique+montre_haut] >tous: Regardez : passer de 1 000 à 2 000 paraît minuscule sur ce graphique. Passer de 50 000 à 100 000 paraît énorme. Pourtant, dans les deux cas, la richesse a **doublé**.
sora {surprised} [pense]: Il faudrait un graphique où doubler prend toujours la même place ?
arven {happy} [precise]: Exactement ! Ça s’appelle une échelle **logarithmique**. On va s’en servir.
--- donnees historiques et schémas stylisés | Les salles du musée
Salle 1 | Les pays les plus pauvres ont un revenu par tête d’environ **1 %** de celui des plus riches.
Salle 2 | L’**Inde** : une croissance longtemps lente, puis nettement plus rapide.
Salle 3 | L’**Argentine** : parmi les pays les plus riches à la fin du 19e siècle, plus aujourd’hui.
Salle 4 | La **date du décollage** explique plus de 95 % des écarts de revenu actuels (Cervelatti et al., 2025).
Salle 5 | Quand le **commerce** mondial grandit, le PIB par tête grandit aussi.
! Attention à la notation : dans le cours, **log** veut dire **ln**, le logarithme népérien (touche « ln » de ta calculatrice).
plot: musee log=1
--- objectif
Lire une courbe en **échelle logarithmique**, calculer un taux de croissance moyen, et reconnaître les **cinq faits stylisés** de la croissance.
--- travail
? qcm meca | Sur ce graphique en échelle log, que représente la **pente** d’une courbe ?
plot: musee log=1
+ Le taux de croissance :: Oui. Une droite veut dire « taux constant ». Plus la pente est raide, plus la croissance est rapide.
- Le niveau de richesse :: Le niveau, c’est la **hauteur**. La pente dit à quelle vitesse on monte.
- La population :: Elle n’apparaît pas sur ce graphique.
? num calcul | Un pays passe de 1 000 à 2 208 en 40 ans. Quel est son taux de croissance annuel moyen, avec la formule \(\dfrac{\ln y_t - \ln y_0}{t}\) ?
rep: ECO.tauxLog(1000, 2208, 40) * 100
unite: % par an
dec: 1
tol: 0.06
piege: 3 :: Tu as divisé la hausse totale (120,8 %) par 40. On oublie alors que la croissance s’applique sur elle-même.
piege: Math.log10(2.208)/40*100 :: Tu as utilisé la touche « log » en base 10. Dans le cours, log veut dire **ln**.
indice: (ln(2208) − ln(1000)) ÷ 40. Puis multiplie par 100 pour lire des %.
sol: \(\dfrac{\ln 2\,208 - \ln 1\,000}{40} = \dfrac{0{,}792}{40} \approx 0{,}0198\), soit environ **2 % par an**.
? qcm calcul | Pourquoi faut-il utiliser **ln** et pas la touche « log » de la calculatrice quand le logarithme est **seul** ?
+ Parce que \(\ln(1{,}02) \approx 0{,}0198\), tout près de 2 %, alors que \(\log_{10}(1{,}02) \approx 0{,}0086\) :: C’est le piège du chapitre. En revanche, dans un **rapport** de logarithmes, comme \(\ln 2 / \ln 1{,}02\), la base ne change rien.
- Parce que « log » n’existe pas pour les petits nombres :: Il existe très bien, mais il ne donne pas le taux de croissance.
- Cela ne change jamais rien :: Cela ne change rien dans un **rapport** de logarithmes. Mais tout seul, oui : 0,0086 n’est pas 0,02.
? tri modele | Relie chaque salle au **fait stylisé** qu’elle illustre.
cat: n=Niveaux très différents | c=Croissances différentes | t=Croissance qui change dans le temps | r=Classement qui bouge | x=Croissance et commerce liés
o n | Le pays le plus pauvre gagne 1 % du revenu du plus riche. :: Fait 1 : les **niveaux** de revenu varient énormément.
o c | Sur soixante ans, un pays croît de 6 % par an, un autre de 0,5 %. :: Fait 2 : les **taux** varient aussi d’un pays à l’autre.
o t | L’Inde stagne longtemps, puis accélère. :: Fait 3 : le taux d’un même pays **n’est pas constant**. La pauvreté n’est pas une condamnation.
o r | L’Argentine était l’un des pays les plus riches vers 1900. :: Fait 4 : la **position relative** n’est pas gravée dans le marbre.
o x | Quand les échanges mondiaux augmentent, le PIB par tête aussi. :: Fait 5 : les deux avancent ensemble. Ce lien ne dit pas encore qui cause quoi.
? curseur interp | Regarde ces trois pays imaginaires avec les deux règles. Mets l’échelle qui montre le mieux que la croissance du premier est **régulière**.
plot: musee log=0
param: log | 0 | 1 | 1 | 0 | Échelle (0 : ordinaire, 1 : logarithmique) |
but: log === 1
repere: log=1
sol: En échelle log, la croissance régulière devient une **droite**. Le « miracle » se voit à la pente qui se redresse, le « désastre » à la pente qui devient plate.
? qcm interp | Plus de 95 % des écarts actuels viennent de la **date** du décollage. Pourquoi une date compte-t-elle autant ?
+ Parce que la croissance est exponentielle : partir plus tôt, c’est cumuler pendant plus longtemps :: Voilà. Deux coureurs à la même vitesse : celui qui est parti cent ans plus tôt est très loin devant.
- Parce que les pays partis tôt interdisent aux autres de partir :: Rien dans ce fait ne le dit. Il parle de temps cumulé, pas d’interdiction.
- Parce que les pays riches ont toujours eu un taux plus élevé :: Après le décollage, les taux se ressemblent souvent. C’est l’avance qui fait l’écart.
--- correction
1. On lit des **données** avec un outil : l’échelle logarithmique. Le modèle derrière est toujours la croissance composée.
2. Taux moyen constant sur la période, et petits taux pour pouvoir écrire \(\ln(1+g) \approx g\).
3. \[ g_t \equiv \frac{y_{t+1}-y_t}{y_t} \approx \frac{\Delta \ln y_t}{\Delta t} \qquad \frac{\ln y_t - \ln y_0}{t} = \ln(1+g) \approx g \]
Dans les diapositives, « log » désigne le logarithme népérien \(\ln\).
4. \(\dfrac{\ln 2\,208 - \ln 1\,000}{40}\)
5. \(\ln 2\,208 = 7{,}700\) et \(\ln 1\,000 = 6{,}908\). La différence vaut 0,792. Divisée par 40, elle donne **{{ECO.tauxLog(1000,2208,40)*100|2}} %** par an. Vérification : \(1\,000 \times 1{,}02^{40} = {{ECO.croissance(1000,.02,40)|0}}\).
6. Les **cinq faits stylisés** : (1) les niveaux de revenu sont très différents ; (2) les taux de croissance aussi ; (3) un même pays peut changer de rythme, comme l’Inde ; (4) le classement mondial bouge, comme pour l’Argentine ; (5) croissance et commerce international avancent ensemble. Et la date du décollage explique l’essentiel des écarts d’aujourd’hui.
7. - Utiliser « log » en base 10 quand le logarithme est seul.
- Croire qu’une courbe plate en haut d’un graphique ordinaire veut dire « croissance finie ».
- Transformer le fait 5 en preuve : deux choses qui montent ensemble ne prouvent pas que l’une cause l’autre.
--- scene lieu=musee arven=visite nila=-0.6,3 sora=0.8,3.6 mus=debat
* arven montre_haut
nila {surprised} [montre_haut]: L’Argentine était presque la plus riche, au début… et après, les autres l’ont dépassée.
arven {serious} [oui]: Oui. Un pays pauvre peut rattraper les autres, et un pays riche peut se faire dépasser. Rien n’est décidé d’avance.
sora [pense]: Alors il y a forcément des raisons. Il faut les trouver.
arven {worried} [croise] >tous: Attention, tout le monde croit connaître la raison ! Ce matin, un conseiller m’a dit : « Nox est pauvre parce qu’il y fait trop chaud. » Hier, un autre disait que c’était la faute des habitants.
nila {angry} [poing]: La faute des habitants ?!
arven {determined} [invite] >tous: Rejoignez-moi à l’Institut. Je vais vous montrer la différence entre une vraie **cause** et une simple **coïncidence**.
--- suite
+ rel arven 1
Tu sais lire une histoire de deux siècles sur un seul mur. Et tu sais que rien n’est écrit d’avance.
=== mission 1.4 | Le problème des causes
niveau: 1
diapos: D1 p. 36-43 et 45
fiches: 1.4 1.4.1 1.4.2 1.5
statut: conforme | exacte | 1 | sans calcul
--- aller lieu:institut | Rejoins le Dr Arven à l’Institut du développement | Grand bâtiment de verre, au nord de la place.
--- scene lieu=institut arven=poste nila=x2 sora=0,4.6 mus=etude2
* arven tient dossier
*! sora va -1,-2.4
arven {serious} [compte] >tous: Regardez ce mur. À gauche, les causes **proches** : ce qui fait directement monter la production. Les machines, les études, les techniques.
* nila va x1
nila [montre]: Et à droite ?
arven [explique]: Les causes **profondes** : pourquoi certains pays ont pu acheter ces machines et ouvrir ces écoles, et pas d’autres. La chance, la géographie, les institutions, la culture.
sora [pense]: Donc la cause proche, c’est le **comment**. Et la cause profonde, c’est le **pourquoi**.
arven {happy} [precise]: C’est très bien dit ! Je te vole la phrase.
* arven va sora
arven {worried} [nuque]: Ce soir, le conseil de la ville attend ma note : une seule phrase pour expliquer pourquoi Nox est pauvre. Si je me trompe, ils prendront de mauvaises décisions pendant vingt ans.
nila {determined} [hanches]: Alors on va leur écrire une phrase juste.
--- donnees fictives | Le dossier du Dr Arven sur Nox
Observation 1 | Les pays aux institutions solides sont en moyenne plus riches.
Observation 2 | Les pays où l’on fait confiance aux inconnus sont en moyenne plus riches.
Observation 3 | À Nox, on ouvre moins d’ateliers, on étudie moins longtemps, et les machines sont anciennes.
Observation 4 | Il y a trente ans, un conflit a détruit la moitié du port de Nox.
! La production dépend des machines, des compétences et des techniques : \(Y_t = F(A_t, K_t, H_t)\).
> **Corrélation** : deux choses varient ensemble. **Causalité** : l’une produit l’autre. Quand les parapluies sortent, il pleut. Mais ouvrir un parapluie n’a jamais fait pleuvoir.
--- objectif
Classer les causes, repérer ce qu’une corrélation **ne prouve pas**, et choisir la phrase honnête à envoyer au conseil.
--- travail
? tri meca | Cause **proximale** ou cause **fondamentale** ?
cat: p=🔧 Proximale | f=🌱 Fondamentale
o p | De nouvelles machines dans les ateliers (\(\Delta K\)) :: C’est l’accumulation de capital physique. On la mesure directement.
o p | Des habitants mieux formés (\(\Delta H\)) :: C’est l’accumulation de capital humain.
o p | Des techniques plus efficaces (\(\Delta A\)) :: Ce sont les gains de productivité.
o f | Des lois qui protègent ce que tu as construit :: Ce sont les **institutions** : elles donnent envie, ou non, d’investir.
o f | Un port naturel et des terres fertiles :: C’est la **géographie**.
o f | Une guerre, une découverte, un accident de l’histoire :: C’est la **chance**, ou la malchance.
o f | L’habitude de faire confiance aux inconnus :: C’est la **culture**.
? qcm modele | Les pays riches ont de bonnes institutions. Quelqu’un répond : « peut-être que c’est la richesse qui permet de payer de bonnes institutions ». De quel problème parle-t-il ?
+ La causalité inverse :: Oui. La flèche pourrait aller dans l’autre sens, ou dans les deux sens à la fois.
- Un facteur confondant :: Un facteur confondant est une **troisième** chose qui agit sur les deux. Ici, on inverse simplement la flèche.
- Une erreur de calcul :: Les chiffres peuvent être parfaits, et l’interprétation fausse.
? qcm modele | Confiance et richesse montent ensemble. Mais les pays très scolarisés ont **à la fois** plus de confiance et plus de richesse. L’école joue alors le rôle de…
+ … facteur confondant :: Exact : une troisième variable agit sur les deux et peut fabriquer la corrélation à elle seule.
- … causalité inverse :: Il ne s’agit pas de retourner la flèche, mais d’ajouter un troisième personnage.
- … preuve que la confiance rend riche :: Au contraire : cela rend la preuve plus difficile.
? num calcul | Un habitant de Nox produit 60 quand un habitant de Lumina produit 100. Le Dr Arven attribue 18 points de cet écart aux machines et 12 à la formation. Combien de points reste-t-il pour la **technique** \(A\) ?
rep: 100 - 60 - 18 - 12
unite: points
dec: 0
piege: 30 :: 30, c’est ce que les machines et la formation expliquent ensemble. On cherche ce qui **reste**.
piege: 40 :: 40, c’est l’écart total. Retire maintenant les deux causes déjà mesurées.
sol: L’écart total vaut \(100 - 60 = 40\) points. Il en reste \(40 - 18 - 12 = 10\) pour la productivité. On mesure les causes proches comme on fait les comptes : une ligne après l’autre.
? multi interp | Quelles phrases le Dr Arven peut-il écrire **honnêtement** ? (plusieurs réponses)
+ « Nox a moins de machines et de formation : voilà les causes proches de son retard. » :: c’est mesurable, et l’observation 3 le montre.
+ « Les institutions sont liées à la richesse, mais ce lien seul ne prouve pas la cause. » :: c’est exactement la prudence demandée par le cours.
- « Nox est pauvre parce que ses habitants se méfient des autres. » :: c’est une corrélation déguisée en cause.
- « La géographie décide de tout, il n’y a rien à faire. » :: aucune donnée du dossier ne le dit, et l’Inde ou l’Argentine montrent que les trajectoires changent.
? ordre meca | Remets dans l’ordre l’histoire des théories de la croissance.
# Malthus et Ricardo : la population et les rendements décroissants :: 19e siècle.
# Solow : les machines, et un progrès technique tombé du ciel :: années 1950.
# Les théories de la croissance endogène : le progrès technique s’explique enfin :: à partir des années 1980, avec Romer et Lucas.
indice: d’abord la terre, puis les machines, puis les idées.
? choix avis | Le conseil veut une seule recommandation pour Nox. Laquelle défends-tu ? (Aucune n’est « la bonne ».)
* Financer l’école et la formation | choix nox=ecole | rel nila 1 :: Nila serre les poings de joie. C’est un pari lent : il faut une génération pour le voir sur le cadran de Pierre.
* Reconstruire le port et les ateliers | choix nox=port :: Arven note. On agit sur le capital physique : l’effet se voit plus tôt, mais il ne suffit pas si personne n’est formé.
* Réformer les règles : cadastre, tribunaux, registres publics | choix nox=regles | rel kaito 1 :: Kaito approuverait. On touche à une cause profonde. C’est lent, et difficile à mesurer.
--- correction
1. Le cadre est celui d’**Acemoglu (2009)** : causes proximales et causes fondamentales, autour de la fonction de production.
2. La production dépend de la technique \(A_t\), du capital physique \(K_t\) et du capital humain \(H_t\). Les observations du dossier sont des **corrélations** entre pays.
3. \[ Y_t = F(A_t, K_t, H_t) \]
Causes proximales : \(\Delta K_t\), \(\Delta H_t\), \(\Delta A_t\). Causes fondamentales : chance, géographie, institutions, culture.
4. On range chaque élément du dossier de Nox : ateliers et machines dans \(K\), formation dans \(H\), techniques dans \(A\). Le port détruit par la guerre : la malchance. Les lois et la confiance : institutions et culture.
5. Pas de calcul, mais un **test en trois questions** devant toute corrélation : la flèche peut-elle aller dans l’autre sens ? Une troisième chose agit-elle sur les deux ? Peut-on isoler l’effet ? C’est ce qu’on appelle un problème d’**identification**.
6. Le cours insiste sur les causes proximales parce qu’elles sont plus **faciles à mesurer**. Les causes fondamentales comptent peut-être davantage, mais elles sont plus difficiles à prouver. Un bon chercheur dit les deux.
7. - Dire « corrélation, donc cause ».
- Oublier la causalité **inverse** et les facteurs **confondants**.
- Croire que « fondamental » veut dire « prouvé ».
- Écrire « Solow (1950) » : la diapositive simplifie, son article fondateur date de 1956.
--- scene lieu=institut arven=poste nila=x1 sora=-1,-2.4 kaito=0,6 cache=kaito jour=20.5 mus=mystere
arven {happy} [note] >tous: Voilà : « Nous savons **comment** Nox a pris du retard. Nous ne sommes pas encore sûrs du **pourquoi**. » C’est honnête, et ça ne va plaire à personne.
nila {happy} [applaudit]: Au moins, c’est vrai !
# son door
*! kaito entre centre vite
@ gros kaito
kaito {worried} [front] >tous: J’ai retrouvé le dossier manquant, celui de Nox sud. Il n’était pas perdu : quelqu’un l’a **changé de place**.
* sora va kaito
sora {serious}: Comment ça ?
* kaito tient dossier
kaito {serious} [dossier_]: Il y a trois ans, trois rues ont été rayées des habitations. Quarante mille personnes ne sont plus comptées dans la population.
* nila va kaito
nila {angry} [poing]: Mais… c’est ma rue !
@ gros nila
nila {sad} [coeur]: Et pourtant, j’existe !
arven {angry} [compte] >tous: C’est très malin. Si on divise la richesse par moins d’habitants, chacun **paraît** plus riche. Sur le papier, Nox va mieux. En vrai, rien n’a changé.
sora [cherche] >kaito: Qui a signé cette décision ?
kaito {worried} [dossier_]: Personne. Il y a seulement ce dessin, en bas de la page : un cercle qui n’est pas tout à fait fermé.
# medaillon tremble
+ indice arch
@ gros sora
sora {serious} [medaillon_]: Une erreur, ou quelqu’un l’a fait exprès ? Je ne sais pas. Je le note dans mon carnet.
? Que dis-tu à Nila avant de partir ?
- « Ta rue existe. Je l’écris moi-même sur ma carte. » | rel nila 2 | flag rue_nila
  * sora note
  nila {tender} [coeur]: Écris-le en grand.
  sora {tender}: En très grand.
- « Continue l’école. Même à la bougie. » | rel nila 1
  nila {smirk} [hanches]: D’accord. Mais il me faudrait une vraie lampe.
  arven {tender}: Il y en a une dans mon bureau. Elle est à toi.
- « Je reviendrai te dire ce que j’ai trouvé. » | rel nila 1 | flag promesse_nila
  nila {serious} >sora: Les gens disent toujours ça.
  sora {determined} [precise]: Alors compte les jours. Tu es forte en calcul, maintenant.
.
kaito {serious} [main_epaule]: Moi, j’ouvre toutes les archives au public. Comme ça, plus personne ne pourra effacer une rue en cachette.
arven [salue_bas] >sora: Et moi, je publie ma note.
--- suite
+ rel kaito 1
+ rel arven 1
Maître Kaito rend publiques les archives brutes. Le Dr Arven publie une note qui distingue **corrélation** et **causalité**.
Le médaillon clignote déjà ailleurs. À l’est, une vallée ne grandit jamais.
=== scene fin at=4,55,0 nila=0,0.4 sora=0.4,-1.2 jour=19.6 mus=douceur
@ large
nila [montre_haut]: Regarde. À vingt heures, toutes les lumières s’éteignent à Nox. Au moins, on voit bien les étoiles.
~ 1.6
# son tic
sora {tender} [regarde_montre]: Mon train part dans dix minutes.
nila {worried} [nuque]: Tu vas où ?
sora [medaillon_]: Dans une vallée qui s’appelle Cendréblé. D’après le médaillon, rien n’y a changé depuis des siècles.
nila {smirk} [salut]: Alors demande-leur pourquoi. Et si on te répond « c’est comme ça »…
sora {smirk}: … je demanderai à quelqu’un d’autre !
*! sora va -6,-9
@ large
~ 1.4
`);
