/* Chapitre 8 : Kinetik-Ville, ceux que les statistiques oublient */
window.MV.POINTS.kinetik = { file: [-15, 55.6, 0], four: [14, 6.2, 0], depart: [0, -60, 3.14] };
window.MV.chapitre(8, {
  id: 'kinetik', nom: 'Kinetik-Ville', sous: 'Ceux que les statistiques oublient', acte: 'II', couleur: '#a2503a',
  desc: 'Un canal, des cheminées, et deux files d’attente qui ne se croisent jamais : des gens sans poste, et des postes sans personne.',
  horizon: 'De quelques trimestres à une dizaine d’années.',
  eco: { w: 20, m: 0.25, A: 1, pa: 2 },
  meteo: (p, E, fini) => ({ gris: fini ? 0.2 : 0.45, brume: fini ? 0 : 0.15 }),
  indic: (p, E) => { const d = Object.assign({}, E.D.travail, { realWage: p.w, markup: p.m, tech: p.A }), T = E.travail; return [
    { t: 'Chômage structurel', v: T.un(d), f: MV.pct(T.un(d), 1), h: 'pierre', d: 'Celui qui reste quand personne ne s’est trompé de prévision.' },
    { t: 'Emploi structurel', v: T.Nn(d), f: MV.fr(T.Nn(d)) + ' 000 personnes', h: 'pierre', d: 'Là où l’exigence de salaire (WS) et la marge des entreprises (PS) se mettent d’accord.' },
    { t: 'Production structurelle', v: T.Yn(d), f: MV.fr(T.Yn(d)), h: 'pierre', d: 'Ce que produit la ville avec cet emploi-là.' },
    { t: 'Salaire réel demandé', v: p.w, f: MV.fr(p.w, 1) + ' paniers', h: 'pierre', d: 'Ce que le salaire permet d’acheter.' },
    { t: 'Inflation attendue', v: p.pa / 100, f: MV.fr(p.pa, 1) + ' %', h: 'mercure', d: 'Ce que les gens croient pour l’an prochain. Attention : ils agissent selon ce chiffre.' }]; },
  plot: p => ['wsps', { w: p.w, m: p.m, A: p.A }]
}, String.raw`
=== indice ecart | Une prévision qui ne ressemble à personne | inst zero
Depuis un an, le Bureau de prévision de Kinetik-Ville annonce toujours une inflation **plus haute** que la vraie. Toujours. Jamais une fois plus basse.
Se tromper, c’est normal. Se tromper **toujours dans le même sens**, il faut le faire exprès.
=== indice enveloppe | L’enveloppe du lundi, six heures | zero
Au Bureau de prévision, personne ne **calcule** l’inflation. Le chiffre arrive le lundi à six heures, dans une enveloppe marquée d’un cercle qui n’est pas fermé. On le recopie. Tous les bureaux du monde reçoivent le même.
Cette semaine : **5 %**. En bas de la feuille, deux lettres : **E. V.**
=== lettre l3 | Troisième lettre : « Quand on te demandera de choisir un camp »
{Mon petit|Ma petite} {nom},
On va te demander : « Tu es avec les ouvriers, ou avec les patrons ? » Réponds : « Je suis avec ceux qui calculent juste. » Ça ne plaira à personne, mais c’est honnête.
À dix-sept ans, ta mère a arrêté une grève toute seule. Elle a dessiné la même courbe pour les patrons et pour les ouvriers. Ils se sont calmés, puis ils se sont serré la main.
Ce soir-là, elle a cru qu’il suffisait de **montrer** la vérité aux gens. Moi, j’étais fier, alors je n’ai rien dit.
J’aurais dû lui dire qu’elle avait eu de la chance : ils avaient déjà **envie** de se mettre d’accord.
*Hector*
=== mission 8.1 | La file d’attente
niveau: 1
diapos: D8 p. 8-11
fiches: 8.2.2 8.2 8.2.1
statut: conforme | exacte | 1 | oui
--- aller ville:kinetik | Rejoins Kinetik-Ville | La copie de la bande a été envoyée ici.
--- scene at=-15,55.6,0 bastian=0.7,1.3 priya=-1.1,1.7 lina=2.2,3.4 cache=lina sora=0.2,-4.6 mus=ouvriers jour=8.4
@ large
~ 1
*! sora va 0.2,-0.9
bastian {smirk} [salut]: Bonjour ! Si vous cherchez du travail, la file commence derrière moi.
sora {happy} [rit]: Vous attendez depuis longtemps ?
bastian {smirk} [compte]: Ce matin, quarante minutes. Mais en tout, je cherche depuis sept mois.
priya {determined} [regarde_montre] >tous: Moi, j’ai onze minutes de pause entre deux livraisons. Un sandwich à celui qui me garde la place !
bastian {happy} [invite]: Moi ! Au thon, s’il te plaît !
*! priya sort court
@ gros bastian
bastian {serious} [montre_haut]: Vous savez ce qui est fou ? Là-dedans, il y a un mur avec vingt-sept mille offres d’emploi. Et dehors, il y a nous : **cent mille** personnes sans travail. Et on ne se trouve jamais.
sora {serious} [pense]: Des gens sans travail, et des postes sans personne. En même temps !
bastian {smirk} [hausse]: Oui. Comme un bal où tout le monde reste assis.
# son door
* lina apparait 2.2,3.4
*! lina va 1.4,1.9
lina {happy} [appelle] >tous: Au suivant ! Et celui d’après aussi ! On va gagner du temps !
--- aller lieu:emploi | Entre à la Maison de l’emploi | Suis Lina. Elle marche vite.
--- scene lieu=emploi lina=x3 bastian=1.2,1.8 sora=0,5.4 mus=travail
* lina tient telephone
lina {determined} [telephone] >loin: Je cherche un soudeur ! Non, pas un **vendeur**, un *soudeur* ! S, O, U… Allô ? Allô ! Il a raccroché.
* lina lache
*! lina va x4 vite
*! sora va 1.6,-1.8
lina {tired} [soupire] >sora: Bonjour, je suis Lina. J’aide les gens à trouver du travail. J’ai trois téléphones, et ils sonnent tous en même temps.
sora {serious} [montre]: C’est vrai, ce que dit Bastian ? Il y a vingt-sept mille postes libres, et cent mille personnes qui cherchent ?
@ gros lina
lina {serious} [explique]: C’est vrai. Mais attention, il y a **deux** sortes de chômeurs. Pour certains, le poste **existe**, mais ils ne l’ont pas encore trouvé. Pour les autres, il **n’y a pas assez** de postes.
bastian {worried} [nuque]: Et moi, je suis dans quel cas ?
~ 0.7
lina {sad} [-]: Je ne sais pas encore, Bastian. Et ça m’inquiète.
--- donnees fictives, avec des repères du cours | Le mur et la file (en milliers)
Population active | \(L\) | 1 000
En emploi | \(N\) | 900
Postes vacants | | 27
Repère du cours | créations et destructions d’emplois | 10 à 15 % des emplois chaque année
! \(L = N + U\) : chaque actif travaille, ou cherche.
! Taux de vacance = postes vacants ÷ emploi total.
> **Chômage frictionnel** : le poste existe, la rencontre prend du temps. Le cours ne le modélise pas (c’est un phénomène de flux, difficile à mettre en équation).
> **Chômage d’attente** : il y a moins de postes que de candidats, même si tout le monde se connaissait. Il est **structurel** (durable) ou **conjoncturel** (lié à la vague).
plot: beveridge u=10
--- objectif
Lire la **courbe de Beveridge**, distinguer les deux sortes d’attente, et trouver ce que Lina peut vraiment changer.
--- travail
? num calcul | Quel est le taux de chômage de Kinetik-Ville ?
rappel: Population active : 1 000 (milliers) | En emploi : 900 (milliers)
rep: ECO.chomage(1000, 900) * 100
unite: %
dec: 0
piege: 11.1 :: Tu as divisé par l’emploi. On divise par la population **active**.
sol: \((1\,000 - 900) \div 1\,000 = 10\,\%\).
? num calcul | Quel est le taux de **vacance** (postes vacants ÷ emploi total) ?
rappel: Postes vacants : 27 (milliers) | Emploi total : 900 (milliers)
rep: 27 / 900 * 100
unite: %
dec: 1
tol: 0.05
piege: 2.7 :: Attention, cette fois on divise par l’**emploi** (900), pas par la population active.
sol: \(27 \div 900 = 3\,\%\).
? num calcul | Chaque année, au moins **10 %** des emplois sont créés ou détruits. Combien d’emplois cela fait-il ici, au minimum ?
rappel: Emploi total : 900 (milliers)
rep: 900 * 0.10
unite: milliers
dec: 0
piege: 100 :: 10 % des **emplois** (900), pas des actifs.
sol: \(900 \times 0{,}10 = 90\) milliers. Même quand tout semble calme, une ville change sans arrêt de métier.
? tri meca | Quelle sorte de chômage ?
cat: f=🤝 Frictionnel | s=🧱 D’attente, structurel | c=🌊 D’attente, conjoncturel
o f | Un soudeur et un atelier qui cherche un soudeur habitent à deux rues, et ne le savent pas :: Le poste existe. Il manque une rencontre.
o f | Une boutique ferme, une autre ouvre, et la vendeuse met deux mois à changer :: C’est le mouvement normal des emplois.
o s | Même en période calme, au salaire demandé, les entreprises n’embauchent pas tout le monde :: Ce sont les rigidités **réelles** et les marges : on y vient.
o c | Les commandes ont chuté il y a six mois, et l’usine a réduit les équipes :: C’est la vague. L’histoire de Salim.
? curseur meca | L’économie repart. Fais glisser le chômage de 10 % vers **4 %**, en restant sur la courbe. Que font les postes vacants ?
plot: beveridge
param: u | 2 | 11 | 0.5 | 10 | Taux de chômage | %
but: Math.abs(u - 4) < 0.3
repere: u=4
sol: Ils **augmentent** : quand presque tout le monde travaille, les patrons peinent à recruter. On glisse le long de la courbe : c’est la conjoncture.
? qcm modele | Une autre ville a **autant** de chômeurs que Kinetik, mais bien plus de postes vacants. Que s’est-il passé ?
plot: beveridge u=6
+ Sa courbe s’est déplacée vers l’extérieur : les rencontres se font moins bien @ u=6 dec=2 :: Oui. Mauvaise information, métiers qui changent, logements trop chers… Un déplacement de la courbe parle de **friction**, pas de conjoncture.
- Elle est simplement en meilleure forme @ u=3 dec=0 :: Alors on glisserait le long de la même courbe, vers la gauche, et le chômage baisserait.
- Ses statistiques sont forcément fausses @ u=6 dec=0 :: Pas besoin d’accuser les chiffres : la géométrie suffit.
? qcm interp | Lina a peu de moyens. Que peut-elle vraiment changer ?
+ Le temps de rencontre : mieux informer, mieux orienter, mieux ranger les offres :: Oui. Cela réduit le chômage **frictionnel**. Pour l’autre, il faudra parler salaires, prix et demande.
- Tout le chômage, si elle travaille assez vite :: Elle court déjà. Mais elle ne peut pas inventer 73 000 postes.
- Rien du tout :: Bastian te dira bientôt le contraire.
--- correction
1. **Lecture de la courbe de Beveridge** : la relation entre chômage et postes vacants.
2. \(L = N + U\). Taux de vacance rapporté à l’emploi total. Le chômage frictionnel n’est **pas modélisé** dans le cours : on le lit, on ne le calcule pas.
3. \[ u = \frac{L - N}{L} \qquad \text{taux de vacance} = \frac{\text{postes vacants}}{\text{emploi total}} \]
4. \(\dfrac{1\,000 - 900}{1\,000}\) ; \(\dfrac{27}{900}\) ; \(900 \times 0{,}10\).
5. - Chômage : **{{ECO.chomage(1000,900)|%0}}**. Vacance : **3 %**.
- Au moins **90 000** emplois changent de main chaque année.
6. **Glisser** le long de la courbe, c’est la conjoncture. **Déplacer** la courbe, c’est l’efficacité des rencontres. Même en supprimant toute friction, il resterait ici \(100 - 27 = 73\) milliers de personnes sans poste possible : c’est le chômage d’attente.
7. - Confondre les deux dénominateurs : population active pour le chômage, emploi pour la vacance.
- Croire que « des postes vacants existent » prouve que « les chômeurs ne veulent pas travailler ».
- Chercher une équation du chômage frictionnel dans le cours : il n’y en a pas.
--- scene lieu=emploi lina=x4 bastian=x6 sora=1.6,-1.8 mus=analyse
* sora absorbe 0,-4.4
* sora remarque 0.7
sora {serious} [montre]: Les offres, sur ce mur… Elles sont rangées comment ?
* lina absorbe 0,-4.4
* lina remarque 0.8
lina {happy} [montre]: Par ordre alphabétique ! Regardez : « Abel », « Adler », « Aubry »…
sora {surprised} [pense]: Mais ce sont les **noms des patrons** !
lina {smirk} [oui]: Oui, bien sûr. On fait comme ça depuis trente ans.
~ 1
bastian {surprised} [bouche]: Attendez… Moi, je cherche toujours à la lettre S. S comme « soudeur ».
@ gros lina
~ 1
lina {surprised} [front] >sora: Il cherche à **S**. Mais l’offre pour un soudeur est rangée à D, parce que la patronne s’appelle « Duroc » ! Et ça dure depuis **trente ans** !
*! lina va -2.6,-1.4 vite
lina {determined} [appelle] >tous: Vite, on décroche tout ! On va ranger les offres **par métier** !
bastian {happy} [applaudit]: Moi, je m’occupe des S !
--- suite
+ rel lina 1
+ rel bastian 1
Vingt-sept mille fiches à déplacer, à la main, dans la nuit. Bastian a proposé de rester. Il a tout son temps.
=== mission 8.2 | La négociation salariale
niveau: 1
diapos: D8 p. 12-20
fiches: 8.2.3
statut: conforme | exacte | 1 | oui
--- aller lieu:syndicat | Entre à la Maison des syndicats | Sur l’avenue, à l’ouest. On chante, à l’intérieur.
--- scene lieu=syndicat marco=poste celeste=banc14 zofia=banc3 sora=0,6.6 mus=debat
marco {determined} [poing] >tous: Camarades ! On nous demande d’être raisonnables ! Mais nos salaires, eux, ne sont pas raisonnables !
# son applaudit
celeste {smirk} [applaudit]: Très beau discours, Marco. Et vous demandez combien ?
marco {surprised} [nuque]: … J’allais y venir.
*! sora va 0.4,1.4
zofia {smirk} [-] >sora: Il parle depuis neuf heures. J’ai eu le temps de tricoter une manche.
@ duo marco celeste
marco {serious} [explique] >tous: Ce qui compte, ce n’est pas le nombre d’écus. C’est ce qu’on peut **acheter** avec. Je veux un salaire qui permet d’acheter vingt paniers de courses par jour. Pas dix-neuf : vingt !
* celeste debout
celeste {serious} [croise]: Mais moi, Marco, je vous paie en **écus**. Et je ne sais pas combien coûtera un panier l’année prochaine.
marco {worried} [hausse]: Moi non plus.
~ 0.6
sora {surprised} [pense] >tous: Alors vous signez aujourd’hui un salaire qui dépend des prix de demain… et ces prix, personne ne les connaît !
@ gros zofia
zofia {smirk} [-]: Ça fait quarante ans que je les écoute, {mon petit|ma petite}. Tu es la première personne qui le dit.
--- donnees fictives, avec un repère historique | La table de négociation
Salaire réel demandé | \(\omega^*\) | 20 paniers par jour
Prix du panier **attendu** l’an prochain | \(P^a\) | 1,05 écu
Prix du panier **réel**, un an plus tard | \(P\) | 1,10 écu
Repère historique : Ford, 1914 | 5 dollars par jour | 2 à 3 dollars dans les autres usines de la région
! Le salaire nominal \(W\) est signé **avant** de connaître les prix : il est prédéterminé.
! Version simplifiée : la cible \(\omega^*\) ne dépend pas du chômage. Version générale : \(W_t = \omega(N^a_t, z) \times P^a_t\) ; quand on attend beaucoup d’emploi, on négocie mieux.
> **Rigidité nominale** : \(W\) est collant, à court terme. **Rigidité réelle** : \(W\) bouge, mais le pouvoir d’achat \(W/P\), lui, refuse de descendre, même à long terme.
--- objectif
Écrire la relation **WS**, mesurer l’effet d’une erreur de prévision sur les paniers, et reconnaître les trois sources de rigidité réelle.
--- travail
? num calcul | Quel salaire en **écus** faut-il signer pour viser 20 paniers à 1,05 écu ?
rep: ECO.travail.salaire(20, 1.05)
unite: écus par jour
dec: 1
piege: 19 :: Tu as divisé. Si chaque panier coûte plus cher, il faut **plus** d’écus.
sol: \(W = \omega^* \times P^a = 20 \times 1{,}05 = 21\) écus.
? num calcul | Un an plus tard, le panier coûte en fait **1,10**. Combien de paniers ce salaire achète-t-il vraiment ?
rappel: Le salaire signé : 21 écus par jour (question 1) | L’objectif était 20 paniers, avec un panier attendu à 1,05 écu
rep: 21 / 1.10
unite: paniers
dec: 1
piege: 23.1 :: On **divise** le salaire par le prix pour savoir ce qu’il achète.
piege: 20 :: C’était l’objectif. Mais les prix ont surpris tout le monde.
sol: \(21 \div 1{,}10 \approx 19{,}1\). Une erreur de 5 centimes a mangé presque un panier par jour. Voilà pourquoi une **prévision** n’est jamais un détail.
? tri modele | Rigidité **nominale** ou **réelle** ?
cat: n=🍯 Nominale (W est collant) | r=🧱 Réelle (W/P ne descend pas)
o n | Le salaire est signé pour douze mois, même si les prix changent demain :: C’est un phénomène de court terme.
o r | Chaque année, on renégocie pour retrouver exactement vingt paniers :: Le chiffre en écus bouge. Le pouvoir d’achat visé, non.
o r | Une loi garantit un pouvoir d’achat minimum :: Elle soutient \(W/P\), même à long terme.
o n | Personne ne veut réimprimer les fiches de paie en cours d’année :: Du miel. Comme les catalogues de Perrin.
? tri meca | D’où vient la rigidité réelle ? Trois sources.
cat: m=⚖️ Salaire minimum | c=🤝 Convention collective | e=⭐ Salaire d’efficience
o m | « Personne ne peut être payé moins de 12 écus. » C’est la loi. :: Le niveau varie beaucoup d’un pays à l’autre.
o c | Syndicats et patrons signent une grille de salaires pour toute la branche :: Deux objectifs qui se gênent souvent : le salaire **et** l’emploi.
o e | Une patronne paie plus que nécessaire pour garder ses meilleurs ouvriers :: Baisser les salaires lui coûterait plus cher que de les garder hauts.
o e | Un ouvrier bien payé fait attention à ne pas perdre sa place :: L’effort est difficile à surveiller : c’est le **risque moral**.
? multi meca | Pourquoi une entreprise peut-elle avoir **intérêt** à bien payer ? (Le cours donne quatre raisons.)
+ Des salariés en meilleure santé et plus heureux travaillent mieux :: première raison du cours.
+ On garde les gens plus longtemps, et on recrute moins souvent :: une rotation coûte cher.
+ On attire et l’on retient les plus efficaces :: sinon, ce sont les meilleurs qui partent les premiers.
+ On a plus à perdre en se faisant renvoyer, donc on s’applique :: c’est le risque moral.
- Parce que la loi interdit de faire des bénéfices :: aucune loi de ce genre. C’est justement **pour** ses bénéfices qu’elle le fait.
? num calcul | En 1914, Ford paie 5 dollars par jour. Les autres usines paient autour de 2,50. Combien de **fois** plus ?
rep: 5 / 2.5
dec: 0
unite: fois
sol: Deux fois plus. Résultat : une file d’attente devant l’usine, moins d’absents, plus d’application. Ford a parlé de l’une de ses meilleures mesures… de **réduction des coûts**.
? qcm interp | « Un salaire minimum augmente toujours le chômage. » Que répond le cours ?
+ C’est la prédiction de la théorie pour les moins productifs, mais les données ne la montrent pas toujours. Elle devient sérieuse quand ce minimum est élevé par rapport au salaire médian :: Exactement. Une prédiction, une condition, des données. Les trois ensemble.
- C’est vrai partout et toujours :: Les données ne le confirment pas systématiquement.
- C’est faux partout et toujours :: Un minimum très élevé peut fermer la porte aux jeunes et aux moins qualifiés.
--- correction
1. **Relation WS** (*wage setting*) : comment se fixe le salaire nominal.
2. \(W\) est négocié en \(t-1\), sur la base du prix **attendu** \(P^a_t\). Version simplifiée : cible réelle \(\omega^*\) constante.
3. \[ W_t = \omega(\underset{+}{N^a_t},\ z)\times P^a_t \qquad \text{version simplifiée : } W_t = \omega^* \times P^a_t \]
4. \(W = 20 \times 1{,}05\) ; \(W/P = 21/1{,}10\).
5. - Salaire signé : **{{ECO.travail.salaire(20,1.05)|0}} écus**.
- Pouvoir d’achat obtenu : **{{21/1.1|1}} paniers** au lieu de 20.
6. Deux sortes de rigidités. La **nominale** explique les fluctuations : quand on se trompe sur les prix, le salaire réel dérape pendant un an. La **réelle** explique le chômage durable : salaire minimum, conventions, salaire d’efficience empêchent le pouvoir d’achat de descendre assez pour que tout le monde soit embauché.
7. - Confondre rigidité nominale (court terme) et rigidité réelle (long terme).
- Utiliser le prix réalisé \(P\) au lieu du prix **attendu** \(P^a\) dans WS.
- Croire qu’un patron veut toujours payer le moins possible.
--- scene lieu=syndicat marco=poste celeste=banc14 zofia=banc3 sora=0.4,1.4 mus=confidence
* celeste debout
*! celeste va 1.8,-2.4
celeste {serious} [tend]: D’accord pour vingt et un écus. Je signe. Mais si les prix montent plus que prévu, ne dites pas que je vous ai volés.
marco {serious} [pense]: Et s’ils montent **moins** que prévu, ne dites pas que je coûte trop cher !
~ 0.6
sora {serious} [explique] >tous: Vous avez utilisé tous les deux la même prévision. Elle vient d’où ?
marco {surprised} [montre_cote]: Du Bureau de prévision. Il annonce les prix de l’année prochaine, et tout le monde le croit.
@ gros celeste
celeste {worried} [croise] >tous: C’est bizarre, d’ailleurs. Depuis un an, il annonce toujours des prix plus hauts que les vrais. Toujours. Jamais une fois plus bas.
zofia {serious} [-] >tous: Se tromper, ça arrive à tout le monde. Mais se tromper **toujours dans le même sens**, il faut le faire exprès.
+ indice ecart
@ large
~ 1
marco {smirk} [main_epaule] >sora: Venez manger à la maison un soir, {nom}. Zofia fait une très bonne soupe. Vous aussi, Céleste. Autour d’une soupe, on ne se dispute pas.
--- suite
+ rel marco 1
+ rel celeste 1
Vingt et un écus, vingt paniers, si tout va bien. Tout dépend d’un chiffre que quelqu’un d’autre a écrit.
=== mission 8.3 | La galerie des prix
niveau: 1
diapos: D8 p. 7 et 21-23
fiches: 8.2.4 8.2.1
statut: conforme | exacte | 1 | oui
--- aller lieu:manufacture | Rejoins Céleste à sa Manufacture | L’usine de brique, sous les trois cheminées.
--- scene lieu=manufacture celeste=x1 sora=0.6,7.6 mus=usines
* celeste tient cuillere
celeste {happy} [invite]: Entrez, vous arrivez au bon moment ! Goûtez-moi ça.
*! sora va celeste
~ 0.2
* sora geste boit
~ 0.7
sora {worried} [bouche]: C’est… C’est de la **soupe** ?
celeste {smirk} [oui]: Elle est horrible, n’est-ce pas ? Je ne sais pas cuisiner. Mais regardez plutôt la **casserole** !
* celeste lache
@ gros celeste
celeste {tender} [montre]: Elle est en acier épais, et la poignée est soudée à la main. Une casserole Duroc, ça dure toute la vie. Et personne d’autre n’en fait d’aussi bonnes.
sora {serious} [pense]: Alors vous pouvez choisir votre prix ?
celeste {smirk} [explique]: Un peu, mais pas trop. Si je suis trop chère, les gens achèteront une casserole Vulcain. Elle est moins belle, mais elle marche.
sora {happy} [compte]: Donc vous êtes la seule à vendre des Duroc, mais vous avez quand même des **concurrents**.
--- donnees fictives | Les casseroles Duroc
Coût de fabrication d’une casserole | \(c\) | 40 écus
Sensibilité des clients | \(\epsilon\) | 4 ; puis 9 si dix concurrents arrivent
Demande | \(y = D \times p^{-(1+\epsilon)}\) | si le prix monte de 1 %, les ventes baissent de \((1+\epsilon)\) %
Salaire | \(W\) | 20 écus par jour
Productivité du dernier embauché | \(A F'_L(N)\) | 25 casseroles par jour, avec 900 (mille) personnes en emploi
! **Concurrence monopolistique** : beaucoup d’entreprises, chacune avec un produit un peu unique.
! Le coût unitaire est surtout du travail : \(c = \dfrac{W}{A F'_L(N)}\). Les machines sont données.
! Plus on embauche, plus la productivité du **dernier** embauché baisse.
--- objectif
Trouver le prix choisi par une entreprise, voir ce que change la concurrence, puis écrire la relation **PS**.
--- travail
? num meca | Avec \(\epsilon = 4\), Céleste augmente son prix de **1 %**. De combien ses ventes baissent-elles ?
rappel: Demande : \(y = D \times p^{-(1+\epsilon)}\) : si le prix monte de 1 %, les ventes baissent de \((1+\epsilon)\) %
rep: 1 + 4
unite: %
dec: 0
piege: 4 :: L’élasticité vaut \(1 + \epsilon\), pas \(\epsilon\).
sol: De \((1 + 4) = 5\,\%\). Les clients fidèles restent, les autres découvrent la Vulcain.
? num calcul | Quel prix lui rapporte le plus ? \(p^* = \left(1 + \dfrac{1}{\epsilon}\right) c\)
rappel: \(c = 40\) écus : le coût de fabrication d’une casserole | \(\epsilon = 4\) : la sensibilité des clients
rep: ECO.travail.prix(4, 40)
unite: écus
dec: 0
piege: 200 :: Tu as calculé \((1 + 4) \times 40\). C’est \(1/\epsilon\), pas \(\epsilon\).
piege: 10 :: 10, c’est la **marge** en écus. Il faut l’ajouter au coût.
sol: \((1 + 0{,}25) \times 40 = 50\) écus. Son taux de marge est \(m = 1/\epsilon = 25\,\%\).
? num calcul | Dix concurrents ouvrent leurs portes. Les clients deviennent plus exigeants : \(\epsilon = 9\). Quel est le nouveau prix ?
rappel: \(p^* = \left(1 + \dfrac{1}{\epsilon}\right) c\) | \(c = 40\) écus : le coût de fabrication | Avec \(\epsilon = 4\), le prix était de 50 écus (question 2)
rep: ECO.travail.prix(9, 40)
unite: écus
dec: 1
sol: \((1 + 1/9) \times 40 \approx 44{,}4\) écus. La marge tombe de 25 % à 11 %. La concurrence a fait **baisser** le prix sans que personne ne le demande poliment.
? qcm meca | Que se passe-t-il si la concurrence devient **parfaite** (\(\epsilon \to \infty\)) ?
rappel: \(p^* = \left(1 + \dfrac{1}{\epsilon}\right) c\) | Avec \(\epsilon = 4\) : 50 écus ; avec \(\epsilon = 9\) : 44,4 écus (questions 2 et 3)
+ La marge disparaît, et le prix égale le coût : 40 écus :: \(1/\epsilon\) tend vers zéro. C’est le cas limite des manuels.
- Le prix devient infini :: C’est l’inverse : trop de concurrents, plus personne ne peut augmenter.
- Rien ne change :: Regarde : 50, puis 44,4, puis…
? tri modele | Qu’est-ce qui augmente ou réduit le pouvoir de fixer un prix élevé ?
cat: p=📈 La marge augmente | m=📉 La marge diminue
o p | Une marque que tout le monde veut, et qu’on ne peut pas remplacer :: On devient un petit monopole.
o m | Un site qui compare tous les prix en un clic :: Les clients deviennent très sensibles.
o p | Les concurrents fusionnent :: Il y a moins de portes où frapper.
o m | On ouvre les frontières à des produits similaires :: Plus de choix, moins de marge.
? num calcul | Avec 900 (mille) personnes en emploi, le dernier embauché produit 25 casseroles par jour et coûte 20 écus. La marge est de 25 %. À quel niveau de prix les entreprises arrivent-elles ? \(P = (1+m)\dfrac{W}{A F'_L}\)
rappel: \(m = 1/\epsilon = 25\,\%\) : la marge trouvée à la question 2 | \(\dfrac{W}{A F^{\prime}_L}\) : le salaire divisé par ce que produit le dernier embauché
rep: 1.25 * 20 / ECO.travail.productivity(D.travail, 900)
unite: écu
dec: 1
piege: 0.8 :: 0,8, c’est le **coût** unitaire. Il manque la marge.
piege: 1.6 :: Multiplie par la marge **après** avoir divisé par la productivité, une seule fois.
sol: \(1{,}25 \times 20 \div 25 = 1\) écu.
? qcm interp | Pourquoi des marges élevées créent-elles du **chômage**, même si personne n’est méchant ?
+ Des prix plus hauts, donc moins de ventes, donc moins d’embauches :: Voilà la deuxième cause du chômage d’attente. Dans l’équation, une marge a exactement le même effet qu’une baisse de productivité.
- Parce que les patrons gardent les postes pour eux :: Le modèle n’a pas besoin de méchants. C’est ce qui le rend intéressant.
- Elles n’en créent pas : un prix ne concerne que les clients :: Les clients d’en face sont aussi les salariés d’à côté.
--- correction
1. **Concurrence monopolistique**, puis relation **PS** (*price setting*).
2. Biens différenciés, élasticité-prix \(1 + \epsilon\) constante, coût unitaire réduit au coût du travail, productivité marginale décroissante, capital donné.
3. \[ y_{it} = D\,p_{it}^{-(1+\epsilon)} \qquad p^*_{it} = \left(1 + \frac{1}{\epsilon}\right)c_t \qquad P_t = (1+m)\,\frac{W_t}{A F'_L(\underset{-}{N_t}, K)} \]
4. \((1 + 1/4) \times 40\) ; \((1 + 1/9) \times 40\) ; \(1{,}25 \times 20/25\).
5. - Avec \(\epsilon = 4\) : **{{ECO.travail.prix(4,40)|0}} écus** (marge 25 %).
- Avec \(\epsilon = 9\) : **{{ECO.travail.prix(9,40)|1}} écus** (marge {{ECO.travail.marge(9)*100|0}} %).
- Niveau général des prix : **1 écu**.
6. Chaque produit un peu unique donne un peu de pouvoir. Additionné sur toute une ville, ce pouvoir réduit les ventes et l’emploi. La relation PS se lit aussi à l’envers : pour un salaire donné, elle dit combien de personnes on peut embaucher **sans perdre sa marge**.
7. - Écrire \((1 + \epsilon)\,c\) au lieu de \((1 + 1/\epsilon)\,c\).
- Confondre l’élasticité (\(1+\epsilon\)) et \(\epsilon\).
- Oublier que la productivité **baisse** quand on embauche davantage.
--- scene lieu=manufacture celeste=x1 sora=1.2,-0.6 bastian=0.6,8 lina=-0.8,8.4 cache=bastian,lina mus=espoir
sora {serious} [montre_haut]: Vous dites que tout est soudé à la main. Mais sur cette étagère, toutes les casseroles sont **sans poignée** !
celeste {tired} [soupire]: Il me manque un bon soudeur. J’en cherche un depuis sept mois. J’ai mis une annonce à la Maison de l’emploi, mais personne n’a jamais répondu.
~ 1
sora {surprised} [bouche]: Sept mois ?
@ gros sora
sora {happy} [front]: Votre annonce… elle est rangée à la lettre D ?
celeste {surprised} [hausse]: Bien sûr. D comme Duroc.
# son door
*! lina entre centre court
lina {happy} [lettre+appelle]: Madame Duroc ! On a rangé les offres par métier ! Et j’ai trouvé **un soudeur** ! Bastian, viens, avance !
*! bastian entre x2 lent
@ duo bastian celeste
bastian {worried} [nuque] >celeste: Bonjour, madame. J’habite à deux rues d’ici. Je passe devant votre usine tous les matins, pour aller chercher du travail.
~ 1.2
celeste {surprised} [visage]: Tous les matins ?
*! celeste va bastian
celeste {tender} [serre_main]: Demain matin, n’allez pas faire la queue. **Entrez ici.** Vous êtes embauché.
@ gros bastian
* bastian humeur happy
~ 1.4
bastian {happy} [rit]: Il y aura de la soupe ?
celeste {smirk} [non]: Vous avez de la chance : non.
--- suite
+ rel celeste 1
+ rel bastian 2
+ rel lina 1
Deux rues. Sept mois. Une lettre de l’alphabet. Le chômage de Bastian était **frictionnel**. Celui de soixante-treize mille autres ne l’est pas.
=== mission 8.4 | L’équilibre WS-PS
niveau: 1
diapos: D8 p. 4-5, 24-27 et 29
fiches: 8 8.1 8.2.5 8.2.6 8.3 8.3.1
statut: conforme | exacte | 1 | oui
--- aller lieu:residence | Monte dîner à la Résidence du Canal | Zofia t’attend. De l’autre côté du pont.
--- scene lieu=residence zofia=4.9,1.9,1.57 marco=siege1 celeste=siege2 bastian=siege3 sora=0,3.6 mus=douceur jour=19
* zofia devant faitout
* zofia tient remue
* zofia absorbe
* zofia remarque 0.2
@ large
zofia {happy} [oui] >tous: Bienvenue ! Ici, on ne parle pas d’argent avant la soupe. C’est la règle de la maison.
~ 0.8
* zofia lache
marco {happy} [mange]: Zofia, c’est la meilleure soupe de la ville.
celeste {surprised} [mange] >zofia: Vous l’avez faite dans **ma** casserole ?
zofia {smirk} [oui]: Oui. Je l’ai depuis quarante et un ans, et elle marche toujours.
~ 0.6
*! zofia va 0.6,2
zofia {serious} [croise] >tous: Bon. La soupe est finie. Maintenant, vous pouvez vous disputer. Mais **poliment**.
marco {determined} [table] >celeste: Il y a encore soixante-treize mille personnes sans travail. C’est à cause de vos prix trop élevés !
celeste {angry} [precise]: C’est à cause de vos salaires trop élevés ! À vingt paniers par jour, je ne peux pas embaucher tout le monde !
bastian {worried} [-] >tous: Et si… c’était à cause des **deux** ?
@ gros sora
sora {happy} [montre] >tous: Bastian a raison ! Il y a deux courbes : une pour les salaires, une pour les prix. Et le chômage se trouve là où elles se croisent.
--- donnees fictives | Le marché du travail de Kinetik (en milliers)
Population active | \(L\) | 1 000
Productivité du dernier embauché | \(A F'_L(N)\) | \(\dfrac{750}{\sqrt N}\)
Production totale | \(A F(N)\) | \(1\,500\sqrt N\)
Salaire réel visé (WS) | \(\omega^*\) | 20 paniers
Marge des entreprises (PS) | \(m\) | 0,25
! À long terme, les prévisions de prix sont justes en moyenne : \(P^a = P\).
> **WS** dit : « je veux \(\omega^*\) paniers ». **PS** dit : « je peux offrir \(\dfrac{A F'_L(N)}{1+m}\) paniers ». Quand on embauche plus, la seconde offre **baisse**. L’emploi structurel est là où elles sont égales.
plot: wsps
--- objectif
Calculer l’emploi, le chômage et la production **structurels**, puis chercher un compromis entre Marco et Céleste.
--- travail
? trou modele | Écris l’équilibre structurel du marché du travail.
formule: [\omega^*] = \frac{[A F'_L(N_n)]}{1 + [m]}
jetons: \omega^* ; A F'_L(N_n) ; m ; P^a ; L
indice: ce que veulent les salariés = ce que peuvent offrir les entreprises, une fois leur marge prise.
sol: Il n’y a pas de prix dans cette équation. C’est tout le secret du long terme.
? num calcul | Calcule l’**emploi structurel** \(N_n\). (\(20 = \dfrac{750/\sqrt N}{1{,}25}\))
rappel: 20 : le salaire réel visé, en paniers (WS) | \(750/\sqrt N\) : ce que produit le dernier embauché | 1,25 : \(1 + m\), avec une marge de 25 % (PS)
rep: ECO.travail.Nn(D.travail)
unite: milliers
dec: 0
piege: 30 :: 30, c’est \(\sqrt N\). Il reste à mettre au carré.
piege: 1406 :: Tu as oublié la marge : il faut \(750/\sqrt N = 20 \times 1{,}25 = 25\).
indice: \(\sqrt N = 750 \div 25\).
sol: \(750/\sqrt N = 25\), donc \(\sqrt N = 30\) et \(N_n = 900\) milliers.
? num calcul | Quel est le **chômage structurel** \(u_n\) ?
rappel: \(N_n = 900\) milliers en emploi (question 2) | Population active : \(L = 1\,000\) milliers
rep: ECO.travail.un(D.travail) * 100
unite: %
dec: 0
sol: \(1 - 900/1\,000 = 10\,\%\). Même sans crise, même sans erreur de prévision.
? num calcul | Quelle est la **production structurelle** \(Y_n = 1\,500\sqrt{N_n}\) ?
rappel: \(N_n = 900\), donc \(\sqrt{N_n} = 30\) (question 2)
rep: ECO.travail.Yn(D.travail)
dec: 0
piege: 1350000 :: Tu as multiplié par \(N\). Il faut sa **racine** : 30.
sol: \(1\,500 \times 30 = 45\,000\). Si tout le monde travaillait, on aurait \(1\,500\sqrt{1\,000} \approx 47\,434\) : c’est \(Y_{max}\), hors d’atteinte avec ces règles.
? qcm meca | L’inflation passe de 2 % à 10 %, et tout le monde l’avait **prévu**. Que devient \(Y_n\) ?
rappel: L’équilibre de la question 1 : \(\omega^* = \dfrac{A F^{\prime}_L(N_n)}{1+m}\)
+ Rien : salaires et prix montent ensemble, les paniers ne changent pas :: Voilà pourquoi l’**offre de long terme (OALT)** est **verticale** : \(Y_n\) ne dépend pas de l’inflation.
- Il augmente :: Les étiquettes changent, pas les casseroles.
- Il diminue :: Pas dans ce modèle. (Dans la vraie vie, une forte inflation a d’autres coûts : on verra ça à Aetheris.)
? ordre meca | Le pouvoir de négociation baisse un peu : \(\omega^*\) passe de 20 à 19,5. Remets la **boucle prix-salaire-vente** dans l’ordre.
# Le salaire négocié baisse un peu
# Les coûts des entreprises baissent
# Elles baissent leurs prix, vendent davantage, et embauchent
# Les prix ayant baissé, le salaire nominal suivant baisse encore un peu
# On recommence, de moins en moins fort, jusqu’au nouvel équilibre
indice: salaire, coût, prix, ventes… et retour au salaire.
? curseur interp | À toi de négocier. Trouve un compromis qui ramène le chômage structurel **sous 6 %**.
rappel: Aujourd’hui : \(\omega^* = 20\) paniers, \(m = 0{,}25\) | Chômage structurel : 10 % (question 3)
plot: wsps
param: w | 19 | 21 | 0.1 | 20 | Salaire réel visé ω* | paniers | 1
param: m | 0.2 | 0.3 | 0.01 | 0.25 | Marge m |  | 2
but: ECO.travail.un(Object.assign({}, D.travail, { realWage: w, markup: m })) < 0.06
repere: w=19.7 m=0.235
indice: chacun peut faire un petit pas. Ou un seul peut en faire un grand.
sol: Avec \(\omega^* = 19{,}5\) seul : 5,3 %. Avec \(m = 0{,}22\) seul : 5,5 %. Avec un petit pas de chaque côté, on y arrive aussi. Le modèle dit **combien**. Il ne dit pas **qui**.
? choix avis | Tout le monde te regarde. Que proposes-tu ?
* Marco accepte 19,5 paniers, et Céleste s’engage à embaucher | choix compromis=salaire | eco kinetik w=19.5 | rel celeste 1 :: Céleste hoche la tête. Marco pose sa cuillère. « Il faudra que ce soit **écrit**. »
* Céleste baisse sa marge à 22 %, et Marco garde ses vingt paniers | choix compromis=marge | eco kinetik m=0.22 | rel marco 1 :: Marco sourit. Céleste regarde sa casserole. « Mon père va se retourner dans sa tombe. Tant mieux. Il dormait trop bien. »
* Un petit pas chacun : 19,7 paniers et 23,5 % de marge | choix compromis=partage | eco kinetik w=19.7 m=0.235 | rel marco 1 | rel celeste 1 :: Zofia se lève et va chercher le dessert. « Voilà. **Ça**, c’est une négociation. »
--- correction
1. **Modèle WS-PS** : équilibre structurel du marché du travail, puis offre agrégée de long terme.
2. \(P^a = P\) en moyenne à long terme. Technique et capital donnés. Productivité marginale décroissante.
3. \[ \frac{W}{P} = \omega^* = \frac{A F'_L(N_n, K)}{1+m} \qquad u_n = 1 - \frac{N_n}{L} \qquad Y_n = A F(N_n, K) \]
4. \(20 = \dfrac{750/\sqrt{N_n}}{1{,}25}\) ; \(1 - 900/1\,000\) ; \(1\,500 \times \sqrt{900}\).
5. - \(N_n =\) **{{ECO.travail.Nn(D.travail)|0}}** milliers ; \(u_n =\) **{{ECO.travail.un(D.travail)|%0}}** ; \(Y_n =\) **{{ECO.travail.Yn(D.travail)|0}}**.
- Avec \(\omega^* = 19{,}5\) : \(u_n =\) **{{ECO.travail.un(Object.assign({},D.travail,{realWage:19.5}))|%1}}**.
- Avec \(m = 0{,}22\) : \(u_n =\) **{{ECO.travail.un(Object.assign({},D.travail,{markup:.22}))|%1}}**.
6. Le chômage structurel n’est la faute de personne en particulier : c’est le **désaccord** entre ce que les salariés demandent et ce que les entreprises peuvent offrir en gardant leur marge. On peut le réduire de deux côtés. Il ne dépend pas de l’inflation : c’est ce qui rend l’OALT verticale.
7. - Oublier \(1+m\).
- Oublier de mettre \(\sqrt N\) au carré.
- Croire que \(u_n\) est le « bon » chômage : c’est seulement celui qui reste **avec ces règles-là**. On peut changer les règles.
--- scene lieu=residence zofia=0.6,2 marco=siege1 celeste=siege2 bastian=siege3 sora=-1.4,2.6 mus=village jour=20.6
~ 0.8
* marco debout
* celeste debout
@ duo marco celeste
marco {serious} [precise]: On signe demain, à huit heures.
celeste {serious} [oui]: À sept heures. J’ouvre à sept heures.
marco {smirk} [croise]: **Exploiteuse !**
celeste {smirk} [hausse]: **Râleur !**
~ 0.8
zofia {happy} [rit] >sora: Au fond, ils s’aiment bien, vous savez.
*! bastian va sora
bastian {tender} [-]: Zofia m’a dit un jour : « Un patron et un ouvrier qui se disputent, c’est normal. C’est quand ils ne se parlent **plus** qu’il faut s’inquiéter. »
@ gros sora
sora {smirk} [oui]: Elle s’entendrait bien avec mon grand-père.
~ 1
* sora humeur sad
sora {tender} [-]: … Elle se serait bien entendue avec lui.
--- suite
+ rel zofia 1
Le compromis de la casserole est signé. À Kinetik-Ville, on embauche. Le chômage descend vite. Presque trop vite.
=== mission 8.5 | La courbe de Phillips
niveau: 1
diapos: D8 p. 30-33
fiches: 8.3.2 8.3.3 8.3.4
statut: conforme (division par \(L\) corrigée, D8 p. 30) | exacte | 1 | oui
--- aller lieu:prevision | Entre au Bureau de prévision | À côté de la Maison des syndicats. Il n’y a pas de sonnette.
--- scene lieu=prevision theodora=poste emil=siege5 sora=0,5.2 mus=secret
theodora {happy} [invite]: {nom} ! Nous vous attendions. Ici, nous savons toujours ce qui va arriver.
*! sora va 0.4,0.4
sora {serious} [croise]: Il y a douze ans, on vous a envoyé la copie d’un enregistrement. On y entend la voix d’Elena Voss.
@ gros theodora
theodora {smirk} [explique]: Une femme remarquable. C’est elle qui a inventé notre méthode. Les gens n’aiment pas l’incertitude. Alors nous leur donnons **un seul chiffre**, simple et clair.
emil {worried} [-]: Enfin… il n’est pas toujours juste…
theodora {serious} [-]: Emil. Retournez à vos courbes.
* emil geste nuque
~ 0.6
sora {serious} [pense]: Et ce chiffre, vous le calculez comment ?
theodora {smirk} [hausse]: Avec le plus grand soin.
*! theodora va x1
* theodora tourne fenetre
@ duo emil sora
* emil debout
*! emil va sora
emil {worried} [bouche]: En vérité, on ne calcule plus rien ici. Mais **moi**, je sais encore le faire. Vous voulez voir ? Vite, elle est occupée pour dix minutes.
--- donnees fictives | Kinetik-Ville, après le compromis
Chômage structurel | \(u_n\) | 5 % (arrondi)
Chômage observé | \(u\) | 3 %
Inflation attendue | \(\pi^a\) | 2 %
Pente de la courbe de Phillips | \(\alpha\) | 0,5
Population active | \(L\) | 1 000 (milliers)
! **Phillips** : \(\pi_t - \pi^a_t = -\alpha\,(u_t - u_n)\). Quand l’emploi dépasse son niveau normal, les prix montent **plus que prévu**.
! **Okun** : \(Y_t - Y_n = -L\,(u_t - u_n)\) : un emploi de plus produit une unité de plus.
> En combinant les deux : l’offre de court terme, **OACT** : \(\pi_t - \pi^a_t = \lambda\,(Y_t - Y_n)\), avec \(\lambda = \alpha/L\).
plot: phillips u=3
--- objectif
Calculer l’inflation et la production, comprendre **dans quel sens** va la cause, et voir ce qui arrive quand les gens changent de prévision.
--- travail
? num calcul | Quelle est l’inflation de Kinetik ?
rappel: \(\pi - \pi^a = -\alpha\,(u - u_n)\) | \(\pi^a = 2\,\%\) : l’inflation attendue ; \(\alpha = 0{,}5\) : la pente | \(u = 3\,\%\) : le chômage observé ; \(u_n = 5\,\%\) : le chômage structurel
rep: ECO.phillips(D.phillips)
unite: %
dec: 0
piege: 1 :: Le signe ! \(u - u_n = -2\), et \(-0{,}5 \times (-2) = +1\).
piege: 4 :: Tu as oublié la pente \(\alpha = 0{,}5\).
sol: \(\pi = 2 - 0{,}5 \times (3 - 5) = 2 + 1 = 3\,\%\).
? num calcul | De combien la production dépasse-t-elle son niveau structurel ? (Okun)
rappel: \(Y - Y_n = -L\,(u - u_n)\) | \(L = 1\,000\) milliers | \(u = 3\,\%\) et \(u_n = 5\,\%\)
rep: ECO.okun(1000, 0.03, 0.05)
unite: milliers d’unités
dec: 0
piege: -20 :: Un chômage **sous** la normale, c’est une production **au-dessus**.
piege: 2000 :: 2 % s’écrit 0,02.
sol: \(-1\,000 \times (0{,}03 - 0{,}05) = +20\) milliers d’unités.
? ordre meca | Dans quel sens va la cause ? Reconstruis la chaîne de l’inflation **surprise**.
# La demande est forte, les entreprises embauchent plus que d’habitude
# Les derniers embauchés sont un peu moins productifs
# Chaque casserole coûte un peu plus cher à fabriquer
# Pour garder leur marge, les entreprises montent leurs prix plus que prévu
indice: les salaires, eux, sont signés depuis l’an dernier. Ils ne peuvent pas être la surprise.
? curseur modele | Les gens se mettent à attendre **5 %** d’inflation au lieu de 2 %. Fais glisser et regarde la courbe.
plot: phillips u=5
param: pa | 0 | 7 | 0.5 | 2 | Inflation attendue πᵃ | %
but: Math.abs(pa - 5) < 0.2
repere: pa=5
sol: Toute la courbe **monte**. À chômage égal, l’inflation est maintenant de 5 %. Rien n’a changé dans les usines. Seulement dans les têtes.
? num calcul | Avec \(\pi^a = 5\,\%\), et un chômage revenu à sa valeur normale (5 %), quelle est l’inflation ?
rappel: \(\pi - \pi^a = -\alpha\,(u - u_n)\), avec \(\alpha = 0{,}5\) | \(u_n = 5\,\%\) : le chômage structurel
rep: ECO.phillips(Object.assign({}, D.phillips, { expected: 5, unemployment: 5 }))
unite: %
dec: 0
piege: 2 :: 2 %, c’était l’**ancienne** prévision.
sol: \(5 - 0{,}5 \times 0 = 5\,\%\). Quand il n’y a pas de surprise, on obtient exactement ce qu’on attendait.
? tri modele | Trois façons de prévoir. Qui est qui ?
cat: a=🎯 Rationnel et bien informé | b=🌫️ Rationnel, mal informé | c=🪞 Adaptatif
o a | Il a le bon modèle, et toutes les données :: Il ne se trompe pas de façon systématique : \(\pi^a = \pi\).
o b | Il a le bon modèle, mais il ignore qu’un choc vient d’arriver :: Il se trompe une fois, puis il corrige.
o c | Il dit : « L’an prochain sera comme cette année » :: \(\pi^a_t = \pi_{t-1}\). Il conduit en regardant le rétroviseur.
? qcm interp | Emil te montre deux listes. Les prévisions officielles : 4, 4,5, 5 %. Ce qu’attendent vraiment les habitants : 2 %. Que faut-il en penser ?
rappel: Quand la prévision est de 5 % et que le chômage est normal, l’inflation est de 5 % (question 5)
+ Se tromper toujours **dans le même sens** n’est pas une erreur de calcul : quelqu’un essaie d’amener les gens vers son chiffre :: Une erreur honnête tombe des deux côtés. Celle-ci a une direction.
- C’est normal : prévoir est difficile :: Oui, mais une difficulté ne penche pas toujours du même côté.
- Les habitants ont tort, les experts ont raison :: L’inflation observée est de 3 %. Les habitants étaient plus près.
--- correction
1. **Courbe de Phillips**, loi d’**Okun**, puis offre agrégée de **court terme** (OACT). Trois régimes d’anticipations.
2. Salaires prédéterminés, fondamentaux donnés. Un emploi de plus produit une unité de plus.
3. \[ \pi_t - \pi^a_t = -\alpha(u_t - u_n) \qquad Y_t - Y_n = -L(u_t - u_n) \qquad \pi_t - \pi^a_t = \lambda(Y_t - Y_n),\ \ \lambda = \frac{\alpha}{L} \]
4. \(2 - 0{,}5 \times (3 - 5)\) ; \(-1\,000 \times (0{,}03 - 0{,}05)\) ; \(5 - 0{,}5 \times (5 - 5)\).
5. - Inflation : **{{ECO.phillips(D.phillips)|0}} %**. Production : **+{{ECO.okun(1000,.03,.05)|0}}** milliers d’unités.
- Si l’on attend 5 % : inflation de **5 %**, sans un emploi de plus.
6. L’inflation a deux morceaux : ce qu’on **attendait** (déjà inscrit dans les salaires signés) et la **surprise** (les coûts qui montent parce qu’on produit beaucoup). La cause va de l’emploi vers l’inflation surprise, pas l’inverse. Et si l’on change les attentes, on change l’inflation sans rien produire de plus.
7. - Se tromper de signe : \(u < u_n\) donne **plus** d’inflation.
- Lire la courbe à l’envers : « l’inflation crée des emplois ».
- Recopier la diapositive D8 p. 30 : \(u_t - u_n \approx -(N_t - N_n)\). Il manque la division par \(L\).
--- scene lieu=prevision theodora=x1 emil=1.4,1.2 sora=0.2,0.4 mus=menace jour=19.4
* theodora regarde loin
@ duo emil sora
emil {serious} [bouche]: Venez voir. Dans le tiroir du bas.
*! emil va poste
*! sora va emil
# son tiroir
emil {worried} [lettre]: Tous les lundis, à six heures du matin, on reçoit une enveloppe. On recopie le chiffre qui est dedans. Tous les bureaux du monde reçoivent le même.
~ 0.8
@ gros sora
sora {surprised} [lettre]: « Inflation : cinq pour cent. À publier partout, le même jour. » … Et il y a le cercle.
~ 0.6
sora {worried} [front]: Mais c’est **faux** ! On vient de faire le calcul : c’est trois pour cent.
emil {sad} [oui]: Je sais. J’ai refait le calcul onze fois.
* sora lache
@ gros sora
sora {sad} [-]: En bas, il y a deux lettres. « E. V. » … Elena Voss.
+ indice enveloppe
~ 1.4
* theodora tourne sora
theodora {serious} [croise]: Vous avez les yeux de votre mère. Elle aussi, elle ouvrait toujours les tiroirs des autres.
@ duo theodora sora
theodora {smirk} [explique]: Vous pensez que c’est un mensonge ? Réfléchissez. Si tout le monde croit que les prix vont monter de cinq pour cent, alors ils **monteront** de cinq pour cent.
sora {angry} [poing]: Et si les gens refusent d’y croire ?
theodora {smirk} [hausse]: Avez-vous déjà vu quelqu’un refuser une prévision ?
--- suite
+ rel emil 1
Emil n’a pas dormi. Il a refait le calcul une douzième fois : toujours trois.
=== mission 8.6 | Le choc de productivité
niveau: 1
diapos: D8 p. 34
fiches: 8.3.5
statut: conforme | exacte | 1 | oui
--- aller lieu:manufacture | Retourne à la Manufacture | Il y a un attroupement devant le four.
--- scene lieu=manufacture bastian=x1 celeste=2.4,0.4 marco=x3 sora=0.4,7.4 mus=invention
* bastian devant
* bastian tient marteau
* bastian absorbe
@ large
bastian {happy} [-]: Attention les yeux ! … **Clac.** Et voilà.
# son marteau
* bastian lache
* bastian remarque 0.1
~ 0.8
celeste {surprised} [bouche]: C’est tout ? La poignée est déjà soudée ?
bastian {happy} [montre]: Oui ! J’ai fabriqué un support qui tient la poignée à la bonne place. Du coup, je vais beaucoup plus vite. Je suis un peu **paresseux**, madame Duroc. Ça aide !
*! sora va 0.4,1.6
marco {worried} [croise] >celeste: Cinq pour cent de casseroles en plus, avec le même nombre d’ouvriers. C’est bien. Mais le mois prochain, vous aurez besoin de cinq pour cent d’ouvriers **en moins** ?
~ 0.8
@ gros bastian
* bastian humeur worried
bastian {worried} [nuque]: Je… je n’avais pas pensé à ça.
@ duo celeste marco
celeste {serious} [pense] >marco: Honnêtement, Marco, je ne sais pas. J’aurai peut-être besoin de moins de monde. Ou peut-être de **plus**.
sora {determined} [precise] >tous: On a les deux courbes. On peut trouver la réponse !
--- donnees fictives | Le gabarit de Bastian, adopté dans toute la ville
Technique | \(A\) | passe de 1 à **1,05**
Salaire réel visé | \(\omega^*\) | 20 paniers, sans changement… pour commencer
Marge | \(m\) | 0,25
Productivité du dernier embauché | \(A F'_L(N)\) | \(1{,}05 \times \dfrac{750}{\sqrt N}\)
Population active | \(L\) | 1 000 (milliers)
! On repart de la situation de base : \(N_n = 900\), \(u_n = 10\,\%\), \(Y_n = 45\,000\).
! Les anticipations \(\pi^a\) ne changent pas.
plot: wsps
--- objectif
Déterminer si le progrès technique détruit ou crée des emplois **dans ce modèle**, puis décider qui en profite.
--- travail
? num calcul | Avec 900 (mille) personnes, combien produit maintenant le **dernier** embauché ? (Avant : 25.)
rappel: \(A\) passe de 1 à 1,05 : 5 % de plus | 25 casseroles : la production du dernier embauché avant le gabarit (mission 8.3)
rep: ECO.travail.productivity(Object.assign({}, D.travail, { tech: 1.05 }), 900)
unite: casseroles par jour
dec: 2
piege: 30 :: +5 %, pas +5 casseroles.
sol: \(1{,}05 \times 25 = 26{,}25\). Il rapporte plus qu’il ne coûte : on peut donc embaucher **encore**.
? num calcul | Calcule le nouvel emploi structurel \(N_n\). (\(20 \times 1{,}25 = 1{,}05 \times 750/\sqrt N\))
rappel: 20 : le salaire réel visé, en paniers ; 1,25 : \(1 + m\), avec une marge de 25 % | 1,05 : la nouvelle technique ; \(750/\sqrt N\) : le dernier embauché, avant | Avant le gabarit : \(N_n = 900\) milliers
rep: ECO.travail.Nn(Object.assign({}, D.travail, { tech: 1.05 }))
unite: milliers
dec: 0
tol: 0.6
piege: 945 :: +5 % d’emploi ? Non : l’emploi varie comme le **carré** : \(1{,}05^2 = 1{,}1025\).
piege: 31.5 :: C’est \(\sqrt N\). Mets au carré.
indice: \(\sqrt N = 787{,}5 \div 25 = 31{,}5\).
sol: \(31{,}5^2 \approx 992\) milliers. L’emploi **augmente**.
? num calcul | Quel est le nouveau chômage structurel ?
rappel: \(N_n \approx 992\) milliers (question 2) | Population active : \(L = 1\,000\) milliers
rep: ECO.travail.un(Object.assign({}, D.travail, { tech: 1.05 })) * 100
unite: %
dec: 1
sol: \(1 - 992/1\,000 \approx 0{,}8\,\%\). Presque plus personne sur le trottoir.
? tri meca | Qu’est-ce qui se déplace quand la technique progresse ?
cat: o=➡️ Ça se déplace | n=⏸️ Ça ne bouge pas
o o | La relation PS :: Les entreprises peuvent offrir plus de paniers, à emploi égal.
o n | La relation WS :: Les salariés demandent toujours vingt paniers… pour l’instant.
o o | L’offre de long terme (OALT), vers la droite :: \(Y_n\) augmente : plus de technique **et** plus d’emploi.
o o | L’offre de court terme (OACT), vers la droite :: Elle suit, puisqu’elle passe par \(Y_n\) quand \(\pi = \pi^a\).
o n | La demande agrégée (DA) :: Bastian a changé la façon de produire, pas l’envie d’acheter.
? num modele | Marco renégocie : \(\omega^*\) passe à **21** paniers (+5 %, comme la productivité). Que devient l’emploi structurel ?
rappel: \(\omega^* \times 1{,}25 = 1{,}05 \times \dfrac{750}{\sqrt N}\) | Avec 20 paniers : \(N_n \approx 992\) (question 2) | Avant le gabarit : 900
rep: ECO.travail.Nn(Object.assign({}, D.travail, { tech: 1.05, realWage: 21 }))
unite: milliers
dec: 0
piege: 992 :: Ça, c’était avec 20 paniers. Refais le calcul avec 21.
piege: 816 :: Tu as gardé l’ancienne technique, \(A = 1\).
indice: \(21 \times 1{,}25 = 26{,}25\), et \(787{,}5 \div 26{,}25 = 30\).
sol: Il revient à **900**. Tout le progrès est allé dans les salaires, et rien dans l’embauche. Ni bien ni mal : c’est un **choix**.
? qcm interp | « Les machines tuent l’emploi. » Que réponds-tu, avec ce modèle ?
rappel: Salaire réel inchangé : l’emploi passe de 900 à 992 (question 2) | Salaire réel +5 % : l’emploi reste à 900 (question 5)
+ Ici, une technique plus productive permet d’embaucher davantage **ou** de mieux payer. Le partage se négocie. Mais le modèle ne dit rien de ceux dont le métier disparaît :: Complet et honnête. La moyenne monte, et certains tombent quand même. Il faut les deux phrases.
- C’est faux, le progrès profite toujours à tout le monde :: À la **moyenne**. Pas forcément à celui qui soudait à la main depuis trente ans.
- C’est vrai, il faut casser les machines :: On retomberait à 900… puis on chercherait d’où vient la vie chère.
? choix avis | Céleste, Marco et Bastian te demandent : que faire du gain ?
* Embaucher : on garde 20 paniers, et 92 000 personnes entrent | choix gain=emploi | eco kinetik A=1.05 w=20 m=0.25 | rel bastian 1 :: Bastian regarde la porte de l’usine. « Il va falloir une plus grande cantine. »
* Mieux payer : 21 paniers pour tous ceux qui travaillent | choix gain=salaire | eco kinetik A=1.05 w=21 m=0.25 | rel marco 1 :: Marco ferme les yeux. « Vingt et un. Mon père aurait pleuré. » Bastian pense à la file d’attente.
* Couper le gain en deux : 20,5 paniers, et des embauches | choix gain=partage | eco kinetik A=1.05 w=20.5 m=0.25 | rel celeste 1 | rel marco 1 :: Céleste compte sur ses doigts. « Quarante-quatre mille embauches, et un demi-panier. On peut faire ça. »
--- correction
1. **Choc de progrès technique** dans WS-PS, puis dans l’offre agrégée.
2. \(\pi^a\) inchangé, marge inchangée. On étudie d’abord \(\omega^*\) constant, puis \(\omega^*\) qui suit la productivité.
3. \[ \omega^* = \frac{A_1 F'_L(N'_n)}{1+m} \qquad Y'_n = A_1 F(N'_n) \]
4. \(\sqrt{N'_n} = \dfrac{1{,}05 \times 750}{20 \times 1{,}25}\) ; avec 21 paniers : \(\dfrac{787{,}5}{21 \times 1{,}25}\).
5. | | Avant | \(\omega^* = 20\) | \(\omega^* = 21\) |
| :--- | :---: | :---: | :---: |
| Emploi \(N_n\) (milliers) | {{ECO.travail.Nn(D.travail)|0}} | **{{ECO.travail.Nn(Object.assign({},D.travail,{tech:1.05}))|0}}** | **{{ECO.travail.Nn(Object.assign({},D.travail,{tech:1.05,realWage:21}))|0}}** |
| Chômage \(u_n\) | {{ECO.travail.un(D.travail)|%1}} | **{{ECO.travail.un(Object.assign({},D.travail,{tech:1.05}))|%1}}** | **{{ECO.travail.un(Object.assign({},D.travail,{tech:1.05,realWage:21}))|%1}}** |
| Production \(Y_n\) | {{ECO.travail.Yn(D.travail)|0}} | **{{ECO.travail.Yn(Object.assign({},D.travail,{tech:1.05}))|0}}** | **{{ECO.travail.Yn(Object.assign({},D.travail,{tech:1.05,realWage:21}))|0}}** |
6. La productivité déplace PS vers le haut, puis OALT et OACT vers la **droite**. Le gain peut devenir des emplois, des salaires, ou un mélange. L’économie dit la taille du gâteau. Le partage, c’est de la politique.
7. - Croire que l’emploi augmente de 5 % : ici, il varie comme le carré.
- Déplacer DA : un progrès technique est un choc d’**offre**.
- Oublier que la moyenne cache des perdants.
--- scene lieu=manufacture bastian=x1 celeste=2.4,0.4 marco=-0.6,1 sora=0.4,1.6 mus=triomphe
celeste {determined} [dossier]: C’est signé ! Et votre outil s’appellera « le Bastian ». C’est **gravé** dessus.
bastian {surprised} [bouche]: Mon nom ? Sur l’outil ?
~ 0.6
marco {happy} [calin]: Bravo, petit ! La semaine prochaine, c’est toi qui fais le discours !
bastian {worried} [non]: Ah non !
@ gros bastian
bastian {tender} [coeur]: Il y a un mois, j’étais juste un chômeur dans un tableau. Et aujourd’hui, un outil porte mon nom.
@ large
sora {happy} [applaudit]: Tu peux être fier de toi.
# son alarm
~ 0.8
* celeste regarde haut
celeste {worried} [montre_haut] >loin: Qu’est-ce qui se passe ? Tous les écrans de la ville viennent de changer !
--- suite
+ rel bastian 1
+ rel celeste 1
Sur chaque écran, dans chaque rue, le même nombre. En grand.
=== scene fin at=0,-60,3.14 marco=1.7,1.5 emil=-1.7,1.2 lina=0.2,2.3 sora=0,-1 jour=21.2 mus=menace
# son ecran
@ large
~ 1.6
marco {angry} [montre_haut] >tous: « Inflation prévue : **cinq pour cent**. » C’est affiché partout ! Même à l’arrêt de bus !
lina {worried} [bouche]: Le boucher a déjà augmenté ses prix. Il m’a dit : « Puisque c’est prévu… »
emil {sad} [visage] >tous: Et c’est le même texte dans les dix régions, mot pour mot. J’ai appelé Nadia, à Chronopolis. Elle est furieuse.
@ gros marco
marco {worried} [nuque] >sora: Et moi, demain, je dois demander cinq pour cent de plus. Sinon, nos salaires achèteront moins de choses. Je sais que ce chiffre est faux, et je vais le demander **quand même**. Tu comprends ?
~ 1
sora {serious} [medaillon_] >tous: Oui. Et c’est comme ça qu’un chiffre faux devient vrai.
~ 1.2
* sora tient lettre
@ gros sora
sora {serious} [-]: La lettre d’Hector. « À ouvrir quand on te demandera de choisir un camp. »
# son papier
hector {tender} [-]: À dix-sept ans, ta mère a arrêté une grève toute seule. Elle a dessiné la même courbe pour les patrons et pour les ouvriers. Ils se sont calmés, puis ils se sont serré la main.
@ large
hector {tender} [-]: Ce soir-là, elle a cru qu’il suffisait de **montrer** la vérité aux gens. J’aurais dû lui dire qu’elle avait eu de la chance : ils avaient déjà envie de se mettre d’accord.
+ ouvre l3
~ 1.4
* sora lache
emil {serious} [dossier]: J’ai regardé le cachet de l’enveloppe à la loupe. Elle vient d’**Aetheris-Fédéral**, la capitale.
*! emil donne lettre sora
sora {determined} [oui]: Alors j’y vais.
lina {tender} [main_epaule]: Qu’est-ce que vous allez dire à votre mère ?
@ gros sora
~ 1.6
sora {sad} [-]: Je ne sais pas encore.
# son train
~ 1.6
`);
