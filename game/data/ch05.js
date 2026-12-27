/* Chapitre 5 : Solyra-les-Mines, ce que nous laissons derrière nous */
window.MV.POINTS.solyra = { colline: [-21, 42.6, 2.6], garde: [43, 52, 3.1], place: [2, -4, 0], depart: [2, -60, 3.14] };
window.MV.chapitre(5, {
  id: 'solyra', nom: 'Solyra-les-Mines', sous: 'Ce que nous laissons derrière nous', acte: 'I', couleur: '#3f8a5a',
  desc: 'Une vallée verte posée sur un trou noir. La mine nourrit tout le monde, et l’air a un goût de métal.',
  horizon: 'Un siècle, parfois deux : 2100, 2200.',
  eco: { p: 0.0288, r: 0, gA: 0.01, dec: 0.0175 },
  meteo: (p, E, fini) => ({ brume: fini ? 0.1 : 0.42, gris: fini ? 0 : 0.35 }),
  indic: (p, E) => { const d = E.D.ressource, c = E.climat.path(E.D.climat, 80, { decarbon: p.dec })[80]; return [
    { t: 'Prélèvement net sur le gisement', v: p.p - p.r, f: MV.pct(p.p - p.r, 2) + ' par an', h: 'pierre', d: 'Ce que l’on retire chaque année, moins ce qui se renouvelle.' },
    { t: 'Stock restant dans 50 ans', v: E.ressource.stock(100, p.p, p.r, 50), f: MV.fr(E.ressource.stock(100, p.p, p.r, 50)) + ' % d’aujourd’hui', h: 'pierre', d: 'Si l’on continue au même rythme.' },
    { t: 'Croissance du revenu par tête', v: E.ressource.gy(d, p.gA, p.p, p.r), f: MV.pct(E.ressource.gy(d, p.gA, p.p, p.r), 2), h: 'pierre', d: 'L’innovation pousse vers le haut, l’épuisement tire vers le bas.' },
    { t: 'Réchauffement prévu en 2100', v: c.T, f: '+' + MV.fr(c.T, 1) + ' °C', h: 'pierre', d: 'Il dépend de toutes les émissions accumulées, pas seulement de celles de cette année.' },
    { t: 'Dommages en 2100', v: 1 - c.D, f: MV.pct(1 - c.D) + ' du revenu', h: 'pierre', d: 'La part de la production perdue à cause du climat.' }]; },
  plot: p => ['climat', { dec: p.dec * 100 }]
}, String.raw`
=== indice elena | Hector reconnaît le cercle | zero
Hector connaît le **cercle incomplet**. Ta mère, **Elena Voss**, travaillait avec ceux qui le dessinent. Au début, leur idée était bonne : aider les pays à mieux s’entendre pour éviter les crises.
Ensuite, ils ont cru qu’en possédant toutes les données, ils pouvaient décider à la place de tout le monde.
=== lettre l1 | Première lettre : « Quand Mercure s’affole »
{Mon petit|Ma petite} {nom},
Si tu lis cette lettre, c’est que je ne suis plus là. Ne sois pas triste trop longtemps.
Jusqu’ici, tu as étudié le long terme. Maintenant, tu vas découvrir le court terme : les crises, les peurs, les gros titres des journaux. Là-bas, tout va vite, et tout le monde crie.
Rappelle-toi trois choses.
**Un.** Quand l’économie tombe, demande-toi d’abord si ça va durer, ou si ça va remonter.
**Deux.** Derrière chaque chiffre, il y a des gens qui dorment mal.
**Trois.** Tu as le droit de ne pas savoir. Et tu as le droit d’être triste.
N’oublie pas de remonter l’horloge du couloir, le dimanche.
*Hector*
=== mission 5.1 | Les trois piliers
niveau: 1
diapos: D5 p. 4-8
fiches: 5.1 5.1.1 5.2 5.2.1
statut: conforme (Brundtland : commission de l’ONU) | exacte | 1 | oui
--- aller ville:solyra | Rejoins Solyra-les-Mines | Hector t’y attend. Le monorail grimpe entre les sapins.
--- scene at=2,3,0 klara=0.4,0.8 maya=-1.4,1 sora=0,-3.6 mus=colere
@ large
klara {angry} [hanches]: Quatre cents familles vivent de la mine, Maya ! Si on la ferme, elles vivront de quoi ? De soleil ?
maya {angry} [montre_haut]: Et le jour où la mine sera vide, tu leur diras quoi ? « Désolée, on n’y avait pas pensé » ?
~ 0.6
*! sora avance 1.2
sora {worried} [nuque]: Bonjour… Je peux revenir plus tard.
klara {tired} [visage] >sora: Non, non, restez. C’est tous les jours comme ça. Je suis Klara, la directrice de la mine. Et ça, c’est ma fille.
maya {serious} [serre_main] >sora: « Ça » s’appelle Maya ! Je suis ingénieure. Je veux construire un parc solaire sur la colline. J’attends l’accord de la ville depuis trois ans.
@ gros klara
klara {serious} [croise]: Parce que ça coûte cher **maintenant**.
maya {smirk} [hausse]: Et la mine, elle coûtera cher **plus tard**. Mais ça, personne n’en parle.
sora [pense] >tous: En fait, vous pensez toutes les deux à la vallée. Mais pas au même moment : l’une à aujourd’hui, l’autre à demain.
klara {tired} [montre_cote]: Venez avec nous au conseil. Le docteur Nord va nous parler d’environnement et d’économie.
--- aller lieu:conseil | Entre au Conseil régional | Le grand bâtiment au bout de la place.
--- scene lieu=conseil nord=tribune klara=siege1 maya=siege8 sora=poste mus=analyse
nord {serious} [explique] >tous: Bonjour à toutes. En 1972, des chercheurs publient le rapport **Meadows**. Son message : on ne peut pas produire toujours plus sur une planète qui, elle, ne grandit pas.
klara {smirk} [hausse]: C’était en 1972, et on est toujours là.
nord {smirk} [oui]: Oui, mais les ressources diminuent.
nord {serious} [compte] >tous: En 1987, le rapport **Brundtland** donne une définition du développement durable : vivre bien aujourd’hui, **sans empêcher** nos enfants et petits-enfants de vivre bien à leur tour.
@ gros maya
maya {serious} [croise]: D’accord. Mais si on perd une forêt et qu’on gagne une usine, est-ce que ça se compense ?
nord {surprised} [precise]: C’est exactement la bonne question ! Certains disent oui, d’autres disent non. On va la traduire en chiffres.
--- donnees fictives | Une société, deux sources de bien-être
Situation 1 | consommation \(C = 16\) | environnement \(E = 4\)
Situation 2 | consommation \(C = 25\) | environnement \(E = 1\)
Élasticité de substitution | \(\sigma\) | 2, puis 0,5
! Le bien-être collectif dépend des deux : \(U = \left(C^{\frac{\sigma-1}{\sigma}} + E^{\frac{\sigma-1}{\sigma}}\right)^{\frac{\sigma}{\sigma-1}}\).
> \(\sigma > 1\) : ce sont des **substituts**, l’un peut remplacer l’autre (comme le thé et le café). \(\sigma < 1\) : ce sont des **compléments**, il faut les deux (comme une chaussure gauche et une chaussure droite).
--- objectif
Connaître les trois piliers, puis calculer si une société peut **remplacer** la nature par de la consommation.
--- travail
? tri meca | À quel **pilier** du développement soutenable appartient chaque objectif ?
cat: e=💶 Économique | n=🌿 Environnemental | s=🤝 Social
o e | Garder une production qui fait vivre la vallée :: C’est le pilier que Klara défend.
o n | Ne pas épuiser le gisement ni salir la rivière :: C’est le pilier que Maya défend.
o s | Que les mineurs licenciés retrouvent un métier :: Le pilier qu’on oublie quand les deux autres se disputent.
o s | Un effort partagé équitablement entre les générations et les régions :: L’équité est au cœur de la définition de Brundtland.
? num calcul | Avec \(\sigma = 2\), la formule devient \(U = (\sqrt C + \sqrt E)^2\). Calcule le bien-être de la **situation 1** (16 ; 4).
rep: ECO.ces(16, 4, 2)
dec: 0
piege: 20 :: Tu as additionné 16 et 4. Prends d’abord les racines : 4 + 2, puis mets au carré.
sol: \((4 + 2)^2 = 36\).
? num calcul | Et la **situation 2** (25 ; 1), toujours avec \(\sigma = 2\) ?
rep: ECO.ces(25, 1, 2)
dec: 0
piege: 26 :: Racines d’abord : 5 + 1.
sol: \((5 + 1)^2 = 36\). Le même bien-être ! Avec \(\sigma = 2\), plus de consommation **compense** la nature perdue.
? num calcul | Maintenant, avec \(\sigma = 0{,}5\), la formule devient \(U = \dfrac{1}{1/C + 1/E}\). Calcule la **situation 2** (25 ; 1).
rappel: Situation 2 : \(C = 25\) et \(E = 1\) | Situation 1 (16 ; 4), avec cette formule : 3,2 | Avec \(\sigma = 2\), les deux situations valaient 36 (questions 2 et 3)
rep: ECO.ces(25, 1, 0.5)
dec: 2
piege: 36 :: 36, c’était avec \(\sigma = 2\).
indice: 1 ÷ (0,04 + 1).
sol: \(1 \div 1{,}04 \approx 0{,}96\), contre 3,2 dans la situation 1. Cette fois, rien ne compense : le bien-être s’écroule.
? curseur modele | Fais glisser \(\sigma\) jusqu’à ce que les deux points donnent **le même** bien-être.
rappel: Situation 1 : \(C = 16\), \(E = 4\) | Situation 2 : \(C = 25\), \(E = 1\)
plot: ces
param: sig | 0.3 | 3 | 0.1 | 0.6 | Élasticité de substitution σ |
but: Math.abs(ECO.ces(25,1,sig) - ECO.ces(16,4,sig)) < 0.05
repere: sig=2
indice: il faut que la courbe verte passe par les deux points.
sol: C’est \(\sigma = 2\) : assez grand pour que l’on puisse remplacer l’un par l’autre.
? qcm interp | Que faut-il en retenir pour Solyra ?
+ Si \(\sigma < 1\), aucune richesse ne remplace un environnement détruit : il faut le protéger d’abord :: Oui. Tout le débat entre Klara et Maya tient dans cette lettre. Personne ne connaît sa vraie valeur. Mais se tromper dans un sens coûte beaucoup plus cher que dans l’autre.
- Si \(\sigma < 1\), on peut tout remplacer par des biens :: C’est l’inverse : \(\sigma < 1\) veut dire **compléments**.
- La valeur de \(\sigma\) n’a aucune importance :: Elle change tout : 36 contre 36 d’un côté, 3,2 contre 0,96 de l’autre.
--- correction
1. **Développement soutenable** (rapport Brundtland, 1987) et **fonction de bien-être CES** : élasticité de substitution constante.
2. Le bien-être ne dépend que de la consommation \(C\) et de l’environnement \(E\). \(\sigma\) est fixe.
3. \[ U(C,E) = \left(C^{\frac{\sigma-1}{\sigma}} + E^{\frac{\sigma-1}{\sigma}}\right)^{\frac{\sigma}{\sigma-1}} \]
4. \(\sigma = 2\) : \((\sqrt{16}+\sqrt{4})^2\) et \((\sqrt{25}+\sqrt{1})^2\). \(\sigma = 0{,}5\) : \((1/16+1/4)^{-1}\) et \((1/25+1/1)^{-1}\).
5. | | (16 ; 4) | (25 ; 1) |
| :--- | :---: | :---: |
| \(\sigma = 2\) (substituts) | **36** | **36** |
| \(\sigma = 0{,}5\) (compléments) | **3,2** | **0,96** |
6. Quand \(\sigma > 1\), même si \(E\) tend vers zéro, le bien-être peut rester élevé. Quand \(\sigma < 1\), il **s’effondre** avec l’environnement. La même dégradation est supportable dans un cas, catastrophique dans l’autre.
7. - Inverser substituts (\(\sigma > 1\)) et compléments (\(\sigma < 1\)).
- Oublier un des trois piliers : le **social**.
- Écrire que le rapport Brundtland a été demandé par le Club de Rome, comme la diapositive : il vient de la **Commission mondiale sur l’environnement et le développement**, créée par l’ONU. Le Club de Rome avait demandé le rapport Meadows.
--- scene lieu=conseil nord=tribune klara=siege1 maya=siege8 sora=poste mus=confidence
klara {serious} [pense] >nord: Donc certaines choses ne se remplacent pas. Comme une chaussure gauche et une chaussure droite : il faut les deux. J’ai compris, docteur, et ça m’énerve.
* maya debout
maya {surprised} [bouche]: Tu as **compris** ? Vraiment ?
* klara debout
klara {tired} [non] >sora: Comprendre, ce n’est pas être d’accord. Moi, j’ai quatre cents familles à nourrir. Venez voir la mine avant de me juger.
sora {serious} [oui]: Avec plaisir.
--- suite
+ rel klara 1
+ rel maya 1
Le débat de Solyra a trouvé sa lettre : \(\sigma\). Klara accepte de te montrer ce qu’il reste dans la montagne.
=== mission 5.2 | Une ressource limitée
niveau: 1
diapos: D5 p. 11-22
fiches: 5.3 5.3.1 5.3.2 5.3.3 5.3.4 5.3.5
statut: conforme | exacte | 1 | oui
--- aller lieu:mine | Descends dans la mine avec Klara | L’entrée est à l’ouest, au pied de la montagne. Suis les rails.
--- scene lieu=mine klara=x2 sora=0.4,7 mus=gravite
* klara tient lanterne
klara {serious} [lanterne_]: Mon arrière-grand-mère a creusé ce tunnel à la main. À l’époque, on croyait que la montagne ne se viderait jamais.
*! klara va x1
*! sora va 0.4,-3.6
klara {sad} [montre]: Regardez ce filon. Quand j’étais petite, il était large comme mes deux bras. Aujourd’hui, il est large comme ma main.
sora {serious} [cherche]: Combien de minerai sortez-vous chaque année ?
klara {serious} [compte]: 2,88 % de ce qui reste. Je le note tous les soirs, et personne ne me le demande jamais.
@ gros sora
sora [pense]: Alors vous le saviez : un jour, la mine sera vide.
klara {tired} [soupire]: Bien sûr que je le savais ! Vous croyez que c’est facile à dire aux gens ?
~ 0.7
sora {tender} [oui]: Non. Mais on peut chercher comment la vallée pourrait bien vivre **même avec moins** de minerai.
--- donnees fictives (calibration du cours) | La vallée et son gisement
Part du capital | \(\alpha\) | 0,25
Part du travail | \(\beta\) | 0,60
Part de la ressource | \(\phi\) | 0,15
Croissance de la population | \(n\) | 1,12 % par an
Prélèvement | \(p\) | 2,88 % du stock par an
Prix du minerai aujourd’hui | \(p_t\) | 100 écus ; \(\rho = 5\,\%\)
! La production a besoin des trois : \(Y_t = K_t^{\alpha}(A_tL_t)^{\beta}R_t^{\phi}\), avec \(\alpha + \beta + \phi = 1\).
! La ressource est épuisable : \(R_{t+1} = R_t - pR_t\).
--- objectif
Comprendre la **règle d’Hotelling**, puis trouver l’innovation nécessaire pour que le revenu par tête continue de croître.
--- travail
? num calcul | Selon la règle d’Hotelling, à quel prix le minerai doit-il se vendre **l’an prochain** pour que Klara soit indifférente entre extraire maintenant ou attendre ?
rappel: Prix aujourd’hui : \(p_t = 100\) écus | \(\rho = 5\,\%\) : ce que rapporte un placement | \(\dfrac{p_{t+1}}{p_t} = 1 + \rho\)
rep: ECO.hotelling(100, 0.05, 1)
unite: écus
dec: 0
piege: 95 :: Le prix doit **monter** : sinon, autant tout vendre aujourd’hui et placer l’argent.
sol: \(100 \times (1 + 0{,}05) = 105\) écus. Garder du minerai sous terre doit rapporter autant qu’un placement : \(\dfrac{p_{t+1}}{p_t} = 1 + \rho\).
? qcm meca | On prévoit que le prix n’augmentera que de 2 % par an, alors que \(\rho = 5\,\%\). Que fait une mine qui suit cette logique ?
+ Elle extrait plus vite aujourd’hui :: Oui : le minerai laissé sous terre rapporte moins qu’un placement. On le sort et on le vend. C’est logique pour la mine… et dur pour la suite.
- Elle attend :: Attendre rapporterait 2 %, vendre et placer rapporterait 5 %.
- Elle ne change rien :: Elle n’est indifférente que si le prix monte exactement de 5 %.
? num calcul | Quel progrès technique minimum \(g_A\) faut-il pour que le revenu par tête ne **baisse pas** ? \(g_A = \dfrac{\phi\,(p + n)}{\beta}\)
rappel: \(\phi = 0{,}15\) : la part de la ressource | \(\beta = 0{,}60\) : la part du travail | \(p = 2{,}88\,\%\) : le prélèvement ; \(n = 1{,}12\,\%\) : la population
rep: ECO.ressource.gAmin(D.ressource, 0.0288) * 100
unite: % par an
dec: 1
piege: 0.72 :: Tu as oublié la population : elle aussi doit se partager la ressource. \(p + n = 4\,\%\).
indice: 0,15 × (2,88 + 1,12) ÷ 0,60.
sol: \(0{,}15 \times 4 \div 0{,}60 = 1\) % par an. En dessous, Solyra s’appauvrit.
? num calcul | La direction veut accélérer : \(p = 6{,}88\,\%\). Quelle innovation faudrait-il maintenant ?
rappel: \(g_A = \dfrac{\phi\,(p + n)}{\beta}\) | \(\phi = 0{,}15\), \(\beta = 0{,}60\), \(n = 1{,}12\,\%\) | Avec \(p = 2{,}88\,\%\) : 1 % par an (question 3)
rep: ECO.ressource.gAmin(D.ressource, 0.0688) * 100
unite: % par an
dec: 1
sol: \(0{,}15 \times 8 \div 0{,}60 = 2\) % par an. Creuser plus vite, c’est obliger les ingénieurs à courir deux fois plus vite.
? tri modele | Trois leviers peuvent sauver la croissance. Associe chaque action à son levier.
cat: a=💡 Innover (g_A monte) | b=✂️ Découpler (φ baisse) | c=♻️ Renouvelable (p devient p − r)
o a | Inventer des machines qui rendent chaque travailleur plus efficace :: On augmente \(g_A\).
o b | Fabriquer autant avec deux fois moins de minerai :: La production dépend moins de la ressource : \(\phi\) diminue. Dans les données, l’intensité énergétique baisse déjà.
o c | Remplacer le charbon par des panneaux solaires :: Le soleil revient tous les matins : on remplace \(p\) par \(p - r\).
? curseur meca | Règle le **renouvellement** \(r\) pour que la croissance du revenu devienne positive, sans plus d’innovation.
plot: filon p=2.88 gA=1
param: r | 0 | 5 | 0.1 | 0 | Renouvellement r | %
but: r >= 1
repere: r=2.9
indice: dès que \(p - r\) est plus petit que \(p\), la barre à franchir descend.
sol: Avec \(r > 0\), il faut moins d’innovation pour croître. Si \(r = p\), le stock ne baisse plus du tout.
? qcm interp | Le prix d’un watt solaire et celui des batteries se sont effondrés depuis quarante ans. Qu’est-ce que cela change ?
+ Passer au renouvelable coûte de moins en moins cher : le troisième levier devient réaliste :: Oui. C’est une raison d’espérer, tirée des données. Pas une raison d’attendre.
- Cela rend le minerai inutile dès demain :: La production en dépend encore. Une transition prend du temps.
- Rien : la ressource est épuisable :: Le minerai, oui. Le soleil, non.
--- correction
1. **Règle d’Hotelling** (gestion optimale d’une ressource épuisable), puis **croissance équilibrée** avec une ressource.
2. Rendements constants (\(\alpha+\beta+\phi = 1\)). Prélèvement à taux constant \(p\). Sur le sentier de croissance équilibrée, \(g_y = g_k\).
3. \[ \frac{p_{t+1}}{p_t} = 1 + \rho \qquad g_y = \frac{\beta g_A - \phi(p+n)}{1-\alpha} \qquad g_y > 0 \iff g_A > \frac{\phi(p+n)}{\beta} \]
Ressource renouvelable : remplacer \(p\) par \(p - r\).
4. \(100 \times 1{,}05\) ; \(\dfrac{0{,}15 \times (0{,}0288 + 0{,}0112)}{0{,}60}\) ; \(\dfrac{0{,}15 \times (0{,}0688 + 0{,}0112)}{0{,}60}\).
5. - Prix de l’an prochain : **{{ECO.hotelling(100,.05,1)|0}} écus**.
- Innovation minimale : **{{ECO.ressource.gAmin(D.ressource,.0288)*100|0}} %** ; avec \(p = 6{,}88\,\%\), **{{ECO.ressource.gAmin(D.ressource,.0688)*100|0}} %**.
- Dans 50 ans, à 2,88 % par an, il restera {{ECO.ressource.stock(100,.0288,0,50)|0}} % du gisement.
6. Une ressource qui s’épuise n’interdit pas la croissance, mais elle met une **barre** à franchir chaque année. Trois façons de passer : innover, découpler, renouveler. Et plus on est impatient (\(\rho\) élevé), plus on extrait vite.
7. - Oublier \(n\) dans \(p + n\) : la population partage aussi la ressource.
- Confondre \(p\) (prélèvement) et \(p_t\) (prix) : le cours emploie la même lettre.
- Croire que la règle d’Hotelling protège la nature : elle décrit une extraction **efficace** pour le propriétaire.
--- scene lieu=mine klara=x1 sora=0.4,-3.6 mus=souvenir
klara {serious} [ecoute]: Donc il faut inventer un peu chaque année, environ un pour cent, juste pour ne pas s’appauvrir.
sora [explique]: Ou un peu moins, si une partie de l’énergie vient d’ailleurs.
klara {smirk} [hausse]: De la colline, par exemple. Du parc solaire de ma fille.
sora {smirk}: Je n’ai rien dit !
klara {tired} [soupire]: Non, mais vous faites la même tête que Maya.
* klara lache
klara {tender} [cherche]: Au fait, un vieux monsieur est arrivé hier soir. Il loge à la maison de garde, tout en haut. Il a réparé ma montre, et il dit qu’il vous attend.
sora {happy} [coeur]: C’est mon grand-père. C’est Hector !
@ gros klara
klara {worried} [bouche]: Il tousse beaucoup, vous savez.
--- suite
+ rel klara 1
Klara t’a montré son carnet : 2,88 % chaque soir, depuis trente ans. Hector est arrivé à Solyra.
=== mission 5.3 | Le choix des générations
niveau: 1
diapos: D5 p. 9 et 14
fiches: 5.2.2
statut: conforme | exacte | 1 | oui
--- aller lieu:garde | Rejoins Hector à la maison de garde | Tout au sud, en haut du chemin. Il y a de la lumière.
--- scene lieu=garde hector=fauteuil sora=0.2,2.6 mus=atelier jour=17
* hector regarde loin
@ large
~ 1.4
hector {tender} [ecoute]: Ah, te voilà enfin !
sora {happy} [coeur]: Grand-père !
*! sora va chevet
* sora assis chevet
hector {smirk} [montre]: Ne fais pas cette tête. Ce n’est qu’une petite toux.
sora {worried}: Tu es malade. Tu aurais dû rester à l’atelier.
hector {tender} [non]: L’atelier peut attendre. J’avais envie de voir la montagne avant…
~ 0.8
hector {smirk}: … avant qu’elle change trop.
@ duo hector sora
hector {serious} [explique]: Le docteur Nord m’a posé une question ce matin. Imagine une catastrophe dans cinquante ans. Combien faut-il dépenser **aujourd’hui** pour l’éviter ?
sora [pense]: Autant que ce qu’elle coûtera, non ?
hector {smirk} [precise]: Je le pensais aussi, à ton âge. Mais les économistes disent qu’un écu dans cinquante ans vaut moins qu’un écu aujourd’hui. Tout dépend d’un petit chiffre : le **taux d’actualisation**. Tu vas voir, il change tout.
--- donnees fictives | Un dommage de 100, dans cinquante ans
Dommage | \(X\) | 100, dans 50 ans
Taux d’actualisation social | \(\rho\) | 1 % ou 4 %
! \(\rho\) mesure la **préférence pour le présent** : le poids que la société donne à ceux qui ne sont pas encore nés.
> Actualiser, c’est demander : combien faudrait-il mettre de côté aujourd’hui ? \(\text{valeur} = \dfrac{X}{(1+\rho)^t}\).
--- objectif
Comprendre l’**actualisation**, mesurer son effet, et voir que le choix de \(\rho\) n’est pas un simple calcul.
--- travail
? num calcul | Avec \(\rho = 1\,\%\), combien vaut aujourd’hui un dommage de 100 qui arrivera dans 50 ans ?
rappel: \(\text{valeur} = \dfrac{X}{(1+\rho)^t}\)
rep: ECO.actualise(100, 0.01, 50)
dec: 1
piege: 50 :: Tu as retiré 1 % × 50 = 50 %. Mais c’est une croissance **composée**, à l’envers.
indice: 100 ÷ 1,01^50.
sol: \(100 \div 1{,}01^{50} \approx 60{,}8\).
? num calcul | Et avec \(\rho = 4\,\%\) ?
rappel: \(\text{valeur} = \dfrac{X}{(1+\rho)^t}\), avec \(X = 100\) et \(t = 50\) ans | Avec \(\rho = 1\,\%\) : 60,8 (question 1)
rep: ECO.actualise(100, 0.04, 50)
dec: 1
piege: -100 :: Composée, pas additionnée : 100 ÷ 1,04^50.
sol: \(100 \div 1{,}04^{50} \approx 14{,}1\). Voilà les gens « qui divisaient par sept ».
? qcm meca | Que veut dire \(\rho = 0\) ?
plot: actu rho=4
+ Chaque génération compte exactement autant que la nôtre @ rho=0 :: Oui : le poids \(1/(1+\rho)\) vaut 1 pour tout le monde. La courbe reste à 100.
- Seule notre génération compte @ rho=10 :: Ce serait un \(\rho\) immense.
- L’avenir compte **plus** que le présent @ rho=2 :: Il faudrait un \(\rho\) négatif.
? qcm modele | Quel est l’objectif d’une société qui tient compte des générations futures ?
+ Maximiser la **somme** des bien-être de toutes les générations, chacun multiplié par son poids :: \(W_t = \sum_{s \ge 0}\left(\dfrac{1}{1+\rho}\right)^s U(C_{t+s}, E_{t+s})\). Tout le monde est dans la somme, mais pas avec le même poids.
- Maximiser uniquement le bien-être de l’année en cours :: Ce serait un \(\rho\) infini.
- Garder le PIB constant pour toujours :: Le modèle parle de **bien-être**, avec l’environnement dedans.
? qcm meca | Dans la mine, que se passe-t-il si \(\rho\) augmente ?
rappel: Règle d’Hotelling (mission 5.2) : garder du minerai doit rapporter autant qu’un placement, \(\dfrac{p_{t+1}}{p_t} = 1 + \rho\)
+ On extrait plus vite :: C’est le lien avec Hotelling : plus on est impatient, moins on laisse sous terre.
- On extrait moins vite :: C’est l’inverse : préférer le présent, c’est vider plus vite.
- Rien : \(\rho\) ne concerne que le climat :: C’est le même \(\rho\) dans la règle d’Hotelling.
? qcm interp | Deux économistes sont d’accord sur tous les faits climatiques. L’un veut agir vite, l’autre lentement. Pourquoi ?
+ Ils n’utilisent pas le même \(\rho\) : c’est un choix de valeurs, pas une erreur de calcul :: Oui. Le calcul est juste dans les deux cas. La différence est morale, et il faut le dire **clairement**.
- L’un des deux s’est trompé dans la division :: Vérifie : 60,8 et 14,1 sont tous les deux exacts.
- C’est impossible : les mathématiques donnent une seule réponse :: Une seule réponse **pour un \(\rho\) donné**.
? choix avis | Hector te demande : quel poids donnerais-tu à ceux qui ne sont pas encore nés ?
* Le même que le nôtre (\(\rho\) proche de 0) | choix rho=zero | rel hector 1 :: Hector sourit. « Alors tu vas passer ta vie à te priver pour des inconnus. J’aime bien. »
* Un peu moins : ils seront sans doute plus riches que nous (\(\rho\) modéré) | choix rho=moyen | rel hector 1 :: Hector hoche la tête. « Un argument sérieux. À condition que les richesses arrivent vraiment. »
* Beaucoup moins : les pauvres d’aujourd’hui d’abord | choix rho=fort | rel hector 1 :: Hector soupire. « Un argument sérieux aussi. Demande à Nila. » Il te regarde longtemps.
--- correction
1. **Choix intertemporel** : une somme de bien-être actualisée.
2. Le poids d’une génération diminue régulièrement, d’un facteur \(1/(1+\rho)\). Le dommage est connu avec certitude.
3. \[ W_t = \sum_{s \ge 0}\left(\frac{1}{1+\rho}\right)^s U(C_{t+s}, E_{t+s}) \qquad \text{valeur d'aujourd'hui} = \frac{X}{(1+\rho)^t} \]
4. \(100/1{,}01^{50}\) et \(100/1{,}04^{50}\).
5. - \(\rho = 1\,\%\) : **{{ECO.actualise(100,.01,50)|1}}**.
- \(\rho = 4\,\%\) : **{{ECO.actualise(100,.04,50)|1}}**.
- \(\rho = 0\) : **100**.
6. Trois petits points d’écart divisent la catastrophe par plus de quatre. C’est la croissance composée, retournée contre l’avenir. Le choix de \(\rho\) décide presque de tout dans les débats sur le climat.
7. - Soustraire \(\rho \times t\) au lieu de diviser par \((1+\rho)^t\).
- Présenter \(\rho\) comme une donnée technique : c’est un **choix social**.
- Confondre ce \(\rho\) avec l’efficacité de la recherche chez Romer : même lettre, autre sens.
--- scene lieu=garde hector=fauteuil sora=chevet mus=confidence jour=18.6
hector {tired} [visage]: Tu vois, ce taux a l’air d’un simple chiffre. Mais en le choisissant, on décide combien comptent les gens qui vivront après nous.
sora {tender} [ecoute]: Pourquoi tu m’as fait venir, grand-père ? Tu avais écrit : « N’attends pas trop. »
* hector regarde bas
hector {worried} [cherche]: J’ai lu les papiers que tu m’as envoyés : les registres, et l’acte de vente d’Idéon, avec le Cercle Zéro.
~ 0.9
hector {tired} [non]: Je dois te dire quelque chose à ce sujet. Mais pas ce soir. Finis d’abord ton travail avec le docteur Nord.
sora {worried}: Tu me fais peur.
hector {smirk} [main_epaule]: Ne t’inquiète pas. Va. Je t’attends ici, la vue est belle.
--- suite
+ rel hector 1
Tu connais le secret des taux : \(\rho\) n’est pas un chiffre, c’est un regard sur ceux qui ne sont pas encore nés.
=== mission 5.4 | Le coût de la pollution
niveau: 1
diapos: D5 p. 24-31 et 33-35
fiches: 5.4 5.4.1 5.4.2 5.4.3 5.4.4 5.4.5 5.5 5.5.1 5.5.2 5.5.3
statut: conforme (fonction de dommage corrigée, D5 p. 25 et 27) | exacte | 1 | oui
--- aller lieu:climat | Monte à la station climatique | À l’est de la place. Le Dr Nord y vit presque.
--- scene lieu=climat nord=poste maya=x1 sora=0,5 mus=climat
nord {serious} [tape] >tous: Vous arrivez au bon moment. J’ai calculé la température de la Terre jusqu’en 2200. Je l’ai fait trois fois, en espérant m’être trompé.
*! sora va -2.4,-1
maya {worried} [croise]: Et alors ?
nord {tired} [non]: Je ne me suis pas trompé.
*! nord va x2
nord {serious} [explique] >tous: Imaginez une baignoire qui se remplit. Chaque année, on ajoute du carbone dans l’air, et il ne repart presque pas. La température dépend de **tout** ce qu’on a ajouté depuis le début.
sora {serious} [pense]: Alors, même si on en ajoute un peu moins chaque année…
nord {serious} [oui]: … la baignoire continue de se remplir. Plus lentement, c’est tout.
@ gros nord
nord {smirk} [front] >tous: Et attention, j’ai trouvé une erreur dans une formule officielle. Avec cette erreur, un degré de plus rendrait le monde quatre cents fois **plus riche** !
maya {surprised} [rit]: C’est une excellente nouvelle !
nord {smirk} [soupire]: Oui… sauf que c’est faux. Il manque un « 1 + » dans la formule.
--- donnees fictives (calibration du cours) | Le climat dans le modèle de Solow
Température | \(T_t = \beta \times \text{carbone accumulé}\) | \(\beta = 0{,}0018\)
Carbone accumulé en 2100 | | 2 500 unités
Dommages | \(D_t = \dfrac{1}{1+\theta_1T_t^{\theta_2}}\) | \(\theta_1 = 0{,}002384\) ; \(\theta_2 = 2\)
Usure du capital | \(\delta_t = \delta_0 + \delta_1T_t\) | \(\delta_0 = 7\,\%\) ; \(\delta_1 = 0{,}01\)
Progrès technique | \(\bar g_{A,t} = g_{A,t} - \gamma T_t\) | \(\gamma = 0{,}001\)
! On produit \(D_t\) fois ce qu’on aurait produit sans réchauffement. \(D = 1\) : aucun dommage.
! Émissions de l’année : \(\sigma_t Y_t\), avec \(\sigma_t\) qui baisse lentement.
--- objectif
Calculer le réchauffement et les dommages, montrer qu’ils **accélèrent**, puis ajouter les deux externalités oubliées.
--- travail
? num calcul | Quelle est la température (au-dessus du niveau préindustriel) pour 2 500 unités de carbone accumulé ?
rappel: \(T = \beta \times \text{carbone accumulé}\) | \(\beta = 0{,}0018\)
rep: ECO.climat.temperature(D.climat, 2500)
unite: °C
dec: 1
sol: \(0{,}0018 \times 2\,500 = 4{,}5\) °C.
? num calcul | Quelle part de la production est alors **perdue** ? (calcule \(1 - D\))
rappel: \(D = \dfrac{1}{1+\theta_1T^{\theta_2}}\) : la part qui reste | \(T = 4{,}5\) °C (question 1) | \(\theta_1 = 0{,}002384\) ; \(\theta_2 = 2\)
rep: (1 - ECO.climat.damage(D.climat, 4.5)) * 100
unite: %
dec: 1
tol: 0.15
piege: 95.4 :: 95,4 %, c’est ce qui **reste**. On cherche la part perdue.
indice: \(\theta_1T^2 = 0{,}002384 \times 20{,}25 \approx 0{,}0483\).
sol: \(D = 1/1{,}0483 \approx 0{,}954\). On perd environ **4,6 %** de la production, chaque année.
? num calcul | Et si la température double, à **9 °C** ?
rappel: \(D = \dfrac{1}{1+\theta_1T^{\theta_2}}\), avec \(\theta_1 = 0{,}002384\) et \(\theta_2 = 2\) | À 4,5 °C, on perdait 4,6 % (question 2)
rep: (1 - ECO.climat.damage(D.climat, 9)) * 100
unite: %
dec: 1
tol: 0.3
piege: 9.2 :: Tu as doublé les dommages. Mais la température est au **carré**.
sol: \(\theta_1 \times 81 \approx 0{,}193\), donc \(D \approx 0{,}838\) : on perd **16,2 %**. Deux fois plus chaud, mais plus de trois fois plus de dégâts.
? qcm modele | La diapositive du cours écrit \(D_t = \dfrac{1}{\theta_1T_t^{\theta_2}}\), sans le « 1 + ». Pourquoi est-ce impossible ?
+ Avec \(T = 1\), on trouverait \(D \approx 419\) : le réchauffement multiplierait la richesse par 419 :: Oui. La version correcte vient de l’article que le cours cite (Tsigaris et Wood, 2016). *À confirmer avec l’enseignant avant l’examen.*
- Parce qu’on ne peut pas diviser par une température :: On peut très bien. C’est le résultat qui est absurde.
- Ce n’est pas impossible : le climat rend riche :: Une formule peut être bien recopiée et fausse. Il faut toujours essayer une valeur simple.
? num calcul | Avec \(T = 3\) °C, quel est le nouveau taux d’**usure du capital**, \(\delta_t\) ?
rappel: \(\delta_t = \delta_0 + \delta_1T_t\) | \(\delta_0 = 7\,\%\) : l’usure normale ; \(\delta_1 = 0{,}01\) : un point de plus par degré
rep: ECO.climat.depreciation(D.climat, 3) * 100
unite: % par an
dec: 0
sol: \(7\,\% + 0{,}01 \times 3 = 10\,\%\) par an. Tempêtes, inondations, sécheresses : les machines et les ponts s’usent plus vite. Et le progrès technique perd \(0{,}001 \times 3 = 0{,}3\) point.
? qcm meca | Regarde l’effet des deux externalités supplémentaires sur le revenu perdu.
plot: climat dec=1.75 fb=0
+ Elles changent tout : la perte dépasse un quart du revenu en 2100, et plus de la moitié en 2200 @ fb=1 :: Oui. L’externalité sur le **progrès technique** est la plus forte : elle agit chaque année, comme un intérêt composé.
- Elles ajoutent presque rien @ fb=0 :: Coche l’autre réponse pour comparer les échelles.
- Elles réduisent les dommages @ dec=4 fb=0 :: Ce qui réduit les dommages, c’est de décarboner plus vite.
? qcm interp | Le cours montre une courbe de **Kuznets environnementale** : les émissions montent, puis redescendent avec la richesse. Peut-on attendre tranquillement ?
plot: kuznets
+ Non : même quand les émissions **baissent**, le carbone continue de s’accumuler et la température de monter :: C’est le piège le plus courant. Le flux diminue, le stock augmente encore.
- Oui : une fois riches, le problème se règle seul :: Entre-temps, le stock a doublé. Et les dommages aussi.
- Oui : la courbe prouve que la croissance est propre :: Elle prouve que les émissions finissent par baisser dans la **simulation**. Pas que les dégâts disparaissent.
--- correction
1. **Modèle de Solow environnemental** : fonction de dommage inspirée de Nordhaus (2008), cadre de Tsigaris et Wood (2016).
2. La température est proportionnelle au carbone **cumulé**. L’intensité carbone \(\sigma_t\) baisse avec le temps. Les dommages réduisent la production de chaque année.
3. \[ \mathcal{ET}_t = \sigma_tY_t \qquad T_t = \beta\left(C_0 + \sum_{i=0}^{t}\mathcal{ET}_i\right) \qquad D_t = \frac{1}{1+\theta_1T_t^{\theta_2}} \]
\[ \delta_t = \delta_0 + \delta_1T_t \qquad \bar g_{A,t} = g_{A,t} - \gamma T_t \]
4. \(T = 0{,}0018 \times 2\,500\) ; \(D = \dfrac{1}{1 + 0{,}002384 \times 4{,}5^2}\) ; \(D = \dfrac{1}{1 + 0{,}002384 \times 9^2}\).
5. - \(T =\) **{{ECO.climat.temperature(D.climat,2500)|1}} °C**, perte de **{{(1-ECO.climat.damage(D.climat,4.5))*100|1}} %**.
- À 9 °C : perte de **{{(1-ECO.climat.damage(D.climat,9))*100|1}} %**.
- À 3 °C : \(\delta =\) **{{ECO.climat.depreciation(D.climat,3)*100|0}} %**.
- Simulation du cours : 5,5 % de pertes en 2100, 17 % en 2200. Avec les trois effets réunis : environ 27 % en 2100 et plus de 60 % en 2200.
6. Les dommages sont **non linéaires** : ils accélèrent. Dans la version simple, le niveau de vie continue de monter, mais il reste **sous** la trajectoire sans réchauffement. Avec les deux autres externalités, la croissance elle-même peut devenir négative.
7. - Oublier le « 1 + » de la fonction de dommage.
- Confondre le **flux** (émissions de l’année) et le **stock** (carbone accumulé).
- Répéter, comme la diapositive D5 p. 31, que les dommages touchent « le taux mais pas le niveau » : le niveau reste bien **inférieur** au scénario sans dommages.
--- scene lieu=climat nord=x2 maya=x1 klara=0,5 cache=klara sora=-2.4,-1 mus=climat
nord {tired} [soupire] >tous: Je montre ces courbes depuis dix-neuf ans. Les gens applaudissent. Et puis ils vont déjeuner.
# son door
*! klara entre centre
maya {surprised}: Maman ? Qu’est-ce que tu fais là ?
klara {serious} [croise]: Je suis venue voir, moi aussi.
~ 0.7
klara {worried} [montre_haut] >nord: C’est cette courbe-là ? Celle qui monte à la fin ?
nord {serious} [oui]: Oui.
@ gros klara
klara {tired} [compte] >maya: En 2100… ma petite-fille aurait quatre-vingts ans.
maya {surprised} [bouche]: Tu n’as pas de petite-fille.
klara {tender} [hausse]: Non. Pas encore.
~ 1
klara {serious} [regarde_montre] >tous: Le conseil vote demain. Je veux entendre **toutes** les solutions. Même celles que je n’aime pas.
--- suite
+ rel klara 1
+ rel maya 1
+ rel nord 1
Klara a monté l’escalier de la station pour la première fois en dix-neuf ans. Demain, le conseil vote.
=== mission 5.5 | La transition
niveau: 1
diapos: D5 p. 19-22 et 37-46
fiches: 5.5.4 5.5.5 5.5.6 5.5.7 5.6 5.6.1
statut: conforme | exacte | 1 | oui
--- aller lieu:conseil | Le Conseil régional se réunit | C’est le jour du vote.
--- scene lieu=conseil klara=siege1 maya=tribune nord=siege6 sora=0.2,5.6 mus=important jour=14
*! sora va poste
maya {serious} [explique] >tous: La mine rapporte de l’argent, mais elle salit la rivière et l’air. Et ça, personne ne le paie. Ce sont les voisins, et plus tard les enfants, qui en souffrent.
klara {serious} [croise]: Donne-moi un chiffre.
maya {determined} [precise]: Quinze écus par tonne de minerai.
nord {smirk} [precise] >tous: C’est juste, j’ai vérifié. Un coût qu’on fait supporter aux autres sans le payer, ça s’appelle une **externalité**.
@ gros klara
klara {angry} [table] >tous: Et si nous payons, mais pas les vallées voisines ? Nos clients iront chez elles, et l’air sera **aussi sale**.
sora {serious} [pense] >tous: C’est une très bonne objection. Il faut y répondre sérieusement.
--- donnees fictives, avec un repère du cours | Le dossier du vote
Coût de production d’une tonne | | 40 écus
Dommage causé aux autres | | 15 écus par tonne
Quantité produite aujourd’hui | | 60 ; demande : \(p = 100 - q\)
Effort climatique d’une région | coût pour elle : 6 | bénéfice pour **chacune** des 10 régions : 2
Repère du cours : Covid-19 | activité −30 à −40 % sur un trimestre | émissions de CO₂ : moins de −20 %
! Les entreprises réagissent au prix qu’elles paient.
! Le climat est **global** : une tonne évitée ici profite à tout le monde.
--- objectif
Choisir et chiffrer les **outils** d’une politique environnementale, comprendre les limites de la décroissance, et résoudre le problème du **passager clandestin**.
--- travail
? num calcul | De combien doit être la **taxe pigouvienne** pour que la mine paie le vrai coût de chaque tonne ?
rappel: Produire une tonne coûte 40 écus à la mine | Chaque tonne cause 15 écus de dommage aux autres
rep: ECO.pigou(D.pigou).tax
unite: écus par tonne
dec: 0
piege: 55 :: 55, c’est le coût **total** pour la société. La taxe ajoute seulement la partie que la mine ne paie pas.
sol: La taxe vaut le dommage : 15 écus. Le coût privé (40) devient égal au coût social (55). On dit qu’on **internalise** l’externalité.
? num calcul | Avec cette taxe, le prix passe à 55. Quelle quantité est alors vendue ? (\(p = 100 - q\))
rappel: 55 : 40 écus de production + 15 écus de taxe (question 1) | Aujourd’hui, sans taxe : 60 tonnes à 40 écus
rep: 100 - 55
unite: tonnes
dec: 0
piege: 60 :: C’est la quantité **avant** la taxe.
sol: \(100 - 55 = 45\). Quinze tonnes de moins. La mine ne ferme pas, elle ralentit.
? tri modele | Quel **outil** est-ce ?
cat: t=💰 Taxe ou subvention (on agit sur le prix) | q=🎫 Quota (on agit sur la quantité) | n=📏 Norme (on impose une règle)
o t | Une taxe carbone de 15 écus la tonne :: Un outil à la Pigou : décourager ce qui nuit.
o t | Une aide pour chaque panneau solaire installé :: Pigou dans l’autre sens : encourager ce qui aide.
o q | Un nombre fixe de droits à polluer, que les entreprises échangent :: C’est le principe du marché du carbone européen. S’il y a trop de droits, il ne sert à rien.
o n | Interdire les chaudières trop polluantes :: Il faut contrôler, et sanctionner : c’est coûteux.
o t | Faire payer le carbone contenu dans les produits **importés** :: C’est l’ajustement carbone aux frontières. Il répond à l’objection de Klara : la vallée d’à côté paie aussi.
? num calcul | Une région qui agit **seule** dépense 6 et reçoit 2. Quel est son gain net ?
rep: ECO.clandestin(D.clandestin).alone
dec: 0
piege: 4 :: Attention au signe : elle paie plus qu’elle ne reçoit.
sol: \(2 - 6 = -4\). Seule, elle perd. Alors chacune attend que les autres commencent : c’est le **passager clandestin**.
? num calcul | Et si les **dix** régions agissent ensemble, quel est le gain net de chacune ?
rappel: Chaque effort coûte 6 à la région qui le fait | Il rapporte 2 à **chacune** des 10 régions | Seule, une région perdait 4 (question 4)
rep: ECO.clandestin(D.clandestin).together
dec: 0
sol: \(10 \times 2 - 6 = 14\). Tout le monde gagne beaucoup, à condition que tout le monde joue.
? multi meca | La **décroissance** (réduire volontairement l’activité) rencontre trois contraintes dans le cours. Lesquelles ?
+ L’acceptabilité politique, surtout vis-à-vis des régions pauvres :: comment dire à Nox de renoncer à ce qu’elle n’a jamais eu ?
+ L’efficacité : pendant le Covid-19, l’activité a chuté de 30 à 40 % et les émissions de moins de 20 % :: réduire l’activité ne réduit pas les émissions dans la même proportion.
+ La méthode : avec quels outils, et qui décide ? :: c’est la troisième contrainte.
- Elle est interdite par les lois de l’économie :: aucune loi ne l’interdit. Elle pourrait même s’imposer toute seule, si la nature s’en charge.
? qcm interp | Quelle conclusion le cours tire-t-il ?
+ Innovation et sobriété peuvent permettre une croissance non négative, mais les risques climatiques sont graves et les outils difficiles à coordonner :: Oui. Ni « tout ira bien », ni « tout est perdu ». Des outils existent. Ils demandent de se mettre d’accord.
- Le marché réglera tout tout seul :: Une externalité est justement ce que le marché ne voit pas.
- Il n’y a rien à faire :: Les outils existent, et le prix du solaire s’effondre.
? choix avis | Le conseil te demande ta recommandation. (Klara et Maya t’écoutent toutes les deux.)
* La taxe, et tout son argent sert à former les mineurs | choix transition=taxe | rel klara 1 | rel maya 1 :: Klara note : « former les mineurs ». Elle le souligne deux fois.
* Le parc solaire tout de suite, et la mine ferme en quinze ans | choix transition=parc | rel maya 2 :: Maya retient son souffle. Klara demande : « Quinze ans, pas dix ? » C’est presque un oui.
* D’abord un accord avec les autres régions | choix transition=accord | rel nord 2 :: Nord se redresse. « Dix-neuf ans que j’attends qu’on dise ça avant le déjeuner. »
--- correction
1. **Économie des externalités** : taxe à la Pigou, quotas, normes ; puis problème d’**action collective**.
2. Le dommage est constant (15 par tonne). La demande est \(p = 100 - q\). Le bénéfice climatique est le même pour les dix régions.
3. \[ \text{taxe} = \text{coût social} - \text{coût privé} \qquad \text{gain seul} = b - c \qquad \text{gain ensemble} = N\,b - c \]
4. \(55 - 40\) ; \(100 - 55\) ; \(2 - 6\) ; \(10 \times 2 - 6\).
5. - Taxe : **{{ECO.pigou(D.pigou).tax|0}} écus** ; quantité : 60 → **45 tonnes**.
- Seule : **−4**. Ensemble : **+{{ECO.clandestin(D.clandestin).together|0}}**.
6. La taxe agit sur le **prix**, le quota sur la **quantité**, la norme sur les **comportements**. Tous cherchent à faire payer l’externalité à celui qui la cause. Pour une pollution locale, une région peut agir seule. Pour le climat, chacune est tentée d’attendre les autres : il faut une **coopération**, et une réponse à la question de l’équité : qui doit faire le plus d’efforts ?
7. - Fixer la taxe au coût total (55) au lieu du dommage (15).
- Croire que la taxe idéale réduit la production à zéro.
- Oublier que des quotas trop nombreux ne servent à rien, comme en Europe avant 2017.
- Confondre « je perds si j’agis seul » et « agir est inutile ».
--- scene lieu=conseil klara=siege1 maya=tribune nord=siege6 sora=poste mus=espoir jour=16
~ 0.8
* klara debout
klara {serious} [compte]: J’ai réfléchi toute la nuit. La mine peut encore durer trente ans. C’est assez pour apprendre un autre métier, si on commence **maintenant**.
@ gros maya
maya {surprised} [coeur]: Maman…
*! klara va maya
klara {determined} [precise]: Je vote pour le parc solaire. Mais à une condition : chaque mineur doit avoir un nouveau travail garanti avant de partir. **Tous**, sans exception.
maya {happy} [serre_main]: Tous. Promis.
klara {tender} [main_epaule]: Et tu mettras un banc là-haut. J’ai mal aux genoux.
nord {tender} [essuie_larme] >tous: Excusez-moi… j’ai une poussière dans l’œil.
@ large
~ 1.2
--- suite
+ rel klara 1
+ rel maya 1
+ eco solyra dec=0.03 r=0.012 gA=0.014
Le premier parc solaire est financé. Klara négocie, ligne par ligne, le calendrier de la transition.
La nuit tombe. Il y a de la lumière à la maison de garde.
=== scene fin lieu=garde hector=fauteuil sora=0.2,3 cache=sora jour=22.4 mus=silence sobre=1 garde=1
# tictac 0.18
@ large
~ 2.2
* sora apparait 0.2,3
*! sora va chevet lent
sora {tender} [tasse]: Ça y est, grand-père. Maya va pouvoir construire son parc solaire. Klara n’est pas ravie, mais elle a dit oui.
hector {tired}: C’est bien. Mais ce n’est pas une victoire facile.
sora {smirk}: Avec toi, ce n’est jamais facile.
hector {serious} [compte]: Il y a les emplois d’aujourd’hui. Il y a la pollution qui s’accumule. Et il y a ceux qui ne sont pas encore nés, et qui ne peuvent pas voter. Même avec de bons calculs, il faut choisir.
* sora assis chevet
~ 0.8
*! hector donne dossier sora
hector {tired} [-]: {nom}… le cercle, dans tes papiers, je le connais. Ta mère, Elena, travaillait avec eux.
@ gros sora
sora {surprised} [-]: Avec le Cercle Zéro ?
hector {tired} [oui]: Oui. Au début, leur idée était bonne : aider les pays à mieux s’entendre, pour éviter des crises. Ils avaient vu trop de gens souffrir pour rien.
sora {serious} [-]: Et ensuite ?
hector {serious} [non]: Ensuite, ils ont cru qu’en possédant toutes les données, ils pouvaient décider à la place de tout le monde. Mais personne ne peut tout savoir. Et les gens ne sont pas des chiffres : ils réagissent, ils changent, ils résistent.
* sora lache
sora {sad} [-]: Tu savais qu’elle était avec eux, depuis tout ce temps ?
@ gros hector
hector {sad} [-]: Oui. J’espérais qu’elle finirait par les quitter.
* hector tient medaillon
~ 2
sora {sad} [-]: Tu aurais pu me le dire.
hector {sad} [oui]: J’aurais dû. Je voulais d’abord te laisser comprendre le monde. Pour ta mère, je pensais avoir encore le temps.
sora {sad} [-]: Je ne sais pas si je pourrai lui pardonner.
hector {tender} [-]: Tu n’as pas besoin de décider ce soir.
* hector lache
@ duo hector sora
* hector tend2
~ 1.2
hector {tender} [-]: Promets-moi une seule chose. Essaie de la comprendre. Mais comprendre quelqu’un, ça ne veut pas dire lui donner raison.
sora {tender} [-]: Je te le promets.
hector {peace} [-]: Alors le carnet est à toi. Et les lettres aussi. Tu les liras quand tu seras {prêt|prête}.
@ large
* hector humeur peace
* hector lache
~ 2.4
# tictac 0.1
* sora regarde hector
~ 2.6
# tictac 0.04
~ 2.2
# noir 3
# tictac 0
~ 1.6
+ indice elena
+ lettre l1
=== scene matin at=2,-58,3.14 klara=2.6,1.6 maya=1.6,2.2 sora=0,-0.6 jour=6.9 mus=silence sobre=1 fondu=2.6
@ large
~ 2
klara {sad} [-] >sora: On gardera la maison comme il l’a laissée. Avec la fenêtre ouverte.
maya {sad} [coeur] >sora: Avant-hier, il a réparé l’horloge de la gare. Elle n’avait jamais été à l’heure.
~ 1
sora {sad} [-] >tous: Merci.
*! sora va 0,-7 lent
@ gros sora
# son tic
~ 1.2
sora {sad} [medaillon_] >loin: Pierre, le long terme, est toujours là. Mais maintenant, c’est l’autre cadran qui bat. Celui de Mercure.
~ 2
`);
