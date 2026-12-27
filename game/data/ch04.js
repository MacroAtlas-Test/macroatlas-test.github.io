/* Chapitre 4 : Idéon, la valeur d'une idée */
window.MV.POINTS.ideon = { jardin: [2, 6, 0], quai: [0, -60, 3.14] };
window.MV.chapitre(4, {
  id: 'ideon', nom: 'Idéon', sous: 'La valeur d’une idée', acte: 'I', couleur: '#6a5acd',
  desc: 'Des tours de verre, des pelouses rondes et des laboratoires qui ne dorment pas. Ici, on fabrique ce qui ne se voit pas : des idées.',
  horizon: 'Le sentier de croissance équilibrée de Romer, puis le moyen terme des capitaux (moins de 30 ans).',
  eco: { sR: 0.1, A: 100, ouvert: 0 },
  indic: (p, E) => { const d = Object.assign({}, E.D.romer, { researchShare: p.sR, knowledge0: p.A }), g = E.romer.path(d, 0)[0].g; return [
    { t: 'Part des chercheurs \\(s_R\\)', v: p.sR, f: MV.pct(p.sR, 0), h: 'pierre', d: 'La part de la population qui cherche des idées au lieu de produire des biens.' },
    { t: 'Croissance des idées \\(g_A\\)', v: g, f: MV.pct(g), h: 'pierre', d: 'À long terme, elle rejoint la croissance de la population : 1 % par an.' },
    { t: 'Stock d’idées \\(A\\)', v: p.A, f: MV.fr(p.A), h: 'pierre', d: 'Tout ce que l’on sait faire. Une idée ne s’use pas quand on s’en sert.' },
    { t: 'Rendement local du capital', v: E.ouverte.rAut(E.D.capitaux), f: MV.pct(E.ouverte.rAut(E.D.capitaux), 0), h: 'pierre', d: 'Ce que rapporterait une machine de plus dans un pays qui en a peu.' }]; },
  plot: p => ['romer', { sR: p.sR }]
}, String.raw`
=== indice acte | Un nom sur un acte de transfert | zero
Huit laboratoires d’Idéon ont été achetés par la Fondation Pérenne. Sur l’acte de vente du laboratoire Ambre, on a oublié d’effacer une ligne : « Le vrai propriétaire : **Cercle Zéro** ».
Pour la première fois, le cercle a un nom. Acheter des laboratoires est légal. Cacher qui les achète, c’est autre chose.
=== mission 4.1 | Une idée, plusieurs utilisateurs
niveau: 1
diapos: D4 p. 4 et 8
fiches: 4.1 4.1.1 4.1.3
statut: conforme | exacte | 1 | oui
--- aller lieu:mara | Va voir la chercheuse Mara, à Idéon | Son laboratoire est au sud du grand jardin rond.
--- scene lieu=mara mara=x1 sora=0,5.6 mus=etude2 jour=21.5
* mara devant microscope
* mara tient table
* mara absorbe
@ large
~ 1.4
*! sora va -4.4,2.6
mara {tired} [-]: Pas maintenant ! Je compte mes cellules. Si je lève la tête, je dois tout recommencer.
sora [ecoute]: Je peux attendre.
~ 0.9
* mara lache
* mara remarque 0.42
mara {happy} [victoire]: **Quarante et une !** Ça marche ! … Oh, pardon. Je ne vous avais pas {vu|vue}.
sora {happy} [salut]: Je m’appelle {nom}. C’est Maren, de Forgédon, qui m’envoie.
mara {tender} [serre_main]: Moi, c’est Mara. Je cherche un médicament contre une maladie grave, la fièvre grise. Ça fait onze ans que je cherche. Et ce soir, pour la première fois, ça marche !
@ gros mara
mara {happy} [coeur]: Vous vous rendez compte ? Pour l’instant, je suis la seule au monde à connaître la formule. Mais si je l’écris au tableau, tout le monde la connaîtra. Et **moi**, je ne l’aurai pas perdue !
sora {surprised} [pense]: Donc une idée, ce n’est pas comme une machine.
mara {smirk} [oui]: Exactement. Si je vous prête mon microscope, je ne l’ai plus. Si je vous donne ma formule, on est deux à l’avoir. C’est ça, la force des idées.
--- donnees fictives | Le traitement de Mara
Recherche, une fois pour toutes | \(\bar C\) | 900 millions d’écus
Fabrication d’une dose | \(c\) | 10 écus
Doses vendues | \(Y\) | 1 million, puis 10 millions
! **Bien rival** : si je l’utilise, tu ne peux pas l’utiliser en même temps. **Bien non rival** : on peut être mille à s’en servir à la fois.
> Le coût moyen d’une dose : \(C_M = \dfrac{\bar C}{Y} + c\).
--- objectif
Distinguer biens **rivaux** et **non rivaux**, puis montrer pourquoi une idée coûte de moins en moins cher quand elle est partagée.
--- travail
? tri meca | Rival ou non rival ?
cat: r=🧱 Rival | n=💡 Non rival
o r | Un microscope :: Si Mara regarde dedans, personne d’autre ne peut le faire en même temps.
o n | La formule chimique du traitement :: Mille laboratoires peuvent l’appliquer le même jour.
o r | Une dose de médicament :: Une fois avalée, elle ne soigne plus personne d’autre.
o n | Le théorème de Pythagore :: Il sert depuis 2 500 ans, et il n’est toujours pas usé.
o r | Une heure de travail de Mara :: Elle ne peut pas être dans deux laboratoires à la fois.
o n | Un logiciel :: On le copie sans l’enlever à personne.
? num calcul | Si l’on ne vend que **1 million** de doses, quel est le coût moyen d’une dose ?
rappel: Recherche, payée une seule fois : 900 millions d’écus | Fabrication : 10 écus par dose | \(C_M = \dfrac{\bar C}{Y} + c\)
rep: ECO.coutMoyen(900, 10, 1)
unite: écus
dec: 0
piege: 900 :: Tu as oublié les 10 écus de fabrication.
piege: 10 :: 10, c’est le coût **marginal** : le coût d’une dose de plus. Il faut aussi partager la recherche.
sol: \(900 \div 1 + 10 = 910\) écus la dose.
? num calcul | Et avec **10 millions** de doses ?
rappel: Recherche : 900 millions ; fabrication : 10 écus par dose | \(C_M = \dfrac{\bar C}{Y} + c\) | Avec 1 million de doses : 910 écus (question 2)
rep: ECO.coutMoyen(900, 10, 10)
unite: écus
dec: 0
piege: 91 :: Tu as divisé aussi les 10 écus. Eux, on les paie à **chaque** dose.
sol: \(900 \div 10 + 10 = 100\) écus. La recherche est la même : on la partage entre dix fois plus de malades.
? qcm modele | Que fait le coût moyen quand les ventes augmentent ? Déplace le point.
rappel: 1 million de doses : 910 écus la dose (question 2) | 10 millions de doses : 100 écus (question 3) | 10 écus : fabriquer une dose de plus
plot: cm prix=120 q=10
+ Il baisse et se rapproche du coût marginal, sans jamais l’atteindre @ q=28 :: Oui : \(\bar C / Y\) devient minuscule, mais il en reste toujours un peu. C’est la signature d’un bien-idée.
- Il augmente : produire plus coûte plus @ q=5 :: Le coût **total** augmente. Le coût **moyen**, lui, baisse.
- Il est constant : 10 écus @ q=16 :: Ce serait vrai sans la recherche.
? qcm interp | Au chapitre précédent, le progrès technique « tombait du ciel ». Qu’est-ce qui change ici ?
+ On explique d’où il vient : des gens cherchent des idées, et cela a un coût :: C’est toute la différence entre un progrès **exogène** (Solow) et un progrès **endogène** (Romer).
- Rien : le progrès technique tombe toujours du ciel :: Onze ans de nuits blanches, ce n’est pas vraiment le ciel.
- Les idées remplacent complètement les machines :: Non : il faut toujours des machines et des bras pour produire les doses.
--- correction
1. **Économie des idées** : biens non rivaux, coût fixe et coût marginal.
2. La recherche est payée une seule fois. La fabrication coûte toujours 10 écus par dose. Les idées sont non rivales, les doses sont rivales.
3. \[ C_M = \frac{\bar C}{Y} + c \]
4. \(900/1 + 10\), puis \(900/10 + 10\) (en écus, avec \(\bar C\) et \(Y\) en millions).
5. - 1 million de doses : **{{ECO.coutMoyen(900,10,1)|0}} écus**.
- 10 millions de doses : **{{ECO.coutMoyen(900,10,10)|0}} écus**.
- 100 millions : {{ECO.coutMoyen(900,10,100)|0}} écus.
6. Plus une idée sert, moins elle coûte **par personne**. C’est pourquoi un grand marché encourage les inventeurs. Et c’est aussi pourquoi il est si tentant d’attendre que **quelqu’un d’autre** paie la recherche.
7. - Confondre coût moyen et coût marginal.
- Dire que « le médicament est non rival » : c’est la **formule** qui l’est, pas la pilule.
- Croire qu’une idée est gratuite à produire parce qu’elle est gratuite à copier.
--- scene lieu=mara mara=x3 sora=0.6,2.6 mus=mystere jour=22.6
* mara tient tablette
mara {worried} [tablette_]: Le problème, c’est l’argent. Pour trouver ce médicament, il faut dépenser neuf cents millions. Pour le copier, presque rien.
sora [hausse]: Quelqu’un t’aide à payer tes recherches ?
mara {serious} [non]: Non, je n’ai que des dettes. Mais la Fondation Pérenne m’appelle tous les lundis. Elle a déjà acheté huit laboratoires, et elle veut le mien.
sora {serious}: Et tu réponds quoi ?
@ gros mara
mara {determined}: Je réponds « lundi prochain ». Mais je ne tiendrai plus très longtemps.
--- suite
+ rel mara 1
Le traitement de Mara existe. Reste à savoir qui paiera la recherche, et qui en profitera.
=== mission 4.2 | Le laboratoire de Romer
niveau: 1
diapos: D4 p. 13-14 et 21-27
fiches: 4.2 4.2.1 4.2.4 4.2.6 4.2.7 4.2.8
statut: conforme | exacte | 1 | oui
--- aller npc:mara | Retrouve Mara dans son laboratoire | Elle dort peu. Elle est sûrement déjà debout.
--- scene lieu=mara mara=x2 sora=2.4,4 mus=science jour=9.5
* mara boit
mara {happy} [compte]: J’ai imaginé un pays très simple. Mille habitants : neuf cents fabriquent des objets, et cent cherchent des idées.
sora {smirk} [pense]: Et personne ne se repose ?
mara {smirk} [hausse]: C’est un modèle ! On simplifie.
*! mara va x3
mara {serious} [explique]: La Fondation affiche ce slogan : « Doublez le nombre de chercheurs, et l’économie grandira deux fois plus vite, pour toujours. »
sora {serious} [note]: Et c’est vrai ?
mara {smirk} [invite]: C’est la bonne question ! Un économiste, Paul Romer, a étudié exactement ça. Vérifions avec son modèle.
--- donnees fictives | Une ville de mille habitants
Population | \(L_0\) | 1 000, en hausse de \(n = 1\,\%\) par an
Part des chercheurs | \(s_R\) | 10 %
Efficacité de la recherche | \(\rho\) | 0,02
Stock d’idées au départ | \(A_0\) | 100
! Cas simplifié du cours, sans externalités : \(\lambda = 1\) et \(\phi = 0\).
! Chaque chercheur trouve en moyenne le même nombre d’idées par an.
> Les nouvelles idées de l’année : \(\Delta A_t = \rho\, s_R\, L_t\). À long terme : \(g_A^* = n\) et \(A^*_t = \dfrac{\rho\, s_R\, L_t}{g_A^*}\).
--- objectif
Calculer la croissance des idées au départ et à long terme, puis vérifier la promesse de la Fondation : plus de chercheurs, est-ce plus de croissance **pour toujours** ?
--- travail
? trou modele | Complète la dynamique **apparente** des idées : le nombre de découvertes de l’année.
formule: \Delta A_t = [\tau] \times [L_{a,t}]
jetons: K_t ; \delta ; Y_t
indice: le nombre d’idées trouvées par chercheur, fois le nombre de chercheurs.
sol: \(\tau\) est le taux de découverte par chercheur, \(L_{a,t} = s_R L_t\) le nombre de chercheurs.
? num calcul | Combien de nouvelles idées la ville trouve-t-elle la première année ? (\(\rho = 0{,}02\))
rappel: \(\Delta A = \rho \times s_R \times L\) | Population \(L = 1\,000\) ; chercheurs : 10 %, donc 100 personnes
rep: 0.02 * 0.1 * 1000
unite: idées
dec: 0
piege: 20 :: Tu as pris toute la population. Seuls 10 % sont chercheurs : 100 personnes.
sol: \(0{,}02 \times 100 = 2\) idées.
? num calcul | Quel est alors le taux de croissance du stock d’idées, \(g_A = \Delta A / A\) ?
rappel: \(\Delta A = 2\) idées nouvelles (question 2) | Stock d’idées au départ : \(A_0 = 100\)
rep: ECO.romer.path(D.romer, 0)[0].g * 100
unite: % par an
dec: 0
sol: \(2 \div 100 = 2\,\%\) la première année.
? num calcul | À long terme, \(g_A^* = n = 1\,\%\). Quel est le niveau du stock d’idées sur ce sentier, pour \(L = 1\,000\) ?
rappel: \(A^* = \dfrac{\rho\, s_R\, L}{g_A^*}\) | \(\rho = 0{,}02\) ; \(s_R = 10\,\%\) | \(\rho\, s_R\, L = 2\) idées par an (question 2)
rep: ECO.romer.aStarSimple(D.romer)
unite: idées
dec: 0
piege: 2 :: Il faut encore diviser par \(g_A^* = 0{,}01\).
sol: \(A^* = \dfrac{0{,}02 \times 0{,}1 \times 1\,000}{0{,}01} = 200\) idées.
? qcm meca | On double la part des chercheurs, de 10 % à 20 %. Que devient la croissance **à long terme** ? Regarde.
rappel: À long terme : \(g_A^* = n = 1\,\%\) | \(A^* = \dfrac{\rho\, s_R\, L}{g_A^*}\) : 200 idées avec 10 % de chercheurs (question 4)
plot: romer sR=0.1
+ Elle accélère d’abord, puis revient à \(n = 1\,\%\) @ sR=0.2 :: La façade de la Fondation ment : l’effet sur la **croissance** est temporaire. Il reste un effet sur le **niveau**.
- Elle double pour toujours @ sR=0.4 :: Regarde la fin de la courbe : elle retourne toujours vers 1 %.
- Elle baisse tout de suite @ sR=0.05 :: Plus de chercheurs trouvent plus d’idées : au départ, elle monte.
? curseur modele | Le niveau du PIB par tête dépend de \((1 - s_R)\times s_R\). Trouve la part de chercheurs qui le rend **maximal**.
plot: sr
param: sR | 0.02 | 0.98 | 0.01 | 0.1 | Part des chercheurs s_R |
but: Math.abs(sR - 0.5) < 0.021
repere: sR=0.5
indice: trop peu de chercheurs : pas d’idées. Trop de chercheurs : plus personne pour s’en servir.
sol: Le maximum est à 50 %. Les chercheurs ont un **double effet** : ils augmentent \(A^*\), mais ils quittent les ateliers, d’où le \((1-s_R)\).
? qcm interp | Dans ce modèle, une population **deux fois plus grande** rend chaque habitant plus riche. Pourquoi ?
+ C’est l’**effet taille** : plus de chercheurs trouvent plus d’idées, et chaque idée sert à tout le monde :: Oui, parce que les idées sont **non rivales**. Dans la vallée de Malthus, plus de monde voulait dire plus pauvre. Ici, c’est l’inverse !
- Parce qu’il y a plus de terres par habitant :: Au contraire. Mais ici, ce n’est plus la terre qui compte.
- Parce que les salaires baissent :: Ce n’est pas le mécanisme : ce sont les idées partagées qui enrichissent.
--- correction
1. **Modèle de Romer**, cas simplifié (à connaître pour l’examen).
2. Pas d’externalités (\(\lambda = 1\), \(\phi = 0\)). La part \(s_R\) des chercheurs est constante, et la population croît au taux \(n\).
3. \[ \Delta A_t = \rho\, s_R\, L_t \qquad g_A^* = n \qquad A^*_t = \frac{\rho\, s_R\, L_t}{g_A^*} \]
\[ y^*_t = (1-s_R)\,\rho\,\frac{s_R}{g_A^*}\,L_t\left(\frac{s}{n+\delta+g_A^*}\right)^{\frac{\alpha}{1-\alpha}} \]
4. \(\Delta A = 0{,}02 \times 0{,}10 \times 1\,000\) ; \(g_{A,0} = 2/100\) ; \(A^* = 2/0{,}01\).
5. - Nouvelles idées : **2**. Croissance initiale : **{{ECO.romer.path(D.romer,0)[0].g*100|0}} %**.
- À long terme : \(g_A^* =\) **{{ECO.romer.gStar(D.romer)*100|0}} %** et \(A^* =\) **{{ECO.romer.aStarSimple(D.romer)|0}}**.
- Avec \(s_R = 20\,\%\) : \(A^* = 400\), et \((1-s_R)s_R\) passe de 0,09 à 0,16.
6. Plus de chercheurs, c’est un **niveau** plus élevé, pas une croissance plus rapide pour toujours. À long terme, il faut toujours plus de chercheurs pour garder le même rythme : la productivité de la recherche baisse, et les données américaines le montrent.
7. - Croire la façade de la Fondation : « doubler les chercheurs double la croissance ».
- Oublier que les chercheurs ne produisent pas de biens : \((1 - s_R)\).
- Confondre \(s\) (épargne) et \(s_R\) (recherche).
--- scene lieu=mara mara=x3 sora=0.6,2.6 mus=douceur jour=12
mara {happy} [applaudit]: Voilà : avec plus de chercheurs, le pays devient plus riche. Mais ensuite, il ne grandit pas plus vite pour toujours. Leur slogan est faux ! Je vais aller l’écrire sur leur mur.
sora {happy} [rit]: Tu vas te faire arrêter.
mara {smirk} [hausse]: Pour avoir corrigé une erreur ? Ce serait drôle !
@ gros mara
~ 0.5
mara {worried} [bouche]: Attends. Tu entends ? Il y a de la musique, de l’autre côté de la rue.
* mara va fenetre
mara {angry} [montre_cote]: « **Laboratoires Calque : le médicament contre la fièvre grise, à quarante écus.** » … Il vient d’ouvrir. Et il vend **ma** formule !
--- suite
+ rel mara 1
+ eco ideon A=112
Tu as démonté le slogan de la Fondation. Mais en face, quelqu’un vend déjà l’idée de Mara.
=== mission 4.3 | Le coût de la recherche
niveau: 1
diapos: D4 p. 5-11
fiches: 4.1.2 4.1.4
statut: conforme | exacte | 1 | oui
--- aller lieu:calque | Entre aux Laboratoires Calque | Juste en face du jardin, côté est. On y joue de l’accordéon.
--- scene lieu=calque calque=poste mara=0,4.6 cache=mara sora=-0.6,1.4 mus=debat
calque {happy} [invite]: Bienvenue ! Je suis Théo Calque. Je fabrique des copies de médicaments, beaucoup moins chères. Quarante écus la dose !
sora {serious} [croise]: Cette formule n’est pas à vous.
calque {smirk} [oui]: C’est vrai, elle est à Mara. Moi, je l’ai seulement lue et comprise. Je ne lui ai rien enlevé : elle l’a toujours, sa formule.
* mara entre x1 vite
mara {angry} [menace]: ONZE ANS ! J’ai travaillé onze ans pour la trouver !
calque {tender} [explique]: Je sais. Et moi, il m’a fallu onze jours pour la copier. Mais vous vendez la dose cent vingt écus. Dehors, il y a une maman qui ne peut pas payer ce prix.
@ gros mara
mara {sad} [bouche]: …
calque {serious} [nuque]: Mon petit frère est mort de la fièvre grise. Un médicament existait déjà, mais il coûtait six mois de salaire. C’est pour ça que je **copie** : pour que les gens puissent se soigner.
sora {serious} [pense]: Mais si tout le monde copie, plus personne ne paiera pour inventer.
calque {worried} [hausse]: Oui. Et un jour, il n’y aura plus rien à copier. Je le sais bien, et ça m’inquiète.
--- donnees fictives, avec un repère du cours | Deux vendeurs, un même médicament
Recherche | \(\bar C\) | 900 millions, payés par Mara seule
Fabrication | \(c\) | 10 écus la dose
Doses vendues | \(Y\) | 10 millions
Prix de Mara | \(p^*\) | 120 écus
Prix de Calque | \(p\) | 40 écus
Repère du cours : un médicament type | production 6,2 % du prix, distribution 10,2 % | recherche 40,3 %, marge 43,3 %
! Calque ne paie pas la recherche. Les patients achètent toujours le moins cher.
--- objectif
Comprendre pourquoi l’imitation **chasse** l’inventeur, à quoi sert un brevet, et ce que ce brevet **coûte** aux malades.
--- travail
? num calcul | Quel est le coût moyen d’une dose pour Mara, avec 10 millions de doses ?
rappel: Recherche : 900 millions, payés par Mara | Fabrication : 10 écus par dose | \(C_M = \dfrac{\bar C}{Y} + c\) (mission 4.1)
rep: ECO.coutMoyen(900, 10, 10)
unite: écus
dec: 0
sol: \(900/10 + 10 = 100\) écus. À 120 écus, elle gagne 20 écus par dose.
? num calcul | Mara doit s’aligner sur les 40 écus de Calque. Combien gagne-t-elle, ou perd-elle, **par dose** ? (mets le signe)
rappel: Coût moyen de Mara : 100 écus par dose (question 1) | Fabrication seule : 10 écus
rep: 40 - ECO.coutMoyen(900, 10, 10)
unite: écus
dec: 0
piege: 30 :: 30, c’est le gain de **Calque** : 40 − 10. Mara, elle, doit aussi rembourser sa recherche.
sol: \(40 - 100 = -60\) écus par dose. Plus elle soigne, plus elle se ruine.
? qcm meca | Quelle condition permet à un imitateur de chasser l’inventeur ?
rappel: Prix de Calque : 40 écus ; coût de fabrication : 10 écus | Coût moyen de Mara, recherche comprise : 100 écus (question 1)
+ \(c \le p < C_M\) : un prix au-dessus du coût marginal, mais au-dessous du coût moyen de l’inventeur :: Oui. Calque peut vivre à 40 écus. Mara, non.
- \(p > C_M\) : un prix au-dessus du coût moyen :: À ce prix-là, l’inventeur survit : c’est la condition \(c < C_M \le p^*\).
- \(p < c\) : un prix au-dessous du coût marginal :: Même Calque perdrait de l’argent sur chaque dose.
? tri modele | Inefficacité **statique** (des gens sont privés d’une idée qui existe déjà) ou **dynamique** (des idées n’existeront jamais) ?
cat: s=🚪 Statique | d=🌫️ Dynamique
o s | Avec un brevet, une malade ne peut pas payer 120 écus, alors que la dose en coûte 10. :: Le prix est au-dessus du coût marginal : l’idée existe, mais elle est rationnée.
o d | Sans brevet, plus aucun laboratoire ne finance de recherche sur la fièvre grise. :: Le traitement suivant ne sera jamais trouvé, et personne ne saura ce qui manque.
o s | Un logiciel coûte cher, alors qu’une copie de plus ne coûte rien. :: Encore un prix très au-dessus du coût marginal.
? num calcul | Dans le médicament type du cours, quelle part du prix n’est **ni** production **ni** distribution ?
rappel: Production : 6,2 % du prix ; distribution : 10,2 % | Recherche : 40,3 % ; marge : 43,3 %
rep: 100 - 6.2 - 10.2
unite: % du prix
dec: 1
piege: 40.3 :: 40,3 %, c’est seulement la recherche. Il y a aussi la marge.
sol: \(100 - 6{,}2 - 10{,}2 = 83{,}6\,\%\) : 40,3 % pour la recherche, 43,3 % de marge.
? qcm interp | « 43 % de marge, c’est du vol ! » Quel piège faut-il éviter avant de conclure ?
+ Le **biais de survie** : on ne voit que les médicaments qui ont réussi :: Oui. Environ une molécule sur 10 000 testées est prometteuse. La marge des rares succès paie aussi tous les échecs que personne ne voit.
- La marge est toujours juste :: On n’en sait rien ! Le biais de survie invite à la prudence, il ne donne pas raison aux vendeurs.
- Les chiffres du cours sont faux :: Ils sont justes. C’est l’**échantillon** qui est particulier.
? choix avis | Mara, Calque, les malades : quelle règle proposerais-tu ?
* Un brevet, mais court, puis la formule devient libre | choix brevet=court | rel mara 1 | rel calque 1 :: Mara et Calque se regardent. C’est la première fois qu’ils ne crient pas.
* Un brevet long : sans elle, rien n’existerait | choix brevet=long | rel mara 2 :: La recherche est mieux protégée. Dehors, la dame et son fils attendront plus longtemps.
* Pas de brevet : la ville paie la recherche, et la formule est à tous | choix brevet=public | rel calque 2 :: C’est une vraie solution, avec une vraie question : qui choisira les recherches à financer ?
--- correction
1. **Économie des idées** : concurrence, imitation et propriété intellectuelle.
2. L’imitateur ne paie pas \(\bar C\). Son coût d’imitation est supposé négligeable. Les acheteurs choisissent le prix le plus bas.
3. \[ \underbrace{c < C_M \le p^*}_{\text{l'inventeur survit}} \qquad \underbrace{c \le p < C_M}_{\text{l'imitateur le chasse}} \]
4. \(C_M = 900/10 + 10\) ; Mara à 40 écus : \(40 - 100\) ; Calque à 40 écus : \(40 - 10\).
5. - Mara : coût moyen **100**, donc **+20** par dose à 120 écus, et **−60** à 40 écus.
- Calque : **+30** par dose.
- Médicament type : 83,6 % du prix ne sont ni production ni distribution.
6. Le brevet résout un problème et en crée un autre. **Sans** protection, personne ne paie la recherche (inefficacité **dynamique**). **Avec** protection, des malades n’ont pas accès à une idée qui existe déjà (inefficacité **statique**). Choisir la durée d’un brevet, c’est choisir entre ces deux peines. L’autre protection possible est le **secret**, mais alors l’idée ne circule plus du tout.
7. - Croire que l’imitateur vend à perte : 40 est bien au-dessus de son coût.
- Juger la marge en oubliant les échecs (biais de survie).
- Compter les brevets pour compter les idées : le secret et la qualité leur échappent.
--- scene lieu=calque calque=poste mara=x1 sora=-0.6,1.4 mus=confidence
calque {serious} [soupire] >sora: Je vais être honnête. Si Mara arrête ses recherches, moi aussi je devrai fermer, dans deux ans.
mara {tired} [croise]: Et si j’interdis les copies, l’enfant qui attend dehors n’aura pas de médicament cet hiver.
sora {serious} [explique] >tous: Alors vous avez besoin l’un de l’autre.
@ duo mara calque
mara {smirk} [hausse] >calque: Votre musique est horrible, en tout cas.
calque {happy} [rit]: C’est une copie aussi.
~ 0.7
calque {worried} [cherche] >tous: Au fait, je dois vous dire quelque chose. La Fondation Pérenne m’a proposé beaucoup d’argent. Pas pour vendre plus. Pour que j’**arrête** de vendre.
mara {surprised} [bouche]: Elle veut acheter celle qui invente **et** celui qui copie ?
sora {serious} [pense] >tous: Donc elle ne veut pas aider la recherche. Elle veut être la seule à posséder la formule.
--- suite
+ rel mara 1
+ rel calque 1
Mara et Calque ne sont pas amis. Mais ils se parlent. Et la Fondation inquiète tout le monde.
=== mission 4.4 | La duplication des recherches
niveau: 1
diapos: D4 p. 15-20
fiches: 4.2.2 4.2.3 4.2.5
statut: conforme | exacte (démonstration de g* hors programme) | 1 | oui
--- aller lieu:brevets | Rejoins Mara à l’Office des brevets | Au nord du jardin, à gauche.
--- scene lieu=brevets mara=x2 calque=banc13 sora=0,6 mus=course
* mara tient dossier
*! sora va -1.8,-0.6
mara {angry} [dossier_]: Regarde ! Le laboratoire Ambre et le laboratoire Cobalt ont inventé le même appareil. Ils sont venus le déposer le même jour, à **quatre minutes** d’écart !
sora {surprised}: L’un a copié l’autre ?
mara {tired} [non]: Même pas ! Ils ne se connaissaient pas. Ils ont travaillé trois ans chacun, et l’un des deux a travaillé pour rien.
calque {smirk} [explique] >tous: Voilà pourquoi je préfère copier. Au moins, je sais que quelqu’un a déjà trouvé.
* mara lache
mara {serious} [compte]: Dans la recherche, il y a deux effets. Les découvertes des autres nous aident à avancer. Mais plus on est nombreux, plus on risque de chercher la même chose.
sora {happy} [oui]: Un effet qui aide, et un effet qui gêne. On peut mesurer les deux.
--- donnees fictives | Deux forces invisibles
Appui sur les idées passées | \(\phi\) | 0,5
Doublons entre chercheurs | \(\lambda\) | 0,5
Croissance de la population | \(n\) | 1 % par an
! \(\phi\) proche de 1 : les idées anciennes aident beaucoup. \(\phi = 0\) : elles n’aident pas.
! \(\lambda\) proche de 1 : presque pas de doublons. \(\lambda\) proche de 0 : tout le monde cherche la même chose.
> Dynamique **effective** : \(\Delta A_t = \rho\, A_t^{\phi}\, L_{a,t}^{\lambda}\). Chaque chercheur croit que son rendement \(\tau\) est fixe. Il ne voit pas l’effet qu’il a sur les autres : c’est une **externalité**.
--- objectif
Distinguer l’externalité **positive** de connaissance et l’externalité **négative** de duplication, puis calculer leur effet sur la croissance de long terme.
--- travail
? tri meca | Externalité **positive** ou **négative** ?
cat: p=🤝 Positive (φ) | n=💥 Négative (λ)
o p | Mara utilise une découverte publiée il y a trente ans. :: Elle est « montée sur les épaules » d’un autre : \(\phi > 0\).
o n | Ambre et Cobalt inventent le même capteur en même temps. :: C’est un doublon : \(\lambda < 1\).
o p | Un théorème sert à dix mille ingénieurs. :: Le stock d’idées \(A\) rend toute la recherche plus efficace.
o n | Cent équipes courent après le même brevet, une seule gagne. :: Quatre-vingt-dix-neuf efforts sont en partie perdus.
? num calcul | Avec \(\lambda = 0{,}5\), on **quadruple** le nombre de chercheurs. Par combien les découvertes sont-elles multipliées ?
rappel: \(\Delta A = \rho\, A^{\phi}\, L_a^{\lambda}\) : \(L_a\) est le nombre de chercheurs | \(\lambda = 0{,}5\) : il y a des doublons
rep: Math.pow(4, 0.5)
dec: 0
piege: 4 :: Ce serait vrai sans doublons (\(\lambda = 1\)).
sol: \(4^{0{,}5} = 2\). Quatre fois plus de chercheurs, seulement deux fois plus de découvertes.
? num calcul | Quel est le taux de croissance de long terme, \(g_A^* = \dfrac{\lambda\, n}{1 - \phi}\) ?
rappel: \(\lambda = 0{,}5\) : les doublons entre chercheurs | \(n = 1\,\%\) : la croissance de la population | \(\phi = 0{,}5\) : l’appui sur les idées passées
rep: ECO.romer.gStar(D.romer2) * 100
unite: % par an
dec: 1
piege: 0.5 :: Tu as calculé \(\lambda n\). Il faut encore diviser par \(1 - \phi = 0{,}5\).
sol: \(\dfrac{0{,}5 \times 1}{1 - 0{,}5} = 1\) % par an.
? num calcul | On publie mieux les résultats : \(\phi\) passe à **0,75**. Et maintenant ?
rappel: \(g_A^* = \dfrac{\lambda\, n}{1 - \phi}\) | \(\lambda = 0{,}5\) et \(n = 1\,\%\) ne changent pas | Avec \(\phi = 0{,}5\) : 1 % par an (question 3)
rep: ECO.romer.gStar(Object.assign({}, D.romer2, { knowledge: 0.75 })) * 100
unite: % par an
dec: 1
sol: \(\dfrac{0{,}5 \times 1}{1 - 0{,}75} = 2\) % par an. Partager les idées **double** la croissance de long terme.
? qcm modele | Pourquoi distingue-t-on dynamique **apparente** et dynamique **effective** ?
+ Chaque chercheur croit que son rendement est constant, mais pour la ville entière, il dépend du nombre de chercheurs et du stock d’idées :: Oui. Personne ne se trompe à son échelle. C’est l’addition qui change tout.
- La première est fausse, il faut l’oublier :: Elle décrit bien ce que voit une personne. C’est elle qui explique les décisions individuelles.
- La première est à court terme, la seconde à long terme :: Les deux décrivent la même année, vue de près ou de haut.
? qcm interp | Que faudrait-il pour réduire ces pertes, **sans** tout confier à un seul propriétaire ?
+ Publier tôt, se parler, partager les résultats et les échecs :: Cela augmente \(\phi\) et diminue les doublons. Et cela n’oblige personne à obéir à personne.
- Interdire à plus d’une équipe de travailler sur un sujet :: On évite les doublons, mais si cette équipe se trompe, plus personne ne cherche.
- Garder tous les résultats secrets :: Alors \(\phi\) s’effondre : chacun recommence tout depuis le début.
--- correction
1. **Modèle de Romer**, cas général, avec deux externalités.
2. \(\phi = 0{,}5\), \(\lambda = 0{,}5\), \(n = 1\,\%\), part des chercheurs constante. La démonstration de \(g_A^*\) est **hors programme**, mais la formule est à connaître.
3. \[ \tau = \frac{\rho A_t^{\phi}}{L_{a,t}^{1-\lambda}} \qquad \Delta A_t = \rho A_t^{\phi} L_{a,t}^{\lambda} \qquad g_A^* = \frac{\lambda\, n}{1-\phi} \]
4. \(4^{0{,}5}\) ; \(\dfrac{0{,}5 \times 1\,\%}{0{,}5}\) ; \(\dfrac{0{,}5 \times 1\,\%}{0{,}25}\).
5. - Chercheurs multipliés par 4 : découvertes multipliées par **2**.
- \(g_A^* =\) **{{ECO.romer.gStar(D.romer2)*100|0}} %** ; avec \(\phi = 0{,}75\) : **{{ECO.romer.gStar(Object.assign({},D.romer2,{knowledge:.75}))*100|0}} %**.
6. Les idées des autres nous portent (\(\phi\)), et la course nous gêne (\(\lambda\)). Dans les données américaines, la productivité de la recherche **baisse** : l’appui sur le passé est modéré et les doublons existent. Mieux partager vaut parfois mieux que chercher davantage.
7. - Inverser les rôles : \(\lambda\) proche de **1**, c’est **peu** de doublons.
- Croire que \(\lambda < 1\) rend la recherche inutile : quatre fois plus de chercheurs trouvent quand même deux fois plus.
- Confondre ce \(\lambda\) et ce \(\phi\) avec ceux des autres chapitres.
--- scene lieu=brevets mara=x2 calque=banc13 sora=-1.8,-0.6 mus=mystere
* calque debout
*! calque va 0.4,0.6
calque {worried} [montre_haut]: Il y a quelque chose de bizarre sur ce mur. Ambre, Cobalt, Verdier, Osmium… Tous ces laboratoires ont arrêté de publier leurs découvertes le même mois.
* mara cherche
mara {serious} [compte]: Ils ont tous été achetés par la Fondation ! Huit laboratoires. Et depuis, plus rien.
@ gros sora
sora {serious} [pense]: Si elle voulait aider les chercheurs à ne pas travailler pour rien, elle publierait **plus** de découvertes. Pas moins.
mara {angry} [poing]: Donc elle les **cache**. Elle achète les idées pour que personne d’autre ne les ait.
calque {worried} [nuque] >sora: Mais qui se cache derrière cette Fondation ?
sora {determined} >tous: C’est ce que je veux savoir. Suivons l’argent.
--- suite
+ rel mara 1
+ rel calque 1
Huit laboratoires, un seul propriétaire, plus aucune publication. Le stock d’idées partagé d’Idéon cesse de grandir.
=== mission 4.5 | Le paradoxe des capitaux
niveau: 1
diapos: D4 p. 29-40
fiches: 4.3 4.3.1 4.3.2
statut: conforme (sens des flux corrigé, D4 p. 33) | exacte | 1 | oui
--- aller lieu:bourse | Rejoins la Bourse des capitaux | Au nord du jardin, à droite. Mara a reçu une convocation.
--- scene lieu=bourse mara=x1 sora=0,6.6 mus=marches
*! sora va -0.6,2.2
mara {worried} [montre_haut]: Sur cet écran, chaque ligne lumineuse montre de l’argent qui passe d’un pays à un autre. Je cherche quelqu’un d’autre que la Fondation pour me prêter de l’argent.
sora [pense]: En théorie, l’argent devrait aller vers les pays pauvres : là où il y a peu de machines, une nouvelle machine rapporte beaucoup.
mara {smirk} [hausse]: Alors pourquoi personne ne vient m’en proposer ?
@ gros sora
sora {serious} [montre_haut]: Regarde bien : presque toutes les lignes vont d’un pays riche à un autre pays riche. Presque aucune ne va vers Cendréblé.
mara {surprised}: C’est le contraire de ta théorie !
sora {smirk} [oui]: Oui. Ça s’appelle le **paradoxe de Lucas**. Quand la réalité ne suit pas le modèle, il faut chercher ce que le modèle a oublié.
--- donnees fictives | Deux pays, un marché mondial
Pays émergent : capital par tête | \(k^{AUT} = 1\) | contre \(k^w = 4\) dans le reste du monde
Part du capital | \(\alpha\) | 0,5
Taux mondial et usure | \(r^w = 5\,\%\) | \(\delta = 5\,\%\)
Exportations nettes | \(NX\) | −30
Avoirs nets à l’étranger | \(F\) | −200 (le pays est endetté)
Épargne du pays | \(S\) | 100
! Les biens et les capitaux circulent librement, les travailleurs non. Même technique partout.
> **PMK** : ce que rapporte une machine de plus. \(\dfrac{r^{AUT}+\delta}{r^w+\delta} = \left(\dfrac{k^w}{k^{AUT}}\right)^{1-\alpha}\).
> **Compte courant** : \(CC = NX + r^w F\). S’il est négatif, le pays reçoit des capitaux.
--- objectif
Prédire le sens des flux de capitaux, calculer un **compte courant**, puis expliquer pourquoi la réalité contredit la prédiction.
--- travail
? num calcul | Sans échanges avec l’extérieur, quel serait le taux \(r^{AUT}\) du pays émergent ?
rappel: \(\dfrac{r^{AUT}+\delta}{r^w+\delta} = \left(\dfrac{k^w}{k^{AUT}}\right)^{1-\alpha}\) | \(k^w = 4\), \(k^{AUT} = 1\), \(\alpha = 0{,}5\) | \(r^w = 5\,\%\) : le taux mondial ; \(\delta = 5\,\%\) : l’usure
rep: ECO.ouverte.rAut(D.capitaux) * 100
unite: %
dec: 0
piege: 20 :: 20 %, c’est \(r^{AUT} + \delta\). Il faut encore retirer l’usure.
piege: 10 :: Tu as multiplié seulement \(r^w\) par 2. C’est \(r^w + \delta = 10\,\%\) qui double.
indice: \((4/1)^{0{,}5} = 2\), donc \(r^{AUT} + 5 = 2 \times (5 + 5)\).
sol: \(r^{AUT} + 5 = 20\), donc \(r^{AUT} = 15\,\%\). Une machine y rapporte trois fois plus qu’ailleurs.
? qcm meca | On ouvre les frontières. Que font les capitaux ? Déplace le point.
rappel: Dans le pays émergent, une machine rapporte 15 % (question 1) | Dans le reste du monde : 5 %
plot: pmk k=1
+ Ils entrent, jusqu’à ce que le rendement local tombe à 5 % @ k=4 :: Oui : l’argent va là où il rapporte le plus. En arrivant, il fait baisser ce rendement.
- Ils sortent du pays émergent @ k=0.6 :: Pourquoi quitter un placement à 15 % pour un placement à 5 % ? *(La diapositive D4 p. 33 contient d’ailleurs une erreur de signe : un rendement local plus élevé **attire** les capitaux.)*
- Ils ne bougent pas @ k=1 :: Avec 10 points d’écart, ils ont de bonnes raisons de voyager.
? num calcul | Calcule le compte courant du pays, \(CC = NX + r^w F\).
rappel: \(NX = -30\) : les exportations nettes | \(F = -200\) : la dette envers l’étranger | \(r^w = 5\,\%\), soit 0,05
rep: ECO.ouverte.compteCourant(-30, 0.05, -200)
dec: 0
piege: -20 :: Attention au signe : \(0{,}05 \times (-200) = -10\). Le pays **paie** des intérêts.
sol: \(-30 + 0{,}05 \times (-200) = -30 - 10 = -40\). Le pays reçoit 40 de capitaux étrangers.
? num calcul | Combien peut-il donc **investir**, \(I = S - CC\) ?
rappel: \(S = 100\) : l’épargne du pays | \(CC = -40\) : le compte courant (question 3)
rep: ECO.ouverte.investissement(100, -40)
dec: 0
piege: 60 :: Moins par moins fait plus : \(100 - (-40)\).
sol: \(100 + 40 = 140\). En économie ouverte, l’investissement peut dépasser l’épargne. En contrepartie, la dette extérieure passe de 200 à 240.
? num calcul | Un prêteur demande 7 % d’intérêt nominal, et les prix montent de 2 %. Quel est le taux **réel**, \(r = i - \pi\) ?
rep: ECO.fisher(7, 2)
unite: %
dec: 0
piege: 9 :: On soustrait l’inflation : elle rembourse une partie de la dette à la place de l’emprunteur.
sol: \(7 - 2 = 5\,\%\). C’est l’**équation de Fisher**.
? qcm modele | Ces capitaux changent-ils la croissance **de long terme** du pays ?
+ Non : ils accélèrent la transition, mais l’état stationnaire reste le même :: Oui. L’ouverture ne corrige pas une épargne trop faible ou des institutions fragiles. Elle fait gagner du temps, pas de l’altitude.
- Oui, pour toujours :: L’effet disparaît quand le rendement local rejoint le taux mondial.
- Oui, mais seulement si le pays est riche :: Pour les pays riches, l’effet est faible et plutôt négatif : les capitaux en sortent.
? tri interp | **Paradoxe de Lucas** : pourquoi les capitaux ne vont-ils pas vers les pays pauvres ? Associe chaque raison à sa famille.
cat: f=🏗️ Causes fondamentales | m=🏦 Frictions financières
o f | Les machines y coûtent plus cher, par rapport aux autres biens. :: Le prix relatif de l’investissement réduit le rendement réel.
o f | Les impôts sur le rendement y sont plus lourds. :: C’est la fiscalité : \((1-\tau)\) devant la PMK.
o f | La technique et les institutions y sont plus faibles. :: \(A\) n’est pas le même partout : c’est l’hypothèse du modèle qui tombe.
o f | Il manque des facteurs qu’on ne mesure pas : compétences, routes, réseaux. :: Une machine sans mécanicien ne rapporte pas grand-chose.
o m | Les prêteurs craignent de ne pas être remboursés. :: Le marché mondial du capital n’est pas parfait : risque de défaut, information incomplète.
--- correction
1. **Modèle de Solow en économie ouverte**, puis **paradoxe de Lucas** (1990).
2. Mobilité parfaite des biens et du capital, travail immobile, même technique partout (\(A^w = A\)). C’est justement cette dernière hypothèse que le paradoxe remet en cause.
3. \[ r_t + \delta = \alpha A_t^{1-\alpha} k_t^{\alpha-1} = PMK_t \qquad \Delta F_{t+1} = NX_t + r^w_tF_t \equiv CC_t \qquad I_t = S_t - CC_t \]
\[ \frac{r^{AUT}+\delta}{r^w+\delta} = \left(\frac{k^w}{k^{AUT}}\right)^{1-\alpha} \qquad r_t = i_t - \pi_t \]
4. \((r^{AUT}+5) = 4^{0{,}5} \times 10\) ; \(CC = -30 + 0{,}05 \times (-200)\) ; \(I = 100 - (-40)\).
5. - \(r^{AUT} =\) **{{ECO.ouverte.rAut(D.capitaux)*100|0}} %**.
- \(CC =\) **{{ECO.ouverte.compteCourant(-30,.05,-200)|0}}**, donc afflux de capitaux.
- \(I =\) **{{ECO.ouverte.investissement(100,-40)|0}}**, et la dette extérieure passe à **240**.
6. La théorie dit : les capitaux vont des riches vers les pauvres. Les données disent : l’essentiel des flux va de pays riche à pays riche. Cinq raisons l’expliquent : prix de l’investissement, fiscalité, technique et institutions, facteurs non observés, frictions financières. Quand ils arrivent, les capitaux accélèrent la **transition**, sans changer le long terme.
7. - Se tromper de signe : \(CC < 0\) veut dire que les capitaux **entrent**.
- Utiliser la condition de la diapositive D4 p. 33 telle quelle : elle contient une erreur de signe, contredite par la page suivante. *À faire confirmer par l’enseignant.*
- Oublier \(\delta\) des deux côtés du rapport.
- Croire que le paradoxe prouve que le modèle est inutile : il montre **quelle hypothèse** ne tient pas.
--- scene lieu=bourse mara=x1 calque=0,7 cache=calque sora=-0.6,2.2 mus=mystere jour=20
* calque entre x2 vite
calque {worried} [lettre]: Mara ! J’ai réussi à voir l’acte de vente du laboratoire Ambre.
mara {surprised}: Tu l’as **copié** ?
calque {smirk} [hausse]: C’est mon métier !
* calque tient dossier
*! calque va -1.6,1.6
calque {serious} [dossier_]: Le vendeur, c’est Ambre. L’acheteur, c’est la Fondation Pérenne. Et en bas de la page, il y a une ligne qu’on a oublié d’effacer.
@ gros sora
# medaillon tremble
sora {serious} [lit_]: « Le vrai propriétaire : **Cercle Zéro**. »
+ indice acte
~ 1.2
mara {worried} [bouche]: C’est quoi, le Cercle Zéro ?
* sora lache
sora {serious} [medaillon_]: Je ne sais pas encore. Mais il a effacé des rues à Lumina-Nox, des famines à Cendréblé, et proposé un prêt secret à Forgédon. Maintenant, au moins, on connaît son nom.
@ gros mara
mara {determined} [pense]: Ils viennent lundi, pour acheter ma formule. Si je la garde dans ce tiroir, ils l’auront. Mais si je la **publie**, ils ne pourront plus la cacher…
? Que dis-tu à Mara ?
- « Publie. Une idée partagée ne peut plus être enfermée. » | rel mara 2 | flag mara_tout
  mara {determined} [oui]: D’accord. Je publie tout ce qu’il faut pour fabriquer le médicament. Je garde seulement ma technique de culture : c’est elle qui paiera mes dettes.
- « Publie une partie. Protège ce qui te fera vivre. » | rel mara 2 | flag mara_partie
  mara {tender} [oui]: La formule pour tout le monde, et ma technique de culture pour moi. C’est un bon équilibre.
- « C’est ta découverte. Je te soutiendrai, quoi que tu choisisses. » | rel mara 2 | flag mara_choix
  mara {tender} [coeur]: Alors j’ai choisi. Ce soir, je publie la formule. Et je garde ma technique de culture, pour pouvoir continuer à chercher.
.
calque {surprised} [bouche]: Si tu publies tout, je n’aurai même plus besoin de copier !
mara {smirk} [rit]: Eh non. Tu vas devoir apprendre à **inventer**, mon pauvre Théo.
--- suite
+ rel mara 1
+ rel calque 1
+ eco ideon A=130
Mara publie sa molécule. La Fondation Pérenne ferme ses rideaux. Pour la première fois, tu connais le nom de ceux que tu suis : le **Cercle Zéro**.
=== scene fin at=2,6,0 mara=0,0.6 calque=1.8,0.9 sora=-0.4,-1.4 jour=6.6 mus=aube
@ large
~ 1.4
mara {tired} [etire]: Je n’ai pas dormi. À quatre heures du matin, un laboratoire à l’autre bout du monde m’a écrit. Ils ont trouvé une erreur dans ma formule. Et ils l’ont corrigée !
sora {happy}: Et c’est une bonne nouvelle ?
mara {happy} [rit]: C’est **merveilleux** ! J’ai cherché toute seule pendant onze ans. Et cette nuit, on était trois cents à chercher ensemble.
calque {smirk} [nuque]: J’ai une question. Si on mélange le médicament avec du sirop à la cerise, les enfants l’avaleraient plus facilement, non ?
@ gros mara
mara {surprised} [pense]: … Théo. C’est une idée.
calque {worried} [bouche]: Oh non.
mara {happy} [applaudit]: Et c’est **ton** idée ! Tu viens d’inventer quelque chose !
calque {worried} [front]: Ne le dis à personne. J’ai une réputation de copieur, moi.
# medaillon
sora {serious} [medaillon_] >tous: Regardez le médaillon. À Solyra, l’aiguille du long terme ne monte plus. On dirait que la ville s’épuise.
~ 0.8
sora {surprised} [lettre_] >tous: Et j’ai reçu un mot d’Hector : « Rejoins-moi à Solyra-les-Mines. J’ai quelque chose d’important à te dire. N’attends pas trop. »
@ large
~ 1.2
`);
window.MV.CAST.mara = { name: 'Mara', role: 'Chercheuse en biotechnologie', look: { sex: 'f', skin: '#b9825a', hair: 'curly', hairColor: '#2a1a12', top: 'labcoat', outfit: '#f1f4f8', accent: '#7a5acd', acc: 'glasses', legs: 'pants', pants: '#3b3560', shoes: '#22202c', body: 'slim' }, story: true };
window.MV.CAST.calque = { name: 'Théo Calque', role: 'Fabricant de génériques', look: { sex: 'm', skin: '#f0c9a8', hair: 'side', hairColor: '#8a4b2a', beard: 'mustache', top: 'suit', outfit: '#3f8f8a', accent: '#ffb347', pants: '#2a4a4a', shoes: '#1c1c1c', neck: 'bowtie', body: 'regular' }, story: true };
