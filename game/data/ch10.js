/* Chapitre 10 : Port-Créance, le dernier équilibre */
window.MV.POINTS.port = { place: [-1, 2, 0], quai: [-11, 53.4, 3.14], depart: [0, -60, 3.14] };
window.MV.distribution(`
nilad | Nila | Médecin | f skin=#9a6a45 hair=bun hairColor=#1a110b top=labcoat outfit=#f3f6f4 accent=#ffd166 legs=pants pants=#35506e shoes=#e8e2d2 body=slim height=1.02
aya2 | Aya | Apprentie horlogère | f skin=#c68f63 hair=ponytail hairColor=#241812 top=overalls outfit=#d9574a accent=#ffe08a acc=glasses legs=pants pants=#d9574a shoes=#3a2e26 body=slim height=0.97
nils2 | Nils | Vérificateur à l’Agence de la dette | m skin=#f3d3b4 hair=wavy hairColor=#d8b060 top=suit outfit=#2f6f8f accent=#ffd166 pants=#25465a shoes=#22262c body=slim height=1.03
petite | Une petite fille | Elle est entrée sans frapper | f skin=#d9a273 hair=pigtails hairColor=#3a2418 top=hoodie outfit=#4f8f7a accent=#ffe08a legs=shorts pants=#4a3f5c shoes=#e0593f body=slim height=0.82
`);
window.MV.chapitre(10, {
  id: 'port', nom: 'Port-Créance', sous: 'Le dernier équilibre', acte: 'II', couleur: '#c2574a',
  desc: 'Un port franc au bout du monde. Les bateaux y sont vides, mais les cales sont pleines de promesses.',
  horizon: 'D’une échéance à la suivante, puis sur des dizaines d’années.',
  eco: { b: 0.8, ib: 0.02, prime: 1, g: 0.02, y: 97 },
  meteo: (p, E, fini) => ({ brume: fini ? 0 : 0.25, gris: fini ? 0 : 0.25 }),
  indic: (p, E) => { const im = 0.03 + p.prime / 100, X = E.dette, tau = X.tension(im, p.g); return [
    { t: 'Dette publique', v: p.b, f: MV.fr(p.b * 100, 1) + ' % du PIB', h: 'mercure', d: 'Toutes les promesses de remboursement, comparées à ce que la région produit en un an.' },
    { t: 'Taux apparent', v: p.ib, f: MV.fr(p.ib * 100, 1) + ' %', h: 'mercure', d: 'Ce que coûte la dette **en moyenne** : beaucoup de vieux emprunts, peu de nouveaux.' },
    { t: 'Taux de marché', v: im, f: MV.fr(im * 100, 1) + ' %', h: 'mercure', d: '3 % sans risque, plus une prime de ' + MV.fr(p.prime, 1) + ' point demandée par ceux qui prêtent.' },
    { t: 'Tension si tout était renouvelé aujourd’hui', v: tau, f: (tau > 0 ? '+' : '') + MV.fr(tau * 100, 1) + ' %', h: 'mercure', d: 'Taux moins croissance. Positive : la dette grossit toute seule.' },
    { t: 'Écart de production', v: p.y - 100, f: (p.y - 100 > 0 ? '+' : '') + MV.fr(p.y - 100, 1), h: 'mercure', d: 'Zéro : l’économie tourne à son rythme normal.' }]; },
  plot: p => ['dette', { b0: p.b * 100, tau: (0.03 + p.prime / 100 - p.g) * 100, sp: -1 }]
}, String.raw`
=== indice contratzero | Le contrat du Cercle | zero
Le Cercle Zéro propose de **garantir toutes les dettes** des dix régions. Les taux baisseraient tout de suite : l’avantage est réel. En échange, il y a une seule condition : c’est lui qui décide des **budgets**.
C’est la pièce qui manquait. Les archives de Lumina, les registres de Cendréblé, les statistiques de Forgédon, les laboratoires d’Idéon, les prévisions de Kinetik : tout menait à ce contrat. C’est l’**Architecture Zéro**, le plan complet du Cercle.
=== mission 10.1 | Le grand livre d’Ada
niveau: 1
diapos: D10 p. 2-3
fiches: 10 10.1 10.1.1 10.1.2
statut: conforme | exacte | 1 | oui
--- aller ville:port | Rejoins Port-Créance | Au bord de la mer. C’est écrit, là-bas, qui a promis quoi.
--- scene at=-1,2,0 ada=-1.4,1 matthias=2.6,1.8 fabien=2,3.6 cache=fabien sora=0.2,-6 mus=ville jour=9.6
# son mouette
@ large
~ 1.4
matthias {angry} [montre_haut]: Regardez le tableau ! Tout est **rouge** ! Ma mère m’a dit d’acheter des obligations. Elle disait que c’était sans risque !
* ada tient dossier
ada {serious} [-]: Votre mère a raison. Votre obligation sera payée le 14 mars, à neuf heures. C’est écrit dans mon livre.
*! sora va 0.2,-1.4
sora {serious} [salut]: Bonjour. Je cherche la personne qui s’occupe des dettes.
@ gros ada
ada {smirk} [-]: C’est moi. Ada Keller, de l’Agence de la dette. Je sais ce que chacun doit, et à qui. Du coup, on ne m’invite pas souvent aux anniversaires.
* ada lache
# son door
* fabien apparait 2,3.6
*! fabien va 1.4,0.6 vite
fabien {worried} [appelle] >sora: {nom} ! J’ai pris le premier bateau. Elena a montré à tout le monde combien nous devons. Et maintenant, **tout le monde** veut récupérer son argent !
matthias {worried} [croise]: Moi aussi, je veux récupérer mon argent !
~ 0.6
ada {serious} [precise] >tous: Les gens ont surtout peur parce qu’ils ne savent pas. Alors je vais tout leur montrer. Venez à l’agence, et comptez avec moi.
--- aller lieu:agence | Entre à l’Agence de la dette | Le bâtiment aux arcades, à l’ouest de la place.
--- scene lieu=agence ada=poste fabien=x2 sora=-0.6,5.4 mus=chiffres
*! sora va -1.8,2.2
ada {serious} [livre] >tous: D’abord, deux mots à ne pas confondre. La **dette**, c’est tout ce qu’on doit encore : c’est un stock. Le **déficit**, c’est ce qu’on ajoute cette année : c’est un flux.
fabien {happy} [oui]: Comme une baignoire ! La dette, c’est l’eau. Le déficit, c’est le robinet !
ada {surprised} [-]: … C’est exact, monsieur le ministre.
fabien {smirk} [nuque]: J’ai révisé sur le bateau. J’ai eu le mal de mer, mais j’ai révisé !
@ gros ada
ada {serious} [precise] >tous: Et il y a deux robinets. Le premier, c’est ce que l’État dépense en plus de ce qu’il gagne. Le second coule **tout seul** : ce sont les intérêts de la dette.
--- donnees fictives | Une page du grand livre (en millions)
Dette au début de l’année | \(B_{t-1}\) | 800
Taux d’intérêt apparent | \(i^b\) | 4 %
Impôts et recettes | \(T\) | 190
Dépenses, hors intérêts | \(G\) | 200
PIB nominal de l’année passée | \(PY\) | 1 000
! Tout le déficit est financé par l’emprunt. Pas d’autre ajustement.
> **Solde primaire** : recettes moins dépenses, **sans** les intérêts. **Taux apparent** : le coût moyen de toute la dette héritée.
--- objectif
Séparer les deux robinets, calculer le déficit total et la nouvelle dette, puis la rapporter à la taille de l’économie.
--- travail
? tri meca | **Stock** ou **flux** ?
cat: s=🛁 Stock (ce qui est accumulé) | f=🚰 Flux (ce qui s’ajoute chaque année)
o s | La dette publique :: Tout ce qui n’a pas encore été remboursé.
o f | Le déficit de cette année :: Ce que l’on ajoute à la baignoire.
o f | Les intérêts versés cette année :: Le robinet qui coule tout seul.
o f | Le solde primaire :: Recettes moins dépenses, pendant l’année.
? num calcul | Calcule le **solde primaire** \(SP = T - G\).
rappel: \(T = 190\) millions : les impôts et recettes | \(G = 200\) millions : les dépenses, hors intérêts
rep: ECO.dette.soldePrimaire(190, 200)
unite: millions
dec: 0
piege: 10 :: Le signe ! On dépense **plus** qu’on ne reçoit.
sol: \(190 - 200 = -10\) millions. C’est un déficit primaire.
? num calcul | Combien d’**intérêts** faut-il payer cette année ?
rappel: Dette au début de l’année : 800 millions | Taux d’intérêt apparent : 4 %
rep: 800 * 0.04
unite: millions
dec: 0
piege: 3200 :: 4 % s’écrit 0,04.
sol: \(0{,}04 \times 800 = 32\) millions. Trois fois plus que le déficit primaire !
? num calcul | Quel est le **déficit total** ?
rappel: Intérêts : 32 millions (question 3) | Solde primaire : −10 millions (question 2)
rep: ECO.dette.deficit(800, 0.04, -10)
unite: millions
dec: 0
piege: 22 :: Attention au signe : \(32 - (-10)\). Les deux robinets coulent dans le même sens.
piege: 10 :: Tu as oublié les intérêts.
sol: \(i^bB_{t-1} - SP = 32 - (-10) = 42\) millions.
? num calcul | À combien s’élève la dette à la fin de l’année ?
rappel: Dette au début de l’année : 800 millions | Déficit total : 42 millions (question 4)
rep: ECO.dette.stock(800, 0.04, -10)
unite: millions
dec: 0
sol: \(800 + 42 = 842\) millions.
? num modele | Au début de l’année, que valait la dette en **% du PIB** (1 000 millions) ?
rappel: Dette au début de l’année : 800 millions
rep: 800 / 1000 * 100
unite: %
dec: 0
sol: \(800 \div 1\,000 = 80\,\%\). On compare toujours une dette à ce que l’on gagne : 800, ce n’est pas la même chose pour une boulangerie et pour un pays.
? qcm interp | Fabien s’exclame : « Il suffit d’équilibrer le budget, hors intérêts, et la dette ne bougera plus ! » A-t-il raison ?
rappel: Intérêts à payer : 32 millions (question 3) | Solde primaire : −10 millions (question 2)
+ Non : même avec un solde primaire nul, les intérêts font grossir la dette :: Le second robinet coule toujours : +32 millions. Il faudra autre chose pour compenser. On y arrive.
- Oui : plus de déficit, plus de dette :: Il a oublié la moitié de la phrase : « hors intérêts ».
- Oui, si l’on ferme les yeux :: Ada ne ferme jamais les yeux.
--- correction
1. **Contrainte budgétaire** de l’État, en monnaie courante puis en part du PIB.
2. Tout le déficit est emprunté ; aucun autre ajustement du stock de dette.
3. \[ B_t - B_{t-1} = \underbrace{i^b_tB_{t-1} - SP_t}_{\text{déficit total}} \qquad SP_t = T_t - G_t \qquad b_t = \frac{B_t}{P_tY_t} \]
4. \(SP = 190 - 200\) ; intérêts \(0{,}04 \times 800\) ; \(32 - (-10)\) ; \(800 + 42\).
5. - Solde primaire : **{{ECO.dette.soldePrimaire(190,200)|0}}**. Intérêts : **32**.
- Déficit total : **{{ECO.dette.deficit(800,.04,-10)|0}}**. Dette finale : **{{ECO.dette.stock(800,.04,-10)|0}}** millions.
- Ratio de départ : **80 %** du PIB.
6. Deux moteurs font grossir une dette : ce que l’on décide aujourd’hui (le solde primaire) et ce que l’on a décidé hier (les intérêts). Un gouvernement qui arrive hérite toujours du second.
7. - Oublier les intérêts, ou les compter deux fois.
- Se tromper de signe avec un solde primaire négatif.
- Confondre **dette** (stock) et **déficit** (flux).
--- scene lieu=agence ada=poste fabien=x2 sora=-1.8,2.2 mus=analyse
fabien {worried} [front]: Le déficit est de quarante-deux. Et moi, je n’en ai décidé que **dix** !
ada {serious} [-]: Oui. Les trente-deux autres, ce sont les intérêts. Mais c’est à vous qu’on va les reprocher.
~ 0.6
sora {serious} [montre]: Et vous affichez tout ça dehors ?
@ gros ada
ada {determined} [oui]: Tout. Si on cache un chiffre, les gens en imaginent un autre. Et ils l’imaginent toujours **plus gros**.
[si choix.regle === 'independance']
+ eco port prime=0.8
ada {serious} [lettre]: J’ai aussi une bonne nouvelle. Grâce à Victor, la Banque centrale restera indépendante. Les prêteurs ont confiance, alors on emprunte un peu moins cher.
[sinon]
[si choix.regle === 'conservateur']
+ eco port prime=0.9
ada {serious} [lettre]: J’ai aussi une bonne nouvelle. Les prêteurs croient Victor sur parole. Alors ce matin, on emprunte un peu moins cher.
[sinon]
+ eco port prime=0.8
ada {serious} [lettre]: J’ai aussi une bonne nouvelle. Victor a fait adopter une règle claire et publique. Les prêteurs ont confiance, alors on emprunte un peu moins cher.
[fin]
[fin]
--- suite
+ rel ada 1
+ rel fabien 1
+ eco port b=0.81
Le grand livre est affiché sur la place. Les gens s’approchent, cherchent leur page, suivent les lignes du doigt. On crie moins.
=== mission 10.2 | La boule de neige
niveau: 1
diapos: D10 p. 3-6
fiches: 10.2 10.2.1 10.2.3
statut: conforme | approchée (forme exacte proposée en comparaison) | 1 | oui
--- aller lieu:capitainerie | Monte à la Capitainerie | Au sud de la place. Ada veut te montrer quelque chose depuis la fenêtre.
--- scene lieu=capitainerie ysolde=poste ada=x1 nils=1.6,2.4 sora=-0.4,5.4 mus=ville
*! sora va -1.4,1
ysolde {happy} [invite] >sora: Bienvenue à bord ! Enfin, c’est un immeuble. Mais j’aime bien dire ça.
nils {happy} [appelle] >tous: Regardez, ma corde fait une boule ! Plus elle roule, plus elle ramasse de corde. Et plus elle est grosse, plus elle en ramasse !
~ 0.6
ada {serious} [-] >tous: C’est exactement ce qui se passe avec ma dette.
@ gros sora
sora {serious} [pense]: Plus elle est grosse, plus il y a d’intérêts à payer. Et plus elle grossit.
ysolde {serious} [montre_cote]: Mais regardez dehors : le port grandit, lui aussi. Une dette de 800, c’est énorme pour un petit port. Pour un grand port, c’est beaucoup moins grave.
@ duo ada sora
ada {serious} [precise] >tous: C’est une course. Le **taux d’intérêt** fait grossir la dette. La **croissance** fait grandir le pays. Il faut savoir lequel des deux va le plus vite.
--- donnees fictives, avec un repère historique | La course
Dette héritée | \(b_{t-1}\) | 80 % du PIB
Taux apparent | \(i^b\) | 4 %
Croissance **nominale** (réelle + inflation) | \(g^n\) | 2 %
Solde primaire | \(sp\) | −1 % du PIB
Repère : France, 2025 | hausse du ratio, en points | boule de neige +0,10 ; déficit primaire +2,87 ; autres +0,08
! \(b_t = \dfrac{1+i^b}{1+g^n}\,b_{t-1} - sp \approx (1 + i^b - g^n)\,b_{t-1} - sp\) quand les taux sont petits.
> La **tension** : \(\tau = i^b - g^n\). Positive, la dette grossit plus vite que le quai.
exact: i=4 g=2
--- objectif
Mesurer la **tension** sur la dette, séparer l’effet boule de neige du déficit de l’année, et comparer l’approximation du cours avec la formule exacte.
--- travail
? num calcul | Quelle est la **tension** \(\tau = i^b - g^n\) ?
rappel: \(i^b = 4\,\%\) : le taux apparent | \(g^n = 2\,\%\) : la croissance nominale
rep: ECO.dette.tension(4, 2)
unite: %
dec: 2
tol: 0.005
piege: 1.96 :: C’est la formule **exacte** : \(1{,}04/1{,}02 - 1\). Bravo pour la précision ! La réponse notée est celle du cours : 4 − 2.
piege: 6 :: On fait la **différence** : l’un pousse, l’autre retient.
sol: \(4 - 2 = 2\,\%\). Le taux court plus vite que la croissance.
? num calcul | De combien de **points de PIB** l’effet boule de neige fait-il monter la dette ? (\(\tau \times b_{t-1}\))
rappel: \(\tau = 2\,\%\), soit 0,02 (question 1) | \(b_{t-1} = 80\,\%\) du PIB : la dette héritée
rep: ECO.dette.boule(80, 0.02)
unite: points
dec: 2
tol: 0.005
piege: 1.57 :: C’est le résultat de la formule **exacte**. La réponse notée est celle du cours : 1,60.
piege: 160 :: \(0{,}02 \times 80\), pas \(2 \times 80\).
sol: \(0{,}02 \times 80 = 1{,}60\) point. Sans rien décider, sans rien dépenser.
? num calcul | En ajoutant le déficit primaire de 1 %, de combien de points le ratio monte-t-il en **tout** ?
rappel: Effet boule de neige : +1,60 point (question 2) | \(sp = -1\,\%\) : c’est un déficit, il s’ajoute
rep: ECO.dette.boule(80, 0.02) + 1
unite: points
dec: 2
tol: 0.005
piege: 2.57 :: Encore la formule exacte ! Le cours arrondit à 2,60.
piege: 0.6 :: \(-sp = -(-1) = +1\) : un déficit s’**ajoute**.
sol: \(1{,}60 + 1 = 2{,}60\) points. La dette passe de 80 à 82,6 % du PIB.
? qcm meca | Quels sont les **deux moteurs** de cette hausse ?
rappel: Boule de neige : +1,60 point (question 2) | Déficit primaire : +1 point (question 3)
+ L’écart entre taux et croissance, appliqué à la dette passée ; et le déficit primaire de l’année :: Hier et aujourd’hui. Deux moteurs, deux remèdes différents.
- Les impôts et les dépenses, uniquement :: Tu oublies le robinet qui coule tout seul.
- L’inflation et le chômage :: Ils jouent **à l’intérieur** de \(g^n\) et de \(sp\).
? num modele | En termes **réels** : \(i^b = 4\,\%\), inflation 1,5 %, croissance réelle 0,5 %. Calcule \(\tau = r^b - \gamma^y\).
rappel: Taux réel : \(r^b = i^b - \text{inflation}\) | \(\gamma^y\) : la croissance réelle
rep: (4 - 1.5) - 0.5
unite: %
dec: 1
piege: 3.5 :: Tu as oublié de retirer l’inflation du taux.
piege: 2.5 :: 2,5, c’est le taux réel \(r^b\). Il reste à retirer la croissance réelle.
sol: \(r^b = 4 - 1{,}5 = 2{,}5\), et \(2{,}5 - 0{,}5 = 2\,\%\). Le même résultat : l’inflation est des **deux** côtés, elle s’annule.
? num calcul | En France, en 2025 : boule de neige +0,10, déficit primaire +2,87, autres ajustements +0,08. De combien de points le ratio a-t-il monté ?
rep: 0.10 + 2.87 + 0.08
unite: points
dec: 2
sol: \(3{,}05\) points. Cette année-là, c’est surtout le déficit **primaire** qui pousse : le taux (1,99 %) et la croissance (1,90 %) couraient presque à la même vitesse.
? qcm interp | Bascule l’interrupteur « Formule exacte » dans les données. Que penser de l’approximation du cours ?
+ Elle est très bonne pour de petits taux : 2,60 contre 2,57 points. Mais il faut savoir que c’en est une :: Exactement. Un raccourci honnête, c’est un raccourci qui porte son nom.
- Elle est fausse, il ne faut jamais l’utiliser :: Trois centièmes de point d’écart ! Les données elles-mêmes sont moins précises que cela.
- Elle est exacte, quels que soient les taux :: Avec un taux de 40 % et une croissance de 20 %, l’écart deviendrait énorme.
--- correction
1. **Dynamique du ratio dette/PIB** : effet boule de neige et solde primaire.
2. \(\dfrac{1}{1+x} \approx 1 - x\) pour de petits taux. Le PIB nominal croît de \(g^n\), croissance réelle **et** inflation.
3. \[ \Delta b_t = \underbrace{(i^b_t - g^n_t)}_{\tau_t}\,b_{t-1} - sp_t = (r^b_t - \gamma^y_t)\,b_{t-1} - sp_t \]
4. \((0{,}04 - 0{,}02) \times 80 - (-1)\).
5. | | Approximation du cours | Formule exacte |
| :--- | :---: | :---: |
| Tension \(\tau\) | **2 %** | {{ECO.dette.tensionExacte(.04,.02)*100|2}} % |
| Boule de neige | **+1,60 point** | +{{80*ECO.dette.tensionExacte(.04,.02)|2}} point |
| Hausse du ratio | **+2,60 points** | +{{(ECO.dette.suivantExact(.8,.04,.02,-.01)-.8)*100|2}} points |
France 2025 : \(0{,}10 + 2{,}87 + 0{,}08 =\) **3,05 points**.
6. La dette de demain dépend d’une **course** entre le taux d’intérêt et la croissance. Quand le taux gagne, la dette grossit même si l’on ne dépense pas un sou de plus. Et plus elle est grosse, plus elle grossit.
7. - Prendre la croissance **réelle** au lieu de la croissance nominale face à un taux nominal.
- Retirer le déficit au lieu de l’ajouter.
- Écrire \(\gamma^y = g^n - \pi\) comme une égalité exacte : c’est aussi une approximation.
--- scene lieu=capitainerie ysolde=poste ada=x1 nils=1.6,2.4 sora=-1.4,1 mus=atelier
nils {worried} [montre] >tous: Et si on coupe la corde ? On arrête de rembourser, et c’est fini !
ysolde {smirk} [non]: Alors plus personne ne voudra nous prêter. Un port voisin a essayé. Aujourd’hui, il n’y a plus que des **crabes**.
~ 0.7
@ gros nils
nils {serious} [pense] >tous: Alors il faut que le port grandisse plus vite que la dette !
ada {surprised} [-]: Très bien ! Tu as quel âge ?
nils {happy} [compte]: Neuf ans et demi !
ada {smirk} [-]: Dans onze ans, viens me voir. J’aurai un travail pour toi.
--- suite
+ rel ada 1
+ rel ysolde 1
+ eco port b=0.826
De 80 à 82,6 %, en un an. Un point vient d’aujourd’hui. Un point six vient d’hier.
=== mission 10.3 | Tenir le ratio
niveau: 1
diapos: D10 p. 5
fiches: 10.2.2
statut: conforme | approchée (forme exacte proposée en comparaison) | 1 | oui
--- aller lieu:agence | Retrouve Ada et Fabien à l’Agence | Fabien a commandé des sandwichs. Beaucoup de sandwichs.
--- scene lieu=agence ada=poste fabien=x2 ottilie=-2.4,2.6 sora=-0.6,5.2 mus=debat
*! sora va 0.4,3
ottilie {serious} [lettre]: J’ai prêté de l’argent à l’État, madame, le jour de mon mariage. Chaque année, il me verse des intérêts, et c’est avec ça que je vis. Est-ce que je serai payée ?
ada {tender} [-]: Oui, madame Ottilie. Le 2 juin, à neuf heures. Comme tous les ans.
fabien {worried} [mange]: Et si la dette continue de monter ?
~ 0.8
@ gros ottilie
ottilie {serious} [-]: Jeune homme, je ne vous demande pas de tout rembourser demain. Je vous demande seulement que ça **reste sous contrôle**.
~ 0.6
@ duo ada sora
sora {surprised} [pense] >tous: Donc la dette n’a pas besoin de disparaître. Il faut juste qu’elle ne grossisse pas plus vite que le pays.
ada {smirk} [oui]: Exactement. Et on peut calculer l’effort nécessaire pour y arriver.
--- donnees fictives | Faire tenir la dette
Dette héritée | \(b_{t-1}\) | 80 % du PIB
Taux apparent | \(i^b\) | 4 %
Croissance nominale | \(g^n\) | 2 %
Solde primaire actuel | \(sp\) | −1 % du PIB
! On cherche le solde primaire \(sp^{stab}\) pour lequel \(\Delta b = 0\).
> Tenir le ratio, ce n’est pas rembourser : c’est empêcher la dette de grandir **plus vite que l’économie**.
exact: i=4 g=2
--- objectif
Calculer le solde primaire qui **stabilise** la dette, mesurer l’effort à faire, et trouver les autres façons d’y arriver.
--- travail
? trou modele | Quand la dette ne bouge plus, \(\Delta b = 0\). Complète.
formule: 0 = [\tau] \times [b_{t-1}] - [sp^{stab}]
jetons: \tau ; b_{t-1} ; sp^{stab} ; G ; \pi^a
indice: la boule de neige doit être exactement compensée.
sol: Donc \(sp^{stab} = \tau\,b_{t-1}\).
? num calcul | Quel solde primaire stabilise la dette ?
rappel: \(sp^{stab} = \tau\,b_{t-1}\) (question 1) | \(\tau = i^b - g^n = 4 - 2 = 2\,\%\) | \(b_{t-1} = 80\,\%\) du PIB
rep: ECO.dette.stabilisant(80, 0.02)
unite: % du PIB
dec: 2
tol: 0.005
piege: 1.57 :: C’est le résultat **exact**. La réponse notée est celle du cours : 1,60.
piege: 2.6 :: 2,60, c’est la hausse du ratio **sans** effort.
piege: -1.6 :: Avec \(\tau > 0\), il faut un **excédent**.
sol: \(0{,}02 \times 80 = +1{,}60\,\%\) du PIB : il faut un **excédent**.
? num calcul | Aujourd’hui, le solde primaire est de −1 %. Quel **effort** faut-il faire, en points de PIB ?
rappel: Le solde primaire qui stabilise la dette : +1,60 % du PIB (question 2)
rep: ECO.dette.stabilisant(80, 0.02) - (-1)
unite: points
dec: 2
tol: 0.01
piege: 0.6 :: On part de **moins** 1 : il faut d’abord remonter à zéro.
sol: \(1{,}60 - (-1) = 2{,}60\) points de PIB. C’est énorme : des écoles, des routes, des impôts. Voilà pourquoi ce débat est difficile.
? curseur meca | Règle le solde primaire jusqu’à ce que la dette reste **plate** à 80 %.
rappel: \(\tau = 2\,\%\) ; dette : 80 % du PIB | Le solde qui stabilise : +1,60 % (question 2)
plot: dette b0=80 tau=2 n=30
param: sp | -2 | 3 | 0.1 | -1 | Solde primaire | % du PIB
but: Math.abs(sp - 1.6) < 0.06
repere: sp=1.6
sol: À +1,6 %, la courbe est horizontale. Un peu moins, elle s’envole. Un peu plus, elle descend.
? num calcul | Changement de vent : \(i^b = 1\,\%\) et \(g^n = 2\,\%\). Avec la même dette, quel solde primaire la stabilise ?
rappel: \(sp^{stab} = \tau\,b_{t-1}\), avec \(\tau = i^b - g^n\) | Dette : 80 % du PIB
rep: ECO.dette.stabilisant(80, -0.01)
unite: % du PIB
dec: 1
piege: 0.8 :: La tension est maintenant **négative** : \(1 - 2 = -1\).
sol: \(-0{,}01 \times 80 = -0{,}8\,\%\). Un petit **déficit** primaire suffit. Quand la croissance court plus vite, le quai porte la dette tout seul.
? qcm interp | Fabien n’aime pas couper dans les écoles. Que peut-il faire **d’autre** pour stabiliser la dette ?
rappel: \(sp^{stab} = (i^b - g^n)\,b_{t-1}\)
+ Agir sur la course : plus de croissance durable, ou un taux plus bas grâce à la confiance :: Oui. Capital, idées, éducation (Forgédon, Idéon), et crédibilité (Aetheris). Tout le voyage est dans cette petite lettre, \(\tau\).
- Rien : seule la coupe dans les dépenses fonctionne :: \(sp\) est l’un des leviers. \(\tau\) en contient deux autres.
- Cacher le grand livre :: Ada vient de poser son stylo très lentement.
--- correction
1. **Solde primaire stabilisant** : celui qui rend le ratio constant.
2. Tension \(\tau\) et dette héritée données. On raisonne sur une période.
3. \[ 0 = \Delta b_t = \tau_t\,b_{t-1} - sp^{stab}_t \quad\Rightarrow\quad sp^{stab}_t = \tau_t\,b_{t-1} \]
4. \((0{,}04 - 0{,}02) \times 80\) ; \(1{,}60 - (-1)\) ; \((0{,}01 - 0{,}02) \times 80\).
5. | | Approximation du cours | Formule exacte |
| :--- | :---: | :---: |
| \(sp^{stab}\) si \(i^b = 4\,\%\) | **+1,60 %** | +{{80*ECO.dette.tensionExacte(.04,.02)|2}} % |
| Effort à fournir | **2,60 points** | {{80*ECO.dette.tensionExacte(.04,.02)+1|2}} points |
| \(sp^{stab}\) si \(i^b = 1\,\%\) | **−0,80 %** | {{80*ECO.dette.tensionExacte(.01,.02)|2}} % |
6. Si le taux dépasse la croissance, il faut un **excédent** primaire juste pour rester immobile. Si la croissance dépasse le taux, un déficit primaire est compatible avec une dette stable. En France, en 2025, l’excédent stabilisant était d’environ 0,10 % du PIB, alors que le déficit primaire était de 2,87 %.
7. - Confondre « stabiliser » et « rembourser ».
- Oublier que l’effort se mesure **à partir** du solde actuel.
- Croire que \(sp^{stab}\) est toujours positif.
--- scene lieu=agence ada=poste fabien=x2 ottilie=-2.4,2.6 sora=0.4,3 mus=confidence
fabien {sad} [soupire] >tous: Il faut trouver deux virgule six pour cent de plus. C’est autant que le budget de toutes les écoles du port !
~ 0.8
ottilie {tender} [non]: Ne touchez pas aux écoles, monsieur le ministre. Mon petit-fils y apprend à lire. Plus tard, c’est lui qui paiera les impôts.
@ gros fabien
fabien {surprised} [bouche]: C’est… c’est de l’économie, ça ?
ottilie {smirk} [-]: C’est du bon sens. Parfois, c’est la même chose.
--- suite
+ rel ottilie 1
+ rel fabien 1
Tenir, ce n’est pas rembourser. C’est ne pas laisser la dette courir plus vite que ceux qui la portent.
=== mission 10.4 | Deux ports, deux pentes
niveau: 1
diapos: D10 p. 7-8
fiches: 10.3 10.3.1 10.3.2
statut: conforme | exacte (à \(\tau\) constant) | 1 | oui
--- aller lieu:garage | Rejoins Nils et Ysolde au Garage des Docks | Il y a des billes partout. Regarde où tu mets les pieds.
--- scene lieu=garage nils=0.6,-0.4 ysolde=x1 matthias=poste sora=0,5 mus=atelier
* nils devant gueridon
*! sora va -1.4,1.2
* nils absorbe
* nils remarque 0.75
nils {happy} [montre]: Regarde ! Ça, c’est un **bol**. Je pose une bille au bord… Elle descend, elle remonte, et elle finit **toujours** au milieu !
matthias {smirk} [croise]: Maintenant, retourne le bol.
* nils absorbe
nils {happy} [depose]: Je pose la bille tout en haut. Elle tient ! … Mais si je souffle un peu…
# son chute
~ 0.7
* nils remarque
nils {surprised} [cherche]: Oh ! Elle est partie sous la voiture.
@ gros ysolde
ysolde {serious} [explique] >sora: On avait deux ports, avant : Port-Vieux et Port-Neuf. Ils avaient la même dette. Port-Vieux est toujours là. Mais de Port-Neuf, il ne reste que le phare.
sora {serious} [medaillon_]: L’un était comme la bille au fond du bol : **stable**. L’autre était comme la bille en haut du bol : au moindre choc, tout tombe.
--- donnees fictives | Deux ports, la même cible
**Port-Vieux** | \(\tau = -2\,\%\) | \(sp = -1\,\%\) du PIB, tous les ans
**Port-Neuf** | \(\tau = +2\,\%\) | \(sp = +1\,\%\) du PIB, tous les ans
! \(b_t = (1 + \tau)\,b_{t-1} - sp\), avec \(\tau\) et \(sp\) **constants**.
> Ratio stationnaire : celui qui se reproduit tout seul, \(b^* = \dfrac{sp}{\tau}\).
> La **pente** \(1 + \tau\) décide de tout. Plus petite que 1 : on est dans le bol. Plus grande que 1 : on est sur le bol.
--- objectif
Trouver la cible de chaque port, puis prédire où va la dette quand elle s’en écarte un peu.
--- travail
? num calcul | **Port-Vieux** : calcule la cible \(b^* = sp/\tau\).
rappel: \(sp = -1\,\%\) du PIB : un petit déficit | \(\tau = -2\,\%\), soit −0,02
rep: ECO.dette.cible(-1, -0.02)
unite: % du PIB
dec: 0
piege: -50 :: Moins divisé par moins fait **plus**.
sol: \((-1) \div (-0{,}02) = 50\,\%\) du PIB.
? num calcul | **Port-Neuf** : calcule la cible.
rappel: \(b^* = sp/\tau\) | \(sp = +1\,\%\) du PIB ; \(\tau = +2\,\%\), soit 0,02
rep: ECO.dette.cible(1, 0.02)
unite: % du PIB
dec: 0
sol: \(1 \div 0{,}02 = 50\,\%\). La **même** cible. Et pourtant…
? num calcul | Port-Neuf commence à **60 %**. Où est-il l’année suivante ? (\(1{,}02 \times 60 - 1\))
rappel: \(b_t = (1 + \tau)\,b_{t-1} - sp\) | Port-Neuf : \(\tau = +2\,\%\), \(sp = +1\,\%\), cible 50 % (question 2)
rep: ECO.dette.suivant(60, 0.02, 1)
unite: % du PIB
dec: 1
tol: 0.04
piege: 59 :: Tu as oublié la boule de neige.
sol: \(61{,}2 - 1 = 60{,}2\,\%\). Il s’**éloigne**. Doucement. Puis de plus en plus vite.
? num calcul | Et s’il commence à **40 %** ?
rappel: \(b_t = (1 + \tau)\,b_{t-1} - sp\) | Port-Neuf : \(\tau = +2\,\%\), \(sp = +1\,\%\), cible 50 %
rep: ECO.dette.suivant(40, 0.02, 1)
unite: % du PIB
dec: 1
tol: 0.04
piege: 40.2 :: En dessous de la cible, l’excédent est plus fort que la boule de neige : \(40{,}8 - 1\).
sol: \(40{,}8 - 1 = 39{,}8\,\%\). Il s’éloigne aussi, mais vers le bas. Le sommet du bol pousse des **deux** côtés.
? qcm meca | Port-Vieux part de **90 %**, avec un déficit primaire tous les ans. Où va sa dette ?
rappel: Port-Vieux : \(\tau = -2\,\%\), \(sp = -1\,\%\) | Sa cible : 50 % du PIB (question 1)
plot: pentes tau=-2 sp=-1 b=90
+ Elle redescend vers 50 %, et s’y arrête @ tau=-2 sp=-1 b=55 :: Oui ! Pente de 0,98 : chaque année, un petit morceau de l’écart disparaît. Un déficit primaire permanent peut être **soutenable**, si la croissance court plus vite que le taux.
- Elle explose, puisqu’il y a un déficit @ tau=2 sp=-1 b=90 :: Ce serait vrai avec \(\tau > 0\).
- Elle reste à 90 % @ tau=-2 sp=-1 b=90 :: Il faudrait que 90 soit la cible.
? tri modele | Bol ou bol retourné ?
cat: s=🥣 Stable (pente < 1) | i=⛰️ Instable (pente > 1)
o s | Le taux est de 1 %, la croissance de 3 % :: \(\tau = -2\,\%\), pente de 0,98.
o i | Le taux est de 5 %, la croissance de 2 % :: \(\tau = +3\,\%\), pente de 1,03.
o s | Une petite erreur se corrige toute seule :: La bille revient au milieu.
o i | Une petite erreur grandit chaque année :: La bille part sous la voiture.
? qcm interp | Cas limite : le taux est **égal** à la croissance (\(\tau = 0\)). Que fait la dette ?
+ Elle varie de \(-sp\) chaque année : seul le budget compte :: Plus de boule de neige. Avec 1 % de déficit, elle monte de 1 point par an, tout droit.
- Elle ne bouge jamais :: Seulement si le solde primaire est nul.
- Elle explose :: Il faut une pente **supérieure** à 1 pour cela.
--- correction
1. **Soutenabilité** : étude de la droite \(b_t = (1+\tau)b_{t-1} - sp\) et de son point fixe.
2. Tension \(\tau\) et solde primaire \(sp\) constants.
3. \[ b_t = (1+\tau)\,b_{t-1} - sp \qquad b^* = \frac{sp}{\tau} \qquad b_t - b^* = (1+\tau)\,(b_{t-1} - b^*) \]
4. \((-1)/(-0{,}02)\) ; \(1/0{,}02\) ; \(1{,}02 \times 60 - 1\) ; \(1{,}02 \times 40 - 1\).
5. - Port-Vieux : \(b^* =\) **{{ECO.dette.cible(-1,-.02)|0}} %**, pente 0,98 : **stable**.
- Port-Neuf : \(b^* =\) **{{ECO.dette.cible(1,.02)|0}} %**, pente 1,02 : **instable**. 60 devient **{{ECO.dette.suivant(60,.02,1)|1}}**, 40 devient **{{ECO.dette.suivant(40,.02,1)|1}}**.
6. Même cible, destin opposé. Quand \(i^b < g^n\), la dette se range toute seule, même avec un déficit primaire. Quand \(i^b > g^n\), même un excédent ne suffit pas s’il est **fixe** : il faut réagir quand on s’écarte. C’est le rôle d’une **règle**.
7. - Croire que « déficit » veut toujours dire « explosion ».
- Croire qu’atteindre \(b^*\) suffit : quand la pente dépasse 1, on n’y **reste** pas.
- Oublier que \(\tau\) peut changer de signe, sans prévenir.
--- scene lieu=garage nils=0.6,-0.4 ysolde=x1 matthias=poste sora=-1.4,1.2 mus=mystere
ysolde {serious} [regarde_montre] >tous: Port-Neuf a tenu pendant onze ans, et tout le monde l’admirait. Et puis les taux d’intérêt ont un peu monté. Un tout petit peu. Et tout s’est écroulé.
~ 0.8
matthias {worried} [montre_cote]: Capitaine… Un bateau blanc entre dans le port. Il n’a pas prévenu.
# son corne
~ 1
@ gros ysolde
ysolde {worried} [cherche] >tous: Il y a un signe sur la voile. Un rond.
sora {serious} [-]: Et il n’est pas fermé. C’est le Cercle Zéro.
--- suite
+ rel ysolde 1
+ rel nils 1
+ rel matthias 1
Le bateau blanc s’est rangé au bout du quai. Personne n’en est descendu. Sur toute la coque, une seule phrase : **« Zéro dette. Zéro peur. »**
=== mission 10.5 | L’échéancier
niveau: 1
diapos: D10 p. 9-10
fiches: 10.3.3 10.3.4
statut: conforme | exacte | 1 | oui
--- aller lieu:halle | Entre dans la Halle des créances | À l’est de la place. Baisse la tête, il y a des fils partout.
--- scene lieu=halle ada=-1.1,-7.4 fabien=1.5,-7.4 juno=-3.6,-1.8 sora=0.6,6.4 mus=souvenir
@ large
* juno tient note
* juno absorbe bas
~ 1.4
*! sora va 0.4,-1.8 lent
* juno remarque 0.75
sora {surprised} [montre_haut]: Tous ces papiers suspendus… On dirait une forêt !
juno {serious} [-]: Chaque feuille est une dette, avec sa date de remboursement. Ne touchez pas à celles de 2041, l’encre n’est pas encore sèche.
*! juno va -1.6,-3.6
ada {serious} [livre] >tous: Voilà le problème. Les vieux emprunts, au fond, coûtent **deux** pour cent. Mais chaque année, une partie arrive à sa fin, et il faut emprunter à nouveau.
fabien {worried} [cherche]: Et les nouveaux emprunts coûtent… quatre pour cent ?
@ gros ada
ada {serious} [oui] >tous: Oui, quatre. Le taux du **marché** a doublé. Mais en moyenne, on paie encore presque deux, parce qu’on a surtout de vieux emprunts. Alors tout le monde croit que tout va bien.
sora {worried} [pense]: Tout va bien… **pour l’instant**.
--- donnees fictives, avec un repère historique | La forêt des échéances
Dette | \(b\) | 90 % du PIB
Ancien taux, sur les vieux titres | | 2 %
Taux du marché, sur les nouveaux | | 4 %
Part renouvelée chaque année | | un cinquième (20 %)
Croissance nominale | \(g^n\) | 2 %
Quand tout sera renouvelé | \(\tau = 4 - 2\) | +2 %
Repère : France, 2025 | taux à dix ans 3,35 % | taux apparent 1,99 %
! Le **taux apparent** est une moyenne : tous les titres, vieux et neufs.
> Une hausse de \(sp\) fait **descendre** la droite \(b_t = (1+\tau)b_{t-1} - sp\), sans changer sa pente.
--- objectif
Comprendre pourquoi la facture arrive **en retard**, la calculer, et trouver l’excédent qui arrêterait la dette.
--- travail
? tri modele | Taux de **marché** ou taux **apparent** ?
cat: m=📈 Taux de marché | a=🧮 Taux apparent
o m | Celui que demandent aujourd’hui ceux qui prêtent :: Il peut doubler en un mois.
o a | Les intérêts payés, divisés par toute la dette héritée :: Il bouge lentement : c’est une moyenne.
o m | Celui qui réagit à une rumeur :: Les marchés sont nerveux.
o a | Celui qui entre dans \(\tau\), dans l’équation de la dette :: C’est bien le coût **moyen** \(i^b\) qui compte.
? num calcul | **Dans un an**, un cinquième de la dette aura été renouvelé à 4 %, le reste est toujours à 2 %. Quel est le taux apparent ?
rappel: 2 % : le taux des vieux titres ; 4 % : celui des nouveaux | Un cinquième = 20 % ; il reste 80 % de vieux titres
rep: 0.8 * 2 + 0.2 * 4
unite: %
dec: 1
piege: 3 :: Ce serait la moyenne simple. Mais il n’y a qu’un cinquième de titres neufs.
piege: 4 :: 4 %, c’est le taux du **marché**. On n’y est pas encore.
sol: \(0{,}8 \times 2 + 0{,}2 \times 4 = 2{,}4\,\%\).
? num calcul | Et **dans deux ans** (deux cinquièmes renouvelés) ?
rappel: 2 % : le taux des vieux titres ; 4 % : celui des nouveaux | Après un an : \(0{,}8 \times 2 + 0{,}2 \times 4 = 2{,}4\,\%\) (question 2)
rep: 0.6 * 2 + 0.4 * 4
unite: %
dec: 1
sol: \(1{,}2 + 1{,}6 = 2{,}8\,\%\). Un peu chaque année. Dans cinq ans, 4 %. Personne n’aura rien décidé.
? num calcul | Quand tout sera renouvelé, \(\tau = +2\,\%\) et la dette vaut 90 % du PIB. Quel excédent primaire la stabilise ? (\(sp_1 = \tau\,b_1\))
rappel: \(\tau = 4 - 2\) : le taux du marché moins la croissance nominale
rep: ECO.dette.stabilisant(90, 0.02)
unite: % du PIB
dec: 1
piege: 1.6 :: 1,6, c’était pour une dette de 80 %. Elle a grandi.
sol: \(0{,}02 \times 90 = 1{,}8\,\%\) du PIB.
? num calcul | Si l’on avait agi quand la dette était à **80 %**, il aurait suffi de 1,6 %. Quel est le prix de l’attente, en points de PIB **par an** ?
rappel: Avec une dette de 90 %, il faut 1,8 % du PIB (question 4) | 1,6 % : \(0{,}02 \times 80\)
rep: 1.8 - 1.6
unite: point
dec: 1
sol: 0,2 point de PIB, chaque année, pour toujours. L’effort grandit avec la dette qu’on a laissé filer.
? qcm meca | On augmente l’excédent primaire. Que fait la droite \(b_t = (1+\tau)b_{t-1} - sp\) ?
plot: pentes tau=2 sp=1 b=90
+ Elle descend, sans changer de pente : elle coupe la diagonale plus loin @ tau=2 sp=1.8 b=90 :: Oui. On déplace le sommet du bol **sous** la bille. Elle tient… à condition de ne plus bouger.
- Elle devient moins raide @ tau=1 sp=1 b=90 :: Pour changer la pente, il faut changer \(\tau\)… ou se donner une règle.
- Elle monte @ tau=2 sp=0 b=90 :: Ce serait un excédent plus **petit**.
? qcm interp | En France, en 2025, le taux à dix ans était de 3,35 %, et le taux apparent de 1,99 %. Que faut-il en comprendre ?
+ La hausse des taux n’est pas encore dans la facture : elle y entrera peu à peu, à chaque renouvellement :: « La facture n’a pas encore monté. Elle est en route. »
- Les marchés se trompent :: Ils fixent le prix des **nouveaux** titres. Ce prix deviendra celui de tous.
- Il n’y a aucun lien entre les deux :: Le premier devient le second, avec quelques années de retard.
--- correction
1. **Du taux de marché au coût de la dette** : refinancement, puis stabilisation par une hausse de l’excédent primaire.
2. Un cinquième de la dette renouvelé chaque année. Taux de marché constant à 4 %. À terme, \(\tau = +2\,\%\).
3. \[ i^b = \text{moyenne des taux, pondérée par les montants} \qquad sp_1 = \tau\,b_1 \]
4. \(0{,}8 \times 2 + 0{,}2 \times 4\) ; \(0{,}6 \times 2 + 0{,}4 \times 4\) ; \(0{,}02 \times 90\).
5. - Taux apparent : **2,4 %** dans un an, **2,8 %** dans deux ans, 4 % dans cinq ans.
- Excédent stabilisant : **{{ECO.dette.stabilisant(90,.02)|1}} %** du PIB, contre 1,6 % si l’on avait agi à 80 %.
6. Une dette longue protège : les taux peuvent monter sans qu’on le sente tout de suite. Mais ce temps gagné n’est utile que si l’on s’en **sert**. Et stabiliser au sommet du bol reste fragile : le moindre écart s’amplifie. Il faut une règle qui **réagit**.
7. - Prendre le taux de marché pour le coût de la dette.
- Faire une moyenne simple entre 2 et 4.
- Croire que « ça n’a pas encore coûté » veut dire « ça ne coûtera pas ».
--- scene lieu=halle ada=-1.1,-7.4 fabien=1.5,-7.4 juno=-1.6,-3.6 elena=0.9,6.8 cache=elena sora=0.4,-1.8 mus=tension
ada {tired} [-] >tous: Dans cinq ans, tous nos emprunts coûteront quatre pour cent. Il faut s’y préparer dès maintenant.
# son door
*! elena entre 0.9,3.6
@ large
~ 1.2
elena {serious} [dossier] >tous: Il existe une autre solution.
* fabien surprise
@ gros sora
* sora humeur surprised
~ 1
@ moyen elena
elena {serious} [explique] >tous: Le Cercle garantit toutes les dettes des dix régions. Dès demain, vous empruntez à **deux** pour cent. Pour toujours. Plus personne n’aura rien à craindre.
~ 0.6
fabien {surprised} [bouche]: À deux pour cent ? Mais alors, il n’y a plus **aucun effort** à faire !
elena {tender} [oui]: Vous avez bien travaillé, monsieur le ministre.
@ duo elena sora
sora {serious} [croise]: Et en échange ?
~ 0.8
elena {serious} [lettre]: Une seule condition. C’est le Centre qui décide des budgets.
+ indice contratzero
@ gros ada
ada {serious} [-] >fabien: « Décide », pas « conseille ». J’ai lu les petites lignes. Vous n’auriez plus votre mot à dire.
@ duo elena sora
~ 1
elena {tender} [-] >sora: Je suis sur le quai jusqu’à ce soir, {nom}. Si tu veux… qu’on parle. Et pas de la dette.
* elena sort
~ 2
--- suite
+ rel ada 1
+ rel juno 1
+ eco port b=0.9 ib=0.024
Ta mère est au bout du quai, seule, face à la mer. Rien ne t’oblige à y aller. **Tu peux.**
=== mission 10.6 | La règle de Fabien
niveau: 1
diapos: D10 p. 11-13
fiches: 10.4 10.4.1 10.4.2 10.4.3
statut: conforme | exacte (convergence si \(\tau < \phi\)) | 1 | oui
--- aller lieu:cafe | Retrouve Fabien à « La Bonne Échéance » | Il écrit sur la nappe. Encore une nappe.
--- scene lieu=cafe fabien=siege5 salim=siege6 carmen=x1 sora=0,4.4 mus=cafe
*! sora va -2.7,1.4
sora {surprised} [bouche]: **Salim** !
salim {happy} [serre_main]: J’ai pris ma journée. Le ministre voulait l’avis de quelqu’un qui a **perdu** son travail pendant la crise.
fabien {happy} [ecrit] >sora: J’ai écrit une règle très stricte. Si la dette est trop haute, on réduit les dépenses **tout de suite**, et **très fort**. Les prêteurs vont adorer !
~ 0.7
@ gros salim
salim {serious} [pense]: Et si vous aviez eu cette règle l’année où mon usine a fermé ?
fabien {worried} [nuque]: Eh bien… il y a moins d’impôts qui rentrent, et plus de chômeurs à aider. Donc la dette monte. Donc ma règle dit de…
~ 1
@ duo fabien salim
fabien {sad} [visage]: … de couper les aides aux chômeurs.
salim {serious} [oui]: Pile au moment où j’en avais le plus besoin. Et quatre mille cinq cents personnes avec moi.
~ 0.8
sora {serious} [explique] >tous: Il faut une règle qui ramène la dette au bon niveau. Mais elle doit faire la différence entre une **mauvaise habitude** et une **crise**.
--- donnees fictives | La nappe de Fabien
Cible de dette | \(b^*\) | 60 % du PIB
Dette de départ | \(b_{t-1}\) | 70 % : un écart de **10 points**
Tension | \(\tau\) | 2,5 % : la pente vaut \(1{,}025\)
Vitesse de la règle | \(\phi\) | 7,5 %
! La règle : \(sp_t = sp^* + \phi\,(b_{t-1} - b^*)\), avec \(sp^* = \tau b^*\).
! En la remplaçant dans l’équation de la dette : \(b_t - b^* = (1 + \tau - \phi)\,(b_{t-1} - b^*)\).
> \(\phi\), c’est la force du frein. Trop faible, on ne s’arrête pas. Trop forte, on fait un tête-à-queue dans la tempête.
> **Stabilisateurs automatiques** : en récession, les impôts baissent et les indemnités montent **tout seuls**. Le déficit se creuse, et cela amortit le choc.
plot: regle phi=0 tau=2.5 b0=70
--- objectif
Régler la vitesse du frein, calculer l’effort qu’il demande, et comprendre pourquoi une règle trop serrée peut faire du mal au pire moment.
--- travail
? curseur meca | Augmente la vitesse \(\phi\) jusqu’à ce que la dette **revienne** vers 60 %. À partir de quand ?
plot: regle tau=2.5 b0=70
param: phi | 0 | 15 | 0.5 | 0 | Vitesse de la règle φ | %
but: phi > 2.5
repere: phi=7.5
sol: Dès que \(\phi > \tau\), c’est-à-dire au-dessus de 2,5 %. La règle a **retourné le bol** dans le bon sens.
? num calcul | Avec \(\phi = 7{,}5\,\%\), quelle est la nouvelle **pente**, \(1 + \tau - \phi\) ?
rappel: \(\tau = 2{,}5\,\%\), soit 0,025 : la tension | \(\phi = 0{,}075\) : la vitesse de la règle
rep: 1 + 0.025 - 0.075
dec: 2
tol: 0.004
piege: 1.1 :: La règle **réduit** la pente : on retire \(\phi\).
piege: 0.925 :: Tu as oublié la tension \(\tau\).
sol: \(1{,}025 - 0{,}075 = 0{,}95\). Plus petite que 1 : la dette converge.
? num calcul | L’écart est de 10 points. Combien vaut-il après un an ?
rappel: 10 points : la dette est à 70 %, la cible à 60 % | La pente : 0,95 (question 2) | \(b_t - b^* = (1 + \tau - \phi)\,(b_{t-1} - b^*)\)
rep: 10 * (1 + 0.025 - 0.075)
unite: points
dec: 1
piege: 0.5 :: 0,5, c’est ce qu’on a **gagné**. Il reste 9,5.
sol: \(0{,}95 \times 10 = 9{,}5\) points. Lent, mais sûr. *(C’est l’exemple chiffré du cours, D10 p. 12.)*
? num calcul | Quel excédent primaire faudra-t-il une fois **arrivé** à la cible ? (\(sp^* = \tau b^*\))
rappel: \(\tau = 2{,}5\,\%\), soit 0,025 | \(b^* = 60\,\%\) du PIB : la cible
rep: 0.025 * 60
unite: % du PIB
dec: 1
sol: \(0{,}025 \times 60 = 1{,}5\,\%\) du PIB.
? num calcul | Et cette année, avec 10 points d’écart ? (\(sp = sp^* + \phi \times 10\))
rappel: \(sp^* = 1{,}5\,\%\) du PIB (question 4) | \(\phi = 7{,}5\,\%\), soit 0,075 : la vitesse de la règle
rep: 0.025 * 60 + 0.075 * 10
unite: % du PIB
dec: 2
piege: 1.5 :: 1,5, c’est quand on est **déjà** à la cible.
piege: 0.75 :: 0,75, c’est la partie « rattrapage ». Ajoute \(sp^*\).
sol: \(1{,}5 + 0{,}75 = 2{,}25\,\%\). Plus on est loin, plus la règle demande.
? tri meca | En récession, qu’est-ce qui se fait **tout seul**, et qu’est-ce qui se **décide** ?
cat: a=⚙️ Stabilisateur automatique | d=✍️ Décision
o a | Les gens gagnent moins, donc paient moins d’impôts :: Personne n’a voté. Et cela leur laisse un peu d’air.
o a | Plus de chômeurs reçoivent des indemnités :: Elles soutiennent la demande. Demande au boulanger de Salim.
o d | L’État lance un grand chantier :: Il faut une loi, et des trimestres de délai.
o d | On baisse le taux de la TVA :: Quelqu’un a signé.
? tri modele | Quatre pays, quatre façons d’écrire une règle.
cat: z=🇪🇺 Zone euro | r=🇬🇧 Royaume-Uni | a=🇩🇪 Allemagne | s=🇨🇭 Suisse
o z | Des repères communs : 3 % du PIB pour le déficit, 60 % pour la dette :: Avec un suivi des dépenses nettes, pays par pays.
o r | Équilibrer le budget **courant** à la troisième année de prévision :: Et faire baisser les engagements nets en part du PIB.
o a | Un frein dans la constitution : 0,35 % du PIB d’emprunt structurel :: Assoupli en 2025 pour une partie de la défense et de la sécurité.
o s | Les dépenses ne dépassent pas les recettes **corrigées du cycle** :: Déficit permis en période creuse, excédent exigé en période forte.
? qcm interp | Comment garder une règle crédible **sans** étrangler Salim en pleine récession ?
+ La faire porter sur le solde primaire **corrigé du cycle** : on laisse jouer les stabilisateurs, on corrige la dérive :: Oui. Avec une difficulté honnête : il faut estimer l’écart de production, et l’on se trompe souvent. Nadia te le dira.
- Supprimer la règle dès qu’il pleut :: Alors plus personne ne croira qu’elle existe quand il fait beau.
- Serrer encore plus fort, pour montrer qu’on est sérieux :: On accentue la récession, les recettes chutent… et la dette monte.
? choix avis | Fabien te tend son crayon. Quelle règle l’aides-tu à écrire ?
* Souple : on laisse du temps au temps | choix phi=souple | rel fabien 1 :: Fabien hésite. Ada, qui vient d’entrer, dit doucement : « Alors, il faudra l’expliquer **souvent**. »
* Moyenne, et corrigée du cycle, comme en Suisse | choix phi=cycle | rel salim 1 | rel fabien 1 :: Salim plie sa serviette. « Une règle qui regarde par la fenêtre. Je signe. »
* Très stricte : la confiance d’abord | choix phi=stricte | rel ada 1 :: Salim baisse les yeux. Fabien écrit, puis s’arrête. « Je mettrai ton nom dans la marge, Salim. Pour ne pas l’oublier. »
--- correction
1. **Règle budgétaire** à vitesse d’ajustement \(\phi\).
2. Tension \(\tau\) constante, cible \(b^*\) donnée. La règle est appliquée chaque année.
3. \[ sp_t = \tau b^* + \phi\,(b_{t-1} - b^*) \quad\Rightarrow\quad b_t = (1+\tau-\phi)\,b_{t-1} - (\tau-\phi)\,b^* \qquad \text{convergence si } \tau < \phi \]
4. \(1{,}025 - 0{,}075\) ; \(0{,}95 \times 10\) ; \(0{,}025 \times 60\) ; \(1{,}5 + 0{,}075 \times 10\).
5. - Pente : **0,95**. L’écart passe de 10 à **9,5 points**.
- Excédent à la cible : **1,5 %** ; cette année : **2,25 %** du PIB.
- *(Facultatif : il faut aussi \(\phi < 2 + \tau\), ce qui est toujours vrai pour des valeurs réalistes.)*
6. Une règle change la **pente** : elle remet la bille dans le bol. Plus elle est stricte, plus elle rassure ceux qui prêtent, et plus la prime de taux baisse. Mais trop serrée, elle oblige à couper en pleine tempête. Corriger du cycle permet de garder la direction **et** l’amortisseur.
7. - Croire que \(\phi > 0\) suffit : il faut \(\phi > \tau\).
- Oublier \(sp^*\) dans l’effort demandé.
- Confondre un déficit **conjoncturel** (la tempête) et un déficit **structurel** (la dérive).
--- scene lieu=cafe fabien=siege5 salim=siege6 carmen=-3,-0.4 sora=-2.7,1.4 mus=confidence jour=19.4
carmen {smirk} [note]: Quatre cafés, deux tartes… et la nappe, avec vos calculs dessus. Je la compte aussi ?
fabien {determined} [compte]: Oui, je la paie. Et je la **garde** !
~ 0.6
* fabien debout
@ gros fabien
fabien {serious} [dossier] >sora: Ada m’attend à la Halle. Ta mère aussi, avec son contrat. Il a l’air parfait, {nom}. C’est bien ça qui m’inquiète.
~ 1
salim {tender} [main_epaule]: Ma lettre de licenciement aussi avait l’air parfaite.
~ 1
sora {serious} [medaillon_] >tous: Allons-y.
--- suite
+ rel salim 1
+ rel carmen 1
La nuit tombe sur le port. Dans la Halle, une seule lampe est allumée, au-dessus du registre.
=== mission 10.7 | Le dernier équilibre
niveau: 1
diapos: D10 p. 2-13 et synthèse des chapitres 1 à 10
fiches: 10 10.2 10.3 10.4.2 9.2.3 7.4.6 8.2.5
statut: conforme (synthèse) | exacte pour les calculs, simplifiée pour la simulation finale | 1 | oui
--- aller lieu:halle | Rejoins la Halle des créances | Il fait nuit. Tout le monde est déjà là.
--- scene lieu=halle ada=-1.1,-7.4 fabien=1.5,-7.4 elena=1.6,6 sora=0.4,4.4 jour=22 mus=silence sobre=1
@ large
* ada tient livre
* fabien compte
* elena tient lettre
~ 2.4
*! sora va 0,-3.6 lent
~ 0.8
@ gros ada
ada {serious} [-] >tous: Voilà tout ce que les régions doivent, et à quelle date.
@ duo ada fabien
fabien {worried} [-] >tous: Les vieux emprunts coûtent peu. Les nouveaux coûtent beaucoup plus.
~ 0.6
@ gros sora
sora {serious} [montre_haut] >tous: Donc la facture n’a pas encore monté. Mais elle va monter.
~ 0.8
*! elena va 1.2,-1.6 lent
@ gros elena
elena {serious} [-]: Signez, et elle ne montera jamais. Le Cercle garantit toutes les dettes. En échange, c’est lui qui décide des budgets.
@ duo fabien elena
fabien {serious} [pense] >tous: Ou alors, une règle très stricte. Les prêteurs seraient contents.
@ gros sora
sora {serious} [explique]: Oui, jusqu’à la prochaine crise. Il y aurait moins d’impôts et plus de chômeurs, et ta règle t’obligerait à couper les aides au pire moment. Demande à Salim.
~ 0.6
@ duo elena sora
elena {serious} [croise]: Et sans règle, qui te fera confiance ?
~ 2.4
@ large
* sora tient medaillon_main
~ 0.8
*! sora va 0.1,-5.55 lent
* sora geste depose
# medaillon calme
# tictac 0.14
~ 2.6
* sora lache
@ gros sora
sora {serious} [-]: Personne. Là-dessus, tu as raison.
@ gros elena
* elena humeur surprised
~ 1.4
@ duo sora elena
sora {determined} [precise]: Il faut une règle. Mais une règle que tout le monde peut lire, discuter et corriger. Pas un contrat qui décide à la place des gens.
~ 1.2
# tictac 0.06
--- donnees fictives | Port-Créance, cette nuit
Production | \(Y\) | 97, pour un niveau structurel de 100
Inflation | \(\pi\) | 3,5 % ; les gens attendaient **5 %**
Dette | \(b\) | 90 % du PIB
Taux, quand tout sera renouvelé | \(i^b\) | 4 %, dont une **prime** de risque
Croissance nominale | \(g^n\) | 2 %
Offre du Cercle | taux garanti à 2 % | contre le contrôle des budgets
! Ce que tu sais faire : Solow et Romer (croissance), IS/LM (demande), WS-PS (travail), OA/DA (inflation), dette (soutenabilité).
> Un modèle répond à **une** question. Une décision en pose dix.
--- objectif
Choisir le bon outil pour chaque question, chiffrer ce que vaut vraiment l’offre du Cercle, puis rédiger **ta** recommandation, en cinq choix cohérents.
--- travail
? tri modele | À chaque question, son modèle.
cat: s=🏗️ Solow et Romer | i=💶 IS/LM | w=🤝 WS-PS | o=⚖️ OA/DA | d=📖 Dynamique de la dette
o s | Pourquoi Port-Créance sera-t-elle plus riche, ou non, dans trente ans ? :: Capital, éducation, idées.
o i | De combien la demande monte-t-elle si la banque centrale baisse son taux ? :: Le multiplicateur, et l’éviction.
o w | Pourquoi reste-t-il du chômage, même quand tout va bien ? :: Salaire réel visé et marges.
o o | La prévision de 5 % va-t-elle se réaliser ? :: Seulement si la banque centrale cède.
o d | La dette va-t-elle grossir toute seule ? :: Le signe de \(\tau\).
? num calcul | Avec 4 % de taux et 2 % de croissance, quel excédent primaire stabiliserait la dette de 90 % ?
rappel: \(sp = \tau\,b\), avec \(\tau = i^b - g^n\) (mission 10.3)
rep: ECO.dette.stabilisant(90, 0.02)
unite: % du PIB
dec: 1
piege: 3.6 :: Tu as pris le taux entier. C’est l’**écart** entre le taux et la croissance qui compte.
sol: \(\tau = 2\,\%\), donc \(0{,}02 \times 90 = 1{,}8\,\%\) du PIB.
? num calcul | Avec le taux garanti du Cercle (2 %), que devient cet excédent ?
rappel: \(sp = \tau\,b\), avec \(\tau = i^b - g^n\) | Croissance nominale : 2 % ; dette : 90 % du PIB | Avec un taux de 4 %, il fallait 1,8 % du PIB (question 2)
rep: ECO.dette.stabilisant(90, 0)
unite: % du PIB
dec: 1
piege: 1.8 :: Le taux n’est plus à 4 %, il est à 2 %.
sol: \(\tau = 0\), donc **0 %**. Il faut le dire honnêtement : le bénéfice est **réel**. 1,8 % du PIB, chaque année : des écoles, des hôpitaux.
? qcm meca | Alors, quel est le **prix** de cette offre ?
+ Les régions ne choisissent plus ni leur solde primaire, ni leur vitesse \(\phi\), ni leur réponse aux crises : une erreur du Centre devient l’erreur de tout le monde :: Souviens-toi des dix parterres de Wanda. Les mêmes fleurs, le même gel, le même matin.
- Il n’y en a pas : \(\tau\) est nul, tout va bien :: \(\tau\) est nul. Le reste, c’est dans la clause.
- L’inflation montera forcément :: Rien ne l’indique. Le prix n’est pas là.
? ordre modele | Avant de recommander quoi que ce soit, dans quel ordre faut-il raisonner ?
# Identifier ce qui a vraiment bougé
# Choisir le modèle qui répond à cette question
# Calculer, avec ses hypothèses écrites
# Regarder qui gagne et qui perd
# Vérifier que cela tient à long terme
indice: c’est ce que tu fais depuis Lumina-Nox.
? qcm interp | Quelle est la limite de **tous** ces modèles ?
+ Ils disent ce qui arrive **si** leurs hypothèses sont vraies. Ils ne disent pas ce que nous devons vouloir :: C’est la phrase que Hector n’a jamais réussi à raccourcir.
- Aucune, s’ils sont bien calculés :: Un modèle bien calculé peut répondre parfaitement à la mauvaise question.
- Ils ne servent donc à rien :: Sans eux, tu n’aurais pas vu l’enveloppe, ni la vague, ni la facture en route.
--- final
# choc | **Le choc** : qu’est-ce qui a vraiment bougé en premier ?
* demande | La **demande** :: Les gens et les entreprises achètent moins.
* offre | L’**offre** :: Produire coûte plus cher, ou l’on produit moins bien.
* anticipations | Les **anticipations** :: Rien n’a changé, sauf ce que tout le monde attend.
* financier | La **finance** :: Tout le monde veut garder ses billets en même temps.
# levier | **Le modèle et le levier** : comment répondre ?
* relance | IS/LM : soutenir la demande :: Par le budget, ou par le taux.
* offre | WS-PS : agir sur l’offre :: Formation, concurrence, technique, énergie.
* ancrage | OA/DA : ancrer les anticipations :: Tenir, expliquer, publier.
* liquidite | LM : fournir la monnaie que la peur réclame :: Ni plus, ni moins.
# repart | **Qui porte l’effort** ? Mireille et Rémi t’écoutent.
* fixes | Protéger les revenus fixes : une inflation basse :: Mireille respire. Rémi remboursera au prix fort.
* dettes | Alléger les dettes : accepter un peu plus d’inflation :: Rémi respire. Mireille supprimera les œufs du lundi.
* compense | Compenser ceux qui perdent, et le payer clairement :: Plus juste, plus lourd à organiser.
# long | **Le long terme** : que refuses-tu de sacrifier ?
* croissance | La **croissance** future : écoles, recherche, machines :: Pour Nila, Léo et Mara.
* climat | Le **climat** : la transition de Solyra continue :: Pour ceux qui ne sont pas encore nés.
* credibilite | La **crédibilité** : ce qui est promis est tenu :: Pour qu’on nous croie la prochaine fois.
# regle | **La soutenabilité** : quel signe a \(\tau\), et quelle règle ?
* sans | \(\tau < 0\) : la croissance suffira, pas besoin de règle :: Solde primaire laissé à −1 %.
* souple | \(\tau > 0\) : règle souple, \(\phi = 2\,\%\) :: Un frein très doux.
* cycle | \(\tau > 0\) : règle corrigée du cycle, \(\phi = 7{,}5\,\%\) :: Elle regarde par la fenêtre.
* stricte | \(\tau > 0\) : règle très stricte, \(\phi = 20\,\%\) :: Elle ne regarde rien.
--- correction
1. **Synthèse** : cinq familles de modèles, chacune pour une question. Puis la dynamique de la dette avec et sans garantie.
2. Tensions constantes, taux entièrement renouvelés. La simulation finale est **simplifiée** : elle compare des combinaisons, elle ne prédit pas.
3. \[ sp^{stab} = \tau\,b_{t-1} \qquad \tau = i^b - g^n \qquad \text{convergence avec une règle : } \phi > \tau \]
4. \((0{,}04 - 0{,}02) \times 90\) ; \((0{,}02 - 0{,}02) \times 90\).
5. - Sans garantie : **1,8 %** du PIB d’excédent primaire.
- Avec la garantie du Cercle : **0 %**. Le gain est de 1,8 % du PIB par an.
6. Les données de cette nuit (inflation à 3,5 % quand on attendait 5 %, production à 97) sont celles d’un choc d’**anticipations** auquel la banque centrale a résisté. Mais une recommandation cohérente peut partir d’une autre lecture, si elle la **justifie** : la cohérence se juge entre les cinq choix, pas à leur couleur politique.
7. - Utiliser un seul modèle pour toutes les questions.
- Cacher un perdant dans une moyenne.
- Croire qu’un bénéfice réel rend le prix imaginaire.
- Oublier la seule question qui compte : **qui a promis quoi, et à qui ?**
--- scene lieu=halle ada=-1.1,-7.4 fabien=1.5,-7.4 elena=1.2,-1.6 sora=0,-3.6 jour=23 mus=silence sobre=1
# tictac 0.06
@ duo elena sora
~ 1.8
elena {worried} [-]: Tu ne me demandes pas de disparaître ?
~ 1.6
@ gros sora
sora {serious} [-]: Non. Je te demande d’expliquer tes décisions, et d’en être responsable. Comme tout le monde.
~ 2
@ gros elena
* elena regarde bas
~ 2.2
--- suite
+ rel ada 1
Ta fiche est posée sur le registre, à côté du contrat. Les deux cadrans battent, chacun à son rythme.
Il reste une chose à décider.
=== scene fin1 lieu=centre rid=aetheris elena=poste sora=0,3.6 jour=8 mus=capitale
@ large
~ 1.4
*! sora va 0,0.4 lent
elena {tender} [invite]: Pose le contrat là. Au milieu.
~ 0.6
* sora geste depose
# son ecran
# son ecran
~ 1.4
elena {happy} [montre_haut]: Regarde les dix écrans. Il n’y a plus de rouge nulle part.
@ gros sora
sora {serious} [cherche]: Et Port-Créance ?
elena {tender} [oui]: Ils empruntent à deux pour cent. C’est garanti. Fabien en a pleuré de soulagement.
~ 1
@ duo elena sora
sora {happy} [soupire]: Personne ne fera la queue sous la pluie, cette année.
elena {tender} [-]: Personne.
~ 1.6
# musique silence
=== scene fin1b lieu=audience rid=aetheris aurore=juge marco=bancD0 wanda=bancG0 mila=-1.2,-1.2 sora=0.4,1.4 jour=15 mus=silence fondu=1.6
@ large
~ 1.6
aurore {tired} [lettre] >tous: Aujourd’hui, l’Assemblée doit approuver les budgets décidés par le Centre. … Ils sont approuvés. C’est fini. Ça a duré quatre minutes.
~ 0.8
marco {sad} [-]: Je n’ai plus rien à négocier. Tout est décidé d’avance, et tout est **correct**. Alors, à quoi je sers ?
@ gros wanda
wanda {serious} [-]: On m’a envoyé le plan des jardins. C’est dix fois la même fleur. Elle est jolie… mais c’est toujours la même.
~ 1
mila {worried} [montre] >sora: Dis… Mes prix sont déjà écrits. Même ceux de la semaine prochaine. Alors je ne décide plus rien ?
@ gros sora
~ 2.4
* sora humeur sad
sora {sad} [-]: …
~ 1.4
# image medaillon aligne 6
# titre Fin 1 / **L’équilibre parfait**
=== scene fin2 lieu=centre rid=aetheris elena=poste igor=x1 sora=0,4 jour=3 mus=tension
@ large
~ 1
elena {fear} [supplie]: {nom}, si tu coupes le système, il n’y aura **plus rien** pour les protéger. Ils seront seuls.
sora {determined} [-]: Ils seront libres.
~ 0.8
@ gros elena
elena {sad} [-]: On peut être libre, et seul.
~ 1.2
*! sora va 0,0.2 vite
* sora geste poing
# secousse 0.4 1.2
# son chute
# son alarm
~ 0.8
igor {surprised} [surprise]: Les écrans ! Ils s’éteignent tous !
# noir 1.2
=== scene fin2b at=-1,2,0 rid=port ada=-1.6,1 fabien=1.8,1.2 matthias=2.8,2.6 carmen=-3,2.4 sora=0.2,-1.4 jour=17.5 pluie=.5 mus=colere fondu=1.4
# son foule
@ large
~ 1
matthias {happy} [victoire] >tous: Plus de Centre ! Plus de Cercle ! Maintenant, on décide **nous-mêmes** !
~ 0.6
ada {worried} [dossier]: On nous prête à **onze** pour cent, maintenant. Ce matin, c’était quatre.
fabien {fear} [front]: Les autres villes ne répondent plus, ou ferment leurs frontières. Personne ne sait ce que font les autres.
@ gros fabien
fabien {sad} [visage] >sora: J’avais écrit une bonne règle, {nom}. Mais on n’a pas eu le temps de l’adopter.
~ 1.2
@ gros sora
sora {sad} [-]: Je croyais que le problème, c’était ma mère.
~ 0.8
ada {serious} [-]: Elle avait une mauvaise solution. Mais le **problème**, lui, est toujours là.
~ 1.6
# musique silence
# image medaillon brise 6
# titre Fin 2 / **La rupture**
=== scene fin3 lieu=audience rid=aetheris aurore=juge elena=barre2 fabien=temoin2 ada=temoin1 marco=bancD0 wanda=bancG0 victor=bancG1 solange=bancD1 sora=1.4,1 jour=11 mus=important
# son maillet
@ large
aurore {serious} [table] >tous: Voici la dixième version du texte, après trois semaines de discussions. Je rappelle qu’au début, on se disputait déjà pour le **titre**.
~ 0.6
elena {serious} [-]: Je m’appelle Elena Voss. C’est moi qui ai construit le système du Cercle Zéro. Je renonce à le diriger. Voici les codes, les archives, et la liste de toutes mes erreurs.
~ 1.2
@ gros elena
elena {sad} [-]: Et je répondrai de mes décisions devant vous. Comme tout le monde.
~ 1.4
@ duo ada fabien
fabien {determined} [dossier] >tous: Les données seront publiques. Les règles seront claires, et elles tiendront compte des crises. Et chaque région garde son budget.
ada {smirk} [-] >tous: Et toutes les dettes seront affichées sur la place, avec leurs dates.
~ 0.6
solange {serious} [-] >aurore: Bourselac ne signe pas. On a voté : il a manqué trois voix.
aurore {tired} [soupire] >tous: Alors ce sera neuf régions, et une chaise vide. On la **garde**. Elles changeront peut-être d’avis.
~ 0.8
@ gros aurore
aurore {determined} [table] >tous: C’est lent, ce n’est pas parfait, mais c’est à nous. Le texte est adopté !
# son maillet
# son applaudit
@ large
~ 1.4
marco {happy} [appelle]: Et maintenant, je peux chanter ?
aurore {smirk} [oui]: … **Une** minute, monsieur Bellini.
~ 1
=== scene fin3b lieu=atelier rid=lumina elena=0.6,3.4 sora=-0.6,3.6 jour=10 mus=silence sobre=1 fondu=2
@ large
~ 2.4
sora {serious} [-]: C’est dimanche. C’est le jour où Hector remontait l’horloge du couloir.
~ 1.4
@ gros elena
elena {sad} [-]: Il m’a appris quand j’avais six ans. Quatre tours. Jamais cinq.
~ 1.6
*! elena va etabli lent
* elena geste ecoute
~ 1.4
[si f.bande_papa]
@ duo sora elena
sora {tender} [-]: J’ai écouté l’enregistrement. En entier.
~ 2
@ gros elena
* elena humeur cry
elena {sad} [bouche]: … Je l’ai appelé, une fois. Je voulais lui dire qu’il avait raison. Et puis j’ai raccroché.
~ 2
[sinon]
@ gros elena
* elena humeur cry
elena {sad} [bouche]: Je l’ai appelé, une fois, et j’ai raccroché. On croit toujours qu’on aura le temps de rappeler.
~ 2
[fin]
*! sora va elena
* sora tient lettre
~ 0.8
@ duo sora elena
sora {tender} [-]: Tu avais fait tomber ça.
~ 1.6
elena {cry} [-]: Trois personnages. Toi, Hector et moi. Tu m’avais dessiné un chapeau beaucoup trop grand.
~ 1.8
sora {tender} [-]: Je ne te pardonne pas. Pas encore. Mais je **comprends**.
~ 1.2
* sora lache
@ duo elena sora
* elena calin
~ 2.6
# tictac 0.12
# son cloche
~ 2
# image medaillon juste 7
# titre Fin 3 / **Un nouvel équilibre**
=== scene epi1 at=4,22,0 rid=lumina nilad=-0.6,1.2 kaito=1.8,2 sora=0.4,-5 jour=9 mus=aube fondu=2
# titre Plusieurs années plus tard… / **Lumina-Nox**
@ large
~ 1.4
kaito {happy} [livre]: Voilà : rue des Lanternes, numéro 12, le centre de santé. **Ouvert jour et nuit !** Cette rue est de nouveau dans mes registres.
*! sora va 0.2,-1
@ gros nilad
nilad {happy} [salut] >sora: Bonjour, {nom}. Tu te souviens de moi ?
~ 1
sora {surprised} [bouche]: … **Nila** ?
nilad {smirk} [croise]: *Docteure* Nila ! Treize ans d’études. Je l’avais calculé, tu te souviens ?
@ duo nilad sora
sora {happy} [coeur]: Et tu as toujours peur des piqûres ?
nilad {smirk} [bouche]: Toujours. Je ferme un œil. Ne le dis à personne.
~ 0.8
nilad {serious} [montre_cote]: Je soigne les gens des deux quartiers, à toute heure. Ce matin, un patient de Lumina et un patient de Nox ont attendu sur le **même banc**.
~ 1.2
=== scene epi2 at=-24,-34,0.6 rid=forge maren=-0.6,1 leo=1,1.4 jour=11 mus=espoir
@ large
~ 0.8
maren {happy} [montre_haut]: La ville est reconstruite ! Il a fallu vingt-deux ans. J’avais dit vingt. Je n’étais pas loin.
[si choix.leo === 'usine']
leo {smirk} [hausse]: Et moi, maintenant, je suis professeur. Le matin à l’usine, l’après-midi à l’université.
[sinon]
leo {happy} [explique]: Et moi, je suis professeur ! J’ai des étudiants des dix régions. Hier, une fille de Cendréblé a corrigé mon calcul au tableau. J’étais tellement **fier** d’elle !
[fin]
~ 1
=== scene epi3 at=2,-4,0 rid=solyra klara=-0.8,1 maya=0.8,1.2 jour=13 mus=solaire
@ large
~ 0.6
maya {happy} [montre_haut]: Quatre cents emplois au parc solaire. Maman les a comptés elle-même.
klara {tender} [note]: Et mon banc est là-haut ! Tout n’est pas encore fini. Mais on avance un peu chaque jour.
~ 1
=== scene epi4 at=0,-1.5,0 rid=chrono salim=-0.6,1 aya2=0.8,1.2 nadia=2,2 jour=17.2 mus=reprise
@ large
~ 0.6
[si f.fin === 1]
salim {serious} [regarde_montre]: J’ai un travail. C’est le Centre qui l’a choisi pour moi. Personne ne m’a demandé si j’aimais ça. Mais je rentre à dix-sept heures. Pour de **vrai**, cette fois.
[sinon]
[si f.fin === 2]
salim {tired} [oui]: J’ai retrouvé du travail. Il a fallu trois ans, et c’était très dur. Mais ce matin, l’horloge de la tour, c’est **moi** qui l’ai réglée !
[sinon]
salim {happy} [regarde_montre]: J’ai retrouvé du travail, je suis chef d’atelier ! Et le jeudi, la porte reste ouverte à tous ceux qui veulent réparer quelque chose.
[fin]
[fin]
aya2 {happy} [montre]: Et moi, j’apprends à réparer les horloges !
~ 1
=== scene epi5 at=14,6.2,0 rid=kinetik bastian=-0.8,1 lina=0.8,1.4 marco=2,0.8 jour=18.4 mus=ouvriers
@ large
~ 0.6
lina {happy} [note]: Maintenant, on trouve un poste en trois semaines. Avant, c’était sept mois ! Et je n’ai plus que **deux** téléphones.
bastian {happy} [marteau]: On a changé quatre lois, et une étagère. Je suis très fier de l’étagère.
~ 0.8
marco {happy} [coeur]: Et moi, j’ai chanté à l’opéra. Un **vrai** ! Céleste a pleuré. Elle dit que c’était la soupe.
~ 1
=== scene epi6 at=-1,2,0 rid=port ada=-0.8,1 ottilie=1,1.4 nils2=2.2,0.6 jour=9 mus=ville
@ large
~ 0.6
ada {smirk} [-]: Toutes les dettes sont affichées sur la place, chaque matin. Un jour, quelqu’un a trouvé une **erreur de calcul**. Je l’ai embauché.
nils2 {happy} [salut]: C’est moi !
[si f.fin === 2]
ottilie {tired} [lettre]: Pendant deux ans, on ne m’a pas payée. La troisième année, si. Avec un mot d’excuse. Je l’ai encadré.
[sinon]
ottilie {tender} [lettre]: Et moi, je suis payée le 2 juin, à neuf heures. Comme tous les ans.
[fin]
~ 1
=== scene epi7 lieu=atelier rid=lumina petite=0,6 cache=petite sora=0,3.4 jour=17.6 mus=silence sobre=1 fondu=2
# tictac 0.14
@ large
~ 2
*! sora va etabli lent
sora {tender} [-]: Toutes ces horloges retardent de quatre secondes. Hector n’aurait pas aimé ça.
~ 1.4
* sora tient livre
~ 2
@ gros sora
~ 1
sora {surprised} [-]: … Il y a un mot, caché entre les pages du carnet.
# son papier
* sora tient lettre
~ 1.4
hector {tender} [-]: « Un modèle n’est pas le monde. C’est une manière de l’observer. Apprends à comprendre ce qu’il explique, mais n’oublie jamais ce qu’il ne peut pas montrer. »
~ 3
@ large
* sora lache
# son door
*! petite entre centre lent
~ 1
* sora tourne petite
@ duo petite sora
petite {surprised} [cherche]: Pourquoi tu passes autant de temps à regarder ces courbes ?
~ 1.6
@ gros sora
* sora humeur happy
~ 1
sora {happy} [-]: Parce qu’elles racontent une partie de notre histoire.
~ 1.2
@ large
sora {tender} [-]: Et parce qu’il reste toujours quelque chose à comprendre.
~ 1.6
* sora invite
*! petite va sora
~ 1.6
# son cloche
# musique titre
~ 1.4
# image medaillon juste 6
# titre **Le Pouls des Nations** / Merci d’avoir écouté.
`);
