/* Chapitre 3 : Forgédon et Académia, le prix de demain */
window.MV.POINTS.forge = { ruines: [-24, -34, 0.6], place: [2, 6, 0], quai: [4, 38, 3.1] };
window.MV.chapitre(3, {
  id: 'forge', nom: 'Forgédon et Académia', sous: 'Le prix de demain', acte: 'I', couleur: '#b4553b',
  desc: 'Une ville de briques, à moitié détruite, à moitié reconstruite. Au sud, l’archipel universitaire d’Académia allume ses lampes à cinq heures du matin.',
  horizon: 'La convergence de Solow : jusqu’à 25 ans, puis le sentier de croissance équilibrée.',
  eco: { k: 2.56, s: 0.2, t: 0 },
  indic: (p, E) => { const d = Object.assign({}, E.D.solow, { saving: p.s }), S = E.solow; return [
    { t: 'Capital par travailleur efficace \\(\\tilde k\\)', v: p.k, f: MV.fr(p.k, 2), h: 'pierre', d: 'Les machines et les bâtiments, rapportés au travail et à la technique. Avant la guerre, il valait 4.' },
    { t: 'Cible de long terme \\(\\tilde k^*\\)', v: S.kStar(d), f: MV.fr(S.kStar(d), 1), h: 'pierre', d: 'L’état stationnaire : là où l’investissement remplace exactement ce qui s’use.' },
    { t: 'Taux d’épargne \\(s\\)', v: p.s, f: MV.pct(p.s, 0), h: 'pierre', d: 'La part de la production que l’on met de côté pour investir.' },
    { t: 'Croissance du PIB par tête', v: S.gy(d, p.k), f: MV.pct(S.gy(d, p.k)), h: 'pierre', d: 'Le progrès technique, plus l’effet de rattrapage du capital.' },
    { t: 'Consommation \\(\\tilde c\\)', v: (1 - p.s) * S.f(d, p.k), f: MV.fr((1 - p.s) * S.f(d, p.k), 2), h: 'pierre', d: 'Ce qui reste pour vivre une fois l’épargne retirée.' }]; },
  plot: p => ['solow', { s: p.s, k: p.k }]
}, String.raw`
=== indice contrat | Un prêteur sans visage | inst zero
Un fonds sans nom propose de payer la moitié de la reconstruction de Forgédon. Le taux est très bas. Mais il y a une condition, page 41 : toutes les **statistiques de la région** (production, épargne, emplois, santé) appartiendraient au prêteur et resteraient **secrètes**.
Une offre peut être généreuse et intéressée à la fois. Le tampon du contrat représente un cercle ouvert.
=== mission 3.1 | Reconstruire Forgédon
niveau: 1
diapos: D3 p. 4-20 et 26-27
fiches: 3.1 3.1.1 3.1.2 3.1.3 3.1.4 3.1.5 3.1.6 3.1.7 3.1.8 3.1.9 3.1.10 3.1.11 3.1.17
statut: conforme | approchée (n × g ≈ 0) | 1 | oui
--- aller ville:forge | Rejoins Forgédon | Prends le monorail. Tomas y est arrivé avant toi.
--- scene at=-24,-34,0.6 maren=0,0.4 tomas=1.8,1 sora=0,-3.8 mus=ruines
* maren tient pelle
* tomas porte
@ large
~ 1.6
tomas {happy} [appelle]: {nom} ! Par ici ! Attention à la poutre !
*! sora va maren
* maren lache
sora {happy} [salut] >tomas: Tomas ! Tu as déjà trouvé du travail ?
tomas {happy} [rit]: Je suis arrivé ce matin, et on m’a tout de suite donné une pelle. Ici, on reconstruit la ville : la guerre a presque tout détruit.
maren {serious} [serre_main] >sora: Bonjour, je suis Maren. C’est moi qui dirige la reconstruction. Avant la guerre, je travaillais à l’usine.
sora {serious} [montre_cote]: Combien avez-vous perdu ?
maren {tired} [visage]: Trente-six pour cent des machines et des bâtiments, en onze jours. Il avait fallu quarante ans pour les construire.
~ 0.6
@ gros maren
maren {determined} [hanches]: Mais les habitants sont toujours là. Ils savent souder, compter, réparer. Ça, les bombes ne l’ont pas détruit.
sora [pense]: Donc vous avez perdu vos **machines**, mais pas votre **savoir-faire**. Ce n’est pas du tout comme un pays pauvre.
maren {smirk} [croise]: C’est exactement ce que je pense. Venez à la Maison de la Reconstruction : je dois convaincre le conseil de la ville.
--- aller lieu:plan | Entre à la Maison de la Reconstruction | Au centre de Forgédon, sur la grande avenue.
--- scene lieu=plan maren=poste leo=siege2 sora=0,3.4 mus=science
*! sora va -1,-0.8
maren {serious} [montre] >sora: Le conseil me pose toujours la même question : « Est-ce que la ville redeviendra comme avant ? Et dans combien de temps ? »
leo {smirk} [hausse] >sora: Et maman répond toujours : « Travaillez, on verra bien. »
maren {smirk} [precise] >sora: C’est mon fils, Léo. Il a dix-neuf ans, et il veut de vraies réponses.
leo {serious} >sora: J’aimerais juste savoir si tout ce travail sert à quelque chose.
sora {happy} [explique]: Il existe un modèle qui répond exactement à ta question : le modèle de **Solow**. Il est très simplifié, mais il est très utile.
leo {smirk} [croise]: S’il est trop simplifié, pourquoi on lui ferait confiance ?
@ gros sora
sora {smirk} [oui]: Pense à un plan de métro. Il est faux : les vraies distances ne sont pas les bonnes. Et pourtant, il t’aide à trouver ton chemin. Un modèle, c’est pareil.
--- donnees fictives, avec des repères historiques | Forgédon avant et après la guerre
Part du capital | \(\alpha\) | 0,5
Taux d’épargne | \(s\) | 20 %
Croissance de la population | \(n\) | 1 %
Progrès technique | \(g\) | 2 %
Usure des machines | \(\delta\) | 7 %
Destruction | | 36 % du capital
Repères historiques, 1945 | Allemagne ≈ 25 %, Japon ≈ 30 % | du capital détruit
! Un seul bien, pas d’échanges avec l’étranger : l’épargne devient l’investissement (\(I = S\)).
! L’épargne, la démographie et le progrès technique sont donnés d’avance (**exogènes**).
! Le rendement du capital est **décroissant** : la première machine aide beaucoup, la centième un peu.
> On divise tout par \(A_tL_t\) : on obtient des grandeurs « par travailleur efficace », avec un tilde. C’est comme retirer le tapis roulant pour voir si le coureur avance vraiment.
--- objectif
Comprendre la démarche du modèle de **Solow**, trouver l’état stationnaire de Forgédon, puis calculer la vitesse de son **rattrapage** après la destruction.
--- travail
? ordre modele | Remets dans l’ordre la démarche **hypothético-déductive**.
# Observer des régularités dans les données
# Construire un modèle volontairement simple
# En tirer des prédictions
# Comparer ces prédictions aux données
# Garder le modèle, le corriger ou l’abandonner
indice: on regarde le monde, on imagine, on déduit, on vérifie.
? tri modele | Est-ce une **hypothèse** du modèle de Solow ?
cat: o=✅ Oui | n=❌ Non
o o | Une part fixe \(s\) de la production est épargnée. :: Les consommateurs sont « automatiques » : ils ne calculent pas.
o n | Les entreprises font de la recherche pour créer de nouvelles idées. :: La technique est **exogène** : elle tombe du ciel. La recherche arrivera à Idéon, avec Romer.
o o | Le rendement du capital est décroissant. :: C’est le point crucial : c’est lui qui fait apparaître un état stationnaire.
o n | Le pays emprunte à l’étranger pour investir. :: L’économie est fermée : \(I = S\).
? num calcul | À Forgédon, la production vaut 200 et les salaires versés 100. Quelle est la part du **travail** dans le revenu, \(1 - \alpha = \dfrac{wL}{PY}\) ?
rep: 0.5
dec: 1
piege: 2 :: Tu as divisé dans l’autre sens : une part est toujours comprise entre 0 et 1.
sol: \(100 \div 200 = 0{,}5\). L’autre moitié rémunère le capital : \(\alpha = \dfrac{r^kK}{PY} = 0{,}5\). Dans les données américaines du 20e siècle, trois choses sont à peu près **constantes** : ces parts, le rendement du capital, et le taux de croissance du PIB par tête.
? num calcul | Calcule l’**état stationnaire** : \(\tilde k^* = \left(\dfrac{s}{n+g+\delta}\right)^{\frac{1}{1-\alpha}}\)
rappel: \(s = 20\,\%\) : l’épargne | \(n = 1\,\%\), \(g = 2\,\%\), \(\delta = 7\,\%\) : population, progrès technique, usure. Ensemble : 0,10 | \(\alpha = 0{,}5\) (question 3)
rep: ECO.solow.kStar(D.solow)
dec: 1
piege: 2 :: Tu as trouvé 0,2 ÷ 0,1 = 2. Il reste l’exposant : 1 ÷ (1 − 0,5) = 2.
indice: 0,20 ÷ 0,10, puis au carré.
sol: \(\left(\dfrac{0{,}20}{0{,}10}\right)^2 = 2^2 = 4\). C’est le niveau d’avant-guerre. Et \(\tilde y^* = \sqrt 4 = 2\).
? qcm meca | Après la guerre, \(\tilde k = 2{,}56\). Que se passe-t-il ? Essaie sur le graphique.
rappel: Avant la guerre : \(\tilde k^* = 4\), l’état stationnaire (question 4) | La guerre a détruit 36 % du capital : \(4 \times 0{,}64 = 2{,}56\)
plot: solow s=0.2 k=2.56
+ L’investissement dépasse l’usure : le capital se reconstitue vers 4 @ k=3.6 :: Oui. À gauche de \(\tilde k^*\), la courbe verte est au-dessus de la rouge : on construit plus vite que ça ne s’use.
- L’usure dépasse l’investissement : la ville continue de s’effondrer @ k=1.6 :: Regarde les deux courbes à 2,56 : l’investissement vaut 0,32 et l’usure 0,256.
- Forgédon reste bloquée à 2,56 @ k=2.56 :: Ce serait un état stationnaire, mais il n’y en a qu’un, à 4.
? num calcul | Le capital par travailleur efficace croît alors de **2,43 %** par an. Quel est le taux de croissance du PIB **par tête**, \(g_y = g + \alpha\, g_{\tilde k}\) ?
rappel: \(g = 2\,\%\) : le progrès technique | \(\alpha = 0{,}5\) : la part du capital | \(\tilde k\) remonte de 2,56 vers 4 (question 5)
rep: ECO.solow.gy(D.solow, 2.56) * 100
unite: % par an
dec: 2
tol: 0.02
piege: 4.43 :: Tu as oublié de multiplier \(g_{\tilde k}\) par \(\alpha = 0{,}5\).
piege: 2 :: 2 %, c’est la croissance **normale**. Il faut y ajouter le rattrapage.
sol: \(2 + 0{,}5 \times 2{,}43 \approx 3{,}21\) % par an. Forgédon grandit plus vite **parce qu’elle a été détruite**.
? qcm interp | Après 1945, l’Allemagne et le Japon ont grandi beaucoup plus vite que le Royaume-Uni. Que dit le modèle ?
+ Ils étaient loin sous leur état stationnaire : c’est un rattrapage, donc c’est temporaire :: Exactement. En s’approchant de \(\tilde k^*\), la croissance revient doucement vers \(g\).
- La guerre est bonne pour l’économie :: Non. Ils ont d’abord tout perdu. Une croissance rapide après une chute n’efface pas la chute.
- Leur progrès technique était deux fois plus rapide :: Le modèle n’en a pas besoin : le manque de capital suffit à expliquer l’accélération.
--- correction
1. **Modèle de Solow** (1956) avec progrès technique, puis étude d’une **perturbation** : une destruction de capital.
2. Un seul bien, économie fermée (\(I = S\)), concurrence parfaite, \(s\), \(n\), \(g\) et \(\delta\) constants et exogènes, rendement du capital décroissant. L’approximation \(n \times g \approx 0\) est utilisée dans \(n + g + \delta\).
3. \[ Y_t = K_t^{\alpha}(A_tL_t)^{1-\alpha} \qquad K_{t+1} = (1-\delta)K_t + sY_t \]
\[ \tilde k_{t+1} - \tilde k_t = \frac{s\tilde k_t^{\alpha} - (n+g+\delta)\tilde k_t}{(1+n)(1+g)} \qquad \tilde k^* = \left(\frac{s}{n+g+\delta}\right)^{\frac{1}{1-\alpha}} \qquad g_y = g + \alpha\, g_{\tilde k} \]
4. \(\tilde k^* = (0{,}20/0{,}10)^2\) ; \(\tilde k_0 = 0{,}64 \times 4\) ; \(\Delta\tilde k = \dfrac{0{,}2\sqrt{2{,}56} - 0{,}10 \times 2{,}56}{1{,}01 \times 1{,}02}\)
5. - \(\tilde k^* =\) **{{ECO.solow.kStar(D.solow)|0}}**, \(\tilde y^* =\) **{{ECO.solow.yStar(D.solow)|0}}**, \(\tilde c^* = 0{,}8 \times 2 =\) **{{ECO.solow.cStar(D.solow)|1}}**.
- Après la guerre : \(\tilde k_0 = 2{,}56\). Investissement \(0{,}2 \times 1{,}6 = 0{,}32\), usure \(0{,}256\).
- \(\Delta\tilde k = 0{,}064 / 1{,}0302 =\) **{{ECO.solow.dk(D.solow,2.56)|4}}**, donc \(g_{\tilde k} =\) **{{ECO.solow.gk(D.solow,2.56)*100|2}} %** et \(g_y =\) **{{ECO.solow.gy(D.solow,2.56)*100|2}} %**.
6. Oui, Léo, cela « reviendra comme avant ». Tant que les compétences, l’épargne et la technique sont là, l’état stationnaire **n’a pas bougé**. La croissance est plus forte au début, puis elle revient vers 2 %, la vitesse du progrès technique. Sur ce **sentier de croissance équilibrée** (SCE), production, capital et consommation par tête grandissent tous à la vitesse \(g\).
7. - Confondre \(\tilde k\) (par travailleur **efficace**, constant à l’état stationnaire) et \(k\) (par tête, qui continue de grandir à la vitesse \(g\)).
- Oublier l’exposant \(1/(1-\alpha)\).
- Conclure que la destruction est une bonne politique.
--- scene lieu=plan maren=poste leo=siege2 sora=-1,-0.8 tomas=x1 mus=chantier
leo {surprised} [pense]: Donc la ville va retrouver son niveau d’avant toute seule ?
maren {smirk} [non]: Pas toute seule ! Il faut mettre de côté vingt pour cent de tout ce qu’on produit, chaque année, pour acheter des machines.
tomas {serious} [pense] >tous: Dans mon village, quand on produisait plus, on faisait plus d’enfants. Ici, vous achetez des machines. C’est ça, la différence.
@ gros leo
leo {serious} [oui] >maren: D’accord, j’ai compris. Mais ça prend vingt ans, maman… J’en aurai trente-neuf !
*! maren va leo
maren {tender} [soupire]: Je sais.
maren {determined} [main_epaule]: J’ai une idée pour aller plus vite. Mais elle ne va plaire à personne.
--- suite
+ rel maren 1
+ eco forge k=2.62
Le chantier a une date et une cible. Dans la ville, les échafaudages montent.
=== mission 3.2 | Le dilemme de Maren
niveau: 1
diapos: D3 p. 28-31
fiches: 3.1.18 3.1.19 3.1.20 3.1.21
statut: conforme | exacte | 1 | oui
--- aller npc:maren | Retrouve Maren sur le chantier | Elle fait le tour des ateliers. Suis la lumière au sol.
--- scene lieu=ateliers maren=x1 tomas=x3 sora=0,5 mus=usines
* tomas devant
* tomas tient marteau
* tomas absorbe
*! sora va maren
* tomas lache
* tomas remarque 0.5
maren {serious} [explique] >tous: Voilà mon idée. Aujourd’hui, on épargne vingt pour cent de ce qu’on produit. Passons à **trente** ! On aura plus de machines, plus vite.
tomas {worried} [essuie]: Trente ? Mais il restera combien, pour vivre ?
maren {tired} [compte]: Septante pour cent. Moins de viande, et pas de chaussures neuves pendant deux hivers.
sora [pense]: Et après ?
maren {determined} [montre_haut]: Après, on vivra mieux qu’avant. Enfin, je crois. Il faut que je le **prouve** au conseil.
@ gros maren
maren {worried} [nuque]: Ils vont me demander deux choses : « Combien de temps allons-nous nous priver ? » et « Est-ce qu’on grandira plus vite pour toujours ? » Je ne veux pas leur mentir.
sora {determined} [note]: Alors dessinons les courbes. Même celles qui descendent.
--- donnees fictives | Passer de 20 % à 30 % d’épargne
Avant | \(s = 0{,}20\) | \(\tilde k^* = 4\), \(\tilde y^* = 2\), \(\tilde c^* = 1{,}6\)
Après | \(s' = 0{,}30\) | à calculer
Autres paramètres | \(\alpha = 0{,}5\) | \(n + g + \delta = 0{,}10\)
! Forgédon est reconstruite : on part de l’état stationnaire.
! Le taux d’épargne change d’un coup, et pour toujours.
--- objectif
Distinguer l’effet sur le **niveau** et l’effet sur la **croissance**, puis suivre la **consommation** : d’abord, plus tard, et par tête.
--- travail
? num calcul | Le jour où l’on passe à 30 %, le capital n’a pas encore bougé (\(\tilde y = 2\)). Que devient la consommation \(\tilde c\) ?
rappel: \(\tilde c = (1 - s)\,\tilde y\) : ce qui reste après l’épargne | \(\tilde y = 2\) et \(\tilde c = 1{,}6\) : la situation avec 20 % d’épargne
rep: (1 - 0.3) * 2
dec: 1
piege: 1.6 :: 1,6 était la consommation avec 20 % d’épargne.
piege: 0.6 :: 0,6, c’est l’épargne. On cherche ce qui **reste**.
sol: \((1 - 0{,}3) \times 2 = 1{,}4\), contre 1,6 la veille. Le premier effet est un **sacrifice**.
? num calcul | Quel est le nouvel état stationnaire \(\tilde k^*\) ?
rappel: \(\tilde k^* = \left(\frac{s}{n+g+\delta}\right)^{\frac{1}{1-\alpha}}\) | \(s\) passe à 0,30 ; \(n+g+\delta = 0{,}10\) | \(\alpha = 0{,}5\) : l’exposant vaut donc 2
rep: ECO.solow.kStar(Object.assign({}, D.solow, { saving: 0.3 }))
dec: 0
piege: 6 :: Tu as multiplié 4 par 1,5. Mais il y a un exposant 2 : \((0{,}3/0{,}1)^2\).
sol: \((0{,}30 / 0{,}10)^2 = 9\). Le capital fait plus que doubler, et \(\tilde y^* = 3\).
? num calcul | Et la nouvelle consommation stationnaire \(\tilde c^*\) ?
rappel: \(\tilde k^* = 9\) (question 2), donc \(\tilde y^* = \sqrt 9 = 3\) | \(\tilde c^* = (1 - s)\,\tilde y^*\), avec \(s = 0{,}30\) | Avant : \(\tilde c^* = 1{,}6\)
rep: ECO.solow.cStar(Object.assign({}, D.solow, { saving: 0.3 }))
dec: 1
sol: \(0{,}7 \times 3 = 2{,}1\), contre 1,6 avant. À long terme, on consomme **plus**, même en épargnant davantage.
? qcm meca | Quelle courbe est celle de la **consommation** ? Regarde les trajectoires avant de répondre.
rappel: \(\tilde c\) avant : 1,6 | Le jour du changement : 1,4 (question 1) | À long terme : 2,1 (question 3)
plot: epargne s1=0.3
+ Celle qui chute d’abord, puis dépasse son ancien niveau :: Oui : 1,6 → 1,4, puis elle remonte jusqu’à 2,1.
- Celle qui saute vers le haut dès le premier jour :: Celle-là, c’est l’**investissement** : il passe de 0,4 à 0,6 d’un coup.
- Celle qui reste plate :: Aucune variable intensive ne reste plate ici : toutes rejoignent un nouveau palier.
? tri modele | Effet **permanent** ou **temporaire** ?
cat: p=♾️ Permanent | t=⏳ Temporaire
o p | Le PIB par tête est plus élevé que sur l’ancienne trajectoire. :: Effet de **niveau** : la courbe passe au-dessus, et elle y reste.
o t | Le PIB par tête croît plus vite que 2 %. :: Effet de **croissance** : il s’éteint quand on atteint le nouvel état stationnaire.
o t | La consommation est plus basse qu’avant. :: C’est le prix à payer pendant les premières années.
o p | Le capital par travailleur efficace est plus grand. :: Il passe de 4 à 9.
? qcm interp | À long terme, avec 30 % d’épargne, à quelle vitesse grandit le PIB **par tête** ?
rappel: Progrès technique : \(g = 2\,\%\) par an | À l’état stationnaire, \(\tilde k\) et \(\tilde y\) ne bougent plus
+ À 2 % par an, comme avant : c’est la vitesse du progrès technique :: Oui. L’épargne choisit la **hauteur** de la route. Le progrès technique choisit sa **pente**.
- À 3 % par an, pour toujours :: Le rendement décroissant du capital finit toujours par freiner l’accélération.
- À 0 % : on a atteint l’état stationnaire :: Zéro, c’est pour \(\tilde y\). Par tête, on multiplie encore par \(A_t\), qui croît de 2 %.
? choix avis | Que conseilles-tu à Maren d’annoncer au conseil ?
* Passer à 30 % tout de suite, et dire la vérité sur les premières années | choix epargne=net | rel maren 1 :: Maren hoche la tête. « Court et dur. Je préfère. »
* Monter doucement, deux points par an | choix epargne=lent | rel tomas 1 :: L’effort est étalé. La nouvelle trajectoire est atteinte plus tard, et la chute est moins brutale.
* Rester à 20 % : les gens ont déjà assez donné | choix epargne=non :: C’est un choix défendable : on préfère aujourd’hui à demain. Le modèle décrit le prix, il ne décide pas.
--- correction
1. **Statique comparative** dans le modèle de Solow, puis **dynamique de transition**.
2. L’économie part de son état stationnaire. \(s\) passe de 0,20 à 0,30 pour toujours. Rien d’autre ne change.
3. \[ \tilde k^* = \left(\frac{s}{n+g+\delta}\right)^{\frac{1}{1-\alpha}} \qquad y^*_t = A_t\left(\frac{s}{n+g+\delta}\right)^{\frac{\alpha}{1-\alpha}} \qquad \tilde c = (1-s)\tilde y \]
4. \(\tilde k^{*\prime} = (0{,}30/0{,}10)^2\), \(\tilde y^{*\prime} = \sqrt{9}\), \(\tilde c^{*\prime} = 0{,}7 \times 3\).
5. | Moment | \(\tilde k\) | \(\tilde y\) | \(\tilde i\) | \(\tilde c\) |
| :--- | :---: | :---: | :---: | :---: |
| La veille | 4 | 2 | 0,4 | **1,6** |
| Le jour même | 4 | 2 | 0,6 | **1,4** |
| À long terme | 9 | 3 | 0,9 | **2,1** |
6. - **Niveau** : effet permanent. Le PIB par tête est 50 % plus haut que sur l’ancienne trajectoire.
- **Croissance** : effet temporaire. Elle dépasse 2 % pendant la transition, puis y revient.
- **Consommation** : on se prive d’abord, on gagne ensuite. Ceux qui se privent ne sont pas forcément ceux qui profitent.
7. - Annoncer une croissance plus rapide « pour toujours ».
- Oublier la **chute** immédiate de la consommation.
- Confondre variables intensives (paliers) et variables par tête (droites qui montent en échelle log).
--- scene lieu=ateliers maren=x1 tomas=x3 leo=x2 sora=-2.6,2.6 mus=confidence
maren {tired} [soupire] >sora: Donc le niveau de vie baisse d’abord, puis il monte. Je leur montrerai les deux, honnêtement.
@ gros leo
leo {serious} [croise]: Il y a une chose que ta courbe ne dit pas, maman.
maren: Quoi donc ?
leo {sad} [hausse]: Ceux qui se privent, c’est nous. Ceux qui en profiteront, ce sont des gens qui ne sont pas encore nés.
~ 0.8
maren {tender} [coeur]: C’est vrai. Ton père le savait. Il disait toujours : « Je construis cette usine pour que Léo ait une vie plus facile que la mienne. »
* leo regarde bas
leo {sad} [nuque]: … Tu ne me l’avais jamais dit.
tomas {tender} [essuie] >tous: Bon. Moi, je retourne travailler, sinon je vais me mettre à pleurer.
--- suite
+ rel maren 1
+ rel leo 1
+ eco forge k=3.3 s=0.3
Maren présente les deux courbes, celle qui monte et celle qui descend. Le conseil vote l’effort à une voix près.
=== mission 3.3 | La règle d’or
niveau: 1
diapos: D3 p. 21
fiches: 3.1.12
statut: conforme | exacte | 1 | oui
--- aller point:machine | Examine la presse numéro 1, à l’usine-témoin | L’usine-témoin est à l’est de l’avenue. Un conseiller zélé y fait un discours.
--- scene lieu=temoin maren=x1 leo=x2 sora=0,3.6 mus=debat
maren {angry} [front]: Vous n’allez pas me croire. Le conseil a adoré mes courbes. **Trop**, même : maintenant, ils veulent épargner soixante pour cent !
sora {surprised}: Soixante ?!
leo {smirk} [explique]: Ils disent : « Si trente, c’est bien, soixante, c’est deux fois mieux. »
maren {worried} [hausse] >sora: Et je ne sais pas quoi répondre. Plus de machines, c’est toujours mieux, non ?
*! sora va 0,1.8
sora {serious} [montre]: Non. Une machine s’use, il faut la réparer. Avec énormément de machines, presque tout votre travail sert à les réparer. Il ne reste plus rien pour vivre.
@ gros leo
leo {surprised} [pense]: Alors il existe une quantité idéale ?
sora {happy} [oui]: Oui. On l’appelle la **règle d’or** : le taux d’épargne qui permet de consommer le plus possible, pour toujours.
--- donnees fictives | Chercher la meilleure épargne
Paramètres | \(\alpha = 0{,}5\) | \(n+g+\delta = 0{,}10\)
Consommation stationnaire | \(\tilde c^*\) | \((1-s)\,\tilde k^{*\alpha}\)
Taux envisagés | 20 %, 30 %, 50 %, 60 % |
! On compare des **états stationnaires**, donc le très long terme.
! On cherche la consommation la plus grande, pas la production la plus grande.
--- objectif
Trouver le taux d’épargne qui maximise la **consommation durable**, puis reconnaître une économie qui épargne trop.
--- travail
? qcm meca | Avec \(s = 100\,\%\), la production serait maximale. Et la consommation ?
+ Elle serait nulle : tout serait investi :: Voilà pourquoi il ne faut pas maximiser la production. On produit pour vivre.
- Elle serait maximale aussi :: Il ne resterait rien à manger : \(1 - s = 0\).
- Elle ne dépend pas de \(s\) :: Si : \(\tilde c^* = (1-s)\tilde y^*\), et \(\tilde y^*\) dépend aussi de \(s\).
? curseur modele | Trouve le sommet de la courbe.
plot: or
param: s | 0.02 | 0.98 | 0.01 | 0.2 | Taux d’épargne s |
but: Math.abs(s - ECO.solow.golden(D.solow)) < 0.021
repere: s=0.5
indice: regarde \(\tilde c^*\) dans l’encadré. Il monte, puis il redescend.
sol: Le maximum est atteint pour \(s^{OR} = \alpha = 0{,}5\). C’est la **règle d’or**.
? num calcul | Combien vaut la consommation stationnaire avec \(s = 0{,}5\) ?
rappel: \(\tilde k^* = \left(\frac{s}{n+g+\delta}\right)^{2}\), avec \(n+g+\delta = 0{,}10\) et \(\alpha = 0{,}5\) | \(\tilde y^* = \sqrt{\tilde k^*}\) | \(\tilde c^* = (1 - s)\,\tilde y^*\)
rep: ECO.solow.cStar(Object.assign({}, D.solow, { saving: 0.5 }))
dec: 1
piege: 5 :: 5, c’est la production \(\tilde y^*\). Il faut encore retirer l’épargne.
piege: 25 :: 25, c’est le capital \(\tilde k^*\).
indice: \(\tilde k^* = (0{,}5/0{,}1)^2\), puis la racine, puis × 0,5.
sol: \(\tilde k^* = 25\), \(\tilde y^* = 5\), \(\tilde c^* = 0{,}5 \times 5 = 2{,}5\).
? num calcul | Et avec les 60 % du conseil ?
rappel: \(\tilde k^* = (s/0{,}10)^2\), \(\tilde y^* = \sqrt{\tilde k^*}\), \(\tilde c^* = (1 - s)\,\tilde y^*\) | Avec 50 % d’épargne : \(\tilde c^* = 2{,}5\) (question 3)
rep: ECO.solow.cStar(Object.assign({}, D.solow, { saving: 0.6 }))
dec: 1
piege: 6 :: 6, c’est la production. La consommation en est 40 %.
sol: \(\tilde k^* = 36\), \(\tilde y^* = 6\), \(\tilde c^* = 0{,}4 \times 6 = 2{,}4\). Moins qu’avec 50 %, alors qu’on travaille avec **plus** de machines.
? tri interp | **Sous-épargne** ou **sur-épargne** ?
rappel: La règle d’or est à \(s = 50\,\%\) (question 2)
cat: a=📉 Sous-épargne | b=📈 Sur-épargne
o a | \(s = 20\,\%\) : on consommerait plus à long terme en épargnant davantage. :: On est à gauche du sommet. Mais y aller demande un sacrifice aujourd’hui.
o b | \(s = 60\,\%\) : on peut consommer plus dès aujourd’hui **et** plus tard. :: On est à droite du sommet. Baisser l’épargne ne coûte rien à personne.
o a | Forgédon à 30 % :: 30 % est encore à gauche de 50 %.
? qcm interp | Maren doit-elle passer immédiatement à 50 % ?
rappel: Forgédon épargne aujourd’hui 30 % (mission 3.2) | 50 % : le sommet, avec \(\tilde c^* = 2{,}5\) (question 3)
+ La règle d’or dit où est le sommet, pas s’il faut payer l’effort pour y monter :: Exactement. Entre 30 % et 50 %, les générations d’aujourd’hui perdent et celles de demain gagnent. C’est un **choix**, pas un calcul.
- Oui, c’est obligatoire : c’est la règle « d’or » :: Son nom est trompeur. Elle compare des états de très long terme et oublie la route.
- Non : il faut toujours épargner le moins possible :: En dessous de 50 %, on laisse de la consommation future sur la table.
--- correction
1. **Règle d’or** du modèle de Solow : une optimisation entre états stationnaires.
2. On ne regarde que le très long terme. On ne compte pas ce que coûte la transition.
3. \[ \max_{s}\ \tilde c^* = \tilde k^{*\alpha} - (n+g+\delta)\,\tilde k^* \qquad\Rightarrow\qquad s^{OR} = \alpha \]
4. \(s = 0{,}5\) : \(\tilde k^* = (0{,}5/0{,}1)^2\). \(s = 0{,}6\) : \(\tilde k^* = (0{,}6/0{,}1)^2\).
5. | \(s\) | \(\tilde k^*\) | \(\tilde y^*\) | \(\tilde c^*\) |
| :---: | :---: | :---: | :---: |
| 20 % | 4 | 2 | 1,6 |
| 30 % | 9 | 3 | 2,1 |
| **50 %** | **25** | **5** | **2,5** |
| 60 % | 36 | 6 | 2,4 |
6. Trop peu de capital : on produit peu. Trop de capital : on passe sa vie à le remplacer. Au milieu, un sommet. À **droite** du sommet, l’économie est inefficace : tout le monde gagnerait à épargner moins. À **gauche**, il y a un vrai arbitrage entre générations.
7. - Maximiser la production au lieu de la consommation.
- Croire que la règle d’or est un **ordre** : elle ne dit rien du sacrifice à faire pour y arriver.
- Confondre \(s^{OR} = \alpha\) avec une valeur universelle de 50 % : ici, \(\alpha\) vaut 0,5 par hypothèse.
--- scene lieu=temoin maren=x1 leo=x2 sora=0,1.8 mus=apaise
maren {happy} [rit] >sora: « Trop de machines, et on ne vit plus que pour les réparer. » Je vais leur répéter cette phrase.
leo {smirk} [oui]: Écris-la en lettres d’or !
@ gros leo
leo {worried} [lettre]: Au fait… j’ai reçu deux lettres ce matin. L’usine me propose un travail dès lundi. Et l’université Académia m’accepte aussi. Dès lundi.
maren {surprised} [bouche]: L’université ? Tu ne m’avais pas dit que tu avais demandé.
leo {sad} [hausse]: Je pensais qu’ils diraient non.
~ 0.7
maren {tender} [coeur]: On a besoin de ton salaire, Léo. Je ne vais pas te mentir.
leo {sad} [oui]: Je sais.
--- suite
+ rel leo 1
Le conseil renonce aux 60 %. Au-dessus de la cantine, une phrase est peinte en lettres d’or.
=== mission 3.4 | Le choix de Léo
niveau: 1
diapos: D3 p. 38-46 et 48-49
fiches: 3.3 3.3.1 3.3.2 3.3.3 3.3.4 3.3.5 3.3.6 3.3.7 3.3.8 3.3.9
statut: conforme | exacte | 1 | oui
--- aller lieu:universite | Accompagne Léo à Académia | Traverse le pont vers le sud : l’université est au bout de l’avenue.
--- scene lieu=universite leo=x2 maren=x3 sora=0,6.6 mus=campus
* leo regarde haut
leo {surprised} [montre_haut]: C’est… grand.
maren {smirk} [croise]: Et c’est surtout mal chauffé !
*! sora va -0.6,2
leo {worried} [compte] >tous: J’ai fait mes comptes cette nuit. À l’usine : trente mille par an, tout de suite. À l’université : une bourse de six mille pendant quatre ans, puis peut-être quarante mille.
sora [explique]: C’est comme acheter une machine : ça coûte cher au début, et ça rapporte ensuite. Sauf que la machine, c’est **toi**.
leo {smirk} [hausse]: Moi, une machine ?
@ duo leo sora
sora {happy} [non]: Les économistes parlent de **capital humain**. Ça veut dire : ce que tu sais faire. Et ce capital-là ne s’use pas quand on s’en sert.
maren {serious} [montre_cote]: Mais on oublie, quand on ne s’en sert pas.
sora {surprised} [oui]: Exactement ! C’est même prévu dans la formule.
--- donnees fictives | Une ville qui apprend
**Léo** à l’usine | 30 000 par an | tout de suite
**Léo** à Académia | 6 000 par an pendant 4 ans | puis 40 000 par an
**Forgédon** : temps passé à se former | \(u\) | 5 %
Savoirs qui se perdent | \(\delta_H\) | 3 % par an
Usure des machines, épargne, \(\alpha\) | \(\delta = 8\,\%\) | \(s = 20\,\%\) ; \(\alpha = 0{,}5\)
! Dans le modèle de **Lucas**, \(H_t\) remplace \(A_tL_t\) : les compétences s’accumulent.
! On suppose la population constante.
! Pour Léo, on ne tient pas compte de l’inflation ni des intérêts.
> Le temps passé à apprendre (\(u\)) n’est pas passé à produire (\(1-u\)). C’est tout l’arbitrage.
--- objectif
Chiffrer le choix de Léo, puis comprendre comment la **formation** fait croître toute une économie, et ce qui peut arrêter cette croissance.
--- travail
? num calcul | Pendant ses quatre ans d’études, combien Léo **renonce-t-il** à gagner, au total ?
rappel: À l’usine : 30 000 par an | Pendant ses études : 6 000 par an de bourse
rep: ECO.etudes(D.leo).cost
unite: écus
dec: 0
piege: 120000 :: Tu as oublié la bourse : il touche quand même 6 000 par an.
piege: 24000 :: C’est ce qu’il perd en **une seule** année.
sol: \(4 \times (30\,000 - 6\,000) = 96\,000\). C’est le **coût d’opportunité** de ses études.
? num calcul | Après son diplôme, en combien d’années aura-t-il récupéré cette somme ?
rappel: Somme à récupérer : 96 000 écus (question 1) | Avec le diplôme : 40 000 par an ; à l’usine : 30 000
rep: ECO.etudes(D.leo).payback
unite: ans
dec: 1
piege: 2.4 :: Tu as divisé par 40 000. Il gagne seulement 10 000 **de plus** qu’à l’usine.
sol: \(96\,000 \div (40\,000 - 30\,000) = 9{,}6\) ans. Ensuite, chaque année est un gain.
? num calcul | Pour toute la ville, quel est le taux de croissance du capital humain, \(g_H = u - \delta_H\) ?
rappel: \(u = 5\,\%\) : le temps passé à se former | \(\delta_H = 3\,\%\) : les savoirs qui se perdent
rep: ECO.lucas.gH(D.lucas) * 100
unite: % par an
dec: 0
sol: \(5 - 3 = 2\) % par an. Sur le sentier de croissance équilibrée, c’est aussi la croissance du PIB par tête. Cette fois, elle ne tombe pas du ciel : elle vient de l’**école**. La croissance est **endogène**.
? qcm meca | Forgédon décide de se former davantage : \(u\) passe de 5 % à 6 %. Que se passe-t-il ?
rappel: \(g_H = u - \delta_H\) : avec \(u = 5\,\%\), on a trouvé 2 % (question 3) | On produit pendant le temps qui reste : \(1 - u\)
+ On produit un peu moins tout de suite, puis on grandit plus vite, pour toujours :: Oui. À court terme, \((1-u)\) baisse : il y a moins de bras à l’atelier. À long terme, \(g_H\) passe de 2 % à 3 %.
- On produit plus tout de suite, puis plus rien :: C’est l’inverse : l’effort vient d’abord.
- Rien : dans Solow, l’éducation ne change rien :: Dans Solow, peut-être. Dans **Lucas**, le travail devient un facteur que l’on accumule.
? qcm modele | Quelle est la grande différence entre l’épargne de Maren (Solow) et l’école de Léo (Lucas) ?
+ L’épargne change le **niveau**, la formation change le **taux de croissance** de long terme :: C’est le cœur du chapitre. Les machines ont un rendement décroissant. Ici, les savoirs servent à produire d’autres savoirs.
- Aucune : les deux changent la croissance pour toujours :: Chez Solow, l’effet de l’épargne sur la croissance est temporaire.
- L’école ne coûte rien :: Elle coûte du temps de production, comme pour Léo.
? curseur interp | Et si chaque année d’école apportait un peu moins que la précédente ? Règle \(\phi\) pour que la croissance **ne s’éteigne pas**.
plot: lucas n=80
param: phi | 0.2 | 1 | 0.05 | 0.5 | Rendement de l’éducation φ |
but: phi > 0.99
repere: phi=1
indice: il n’y a qu’une seule position où la courbe reste plate.
sol: Il faut \(\phi = 1\). Dès que \(\phi < 1\), les rendements de l’éducation sont **décroissants** : \(g_H = u H^{\phi-1}\) diminue quand \(H\) augmente, et la croissance s’éteint peu à peu.
? num calcul | Avec \(\phi = 0{,}5\), si le stock de savoirs \(H\) est multiplié par **4**, par combien la croissance \(g_H = uH^{\phi-1}\) est-elle multipliée ?
rep: ECO.lucas.gHreturns(0.04, 4, 0.5) / ECO.lucas.gHreturns(0.04, 1, 0.5)
dec: 1
piege: 2 :: Presque : \(4^{0{,}5} = 2\), mais l’exposant est \(\phi - 1 = -0{,}5\).
piege: 0.25 :: L’exposant n’est pas −1, mais −0,5.
sol: \(4^{-0{,}5} = 1/2\). La croissance est divisée par deux.
? qcm interp | Quand Léo apprend, ses collègues deviennent un peu plus efficaces, eux aussi. Personne ne le paie pour cela. Que se passe-t-il dans toute la ville ?
+ On se forme **trop peu**, et l’État a une bonne raison de payer une partie des études :: Oui. C’est une **externalité positive** : \(Y_t = K_t^{\alpha}\big((1-u)H_t\big)^{1-\alpha}\,\bar H_t^{\,\psi}\). Chacun profite du savoir moyen de la ville, \(\bar H_t\), mais personne n’y pense en choisissant ses études.
- On se forme **trop**, il faudrait freiner les gens :: C’est l’inverse. On fait moins souvent ce qui profite aux autres sans rien nous rapporter de plus.
- Rien : ce que Léo sait ne regarde que lui :: Ses idées circulent à l’atelier. C’est justement la partie qu’on ne lui paie pas.
sol: Une bourse d’études n’est donc pas seulement un cadeau à Léo : elle paie ce qu’il apporte aux **autres**.
? choix avis | Léo te regarde : « Et toi, tu ferais quoi ? » (C’est sa vie : aucune réponse n’est fausse.)
* « Va à Académia. On trouvera une solution pour le salaire. » | choix leo=academia | rel leo 2 | flag leo_etudes :: Léo respire enfin. Tomas propose de payer une part du loyer : « J’ai une chambre vide et un cousin qui ronfle. »
* « Prends l’usine. Tu pourras toujours étudier plus tard. » | choix leo=usine | rel maren 1 | rel leo 1 :: Léo hoche la tête, lentement. Il garde la lettre d’Académia dans sa poche. Les savoirs rouillent, mais une lettre, ça se relit.
* « Et si tu faisais les deux ? L’usine le jour, les cours du soir ? » | choix leo=soir | rel leo 1 | rel maren 1 :: Léo rit. « Et je dors quand ? » Puis il compte sur ses doigts, et il cesse de rire : ça tient. Tout juste.
--- correction
1. Un calcul d’**investissement en soi-même** (Becker), puis le **modèle de Lucas** : Solow avec du capital humain accumulable.
2. Population constante, \(u\) fixe, pas d’externalité *(ses détails sont hors programme)*. Pour Léo : pas d’actualisation.
3. \[ H_{t+1} = (1-\delta_H)H_t + uH_t \qquad Y_t = K_t^{\alpha}\big((1-u)H_t\big)^{1-\alpha} \qquad g_H = u - \delta_H \]
\[ y^*_t = H_t(1-u)\left(\frac{s}{\delta + u - \delta_H}\right)^{\frac{\alpha}{1-\alpha}} \qquad g_{H,t} = uH_t^{\phi-1} \]
4. - Léo : \(4 \times (30\,000 - 6\,000)\), puis \(\div\ (40\,000 - 30\,000)\).
- Ville : \(g_H = 0{,}05 - 0{,}03\).
- Rendements décroissants : \(4^{0{,}5 - 1}\).
5. - Coût : **{{ECO.etudes(D.leo).cost|0}}** ; récupéré en **{{ECO.etudes(D.leo).payback|1}} ans** après le diplôme.
- \(g_H =\) **{{ECO.lucas.gH(D.lucas)*100|0}} %** ; avec \(u = 6\,\%\), **{{ECO.lucas.gH(Object.assign({},D.lucas,{schooling:.06}))*100|0}} %**.
- Avec \(\phi = 0{,}5\) et \(H\) multiplié par 4 : croissance divisée par **2**.
6. L’effort de formation a deux visages. À court terme, il **retire** des bras à la production. À long terme, il fait croître les savoirs, les machines et le revenu **ensemble**. Mais si apprendre rapporte de moins en moins (\(\phi < 1\)), cette croissance finit par s’éteindre.
7. - Oublier la bourse dans le coût des études.
- Comparer 40 000 à zéro, au lieu de le comparer à 30 000.
- Croire que \(\phi < 1\) rend l’école inutile : elle élève encore le niveau, mais plus la croissance de long terme.
- Oublier les **autres** : ce que Léo apprend profite aussi à ses collègues. C’est l’externalité du capital humain, et la raison d’être des bourses.
--- scene lieu=universite leo=x2 maren=x3 sora=-0.6,2 mus=douceur
* maren va leo
maren {tender} [main_epaule]: Tu sais, à six ans, tu as démonté notre réveil en entier. J’étais furieuse !
leo {happy} [rit]: Et quand je l’ai remonté, il restait une pièce.
maren {smirk} [montre]: Oui, et il marche encore sans elle ! Ce jour-là, j’ai compris que tu étais doué. Va à l’université, Léo.
@ gros leo
leo {tender} [coeur]: Merci, maman.
~ 0.8
sora {tender} [regarde_montre]: Je connais un horloger qui serait très fier de toi.
--- suite
+ rel maren 1
+ eco forge k=4.6 s=0.3
Quel que soit son choix, Léo n’oubliera pas cette journée. Toi non plus : tu sais maintenant ce qui peut rendre une croissance **durable**.
=== mission 3.5 | Le rattrapage
niveau: 1
diapos: D3 p. 22-25 et 33-36
fiches: 3.1.13 3.1.14 3.1.15 3.1.16 3.2 3.2.1 3.2.2 3.2.3 3.2.4 3.4
statut: conforme | exacte | 1 | oui
--- aller lieu:plan | Maren t’appelle d’urgence à la Maison de la Reconstruction |
--- scene lieu=plan maren=poste tomas=siege1 leo=siege2 sora=0,3.6 mus=mystere jour=18
* maren tient dossier
*! sora va -0.8,-0.8
maren {serious} [dossier_] >sora: Quelqu’un a déposé cette offre, sans dire son nom. Un fonds veut nous prêter la moitié de l’argent de la reconstruction, presque sans intérêt.
tomas {happy} [applaudit]: C’est formidable !
leo {worried} [pense]: C’est trop beau. Qui prête autant d’argent sans dire son nom ?
maren {serious} [precise] >tous: Ils ont ajouté un argument : « Sans nous, vous ne rattraperez jamais les pays riches. Avec nous, tous les pays finiront au même niveau. C’est la loi de la convergence. »
@ gros sora
sora {serious} [pense]: « Tous au même niveau » ? Le modèle de Solow ne dit pas ça du tout !
maren {determined} [table]: Alors montrez-moi ce qu’il dit vraiment. Avant que je signe.
--- donnees fictives | Trois pays, un même modèle
Pays riche **R** | \(s = 20\,\%\) | déjà à \(\tilde k^* = 4\)
Pays pauvre **P1** | \(s = 20\,\%\) | \(\tilde k = 1\)
Pays pauvre **P2** | \(s = 10\,\%\) | \(\tilde k = 1\)
Communs aux trois | \(\alpha = 0{,}5\), \(g = 2\,\%\) | \(n+g+\delta = 0{,}10\), \(n = 1\,\%\)
! Même technique partout. Seule l’épargne de P2 est différente.
> **Convergence absolue** : tous les pays rejoignent le même niveau. **Convergence conditionnelle** : chacun rejoint **son propre** niveau, celui que ses caractéristiques lui permettent.
--- objectif
Calculer la croissance de chaque pays, distinguer convergence **absolue** et **conditionnelle**, et vérifier l’étude du fonds anonyme.
--- travail
? num calcul | Pour P1 (\(\tilde k = 1\), \(s = 0{,}2\)), calcule \(g_{\tilde k} = \dfrac{0{,}2 \times 1 - 0{,}1 \times 1}{1{,}01 \times 1{,}02}\).
rappel: 0,2 : l’épargne \(s\) de P1 ; 0,1 : \(n+g+\delta\), ce qu’il faut remplacer | Le premier 1 est \(\tilde k^{\alpha} = \sqrt 1\), le second est \(\tilde k = 1\) | 1,01 et 1,02 : \(1+n\) et \(1+g\)
rep: ECO.solow.gk(D.solow, 1) * 100
unite: % par an
dec: 1
tol: 0.35
sol: \(0{,}1 \div 1{,}0302 \approx 0{,}097\), soit **9,7 %** par an.
? num calcul | Quel est donc le taux de croissance du PIB **par tête** de P1 ?
rappel: \(g_{\tilde k} = 9{,}7\,\%\) : la croissance du capital de P1, trouvée à la question 1 | \(\alpha = 0{,}5\) : la part du capital ; \(g = 2\,\%\) : le progrès technique | La formule de la mission 3.1 : \(g_y = g + \alpha\,g_{\tilde k}\)
rep: ECO.solow.gy(D.solow, 1) * 100
unite: % par an
dec: 2
tol: 0.12
piege: 9.7 :: C’est la croissance du capital intensif. Applique \(g_y = g + \alpha\,g_{\tilde k}\).
sol: \(2 + 0{,}5 \times 9{,}7 \approx 6{,}85\) % par an. Pendant ce temps, le pays riche croît à 2 %. P1 **rattrape**.
? num calcul | Et P2, qui n’épargne que 10 % ? Calcule d’abord son état stationnaire \(\tilde k^*\).
rappel: \(\tilde k^* = \left(\frac{s}{n+g+\delta}\right)^{\frac{1}{1-\alpha}}\) | \(n+g+\delta = 0{,}10\) ; \(\alpha = 0{,}5\), donc l’exposant vaut 2 | Avec 20 % d’épargne, la cible de P1 et de R est 4
rep: ECO.solow.kStar(Object.assign({}, D.solow, { saving: 0.1 }))
dec: 0
piege: 4 :: C’est la cible de P1. P2 épargne deux fois moins.
sol: \((0{,}10/0{,}10)^2 = 1\). P2 est **déjà** à son état stationnaire : il ne rattrapera personne.
? qcm modele | P1 et P2 ont la même pauvreté aujourd’hui. Pourquoi leur avenir est-il si différent ? Essaie les deux cas.
rappel: Les deux partent de \(\tilde k = 1\) | Cible de P1 (20 % d’épargne) : 4. Cible de P2 (10 %) : 1 (question 3) | Croissance du capital de P1 : 9,7 % par an (question 1)
plot: converge s2=0.2 k=1
+ Chacun converge vers **son** état stationnaire : c’est la convergence conditionnelle @ s2=0.1 :: Oui. Ce qui compte, ce n’est pas d’être pauvre, c’est d’être **loin de sa propre cible**.
- Tous les pays pauvres rattrapent automatiquement les riches @ s2=0.2 :: C’est vrai pour P1 seulement, parce qu’il a la même cible que R.
- La croissance dépend du hasard @ s2=0.15 :: Ici, elle dépend de la distance entre \(\tilde k\) et \(\tilde k^*\).
? tri meca | Qu’est-ce qui **élève** ou **abaisse** le niveau de long terme d’un pays, \(y^* = A\left(\frac{s}{n+g+\delta}\right)^{\frac{\alpha}{1-\alpha}}\) ?
cat: h=⬆️ Élève | b=⬇️ Abaisse
o h | Un taux d’épargne et d’investissement plus fort :: \(s\) est au numérateur.
o b | Une population qui croît très vite :: \(n\) est au dénominateur : il faut équiper plus de nouveaux travailleurs.
o b | Des lois fragiles : on abandonne ou on détruit les machines plus vite :: Elles augmentent \(\delta\).
o h | Une meilleure technique :: \(A\) multiplie tout.
? multi interp | Que faut-il répondre au fonds anonyme ? (plusieurs réponses)
+ « La convergence n’est pas automatique : elle dépend de \(s\), \(n\) et \(\delta\). » :: c’est la prédiction du modèle.
+ « Un prêt ne sert à rien s’il ne devient pas de l’investissement. » :: l’épargne ne compte que si elle est transformée en machines. C’est le rôle des banques : l’intermédiation.
+ « Épargne et richesse vont ensemble dans les données, mais c’est une corrélation. » :: il peut y avoir causalité inverse ou facteurs confondants, comme à Lumina-Nox.
- « Tous les pays finissent au même niveau, donc inutile de choisir. » :: c’est la convergence absolue, que le modèle ne prédit pas quand les pays sont différents.
? choix avis | Maren doit décider pour le prêt. Que lui dis-tu ?
* Refuser : les données d’une région ne se vendent pas | choix pret=refus | rel maren 2 :: Maren sourit pour la première fois de la journée.
* Négocier : accepter l’argent, sans la clause secrète | choix pret=nego | rel maren 1 :: Maren écrit une contre-proposition. La réponse arrive en une heure : « La clause n’est pas négociable. » Elle refuse donc.
* Accepter : la ville a froid | choix pret=oui | rel tomas 1 :: C’est un vrai argument. Mais la page 41 dit que même les chiffres de la santé appartiendraient au prêteur. Maren relit, et repose la plume.
--- correction
1. **Modèle de Solow hors du sentier de croissance équilibrée** : la convergence **conditionnelle**.
2. Même technique et même \(\alpha\). Les pays peuvent différer par \(s\), \(n\) ou \(\delta\). L’épargne est entièrement transformée en investissement.
3. \[ y_t = y^*_t\left(\frac{\tilde k_t}{\tilde k^*}\right)^{\alpha} \qquad g_y = g + \alpha\,g_{\tilde k} \qquad y^*_t = A_t\left(\frac{s}{n+g+\delta}\right)^{\frac{\alpha}{1-\alpha}} \]
4. P1 : \(g_{\tilde k} = 0{,}1/1{,}0302\). P2 : \(\tilde k^* = (0{,}1/0{,}1)^2\).
5. - P1 : \(g_{\tilde k} =\) **{{ECO.solow.gk(D.solow,1)*100|1}} %** et \(g_y =\) **{{ECO.solow.gy(D.solow,1)*100|2}} %**.
- P2 : \(\tilde k^* =\) **{{ECO.solow.kStar(Object.assign({},D.solow,{saving:.1}))|0}}**, donc \(g_{\tilde k} = 0\) et \(g_y = 2\,\%\).
- R : \(g_y = 2\,\%\).
6. P1 rattrape R, parce qu’il partage la même cible. P2 grandit à la même vitesse que R, mais **deux fois plus bas** : l’écart ne se referme jamais. La convergence est **conditionnelle** : elle dépend de l’épargne, de la démographie, de la solidité des institutions.
7. - Confondre convergence absolue et conditionnelle.
- Croire que « pauvre » veut dire « croissance rapide ».
- Prendre le lien entre investissement et richesse pour une preuve de causalité.
- Oublier que l’épargne doit devenir un **investissement**.
--- scene lieu=plan maren=poste tomas=siege1 leo=siege2 sora=-0.8,-0.8 mus=important jour=19.5
* maren tient dossier
maren {angry} [lit_] >tous: Et regardez page 41 : « Toutes les statistiques de la ville, sur l’économie et sur la santé, appartiendront au prêteur et resteront secrètes. »
* leo debout
leo {angry} [poing]: La santé aussi ?! Ils sauraient qui est malade, et nous, on n’aurait plus le droit de savoir ?
* maren lache
maren {determined} [table] >tous: Pas question ! On reconstruira cette ville nous-mêmes, même si ça prend vingt ans. Mais je ne vendrai pas nos **chiffres**. Sans eux, on ne peut plus se défendre.
@ gros sora
~ 0.6
sora {serious} [montre] >tous: Regardez le tampon, en bas de la page.
tomas {worried} [bouche]: Un cercle qui n’est pas fermé.
# medaillon tremble
sora {serious} [medaillon_] >tous: C’est la troisième fois que je vois ce cercle. À Lumina, à Cendréblé, et maintenant ici.
leo {serious} [precise]: Alors ce n’est pas un hasard.
+ indice contrat
sora {smirk}: Tu ferais un bon chercheur, Léo.
*! maren va sora
maren {tender} [serre_main]: Allez à Idéon, la ville des inventeurs. Si quelqu’un achète des secrets, c’est là-bas que vous trouverez sa trace.
--- suite
+ rel maren 1
+ rel leo 1
+ eco forge k=5.4 s=0.3
Forgédon refuse le prêt et garde ses données publiques. La reconstruction sera plus lente. Elle sera à elle.
=== scene fin at=4,38,3.1 leo=0.6,0.4 tomas=-1,0.8 sora=0,-1.4 jour=6.8 mus=espoir
@ large
~ 1.4
tomas {happy} [montre_cote]: Mes enfants arrivent samedi ! Le petit veut voir une machine qui fabrique des machines.
sora {happy} [rit]: Alors tu vas rester ici ?
tomas {tender} [oui]: Je crois, oui. J’ai déposé mon premier brevet, pour ma charrue. Ici, quand on invente quelque chose, ça sert à tout le monde, et ça reste.
* leo prend billets
leo {smirk} [tend] >sora: Tiens, ton billet pour Idéon. C’est moi qui te l’offre, avec ma première bourse d’étudiant.
sora {tender} [coeur]: Merci, Léo.
@ duo leo sora
leo {serious} [nuque]: Tu m’écriras, si tu trouves qui se cache derrière ce cercle ?
sora {determined} [medaillon_]: Je t’écrirai même si je ne trouve pas.
# son train
~ 1
`);
