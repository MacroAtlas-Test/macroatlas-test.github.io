/* Chapitre 9 : Aetheris-Fédéral, la parole donnée */
window.MV.POINTS.aetheris = { place: [0, -17, 0], sud: [0, 17, 3.14], depart: [1, 18, 3.14] };
window.MV.chapitre(9, {
  id: 'aetheris', nom: 'Aetheris-Fédéral', sous: 'La parole donnée', acte: 'II', couleur: '#3d6fb0',
  desc: 'La capitale, au centre du monde. Une balance géante, dix drapeaux, et une tour où quelqu’un regarde tout.',
  horizon: 'De la surprise d’aujourd’hui au long terme, prévision après prévision.',
  eco: { a: 104, pa: 5, yn: 100 },
  meteo: (p, E, fini) => ({ gris: fini ? 0 : 0.2 }),
  indic: (p, E) => { const q = E.oada.equilibre(E.D.oada, p.a, p.pa, p.yn); return [
    { t: 'Inflation', v: q.pi / 100, f: MV.fr(q.pi, 1) + ' %', h: 'mercure', d: 'Là où la demande croise l’offre de court terme.' },
    { t: 'Production', v: q.Y, f: MV.fr(q.Y, 1) + ' (indice)', h: 'mercure', d: '100 est la production structurelle de départ.' },
    { t: 'Inflation attendue', v: p.pa / 100, f: MV.fr(p.pa, 1) + ' %', h: 'mercure', d: 'Fixée à l’avance, par ceux qui prévoient.' },
    { t: 'Erreur de prévision', v: q.pi - p.pa, f: (q.pi - p.pa > 0 ? '+' : '') + MV.fr(q.pi - p.pa, 1) + ' point(s)', h: 'mercure', d: 'Zéro : la prévision s’est réalisée.' },
    { t: 'Production structurelle', v: p.yn, f: MV.fr(p.yn, 1) + ' (indice)', h: 'pierre', d: 'Elle ne dépend ni des prix, ni des prévisions.' }]; },
  plot: p => ['oada', { a: p.a, pa: p.pa, yn: p.yn }]
}, String.raw`
=== indice prophetie | Une prévision qui pousse dans le dos | zero
Le Cercle Zéro ne **voit** pas l’avenir. Il annonce le même chiffre partout. Les gens y croient, alors les salaires et les prix augmentent, et la Banque centrale est poussée à céder. Si elle cède, le chiffre devient vrai. Si elle tient bon, il reste faux : 3,5 % au lieu de 5 %.
C’est une **prophétie auto-réalisatrice** : une prévision qui devient vraie parce que tout le monde y croit.
=== indice dessin | Un dessin d’enfant, au dernier rang | auto inst zero
Un soleil, une maison, trois personnages. Au dos : « Pour maman. Reviens vite. » C’est ton écriture. Tu avais sept ans.
Elena a gardé ce dessin sur elle pendant toutes ces années. Ça ne t’apprend rien sur le Cercle. Mais ça t’apprend quelque chose sur **elle**.
=== lettre l4 | Dernière lettre : « Avant la dernière porte »
{Mon cher grand|Ma chère grande} {nom},
Si tu ouvres cette dernière lettre, c’est que tu as revu ta mère. J’espère que tu vas bien. Et que tu as mangé.
Elle va te montrer un vrai problème. Et ensuite, elle te proposera une mauvaise solution. Ce sera difficile de lui dire non, parce que le problème est **vrai**.
Voici la seule règle que j’aie jamais trouvée. Elle marche pour les banques, pour les États, et pour les familles.
**Demande toujours qui a promis quoi, et à qui.**
Moi, je t’avais promis la vérité sur ta mère. Je te l’ai dite avec dix ans de retard. Pardonne-moi.
*Hector*
=== mission 9.1 | L’équilibre structurel
niveau: 1
diapos: D9 p. 3-9
fiches: 9 9.1 9.1.1 9.1.2 9.1.3
statut: conforme | exacte | 1 | oui
--- aller ville:aetheris | Rejoins Aetheris-Fédéral | La capitale, au centre de la carte.
--- scene at=0,-17,0 mireille=-1.7,1.1,0.9 remi=1.9,3 jeanne=0.4,3.4 cache=jeanne sora=0.2,-6 mus=capitale jour=10
@ large
* mireille tient compte
* mireille absorbe bas
~ 1
mireille {serious} [note] >loin: Un pain, deux œufs, une orange : un écu vingt. Hier, c’était un écu **quatorze**.
* remi porte
*! remi va 1.4,1.2
* mireille remarque 0.35
remi {happy} [porte_]: Bonjour, madame Mireille ! Quelle belle journée !
mireille {smirk} [regarde_montre]: Belle, mais chère. Tout augmente !
* remi lache
*! sora va 0,-1.4
sora {happy} [salut]: Bonjour. Vous notez les prix tous les jours ?
mireille {serious} [note]: Oui, le même panier, depuis onze ans. Comme ça, je vois exactement combien tout augmente.
@ gros remi
remi {happy} [explique] >tous: Moi, l’inflation m’arrange ! J’ai emprunté pour acheter mon appartement. Les prix et les salaires montent, mais ce que je rembourse chaque mois ne change pas.
mireille {tired} [croise]: Ma retraite non plus ne change pas, mon garçon. Alors chaque mois, je peux acheter un peu moins.
~ 0.8
sora {serious} [pense] >tous: La même inflation, et deux effets opposés : elle aide Rémi, et elle appauvrit Mireille.
# son door
* jeanne apparait 0.4,3.4
*! jeanne va 0.8,1.4
jeanne {serious} [appelle]: {nom} ! On m’a fait venir ici, à la Banque fédérale. On annonce partout cinq pour cent d’inflation, et on veut que je baisse mes taux. Venez vite !
@ large
# medaillon tremble
~ 1
* sora regarde haut
sora {surprised} [medaillon_]: Attendez. Là-haut, dans la tour… Quelqu’un nous regardait.
--- aller lieu:banque | Entre à la Banque centrale fédérale | Au sud de la place ronde.
--- scene lieu=banque jeanne=poste emil=x1 sora=0,5.6 mus=analyse
emil {worried} [salut]: Bonjour ! J’ai pris le train de nuit pour vous aider. J’ai apporté tous mes calculs.
*! sora va -1.4,-0.6
jeanne {serious} [croise] >tous: Avant de parler de leurs cinq pour cent, je veux savoir une chose. Où irait cette économie si **personne** ne s’en mêlait ?
sora {happy} [pense]: Donc une fois que tout s’est calmé, et que plus personne ne se trompe sur les prix.
@ gros emil
emil {happy} [explique] >tous: Ça s’appelle l’**équilibre structurel** ! On le calcule dans l’ordre, comme on construit une maison : d’abord les murs, ensuite le toit.
jeanne {smirk} [invite]: Allez-y, montrez-nous.
--- donnees fictives | L’économie d’Aetheris, avant la rumeur
Demande agrégée | \(DA\) | \(Y = 104 - 2\pi\)
Offre de court terme | \(OACT\) | \(\pi = \pi^a + 0{,}5\,(Y - Y_n)\)
Production structurelle | \(Y_n\) | 100 (indice)
Prévision d’Emil, pour s’entraîner | \(\pi^a = \bar\pi\) | 1 %
! À long terme, \(\pi = \pi^a\) : plus personne ne se trompe.
! À court terme, \(\pi^a\) a été fixée **avant**, par les prévisionnistes. C’est une donnée.
> Marché du travail (WS-PS) → emploi \(N_n\) → production \(Y_n\) → on croise avec la demande → inflation \(\pi_n\).
plot: oada
--- objectif
Construire l’équilibre **structurel** étage par étage, puis calculer l’équilibre de **court terme** quand la prévision n’est pas la bonne.
--- travail
? ordre modele | Dans quel ordre résout-on le modèle ?
# Marché du travail (WS-PS) : on trouve l’emploi structurel
# Fonction de production : on en déduit la production structurelle
# On croise avec la demande agrégée : on trouve l’inflation structurelle
# On ajoute la prévision du moment : on calcule l’équilibre de court terme
indice: d’abord ce qui dure, ensuite ce qui bouge.
? num calcul | Quelle est l’inflation **structurelle** ? (\(DA(\pi_n) = Y_n\))
rappel: \(Y = 104 - 2\pi\) : la demande agrégée | \(Y_n = 100\) : la production structurelle
rep: ECO.oada.piN(D.oada, 104)
unite: %
dec: 0
piege: 4 :: \(104 - 100 = 4\), mais il reste à diviser par 2.
sol: \(104 - 2\pi_n = 100\), donc \(\pi_n = 2\,\%\).
? trou modele | L’inflation de court terme est un **point fixe** : elle apparaît des deux côtés. Complète.
formule: \pi_t = [\bar\pi] + [\lambda] \times \left([DA(\pi_t)] - [Y_n]\right)
jetons: \bar\pi ; \lambda ; DA(\pi_t) ; Y_n ; N_n
indice: ce qu’on attendait, plus la surprise.
sol: L’inflation dépend de la demande… qui dépend de l’inflation. On cherche le nombre qui se répond à lui-même.
? num calcul | Emil annonce \(\bar\pi = 1\,\%\). Quelle sera l’inflation **réalisée** ?
rappel: \(Y = 104 - 2\pi\) : la demande agrégée | \(\pi = \pi^a + 0{,}5\,(Y - Y_n)\) : l’offre de court terme, avec \(Y_n = 100\) | \(\pi^a = 1\,\%\) : tout le monde croit la prévision d’Emil
rep: ECO.oada.equilibre(D.oada, 104, 1).pi
unite: %
dec: 1
piege: 3 :: Tu as calculé \(1 + 0{,}5 \times (104 - 100)\). Tu as oublié que la demande **baisse** quand l’inflation monte.
piege: 1 :: Ce serait vrai si la prévision se réalisait.
indice: \(\pi = 1 + 0{,}5\,(104 - 2\pi - 100)\), donc \(2\pi = 3\).
sol: \(\pi = 1{,}5\,\%\). Emil s’est trompé d’un demi-point.
? num calcul | Et la production ?
rappel: \(Y = 104 - 2\pi\) : la demande agrégée | \(\pi = 1{,}5\,\%\) : l’inflation réalisée (question 4)
rep: ECO.oada.equilibre(D.oada, 104, 1).Y
dec: 0
piege: 104 :: 104, c’est la constante de la demande. Il faut retirer \(2\pi\).
sol: \(104 - 2 \times 1{,}5 = 101\). Un peu au-dessus de la normale : la surprise d’inflation a fait produire davantage.
? curseur meca | Aide Emil : règle sa prévision pour qu’elle se **réalise exactement**.
rappel: Avec une prévision de 1 %, l’inflation a été de 1,5 % (question 4) | L’inflation structurelle : 2 % (question 2)
plot: oada pa=1
param: pa | 0 | 5 | 0.25 | 1 | Prévision πᵃ | %
but: Math.abs(pa - 2) < 0.13
repere: pa=2
sol: Une seule valeur convient : 2 %. Les trois courbes se croisent alors au même endroit.
? qcm interp | Pourquoi peut-on calculer \(Y_n\) sans connaître l’inflation ?
+ Parce que \(Y_n\) vient du marché du travail et de la technique : ni les prix, ni la demande n’y entrent :: Voilà pourquoi l’OALT est verticale, et pourquoi on commence par elle.
- Parce que l’inflation est toujours de 2 % :: 2 %, c’est un **résultat**, avec cette demande-là.
- On ne peut pas :: Relis l’équation de Kinetik : \(\omega^* = A F'_L(N_n)/(1+m)\). Pas un prix dedans.
--- correction
1. **Modèle OA/DA**, résolu **par blocs** : structurel d’abord, conjoncturel ensuite.
2. Structurel : aucune erreur de prévision. Conjoncturel : \(\pi^a = \bar\pi\) est donnée, héritée du passé.
3. \[ \frac{A F'_L(N_n)}{1+m} = \omega^* \ \Rightarrow\ Y_n = A F(N_n) \ \Rightarrow\ DA(\pi_n) = Y_n \qquad\quad \pi_t = \bar\pi + \lambda\,\big(DA(\pi_t) - Y_n\big) \]
4. \(104 - 2\pi_n = 100\) ; \(\pi = 1 + 0{,}5\,(104 - 2\pi - 100)\).
5. - Structurel : \(\pi_n =\) **{{ECO.oada.piN(D.oada,104)|0}} %**, \(Y_n =\) **100**.
- Avec \(\bar\pi = 1\,\%\) : \(\pi =\) **{{ECO.oada.equilibre(D.oada,104,1).pi|1}} %**, \(Y =\) **{{ECO.oada.equilibre(D.oada,104,1).Y|0}}**.
6. À chaque prévision correspond un équilibre de court terme différent. Une seule prévision ne se trompe pas : celle qui vaut l’inflation structurelle. C’est le fil que l’on va tirer dans la mission suivante.
7. - Calculer la surprise avec la constante de DA, sans tenir compte de \(-2\pi\).
- Confondre \(\pi_n\) (structurelle) et \(\pi_t\) (réalisée).
- Commencer par le court terme : on ne connaît pas encore \(Y_n\).
--- scene lieu=banque jeanne=poste emil=x1 sora=-1.4,-0.6 mus=mystere
jeanne {serious} [pense]: Deux pour cent d’inflation. Rien, dans cette économie, ne mène à cinq.
emil {worried} [nuque]: C’est ce que je dis depuis un mois, et personne ne m’écoute !
sora {serious} [croise]: Alors d’où vient leur chiffre ?
~ 0.7
emil {serious} [note]: Rejoignez-moi demain au café. J’ai demandé à quelqu’un de venir nous aider.
--- suite
+ rel emil 1
+ rel jeanne 1
Sans rumeur, cette économie irait vers 2 %. Quelqu’un, quelque part, en a décidé autrement.
=== mission 9.2 | Le modèle du prévisionniste
niveau: 1
diapos: D9 p. 10-16
fiches: 9.1.4 9.1.5 9.1.6 9.1.7 9.1.8 9.1.9
statut: conforme | exacte | 1 | oui
--- aller lieu:cafe | Rejoins-les au Café des Promesses | Au nord de la place. Table du fond.
--- scene lieu=cafe nadia=siege5 emil=siege6 sora=0,4.4 mus=cafe
*! sora va -2.7,1.4
sora {surprised} [bouche]: **Nadia** ! Vous avez quitté Chronopolis ?
nadia {serious} [precise]: Pour deux jours seulement. C’est Salim qui me remplace. Il compte tout, même les pigeons !
emil {happy} [ecrit] >sora: Elle a corrigé tous mes calculs **au crayon rouge**. C’est le plus beau jour de ma vie !
nadia {surprised} [nuque]: … Il manquait une virgule.
~ 0.6
@ gros nadia
nadia {serious} [explique] >sora: Faire une prévision, ce n’est pas lire l’avenir. C’est se demander : « Quel chiffre annoncer pour qu’il soit **encore juste**, une fois que tout le monde l’aura entendu ? »
sora {surprised} [pense]: Parce que l’annonce change ce que les gens vont faire ?
emil {happy} [oui]: Exactement ! C’est ce qui rend ce métier si difficile. Et si passionnant !
--- donnees fictives | La nappe en papier
Demande prévue pour l’an prochain | \(DA^a\) | \(Y = 106 - 2\pi\)
Production structurelle prévue | \(Y_n^a\) | 100
Offre de court terme | \(OACT\) | \(\pi = \pi^a + 0{,}5\,(Y - Y_n)\)
Surprise possible n° 1 | la demande est plus forte | \(Y = 108 - 2\pi\)
Surprise possible n° 2 | la production structurelle est plus faible | \(Y_n = 98\)
! Un prévisionniste **rationnel** comprend le modèle. Il peut manquer d’informations, il ne se trompe pas de façon systématique.
> Sa règle : annoncer \(\pi^a\) telle que \(DA^a(\pi^a) = Y_n^a\).
plot: oada a=106 a0=106
--- objectif
Calculer la prévision rationnelle, puis voir ce qui se passe quand la demande, ou l’offre, **surprend**.
--- travail
? num calcul | Quelle inflation un prévisionniste rationnel annonce-t-il ? (\(106 - 2\pi^a = 100\))
rappel: \(106 - 2\pi\) : la demande prévue pour l’an prochain | 100 : la production structurelle prévue
rep: ECO.oada.piN(D.oada, 106)
unite: %
dec: 0
piege: 6 :: \(106 - 100 = 6\), puis on divise par 2.
sol: \(\pi^a = 3\,\%\).
? num calcul | Tout se passe comme prévu. Quelle est la production ?
rappel: \(Y = 106 - 2\pi\) : la demande | \(\pi^a = 3\,\%\) : la prévision (question 1)
rep: ECO.oada.equilibre(D.oada, 106, 3).Y
dec: 0
piege: 106 :: Il faut retirer \(2\pi = 6\).
sol: \(106 - 2 \times 3 = 100 = Y_n\). La prévision se réalise, et la production est à son niveau structurel. **Information parfaite.**
? num calcul | Surprise n° 1 : la demande est en fait \(Y = 108 - 2\pi\). Tout le monde attendait 3 %. Quelle est l’inflation ?
rappel: 3 % : la prévision de la question 1 | \(\pi = \pi^a + 0{,}5\,(Y - Y_n)\) : l’offre de court terme, avec \(Y_n = 100\)
rep: ECO.oada.equilibre(D.oada, 108, 3).pi
unite: %
dec: 1
piege: 4 :: 4 %, c’est là où l’on ira **ensuite**, quand les prévisions auront été corrigées.
indice: \(\pi = 3 + 0{,}5\,(108 - 2\pi - 100)\), donc \(2\pi = 7\).
sol: 3,5 %, et une production de 101. La demande a surpris : plus d’activité **et** plus d’inflation que prévu.
? num calcul | Surprise n° 2 : la demande est bien \(106 - 2\pi\), mais la production structurelle n’est que de **98**. Quelle est la production ?
rappel: \(\pi^a = 3\,\%\) : la prévision de la question 1 | \(\pi = \pi^a + 0{,}5\,(Y - Y_n)\) : l’offre de court terme, avec maintenant \(Y_n = 98\)
rep: ECO.oada.equilibre(D.oada, 106, 3, 98).Y
dec: 0
piege: 98 :: On n’y est pas encore : les prévisions étaient fondées sur 100.
piege: 100 :: Ce serait vrai si la prévision d’offre avait été juste.
indice: \(\pi = 3 + 0{,}5\,(106 - 2\pi - 98)\), donc \(2\pi = 7\) et \(Y = 106 - 7\).
sol: 99 : **entre** la vraie valeur (98) et la valeur prévue (100). L’inflation monte à 3,5 %.
? tri meca | De quelle situation s’agit-il ?
cat: p=🎯 Information parfaite | d=📈 La demande surprend | o=🏭 L’offre surprend
o p | Le prévisionniste connaissait tout, la prévision se réalise :: \(\pi = \pi^a\) et \(Y = Y_n\).
o d | L’État dépense plus que ce qui était annoncé :: Production **au-dessus** de la normale, inflation plus forte.
o o | La productivité est plus faible que ce que l’on croyait :: Production **sous** ce qu’on prévoyait, inflation plus forte.
o d | Les ménages reprennent confiance d’un seul coup :: Encore la demande.
? qcm modele | Combien de prévisions se réalisent **d’elles-mêmes**, quand la demande et la production structurelle sont connues ?
+ Une seule : celle où \(DA^a(\pi^a) = Y_n^a\) :: C’est l’**équilibre à anticipations rationnelles**. Une prophétie qui se réalise… parce qu’elle est juste.
- Toutes : il suffit d’y croire :: Emil avait annoncé 1 %. On a eu 1,5 %.
- Aucune : prévoir est impossible :: On vient d’en trouver une.
? num modele | Quelle constante faudrait-il dans la demande, \(Y = {?} - 2\pi\), pour que **5 %** soit une prévision rationnelle ?
rappel: \(Y_n = 100\) : la production structurelle | Une prévision rationnelle : la demande à ce niveau d’inflation est égale à \(Y_n\) (question 1)
rep: 100 + 2 * 5
dec: 0
piege: 105 :: Il faut \(100 + 2 \times 5\).
sol: 110. Or la demande est à 104, peut-être 106. Pour que « 5 % » devienne vrai, il faudrait que quelqu’un **pousse la demande** jusqu’à 110.
? qcm interp | Qui peut pousser la demande jusque-là ?
rappel: Il faudrait une demande \(Y = 110 - 2\pi\) (question 7) | Aujourd’hui : 104, peut-être 106
+ La banque centrale, si elle baisse ses taux :: … Voilà exactement ce qu’on demande à Jeanne.
- Personne :: Une banque centrale le peut, un gouvernement aussi.
- Emil, en changeant de crayon :: Il a essayé.
--- correction
1. **Équilibre à anticipations rationnelles** (EAR) : deux équations, deux inconnues.
2. Prévisionnistes rationnels. En information **parfaite**, \(DA^a = DA\) et \(Y_n^a = Y_n\). En information **imparfaite**, l’un des deux diffère.
3. \[ (1)\ \ DA^a_t(\pi^a_t) = Y^a_n \qquad\qquad (2)\ \ \pi_t = \pi^a_t + \lambda\,\big(DA(\pi_t) - Y_n\big) \]
4. \(106 - 2\pi^a = 100\) ; \(\pi = 3 + 0{,}5(108 - 2\pi - 100)\) ; \(\pi = 3 + 0{,}5(106 - 2\pi - 98)\).
5. | | \(\pi\) | \(Y\) |
| :--- | :---: | :---: |
| Information parfaite | **{{ECO.oada.equilibre(D.oada,106,3).pi|0}} %** | **{{ECO.oada.equilibre(D.oada,106,3).Y|0}}** |
| La demande surprend | **{{ECO.oada.equilibre(D.oada,108,3).pi|1}} %** | **{{ECO.oada.equilibre(D.oada,108,3).Y|0}}** |
| L’offre surprend | **{{ECO.oada.equilibre(D.oada,106,3,98).pi|1}} %** | **{{ECO.oada.equilibre(D.oada,106,3,98).Y|0}}** |
6. Une prévision rationnelle n’est pas toujours juste. Elle n’est fausse que lorsque le monde **surprend**. Le 5 % du Cercle ne correspond à aucune demande connue : soit c’est une erreur énorme, soit ce n’est pas une prévision.
7. - Confondre « rationnel » et « infaillible ».
- Prendre l’inflation de long terme (4 %) pour celle de la période de la surprise (3,5 %).
- Oublier que la **prévision** fixe la position de l’OACT.
--- scene lieu=cafe nadia=siege5 emil=siege6 sora=-2.7,1.4 mus=secret
nadia {serious} [precise] >tous: Pour arriver à cinq pour cent, il faudrait que la Banque centrale fabrique beaucoup trop d’argent : cent dix, au lieu de cent. Ils comptent donc sur quelqu’un pour le faire.
~ 0.7
emil {surprised} [front]: Alors ce n’est pas une prévision. C’est une **commande** !
@ gros sora
sora {serious} [medaillon_]: Et c’est Jeanne qui est censée obéir.
~ 0.6
nadia {worried} [lettre]: Et il y a autre chose. Les onze institutions parties de Chronopolis ont un point commun. Elles reçoivent toutes **la même enveloppe**, chaque lundi.
--- suite
+ rel nadia 1
+ rel emil 1
Emil a gardé la nappe. Nadia aussi en a voulu un morceau. Ils l’ont coupée en deux, exactement au milieu.
=== mission 9.3 | Le choc de demande
niveau: 1
diapos: D9 p. 18-29
fiches: 9.2 9.2.1 9.2.1.1 9.2.1.2 9.2.1.3 9.2.1.4 9.2.1.5 9.2.1.6
statut: conforme (étape 5 de l’algorithme rétablie, D9 p. 18) | exacte | 1 | oui
--- aller lieu:banque | Retourne à la Banque centrale fédérale | Jeanne a de la visite.
--- scene lieu=banque jeanne=poste fabien=1.6,-1 victor=siege1 sora=0,5.6 mus=debat
fabien {happy} [explique]: Les élections sont dans un an, Jeanne ! On dépense beaucoup, tout le monde est content, et **voilà** !
jeanne {tired} [front]: Et après ?
fabien {smirk} [hausse]: Après… on verra bien.
*! sora va -1.4,0.6
@ gros victor
victor {smirk} [-]: J’ai entendu cette phrase onze fois, avec onze ministres différents.
sora {surprised} [salut]: Bonjour, monsieur…
* victor debout
*! victor va -2.8,-0.6
victor {serious} [serre_main]: Victor Hallgren. Il y a trente ans, c’est moi qui dirigeais cette banque.
fabien {worried} [bouche] >jeanne: Et si on dépensait plus, mais **sans le dire** ? Par surprise ?
~ 0.7
jeanne {serious} [croise] >sora: {nom}, montrez-lui ce qui se passerait. Moi, il ne m’écoute plus.
victor {smirk} [oui] >tous: Prenez trois cas. Un : tout le monde est au courant. Deux : personne n’est au courant. Trois : les gens croient que demain sera comme hier.
--- donnees fictives | Le grand coup de Fabien
Avant la relance | \(DA\) | \(Y = 104 - 2\pi\)
Après la relance | \(DA'\) | \(Y = 110 - 2\pi\)
Offre de court terme | \(OACT\) | \(\pi = \pi^a + 0{,}5\,(Y - 100)\)
Départ | \(E_0\) | \(\pi_0 = 2\,\%\) ; \(Y = 100\)
Film 1 | choc **annoncé**, gens rationnels | ils savent tout d’avance
Film 2 | choc **surprise**, gens rationnels | ils corrigent dès la période suivante
Film 3 | anticipations **adaptatives** | \(\pi^a_t = \pi_{t-1}\)
! Le choc de demande est **permanent**. La production structurelle ne bouge pas.
plot: impulsions
--- objectif
Résoudre le même choc dans les trois régimes d’anticipations, lire les **fonctions d’impulsion**, et découvrir ce que la politique monétaire peut (et ne peut pas) faire.
--- travail
? num calcul | Dans les trois films, l’histoire finit au même endroit. Quelle est l’inflation de **long terme** ?
rappel: \(Y = 110 - 2\pi\) : la demande après la relance | 100 : la production structurelle, qui ne bouge pas
rep: ECO.oada.piN(D.oada, 110)
unite: %
dec: 0
sol: \(110 - 2\pi = 100\), donc \(\pi_\infty = 5\,\%\).
? num calcul | **Film 1.** Tout le monde savait. Quelle est la production, dès la première période ?
rappel: \(Y = 110 - 2\pi\) | 5 % : l’inflation de long terme (question 1), que tout le monde attend déjà
rep: ECO.oada.equilibre(D.oada, 110, 5).Y
dec: 0
piege: 110 :: Ils attendent déjà 5 % : \(110 - 2 \times 5\).
piege: 103 :: 103, c’est le film où le choc est une **surprise**.
sol: 100. Rien. Les prix ont tout absorbé avant même le premier coup de pioche.
? num calcul | **Film 2.** Personne ne savait : on attendait 2 %. Quelle est l’inflation, la première période ?
rappel: \(Y = 110 - 2\pi\) : la demande après la relance | \(\pi = \pi^a + 0{,}5\,(Y - 100)\) : l’offre de court terme, avec \(\pi^a = 2\,\%\)
rep: ECO.oada.equilibre(D.oada, 110, 2).pi
unite: %
dec: 1
piege: 7 :: Tu as oublié que la demande baisse avec l’inflation.
indice: \(2\pi = 2 + 0{,}5 \times 10 = 7\).
sol: \(\pi = 3{,}5\,\%\).
? num calcul | **Film 2**, suite. Quelle est la production, la première période ?
rappel: \(Y = 110 - 2\pi\) | \(\pi = 3{,}5\,\%\) (question 3)
rep: ECO.oada.equilibre(D.oada, 110, 2).Y
dec: 0
sol: \(110 - 7 = 103\). La surprise a fait travailler tout le monde un peu plus. **Une** période. Ensuite, les gens corrigent : (5 % ; 100).
? num calcul | **Film 3.** À la deuxième période, les gens attendent ce qu’ils viennent de voir, 3,5 %. Quelle est l’inflation ?
rappel: 3,5 % : l’inflation de la première période (question 3) | \(Y = 110 - 2\pi\) et \(\pi = \pi^a + 0{,}5\,(Y - 100)\)
rep: ECO.oada.equilibre(D.oada, 110, 3.5).pi
unite: %
dec: 2
piege: 5 :: 5 %, c’est la destination. Ils y vont à petits pas.
indice: \(2\pi = 3{,}5 + 5\).
sol: \(4{,}25\,\%\), et \(Y = 101{,}5\). Puis 4,625 % et 100,75. Chaque pas fait la moitié du chemin qui reste.
? qcm meca | Regarde les fonctions d’impulsion de la **production**. Qui revient le plus lentement à 100 ?
plot: impulsions y=1
+ Les anticipations adaptatives @ y=1 :: Oui : ils apprennent toujours avec une période de retard.
- Le choc anticipé @ y=1 :: Celui-là ne quitte même pas 100.
- La surprise, puis rationnel @ y=1 :: Un seul pic, et c’est fini.
? ordre modele | L’algorithme pour **tous** les chocs. Remets les étapes dans l’ordre.
# Calculer l’équilibre de long terme avant le choc
# Calculer l’équilibre de long terme après le choc
# Trouver quelle prévision les gens avaient faite
# Placer la demande et l’offre de court terme du jour
# Calculer leur croisement
# Répéter ces trois dernières étapes, période après période
indice: le point de départ, le point d’arrivée, puis le chemin.
? tri interp | Vrai ou faux ? Ce sont les grands résultats du chapitre.
cat: v=✅ Vrai | f=❌ Faux
o v | Un choc de demande **surprise** augmente la production à court terme. :: Résultat 1.
o f | Un choc de demande **parfaitement anticipé** augmente la production. :: Résultat 2 : aucun effet réel.
o v | À long terme, un choc de demande ne change que les prix. :: C’est la **dichotomie classique**.
o f | Une bonne politique monétaire peut augmenter durablement \(Y_n\). :: La monnaie est **neutre** à long terme. Elle peut stabiliser, pas enrichir.
? qcm interp | Fabien demande : « Et si on recommence la surprise **tous les ans** ? »
rappel: La surprise n’agit qu’**une** période (question 4) | Ensuite : 5 % d’inflation, et une production revenue à 100
+ Les gens apprennent. Il faudrait des surprises de plus en plus grosses, et l’inflation finirait par être la seule à progresser :: On ne surprend pas quelqu’un tous les ans. Il finit par t’attendre à la porte.
- Excellente idée : 3 % de production en plus chaque année :: Regarde le film 1 : une surprise attendue ne fait plus rien.
- C’est interdit par la constitution :: Pas encore. Mais Milton Friedman l’avait proposé !
--- correction
1. **Choc de demande** dans OA/DA, selon trois régimes d’anticipations ; fonctions d’impulsion.
2. Choc permanent sur DA. \(Y_n\) inchangé. Seule la **prévision** diffère d’un film à l’autre.
3. \[ \text{film 1} : \pi^a_t = \pi_\infty \qquad \text{film 2} : \pi^a_t = \pi_0,\ \pi^a_{t+1} = \pi_\infty \qquad \text{film 3} : \pi^a_t = \pi_{t-1} \]
\[ \pi_t = \pi^a_t + \lambda\,\big(DA'(\pi_t) - Y_n\big) \]
4. \(2\pi = \pi^a + 0{,}5 \times 10\), avec \(\pi^a = 5\) ; \(2\) ; puis \(3{,}5\) ; puis \(4{,}25\).
5. | Période | Film 1 | Film 2 | Film 3 |
| :--- | :---: | :---: | :---: |
| \(t\) | 5 % ; 100 | **3,5 % ; 103** | **3,5 % ; 103** |
| \(t+1\) | 5 % ; 100 | 5 % ; 100 | **4,25 % ; 101,5** |
| \(t+2\) | 5 % ; 100 | 5 % ; 100 | **4,625 % ; 100,75** |
| \(\infty\) | 5 % ; 100 | 5 % ; 100 | 5 % ; 100 |
6. Effet **réel** seulement si l’on est surpris, et seulement un temps. À long terme, la demande ne fait bouger que les prix. La politique monétaire sert à **stabiliser** une économie secouée, pas à la rendre plus riche.
7. - Dessiner l’OALT qui bouge : elle reste à 100.
- Croire que « adaptatif » veut dire « stupide » : c’est une règle simple, qui retarde.
- Recopier l’algorithme de la diapositive D9 p. 18, « répéter les étapes 2 à 4 » : on répète les étapes **3 à 5**, sinon on ne calcule jamais le nouvel équilibre.
--- scene lieu=banque jeanne=poste fabien=1.6,-1 victor=-2.8,-0.6 sora=-1.4,0.6 mus=gravite
fabien {sad} [visage]: Donc ça ne marche que si on trompe les gens. Et une seule fois.
jeanne {serious} [oui]: Une seule fois.
~ 0.8
victor {serious} [soupire] >tous: J’ai connu un gouverneur qui l’a fait, juste avant une élection. Tout le monde l’a remercié. Mais l’année suivante, quand il a promis deux pour cent d’inflation, plus personne ne l’a **cru**.
@ gros sora
sora {serious} [pense]: C’était vous ?
~ 1.4
@ gros victor
victor {sad} [-]: Non, c’était mon meilleur ami. Et c’est moi qui l’ai remplacé.
~ 0.8
fabien {serious} [non] >jeanne: Bon, je retire mon idée. … Il y a un formulaire, pour ça ?
jeanne {tender} [main_epaule]: Non, Fabien. Il suffit de le **dire**.
--- suite
+ rel victor 1
+ rel fabien 1
Trois films, une seule fin. La production revient toujours à 100. Ce qui reste, c’est la façon dont on y est revenu.
=== mission 9.4 | Le choc d’offre
niveau: 1
diapos: D9 p. 30-33
fiches: 9.2.2
statut: conforme (DA ne se déplace pas, D9 p. 33) | exacte | 1 | oui
--- aller lieu:audience | Entre au Palais des audiences | À l’est de la place. Une délégation est arrivée ce matin.
--- scene lieu=audience aurore=juge klara=temoin1 maya=temoin2 lucio=bancG0 sora=0,6.8 mus=important
* aurore devant
# son maillet
aurore {serious} [table]: L’Assemblée est ouverte. Les gens de Solyra ont demandé la parole. Asseyez-vous, monsieur. Non, **sur** le banc.
lucio {smirk} [-]: Pardon ! À la mine, on s’assied par terre.
*! sora va 0,1
klara {serious} [explique] >aurore: Madame la présidente, nous fermons la moitié de la mine, comme promis. Le parc solaire se construit. Mais en attendant, l’énergie coûte plus cher. Partout.
maya {worried} [precise] >aurore: Pas pour toujours. Pendant **un an**, peut-être deux.
@ gros aurore
aurore {worried} [front] >tous: Donc les prix montent, **et** en même temps l’activité ralentit. Mes conseillers se contredisent : certains disent d’accélérer, les autres de freiner.
@ large
sora {serious} [medaillon_]: C’est parce que le problème ne vient pas de la demande. Il vient de l’**offre** : produire coûte plus cher. Il faut savoir si c’est temporaire ou définitif.
--- donnees fictives | Trois chocs d’offre
Demande | \(DA\) | \(Y = 104 - 2\pi\), elle ne bouge pas
Départ | \(E_0\) | \(\pi_0 = 2\,\%\) ; \(Y_n = 100\) ; \(\pi^a = 2\,\%\)
Choc A : énergie plus chère pendant un an | **transitoire** | \(OACT\) : \(\pi = \pi^a + 0{,}5\,(Y - 100) + 2\)
Choc B : une région perd ses usines pour de bon | **permanent** | \(Y_n\) passe de 100 à 96
Choc C : le gabarit de Bastian se répand partout | **permanent** | \(Y_n\) passe de 100 à 104
! Personne n’avait prévu ces chocs. Ensuite, les gens sont rationnels.
! Choc **transitoire** : seule l’offre de court terme bouge. Choc **permanent** : court **et** long terme.
plot: oada
--- objectif
Calculer l’effet immédiat et l’effet durable de trois chocs d’offre, puis comprendre pourquoi, le premier jour, on ne sait pas lequel on a sous les yeux.
--- travail
? tri meca | Transitoire ou permanent ?
cat: t=🌦️ Transitoire | p=🗿 Permanent
o t | Un gel détruit la récolte de cette année :: L’an prochain, le blé repousse.
o p | La mer recouvre un dixième des terres d’une région :: Elles ne reviendront pas.
o t | Une grève bloque les ports pendant trois semaines :: Puis les bateaux repartent.
o p | Une technique permet de souder deux fois plus vite :: On ne la désapprendra pas.
? num calcul | **Choc A.** Quelle est l’inflation l’année où l’énergie est chère ?
rappel: \(Y = 104 - 2\pi\) : la demande agrégée | \(\pi = \pi^a + 0{,}5\,(Y - 100) + 2\) : l’offre, avec \(\pi^a = 2\,\%\) ; le +2 est le choc
rep: ECO.oada.equilibre(D.oada, 104, 2, 100, 2).pi
unite: %
dec: 0
piege: 4 :: Tu as ajouté tout le choc (+2) à l’inflation. La baisse de la demande en amortit la moitié.
indice: \(\pi = 2 + 0{,}5\,(104 - 2\pi - 100) + 2\), donc \(2\pi = 6\).
sol: 3 %, et la production tombe à 98. **Plus** d’inflation, **moins** d’activité. L’année suivante, retour à (2 % ; 100).
? num calcul | **Choc B**, la première année : \(Y_n\) vaut maintenant 96, mais on attendait encore 2 %. Quelle est la production ?
rappel: \(Y = 104 - 2\pi\) : la demande agrégée | \(\pi = 2 + 0{,}5\,(Y - 96)\) : l’offre, avec \(\pi^a = 2\,\%\) et \(Y_n = 96\)
rep: ECO.oada.equilibre(D.oada, 104, 2, 96).Y
dec: 0
piege: 96 :: On y arrivera l’année suivante. Pour l’instant, les gens attendaient encore 2 %.
indice: \(\pi = 2 + 0{,}5\,(104 - 2\pi - 96)\), donc \(2\pi = 6\).
sol: \(Y = 98\), avec 3 % d’inflation. Regarde bien : c’est **exactement le même point** que le choc A !
? num calcul | **Choc B**, à long terme : quelle est l’inflation, quand tout le monde a compris ?
rappel: \(Y = 104 - 2\pi\) : la demande agrégée | \(Y_n = 96\) : la nouvelle production structurelle | La première année : 3 % et 98 (question 3)
rep: ECO.oada.piN(D.oada, 104, 96)
unite: %
dec: 0
piege: 2 :: La demande n’a pas bougé, mais la production structurelle, si : \(104 - 2\pi = 96\).
sol: \(\pi = 4\,\%\), et \(Y = 96\). Cette fois, on ne revient pas.
? num calcul | **Choc C**, la première année : \(Y_n = 104\), et l’on attendait 2 %. Quelle est l’inflation ?
rappel: \(Y = 104 - 2\pi\) : la demande agrégée | \(\pi = 2 + 0{,}5\,(Y - 104)\) : l’offre, avec \(\pi^a = 2\,\%\) et \(Y_n = 104\)
rep: ECO.oada.equilibre(D.oada, 104, 2, 104).pi
unite: %
dec: 0
piege: 3 :: Une **bonne** nouvelle sur l’offre fait baisser l’inflation.
sol: 1 %, avec une production de 102. À long terme : 0 % et 104. Le progrès fait tout ce qu’on aime en même temps.
? qcm modele | Pendant ces trois chocs, que fait la courbe de **demande** ?
+ Rien : on **glisse le long** d’elle, parce que l’inflation change :: Exact. La diapositive D9 p. 33 dit que « OA et DA augmentent » : c’est un déplacement **le long** de DA, pas un déplacement de DA.
- Elle se déplace à gauche :: Personne n’a changé ses envies d’achat. C’est la capacité de produire qui a changé.
- Elle devient verticale :: Ça, c’est au plancher de zéro. Demande à Jeanne.
? qcm interp | Le premier jour, la présidente voit : inflation 3 %, production 98. Que doit-elle comprendre ?
rappel: Choc A, transitoire : 3 % et 98, puis retour à 2 % et 100 (question 2) | Choc B, permanent : 3 % et 98 aussi, puis 4 % et 96 (questions 3 et 4)
+ Qu’on ne peut pas encore savoir si le choc est passager ou définitif : il faut regarder sa **cause**, pas seulement le tableau de bord :: Voilà pourquoi ses deux rapports se contredisent. Même symptôme, deux maladies.
- Qu’il faut relancer très fort :: Si le choc est permanent, on ne gagnera que de l’inflation.
- Qu’il faut freiner très fort :: Si le choc est passager, on ajoutera du chômage pour rien.
--- correction
1. **Chocs d’offre** dans OA/DA, transitoires ou permanents, avec anticipations rationnelles mais chocs non anticipés.
2. DA fixe. Première période : \(\pi^a = \pi_0 = 2\,\%\). Ensuite, prévisions corrigées.
3. \[ \pi_t = \pi_0 + \lambda\,\big(Y_t - \bar Y_{n,\infty}\big) \quad\text{(permanent)} \qquad \pi_t = \pi^a_t + \lambda\,(Y_t - Y_n) + \text{choc} \quad\text{(transitoire)} \]
4. A : \(2\pi = 2 + 2 + 2\). B : \(2\pi = 2 + 4\), puis \(104 - 2\pi = 96\). C : \(2\pi = 2 + 0\), puis \(104 - 2\pi = 104\).
5. | Choc | Année du choc | Long terme |
| :--- | :---: | :---: |
| A, transitoire | **3 % ; 98** | 2 % ; 100 |
| B, permanent négatif | **3 % ; 98** | **4 % ; 96** |
| C, permanent positif | **1 % ; 102** | **0 % ; 104** |
6. Un choc d’offre négatif met la banque centrale dans une impasse : freiner l’inflation, c’est aggraver la chute ; soutenir l’activité, c’est nourrir l’inflation. Pour bien réagir, il faut d’abord savoir si le choc va **durer**.
7. - Déplacer DA.
- Oublier que, pour un choc permanent, l’OACT passe par le **nouveau** \(Y_n\).
- Juger un choc sur son premier jour.
--- scene lieu=audience aurore=juge klara=temoin1 maya=temoin2 sora=0,1 mus=espoir
aurore {serious} [note]: Donc Solyra ne me demande pas d’argent. Elle me demande **du temps**.
klara {determined} [oui]: Oui. Du temps, et qu’on ne s’affole pas.
@ gros maya
maya {serious} [coeur] >aurore: C’est temporaire, madame, je vous le promets. J’ai même noté la date de la fin des travaux.
~ 0.6
aurore {smirk} [table]: L’Assemblée note la date aussi.
# son maillet
*! klara va sora
klara {tender} [main_epaule]: Au fait, {nom}. Dans la maison où vivait ton grand-père, on laisse toujours la fenêtre ouverte. Un oiseau s’y est installé. Il chante **très** faux.
~ 1
sora {tender} [-]: Hector lui aurait appris à chanter juste.
--- suite
+ rel klara 1
+ rel maya 1
+ rel aurore 1
Le premier jour, une vague et une marée se ressemblent. Il faut demander d’où vient l’eau.
=== mission 9.5 | La prévision de trop
niveau: 1
diapos: D9 p. 34-36
fiches: 9.2.3
statut: conforme | exacte | 1 | oui
--- aller lieu:banque | Cours à la Banque centrale | Tous les téléphones sonnent en même temps.
--- scene lieu=banque jeanne=poste emil=x1 victor=siege1 theodora=siege4 sora=0,5.8 mus=panique
# son telephone
@ large
emil {worried} [telephone]: Oui… Non… C’est la neuvième région qui appelle ! Partout, ils ont signé des salaires en hausse de **cinq pour cent** !
# son telephone
*! sora va -1.4,-0.6 vite
jeanne {determined} [table] >tous: Pourtant, rien n’a changé. **Rien !** Ni les usines, ni la demande !
@ gros theodora
theodora {smirk} [-]: Une chose a changé : ce que les gens **croient**. Et c’est la seule chose qui compte.
* theodora debout
*! theodora va 2.2,-1.8
theodora {serious} [explique]: Si vous ne faites rien, l’économie va ralentir et des gens perdront leur travail. Ce sera votre faute. Mais si vous baissez vos taux **ce soir**, tout le monde garde sa place.
~ 0.8
@ duo jeanne victor
victor {serious} [croise] >jeanne: Ne répondez pas tout de suite, Jeanne. Elle veut vous faire décider trop **vite**.
jeanne {tired} [front] >sora: {nom}, aidez-moi. Que se passe-t-il si je refuse ? Et si j’accepte ?
--- donnees fictives | Le soir de la prévision
Demande, si Jeanne tient ses taux | \(DA\) | \(Y = 104 - 2\pi\)
Demande, si Jeanne baisse ses taux | \(DA'\) | \(Y = 110 - 2\pi\)
Offre de court terme | \(OACT\) | \(\pi = \pi^a + 0{,}5\,(Y - Y_n)\)
Production structurelle | \(Y_n\) | 100
Inflation d’hier | \(\pi_0\) | 2 %
Prévision publiée, crue par tous | \(\pi^a\) | **5 %**
! \(Y_n\) n’a pas changé. Seules les anticipations bougent.
plot: oada
--- objectif
Prédire l’effet de la prévision, calculer ce qui arrive si Jeanne **tient**, puis si elle **cède**, et dire dans quel cas la prophétie se réalise.
--- travail
? qcm meca | Avant tout calcul : les gens attendent 5 % au lieu de 2 %, et Jeanne ne bouge pas. Que va-t-il se passer ?
plot: oada
+ L’inflation monte **et** la production baisse @ pa=5 :: Les salaires et les prix partent plus haut, la demande ne suit pas. C’est la pire combinaison.
- L’inflation monte et la production monte @ a=110 pa=2 :: Ce serait un choc de **demande**. Ici, personne n’achète davantage.
- Rien : une prévision n’est qu’un morceau de papier @ pa=2 :: Neuf régions viennent de signer leurs salaires d’après ce morceau de papier.
? curseur modele | Fais le geste du Cercle : amène l’inflation attendue à **5 %**. Quelle courbe se déplace ?
plot: oada
param: pa | 0 | 7 | 0.5 | 2 | Inflation attendue πᵃ | %
but: Math.abs(pa - 5) < 0.2
repere: pa=5
sol: L’**OACT**, vers le haut. L’OALT ne bouge pas : ils n’ont touché à aucune usine. Seulement aux têtes.
? num calcul | Jeanne **tient** ses taux. Quelle est l’inflation ? (\(\pi = 5 + 0{,}5\,(104 - 2\pi - 100)\))
rappel: 5 : l’inflation que tout le monde attend | \(104 - 2\pi\) : la demande si Jeanne tient ses taux | 100 : la production structurelle
rep: ECO.oada.equilibre(D.oada, 104, 5).pi
unite: %
dec: 1
piege: 5 :: La prévision ne se réalise pas toute seule. Il lui manque la demande.
piege: 7 :: Il reste à diviser par 2 : \(2\pi = 7\).
sol: \(2\pi = 7\), donc \(\pi = 3{,}5\,\%\). La prévision est **démentie**.
? num calcul | Et la production, si elle tient ?
rappel: \(Y = 104 - 2\pi\) : la demande agrégée | \(\pi = 3{,}5\,\%\) (question 3)
rep: ECO.oada.equilibre(D.oada, 104, 5).Y
dec: 0
sol: \(104 - 7 = 97\). Voilà le prix de la fermeté : trois points d’activité, donc des emplois.
? num calcul | Jeanne **cède** et baisse ses taux : \(DA'\) : \(Y = 110 - 2\pi\). Quelle est l’inflation ?
rappel: \(\pi = 5 + 0{,}5\,(Y - 100)\) : l’offre, avec 5 % d’inflation attendue | Si elle tient ses taux : 3,5 % (question 3)
rep: ECO.oada.equilibre(D.oada, 110, 5).pi
unite: %
dec: 0
piege: 3.5 :: C’était avec l’ancienne demande. Prends \(110 - 2\pi\).
sol: \(2\pi = 10\), donc \(\pi = 5\,\%\). Exactement ce qui était « prévu ».
? num calcul | Et la production, si elle cède ?
rappel: \(Y = 110 - 2\pi\) | \(\pi = 5\,\%\) (question 5)
rep: ECO.oada.equilibre(D.oada, 110, 5).Y
dec: 0
sol: \(110 - 10 = 100\). Personne ne perd son emploi. Et le Cercle a l’air d’avoir **raison**.
? qcm interp | Dans quel cas la prévision se réalise-t-elle vraiment ?
rappel: Si Jeanne tient : 3,5 % d’inflation, production 97 (questions 3 et 4) | Si Jeanne cède : 5 % d’inflation, production 100 (questions 5 et 6)
+ Seulement si la banque centrale cède : la prophétie a besoin d’un **complice** :: C’est la prophétie auto-réalisatrice. Le Cercle ne voit pas l’avenir. Il oblige quelqu’un d’autre à le fabriquer.
- Toujours : il suffit que les gens y croient :: S’ils y croient et que Jeanne tient, on obtient 3,5 %, pas 5 %.
- Jamais : une prévision n’a aucun effet :: 97, ce n’est pas « aucun effet ».
? choix avis | Jeanne te regarde. Que lui conseilles-tu ?
* Tenir. La douleur d’aujourd’hui évite que cela recommence tous les mois | choix taux=tenir | eco aetheris a=104 pa=3.5 | rel victor 1 :: Jeanne pose les deux mains sur la table. « Trois points d’activité. J’irai le dire moi-même, à la radio. »
* Céder cette fois : protéger les emplois d’abord | choix taux=ceder | eco aetheris a=110 pa=5 | rel theodora 1 :: Théodora sourit. Jeanne ne sourit pas. « Et le mois prochain, ils annonceront sept. »
* Tenir, **et** publier ce soir toutes les hypothèses, avec les cinquante-deux enveloppes d’Emil | choix taux=publier | eco aetheris a=104 pa=2.6 | rel jeanne 1 | rel emil 1 :: Emil devient blanc, puis rouge. « Elles sont dans un pull. J’ai apporté **le pull**. »
--- correction
1. **Équilibre de court terme** \(OACT \cap DA\), avec des anticipations fixées en \(t-1\). Choc sur les **anticipations**.
2. \(Y_n\) inchangé. Seules les anticipations bougent. La politique monétaire décide de DA.
3. \[ \pi_t = \pi^a_t + \lambda\,\big(DA(\pi_t) - Y_n\big) \]
4. Taux tenus : \(\pi = 5 + 0{,}5\,(104 - 2\pi - 100)\). Taux baissés : \(\pi = 5 + 0{,}5\,(110 - 2\pi - 100)\).
5. - Taux tenus : \(2\pi = 7\), \(\pi =\) **{{ECO.oada.equilibre(D.oada,104,5).pi|1}} %**, \(Y =\) **{{ECO.oada.equilibre(D.oada,104,5).Y|0}}**.
- Taux baissés : \(2\pi = 10\), \(\pi =\) **{{ECO.oada.equilibre(D.oada,110,5).pi|0}} %**, \(Y =\) **{{ECO.oada.equilibre(D.oada,110,5).Y|0}}**.
6. Si Jeanne tient, il y a contraction **et** inflation, mais la prévision est démentie : 3,5 < 5. Si elle cède, l’activité est préservée et la prévision se réalise après coup. La politique monétaire lui échappe : elle ne décide plus, elle **répond**. Le remède : s’engager, s’y tenir, et tout expliquer.
7. - Croire que la prévision se réalise à elle seule.
- Déplacer l’OALT.
- Oublier que tenir ses taux a un **coût** en emplois.
- Le cours appelle « stagflation » le cas où l’on cède, alors que la production reste structurelle. L’usage courant réserve ce mot à l’inflation **avec** une activité faible : c’est plutôt le cas où l’on tient.
--- scene lieu=banque jeanne=poste emil=x1 victor=siege1 theodora=2.2,-1.8 nadia=0,7 cache=nadia sora=-1.4,-0.6 mus=decouverte
~ 0.6
sora {surprised} [front] >tous: Attendez. **Attendez !** Les onze institutions de Chronopolis !
# son door
*! nadia entre 0,2.2 vite
nadia {happy} [appelle]: Oui ! Je viens de comprendre, moi aussi ! Elles ne savaient rien du tout !
@ duo nadia sora
sora {determined} [explique]: Elles n’avaient aucune information secrète. Elles avaient seulement reçu la même **enveloppe**. Alors elles ont toutes retiré leur argent en même temps…
nadia {happy} [precise]: … et c’est ça qui a provoqué la crise ! La prévision est devenue **vraie** parce qu’elles y ont cru !
~ 0.6
@ gros emil
emil {surprised} [bouche] >tous: Donc ils ne savent pas mieux prévoir que les autres. Ils ont juste été les plus **écoutés**.
+ indice prophetie
+ rev anticipe Pas d’informations privilégiées. Ces institutions recevaient toutes la même prévision, au même moment. En y réagissant ensemble, elles ont contribué à la produire. Tu peux reclasser cet indice.
@ duo theodora victor
theodora {serious} [croise] >tous: Et alors ? Le résultat est le même.
victor {serious} [non]: Non, madame. Un médecin qui annonce une maladie ne la **donne** pas à son malade.
~ 1.2
@ gros theodora
* theodora humeur worried
theodora {worried} [nuque]: … Elena m’avait dit que personne ne souffrirait. Que tout serait plus **calme**.
* theodora sort
~ 2.4
--- suite
+ rel jeanne 1
+ rel nadia 1
Le mystère des onze institutions est résolu. Personne n’avait lu l’avenir. On l’avait seulement **dicté**.
Ton Journal a changé : tu peux reclasser l’indice de Chronopolis.
=== mission 9.6 | Les coûts de l’inflation
niveau: 1
diapos: D9 p. 38-39
fiches: 9.3 9.3.1
statut: conforme (rendement réel de la monnaie : −π, D9 p. 38) | exacte | 1 | oui
--- aller lieu:audience | Retourne au Palais des audiences | L’Assemblée veut entendre des gens, pas des courbes.
--- scene lieu=audience aurore=juge mireille=temoin1 remi=temoin2 salim=bancG0 marco=bancD0 camille=bancG1 elena=banc32 sora=0,6.8 mus=important
# son foule
# son maillet
aurore {serious} [table]: Silence ! Monsieur Bellini, ce n’est **pas** une manifestation.
marco {smirk} [-]: Pas encore, madame !
*! sora va 0,0.6
aurore {serious} [invite] >mireille: Madame Mireille Lavigne, vous avez demandé à parler. On vous écoute.
@ gros mireille
mireille {serious} [note]: J’ai apporté mon carnet. Je note le prix du même panier depuis onze ans. Je ne connais pas vos statistiques, mais je connais mon **panier**.
~ 0.5
mireille {sad} [-]: L’an dernier, à la fin du mois, je pouvais offrir un livre à ma petite-fille. Cette année, je n’ai pu lui offrir qu’une **carte**.
~ 1
@ duo remi mireille
remi {worried} [nuque]: Moi… moi, l’inflation m’arrange, parce que ma dette devient plus facile à rembourser. Je suis désolé, madame Mireille.
mireille {tender} [non]: Il faut le dire, mon garçon. On est là pour ça.
aurore {surprised} [pense] >tous: La même inflation aide l’un et appauvrit l’autre. Alors, qu’est-ce que je dois **décider** ?
sora {serious} [precise]: Avant de voter, calculons ce qu’elle change pour chaque personne.
--- donnees fictives | Deux voisins de palier
Mireille | retraite **fixe** | 24 000 écus par an
Rémi | dette | 100 000 écus, au taux fixe de 3 %
Billets gardés à la maison | rendement nominal | 0 %
Inflation surprise | \(\pi\) | 5 % (on attendait 2 %)
Autre scénario | **déflation** | \(\pi = -2\,\%\)
! Relation de Fisher (approchée) : \(r = i - \pi\).
! Les contrats sont écrits en écus, et rarement corrigés de l’inflation.
> Le prix de tout monte de 5 %. Ce qui ne monte pas perd de la valeur.
--- objectif
Calculer ce que l’inflation prend à Mireille et ce qu’elle donne à Rémi, trouver qui d’autre gagne ou perd, puis comprendre pourquoi la baisse des prix est encore plus dangereuse.
--- travail
? num calcul | Après un an à 5 %, que vaut la retraite de Mireille, en écus d’**avant** ?
rappel: Retraite de Mireille : 24 000 écus par an, fixe
rep: ECO.reel(24000, 0.05)
unite: écus
dec: 0
tol: 5
piege: 22800 :: Tu as retiré 5 %. Il faut **diviser** par 1,05.
piege: 25200 :: C’est ce qu’il lui faudrait pour garder son niveau de vie.
sol: \(24\,000 \div 1{,}05 \approx 22\,857\) écus. Elle a perdu 1 143 écus sans que personne n’ait touché à son compte.
? num calcul | Quel est le taux d’intérêt **réel** de Rémi ?
rappel: \(r = i - \pi\) | Sa dette est au taux fixe de 3 % | Inflation : 5 %
rep: ECO.fisher(3, 5)
unite: %
dec: 0
piege: 2 :: Attention au signe : 3 − 5.
piege: 8 :: On **retire** l’inflation.
sol: \(r = i - \pi = 3 - 5 = -2\,\%\). Sa banque le paie pour qu’il emprunte. Enfin, elle ne l’avait pas **voulu**.
? num calcul | Dans un an, il devra 103 000 écus. Que vaudra cette dette, en écus d’**avant** ?
rappel: 103 000 : les 100 000 écus empruntés, plus 3 % d’intérêts | Les prix auront monté de 5 %
rep: 100000 * 1.03 / 1.05
unite: écus
dec: 0
tol: 20
piege: 98000 :: C’est l’approximation (−2 %). La valeur exacte est \(103\,000 \div 1{,}05\).
sol: \(\approx 98\,095\) écus. Sa dette a fondu de presque 2 000 écus. Celui qui lui a prêté les a perdus.
? tri meca | L’inflation surprise : qui gagne, qui perd ?
cat: g=🙂 Y gagne | p=🙁 Y perd
o p | Une retraitée dont la pension est fixe :: Mireille.
o g | Un jeune couple qui a emprunté à taux fixe :: Rémi : emprunteur **net**.
o p | Une famille qui a prêté ses économies à taux fixe :: Créancier **net** : on lui rend des écus plus légers.
o p | Un ouvrier dont le salaire est revu une fois par an :: Il court derrière les prix. C’est la rigidité nominale.
o g | Un État très endetté à taux fixe :: Sa dette pèse moins lourd. C’est tentant. On en reparlera à Port-Créance.
? num modele | Théophile garde ses billets dans un matelas. Quel est leur **rendement réel** avec 5 % d’inflation ?
rappel: \(r = i - \pi\) | Des billets à la maison rapportent \(i = 0\,\%\)
rep: ECO.fisher(0, 5)
unite: %
dec: 0
piege: 0 :: Le billet affiche toujours « 10 », mais il achète moins.
piege: 5 :: C’est une **perte**.
sol: \(0 - 5 = -5\,\%\). C’est la **taxe inflationniste** : un impôt que personne n’a voté. *(La diapositive D9 p. 38 parle d’un « coût de \(-\pi\) » : \(-\pi\) est le rendement, le coût est \(+\pi\).)*
? num calcul | Changement de scénario : les prix **baissent** de 2 %. Quel est maintenant le taux réel de Rémi ?
rappel: \(r = i - \pi\) | Sa dette est au taux fixe de 3 % | Avec 5 % d’inflation, son taux réel était de −2 % (question 2)
rep: ECO.fisher(3, -2)
unite: %
dec: 0
piege: 1 :: \(3 - (-2)\) : moins et moins font plus.
sol: \(+5\,\%\). Sa dette s’est mise à **grossir**. Lui qui adorait l’inflation déteste la déflation encore plus.
? ordre meca | La **spirale déflationniste**. Remets-la dans l’ordre.
# Les prix baissent un peu
# « Attendons, ce sera moins cher demain »
# Les magasins ne vendent plus
# Les entreprises baissent encore leurs prix, et licencient
# Tout le monde attend encore plus longtemps
indice: chacun a une bonne raison d’attendre. Et tout le monde attend.
? qcm interp | Alors, pourquoi viser **2 %** d’inflation, et pas 0 % ?
+ Pour garder une marge : trop d’inflation fait mal, mais la déflation est pire, et la banque centrale n’a presque plus d’outil quand son taux touche zéro :: Oui. Le Japon en a fait l’expérience après 1995. 2 %, c’est marcher à deux mètres du ravin, pas au bord.
- Parce que 2 est un chiffre porte-bonheur :: Beaucoup de banques centrales l’ont choisi, mais pas pour ça.
- Pour aider les emprunteurs :: Si tout le monde s’attend à 2 %, le taux des prêts en tient compte. C’est la **surprise** qui redistribue.
--- correction
1. **Coûts de l’inflation** : relation de Fisher, taxe inflationniste, redistribution, volatilité.
2. Contrats en écus, non indexés. Inflation de 5 % quand on attendait 2 %.
3. \[ \text{valeur réelle} = \frac{\text{somme}}{1+\pi} \qquad r = i - \pi \ \text{(approchée)} \qquad 1 + r = \frac{1+i}{1+\pi}\ \text{(exacte)} \]
4. \(24\,000/1{,}05\) ; \(3 - 5\) ; \(103\,000/1{,}05\) ; \(0 - 5\) ; \(3 - (-2)\).
5. - Mireille : **{{ECO.reel(24000,.05)|0}} écus**.
- Rémi : taux réel **−2 %** (exact : {{ECO.fisherExact(.03,.05)*100|2}} %), dette de **{{103000/1.05|0}} écus**.
- Billets : **−5 %** par an.
- Avec 2 % de déflation, le taux réel de Rémi passe à **+5 %**.
6. L’inflation surprise ne détruit pas seulement : elle **déplace**. Elle prend à ceux qui ont un revenu fixe ou des créances, elle donne à ceux qui ont des dettes. Plus elle est haute, plus elle est **variable** : on n’ose plus investir, et les prix ne disent plus clairement ce qui est rare.
7. - Retirer 5 % au lieu de diviser par 1,05.
- Oublier que l’on compare avec l’inflation **attendue** : seule la surprise redistribue.
- Croire que « des prix qui baissent » est une bonne nouvelle pour tout le monde.
--- scene lieu=audience aurore=juge mireille=temoin1 remi=temoin2 salim=bancG0 marco=bancD0 elena=banc32 sora=0,0.6 mus=confidence
~ 0.6
*! remi va mireille
remi {tender} [tend]: Madame Mireille, le livre pour votre petite-fille, c’est moi qui l’achète. Avec l’argent que l’inflation m’a fait gagner.
~ 1
mireille {surprised} [bouche]: Vous me **remboursez** ?
@ gros remi
remi {smirk} [hausse]: On peut dire ça comme ça !
@ large
# son applaudit
marco {happy} [appelle]: Bravo ! Ça, c’est de la **solidarité** !
# son maillet
aurore {smirk} [table]: Silence. … Enfin, dans une minute.
~ 0.8
* elena debout
* sora tourne elena
# musique silence
@ gros sora
* sora humeur surprised
~ 1.4
@ large
*! elena sort lent
~ 1
*! sora va 1.2,6 vite
sora {surprised} [cherche] >loin: Elle était là. Au dernier rang. Ma mère.
~ 0.8
* sora posture genou
* sora tient lettre
~ 1
* sora posture stand
@ gros sora
sora {sad} [-] >loin: Elle a laissé tomber un dessin. « Pour maman. Reviens vite. »
~ 1.6
sora {sad} [bouche] >loin: C’est **mon** écriture. J’avais sept ans.
+ indice dessin
--- suite
+ rel mireille 1
+ rel remi 1
Le vote a été reporté. Mireille a eu son livre. Et toi, tu as retrouvé un dessin : un soleil, une maison, trois bonshommes.
=== mission 9.7 | La désinflation
niveau: 1
diapos: D9 p. 40-43
fiches: 9.3.2 9.3.3
statut: conforme | exacte | 1 | oui
--- aller lieu:victor | Rends visite à Victor | Il t’a laissé un mot : « Venez. Il y a des choses qu’on ne dit pas devant un micro. »
--- scene lieu=victor victor=1.6,-2.6 sora=0,4.4 mus=souvenir jour=17.5
*! sora va -0.6,2.2
@ large
victor {serious} [invite]: Entrez. Excusez le désordre : ce sont toutes les lettres que j’ai reçues.
sora {surprised} [cherche]: Toutes ces lettres ? Mais pourquoi ?
~ 0.6
*! victor va -3,-3.2
* victor tient lettre
@ gros victor
victor {sad} [-]: Onze mille quatre cents. L’année où j’ai fait baisser l’inflation, beaucoup de gens ont perdu leur travail. Alors ils m’ont écrit. Des maçons m’ont même envoyé des **briques** : « Tenez, on n’en a plus besoin. »
~ 1.2
sora {sad} [bouche]: Vous les avez toutes lues ?
victor {serious} [oui]: J’en lis une chaque soir. J’en suis à neuf mille. … J’ai réussi : l’inflation est passée de douze et demi à quatre pour cent. Mais elle a coûté très cher aux gens.
* victor lache
@ duo victor sora
sora {serious} [pense]: Est-ce qu’on aurait pu faire autrement ?
victor {tired} [soupire]: C’est la question que je me pose depuis trente ans. Faites le calcul, s’il vous plaît. Moi, je n’ose plus.
--- donnees historiques, puis fictives | Ce que coûte une désinflation
États-Unis, 1980 | inflation | 12,5 %
États-Unis, 1984 | inflation | 3,9 %
Chômage en trop, cumulé (Sachs, 1985) | | 10,4 points
Le modèle : la demande est freinée | \(DA\) | de \(110 - 2\pi\) à \(104 - 2\pi\)
Offre de court terme | \(OACT\) | \(\pi = \pi^a + 0{,}5\,(Y - 100)\)
Départ | | \(\pi = 5\,\%\) ; \(Y = 100\) ; but : 2 %
! Annonce **crédible** : tout le monde y croit tout de suite, \(\pi^a = 2\,\%\).
! Annonce **non crédible** : les gens attendent ce qu’ils ont vu la veille, \(\pi^a_t = \pi_{t-1}\).
> **Ratio de sacrifice** : \(SR = \dfrac{\text{cumul des excès de chômage}}{\text{baisse de l'inflation}}\).
plot: oada a=110 pa=5 a0=110
--- objectif
Calculer le prix d’un point d’inflation en moins, puis comparer une promesse que l’on **croit** et une promesse que l’on ne croit pas.
--- travail
? num calcul | Quel a été le **ratio de sacrifice** américain ?
rappel: \(SR = \dfrac{\text{cumul des excès de chômage}}{\text{baisse de l’inflation}}\) | Chômage en trop, cumulé : 10,4 points | Inflation : 12,5 % en 1980, 3,9 % en 1984
rep: ECO.sacrifice(10.4, 12.5, 3.9)
dec: 2
piege: 0.83 :: Tu as divisé dans l’autre sens. Le chômage en haut, l’inflation en bas.
sol: \(10{,}4 \div (12{,}5 - 3{,}9) = 10{,}4 \div 8{,}6 \approx 1{,}21\). Chaque point d’inflation en moins a coûté 1,21 point de chômage, cumulé sur quatre ans.
? num calcul | À ce prix, combien de points de chômage cumulés pour passer de 5 % à 2 % ?
rappel: Ratio de sacrifice : 1,21 point de chômage par point d’inflation (question 1)
rep: 3 * 10.4 / 8.6
unite: points
dec: 1
tol: 0.06
piege: 2.5 :: Tu as divisé 3 par 1,21. Il faut **multiplier**.
sol: \(3 \times 1{,}21 \approx 3{,}6\) points.
? num calcul | **Annonce crédible.** La demande passe à \(104 - 2\pi\), et tout le monde attend déjà 2 %. Quelle est la production ?
rappel: Tout le monde attend 2 %, et l’inflation est de 2 % | \(\pi = \pi^a + 0{,}5\,(Y - 100)\) : l’offre de court terme
rep: ECO.oada.equilibre(D.oada, 104, 2).Y
dec: 0
sol: 100. L’inflation tombe à 2 % tout de suite, et **personne** n’a perdu son emploi. Le miracle s’appelle la confiance.
? num calcul | **Annonce non crédible.** Personne n’y croit : on attend toujours 5 %. Quelle est l’inflation, la première année ?
rappel: \(Y = 104 - 2\pi\) : la demande freinée | \(\pi = \pi^a + 0{,}5\,(Y - 100)\) : l’offre, avec \(\pi^a = 5\,\%\)
rep: ECO.oada.equilibre(D.oada, 104, 5).pi
unite: %
dec: 1
piege: 2 :: 2 %, c’est l’objectif. On n’y est pas encore.
sol: \(2\pi = 5 + 2\), donc 3,5 %. Et la production tombe à 97. Tu reconnais ce point ? C’est celui de la « prévision de trop ».
? num calcul | L’année d’après, on attend 3,5 %. Quelle est l’inflation ?
rappel: 3,5 % : l’inflation de la première année (question 4) | \(Y = 104 - 2\pi\) et \(\pi = \pi^a + 0{,}5\,(Y - 100)\)
rep: ECO.oada.equilibre(D.oada, 104, 3.5).pi
unite: %
dec: 2
piege: 2 :: On descend à petits pas : la moitié du chemin à chaque fois.
sol: \(2\pi = 3{,}5 + 2\), donc 2,75 %, avec \(Y = 98{,}5\). Puis 2,375 % et 99,25… Des années de manque, faute d’avoir été cru.
? curseur meca | À toi : garde la demande freinée, et fais descendre l’inflation **attendue** jusqu’à ce que la récession disparaisse.
plot: oada a=104 pa=5 a0=110
param: pa | 1 | 6 | 0.25 | 5 | Inflation attendue πᵃ | %
but: pa <= 2.1 && pa >= 1.9
repere: pa=2
sol: C’est la **crédibilité** qui fait glisser l’OACT. Pas les briques.
? qcm modele | De quoi dépend le ratio de sacrifice ?
+ De la vitesse à laquelle les gens révisent leurs attentes, donc de la **crédibilité** de l’annonce :: Plus on te croit, moins ça coûte. Dans le modèle, il peut même tomber à zéro.
- Uniquement de la taille de la banque centrale :: Une grande banque que l’on ne croit pas est une grande banque qui crie.
- De rien : il vaut toujours 1,21 :: C’est un cas historique, pas une constante de la nature.
? qcm interp | Aux États-Unis, la désinflation avait été **annoncée**. Elle a quand même coûté des millions d’emplois. Qu’en conclure ?
+ L’annonce n’a pas été crue : après dix ans de promesses non tenues, les gens attendaient de **voir** :: C’est la leçon de Victor. Une promesse se paie avec toutes les précédentes.
- Il ne sert à rien d’annoncer :: Au contraire : une annonce crue change tout. Il faut l’avoir méritée.
- Les gens étaient irrationnels :: Après tant de promesses cassées, ne pas croire était très raisonnable.
--- correction
1. **Désinflation** : ratio de sacrifice, puis comparaison d’une annonce crédible et d’une annonce non crédible dans OA/DA.
2. La réduction de l’inflation passe par une contraction de DA. Crédible : \(\pi^a\) s’ajuste tout de suite. Non crédible : anticipations adaptatives.
3. \[ SR = \frac{\text{cumul des excès de chômage}}{\text{réduction d'inflation}} \qquad \pi_t = \pi^a_t + \lambda\,\big(DA(\pi_t) - Y_n\big) \]
4. \(SR = 10{,}4/(12{,}5 - 3{,}9)\). Non crédible : \(2\pi = 5 + 2\), puis \(2\pi = 3{,}5 + 2\)…
5. - Ratio de sacrifice : **{{ECO.sacrifice(10.4,12.5,3.9)|2}}**.
| Année | Annonce crue | Annonce non crue |
| :--- | :---: | :---: |
| 1 | **2 % ; 100** | **3,5 % ; 97** |
| 2 | 2 % ; 100 | **2,75 % ; 98,5** |
| 3 | 2 % ; 100 | **2,375 % ; 99,25** |
6. À long terme, les deux histoires finissent au même endroit : 2 % et 100. La différence, ce sont les **années** entre les deux, et les gens qui les ont vécues. La crédibilité est un capital : elle s’accumule lentement, et se perd en un discours.
7. - Inverser le ratio.
- Croire que la désinflation coûte pour toujours : à long terme, le chômage revient à son niveau structurel.
- Oublier que ce coût est mesuré en **cumulé**, sur plusieurs années.
--- scene lieu=victor victor=-3,-3.2 sora=-0.6,2.2 mus=triste jour=19
~ 1
victor {sad} [-]: Zéro. Si les gens m’avaient cru tout de suite, il n’y aurait eu **aucun** chômage en plus.
sora {tender} [non]: Mais ils ne vous ont pas cru, parce que d’autres avaient menti **avant** vous.
~ 1.2
*! victor va bureau
* victor tient lettre
@ gros victor
victor {tender} [-]: Cette lettre, je la relis souvent. « Monsieur, j’ai perdu ma maison à cause de vous. Je **comprends** pourquoi vous l’avez fait. Mais je ne vous pardonne pas. »
~ 1.8
@ gros sora
* sora humeur sad
sora {sad} [-]: « Comprendre quelqu’un, ça ne veut pas dire lui donner raison. »
~ 0.8
victor {surprised} [-]: C’est très juste. Qui a dit ça ?
sora {tender} [-]: Mon grand-père. Il était horloger.
* victor lache
~ 1
victor {determined} [invite]: Vous savez jouer aux échecs ?
sora {smirk} [non]: Non.
victor {smirk} [oui]: Tant mieux. On va jouer à autre chose. Revenez ce soir.
--- suite
+ rel victor 1
Onze mille quatre cents lettres. Il en lit une par soir. Il dit qu’il s’arrêtera quand il aura fini, et qu’il espère ne pas finir trop vite.
=== mission 9.8 | Le jeu de la banque centrale
niveau: 1
diapos: D9 p. 43-51
fiches: 9.3.4 9.3.5 9.3.6 9.4
statut: conforme | exacte | 1 | oui
--- aller lieu:victor | Joue avec Victor | La nuit tombe. L’échiquier est prêt.
--- scene lieu=victor victor=jeu1 sora=0.6,3.6 mus=nuit jour=21
*! sora va jeu2
victor {serious} [precise]: Voici le jeu. Moi, je joue **les gens** : je dis quelle inflation j’attends. Vous, vous jouez la **Banque centrale** : vous choisissez l’inflation, juste après moi.
sora {happy} [croise]: Et moi, je veux peu d’inflation.
victor {smirk} [oui]: Oui. Mais vous voulez **aussi** que l’économie produise un peu plus que d’habitude. Tous les gouvernements le veulent.
~ 0.6
sora {serious} [pense]: Et comment je peux obtenir ça ?
@ gros victor
victor {serious} [-]: En me surprenant : en faisant plus d’inflation que ce que j’attendais.
~ 1
victor {smirk} [invite]: Premier tour. Je vous fais **entièrement** confiance : j’attends zéro pour cent. À vous de jouer !
--- donnees fictives | La règle du jeu (Barro et Gordon, 1983)
Perte de la banque centrale | \(L\) | \(\tfrac12\pi^2 + \tfrac12\,(y - \tilde y)^2\)
Écart de production | \(y\) | \(\pi - \pi^a\) : seule la surprise fait produire
Écart visé | \(\tilde y\) | 4 points
Ordre du jeu | 1. les marchés annoncent \(\pi^a\) | 2. la banque centrale choisit \(\pi\)
! Marchés rationnels : ils connaissent les envies de la banque centrale.
! La banque centrale n’est **liée** par aucune règle : elle est « discrétionnaire ».
> Plus la perte est petite, plus la banque centrale est contente. Elle voudrait \(\pi = 0\) **et** \(y = 4\). Elle ne peut pas avoir les deux.
plot: barro
--- objectif
Jouer la banque centrale, trouver sa meilleure réponse, puis deviner ce qu’attendent des marchés qui ont tout compris.
--- travail
? curseur meca | Victor attend **0 %**. Choisis l’inflation qui te donne la plus petite perte.
plot: barro
param: pi | 0 | 6 | 0.25 | 0 | Inflation choisie π | %
but: Math.abs(pi - 2) < 0.13
repere: pi=2
sol: \(\pi = 2\). Tu avais promis zéro. Tu viens de mentir, un peu. C’était **tentant**.
? num calcul | Combien valait ta perte si tu avais tenu parole (\(\pi^a = 0\), \(\pi = 0\)) ?
rappel: Perte : \(L = \tfrac12\pi^2 + \tfrac12\,(y - 4)^2\) | \(y = \pi - \pi^a\) : seule la surprise fait produire
rep: ECO.barro.loss(0, 0, 4)
dec: 0
piege: 16 :: N’oublie pas le ½ devant le carré.
sol: \(\tfrac12 \times 0 + \tfrac12 \times (0 - 4)^2 = 8\).
? num calcul | Et avec la surprise (\(\pi^a = 0\), \(\pi = 2\)) ?
rappel: Perte : \(L = \tfrac12\pi^2 + \tfrac12\,(y - 4)^2\) | \(y = \pi - \pi^a\) | En tenant parole, la perte était de 8 (question 2)
rep: ECO.barro.loss(2, 0, 4)
dec: 0
piege: 2 :: Tu as oublié la seconde moitié : \(y = 2\), il manque encore 2 pour arriver à 4.
sol: \(\tfrac12 \times 4 + \tfrac12 \times (2 - 4)^2 = 2 + 2 = 4\). Deux fois mieux. Une fois.
? trou modele | Quelle est ta règle de décision, pour n’importe quelle attente ? (On annule la dérivée de la perte.)
rappel: Perte : \(L = \tfrac12\pi^2 + \tfrac12\,(y - 4)^2\) | \(y = \pi - \pi^a\)
formule: \pi^*_t = \frac{[\tilde y] + [\pi^a_t]}{[2]}
jetons: \tilde y ; \pi^a_t ; 2 ; Y_n ; 4\pi
indice: vérifie : avec \(\pi^a = 0\) et \(\tilde y = 4\), on doit trouver 2.
sol: \(\pi - 0 + (\pi - \pi^a - \tilde y) = 0\), donc \(2\pi = \tilde y + \pi^a\).
? num calcul | Deuxième partie. Victor n’est plus naïf : il attend **2 %**. Que choisis-tu ?
rappel: Ta règle de décision : \(\pi = \dfrac{\tilde y + \pi^a}{2}\) (question 4) | \(\tilde y = 4\) : l’écart de production visé
rep: ECO.barro.best(2, 4)
unite: %
dec: 0
piege: 2 :: S’il attend 2 et que tu fais 2, tu ne surprends personne.
sol: \((4 + 2) \div 2 = 3\,\%\). Encore un cran au-dessus. Et Victor le note.
? num calcul | Victor sait maintenant comment tu raisonnes. Quelle inflation attend-il pour ne **jamais** se tromper ? (\(\pi^a = \frac{4 + \pi^a}{2}\))
rappel: 4 : l’écart de production visé, \(\tilde y\) | Ta règle de décision : \(\pi = \dfrac{4 + \pi^a}{2}\) (question 4)
rep: ECO.barro.equilibre(4).pi
unite: %
dec: 0
piege: 2 :: Avec 2, tu choisirais 3 : il se tromperait encore.
sol: \(2\pi^a = 4 + \pi^a\), donc \(\pi^a = 4\,\%\). Et ta meilleure réponse est alors… 4 %.
? num calcul | Quelle est ta perte, à la fin ? (\(\pi^a = 4\), \(\pi = 4\), \(y = 0\))
rappel: Perte : \(L = \tfrac12\pi^2 + \tfrac12\,(y - 4)^2\) | 4 % : l’inflation à laquelle Victor ne se trompe jamais (question 6)
rep: ECO.barro.equilibre(4).loss
dec: 0
piege: 8 :: Il y a deux moitiés : \(\tfrac12 \times 16 + \tfrac12 \times 16\).
sol: \(8 + 8 = 16\). Le pire résultat de la soirée : de l’inflation, et **aucune** activité en plus.
? ordre modele | Pour résoudre un jeu comme celui-là, dans quel ordre faut-il raisonner ? (**Induction à rebours**.)
# L’étape 3 : comment prix et production s’ajustent
# L’étape 2 : ce que la banque centrale choisira
# L’étape 1 : ce que les marchés attendent, sachant tout cela
indice: on commence par la fin. Comme quand on prépare un voyage à partir de l’heure du train.
? ordre meca | Cinquante ans d’histoire monétaire. Remets les époques dans l’ordre.
# Les banques centrales dépendent des gouvernements, et surprennent
# Les années 1970 : plus personne ne les croit
# Les années 1980 : banques indépendantes, désinflation coûteuse
# La Grande Modération : inflation basse et stable
# Depuis 2008 : taux à zéro, achats de titres, stabilité financière, transition verte
indice: la confiance, la trahison, la facture, le calme, les nouvelles questions.
? qcm interp | Quelle est la morale du jeu ?
rappel: Parole tenue : perte 8 (question 2). Surprise, une seule fois : 4 (question 3) | Quand tout le monde a compris : 16 (question 7)
+ On perd à cause de la **tentation**, même avec de bonnes intentions. Il faut donc s’attacher les mains : c’est l’incohérence temporelle :: Ulysse au mât du navire. Il ne se méfie pas des sirènes. Il se méfie de **lui**.
- Les banquiers centraux sont malhonnêtes :: Tu viens de mentir au premier coup. Tu te sens malhonnête ?
- Il ne faut jamais faire de promesse :: Il faut en faire peu, et se donner les moyens de les tenir.
? choix avis | Demain, Victor parle devant l’Assemblée. Il te demande quelle solution défendre.
* Une banque centrale **indépendante** du pouvoir politique | choix regle=independance | rel jeanne 1 | rel victor 1 :: Victor hoche la tête. « Alors personne ne pourra lui téléphoner la veille d’une élection. »
* Un gouverneur à la réputation **conservatrice**, que l’on croit sur parole | choix regle=conservateur | rel victor 1 :: Victor sourit tristement. « Quelqu’un qui a déjà reçu des briques. »
* Une **règle** publique, écrite, que chacun peut vérifier | choix regle=regle | rel jeanne 1 | rel victor 1 :: Victor regarde l’échiquier. « Une partition. Jeanne sera contente : on lira enfin l’entrée. »
--- correction
1. **Jeu séquentiel de Barro et Gordon** (1983), résolu par induction à rebours.
2. Marchés rationnels. Banque centrale sans engagement préalable, qui vise un écart de production \(\tilde y > 0\). On pose \(\lambda = 1\).
3. \[ L_t = \tfrac12\pi_t^2 + \tfrac12(y_t - \tilde y)^2,\quad y_t = \pi_t - \pi^a_t \quad\Rightarrow\quad \pi^*_t = \frac{\tilde y + \pi^a_t}{2} \quad\Rightarrow\quad \pi^a_t = \pi_t = \tilde y,\ \ y_t = 0 \]
4. \(\tilde y = 4\). Réponses à \(\pi^a = 0\), \(2\), puis \(4\).
5. | Comportement | \(\pi^a\) | \(\pi\) | \(y\) | Perte |
| :--- | :---: | :---: | :---: | :---: |
| Règle crédible, \(\pi = 0\) tenu | 0 | 0 | 0 | **{{ECO.barro.loss(0,0,4)|0}}** |
| Surprise après une annonce crue | 0 | 2 | 2 | **{{ECO.barro.loss(2,0,4)|0}}** |
| Discrétion anticipée par les marchés | 4 | 4 | 0 | **{{ECO.barro.equilibre(4).loss|0}}** |
6. La surprise est tentante une fois (4 < 8). Mais elle détruit la réputation, et l’on finit au pire résultat (16) : de l’inflation sans aucun gain de production. C’est le **biais inflationniste**. Trois remèdes : l’indépendance, un gouverneur conservateur (\(\tilde y \approx 0\)), une règle. Et, dans les données, les pays aux banques centrales les plus indépendantes ont eu moins d’inflation (Alesina et Summers, 1993).
7. - Résoudre dans l’ordre du temps, au lieu de partir de la **fin**.
- Croire que \(\tilde y > 0\) augmente durablement la production.
- Oublier les deux ½.
--- scene lieu=victor victor=jeu1 sora=jeu2 mus=nuit jour=23
~ 1
victor {tired} [soupire]: Voilà. En trois tours, je ne vous fais plus confiance. Dans mon pays, il a fallu quinze ans pour en arriver là.
sora {serious} [pense]: Et pour regagner la confiance ?
victor {serious} [montre_cote]: Toute une vie.
~ 1
@ gros sora
sora {serious} [medaillon_]: Ma mère voudrait supprimer ce jeu. Elle déciderait de tout, toute seule.
@ gros victor
victor {serious} [non]: Alors il n’y aurait plus personne pour lui dire qu’elle se trompe. C’est **ça**, le danger.
~ 1.2
# son telephone
* victor debout
*! victor va bureau
victor {surprised} [telephone]: Oui ? … Oui. {Il|Elle} est là.
~ 1.4
@ duo victor sora
victor {serious} [-]: C’était le Centre de coordination. Votre mère vous attend, à l’aube. Elle a dit : « Qu’{il|elle} vienne {seul|seule}. S’il vous plaît. »
~ 1
victor {tender} [-]: Elle a dit « s’il vous plaît », {nom}.
--- suite
+ rel victor 1
Dans quelques heures, tu sauras. Le médaillon ne tremble plus. Il attend, lui aussi.
=== scene fin lieu=centre elena=poste sora=0,6 jour=5.7 mus=silence sobre=1
# tictac 0.08
@ large
* elena dos
~ 2.4
*! sora va 0,1.6 lent
~ 1
* elena tourne sora
~ 1.2
@ gros elena
elena {serious} [-]: Tu as vu les crises, {nom}. Les récoltes perdues, les usines fermées, les familles qui n’arrivent plus à payer leurs factures. Tu sais maintenant ce qui arrive quand on ne fait rien.
@ duo elena sora
sora {serious} [-]: Je sais aussi ce qui arrive quand on décide avec un modèle incomplet.
elena {serious} [explique]: Les institutions ont échoué. Elles ont les chiffres, les outils, les économistes. Et pourtant, elles hésitent jusqu’à ce qu’il soit trop tard.
* sora avance 0.8
@ gros sora
sora {serious} [precise]: Elles hésitent parce qu’une décision n’a pas le même effet sur tout le monde. Quand les prix montent, Mireille s’appauvrit. Mais Rémi rembourse sa dette plus facilement.
elena {serious} [croise]: Alors tu préfères que les régions se contredisent ?
sora {determined} [non]: Je préfère qu’elles puissent corriger leurs erreurs. Coordonner, ce n’est pas contrôler.
*! elena va 1.6,-0.6 lent
@ duo elena sora
elena {worried} [-]: Et si je peux éviter une nouvelle crise ?
~ 0.8
@ gros sora
sora {serious} [explique]: Alors montre tes calculs. Publie tes données. Explique tes choix. Mais n’empêche pas les gens de te dire que tu te trompes.
~ 1
* sora tient medaillon_main
* elena regarde sora
@ gros elena
* elena humeur sad
~ 1.6
elena {tender} [-]: Hector t’a donc appris à douter.
@ gros sora
sora {serious} [-]: Il m’a appris à vérifier. Ce n’est pas pareil.
~ 1.4
* sora lache
* elena humeur serious
*! elena va poste
# musique tension
* elena tape
# son ecran
@ large
~ 1.2
elena {serious} [montre_haut]: Alors vérifie ceci. Toutes les régions ont emprunté pour traverser ces crises. Dis-moi combien de temps elles pourront encore rembourser.
~ 0.6
# son alarm
# secousse 0.12 0.6
* sora regarde haut
* sora humeur worried
@ gros sora
~ 1.8
# tictac 0
# noir 1
=== scene matin at=0,17,3.14 mireille=1.6,1.4 jeanne=-1.6,1.2 victor=0.2,2.4 sora=0.3,-1.6 jour=7.2 mus=atelier fondu=1.6
@ large
~ 1.4
jeanne {worried} [bouche]: Alors, votre mère ?
sora {tired} [-]: Pour les dettes, elle a raison. C’est ça, le pire. Elle a **raison**.
~ 0.8
mireille {tender} [tend]: Tenez : un pain, deux œufs, une orange. Vous n’avez rien mangé.
@ gros sora
~ 1
* sora tient lettre
sora {sad} [-]: « Avant la dernière porte. » C’est la dernière lettre d’Hector.
# son papier
hector {tender} [-]: Ta mère va te montrer un vrai problème. Et ensuite, elle te proposera une mauvaise solution. Ce sera difficile de lui dire non, parce que le problème est vrai.
@ large
hector {tender} [-]: Voici la seule règle que j’aie jamais trouvée. Elle marche pour les banques, pour les États, et pour les familles.
@ gros sora
hector {serious} [-]: Demande toujours qui a promis quoi, et à qui.
~ 2
+ ouvre l4
* sora lache
victor {serious} [montre_cote]: Allez à Port-Créance. Le train part à sept heures quarante. Là-bas, toutes les dettes sont **écrites** : on sait qui a promis quoi.
sora {determined} [medaillon_]: Alors c’est là que tout va se jouer.
# son train
~ 1.6
`);
