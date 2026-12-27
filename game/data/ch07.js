/* Chapitre 7 : Bourselac, la ville des décisions invisibles */
window.MV.POINTS.bourse = { place: [0, -16.5, 0], parvis: [0, 18.5, 3.14], depart: [0, -60, 3.14] };
window.MV.chapitre(7, {
  id: 'bourse', nom: 'Bourselac', sous: 'La ville des décisions invisibles', acte: 'II', couleur: '#b08a2e',
  desc: 'Des façades dorées, un lac tranquille, et des files d’attente devant les guichets. Ici, un mot peut arrêter une grue.',
  horizon: 'Quelques trimestres : la demande et les taux.',
  eco: { Z: 460, u: -40, v: 60, masse: 1, rate: 6 },
  meteo: (p, E, fini) => ({ gris: fini ? 0.05 : 0.3 }),
  indic: (p, E) => { const q = E.islm.solve(E.D.islm, { spending: p.Z, shockIS: p.u, shockLM: p.v, target: p.masse > 0.5 ? 'money' : 'rate', rate: p.rate }); return [
    { t: 'Demande agrégée', v: q.Y, f: MV.fr(q.Y) + ' millions', h: 'mercure', d: 'Tout ce que l’on veut acheter : consommation, investissement, dépenses publiques.' },
    { t: 'Taux d’intérêt de court terme', v: q.i / 100, f: MV.fr(q.i, 1) + ' %', h: 'mercure', d: p.masse > 0.5 ? 'La banque centrale fixe la quantité de monnaie : le taux bouge tout seul.' : 'La banque centrale fixe ce taux.' },
    { t: 'Monnaie en circulation (réelle)', v: q.M, f: MV.fr(q.M) + ' millions', h: 'mercure', d: p.masse > 0.5 ? 'Fixée par la banque centrale.' : 'Elle s’ajuste toute seule à la demande de monnaie.' },
    { t: 'Investissement (par rapport à un taux de 6 %)', v: -10 * (q.i - 6), f: (q.i <= 6 ? '+' : '') + MV.fr(-10 * (q.i - 6)) + ' millions', h: 'mercure', d: 'Un point de taux en plus, dix millions d’investissement en moins. Camille connaît cette ligne par cœur.' }]; },
  plot: p => ['islm', { dZ: p.u, v: p.v, taux: p.masse > 0.5 ? 0 : 1, i: p.rate }]
}, String.raw`
=== indice audio | Une voix sur une bande | zero
Une réunion enregistrée il y a douze ans, à la Banque centrale de Bourselac. On y entend la voix d’**Elena**. Elle dit que les institutions échouent parce qu’elles ne savent pas ce que les gens **vont faire**.
Sa dernière phrase : « Alors, il faudra décider à leur place. » Sur l’étiquette : « Copie envoyée au Bureau de prévision, Kinetik-Ville ».
=== lettre l2 | Deuxième lettre : « Quand tout le monde aura peur de son argent »
{Mon cher petit|Ma chère petite} {nom},
Te voilà dans la ville de l’argent. Regarde bien un billet : ce n’est que du papier. Il a de la valeur parce que tout le monde lui fait **confiance**. Si la confiance disparaît, il ne vaut plus rien.
À onze ans, ta mère a vu une longue file devant une banque. Il pleuvait. Les gens avaient peur, et ils voulaient tous retirer leur argent. Elle m’a demandé : « Pourquoi personne ne les arrête ? »
Je lui ai répondu : « Parce que chacun a raison d’avoir peur, si tous les autres ont peur aussi. »
Elle a réfléchi, puis elle a dit : « Alors il faut quelqu’un au-dessus, pour décider. »
J’ai ri. J’aurais dû m’asseoir à côté d’elle, et lui en parler longtemps.
*Hector*
=== mission 7.1 | Le marché des biens
niveau: 1
diapos: D7 p. 3 et 5-9
fiches: 7 7.0 7.1 7.1.1 7.1.2 7.1.3 7.1.4 7.1.5
statut: conforme | exacte | 1 | oui
--- aller ville:bourse | Rejoins Bourselac | L’argent parti de Chronopolis est arrivé ici.
--- scene at=0,-16.5,0 camille=-1.7,0.9 fabien=1.9,1.6 sora=0.2,-5 mus=finance jour=9.5
* fabien tient pain
@ large
~ 1
fabien {happy} [appelle] >loin: Mesdames et messieurs, pas de panique ! Le gouvernement a **un plan** !
camille {angry} [hanches]: Moi, j’en ai quarante-deux, des plans. Et tous mes chantiers sont arrêtés !
* fabien lache
fabien {surprised} [bouche]: Quarante-deux ?
camille {angry} [compte]: Oui, tout un quartier : trois cent douze logements. J’ai les grues et les ouvriers. Mais la banque refuse de me prêter l’argent. Alors on attend !
*! sora va 0.2,-1.3
sora [salut] >tous: Bonjour. J’arrive de Chronopolis. Là-bas, quatre mille cinq cents personnes cherchent du travail.
@ gros camille
camille {surprised} [front]: Et moi, j’aurais du travail pour elles pendant trois ans ! Il y a des ouvriers, il y a des projets… mais il manque **l’argent** pour démarrer.
*! fabien va sora
fabien {happy} [serre_main]: C’est là que j’interviens ! Fabien Lacombe, ministre des Finances. Mon idée : l’État dépense cent millions, et hop, tout repart !
sora {smirk} [pense]: Et « hop », ça fait combien, exactement ?
fabien {worried} [nuque]: Euh… Bonne question. Mes conseillers évitent toujours d’y répondre.
camille {smirk} [invite] >sora: Venez à mon atelier. J’ai une grande table et une calculatrice. On va compter.
--- aller lieu:atelier | Entre dans l’atelier de Camille | Au nord-est de la place ronde.
--- scene lieu=atelier camille=-2.4,1.4 fabien=1.3,0.35 sora=0.4,4.6 mus=chiffres
* fabien devant
* fabien absorbe
* fabien remarque 0.75
fabien {happy} [loupe]: Oh, une maquette ! Il y a même des **petits chiens** !
camille {tender} [montre]: Un quartier sans chien, ce n’est pas un vrai quartier.
*! sora va 0,2.9
camille {serious} [explique] >tous: Regardez ce qui se passe quand je construis. Je paie un maçon. Avec cet argent, le maçon va au marché. Le marchand fait réparer son camion. Et le garagiste achète des chaussures à sa fille.
sora {happy} [compte]: Donc l’argent que tu dépenses devient le revenu de quelqu’un. Et cette personne le dépense à son tour.
fabien {happy} [applaudit]: Et ça continue pour toujours !
@ gros sora
sora {smirk} [non]: Non. À chaque étape, les gens gardent un peu d’argent de côté. Donc l’effet diminue petit à petit. On va calculer le total.
--- donnees fictives | Le plan de Fabien
Propension marginale à consommer | \(C'\) | 0,6 : sur 1 écu de plus, on en dépense 0,60
Dépense publique supplémentaire | \(\Delta G\) | 100 millions
Demande avant le plan | \(Y\) | 1 000 millions
! Économie fermée : \(Y^d = C + I + G\). Le taux d’intérêt ne bouge pas.
! **H1** : \(C\) augmente avec le revenu disponible \(Y - T\). **H2** : \(0 < C' < 1\). **H3** : \(C\) baisse quand le taux réel de long terme monte.
! **H4** : \(I\) augmente avec les ventes. **H5** : \(I\) baisse quand le taux réel de long terme monte.
> **Demande agrégée** : tout ce que les ménages, les entreprises et l’État veulent acheter, pour chaque niveau d’inflation.
> Taux **réel** : taux affiché moins inflation attendue, \(i_{LT} - \pi^a_{LT}\). C’est lui qui compte, parce que c’est lui qui dit combien de **choses** on devra rendre.
plot: islm taux=1
--- objectif
Ranger les dépenses, retrouver les cinq hypothèses de la relation **IS**, puis calculer l’effet du plan grâce au **multiplicateur**.
--- travail
? tri meca | À quelle partie de la demande appartient chaque dépense ?
cat: c=🛒 C : consommation | i=🏗️ I : investissement | g=🏛️ G : dépenses publiques
o c | Une famille achète un vélo :: La consommation des ménages.
o i | Une imprimerie achète une presse :: Elle servira à produire pendant des années.
o i | Un couple fait construire sa maison :: Eh oui : pour les ménages, le **logement** est de l’investissement.
o g | La ville répare le toit de l’école :: C’est l’État (ou la ville) qui paie.
? tri modele | Les hypothèses : que fait chaque dépense ?
cat: p=📈 Elle augmente | m=📉 Elle diminue
o p | La consommation, quand le revenu disponible augmente (H1) :: Plus d’argent en poche, plus d’achats.
o m | La consommation, quand le taux réel de long terme monte (H3) :: Le crédit coûte plus cher, et l’épargne rapporte plus.
o p | L’investissement, quand les ventes augmentent (H4) :: Il faut plus de machines pour servir tout le monde.
o m | L’investissement, quand le taux réel de long terme monte (H5) :: Même sans emprunter ! Placer son argent rapporte davantage : c’est un **coût d’opportunité**.
? num calcul | Calcule le **multiplicateur** : \(\dfrac{1}{1 - C'}\).
rappel: \(C^{\prime} = 0{,}6\) : sur 1 écu de plus, on en dépense 0,60
rep: ECO.islm.multRate(D.islm)
dec: 1
piege: 1.67 :: Tu as fait 1 ÷ 0,6. Il faut diviser par ce qui **fuit** à chaque tour : 1 − 0,6 = 0,4.
piege: 1.6 :: Tu as additionné 1 et 0,6 : c’est l’effet après deux tours seulement.
sol: \(1 \div (1 - 0{,}6) = 1 \div 0{,}4 = 2{,}5\).
? ordre meca | Une dépense de 100 fait le tour de la ville. Remets les vagues dans l’ordre.
rappel: À chaque tour, on dépense 60 % de ce qu’on a reçu
# 100 : l’État paie les maçons
# 60 : les maçons dépensent au marché
# 36 : les maraîchers font réparer leurs camions
# 21,6 : les garagistes achètent des chaussures
indice: à chaque tour, on multiplie par 0,6.
? num calcul | De combien la demande augmente-t-elle **au total** avec le plan de Fabien ?
rappel: Le multiplicateur : 2,5 (question 3) | Le plan de Fabien : \(\Delta G = 100\) millions | Demande avant le plan : 1 000 millions
rep: ECO.islm.multRate(D.islm) * 100
unite: millions
dec: 0
piege: 100 :: 100, c’est seulement le premier tour.
piege: 160 :: 160, c’est après deux tours. Les suivants comptent aussi.
piege: 1250 :: 1 250, c’est la **nouvelle** demande. On cherche la hausse.
sol: \(2{,}5 \times 100 = 250\) millions. La demande passe de 1 000 à 1 250.
? qcm modele | On écrit souvent une relation IS **simplifiée** : \(Y^d = C(Y^d - T) + I(i_{LT} - \pi^a_{LT}) + G\). Qu’a-t-on laissé tomber, et pourquoi ?
+ L’effet du taux sur \(C\) et l’effet du revenu sur \(I\), parce qu’ils sont petits dans les données :: Oui. Le revenu agit surtout par la consommation, le taux surtout par l’investissement. On garde l’essentiel.
- La consommation, parce qu’elle est trop difficile à mesurer :: C’est la plus grosse part de la demande !
- Rien : c’est la même formule :: Compare : dans la version générale, \(C\) **et** \(I\) dépendent chacun du revenu **et** du taux.
? qcm interp | Fabien s’écrie : « Alors, dépenser ne coûte rien ! » Que réponds-tu ?
rappel: Résultat de la question 5 : 100 dépensés, 250 de demande en plus | L’hypothèse : le taux d’intérêt ne bouge pas
+ Le multiplicateur suppose un taux fixe, et quelqu’un devra financer les 100. En France, on l’estime plutôt vers 1,4 :: Exactement. 2,5 est un résultat **du modèle**, avec ces hypothèses. La réalité a des fuites partout.
- Oui : 100 deviennent 250, c’est gratuit :: Il faut bien trouver les 100 premiers. On en parlera à table.
- Non : une dépense publique n’a jamais aucun effet :: Avec des ouvriers disponibles et un taux stable, elle en a un.
--- correction
1. **Marché des biens** : relation IS, et multiplicateur keynésien des dépenses publiques.
2. Hypothèses H1 à H5, économie fermée, taux d’intérêt **fixe**, capacités de production disponibles.
3. \[ Y^d = C\big(\underset{+}{Y^d - T},\ \underset{-}{i_{LT}-\pi^a_{LT}}\big) + I\big(\underset{+}{Y^d},\ \underset{-}{i_{LT}-\pi^a_{LT}}\big) + G \]
Version simplifiée : \(Y^d = C(Y^d - T) + I(i_{LT} - \pi^a_{LT}) + G\), et alors \(\dfrac{dY}{dG} = \dfrac{1}{1 - C'}\).
4. \(\dfrac{1}{1 - 0{,}6}\), puis \(2{,}5 \times 100\). Tour par tour : \(100 + 60 + 36 + 21{,}6 + \dots\)
5. - Multiplicateur : **{{ECO.islm.multRate(D.islm)|1}}**.
- Hausse de la demande : **{{ECO.islm.multRate(D.islm)*100|0}} millions**, de 1 000 à 1 250.
6. Chaque écu dépensé devient le revenu de quelqu’un, qui en dépense une partie. Plus on épargne (plus \(C'\) est petit), plus la vague s’éteint vite. L’hypothèse H2 est indispensable : si \(C'\) valait 1, la vague ne s’arrêterait jamais.
7. - Diviser par \(C'\) au lieu de \(1 - C'\).
- Donner la nouvelle demande (1 250) au lieu de la hausse (250).
- Classer un logement neuf dans la consommation.
- Oublier la condition « le taux d’intérêt ne bouge pas ».
--- scene lieu=atelier camille=-2.4,1.4 fabien=2.4,1.6 sora=0,2.9 mus=debat
fabien {happy} [victoire] >tous: On dépense cent, et la production augmente de deux cent cinquante ! C’est de la **magie** !
camille {smirk} [croise]: Non, c’est l’effet **multiplicateur** : le même argent sert plusieurs fois.
sora {serious} [precise] >tous: Mais attention : ce calcul suppose que le taux d’intérêt ne change pas.
~ 0.6
fabien {worried} [regarde_montre]: Et… il change ?
*! camille va 0.9,-3
camille {serious} [montre_haut] >tous: Oui. C’est Jeanne, à la Banque centrale, qui décide. Quand elle le monte, emprunter coûte plus cher, et mes chantiers s’arrêtent.
@ gros fabien
fabien {worried} [front]: Jeanne… Elle me fait un peu peur.
--- suite
+ rel camille 1
+ rel fabien 1
Il y a des bras à Chronopolis, et des plans à Bourselac. Entre les deux, il manque une chose que personne ne voit.
=== mission 7.2 | La tour monétaire
niveau: 1
diapos: D7 p. 10-11 et 20-23
fiches: 7.1.6 7.1.7 7.3 7.3.1 7.3.2 7.3.3
statut: conforme | exacte | 1 | oui
--- aller lieu:banque | Entre à la Banque centrale | Au sud de la place, sous le dôme doré.
--- scene lieu=banque theophile=client1 samia=comptoir1 jeanne=0.6,-0.6 sora=0.4,7 mus=panique
# son foule
@ large
~ 1
theophile {worried} [appelle]: Je veux tout mon argent ! **Tout !** En petits billets ! Et en grands aussi !
samia {tired} [billets]: Monsieur Théophile, c’est la troisième fois cette semaine. Vous retirez votre argent, vous avez peur des voleurs, et vous le rapportez.
*! jeanne va theophile
theophile {serious} [precise]: Oui, mais cette fois, j’ai acheté un **gros matelas** pour le cacher.
jeanne {tender} [main_epaule]: Théophile, votre argent est en sécurité ici.
theophile {worried} [sac]: C’est toujours ce qu’on dit juste avant une catastrophe !
*! theophile sort
*! sora va -1.6,2.4
# musique banque
jeanne {serious} [croise] >sora: Et ils sont quatre cent mille à avoir peur comme lui… Vous êtes {nom}, je crois. Camille m’a prévenue. Je suis Jeanne Aubert, je dirige la Banque centrale.
sora {smirk} [salut]: On dit qu’un seul mot de vous peut faire bouger les prix.
@ gros jeanne
jeanne {smirk} [-]: Même quand je tousse ! La dernière fois, les marchés ont cru que c’était un message. J’ai dû expliquer que j’avais juste **un rhume**.
~ 0.6
jeanne {serious} [explique]: L’argent, c’est comme le sang : il doit **circuler**. En ce moment, tout le monde garde le sien. Il y en a autant qu’avant, mais il ne bouge plus.
sora {serious} [medaillon_]: Et vous pouvez faire quelque chose ?
jeanne {serious} [compte]: Oui, de deux façons. Je peux choisir le **prix** de l’argent, c’est-à-dire le taux d’intérêt. Ou je peux choisir sa **quantité**. Mais jamais les deux en même temps.
--- donnees fictives | La monnaie de Bourselac
Monnaie en circulation | \(M\) | 500 millions
Prix moyen d’un achat | \(P\) | 2 écus
Vitesse de circulation, en temps normal | \(V\) | 4 : chaque écu sert quatre fois par an
Vitesse, depuis la panique | \(V\) | 3
Rendement réel d’un titre | \(r\) | 1 % par an ; inflation \(\pi = 2\,\%\)
! \(M \times V = P \times TR\), où \(TR\) est le nombre de transactions, proche de la production \(Y\).
! **H6** : la vitesse \(V\) augmente quand le taux de court terme \(i\) monte. Garder des billets coûte alors trop cher.
> Équilibre du marché de la monnaie, la relation **LM** : \(\dfrac{M}{P} = L(\underset{+}{Y},\ \underset{-}{i})\).
--- objectif
Mesurer ce que coûte la peur, trouver combien de monnaie il manque, et distinguer les deux **instruments** de la banque centrale.
--- travail
? num calcul | En temps normal, combien de transactions cette monnaie permet-elle ? (\(TR = MV/P\))
rappel: \(M = 500\) millions : la monnaie | \(V = 4\) : chaque écu sert quatre fois par an | \(P = 2\) écus : le prix moyen d’un achat
rep: ECO.quantite.transactions(500, 4, 2)
unite: millions
dec: 0
piege: 2000 :: 2 000, c’est la **valeur** des achats en écus. Il reste à diviser par le prix moyen.
piege: 4000 :: On divise par \(P\), on ne multiplie pas.
sol: \(500 \times 4 \div 2 = 1\,000\).
? num calcul | Pendant la panique, la vitesse tombe à 3. Combien de transactions, avec la même monnaie et les mêmes prix ?
rappel: \(TR = MV/P\) | \(M = 500\) millions ; \(P = 2\) écus | En temps normal, avec \(V = 4\) : 1 000 transactions (question 1)
rep: ECO.quantite.transactions(500, 3, 2)
unite: millions
dec: 0
sol: \(500 \times 3 \div 2 = 750\). Un quart des achats a disparu. Et pourtant, **pas un billet ne manque**.
? num calcul | Combien de monnaie Jeanne doit-elle **ajouter** pour revenir à 1 000 transactions, avec \(V = 3\) ?
rappel: \(M \times V = P \times TR\) | \(P = 2\) écus et \(TR = 1\,000\), donc \(P \times TR = 2\,000\) | 500 millions circulent déjà
rep: 2 * 1000 / 3 - 500
unite: millions
dec: 1
tol: 0.4
piege: 666.7 :: 666,7, c’est la monnaie **totale** nécessaire. 500 sont déjà là.
piege: 250 :: 250, c’est le nombre de transactions perdues, pas la monnaie qui manque.
indice: \(M = P \times TR \div V = 2 \times 1\,000 \div 3\).
sol: Il faut \(2\,000 \div 3 \approx 666{,}7\), donc ajouter \(\approx 166{,}7\) millions.
? num modele | Quel est le **coût d’opportunité** de garder des billets, c’est-à-dire l’écart entre le rendement réel des titres (\(r = 1\,\%\)) et celui de la monnaie (\(-\pi = -2\,\%\)) ?
rappel: \(\pi = 2\,\%\) : l’inflation, qui grignote les billets
rep: 1 - (-2)
unite: %
dec: 0
piege: 1 :: Tu as oublié que les billets **perdent** de la valeur avec l’inflation.
piege: -1 :: Attention aux deux signes moins : 1 − (−2).
sol: \(r - (-\pi) = r + \pi = i = 3\,\%\). C’est exactement le taux **nominal** ! Voilà pourquoi la demande de monnaie dépend de \(i\).
? tri modele | Prix ou quantité ? À quel instrument appartient chaque phrase ?
cat: t=🎯 Taux directeur (i fixé, M s’ajuste) | m=💧 Masse monétaire (M fixée, i s’ajuste)
o t | La banque centrale annonce un taux plancher et un taux plafond :: Si le marché touche l’un des deux, les banques viennent traiter avec elle.
o t | La courbe LM est **horizontale** :: À ce taux, elle fournit autant de monnaie qu’on en demande.
o m | Elle achète des obligations et verse de la monnaie, pour une quantité choisie :: C’est une opération d’**open market**.
o m | La courbe LM est **croissante** :: Plus d’achats, plus de besoin de monnaie, et comme elle ne bouge pas, c’est le taux qui monte.
? ordre meca | Comment la décision de Jeanne arrive-t-elle jusqu’à la grue de Camille ?
# La banque centrale baisse le taux que se font les banques entre elles
# Les opérateurs arbitrent : ils cherchent de meilleurs rendements plus loin
# Les taux de long terme baissent à leur tour
# Emprunter pour construire devient moins cher
# Camille signe, et la grue tourne
indice: du plus court au plus long, puis de la finance au béton.
? qcm interp | Pourquoi Jeanne ne peut-elle pas choisir à la fois \(i\) **et** \(M\) ?
+ Il n’y a qu’une équation, \(M/P = L(Y, i)\) : choisir l’un, c’est laisser l’autre s’ajuster :: Oui. Comme un marchand : il peut fixer le prix des pommes, ou le nombre de pommes vendues. Pas les deux.
- La loi le lui interdit :: Ce n’est pas une loi du parlement. C’est de l’arithmétique.
- Elle peut très bien choisir les deux :: Alors il n’y aurait plus personne pour faire l’équilibre entre l’offre et la demande.
--- correction
1. **Théorie quantitative de la monnaie**, puis relation **LM** : équilibre du marché de la monnaie.
2. **H6** : la vitesse dépend positivement du taux de court terme. \(TR \approx Y\) (on ignore les stocks et les ventes d’occasion). Prix donnés.
3. \[ M_tV_t = P_tTR_t \qquad \frac{M_t}{P_t} = L(Y_t^d, i_t) \qquad r_t - (-\pi_t) = i_t \]
4. \(TR = 500 \times 4/2\) ; \(500 \times 3/2\) ; \(M = 2 \times 1\,000/3\) ; \(1 - (-2)\).
5. - En temps normal : **{{ECO.quantite.transactions(500,4,2)|0}}** transactions. En panique : **{{ECO.quantite.transactions(500,3,2)|0}}**.
- Monnaie à ajouter : **{{2*1000/3-500|1}} millions**.
- Coût d’opportunité de la monnaie : **3 %**, le taux nominal.
6. Une panique ne détruit pas les billets : elle les **immobilise**. La banque centrale peut compenser, à condition de mesurer la peur. Avec un taux directeur, elle n’a même pas besoin de la mesurer : la monnaie s’ajuste toute seule. On va s’en servir très vite.
7. - Oublier de diviser par \(P\).
- Croire que la monnaie rapporte zéro : avec de l’inflation, elle rapporte **moins** que zéro.
- Confondre la quantité de monnaie et le nombre de fois où elle sert.
- Écrire « relation de Fischer » : l’économiste s’appelle **Fisher**.
--- scene lieu=banque samia=x2 jeanne=1.4,-4.2 sora=0,-2 mus=confidence
jeanne {serious} [invite]: Venez, je vais vous montrer un secret. Ne le répétez pas dehors.
*! jeanne va 2.6,-6.2
*! sora va jeanne
# son door
~ 0.8
sora {surprised} [cherche]: Le coffre… il est presque **vide** !
jeanne {smirk} [montre]: Il y a deux lingots d’or. Et l’un des deux est en chocolat.
@ gros jeanne
jeanne {serious} [-]: Une banque centrale n’a pas besoin d’un trésor. Elle a besoin qu’on lui fasse **confiance**. Un billet a de la valeur parce que tout le monde croit qu’il en aura encore demain.
sora {worried} [pense]: Et si les gens n’y croient plus ?
jeanne {tired} [soupire]: Alors mes billets ne valent plus que du papier.
~ 1
jeanne {determined} [precise]: Allez maintenant à la Salle des marchés. Là-bas, on achète et on vend toute la journée, selon ce qu’on espère et ce qu’on craint.
--- suite
+ rel jeanne 1
+ rel theophile 1
Tu sais maintenant ce que garde une banque centrale : deux lingots, dont un en chocolat, et une promesse.
=== mission 7.3 | Les actifs financiers
niveau: 1
diapos: D7 p. 13-18
fiches: 7.2 7.2.1 7.2.2 7.2.3 7.2.4
statut: conforme (rendements promis et espérés, D7 p. 15 : voir correction) | exacte | 1 | oui
--- aller lieu:marches | Entre dans la Salle des marchés | À l’ouest de la place. Bouche-toi les oreilles.
--- scene lieu=marches ilan=x1 solange=x2 sora=0.6,6.2 mus=marches
@ large
# son foule
* ilan tient telephone
ilan {worried} [telephone] >loin: Vends ! Non, achète ! Non… **ATTENDS** !
solange {smirk} [croise] >sora: Il crie ça depuis sept heures du matin. Et son téléphone n’est même pas branché.
ilan {surprised} [visage]: … Je m’entraîne.
* ilan lache
*! sora va 0.4,2.4
sora {happy} [salut] >tous: Bonjour. J’aimerais savoir pourquoi tant d’argent a quitté Chronopolis juste avant la crise.
*! solange va sora
solange {serious} [montre_haut]: Regardez cette courbe rouge. Elle montre combien rapporte un prêt, selon sa durée. Normalement, elle **monte** : prêter pour dix ans rapporte plus que prêter pour trois mois. Mais depuis janvier, elle **descend**.
ilan {worried} [bouche]: Elle est cassée ?
@ gros solange
solange {serious} [non]: Non. Elle montre que les gens sont **inquiets** pour l’avenir. Et souvent, une crise arrive après.
sora {surprised} [medaillon_]: Cette courbe peut prévoir une crise ?
solange {smirk} [precise]: Elle montre ce que des milliers de personnes croient, {mon petit|ma petite}. C’est un indice, pas une certitude. Asseyez-vous, on va commencer par une simple obligation.
--- donnees fictives | Trois papiers sur la table
Obligation d’État (AAA, sans défaut) | elle verse **104** dans un an | taux du marché : 4 %, puis 2 %
Action de la Compagnie du Tramway | rendement espéré \(E[\mathcal R] = 1{,}10\) | \(Var = 0{,}02\) ; \(Cov = 0{,}01\)
Billets (monétaire) | \(\mathcal R \approx 1\) | très liquide, presque sans risque
Goût du risque des marchés | \(\gamma = 2\) | \(\beta = 1\)
Taux de court terme | \(i\) | 3 %
! Rendement d’un actif : \(\mathcal R = \dfrac{\text{ce qu'il verse} + \text{son prix futur}}{\text{son prix d'aujourd'hui}}\).
! Attractivité : \(\mathcal A \approx E[\mathcal R] - (\gamma\,Var[\mathcal R] + \beta\,Cov[\mathcal R, Y])\).
> \(Cov < 0\) : l’actif monte quand l’économie va mal, c’est un parapluie (**hedge**). \(Cov > 0\) : il chute avec elle (**leverage**).
--- objectif
Comprendre pourquoi le **prix** d’une obligation monte quand les **taux** baissent, comparer des placements risqués, et lire la **courbe des taux**.
--- travail
? num calcul | Une obligation versera 104 écus dans un an. Le taux du marché est de **4 %**. Quel est son prix aujourd’hui ?
rep: ECO.prixObligation(104, 0.04)
unite: écus
dec: 1
tol: 0.05
piege: 99.8 :: Tu as retiré 4 % de 104. Il faut **diviser** par 1,04.
sol: \(104 \div 1{,}04 = 100\).
? num calcul | Le taux du marché tombe à **2 %**. Quel est son nouveau prix ?
rappel: L’obligation verse toujours 104 écus dans un an | À 4 %, elle valait 100 écus (question 1)
rep: ECO.prixObligation(104, 0.02)
unite: écus
dec: 2
piege: 98 :: C’est l’inverse : quand le taux baisse, la vieille promesse de 104 devient plus précieuse.
sol: \(104 \div 1{,}02 \approx 101{,}96\). **Taux en bas, prix en haut.** Comme une balançoire.
? num calcul | Quelle est l’**attractivité** de l’action du Tramway, une fois la peur retirée ?
rappel: \(\mathcal A \approx E[\mathcal R] - (\gamma\,Var + \beta\,Cov)\) | \(E[\mathcal R] = 1{,}10\) ; \(Var = 0{,}02\) ; \(Cov = 0{,}01\) | Goût du risque : \(\gamma = 2\), \(\beta = 1\)
rep: ECO.attractivite({ expected: 1.10, riskAversion: 2, variance: 0.02, hedgeTaste: 1, covariance: 0.01 })
dec: 2
piege: 1.15 :: La prime de risque se **retire** : le risque rend l’actif moins attirant.
piege: 1.06 :: Tu as oublié la covariance avec l’économie.
sol: \(1{,}10 - (2 \times 0{,}02 + 1 \times 0{,}01) = 1{,}05\). À peine mieux que l’obligation sans risque (1,04). Les marchés achètent l’action jusqu’à ce que l’écart disparaisse : c’est l’**arbitrage**.
? tri meca | Parapluie ou montagne russe ?
cat: h=☂️ Hedge (Cov négative) | l=🎢 Leverage (Cov positive)
o h | Un placement qui monte quand l’économie va mal :: Il protège : on accepte qu’il rapporte moins.
o l | L’action d’un fabricant de voitures de luxe :: En récession, plus personne n’en achète.
o l | L’action d’un promoteur immobilier :: Camille confirme.
o h | Une obligation d’État très sûre, que tout le monde achète pendant les crises :: C’est la « fuite vers la sécurité ».
? qcm modele | Une entreprise fragile émet des obligations « junk ». Les opérateurs sont neutres au risque (\(\gamma = \beta = 0\)). Que doit-elle proposer ?
+ Un rendement **promis** plus élevé, pour compenser le risque de ne pas être remboursé :: Oui. En moyenne, une fois les défauts comptés, le rendement **espéré** est alors le même que celui d’une obligation AAA. *La diapositive D7 p. 15 écrit la formule sur les rendements espérés : c’est le rendement promis qui est plus élevé. À confirmer avec l’enseignant.*
- Un rendement **espéré** plus élevé :: Sans peur du risque, les rendements espérés s’égalisent. C’est la promesse qui doit être plus grosse.
- Le même rendement promis que l’État :: Personne ne prêterait : à promesse égale, on choisit celui qui rembourse toujours.
? num calcul | Taux court : 3 %. Pour dix ans, la prime de maturité vaut d’habitude \(\Delta = +0{,}5\) point. Aujourd’hui, elle vaut \(-1{,}3\) point. Quel est le taux à dix ans **aujourd’hui** ? (\(i_{t+m} = i_t + \Delta(m)\))
rep: 3 - 1.3
unite: %
dec: 1
piege: 3.5 :: C’est le régime **normal**.
piege: 4.3 :: La prime est négative : elle se retire.
sol: \(3 - 1{,}3 = 1{,}7\,\%\). Le long est **sous** le court : la courbe est inversée.
? curseur meca | Les marchés prévoient une récession : ils s’attendent à des taux futurs plus bas. Fais glisser jusqu’à ce que la courbe s’**inverse**.
plot: taux
param: futur | 0.5 | 5 | 0.1 | 3 | Taux court attendu plus tard | %
but: (futur - 3) * (1 - Math.exp(-2.5)) + 0.5 < 0
repere: futur=1.5
sol: Tout le monde veut alors verrouiller un bon rendement **long** avant la baisse. On se bat pour ces titres, leur prix monte, donc leur taux descend.
? qcm interp | La courbe s’est inversée trois mois avant la chute de Chronopolis. Que faut-il en penser ?
+ C’est un indicateur avancé, et il est **public** : n’importe qui pouvait le lire :: Voilà qui change l’enquête. Les onze institutions n’avaient peut-être pas besoin d’un secret. Il leur suffisait de regarder.
- C’est la preuve d’un complot :: Des milliers de personnes ont parié chacune de leur côté.
- La courbe a **causé** la crise :: Elle a reflété une peur. C’est un thermomètre… même si un thermomètre peut aussi inquiéter le malade.
--- correction
1. **Macroéconomie financière** : prix et rendement d’un actif, prime de risque, arbitrage, courbe des taux.
2. Marchés « efficients » : tout écart d’attractivité est aussitôt exploité. L’obligation d’État est sans risque de défaut.
3. \[ \mathcal R_t = \frac{\text{coupon}_{t+1} + \text{prix}_{t+1}}{\text{prix}_t} \qquad \mathcal A \approx E[\mathcal R] - (\gamma\,Var[\mathcal R] + \beta\,Cov[\mathcal R, Y]) \qquad i_{t+m} = i_t + \Delta(m) \]
4. \(104/1{,}04\) ; \(104/1{,}02\) ; \(1{,}10 - (2 \times 0{,}02 + 0{,}01)\) ; \(3 - 1{,}3\).
5. - Prix de l’obligation : **{{ECO.prixObligation(104,.04)|0}}** à 4 %, **{{ECO.prixObligation(104,.02)|2}}** à 2 %.
- Attractivité de l’action : **{{ECO.attractivite({expected:1.1,riskAversion:2,variance:.02,hedgeTaste:1,covariance:.01})|2}}**.
- Taux à dix ans : **1,7 %**, sous le taux court de 3 %.
6. La banque centrale ne touche que le taux très court. Ce sont les **arbitrages** qui portent sa décision jusqu’aux taux longs, ceux qui comptent pour une maison ou une usine. Quand le long passe sous le court, les marchés parient sur une récession.
7. - Croire que prix et taux montent ensemble : c’est une balançoire.
- Confondre rendement **promis** et rendement **espéré**.
- Prendre un signal pour une cause.
--- scene lieu=marches ilan=x1 solange=1.4,2.2 sora=0.2,2.4 mus=analyse
sora {serious} [dossier]: Onze institutions sont parties trois mois avant la crise. Je pensais que quelqu’un les avait prévenues en secret.
solange {smirk} [montre_haut]: Mais c’est **la courbe** qui les a prévenues ! Elle est affichée ici, au mur. Tout le monde pouvait la voir.
ilan {worried} [nuque] >tous: Moi aussi, je l’ai vue. Mais je me suis dit : « Si je pars tout seul et que j’ai tort, j’aurai l’air ridicule. » Alors j’ai fait comme tout le monde, je suis resté.
@ gros solange
solange {tender} [soupire] >tous: C’est exactement comme ça que naît une **bulle** : chacun reste parce que les autres restent.
~ 0.6
sora {serious} [pense]: Mais il y a encore une chose bizarre. Ces institutions avaient des chiffres sur l’inflation bien plus précis que ceux de Nadia. Exacts au dixième près !
solange {worried} [croise]: Au dixième près ? … Ça, c’est étrange. Personne n’est aussi précis. Même pas moi.
--- suite
+ rel solange 1
+ rel ilan 1
La courbe des taux est publique. Le mystère des onze institutions n’est pas résolu, mais il est plus petit. C’est souvent comme ça que les mystères meurent.
=== mission 7.4 | Le laboratoire IS/LM
niveau: 1
diapos: D7 p. 25-29, 32-36 et 39-44
fiches: 7.4 7.4.1 7.4.2 7.4.4 7.4.5 7.5 7.5.1 7.5.2
statut: conforme (coquilles D7 p. 29 et p. 33 corrigées) | exacte | 1 | oui
--- aller lieu:finances | Entre au ministère des Finances | À l’est de la place. On entend déjà la dispute.
--- scene lieu=finances jeanne=siege1 fabien=siege2 camille=x1 sora=0,6 mus=tension
@ large
fabien {angry} [table]: Cent millions de travaux ! **Dès demain !**
jeanne {serious} [non]: Et avec quel argent, Fabien ? Si l’État emprunte autant, le taux d’intérêt va monter.
fabien {surprised} [hausse]: Mais… il y a bien assez d’argent, non ?
jeanne {tired} [front]: Justement, non.
*! sora va -1.2,1
camille {angry} [hanches] >tous: Pendant que vous discutez, mes grues me coûtent neuf mille écus par jour. **Même quand elles ne bougent pas !**
@ gros sora
sora {determined} [precise] >tous: Il nous faudrait une ville en miniature, pour tester nos idées avant de les essayer en vrai.
fabien {happy} [oui]: Avec des petits chiens ?
sora {smirk} [non]: Avec deux courbes. **IS**, pour ce que les gens achètent. Et **LM**, pour l’argent.
--- donnees fictives | La ville miniature
Consommation | \(C' = 0{,}6\) | sur 1 écu de plus, 0,60 est dépensé
Investissement | \(I' = -10\) | un point de taux en plus : 10 millions en moins
Demande de monnaie | \(L'_Y = 0{,}5\) | plus d’achats, plus de billets nécessaires
Demande de monnaie | \(L'_i = -25\) | un taux plus haut, moins de billets gardés
Départ | \(Y = 1\,000\), \(i = 6\,\%\) | \(M/P = 350\)
Plan de Fabien | \(\Delta G = 100\) | financé par la dette
! IS simplifiée. Prix et anticipations donnés. Changements petits (on **différencie** les équations).
! Deux types de chocs : \(\tilde u\) sur IS (les achats), \(\tilde v\) sur LM (la demande de billets). Ceux de LM sont les plus agités.
plot: islm
--- objectif
Mesurer l’**éviction**, comparer les deux instruments face aux deux types de chocs, puis recommander une politique. Le chantier de Camille en dépend.
--- travail
? tri meca | Quelle relation ces événements bousculent-ils ?
cat: i=🛒 IS (les achats) | l=💶 LM (les billets) | d=⚡ Les deux
o i | La ville gagne la Coupe du monde, tout le monde a le moral :: On achète davantage : \(\tilde u > 0\).
o l | Par prudence, les gens gardent plus de billets chez eux :: C’est Théophile et son matelas : \(\tilde v > 0\).
o d | La Bourse s’effondre :: On garde plus de billets (LM) et l’on se sent plus pauvre (IS).
o d | Une grande institution annonce que la crise finira plus tôt que prévu :: Le moral remonte (IS) et l’on rachète des titres (LM).
? trou modele | La quantité de monnaie est **fixe**. Complète le multiplicateur des dépenses publiques.
formule: \frac{dY}{dG} = \frac{1}{1 - [C'] + \dfrac{[I'] \times [L'_Y]}{[L'_i]}}
jetons: C' ; I' ; L'_Y ; L'_i ; T
indice: en haut, la chaîne « plus d’achats, plus de billets » ; en bas, la réaction au taux.
sol: Le terme \(I'L'_Y/L'_i\) est positif (moins divisé par moins) : il **réduit** le multiplicateur. C’est l’éviction.
? num calcul | Calcule ce multiplicateur.
rappel: \(\dfrac{1}{1 - C^{\prime} + I^{\prime}L^{\prime}_Y/L^{\prime}_i}\) (question 2) | \(C^{\prime} = 0{,}6\) ; \(I^{\prime} = -10\) | \(L^{\prime}_Y = 0{,}5\) ; \(L^{\prime}_i = -25\)
rep: ECO.islm.multMoney(D.islm)
dec: 2
piege: 2.5 :: 2,5, c’est quand le **taux** est fixe. Ici, c’est la monnaie qui est fixe.
piege: 5 :: Attention aux signes : \((-10 \times 0{,}5) \div (-25) = +0{,}2\).
indice: 1 − 0,6 + 0,2.
sol: \(1 \div (0{,}4 + 0{,}2) = 1 \div 0{,}6 \approx 1{,}67\).
? num calcul | Avec \(\Delta G = 100\), combien de demande est **perdue** par rapport au cas où le taux ne bouge pas (250) ?
rappel: Multiplicateur avec la monnaie fixe : 1,67 (question 3) | **250** : la hausse quand le taux ne bouge pas, soit 2,5 × 100 (mission 7.1)
rep: (ECO.islm.multRate(D.islm) - ECO.islm.multMoney(D.islm)) * 100
unite: millions
dec: 1
tol: 0.3
piege: 166.7 :: 166,7, c’est la hausse **obtenue**. On cherche ce qui manque pour arriver à 250.
sol: \(250 - 166{,}7 = 83{,}3\) millions. L’État a acheté, le taux a monté, et des Camille ont renoncé : c’est l’**éviction financière**.
? num calcul | De combien de points le taux a-t-il monté ? (\(\Delta i = -\dfrac{L'_Y}{L'_i}\,\Delta Y\))
rappel: \(\Delta Y = 166{,}7\) millions : la hausse obtenue (question 4) | \(L^{\prime}_Y = 0{,}5\) ; \(L^{\prime}_i = -25\) | Le taux partait de 6 %
rep: ECO.islm.diMoney(D.islm, 100)
unite: points
dec: 2
piege: -3.33 :: Deux signes moins : 0,5 ÷ 25 × 166,7 est positif.
sol: \(0{,}5 \times 166{,}7 \div 25 \approx 3{,}33\) points. De 6 à 9,33 %.
? num calcul | Autre idée : Jeanne baisse son taux directeur de **4 points**. De combien la demande augmente-t-elle ? (\(\dfrac{dY}{di^*} = \dfrac{I'}{1 - C'}\))
rappel: \(I^{\prime} = -10\) : un point de taux en plus, 10 millions en moins | \(1 - C^{\prime} = 0{,}4\)
rep: ECO.islm.dYdi(D.islm) * -4
unite: millions
dec: 0
piege: 40 :: 40, c’est la hausse de l’investissement seule. Il faut encore le multiplicateur.
piege: -100 :: Un taux qui **baisse** fait monter la demande.
sol: \(-10 \div 0{,}4 = -25\) par point. Pour −4 points : \(+100\) millions.
? curseur meca | Les gens gardent leurs billets : \(\tilde v = 50\). La quantité de monnaie est l’instrument. Combien Jeanne doit-elle injecter pour revenir à 1 000 ?
plot: islm v=50
param: dM | 0 | 100 | 5 | 0 | Monnaie injectée | millions
but: Math.abs(dM - 50) < 3
repere: dM=50
sol: Exactement 50 : il faut injecter **ce que la peur a retiré**. Encore faut-il l’avoir mesurée.
? qcm meca | Même panique, mais cette fois Jeanne fixe le **taux** à 6 %. Que se passe-t-il ?
plot: islm v=50
+ Rien pour l’économie réelle : la monnaie s’ajuste toute seule @ taux=1 :: La politique de taux **neutralise** les chocs de LM, sans avoir besoin de les mesurer. C’est pour cela que les banques centrales l’utilisent en temps normal.
- Une récession aussi forte @ taux=0 :: Regarde avec la cible de taux : LM reste plate, le croisement ne bouge pas.
- Une surchauffe @ taux=1 :: La demande ne bouge pas : ni plus, ni moins.
? num modele | Les achats chutent aussi : \(\tilde u = -40\). Le taux est l’instrument. De combien de points faut-il le **changer** pour compenser ? (\(\Delta i = \dfrac{\Delta u}{I'}\), avec \(\Delta u = 40\) à remplacer)
rappel: \(I^{\prime} = -10\) : un point de taux en plus, 10 millions d’investissement en moins | Le taux est aujourd’hui à 6 %
rep: ECO.islm.offsetIS(D.islm, -40).di
unite: points
dec: 0
piege: 4 :: Dans quel sens ? Pour relancer les achats, il faut **baisser** le taux.
sol: \(40 \div (-10) = -4\) points. De 6 % à 2 %.
? qcm interp | Quel est le plus grand danger ?
+ Se tromper de choc : confondre des achats qui montent (\(+\tilde u\)) avec des gens qui ressortent leurs billets (\(-\tilde v\)) :: Oui. Le même symptôme, deux remèdes opposés. Parfois, « ne rien faire » vaut mieux qu’un remède au hasard.
- Agir trop peu :: C’est un risque. Mais une réponse mal choisie peut **aggraver** la crise.
- Il n’y en a pas : le modèle donne la réponse exacte :: Il la donne si l’on connaît les cinq nombres **et** la nature du choc. Dans la vraie vie, on les estime.
? choix avis | Les trois se taisent et te regardent. Que recommandes-tu à Bourselac ?
* Fixer le taux, et le baisser : la panique est neutralisée, et les achats repartent | choix islm=taux | eco bourse masse=0 rate=3 | rel jeanne 1 | rel camille 1 :: Jeanne prend son stylo. Camille retient son souffle.
* Injecter de la monnaie, en suivant la peur de très près | choix islm=masse | eco bourse v=15 | rel jeanne 1 :: Jeanne plisse les yeux. « Risqué. Il faudra mesurer tous les matins. » Camille soupire : « Alors j’attends le bulletin du matin. »
* Attendre un trimestre, pour être {certain|certaine} de la nature du choc | choix islm=rien | rel solange 1 :: Jeanne hoche la tête : « C’est défendable. » Camille ferme les yeux : « Neuf mille écus par jour. »
--- correction
1. **Modèle IS/LM simplifié**, étudié par **statique comparative** : on change un paramètre, on compare avant et après.
2. Prix et anticipations donnés, petits changements, dépense financée par la dette. Deux instruments possibles : le taux (\(M\) s’ajuste) ou la masse (\(i\) s’ajuste).
3. \[ \text{taux fixe} : \frac{dY}{dG} = \frac{1}{1-C'} \qquad \text{masse fixe} : \frac{dY}{dG} = \frac{1}{1-C'+I'L'_Y/L'_i} \]
\[ \frac{dY}{di^*} = \frac{I'}{1-C'} < 0 \qquad \frac{dY}{dM^*/P} = \frac{I'/L'_i}{1-C'+I'L'_Y/L'_i} > 0 \]
4. \(\dfrac{1}{0{,}4}\) ; \(\dfrac{1}{0{,}4 + 0{,}2}\) ; \(\dfrac{-10}{0{,}4}\) ; \(\dfrac{0{,}4}{0{,}6}\).
5. | | Taux fixe | Masse fixe |
| :--- | :---: | :---: |
| Multiplicateur de \(G\) | **{{ECO.islm.multRate(D.islm)|2}}** | **{{ECO.islm.multMoney(D.islm)|2}}** |
| Effet de \(\Delta G = 100\) | **250** | **{{ECO.islm.multMoney(D.islm)*100|1}}** (éviction : {{(ECO.islm.multRate(D.islm)-ECO.islm.multMoney(D.islm))*100|1}}) |
| Taux d’intérêt | inchangé | **+{{ECO.islm.diMoney(D.islm,100)|2}} points** |
| Choc sur LM (\(+\tilde v\)) | rien à faire | récession, sauf si l’on injecte \(\tilde v\) |
| Choc sur IS (\(-\tilde u\)) | récession **plus forte** ; baisser le taux | récession plus douce ; injecter de la monnaie |
Une unité de monnaie réelle en plus : \(+{{ECO.islm.dYdM(D.islm)|2}}\) de demande.
6. Si les chocs viennent surtout des **billets** (LM), mieux vaut fixer le taux. S’ils viennent surtout des **achats** (IS), mieux vaut fixer la masse. En temps normal, ceux de LM dominent : c’est pourquoi la suite du cours suppose une politique de **taux**.
7. - Se tromper de signe dans \(I'L'_Y/L'_i\) : moins divisé par moins donne **plus**.
- Oublier le multiplicateur après une baisse de taux.
- Soigner un choc sans l’avoir identifié.
- Répéter deux coquilles des diapositives : « \(\Delta i/\Delta i\) » au lieu de \(\Delta i/\Delta Z\) (D7 p. 29), et le titre « masse monétaire » de la p. 33, qui traite en fait la cible de **taux**.
--- scene lieu=finances jeanne=siege1 fabien=siege2 camille=x1 sora=-1.2,1 mus=important
~ 0.8
[si choix.islm === 'taux']
* jeanne debout
jeanne {determined} [note] >tous: C’est décidé : trois pour cent, dès lundi. Et je fournirai autant d’argent qu’il en faudra.
@ gros camille
camille {surprised} [bouche]: À trois pour cent… **je peux commencer** ! Pas tout, mais trois bâtiments.
fabien {happy} [applaudit]: Et le chien !
camille {happy} [rit]: Et le chien.
[sinon]
[si choix.islm === 'masse']
jeanne {serious} [note] >tous: D’accord, mais prudemment. J’ajouterai un peu d’argent chaque matin, et je regarderai le résultat chaque soir. On fera le point vendredi.
@ gros camille
camille {worried} [soupire]: Alors je commence par le bâtiment A, le plus petit.
fabien {happy} [precise]: C’est celui avec le chien ?
camille {smirk} [oui]: … Oui, c’est celui avec le chien.
[sinon]
jeanne {serious} [oui] >tous: On attend trois mois, et on observe. Je publierai mes chiffres toutes les semaines. **Tous** mes chiffres.
@ gros camille
camille {tired} [visage] >tous: Alors je démonte deux grues sur trois. J’en laisse une, pour que les gens n’oublient pas le projet.
fabien {sad} [nuque]: Et le chien ?
camille {smirk} [-]: Le chien attendra, lui aussi.
[fin]
[fin]
~ 0.6
fabien {serious} [pense]: Bon. Et mes cent millions, qui va les payer ?
@ duo jeanne fabien
* jeanne regarde fabien
jeanne {smirk} [invite]: Très bonne question, Fabien. Allons en parler au café. C’est votre tour de payer l’addition !
--- suite
+ rel fabien 1
Dans la ville miniature, on a eu le droit de se tromper. Dans la vraie, Camille attend au pied de ses grues.
=== mission 7.5 | La contrainte budgétaire
niveau: 1
diapos: D7 p. 30-31 et 37
fiches: 7.4.3 7.4.6
statut: conforme (\(M\) et \(Dette\) sont des émissions de la période, D7 p. 30) | exacte | 1 | oui
--- aller lieu:cafe | Rejoins-les au Café de la Corbeille | Au nord-ouest de la place. Fabien a déjà commandé.
--- scene lieu=cafe cyprien=x1 fabien=siege5 jeanne=siege6 sora=0,4 mus=cafe
*! sora va -2.8,1.2
fabien {happy} [mange]: La soupe, le poisson, le fromage **et** la tarte ! Il faut bien soutenir l’économie !
jeanne {smirk} [-]: Moi, j’ai pris un verre d’eau.
*! cyprien va -3,-0.2
cyprien {serious} [note] >fabien: Voilà l’addition : deux cent cinquante écus.
~ 0.6
* fabien geste cherche
@ gros fabien
fabien {worried} [cherche]: J’ai… deux cents. Il m’en manque cinquante.
cyprien {smirk} [croise]: Vous avez deux solutions : je vous fais crédit, ou vous faites la vaisselle.
fabien {happy} [montre] >jeanne: Il y en a une troisième ! Jeanne, c’est bien vous qui fabriquez les billets, non ?
~ 0.8
@ gros jeanne
jeanne {serious} [non]: Fabien… Qu’est-ce que je vous ai dit, le premier jour ?
fabien {worried} [nuque]: « Ne me demandez jamais ça. »
sora {happy} [explique] >tous: Mais c’est **exactement** le problème de l’État ! Quand il dépense plus qu’il ne gagne, il manque de l’argent. Il faut bien le trouver quelque part.
--- donnees fictives | L’addition de Bourselac (en millions, cette année)
Dépenses publiques | \(G\) | 250
Impôts | \(T\) | 200
Monnaie créée pour l’État | \(\dfrac{\Delta M}{P}\) | 10
Dette nouvelle | \(\dfrac{\Delta Dette}{P}\) | ?
Délai sur le marché des biens | | 6 à 8 trimestres
Délai sur le marché de la monnaie | | 3 à 4 trimestres
Délai moyen en Europe | | environ 5 trimestres
! État et banque centrale **consolidés** : on regarde les deux portefeuilles ensemble. Économie fermée.
! \(M\) et \(Dette\) sont ici ce qui est **émis pendant l’année**, pas les montants accumulés.
> \(G - T = \dfrac{\Delta M}{P} + \dfrac{\Delta Dette}{P}\) : tout ce qui n’est pas payé par l’impôt est payé par de la monnaie ou par de la dette.
--- objectif
Équilibrer l’addition, compter combien d’instruments sont vraiment **libres**, puis découvrir pourquoi une bonne politique peut arriver trop tard.
--- travail
? num calcul | Quel est le **déficit** de l’année ?
rappel: \(G = 250\) millions : les dépenses | \(T = 200\) millions : les impôts
rep: 250 - 200
unite: millions
dec: 0
sol: \(G - T = 250 - 200 = 50\) millions.
? num calcul | La banque centrale en finance 10. Combien faut-il **emprunter** ?
rappel: Déficit de l’année : 50 millions (question 1) | \(G - T = \dfrac{\Delta M}{P} + \dfrac{\Delta Dette}{P}\)
rep: 250 - 200 - 10
unite: millions
dec: 0
piege: 60 :: La monnaie créée **remplace** une partie de l’emprunt : on la retire.
sol: \(50 - 10 = 40\) millions de dette nouvelle.
? tri meca | Qui tient quelle manette ?
cat: b=🏗️ Budgétaire (G) | f=🧾 Fiscale (T) | m=💧 Monétaire (M ou i) | d=📜 De la dette
o b | Construire un pont :: On change \(G\).
o f | Baisser l’impôt sur les familles :: On change \(T\).
o m | Baisser le taux directeur :: C’est Jeanne.
o d | Emprunter 40 millions sur dix ans :: On change la dette.
? num modele | Il y a quatre manettes : \(G\), \(T\), \(M\), \(Dette\). Mais l’addition doit tomber juste. Combien peut-on en choisir **librement** ?
rep: 3
unite: manettes
dec: 0
piege: 4 :: Une fois que tu en as choisi trois, la quatrième est déjà décidée par l’équation.
sol: Trois. La dernière bouche toujours le trou. C’est cela, une **contrainte**.
? num calcul | Fabien veut \(\Delta G = +30\). Il augmente les impôts de 10, et Jeanne crée 5 de monnaie en plus. De combien la dette nouvelle augmente-t-elle ? (\(dG - dT = \frac{dM}{P} + \frac{dDette}{P}\))
rep: 30 - 10 - 5
unite: millions
dec: 0
piege: 45 :: Les impôts et la monnaie **réduisent** le besoin d’emprunter.
sol: \(30 - 10 - 5 = 15\) millions.
? num calcul | Une récession commence et dure **6 trimestres**. Le gouvernement vote un plan au 2e trimestre. Il met **7 trimestres** à agir. Combien de trimestres **après** la fin de la récession produit-il son plein effet ?
rep: 2 + 7 - 6
unite: trimestres
dec: 0
piege: 9 :: 9, c’est la **date** du plein effet. La récession, elle, finit au 6e trimestre.
sol: \(2 + 7 = 9\), et \(9 - 6 = 3\) trimestres trop tard. Le remède arrive quand le malade est déjà debout… et il lui donne de la fièvre.
? qcm meca | Pour que le plan de Fabien ne provoque pas d’éviction, que peut faire Jeanne **en même temps** ?
+ Garder le taux d’intérêt stable, en laissant la monnaie s’ajuster :: C’est le **policy mix** : budget et monnaie avancent ensemble, dans les limites de l’addition.
- Monter le taux pour rassurer :: Alors Camille s’arrête, et le plan s’éteint tout seul.
- Rien : les deux politiques sont toujours indépendantes :: Elles partagent la même addition.
? qcm interp | Pourquoi Jeanne refuse-t-elle de « fabriquer les billets » pour payer le déficit ?
+ Parce qu’une banque centrale qui finance tous les déficits ne peut plus tenir sa promesse sur les prix :: Oui. C’est pour cela que beaucoup de pays l’ont rendue **indépendante**. On ira au fond de la question à Aetheris.
- Parce que créer de la monnaie est techniquement impossible :: C’est très facile. C’est justement le problème.
- Parce qu’elle déteste Fabien :: Elle l’aime bien. Elle lui a déjà offert une calculatrice.
--- correction
1. **Contrainte budgétaire consolidée** de l’État et de la banque centrale, en niveau puis en variations.
2. Économie fermée. \(M\) et \(Dette\) désignent des **émissions de la période** : la diapositive écrit \(G - T = M/P + Dette/P\), ce qui égalerait un flux à des stocks.
3. \[ G - T = \frac{\Delta M}{P} + \frac{\Delta Dette}{P} \qquad dG - dT = \frac{dM}{P} + \frac{dDette}{P} \]
4. \(250 - 200\) ; \(50 - 10\) ; \(30 - 10 - 5\) ; \(2 + 7 - 6\).
5. - Déficit : **50**. Dette nouvelle : **40**.
- Avec le nouveau plan : **+15** de dette.
- Retard : **3 trimestres**.
6. Quatre manettes, une équation : trois libertés. Le **policy mix** combine budget et monnaie. Mais les délais rendent l’exercice périlleux : une relance votée trop tard peut nourrir la surchauffe suivante.
7. - Oublier que les impôts et la monnaie réduisent l’emprunt.
- Confondre déficit (le trou de **l’année**) et dette (tous les trous **accumulés**).
- Juger une politique sur son intention, sans regarder sa date d’arrivée.
--- scene lieu=cafe cyprien=-3,-0.2 fabien=siege5 jeanne=siege6 sora=-2.8,1.2 mus=confidence
fabien {tired} [visage]: Donc rien n’est gratuit. Si l’État dépense, quelqu’un paie : maintenant, ou plus tard.
jeanne {tender} [oui]: Bienvenue au gouvernement, Fabien.
~ 0.6
cyprien {smirk} [tend] >fabien: Alors, je vous fais crédit. Je le note à quel nom ?
@ gros fabien
fabien {serious} [pense]: … À **mon** nom. Pas à celui du ministère.
* fabien debout
*! fabien va cyprien
fabien {determined} [serre_main]: Et je reviendrai payer vendredi. Notez la **date** !
jeanne {surprised} [regarde_montre] >sora: Il a donné une date. C’est la première fois !
sora {happy} [applaudit]: C’est la première règle budgétaire de Bourselac !
fabien {worried} [front]: … Vendredi, c’est quand ?
--- suite
+ rel fabien 1
+ rel jeanne 1
+ rel cyprien 1
Fabien a compris qu’une addition a toujours un nom et une date. Il a recopié la phrase sur sa main.
=== mission 7.6 | La règle de Taylor
niveau: 1
diapos: D7 p. 45, 47-49 et 51
fiches: 7.5.3 7.6 7.6.1 7.6.2 7.6.3 7.6.4
statut: conforme | exacte | 1 | oui
--- aller lieu:banque | Retourne à la Banque centrale | Jeanne a promis de te montrer « sa partition ».
--- scene lieu=banque jeanne=1.2,-3 clemence=x4 ilan=x3 sora=0,7.2 mus=banque
ilan {worried} [supplie]: Un indice, madame la gouverneure ! Vous allez monter le taux, ou le baisser ? Clignez **une fois** des yeux !
jeanne {serious} [non]: J’ai une poussière dans l’œil, Ilan. Ça ne veut **rien** dire.
ilan {surprised} [telephone] >loin: Une poussière ! … Ça veut dire que ça monte, ou que ça baisse ?
*! sora va 0,-0.6
sora {smirk} [croise] >jeanne: Pourquoi ne pas leur dire simplement comment vous décidez ?
@ gros jeanne
jeanne {smirk} [livre]: Mais je le leur dis ! C’est affiché dans l’entrée depuis dix ans. Personne ne le lit.
*! jeanne va sora
jeanne {serious} [explique]: Je ne décide pas au hasard. Je suis une **règle**, qui tient en une ligne. En janvier, l’inflation est montée à quatre pour cent. La règle donnait un taux de cinq et demi. Alors j’ai monté le taux.
sora {serious} [pense]: Et les chantiers de Camille se sont arrêtés.
jeanne {sad} [oui]: Oui. Je les vois depuis ma fenêtre. Une règle aide à décider, mais elle n’empêche pas de regarder les gens.
--- donnees fictives | La partition de Jeanne
Taux réel neutre | \(r^*\) | 1 %
Inflation attendue à long terme | \(\pi^a_{LT}\) | 2 %
Prime de maturité | \(\Delta\) | 0,5 point
Force de la réaction | \(\theta\) | 1,5
Cible d’inflation | \(\pi^*\) | 2 %
Inflation de janvier | \(\pi\) | 4 %
! \(i^*_t = (r^* + \pi^a_{LT} - \Delta) + \theta\,(\pi_t - \pi^*)\).
! Version simplifiée : elle ignore l’écart de production.
> Deux objectifs : ramener l’inflation vers sa cible, et ne pas déranger l’économie réelle quand tout va bien.
plot: da
--- objectif
Jouer la partition de Jeanne, construire la courbe de **demande agrégée**, et découvrir ce qui arrive quand la note demandée n’existe pas.
--- travail
? num calcul | Quand l’inflation est **sur sa cible** (2 %), quel taux la règle donne-t-elle ? C’est le taux neutre.
rappel: \(i^* = (r^* + \pi^a_{LT} - \Delta) + \theta\,(\pi - \pi^*)\) | \(r^* = 1\,\%\) ; \(\pi^a_{LT} = 2\,\%\) ; \(\Delta = 0{,}5\) | \(\theta = 1{,}5\) ; cible \(\pi^* = 2\,\%\)
rep: ECO.taylor(Object.assign({}, D.taylor, { inflation: 2 }))
unite: %
dec: 1
piege: 3.5 :: La prime \(\Delta\) se retire : la banque centrale fixe le taux **court**, et c’est le long qui doit être neutre.
sol: \(1 + 2 - 0{,}5 + 1{,}5 \times 0 = 2{,}5\,\%\).
? num calcul | En janvier, l’inflation est à **4 %**. Quel taux Jeanne doit-elle fixer ?
rappel: Taux neutre : 2,5 % (question 1) | \(\theta = 1{,}5\) : la force de la réaction | Cible d’inflation : \(\pi^* = 2\,\%\)
rep: ECO.taylor(D.taylor)
unite: %
dec: 1
piege: 4.5 :: Tu as ajouté 2 points d’écart sans les multiplier par \(\theta = 1{,}5\).
piege: 8.5 :: On multiplie \(\theta\) par l’**écart** à la cible (2), pas par l’inflation entière (4).
sol: \(2{,}5 + 1{,}5 \times (4 - 2) = 5{,}5\,\%\).
? qcm modele | Pourquoi faut-il \(\theta > 1\) ?
+ Quand l’inflation monte de 1 point, le taux doit monter de **plus** de 1 point, pour que le taux **réel** monte aussi :: Oui. Sinon, l’argent deviendrait moins cher en réel, et l’on verserait de l’huile sur le feu.
- Pour que la formule soit plus jolie :: \(\theta\) décide si l’on freine ou si l’on accélère.
- Parce que l’inflation est toujours positive :: Elle peut être négative. Attends deux questions.
? ordre meca | Pourquoi la demande agrégée **descend**-elle quand l’inflation monte ? Reconstruis la chaîne.
# L’inflation monte
# La banque centrale monte son taux directeur
# L’investissement et la consommation baissent
# La demande agrégée baisse, et le multiplicateur amplifie la baisse
indice: ce n’est pas « parce que tout est plus cher ». C’est parce que quelqu’un **réagit**.
? tri modele | Que devient la courbe de demande agrégée ?
cat: d=➡️ Elle se déplace à droite | g=⬅️ Elle se déplace à gauche | l=〰️ On glisse le long
o d | L’État augmente ses dépenses :: Plus de demande, à **chaque** niveau d’inflation.
o d | Un desserrement monétaire (\(r^*\) baisse dans la règle) :: Les taux sont plus bas, à chaque niveau d’inflation.
o g | Les impôts augmentent :: Moins de revenu disponible.
o l | L’inflation passe de 2 à 3 % :: L’inflation est sur l’axe : on se déplace **sur** la courbe.
? num calcul | La crise s’aggrave : l’inflation tombe à **−1 %**. Quel taux demande la partition ?
rappel: Taux neutre : 2,5 % (question 1) | \(\theta = 1{,}5\) ; cible \(\pi^* = 2\,\%\) | En janvier, on avait trouvé \(2{,}5 + 1{,}5 \times (4 - 2) = 5{,}5\,\%\) (question 2)
rep: ECO.taylor(Object.assign({}, D.taylor, { inflation: -1 }))
unite: %
dec: 1
piege: 1 :: L’écart à la cible vaut −1 − 2 = **−3**, pas −1.
piege: 7 :: Le signe ! L’inflation est sous la cible : le taux doit baisser.
sol: \(2{,}5 + 1{,}5 \times (-3) = -2\,\%\). Une note qui n’existe pas sur le piano.
? qcm interp | Le taux ne peut presque pas descendre sous **zéro** : les gens préféreraient garder des billets. Que se passe-t-il alors ?
plot: da zlb=1
+ La règle est bloquée : la courbe DA devient verticale en bas, et la banque centrale cherche d’autres outils, comme acheter des titres longs (*quantitative easing*) @ zlb=1 :: Oui. C’est ce qui s’est passé après 2008. Le taux court est à zéro, alors on agit directement sur les taux longs.
- Rien : on fixe −2 % et tout va bien @ zlb=0 :: Qui prêterait à −2 % quand un matelas rapporte 0 % ? Demande à Théophile.
- L’inflation remonte toute seule @ zlb=1 :: Au contraire : avec un taux bloqué, le taux réel est trop haut, et la demande reste faible.
--- correction
1. **Règle de Taylor** simplifiée, puis courbe de **demande agrégée** (IS + règle monétaire).
2. Politique de taux. La règle ignore l’écart de production. L’inflation est ici « possible », pas encore observée : c’est la rencontre avec l’offre qui la fixera.
3. \[ i^*_t = (r^* + \pi^a_{LT} - \Delta) + \theta(\pi_t - \pi^*) \qquad \frac{dY}{d\pi} = \theta\,\frac{C'_\pi + I'_\pi}{1 - C'_Y - I'_Y} < 0 \]
\[ Y^d_t = DA(\underset{-}{\pi_t}\ ;\ \underset{+}{G},\ \underset{-}{T},\ \underset{-}{r^*},\ \underset{+}{\pi^*}) \]
4. \(1 + 2 - 0{,}5\) ; \(2{,}5 + 1{,}5 \times 2\) ; \(2{,}5 + 1{,}5 \times (-3)\).
5. - Inflation 2 % : **{{ECO.taylor(Object.assign({},D.taylor,{inflation:2}))|1}} %**.
- Inflation 4 % : **{{ECO.taylor(D.taylor)|1}} %**.
- Inflation −1 % : **{{ECO.taylor(Object.assign({},D.taylor,{inflation:-1}))|0}} %**, impossible : plancher à zéro.
6. La demande baisse avec l’inflation parce que la banque centrale **réagit** : elle monte le taux réel, et l’investissement recule. Une règle publique rend la politique prévisible : chacun peut la calculer soi-même. Sa limite est le **taux zéro**.
7. - Multiplier \(\theta\) par l’inflation au lieu de l’écart à la cible.
- Expliquer la pente de DA par « quand c’est cher, on achète moins » : c’est le raisonnement d’**un** marché, pas celui de toute l’économie.
- Confondre un glissement **sur** la courbe et un déplacement **de** la courbe.
- Chercher la suite au « chapitre 10 », comme la diapositive : la crédibilité est traitée au **chapitre 9**.
--- scene lieu=banque jeanne=1.2,-3 clemence=x4 sora=0,-0.6 mus=mystere
clemence {happy} [appelle]: Madame la gouverneure ! Je l’ai retrouvée ! Elle était derrière le chauffe-eau !
*! clemence va jeanne
clemence {happy} [colis]: C’est l’enregistrement d’une réunion, il y a douze ans. Le jour où cette règle a été écrite !
jeanne {surprised} [prend] >sora: Je croyais cette cassette perdue ! {nom}, il faut que vous l’écoutiez. Ce jour-là, tout le monde se disputait.
sora {happy} [oui]: J’adore quand les économistes se disputent.
# musique silence
# son bande
@ large
~ 1.6
elena {serious} [-]: « … Le problème, c’est que vous réagissez trop tard. Vous montez le taux aujourd’hui à cause de l’inflation d’hier. Et l’effet arrive un an après. C’est comme conduire en regardant derrière soi ! »
@ gros sora
* sora humeur surprised
~ 1.2
sora {surprised} [bouche]: Cette voix…
hector {smirk} [-]: « Et tu proposes quoi, Elena ? De fermer les yeux ? »
@ gros sora
* sora humeur sad
~ 1.4
elena {serious} [-]: « Non, papa. Je propose que quelqu’un voie **tout**, tout de suite : les prix, les salaires, les peurs. Les institutions échouent parce qu’elles ne savent pas ce que les gens vont faire. »
@ duo jeanne sora
hector {serious} [-]: « Et si les gens changent d’avis quand ils apprennent que tu les surveilles ? »
~ 1.6
@ gros sora
elena {serious} [-]: « … Alors, il faudra décider à leur place. »
# son bande
~ 2
jeanne {tender} [-]: {nom} ? Vous êtes {tout pâle|toute pâle}.
sora {sad} [coeur]: C’est ma mère. Et mon grand-père. Ça fait douze ans, et j’entends leurs voix…
~ 1.4
*! jeanne va sora
jeanne {tender} [main_epaule]: Je me souviens d’elle. C’était la plus brillante de toutes. Et elle était très inquiète.
+ indice audio
clemence {worried} [loupe] >sora: Il y a une étiquette : « Copie envoyée au Bureau de prévision, **Kinetik-Ville** ». Et un petit cercle au crayon, qui n’est pas fermé.
--- suite
+ rel jeanne 1
+ rel clemence 1
Tu as entendu la voix de ta mère. Elle avait raison sur le problème. C’est la dernière phrase qui fait froid dans le dos.
=== scene fin at=0,18.5,3.14 camille=1.8,1.6 fabien=-1.9,1.4 sora=0,-1.4 jour=20.6 mus=confidence
@ large
~ 1.4
camille {tender} [montre_haut]: Regardez là-bas, derrière le grand dôme.
sora {surprised} [cherche]: Une lumière ?
[si choix.islm === 'rien']
camille {smirk} [oui]: C’est ma dernière grue. Je la laisse allumée la nuit, pour ne pas perdre espoir.
[sinon]
camille {happy} [oui]: Et ce soir, ils ont fini le premier étage ! J’ai fait venir des ouvriers de Chronopolis. L’un d’eux m’a dit : « Je règle aussi les horloges. »
sora {happy} [rit]: Les yeux fermés ?
camille {surprised} [front]: … Comment vous savez ?
[fin]
fabien {happy} [montre] >tous: J’ai payé Cyprien ! Un vendredi ! Et avec **mon** argent ! Ça fait tout drôle.
~ 0.8
* sora tient lettre
@ gros sora
sora {serious} [-]: Une autre lettre d’Hector. « À ouvrir quand tout le monde aura peur de son argent. » C’est maintenant.
# son papier
hector {tender} [-]: À onze ans, ta mère a vu une longue file devant une banque. Les gens avaient peur, et ils voulaient tous retirer leur argent. Elle m’a demandé : « Pourquoi personne ne les arrête ? »
@ large
hector {tender} [-]: Je lui ai répondu : « Parce que chacun a raison d’avoir peur, si tous les autres ont peur aussi. » Elle a réfléchi, puis elle a dit : « Alors il faut quelqu’un au-dessus, pour décider. »
@ gros sora
hector {sad} [-]: J’ai ri. J’aurais dû m’asseoir à côté d’elle, et lui en parler longtemps.
~ 1.8
+ ouvre l2
* sora lache
sora {sad} [medaillon_]: Au départ, elle voulait juste que les gens n’aient plus peur.
@ large
camille {tender} [main_epaule]: Où allez-vous, maintenant ?
sora {determined} [oui]: Là où on fabrique les prévisions. À Kinetik-Ville.
# son train
~ 1.6
`);
