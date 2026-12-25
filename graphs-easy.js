/* Macro Atlas v7 · descriptions des graphiques en langage très simple.
   Chaque texte : 1re ligne = l'idée en une phrase ; lignes suivantes = les détails, un par ligne.
   Toutes les informations des descriptions d'origine sont conservées. */
(() => {
  'use strict';
  const E = {
    cycle_trend: `Le PIB = une tendance × des zigzags autour de cette tendance.
La tendance est une droite qui monte ; sa pente = le taux de croissance g.
Les zigzags sont les hauts et les bas de l'activité.
Les théories de la croissance étudient la tendance ; le court terme étudie les zigzags.`,
    wellbeing_gdp: `Plus on est riche, plus on est heureux… mais chaque franc en plus compte un peu moins.
Formule : bonheur ≈ a + b · log(revenu).
À gauche, échelle ordinaire : la courbe est concave (elle s'aplatit) = utilité marginale décroissante.
À droite, revenu en échelle logarithmique : la même relation devient une droite.`,
    growth: `De petits écarts de taux de croissance deviennent énormes avec le temps.
Deux économies démarrent au même niveau (100).
À gauche : leurs niveaux. À droite : le rapport entre elles.
En log, la pente de la droite = le taux de croissance.`,
    log_trajectories: `Le log transforme une croissance constante en droite : c'est plus facile à lire.
Même trajectoire, en niveaux (une courbe) et en logarithmes (une droite).
La pente de la droite = log(1 + g) ≈ g.
Deux droites qui se croisent = un pays rattrape l'autre.`,
    rule70: `La règle des 70 : un revenu qui croît de G % par an double en environ 70 / G années.
À gauche : le temps de doublement selon G.
À droite : le nombre de doublements au fil du temps (chaque marche = ×2).`,
    theil: `Les inégalités mondiales viennent surtout des écarts ENTRE pays.
Données du cours : inégalité globale = au sein des pays + entre pays.
Entre 1820 et 1992, l'inégalité globale double.
Presque tout vient des écarts ENTRE pays.`,
    india_growth: `En Inde, la croissance n'a pas toujours eu le même rythme.
Données du cours : croissance annuelle du PIB par tête.
À gauche : la croissance par sous-période.
À droite : ce que donnerait chaque rythme sur un horizon donné (base 100).`,
    decoupling: `Vers 1820, le revenu par tête se met à croître plus vite que la population.
Données du cours : croissance annuelle moyenne.
Avant 1820 : la population croît plus vite que le revenu par tête (régime malthusien).
Après 1820 : le revenu par tête croît plus vite que la population.`,
    malthus_example: `Dans le monde de Malthus, un progrès technique finit « mangé » par la population.
Exemple du cours : un progrès technique augmente le revenu de 10 %.
Ensuite la population augmente, et le gain fond : +10 % → +7 % → …
… jusqu'au retour au niveau de subsistance.`,
    malthus_prod: `Avec une terre limitée, plus il y a de monde, moins chacun produit.
En haut : la production totale Y = F(pop, T), concave.
La pente du trait qui relie l'origine au point = le revenu par tête y = Y/pop.
En bas : y = y(pop) décroît quand la population croît.`,
    malthus: `La population revient toujours vers le niveau de subsistance y* : c'est la trappe malthusienne.
Si y > y* : natalité > mortalité ⇒ la population augmente ⇒ y baisse.
Si y < y* : c'est l'inverse.
Le point fixe b(y*) = m(y*) est stable.`,
    malthus_plague: `Test réel de Malthus : après la peste noire de 1348, les survivants deviennent plus riches… pour un temps.
Une grande partie de la population disparaît ; la terre, elle, reste la même.
Donc le salaire réel (le revenu par tête) bondit.
Puis il redescend quand la population se reconstitue (~300 ans dans les données).`,
    malthus_checks: `On change un paramètre et on regarde où va l'état stationnaire.
Preventive check (b ↓, moins de naissances) ou positive check (m ↑, plus de décès) : y* ↑ et pop* ↓.
Progrès technique (A ↑) : y* inchangé, pop* ↑.`,
    takeoff_capital: `On sort de la trappe parce que le capital peut grandir avec la population ; la terre, non.
Régime agricole : y = (T/pop)^(1−α) baisse quand pop croît.
Avec un capital accumulable : y = A (K/pop)^α reste constant si K croît aussi vite que pop…
… et monte si K croît plus vite.`,
    solow_production: `La production Y = K^α (A L)^(1−α), et ce que gagne chaque facteur.
Rendements d'échelle constants : tout doubler double la production.
Mais rendements décroissants de chaque facteur pris seul.
La pente de la courbe = productivité marginale = rémunération du facteur (r = αY/K, w = (1−α)Y/L).`,
    solow_decreasing: `Chaque machine en plus rapporte un peu moins que la précédente : y = A^(1−α) k^α.
À gauche : production par travailleur selon le capital par travailleur (courbe concave).
À droite : sa pente, la productivité marginale du capital, qui diminue quand k augmente.`,
    solow_exogenous: `Population et technologie avancent toutes seules ; le capital, lui, s'accumule.
L_t croît au taux n, A_t au taux g : le travail effectif A·L croît à environ n + g.
Le capital K s'accumule : K_{t+1} = (1−δ)K_t + sY_t.
Le ratio k̃ = K/(AL) converge vers k̃*.`,
    solow_phase: `L'état stationnaire k̃* est là où l'épargne compense juste l'usure et la dilution du capital.
k̃* = intersection de l'épargne s·k̃^α et de la droite de remplacement (n+g+δ)·k̃.
À gauche de k̃*, le capital s'accumule ; à droite, il diminue : l'état stationnaire est stable.
L'écart entre y et s·y est la consommation.`,
    solow_sce: `Sur le sentier de croissance équilibrée (SCE), tout croît à un rythme constant.
y, k et c par tête croissent tous au taux g (droites parallèles en log).
Les variables agrégées Y, K, C croissent au taux g + n.
r est constant, et le salaire w croît à g.`,
    solow_golden: `La règle d'or : le taux d'épargne qui donne la plus grande consommation à long terme est s = α.
Formule : c̃*(s) = (1−s)·(s/(n+g+δ))^(α/(1−α)).
En dessous de α : on peut gagner à épargner plus.
Au-dessus : on épargne trop (sur-accumulation).`,
    solow_transition: `Hors du SCE : PIB/tête = tendance (SCE) × un ajustement temporaire.
Formule : y_t = y*_t × (k̃_t/k̃*)^α.
Si le capital de départ est trop bas, le pays croît plus vite que g pendant la transition…
… puis rejoint le SCE.`,
    solow_gk: `Moins on a de capital, plus il grandit vite : g_k̃ diminue quand k̃ augmente.
Formule : g_k̃ = (s·k̃^(α−1) − (n+g+δ)) / ((1+n)(1+g)).
g_k̃ est grand quand k̃ est petit, nul en k̃*, négatif au-delà.
La partie « transitoire » de la croissance finit donc par disparaître.`,
    solow_convergence: `Deux pays avec la même technologie se rapprochent avec le temps.
Même fonction de production, même g.
Même s ⇒ les droites finissent par se confondre (convergence absolue).
s différents ⇒ chacun converge vers son propre SCE (convergence conditionnelle).`,
    solow_war: `Après une guerre qui détruit du capital, le pays rattrape son retard en croissant plus vite.
À t = 10, une part du capital est détruite : k̃ chute, le PIB/tête chute.
Ensuite, la croissance est supérieure à g jusqu'au retour sur le SCE.
La population et la technologie, elles, restent intactes.`,
    solow_s_level: `Épargner plus rend plus riche (niveau), mais ne fait pas croître plus vite pour toujours.
À t = 10, s passe à s′ > s.
La courbe d'épargne monte et k̃* augmente.
Le SCE monte de α/(1−α)·ln(s′/s) en log : effet sur le niveau, pas sur la pente.`,
    solow_s_growth: `Une hausse de s accélère la croissance… seulement pendant un temps.
Après la hausse de s (t = 10), g_y dépasse g temporairement (car g_k̃ > 0).
Puis g_y revient à g.
Aucun effet durable sur le taux de croissance.`,
    solow_irf: `Ce qui arrive à chaque variable, période après période, après une hausse de s.
k̃ et ỹ montent progressivement vers leurs nouvelles valeurs.
L'investissement ı̃ = s·ỹ saute d'un coup, puis continue de monter.
La consommation c̃ = (1−s)·ỹ chute au début, puis remonte (plus haut qu'avant seulement si s < α).`,
    solow_irf_log: `Même chose en log, par tête : le niveau change, la pente de long terme reste g.
En log, y et c ont la même pente g à long terme ; après la hausse de s, leur niveau se déplace.
Écart de niveau en log pour y : α/(1−α)·[log s′ − log s].
Pour c : α/(1−α)·[…] + log((1−s′)/(1−s)).`,
    solow_predictions: `Le modèle prédit : plus d'épargne ⇒ plus riche ; plus de croissance de la population ⇒ plus pauvre.
Formule : y*_t = A_t·(β s/(n+g+δ))^(α/(1−α)).
Une population qui croît vite « dilue » le capital entre plus de personnes.
β < 1 : le système bancaire n'achemine pas toute l'épargne vers l'investissement.`,
    lucas_education: `Le secteur de l'éducation fabrique du capital humain : H_{t+1} = (1 − δ_H) H_t + u H_t.
Une part u du temps (ou des ressources) sert à se former.
Le capital humain croît alors au taux g_H = u − δ_H, constant.
C'est ce qui crée une croissance durable.`,
    lucas_sce: `Chez Lucas, le capital humain H joue le rôle de la technologie.
Croissance : g_Y = α g_K + (1−α) g_H.
Sur le SCE, Y, K et H croissent tous au taux u − δ_H.
Le capital par unité de capital humain, k̃ = K/H, converge vers k̃*.`,
    lucas_effort: `Se former plus : on perd un peu de niveau au début, mais on gagne en croissance.
Formule : y*_t = H_t·(1−u)·(s/(δ+u−δ_H))^(α/(1−α)), avec g_H = u − δ_H.
Un u plus élevé réduit le niveau initial (moins de temps de travail)…
… mais augmente la pente : les deux trajectoires finissent par se croiser.`,
    lucas_phi: `Si l'éducation a des rendements décroissants (φ < 1), la croissance s'éteint.
Formule : H_{t+1} = (1−δ_H) H_t + u H_t^φ.
Avec φ = 1 : g_H = u − δ_H est constant.
Avec φ < 1 : g_H,t = u H_t^(φ−1) − δ_H décroît vers 0 : plus de croissance durable sans autre moteur.`,
    non_rivalry: `Une idée coûte cher à trouver, mais presque rien à copier : son coût moyen baisse quand on en vend plus.
À gauche : bien rival. Le coût moyen CM est en U ; le coût marginal Cm le coupe en son minimum.
À droite : une idée (coût fixe C̄ + petit coût marginal c). CM décroît et reste au-dessus de Cm.
Si p = Cm, l'innovateur perd C̄ ⇒ il lui faut un pouvoir de monopole.`,
    imitation: `Sans protection, l'imitateur vend moins cher et l'innovateur n'a plus intérêt à innover : p* ≥ CM > p ≥ c.
L'innovateur doit vendre au moins à p* = CM pour couvrir son coût fixe.
L'imitateur (qui n'a pas payé de R&D) peut vendre moins cher et prendre le marché.
Un brevet (barrière à l'imitation) rétablit l'incitation à innover.`,
    romer_ideas: `Comment naissent les idées : ΔA_t = ρ A_t^φ L_a^λ.
À gauche : nouvelles idées selon le nombre de chercheurs (λ < 1 : « on se marche sur les pieds »).
À droite : le taux de progrès technique g_A converge vers g_A* = λ n/(1−φ).
φ < 1 : les idées faciles sont trouvées en premier.`,
    romer_growth: `Sur le SCE, le progrès technique croît à g_A* = λ n / (1 − φ).
Il ne dépend ni du taux d'épargne, ni de la part de chercheurs s_R.
Il dépend de la croissance de la population n et des « externalités » : φ (les idées passées) et λ (la duplication).
Plus φ est proche de 1, plus la croissance explose.`,
    romer_sce: `Chez Romer, mettre plus de monde en recherche (s_R) baisse la production d'aujourd'hui mais enrichit la technologie.
Une part s_R des travailleurs fait de la R&D : le PIB intensif est (1−s_R)^(1−α) k̃^α.
Augmenter s_R réduit le niveau initial mais augmente le niveau de la technologie.
y* = A*·(1−s_R)·(s/(n+δ+g_A*))^(α/(1−α)). La pente de long terme (g_A*) ne change pas.`,
    romer_sr: `Version simplifiée de Romer (à connaître) : A_{t+1} = A_t + ρ s_R L_t.
g_A,t = ρ s_R L_t / A_t converge vers n.
Sur le SCE : y* = (1−s_R)·ρ·(s_R/g_A*)·L_t·(s/(n+δ+g_A*))^(α/(1−α)).
Trois effets : taille (L_t), R&D (s_R) et accumulation du capital.`,
    capital: `En économie ouverte, les capitaux étrangers accélèrent le voyage, pas la destination : I_t = S_t − CC_t.
Un pays pauvre en capital reçoit des capitaux (CC < 0) : il accumule plus vite et converge plus vite vers le MÊME état stationnaire.
Un pays riche exporte du capital (CC > 0) : sa croissance est temporairement plus faible.
Le SCE ne change pas.`,
    capital_pmk: `Paradoxe de Lucas : le capital devrait aller vers les pays pauvres… mais il va surtout entre pays riches.
PMK = r + δ = α A^(1−α) k^(α−1) : la productivité marginale du capital baisse quand k augmente.
Le pays pauvre a une PMK élevée, donc devrait recevoir du capital des pays riches.
(r^AUT+δ)/(r^w+δ) = (k^W/k^AUT)^(1−α). Dans les données, les flux Nord-Nord dominent : c'est le « paradoxe ».`,
    ces: `Consommation et environnement : peut-on remplacer l'un par l'autre (substituts) ou faut-il les deux (compléments) ?
Formule : U = (C^((σ−1)/σ) + E^((σ−1)/σ))^(σ/(σ−1)).
σ > 1 : substituts. Même si E → 0, U ≈ C.
σ < 1 : compléments. Si E → 0, U → 0 : on a besoin des deux. σ = 1 est le cas limite Cobb-Douglas.`,
    discount: `Le taux d'actualisation ρ dit combien on compte les générations futures.
W = U₀ + U₁/(1+ρ) + U₂/(1+ρ)² + …
Un ρ élevé écrase le poids des générations futures (ρ ≈ r = PMK − δ).
Un dommage de 100 dans T ans « vaut » aujourd'hui 100/(1+ρ)^T.`,
    resource_prod: `Une ressource naturelle est un facteur de production : Y = K^α (A L)^β R^φ.
Les facteurs sont complémentaires : sans ressource R, le capital et le travail produisent moins.
Plus de R augmente la productivité de K.
Avec α + β + φ = 1 : rendements d'échelle constants.`,
    hotelling: `Règle d'Hotelling : le prix d'une ressource épuisable monte au rythme du taux d'intérêt, p₂ / p₁ = 1 + ρ.
Une ressource épuisable doit rapporter autant que le taux d'intérêt : son prix augmente au rythme ρ.
Gauche : le partage optimal entre 2 périodes (valeur marginale actualisée égale).
Milieu : la trajectoire du prix. Droite : le stock restant R_{t+1} = (1−p) R_t.`,
    resource_growth: `Une ressource qui s'épuise freine la croissance : g_y = 0,8 g_A − 0,2 p − 0,00224.
Paramètres : α = 0,25 ; φ = 0,15 ; β = 0,6 ; n = 1,12 %.
Formule générale : g_y = [β g_A − φ (p + n)]/(1−α).
Le progrès technique doit compenser : g_y > 0 ⇔ g_A > φ(p+n)/β.`,
    renewable: `Une ressource renouvelable n'est plus un frein si on ne prélève pas plus qu'elle ne repousse.
Formule : g_y = [β g_A − φ (p − r + n)] / (1 − α).
Si l'extraction p ne dépasse pas la régénération r, le stock ne diminue pas.
Si p = r : seul le terme φ n subsiste (lié à la population).`,
    damage: `Plus il fait chaud, plus le climat détruit de production.
Plus la température T monte, plus D baisse ⇒ y = D × (production de Solow).
T = β (C₀ + Σ émissions) : le dommage dépend du carbone CUMULÉ.
Forme utilisée ici : D = 1/(1 + θ₁ T^θ₂) (voir la remarque du cours : D = 1 sans anomalie).`,
    emissions: `Les émissions E_t = σ_t Y_t montent puis redescendent (courbe en cloche).
Deux forces opposées : le PIB Y_t augmente, l'intensité en carbone σ_t baisse.
Les émissions montent tant que la croissance l'emporte…
… puis redescendent quand la décarbonation s'accélère.`,
    climate_sim: `Simulation pédagogique : Solow + dommages climatiques, de 2010 à 2200.
Paramètres du cours : α = 0,3 ; s = 0,25 ; δ = 0,1 ; g_A = 1,5 % ; θ₁ = 0,002384 ; θ₂ = 2 ; β = 0,0018 ; δ₁ = 0,01 ; γ = 0,001.
Ajoute les trois externalités une à une.
(Simulation illustrative : unités de carbone et population simplifiées.)`,
    moving_average: `On sépare la tendance (structurel) des fluctuations (conjoncturel) avec une moyenne mobile.
Y^struc_T = moyenne des w dernières années ; f_T = Y_T − Y^struc_T.
Le PIB (synthétique ici) croît avec des cycles.
Comme la moyenne regarde le passé, elle est en retard sur une tendance croissante.`,
    is_curve: `La courbe IS : quand le taux monte, on investit moins, donc la production baisse. Y^d = C(Y − T) + I(r) + G.
À gauche (croix keynésienne) : la demande Y^d (droite de pente C′) croise la droite à 45° : équilibre sur le marché des biens.
À droite : en faisant varier le taux, on obtient la courbe IS.
IS est décroissante : i ↑ ⇒ I ↓ ⇒ Y ↓.`,
    lm_curve: `La courbe LM : quand la production monte, on veut plus de monnaie, donc le taux monte. M/P = L(Y, i) = L_Y·Y − L_i·i.
À gauche : le marché de la monnaie. Offre M/P verticale ; demande décroissante en i, qui se déplace avec Y.
À droite : en balayant Y, on obtient la courbe LM.
LM est croissante : Y ↑ ⇒ demande de monnaie ↑ ⇒ i ↑.`,
    yield_curve: `La courbe des taux montre le taux selon la durée du prêt : i_{t+m} = i_t + Δ(m).
Régime normal : croissante (prime de maturité Δ > 0).
Si une récession est attendue à un horizon h, le spread baisse sur ces durées : la courbe s'aplatit, voire s'inverse.
À droite : comment une baisse du taux directeur se transmet jusqu'à l'investissement.`,
    is_lm: `Le modèle IS/LM : l'équilibre, et ce qui se passe quand on change un réglage.
Deux régimes de banque centrale : cible de taux (LM horizontale en i*, la masse s'ajuste) ou cible de masse (LM croissante).
On peut déplacer G, T, i* ou M*.
On peut ajouter des chocs u (sur IS) et v (sur LM).`,
    is_lm_fiscal: `Le multiplicateur : 1 franc de dépense publique crée plus de 1 franc de production. ΔY = ΔG (1 + C′ + C′² + …) = ΔG/(1 − C′).
À gauche : chaque tour de dépense en crée un autre, plus petit.
À droite, dans IS/LM : avec cible de taux, le multiplicateur vaut 1/(1−C′).
Avec cible de masse, la hausse du taux évince l'investissement : le multiplicateur est plus faible.`,
    shock_policy: `Quel outil utiliser face aux chocs ? Quatre scénarios.
E₀ = avant le choc ; E₁ = après le choc sans intervention ; E₂ = après intervention.
Choc v + politique de taux : rien à faire.
Choc v + politique de masse : récession, il faut injecter dv. Choc −u : il faut baisser le taux de du/I′ (et fournir la monnaie correspondante).`,
    taylor: `Règle de Taylor : quand l'inflation dépasse la cible, la banque centrale monte son taux. i* = (r* + π^a − Δ) + θ (π − π*).
Le taux réel de long terme vaut alors r* + θ (π − π*).
Principe de Taylor : θ > 0, pour que le taux réel monte quand π monte.`,
    da_curve: `La courbe DA : plus l'inflation est haute, plus la demande est faible. Y^d = DA(π ; G, T, r*, π*).
IS + règle de Taylor : π monte ⇒ la BC relève i* ⇒ le taux réel monte ⇒ C et I baissent. DA est décroissante.
Pente : dY/dπ = θ (C′_π + I′_π)/(1 − C′_Y − I′_y).
G ↑, T ↓, r* ↓ ou π* ↑ déplacent DA vers la droite.`,
    hiring_hist: `Qui est embauché ? Ceux dont la productivité dépasse le salaire réel.
Histogramme du cours : les personnes dont la productivité dépasse le salaire réel W/P sont embauchées (jaune).
Les autres restent au chômage (bleu-vert).
F′_L(N) est la productivité de la dernière personne embauchée.`,
    min_wage: `Un salaire minimum trop haut peut empêcher d'embaucher les moins productifs.
Un salaire minimum supérieur à la productivité de certains travailleurs les rend « non embauchables ».
L'effet n'apparaît que si le minimum est élevé par rapport au salaire de marché.`,
    markup: `Les entreprises fixent leur prix = coût × (1 + marge) : p* = (1 + 1/ε) × c.
À gauche : le prix optimal selon l'élasticité (petit ε = grand pouvoir de marché).
À droite : le profit selon le prix, maximal en p*.`,
    wsps: `Le modèle WS-PS donne l'emploi et le chômage.
PS (décroissante en N) croise WS (horizontale).
Quand P_t = P^a_t (pas d'erreur de prévision), on obtient l'emploi structurel N_n.
Si les prix sont plus élevés que prévu, WS descend et l'emploi dépasse N_n.`,
    ws_ps_lt: `Si les syndicats perdent du pouvoir, l'emploi structurel augmente peu à peu.
ω passe de ω₀ à ω∞ < ω₀ pour t > 0.
La boucle prix-salaire-ventes (anticipations adaptatives P^a_{t+1} = P_t) fait converger l'emploi vers N∞.
La convergence est monotone (toujours dans le même sens).`,
    oalt: `L'OALT est verticale : à long terme, le PIB ne dépend pas de l'inflation.
WS-PS donne N_n, donc Y_n = A F(N_n, K).
Y_n ne dépend ni des prix ni de l'inflation : l'OALT est verticale.
Y_max (tous les actifs employés) est irréaliste.`,
    phillips: `Courbe de Phillips : chômage bas ⇔ inflation plus haute que prévu.
Si P_t > P^a_t, la droite WS de court terme descend sous WS de long terme.
Alors N_t > N_n (chômage plus bas) et l'inflation dépasse celle qui était prévue.
La causalité va de l'emploi vers l'inflation surprise.`,
    oact: `L'OACT monte : produire plus que la normale crée de l'inflation. π_t = π^a_t + λ (Y_t − Y_n).
Elle est ancrée sur les anticipations : elle passe par (Y_n, π^a).
Si π^a augmente, toute la courbe monte ; Y_n ne bouge pas.
La courbe grise rappelle π^a = 2 %.`,
    okun: `Loi d'Okun : quand le chômage baisse sous la normale, la production monte au-dessus. (Y_t − Y_n) = −L (u_t − u_n).
L'output gap = − (écart de chômage) × (nombre d'actifs L).
C'est le pont entre la courbe de Phillips (chômage) et l'OACT (output gap), avec λ = α/L.`,
    supply_tfp: `Un progrès technique A₀ → A₁ (π^a inchangé) pousse l'offre vers la droite.
PS monte ; N_n et Y_n augmentent.
OALT et OACT se déplacent vers la droite.`,
    oa_da: `Vue d'ensemble OA/DA : trois courbes.
OALT verticale en Y_n ; OACT croissante, ancrée sur π^a ; DA décroissante.
Un choc de demande déplace DA.
Effet sur Y : temporaire (court terme). Effet sur π : durable (long terme).`,
    oada_struct: `L'équilibre structurel se trouve en 3 étapes : WS-PS → N_n → Y_n → DA(π_n) = Y_n.
1) WS-PS donne N_n.
2) La fonction de production donne Y_n.
3) L'intersection de l'OALT avec la DA donne l'inflation structurelle π_n.`,
    oada_cyc: `L'équilibre conjoncturel dépend de ce que les gens ont prévu : π_t = π̄ + λ (DA(π_t) − Y_n).
Pour une prévision π̄ donnée, l'OACT s'ancre en (Y_n, π̄) et coupe la DA en E_t.
Un seul π̄ est auto-réalisateur : celui pour lequel DA(π̄) = Y_n.
C'est l'équilibre à anticipations rationnelles.`,
    demand_shock: `Choc de demande G₀ < G∞ : tout dépend de ce que savent les agents (3 cas).
Cas 1 : rationnels et informés ⇒ convergence immédiate.
Cas 2 : rationnels non informés ⇒ erreur en t, puis E_{t+1} = E∞.
Cas 3 : anticipations adaptatives π^a_{t+1} = π_t ⇒ convergence lente. Déplace la période pour voir l'OACT bouger.`,
    tfp_dynamic: `Hausse surprise de la productivité, avec des agents rationnels non informés.
En t : les agents prennent encore Y_n,0 et prédisent π₀ ; l'OACT passe par (Y_n,∞, π₀).
En t+1 : ils ont appris ; l'OACT passe par (Y_n,∞, π∞) et E_{t+1} = E∞.
Au final : π∞ < π₀ et Y_n,∞ > Y_n,0.`,
    expect_shock: `Choc d'anticipations : les marchés prévoient π̄ > π₀ sans raison valable.
La BC ne veut pas baisser i*, mais les marchés croient que DA₁ deviendra DA₂.
Si la BC garde DA₁ : récession + inflation.
Si elle baisse i* (DA₂) : Y = Y_n et π = π̄ (prophétie auto-réalisatrice).`,
    zlb: `Zero lower bound : le taux directeur ne peut pas descendre sous 0. r_LT = i* + Δ − π^a_LT, avec i* ≥ 0.
Si les marchés anticipent de la déflation (π^a_LT < 0), le taux réel de long terme ne descend pas sous Δ − π^a_LT…
… même avec i* = 0.
La BC perd la main : spirale déflationniste.`,
    sacrifice: `Faire baisser l'inflation coûte du chômage… sauf si la banque centrale est crue.
La BC contracte la DA pour amener π de π₀ à 2 %.
Annonce crédible (c = 1) : on passe directement à E_LT, sans récession (SR = 0).
Sinon : l'OACT descend peu à peu, et l'output gap est négatif pendant plusieurs périodes.`,
    volcker: `États-Unis 1979-1985 : la désinflation Volcker en chiffres (données du cours).
Inflation, chômage et croissance du PIB (tableau du cours).
Chômage excédentaire cumulé ÷ désinflation cumulée = le ratio de sacrifice.`,
    bc_surprise: `« Keynésianisme monétaire » : la BC surprend les gens pour gagner un peu de production.
La BC annonce π₀ et les agents la croient (π^a = π₀).
Si elle fait une expansion monétaire surprise (DA₁ → DA₂) : output gap positif et π > π₀.
C'est l'incohérence temporelle.`
  };
  const G = window.GraphLab;
  if (!G || !G.defs) return;
  Object.keys(E).forEach(k => { if (G.defs[k]) G.defs[k].desc = E[k]; });
})();
