window.COURS_DATA = window.COURS_DATA || [];
window.COURS_DATA.push(...[
 {
  "id": "3",
  "title": "Capital physique et capital humain",
  "type": "chapter",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Un pays épargne 20 % de son revenu pour construire des machines.\n\n1. Au début, chaque machine supplémentaire fait beaucoup progresser la production.\n2. Plus le pays s'équipe, moins chaque nouvelle machine rapporte.\n3. Le pays finit par atteindre un niveau stable de richesse…\n4. … sauf si la technologie ou l'éducation progresse.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nCe chapitre construit les deux premiers grands modèles de croissance moderne : celui de **Solow** (les machines) et celui de **Lucas** (l'éducation).\n\n#### Le modèle de Solow\nLe **modèle de Solow** explique la croissance par l'**accumulation de capital physique** : les machines, les usines.\n1. On épargne une partie du revenu.\n2. On investit cette épargne dans des machines.\n3. Le capital grandit…\n4. … mais avec des rendements décroissants : chaque nouvelle machine rapporte un peu moins que la précédente.\n\n#### Le modèle de Lucas\nLe **modèle de Lucas** ajoute le **capital humain** : l'éducation, les compétences.\n\nComme on peut accumuler **à la fois** des machines et des compétences, la croissance peut être **soutenable à long terme** (elle peut durer).\n\n#### Ce que tu vas savoir faire\n- lire un **diagramme de phase** (un graphique qui montre vers où l'économie se dirige) ;\n- calculer un **état stationnaire** (le point où l'économie se stabilise) ;\n- analyser l'effet d'un changement d'épargne : c'est la **statique comparative** (comparer deux équilibres) ;\n- comprendre pourquoi certains pays sont plus riches que d'autres.",
  "short": "Ce chapitre construit les deux premiers grands modèles de croissance moderne :",
  "graph": null
 },
 {
  "id": "3.1",
  "title": "Modèle de Solow",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### D'où vient ce modèle ?\nRobert Solow l'a publié dans « A Contribution to the Theory of Economic Growth » (*Quarterly Journal of Economics*, p. 65-94). Il a reçu le prix Nobel en 1987.\n\n#### Ce qu'il modélise\nIl décrit deux choses :\n- la **fonction de production** : comment on fabrique la production à partir des facteurs ;\n- la **dynamique d'accumulation du capital physique** : comment le stock de machines évolue dans le temps.\n\n#### La question posée\nCe modèle permet-il d'expliquer les faits stylisés (les régularités vues au chapitre 1) ?\n\n#### La démarche\nOn suit les facteurs de production :\n- l'**évolution du capital** : le lien dans le temps entre le flux d'épargne/investissement (ce qu'on ajoute chaque année) et le stock de capital (ce qu'on a accumulé) ;\n- l'**évolution de la force de travail** : la croissance de la population.\n\nOn en déduit l'évolution de la production et du revenu.\n\n> **Imagine un seau.** Le stock de capital, c'est l'eau dans le seau. Le flux d'épargne, c'est l'eau qui coule du robinet chaque année.",
  "short": "Robert Solow l'a publié dans « A Contribution to the Theory of Economic Growth » (*Quarterly Journal of Economics*, p.",
  "graph": null
 },
 {
  "id": "3.1.1",
  "title": "Épistémologie",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "La carte du métro de Paris ignore les distances réelles.\n\nMais elle répond parfaitement à la question « quelle ligne prendre ? ».\n\nUn modèle économique est pareil : il garde seulement ce qui sert à répondre à la question posée.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\n« **Tous les modèles sont faux, certains sont utiles** » (George Box) : un modèle simplifie volontairement la réalité pour mieux la comprendre.\n\n#### Qu'est-ce qu'un bon modèle ?\n- **Bon modèle :** un modèle bien construit (« bien spécifié ») en fonction de ce qu'il cherche à expliquer.\n- **Modélisation :** on cherche à comprendre le monde en **simplifiant les dimensions les moins utiles**, les moins pertinentes pour le problème étudié.\n\n> **La métaphore de la carte.** Une carte du métro n'est pas fidèle à la géographie. Mais elle est très utile pour se déplacer.\n\n#### La méthode hypothético-déductive\n**Approche hypothético-déductive :** on part d'hypothèses et on en déduit des prédictions. On avance en cinq étapes :\n1. Dégager des régularités empiriques (observées dans les données).\n2. Construire un modèle basé sur des hypothèses simplificatrices.\n3. Dériver les prédictions / implications testables du modèle.\n4. Confronter ces prédictions aux données / régularités empiriques.\n5. Conclure : la ou les hypothèses sont **fausses** (rejetées par les données) ou **non-fausses** (non-rejetées).\n\nRemarque : on ne dit jamais qu'une hypothèse est « vraie » ; seulement qu'elle n'a pas (encore) été rejetée.",
  "short": "« Tous les modèles sont faux, certains sont utiles » (George Box) :",
  "graph": null
 },
 {
  "id": "3.1.2",
  "title": "Analyse guidée par les faits stylisés",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Les salaires représentent environ 2/3 du PIB. Les profits du capital en représentent donc 1/3.\n\nC'est vrai que l'économie soit pauvre ou riche, au 20e siècle comme aujourd'hui. Le modèle de Solow est construit pour reproduire cette stabilité.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c3-part-travail.jpg",
    "caption": "Part du travail dans le revenu aux USA",
    "note": "Elle a légèrement baissé avec le temps, mais reste stable autour de 0,6 à 0,7 (2/3)."
   },
   {
    "src": "img/c3-pib-us.jpg",
    "caption": "Log du PIB US réel par tête (dollars de 2009)",
    "note": "La croissance est très stable : 2,0 % par an."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nAvant de construire le modèle, on liste ce qu'il devra être capable d'expliquer.\n\n#### Les faits stylisés 1 à 4\n**Faits stylisés 1-4 :**\n1. il existe des écarts de niveaux de PIB/tête ;\n2. les taux de croissance varient entre pays ;\n3. ils varient aussi dans le temps ;\n4. donc les positions des pays dans le classement des PIB/tête changent.\n\n#### Le fait stylisé 5 : trois régularités aux USA\n**Fait stylisé 5 :** au cours du 20e siècle aux USA (et dans plusieurs pays développés) :\n\n1. **Le rendement réel du capital**, \\(r\\), n'a pas de tendance croissante ou décroissante. Ce que rapporte une machine reste stable.\n2. **Les parts des facteurs de production dans le revenu** (\\(rK/Y\\), \\(wL/Y\\)) n'ont pas de tendance particulière.\n   - → Environ **2/3 du revenu agrégé est redistribué au travailleur** (sous forme de salaires).\n   - Cette valeur est stable dans le temps et entre pays.\n3. **Le taux de croissance moyen du produit par tête** a été positif et relativement constant : ≈ 2 % par an aux USA.\n\n!> Un bon modèle de croissance doit donc reproduire : un rendement du capital stable, des parts de revenu stables, et une croissance du PIB par tête positive et régulière.",
  "short": "Avant de construire le modèle, on liste ce qu'il devra être capable d'expliquer.",
  "graph": null
 },
 {
  "id": "3.1.3",
  "title": "Hypothèses : un modèle très simple",
  "type": "point",
  "formulas": [
   {
    "title": "Consommation et épargne",
    "tex": "C_t=c\\times Y_t\\quad\\Rightarrow\\quad S_t\\equiv Y_t-C_t=(1-c)\\times Y_t=s\\,Y_t",
    "intuition": "Les ménages consomment toujours la même fraction c de leur revenu et épargnent le reste (s = 1 − c).",
    "read": "« La consommation égale c fois le revenu ; donc l'épargne, c'est le reste : (1 − c) fois le revenu, qu'on note s fois Y. »",
    "vars": [
     [
      "C_t",
      "consommation"
     ],
     [
      "c",
      "propension marginale à consommer (constante, ~0,9 dans la vraie vie)"
     ],
     [
      "S_t",
      "épargne"
     ],
     [
      "s",
      "taux d'épargne = 1 − c (constant, ~0,1)"
     ]
    ],
    "effects": [
     "↑ s (↓ c) ⇒ ↑ épargne S_t ⇒ ↑ investissement I_t = S_t ⇒ plus de capital accumulé.",
     "↑ Y_t (à s donné) ⇒ ↑ S_t : un pays plus riche épargne davantage en valeur absolue."
    ],
    "example": "Y = 1 000, c = 0,9 : C = 0,9 × 1 000 = 900 et S = 1 000 − 900 = 100 (s = 0,1). Si s passe à 0,2 : C = 800, S = 200."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Chaque ménage met automatiquement de côté 10 % de chaque salaire, sans réfléchir.\n\nC'est cela, un taux d'épargne constant.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLes hypothèses du modèle sont volontairement simples, pour se concentrer sur l'essentiel.\n\n#### Les cinq hypothèses\n1. **Les pays produisent un seul bien homogène** (\\(Y\\)). Imagine une seule « chose » qui sert à la fois à manger et à fabriquer des machines.\n2. **Pas de commerce international** ni de flux de capitaux internationaux. Chaque pays utilise sa propre épargne pour financer sa croissance : **I = S** (économie fermée). L'investissement égale l'épargne.\n3. **La technologie est exogène** (pas de R&D, pas de recherche) : elle évolue à un rythme donné de l'extérieur du modèle.\n4. **Des consommateurs aux comportements « automatiques » : pas d'optimisation.**\n   - Ils ont une propension marginale à consommer constante (\\(c\\)) : ils dépensent toujours la même part de leur revenu.\n   - Donc le taux d'épargne est constant (\\(s\\)), comme dans le modèle IS/LM.\n   - Note : \\((1-c)\\equiv s\\). Dans la vraie vie, \\(c\\approx0{,}9\\) donc \\(s\\approx0{,}1\\).\n5. **Les firmes optimisent** les facteurs de production en **concurrence pure et parfaite** : elles cherchent le meilleur profit, et aucune ne peut fixer les prix seule.",
  "short": "Les hypothèses du modèle sont volontairement simples, pour se concentrer sur l'essentiel.",
  "graph": null
 },
 {
  "id": "3.1.4",
  "title": "Firmes et fonction de production",
  "type": "point",
  "formulas": [
   {
    "title": "Fonction de production Cobb-Douglas",
    "tex": "Y_t=F(K_t,A_tL_t)=K_t^{\\alpha}\\,(A_tL_t)^{1-\\alpha}",
    "intuition": "La production vient du capital et du travail « efficace » (nombre de travailleurs × leur productivité). \\(\\alpha\\) mesure l'importance du capital.",
    "read": "« La production égale le capital puissance α, fois le travail efficace puissance (1 − α). »",
    "vars": [
     [
      "Y_t",
      "production (PIB)"
     ],
     [
      "K_t",
      "stock de capital physique"
     ],
     [
      "A_t",
      "productivité (progrès technique)"
     ],
     [
      "L_t",
      "nombre de travailleurs"
     ],
     [
      "\\alpha",
      "part du capital dans le revenu (≈ 1/3), 0 < α < 1"
     ]
    ],
    "effects": [
     "↑ K_t ⇒ ↑ Y_t (mais de moins en moins vite, car α < 1).",
     "↑ L_t ⇒ ↑ Y_t.",
     "↑ A_t ⇒ ↑ Y_t : chaque travailleur produit plus.",
     "Si K_t et L_t doublent, Y_t double (rendements d'échelle constants)."
    ],
    "example": ""
   },
   {
    "title": "Rémunération du capital (rendement réel)",
    "tex": "\\alpha\\,\\frac{P_tY_t}{K_t}=r_t\\;\\Rightarrow\\;\\alpha\\,\\frac{Y_t}{K_t}=r_t\\qquad\\text{donc}\\qquad\\alpha=\\frac{r_tK_t}{P_tY_t}",
    "intuition": "Le capital est payé à sa productivité marginale. α est la part des revenus du capital dans le PIB nominal (≈ 1/3).",
    "read": "« Le rendement du capital r égale α fois la production divisée par le capital ; donc α est la part des revenus du capital dans la production. »",
    "vars": [
     [
      "r_t",
      "rendement réel du capital (ce que rapporte une unité de capital)"
     ],
     [
      "P_t",
      "prix du bien (normalisé à 1)"
     ],
     [
      "\\alpha",
      "part du capital dans la valeur ajoutée"
     ]
    ],
    "effects": [
     "↑ Y_t/K_t (production par unité de capital) ⇒ ↑ r_t : un capital rare rapporte plus.",
     "↑ K_t (Y_t fixé) ⇒ ↓ r_t : à mesure que l'on accumule, le rendement baisse."
    ],
    "example": ""
   },
   {
    "title": "Rémunération du travail (salaire réel)",
    "tex": "(1-\\alpha)\\,\\frac{P_tY_t}{L_t}=w_t\\;\\Rightarrow\\;(1-\\alpha)\\,\\frac{Y_t}{L_t}=w_t\\qquad\\text{donc}\\qquad 1-\\alpha=\\frac{w_tL_t}{P_tY_t}",
    "intuition": "Le travail est payé à sa productivité marginale. 1 − α est la part des salaires dans le PIB nominal (≈ 2/3).",
    "read": "« Le salaire réel w égale (1 − α) fois la production par travailleur ; donc 1 − α est la part des salaires dans la production. »",
    "vars": [
     [
      "w_t",
      "salaire réel"
     ],
     [
      "Y_t/L_t",
      "production par travailleur"
     ],
     [
      "1-\\alpha",
      "part du travail dans la valeur ajoutée"
     ]
    ],
    "effects": [
     "↑ Y_t/L_t (productivité du travail) ⇒ ↑ w_t : les salaires suivent la productivité."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Une boulangerie fait 100 000 de chiffre d'affaires par an. Si la fonction Cobb-Douglas est vraie avec α = 1/3 :\n- environ 33 000 rémunèrent les fours (le capital) ;\n- environ 67 000 rémunèrent les boulangers (le travail).",
  "graphs": [
   "solow_production"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLa fonction de production est la « recette » de l'économie : elle dit combien on produit avec du capital et du travail.\n\nC'est une **forme réduite** : une formule simple qui résume le comportement de toutes les entreprises ensemble.\n\n#### La formule\n**Fonction de production :**\n\\[Y_t = F(K_t, A_tL_t)=K_t^{\\alpha}(A_tL_t)^{1-\\alpha}\\]\n\nQue veut dire chaque lettre ?\n- \\(Y_t\\) : la production (PIB) ;\n- \\(K_t\\) : le stock de capital physique (machines, bâtiments) ;\n- \\(A_t\\) : la PTF (= progrès technique = productivité totale des facteurs) ;\n- \\(L_t\\) (~ \\(pop_t\\)) : les travailleurs (= population ; attention, toute la population ne travaille pas).\n\n#### Un progrès technique qui aide le travail\n→ Écrit ainsi, le progrès technique est « **labor augmenting** » (il « augmente » le travail) : il n'affecte que la productivité du travail.\n\n> **Imagine un ouvrier avec une meilleure perceuse.** Il fait le travail de plusieurs ouvriers. On dit qu'il compte comme plusieurs « travailleurs efficaces ». \\(A_tL_t\\), c'est ce travail efficace.\n\n#### Rendements d'échelle constants\nOn a des **rendements d'échelle constants** par rapport à \\(K_t\\) et \\(L_t\\) : si \\(K_t\\) × 3 et \\(L_t\\) × 3 → \\(Y_t\\) × 3.\n\n- **Maths :** la fonction est homogène de degré 1.\n- **Interprétation :** l'économie est « **duplicable** ».\n  - Doubler les ressources double la production : les limites planétaires ne sont pas contraignantes.\n  - Il n'y a donc pas d'effet lié à la taille.\n  - (On raisonne comme au 19e siècle : pas encore de question de limite planétaire.)\n\n#### Comment les entreprises paient les facteurs\n**Concurrence pure et parfaite** (= concurrence « intense ») :\n- le prix de marché de \\(Y_t\\) est pris comme donné par les entreprises (normalisé à 1 sans perte de généralité) ;\n- chaque firme maximise son profit (recettes moins coûts) :\n\\[\\max_{K_t,L_t}\\;P_tK_t^{\\alpha}(A_tL_t)^{1-\\alpha}-w_tL_t-r_tK_t\\]\n\nEn annulant les dérivées (on cherche le sommet du profit), on trouve que **chaque facteur est payé à sa productivité marginale**, c'est-à-dire à ce que rapporte sa dernière unité :\n- Le capital reçoit \\(r_t = \\alpha Y_t/K_t\\). Ici \\(r_t\\) est le **rendement réel du capital**, et \\(\\alpha\\) est la **part du capital dans la valeur ajoutée** (≈ 1/3).\n- Le travail reçoit \\(w_t=(1-\\alpha)Y_t/L_t\\). Ici \\(1-\\alpha\\) est la **part du travail dans la valeur ajoutée** (≈ 2/3 dans les économies modernes).\n\n!> Avec cette fonction, la part des salaires (1 − α) et la part du capital (α) restent constantes : c'est exactement le fait stylisé 5.",
  "short": "La fonction de production est la « recette » de l'économie :",
  "graph": "solow_production"
 },
 {
  "id": "3.1.5",
  "title": "Rendement du Capital décroissant",
  "type": "point",
  "formulas": [
   {
    "title": "Production par travailleur",
    "tex": "y_t=\\frac{Y_t}{L_t}=\\frac{K_t^{\\alpha}(A_tL_t)^{1-\\alpha}}{L_t}=K_t^{\\alpha}A_t^{1-\\alpha}L_t^{-\\alpha}=A_t^{1-\\alpha}\\left(\\frac{K_t}{L_t}\\right)^{\\alpha}=A_t^{1-\\alpha}k_t^{\\alpha}",
    "intuition": "La production par travailleur dépend du capital par travailleur, avec un exposant α < 1 : chaque machine supplémentaire rapporte moins que la précédente.",
    "read": "« La production par travailleur égale A puissance (1 − α) fois le capital par travailleur puissance α. »",
    "vars": [
     [
      "y_t",
      "production par travailleur"
     ],
     [
      "k_t",
      "capital par travailleur K_t/L_t"
     ],
     [
      "A_t",
      "productivité"
     ],
     [
      "\\alpha",
      "élasticité de la production au capital (0 < α < 1)"
     ]
    ],
    "effects": [
     "↑ k_t ⇒ ↑ y_t mais de moins en moins vite (courbe concave, qui s'aplatit).",
     "↑ A_t ⇒ la courbe y(k) se déplace vers le haut : le progrès technique compense les rendements décroissants.",
     "↑ α ⇒ courbe moins concave (le capital pèse plus dans la production)."
    ],
    "example": "α = 1/3 : doubler k multiplie y par 2^{1/3} ≈ 1,26 seulement (+26 %)."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "- Le 1er ordinateur d'un bureau double la productivité.\n- Le 20e ne change presque rien.\n\nC'est pourquoi un pays qui accumule seulement des machines finit par plafonner.",
  "graphs": [
   "solow_decreasing"
  ],
  "figs": [
   {
    "src": "img/c3-rendement-capital.jpg",
    "caption": "Rendement décroissant du capital et progrès technique (ΔA)",
    "note": "À droite, pour un même ΔK = 1, le gain de production Δy est petit : ce sont les rendements décroissants.\n\nUne hausse de A déplace toute la courbe vers le haut : le progrès technique vient compenser la baisse de productivité du capital."
   }
  ],
  "proofs": [
   {
    "title": "Production par travailleur",
    "steps": [
     {
      "text": "On divise la fonction de production par L_t (le nombre de travailleurs), pour avoir la production de chaque travailleur.",
      "tex": "y_t=\\frac{Y_t}{L_t}=\\frac{K_t^{\\alpha}(A_tL_t)^{1-\\alpha}}{L_t}"
     },
     {
      "text": "On sépare les puissances de L_t : L_t puissance (1 − α), divisé par L_t, donne L_t puissance −α.",
      "tex": "=K_t^{\\alpha}A_t^{1-\\alpha}L_t^{-\\alpha}"
     },
     {
      "text": "On regroupe K_t et L_t : K puissance α fois L puissance −α, c'est (K/L) puissance α, c'est-à-dire k_t puissance α.",
      "tex": "=A_t^{1-\\alpha}\\left(\\frac{K_t}{L_t}\\right)^{\\alpha}=A_t^{1-\\alpha}\\,k_t^{\\alpha}"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "#### En une phrase\nChaque machine en plus rapporte moins que la précédente : avec seulement des machines, la croissance finit par s'essouffler.\n\n#### La production par travailleur\n**Production par travailleur :** on divise la fonction de production par \\(L_t\\). On obtient une fonction du **capital par travailleur** \\(k_t=K_t/L_t\\).\n\n#### Les rendements décroissants\nPour \\(A_t\\) donné, la **productivité marginale de \\(k_t\\) est décroissante** :\n\n- Les **premières unités de \\(k\\)** ont un rendement très élevé en termes de PIB/hab. Exemple : la reconstruction d'usines après une guerre ou une catastrophe naturelle.\n- Quand le **stock de capital est déjà élevé**, les unités en plus rapportent moins.\n- → **L'accumulation de capital physique seule ne peut pas soutenir la croissance de long terme** (au-delà de ≈ 25 ans).\n- **L'accumulation d'idées et de connaissances** est nécessaire pour maintenir une croissance soutenue.\n\n> **Imagine que tu fais tes devoirs.** La première lampe dans une pièce sombre change tout. La deuxième aide un peu. La dixième ne sert presque à rien.\n\n#### Le graphique du cours\nOn trace \\(y_t\\) en fonction de \\(k_t\\) :\n- une unité de capital de plus (\\(\\Delta k=1\\)) donne un **grand** \\(\\Delta y_t\\) quand \\(k\\) est faible (Allemagne 1945, juste après la guerre) ;\n- elle donne un **petit** \\(\\Delta y_t\\) quand \\(k\\) est élevé (Allemagne 2025).\n\n**Le progrès technique** (\\(\\Delta^{+}A\\)) **déplace la courbe vers le haut**. Il vient **compenser la baisse de productivité du capital**.",
  "short": "Chaque machine en plus rapporte moins que la précédente :",
  "graph": "solow_decreasing"
 },
 {
  "id": "3.1.6",
  "title": "Comportement, population et technologie",
  "type": "point",
  "formulas": [
   {
    "title": "Population et technologie exogènes",
    "tex": "L_{t+1}=(1+n)L_t\\;\\Rightarrow\\;L_t=L_0(1+n)^t\\qquad\\qquad A_{t+1}=(1+g)A_t\\;\\Rightarrow\\;A_t=A_0(1+g)^t",
    "intuition": "La population croît au taux n et la technologie au taux g, sans que le modèle explique pourquoi.",
    "read": "« La population est multipliée par (1 + n) chaque année ; la technologie par (1 + g). »",
    "vars": [
     [
      "n",
      "taux de croissance de la population"
     ],
     [
      "g",
      "taux de croissance de la technologie (PTF)"
     ],
     [
      "L_0, A_0",
      "valeurs initiales"
     ]
    ],
    "effects": [
     "↑ n ⇒ ↑ L_t : plus de travailleurs, mais le capital par travailleur se dilue (il se partage entre plus de monde).",
     "↑ g ⇒ ↑ A_t : chaque travailleur devient plus productif, ce qui fait croître le revenu par tête à long terme."
    ],
    "example": "n = 1 % et g = 2 % ⇒ le travail efficace A_tL_t croît d'environ 1 % + 2 % = 3 % par an."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Chaque année :\n- 1 % de travailleurs en plus (n) ;\n- des outils 2 % plus efficaces (g).\n\nAu total : 3 % de « travail efficace » en plus.",
  "graphs": [
   "solow_exogenous"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLe modèle fixe trois règles simples, toutes exogènes, c'est-à-dire données de l'extérieur (le modèle ne les explique pas).\n\n#### Les règles\n1. **Règle exogène d'arbitrage entre épargne et consommation :** \\(C_t=cY_t\\) → \\(S_t=(1-c)Y_t=sY_t\\). On épargne toujours la même part.\n2. **Taux d'obsolescence du capital \\(\\delta\\) :** une fraction \\(\\delta\\) du capital disparaît à chaque période (usure, obsolescence : les machines s'abîment ou deviennent dépassées).\n3. **Démographie exogène :** le taux de croissance de la population est fixé à \\(n\\) : \\(L_{t+1}=(1+n)L_t\\) avec \\(n>0\\) → \\(L_t=L_0(1+n)^t\\).\n4. **Nature du progrès technique (PT) :** on suppose un **taux de croissance \\(g\\) exogène de la PTF**.\n   - Solow parle de « **manne céleste** » : le progrès technique tombe du ciel.\n   - Le chapitre 4 l'expliquera.\n   - \\(A_{t+1}=(1+g)A_t\\) avec \\(g>0\\) → \\(A_t=A_0(1+g)^t\\).",
  "short": "Le modèle fixe trois règles simples, toutes exogènes, c'est-à-dire données de l'extérieur (le modèle ne les explique pas).",
  "graph": "solow_exogenous"
 },
 {
  "id": "3.1.7",
  "title": "Équations fondamentales et techniques de résolution",
  "type": "point",
  "formulas": [
   {
    "title": "Accumulation du capital physique",
    "tex": "K_{t+1}=(1-\\delta)K_t+sY_t",
    "intuition": "Le capital de demain = ce qui reste du capital d'aujourd'hui (après usure) + l'investissement (= épargne).",
    "read": "« Le capital de demain égale (1 − δ) fois le capital d'aujourd'hui, plus l'épargne s fois Y. »",
    "vars": [
     [
      "K_{t+1}",
      "capital de la période suivante"
     ],
     [
      "\\delta",
      "taux d'obsolescence / dépréciation (part de capital qui disparaît)"
     ],
     [
      "sY_t",
      "épargne = investissement I_t"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ K_{t+1} (plus d'investissement).",
     "↑ \\(\\delta\\) ⇒ ↓ \\(K_{t+1}\\) (plus de capital qui disparaît).",
     "↑ Y_t ⇒ ↑ K_{t+1} (plus de revenu à épargner)."
    ],
    "example": "K = 1 000, δ = 5 %, s = 20 %, Y = 400. Ce qui reste : 0,95 × 1 000 = 950. L'investissement : 0,2 × 400 = 80. Donc K' = 950 + 80 = 1 030."
   },
   {
    "title": "Variables en grandeur par unité de travail efficace",
    "tex": "\\widetilde y_t\\equiv\\frac{Y_t}{A_tL_t}=\\frac{y_t}{A_t},\\qquad\\widetilde c_t\\equiv\\frac{C_t}{A_tL_t}=\\frac{c_t}{A_t},\\qquad\\widetilde k_t\\equiv\\frac{K_t}{A_tL_t}=\\frac{k_t}{A_t}",
    "intuition": "On divise tout par le travail efficace A_tL_t pour obtenir des variables qui, à long terme, ne croissent plus (stationnaires). Le petit tilde (~) au-dessus de la lettre signale cette division.",
    "read": "« y tilde, c tilde et k tilde : la production, la consommation et le capital divisés par le travail efficace A fois L. »",
    "vars": [
     [
      "\\widetilde y_t, \\widetilde c_t, \\widetilde k_t",
      "production, consommation et capital par unité de travail efficace"
     ],
     [
      "A_tL_t",
      "travail efficace (nombre de travailleurs × productivité)"
     ]
    ],
    "effects": [
     "Si le capital K_t croît moins vite que A_tL_t ⇒ k̃ baisse (dilution) ; s'il croît plus vite ⇒ k̃ augmente."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "On compare des PIB en « euros par habitant » plutôt qu'en milliards. Ainsi, la taille du pays ne brouille pas la comparaison.\n\nIci, on fait la même chose, mais en corrigeant en plus de la productivité.",
  "graphs": [
   "solow_exogenous"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLe modèle tient en deux équations ; pour le résoudre, on divise tout par le « travail efficace ».\n\n#### Les deux équations fondamentales\n**Les deux équations fondamentales** du modèle sont :\n1. **Fonction de production :** \\(Y_t=K_t^{\\alpha}(A_tL_t)^{1-\\alpha}\\).\n2. **Accumulation du capital physique :** \\(K_{t+1}=(1-\\delta)K_t+sY_t\\).\n   - Le premier terme est la **partie qui reste** après l'usure.\n   - Le second est l'**investissement** (\\(I_t = S_t\\)).\n\n#### La technique de résolution\n**Technique de résolution :**\n- Le modèle a des variables qui croissent sans cesse : \\(K\\), \\(Y\\), \\(A\\), \\(L\\). C'est difficile à étudier.\n- On **recale les variables** : on les exprime en **grandeur par unité de travail efficace** (forme « intensive »). Concrètement, on divise par \\(A_tL_t\\).\n- Le but : « dans l'espoir de **stationnariser** le modèle dynamique », c'est-à-dire obtenir des variables qui, à la fin, ne bougent plus.\n\n> **Imagine que tu regardes un train depuis un autre train qui roule à la même vitesse.** Le premier train semble immobile. Diviser par \\(A_tL_t\\), c'est « rouler avec » la croissance pour voir ce qui reste immobile.\n\n#### Les étapes\n1. On exprime le modèle en forme intensive.\n2. On résout l'**équilibre stationnaire de long terme** → c'est le concept de **sentier de croissance équilibrée (SCE)**.\n3. On résout pour les **trajectoires hors état stationnaire** (le chemin avant d'arriver à l'équilibre).",
  "short": "Le modèle tient en deux équations ; pour le résoudre, on divise tout par le « travail efficace ».",
  "graph": "solow_exogenous"
 },
 {
  "id": "3.1.8",
  "title": "Les deux équations fondamentales en forme intensive",
  "type": "point",
  "formulas": [
   {
    "title": "Production en forme intensive",
    "tex": "\\widetilde y_t=\\widetilde k_t^{\\alpha}",
    "intuition": "La production par unité de travail efficace augmente avec le capital par unité de travail efficace, mais de moins en moins vite (α < 1).",
    "read": "« y tilde égale k tilde puissance α. »",
    "vars": [
     [
      "\\widetilde y_t",
      "production par unité de travail efficace"
     ],
     [
      "\\widetilde k_t",
      "capital par unité de travail efficace"
     ],
     [
      "\\alpha",
      "élasticité de la production au capital"
     ]
    ],
    "effects": [
     "↑ k̃_t ⇒ ↑ ỹ_t (concave).",
     "↑ α ⇒ ỹ plus élevée pour k̃ > 1 (le capital compte plus)."
    ],
    "example": ""
   },
   {
    "title": "Accumulation du capital par unité de travail efficace",
    "tex": "\\widetilde k_{t+1}=\\frac{(1-\\delta)\\,\\widetilde k_t}{(1+g)(1+n)}+\\frac{s\\,\\widetilde k_t^{\\alpha}}{(1+g)(1+n)}",
    "intuition": "Le capital de demain par unité de travail efficace = (capital non usé + épargne) divisé par la croissance du travail efficace (dilution).",
    "read": "« k tilde de demain égale (capital non usé plus épargne), le tout divisé par (1 + g)(1 + n). »",
    "vars": [
     [
      "(1-\\delta)\\widetilde k_t",
      "capital qui reste après obsolescence"
     ],
     [
      "s\\widetilde k_t^{\\alpha}",
      "épargne (investissement)"
     ],
     [
      "(1+g)(1+n)",
      "facteur de dilution : le travail efficace augmente à ce rythme"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ k̃_{t+1} (plus d'investissement).",
     "↑ δ ⇒ ↓ k̃_{t+1} (plus d'usure).",
     "↑ n ou ↑ g ⇒ ↓ k̃_{t+1} (le capital doit se partager entre plus de travail efficace)."
    ],
    "example": "α = 1/3, s = 0,2, δ = 0,05, n = 0,01, g = 0,02, k̃_t = 1. Capital qui reste : 0,95 × 1 = 0,95. Épargne : 0,2 × 1^{1/3} = 0,2. Dilution : 1,02 × 1,01 = 1,0302. Donc k̃_{t+1} = (0,95 + 0,2)/(1,02×1,01) = 1,15/1,0302 ≈ 1,116."
   },
   {
    "title": "Loi de mouvement du capital intensif",
    "tex": "\\widetilde k_{t+1}-\\widetilde k_t=\\frac{s\\,\\widetilde k_t^{\\alpha}}{(1+n)(1+g)}-\\frac{n+g+\\delta}{(1+n)(1+g)}\\,\\widetilde k_t\\qquad\\text{(en posant }n\\times g\\approx0\\text{)}",
    "intuition": "Le capital intensif augmente quand l'épargne s·k̃^α dépasse ce qu'il faut pour compenser l'usure et la dilution, (n+g+δ)·k̃.",
    "read": "« La variation de k tilde égale l'épargne moins l'investissement de remplacement, le tout divisé par (1 + n)(1 + g). »",
    "vars": [
     [
      "\\Delta\\widetilde k_t=\\widetilde k_{t+1}-\\widetilde k_t",
      "variation du capital par unité de travail efficace"
     ],
     [
      "s\\widetilde k_t^{\\alpha}",
      "investissement (épargne)"
     ],
     [
      "(n+g+\\delta)\\widetilde k_t",
      "investissement « de remplacement » (usure δ + dilution par n et g)"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ Δk̃_t (plus d'accumulation).",
     "↑ n, ↑ g ou ↑ δ ⇒ ↓ Δk̃_t.",
     "Δk̃_t > 0 si s·k̃^α > (n+g+δ)·k̃ (le capital s'accumule) ; Δk̃_t < 0 dans le cas inverse."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Tu remplis une baignoire avec un robinet (l'épargne).\n\n- Il y a une fuite (l'usure δ).\n- Et en même temps, la baignoire s'agrandit (n, g), ce qui fait baisser le niveau.\n\nLe niveau monte tant que le robinet remplit plus vite que ce qui fuit et que ce qui « dilue ».",
  "graphs": [
   "solow_phase"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Calcul de l'accumulation en forme intensive (à savoir refaire)",
    "steps": [
     {
      "text": "On part de l'accumulation du capital : capital de demain = capital qui reste + épargne.",
      "tex": "K_{t+1}=(1-\\delta)K_t+sY_t"
     },
     {
      "text": "On divise tout par A_tL_t (le travail efficace d'aujourd'hui). À droite, K_t/(A_tL_t) donne k̃_t et Y_t/(A_tL_t) donne ỹ_t.",
      "tex": "\\frac{K_{t+1}}{A_tL_t}=(1-\\delta)\\widetilde k_t+s\\widetilde y_t"
     },
     {
      "text": "Problème : à gauche, on veut k̃_{t+1}, qui est divisé par le travail efficace de DEMAIN. On multiplie et on divise par A_{t+1}L_{t+1}. Comme A_{t+1}L_{t+1}=(1+g)(1+n)A_tL_t :",
      "tex": "\\frac{K_{t+1}}{A_tL_t}=\\frac{K_{t+1}}{A_{t+1}L_{t+1}}\\cdot\\frac{A_{t+1}L_{t+1}}{A_tL_t}=(1+g)(1+n)\\,\\widetilde k_{t+1}"
     },
     {
      "text": "On remplace le côté gauche par ce qu'on vient de trouver :",
      "tex": "(1+g)(1+n)\\,\\widetilde k_{t+1}=(1-\\delta)\\widetilde k_t+s\\widetilde y_t"
     },
     {
      "text": "Puisque ỹ_t = k̃_t^α, on remplace ỹ_t, puis on divise les deux côtés par (1+g)(1+n) :",
      "tex": "\\widetilde k_{t+1}=\\frac{(1-\\delta)\\widetilde k_t}{(1+g)(1+n)}+\\frac{s\\widetilde k_t^{\\alpha}}{(1+g)(1+n)}"
     }
    ]
   },
   {
    "title": "Loi de mouvement : de l'accumulation à Δk̃",
    "steps": [
     {
      "text": "On soustrait k̃_t des deux côtés, pour obtenir la variation. On met tout sur le même dénominateur :",
      "tex": "\\widetilde k_{t+1}-\\widetilde k_t=\\frac{s\\widetilde k_t^{\\alpha}}{(1+n)(1+g)}+\\frac{(1-\\delta)\\widetilde k_t}{(1+n)(1+g)}-\\widetilde k_t"
     },
     {
      "text": "On regroupe les termes en k̃_t (on les met ensemble) :",
      "tex": "=\\frac{s\\widetilde k_t^{\\alpha}}{(1+n)(1+g)}-\\frac{(1+n)(1+g)-(1-\\delta)}{(1+n)(1+g)}\\,\\widetilde k_t"
     },
     {
      "text": "On simplifie : 1−δ−(1+n)(1+g) ≈ −(n+g+δ), puisqu'on suppose n×g ≈ 0 (le produit de deux petits nombres est minuscule).",
      "tex": "\\widetilde k_{t+1}-\\widetilde k_t=\\frac{s\\widetilde k_t^{\\alpha}}{(1+n)(1+g)}-\\frac{n+g+\\delta}{(1+n)(1+g)}\\,\\widetilde k_t"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "#### En une phrase\nOn réécrit les deux équations du modèle « par unité de travail efficace » : ça donne une seule équation qui dit comment le capital intensif \\(\\widetilde k\\) évolue.\n\n#### 1. La production\n**La fonction de production devient** \\(\\widetilde y_t=\\widetilde k_t^{\\alpha}\\).\n\nC'est une courbe **concave** : elle monte, mais de plus en plus doucement.\n\n#### 2. L'accumulation du capital\n**L'accumulation du capital par unité de travail efficace :**\n\\[\\widetilde k_{t+1}=\\dfrac{(1-\\delta)\\widetilde k_t}{(1+g)(1+n)}+\\dfrac{s\\widetilde k_t^{\\alpha}}{(1+g)(1+n)}\\]\n\n**Calcul à savoir faire pour les exercices et l'examen !** (la démonstration est plus bas, pas à pas)\n\n#### Comprendre cette formule en trois idées\n**Intuitions pour l'accumulation :**\n- a) **L'épargne** (\\(s\\widetilde y_t=s\\widetilde k_t^{\\alpha}\\)) est « **transportée** » en \\(t+1\\) : ce qu'on met de côté aujourd'hui devient des machines demain.\n- b) **Le capital non usé** est lui aussi « **transporté** » en \\(t+1\\) : c'est le \\(1-\\delta\\) au numérateur.\n- c) **La dilution.** Tout ce capital transporté depuis \\(t\\) est « **dilué** », car le travail efficace augmente au rythme \\((1+g)(1+n)\\). C'est le dénominateur des 2 termes de droite.\n\n> **Imagine un sirop dans un verre.** Tu ajoutes du sirop (l'épargne), un peu s'évapore (l'usure δ). Mais on ajoute aussi de l'eau dans le verre (plus de travailleurs, plus de technologie). Le sirop est donc dilué.\n\n#### La loi de mouvement\n**Loi de mouvement du capital intensif :** on retranche \\(\\widetilde k_t\\) des deux côtés.\n\nOn obtient la variation du capital intensif, \\(\\Delta\\widetilde k_t\\). C'est la « loi de mouvement » qui **gouverne la « variable d'état » \\(\\widetilde k_t\\)** de cette économie.\n\nVariable d'état → si on la connaît aujourd'hui, on peut connaître toute la dynamique future de notre économie.\n\n#### Ce qu'il faut savoir sur cette loi\n- Elle caractérise un **système dynamique non-linéaire de dimension 1** : une seule variable, mais une équation « courbe » (avec une puissance α).\n- **État stationnaire :** \\(\\widetilde k_{t+1}-\\widetilde k_t=0\\) → on peut le résoudre de façon **graphique et analytique** (avec un calcul).\n- **Hors état stationnaire :** \\(\\widetilde k_{t+1}-\\widetilde k_t\\neq0\\) → résolution **graphique uniquement**, car le système est non-linéaire.\n- La **linéarisation** du système (= approximation du 1er ordre, on remplace la courbe par une droite) permet d'obtenir des solutions analytiques. C'est hors-programme.",
  "short": "On réécrit les deux équations du modèle « par unité de travail efficace » :",
  "graph": "solow_phase"
 },
 {
  "id": "3.1.9",
  "title": "Diagramme de phase",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "C'est comme une balle dans un bol : où que l'économie démarre, elle roule vers le fond (k̃*).\n\n- Un pays pauvre en capital accumule vite.\n- Un pays déjà équipé ne fait plus que compenser l'usure.",
  "graphs": [
   "solow_phase"
  ],
  "figs": [
   {
    "src": "img/c3-phase.jpg",
    "caption": "Diagramme de phase du cours",
    "note": "Le système ne bouge plus à l'état stationnaire, et cet état est stable."
   }
  ],
  "proofs": [],
  "remember": [
   "Intersection de s·k̃^α et (n+g+δ)·k̃ = état stationnaire k̃*.",
   "À gauche : Δk̃ > 0 ; à droite : Δk̃ < 0 ⇒ état stationnaire stable."
  ],
  "explanation": "#### En une phrase\nLe diagramme de phase est un dessin qui montre vers où va le capital intensif, et où il s'arrête.\n\n**Représenter graphiquement notre système dynamique.** Ce système non linéaire de dimension 1 permet d'analyser la **stabilité de l'état stationnaire**.\n\n#### Ce qu'il y a sur le dessin\nEn abscisse (horizontal) : \\(\\widetilde k\\). En ordonnée (vertical) : \\(\\widetilde y\\). On trace trois courbes :\n1. la courbe de **production** \\(\\widetilde y_t=\\widetilde k_t^{\\alpha}\\) (orange) ;\n2. la courbe d'**épargne/investissement** \\(s\\widetilde k_t^{\\alpha}\\) (verte). Elle est en dessous de la production car \\(s<1\\) ;\n3. la droite de **remplacement** \\((n+g+\\delta)\\widetilde k_t\\) (bleue) : ce qu'il faut investir juste pour compenser l'usure et la dilution.\n\n#### Comment le lire\n**Lecture :**\n- **À gauche de \\(\\widetilde k^*\\)** (par exemple au point de départ \\((\\widetilde k_0,\\widetilde y_0)\\)) : l'épargne est au-dessus de la droite → \\(\\Delta\\widetilde k>0\\). Le capital s'accumule : flèche vers la droite.\n- **À droite de \\(\\widetilde k^*\\)** : l'épargne est en dessous de la droite → \\(\\Delta\\widetilde k<0\\). Le capital diminue : flèche vers la gauche.\n- **Au point d'intersection** \\((\\widetilde k^*,\\widetilde y^*)\\) : **le système ne bouge plus : état stationnaire**. Et il est **stable** : de chaque côté, les flèches ramènent vers lui.\n- **La consommation :** l'écart vertical entre \\(\\widetilde y^*\\) et \\(s\\widetilde k^{*\\alpha}\\) est la **consommation** par unité de travail efficace (ce qu'on produit moins ce qu'on épargne).\n\n!> Les deux côtés poussent vers \\(\\widetilde k^*\\) : où qu'on parte, on finit à l'état stationnaire.",
  "short": "Le diagramme de phase est un dessin qui montre vers où va le capital intensif, et où il s'arrête.",
  "graph": "solow_phase"
 },
 {
  "id": "3.1.10",
  "title": "L'état stationnaire (long terme ≳ 25 ans)",
  "type": "point",
  "formulas": [
   {
    "title": "Capital intensif d'état stationnaire",
    "tex": "\\widetilde k^*=\\left(\\frac{s}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}",
    "intuition": "À long terme, le capital par unité de travail efficace est d'autant plus élevé que l'on épargne beaucoup et que l'usure et la dilution sont faibles. Plus de robinet, moins de fuite : la baignoire est plus remplie.",
    "read": "« k tilde étoile égale s divisé par (n + g + δ), le tout à la puissance 1 sur (1 − α). »",
    "vars": [
     [
      "\\widetilde k^*",
      "capital par unité de travail efficace d'état stationnaire (le niveau où le capital ne bouge plus)"
     ],
     [
      "s",
      "taux d'épargne (la part du revenu qu'on met de côté)"
     ],
     [
      "n, g",
      "croissances de la population et de la technologie"
     ],
     [
      "\\delta",
      "taux de dépréciation (la vitesse d'usure des machines)"
     ],
     [
      "\\alpha",
      "part du capital (l'importance des machines dans la production)"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ k̃* : plus d'épargne, plus de capital à l'équilibre.",
     "↑ n, ↑ g, ↑ δ ⇒ ↓ k̃* : plus de dilution ou d'usure, donc moins de capital par unité de travail efficace.",
     "↑ α ⇒ ↑ k̃* si s > n+g+δ (c'est le cas usuel) : le capital se reproduit plus facilement quand sa productivité décroît lentement."
    ],
    "example": "On prend s = 0,2 ; n + g + δ = 0,08 ; α = 1/3. D'abord s/(n+g+δ) = 0,2/0,08 = 2,5. L'exposant vaut 1/(1 − 1/3) = 1,5. Donc k̃* = (2,5)^{1,5} ≈ 3,95."
   },
   {
    "title": "Capital par tête de long terme",
    "tex": "\\widetilde k_t=\\frac{k_t}{A_t}\\;\\Rightarrow\\;k_t^*=A_t\\,\\widetilde k^*=A_t\\times\\left(\\frac{s}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}",
    "intuition": "Pour revenir au capital par tête (pas par unité efficace), on multiplie par la technologie A_t. Comme A_t croît au taux g, le capital par tête grandit lui aussi au taux g.",
    "read": "« Comme k tilde vaut k divisé par A, le capital par tête vaut A fois k tilde étoile. »",
    "vars": [
     [
      "k_t^*",
      "capital par tête de LT (le capital de chaque personne, à long terme)"
     ],
     [
      "A_t",
      "technologie (le savoir-faire, qui progresse au taux g)"
     ]
    ],
    "effects": [
     "↑ A_t ⇒ ↑ k_t^* (proportionnellement : si A double, k* double).",
     "Les effets de s, n, δ sont les mêmes que sur k̃*."
    ],
    "example": ""
   },
   {
    "title": "Production et consommation par tête de long terme",
    "tex": "y_t^*=A_t^{1-\\alpha}k_t^{*\\alpha}=A_t\\times\\left(\\frac{s}{n+g+\\delta}\\right)^{\\frac{\\alpha}{1-\\alpha}}\\qquad\\text{et}\\qquad c_t^*=(1-s)\\,y_t^*",
    "intuition": "Le revenu par tête à l'état stationnaire dépend de la technologie A_t et du rapport s/(n+g+δ). La consommation est la part (1−s) de ce revenu : ce qu'on n'épargne pas, on le consomme.",
    "read": "« Le revenu par tête est A fois (s sur n + g + δ) puissance α sur (1 − α) ; la consommation est la part 1 − s de ce revenu. »",
    "vars": [
     [
      "y_t^*",
      "production par tête de LT (le revenu de chaque personne)"
     ],
     [
      "c_t^*",
      "consommation par tête de LT (ce que chacun dépense pour vivre)"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ y_t^* (plus de capital) mais ↓ la part (1−s) consommée.",
     "↑ n ⇒ ↓ y_t^* : la population croît plus vite que le capital, qui se dilue (se répartit entre plus de monde).",
     "↑ δ ⇒ ↓ y_t^* : usure plus rapide.",
     "↑ A_t ⇒ ↑ y_t^* proportionnellement."
    ],
    "example": "Avec s = 0,2 ; n+g+δ = 0,08 ; α = 1/3 : l'exposant α/(1−α) vaut 0,5, donc (2,5)^{0,5} ≈ 1,58 → y* = 1,58 A_t. La consommation est 80 % de ce revenu : c* = 0,8 × 1,58 ≈ 1,26 A_t."
   },
   {
    "title": "Taux de croissance de long terme",
    "tex": "g_y^*=\\frac{d\\log y_t^*}{dt}=\\frac{d}{dt}\\left[\\log A_t+\\frac{\\alpha}{1-\\alpha}\\log\\frac{s}{n+g+\\delta}\\right]=\\frac{d}{dt}\\log A_t=g",
    "intuition": "À long terme, le revenu par tête croît au rythme du progrès technique g, quel que soit le taux d'épargne s ou la croissance de la population n.",
    "read": "« La vitesse de croissance du revenu par tête à long terme est égale à g. »",
    "vars": [
     [
      "g_y^*",
      "taux de croissance de LT du revenu par tête"
     ],
     [
      "g",
      "taux de croissance de la technologie"
     ]
    ],
    "effects": [
     "↑ g ⇒ ↑ g_y^* : seule la technologie fait croître durablement le revenu par tête.",
     "↑ s ou ↑ n ⇒ aucun effet sur g_y^* (seulement sur le niveau)."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "- \\(y_t^*\\) est un **niveau qui croît** à la vitesse g.\n- \\(\\widetilde k^*\\) (sans \\(A_t\\)) est un **niveau constant**.\n\nNe pas confondre « par unité de travail efficace » (avec le tilde ~) et « par tête » (sans tilde).",
  "example": "Un pays double son taux d'épargne : il passe de 10 % à 20 %.\n\n- Il devient **durablement plus riche** : son niveau de revenu monte.\n- Mais il ne croîtra pas durablement plus vite.\n\nÀ long terme, c'est la technologie qui fixe la vitesse.",
  "graphs": [
   "solow_phase"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Calcul du capital intensif d'état stationnaire",
    "steps": [
     {
      "text": "On part de la condition d'équilibre : à l'état stationnaire, l'épargne couvre exactement le remplacement (usure) et la dilution (plus de travailleurs, plus de technologie).",
      "tex": "s\\,\\widetilde k^{*\\alpha}=(n+g+\\delta)\\,\\widetilde k^*"
     },
     {
      "text": "On veut isoler k̃*. On divise les deux côtés par s et par k̃*. À gauche, k̃*^α divisé par k̃* donne k̃*^(α−1) (on soustrait les exposants).",
      "tex": "\\widetilde k^{*\\,\\alpha-1}=\\frac{n+g+\\delta}{s}"
     },
     {
      "text": "Il reste à se débarrasser de l'exposant α − 1. On élève à la puissance 1/(1−α), en inversant la fraction (car un exposant négatif « retourne » la fraction).",
      "tex": "\\widetilde k^*=\\left(\\frac{s}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}"
     }
    ]
   },
   {
    "title": "Le taux de croissance de LT ne dépend ni de s ni de n",
    "steps": [
     {
      "text": "On prend le log de y*_t. Le log transforme les multiplications en additions, ce qui rend le calcul facile.",
      "tex": "\\log y_t^*=\\log A_t+\\frac{\\alpha}{1-\\alpha}\\log\\!\\left(\\frac{s}{n+g+\\delta}\\right)"
     },
     {
      "text": "Le deuxième terme est constant dans le temps : s, n, g et δ ne changent pas. On dérive par rapport au temps (on regarde à quelle vitesse ça bouge). Un terme constant a une dérivée nulle, il disparaît. Il ne reste que la vitesse de la technologie, g.",
      "tex": "g_y^*=\\frac{d\\log y_t^*}{dt}=\\frac{d}{dt}\\left[\\log A_t+\\frac{\\alpha}{1-\\alpha}\\log\\frac{s}{n+g+\\delta}\\right]=\\frac{d}{dt}\\log A_t=g"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "#### En une phrase\nAprès très longtemps (au moins 25 ans environ), le capital par unité de travail efficace \\(\\widetilde k\\) **ne bouge plus** : on dit que l'économie est à son **état stationnaire** \\(\\widetilde k^*\\).\n\n#### Imagine…\n> **Imagine une baignoire.** Le robinet, c'est l'épargne qui ajoute du capital. La bonde, c'est l'usure des machines et la dilution entre plus de travailleurs.\n> Quand l'eau qui entre est exactement égale à l'eau qui sort, le niveau reste le même. C'est ça, l'état stationnaire.\n\n#### Comment on le trouve\nLe cours parle de **caractérisation de l'état stationnaire \\(\\widetilde k^*\\) de très long terme (LT)**. « Caractériser », ici, c'est simplement trouver la condition qui le définit.\n\n« Ne plus bouger », en maths, c'est dire que la variation est nulle. On pose donc :\n\\[\\widetilde k_{t+1}-\\widetilde k_t=0\\]\n\nDonc la valeur de demain est égale à celle d'aujourd'hui : \\(\\widetilde k_{t+1}=\\widetilde k_t=\\widetilde k^*\\).\n\nÀ l'état stationnaire, ce qu'on épargne remplace **exactement** ce qui disparaît :\n\\[s\\widetilde k^{*\\alpha}=(n+g+\\delta)\\widetilde k^*\\]\n\n- À gauche, \\(s\\widetilde k^{*\\alpha}\\) : l'épargne (l'eau du robinet).\n- À droite, \\((n+g+\\delta)\\widetilde k^*\\) : ce qu'on perd par la croissance de la population \\(n\\), le progrès technique \\(g\\) et l'usure \\(\\delta\\) (l'eau qui part par la bonde).\n\n#### Revenir au capital « par tête »\nAttention : \\(\\widetilde k\\) est un capital **par unité de travail efficace** (on divise aussi par la technologie). Ce n'est pas encore le capital de chaque personne.\n\nPour obtenir le **capital par tête de LT** (et non par unité de travail efficace), on remultiplie par la technologie :\n\\[k^*_t=A_t\\widetilde k^*\\]\n\nPourquoi ? Parce que, par définition, \\(\\widetilde k_t=k_t/A_t\\). Il suffit donc de multiplier les deux côtés par \\(A_t\\).\n\nDe ce capital découlent (on peut en déduire) le **produit par tête** et la **consommation par tête** de LT.\n\n#### Ce qu'on apprend sur le revenu par tête \\(y_t^*\\)\n- \\(y_t^*\\) **diminue avec le taux de croissance de la population et le taux d'obsolescence du capital** (annotation du cours). L'obsolescence, c'est le fait que les machines s'usent ou deviennent dépassées (\\(\\delta\\)).\n- En fait, il dépend de ce terme : \\(\\left(\\frac{s}{n+g+\\delta}\\right)\\). Plus l'épargne \\(s\\) est grande par rapport aux « fuites » \\(n+g+\\delta\\), plus on est riche.\n\n#### Un autre nom : le sentier de croissance équilibrée\nOn parle aussi de **sentier de croissance équilibrée (SCE)**.\n\nPourquoi « croissance » alors que \\(\\widetilde k^*\\) est fixe ? Parce que **les 3 variables croissent au même taux \\(g\\)** : le capital par tête, le produit par tête et la consommation par tête.\n\nCe \\(g\\), c'est le rythme du progrès technique (PT). Il est **exogène**, c'est-à-dire qu'il vient de l'extérieur du modèle : le modèle ne l'explique pas.\n\n!> À LT (état stationnaire), \\(s\\) et \\(n\\) affectent le **niveau** de la production par tête, mais pas son **taux de croissance** ! Seul le progrès technique \\(g\\) fait grandir le revenu par tête durablement.",
  "short": "Après très longtemps (au moins 25 ans environ), le capital par unité de travail efficace ne bouge plus :",
  "graph": "solow_phase"
 },
 {
  "id": "3.1.11",
  "title": "Le sentier de croissance équilibrée SCE (long terme ≳ 25 ans)",
  "type": "point",
  "formulas": [
   {
    "title": "Taux de croissance sur le SCE : variables par tête",
    "tex": "g_y=g_k=g_c=g_A=g",
    "intuition": "Sur le SCE, le revenu, le capital et la consommation par tête croissent tous au rythme du progrès technique.",
    "read": "« Les croissances du revenu, du capital et de la consommation par tête sont toutes égales à g. »",
    "vars": [
     [
      "g_y, g_k, g_c",
      "taux de croissance du revenu, du capital et de la consommation par tête"
     ],
     [
      "g_A",
      "taux de croissance de la technologie"
     ]
    ],
    "effects": [
     "↑ g ⇒ ↑ croissance de toutes les variables par tête.",
     "↑ s ou ↑ n ⇒ aucun effet sur ces taux (seulement sur les niveaux)."
    ],
    "example": ""
   },
   {
    "title": "Taux de croissance sur le SCE : variables agrégées",
    "tex": "g_Y=g_K=g_C=g_A+n=g+n",
    "intuition": "Les variables totales (non par tête) croissent aussi de la croissance de la population.",
    "read": "« Les croissances de la production, du capital et de la consommation totales sont égales à g plus n. »",
    "vars": [
     [
      "g_Y, g_K, g_C",
      "taux de croissance de la production, du capital et de la consommation totales"
     ],
     [
      "n",
      "croissance de la population"
     ]
    ],
    "effects": [
     "↑ n ⇒ ↑ g_Y (le PIB total croît plus vite) mais pas g_y (le PIB par tête).",
     "↑ g ⇒ ↑ g_Y et ↑ g_y."
    ],
    "example": "g = 2 %, n = 1 % : le PIB total croît de ≈ 2 % + 1 % = 3 %, le PIB par tête de 2 %."
   },
   {
    "title": "Rendement du capital et salaires sur le SCE",
    "tex": "r_t=\\alpha\\,\\frac{Y_t}{K_t}=\\text{constante}\\qquad\\text{et}\\qquad w_t=(1-\\alpha)\\frac{Y_t}{L_t}\\;\\text{croît au taux }g",
    "intuition": "Comme Y et K croissent au même rythme, le rendement du capital ne change pas ; les salaires augmentent avec la productivité.",
    "read": "« Le rendement du capital reste constant ; le salaire grandit au taux g. »",
    "vars": [
     [
      "r_t",
      "rendement réel du capital"
     ],
     [
      "w_t",
      "salaire réel"
     ]
    ],
    "effects": [
     "↑ g ⇒ ↑ croissance des salaires.",
     "Aucune tendance de r_t : cohérent avec les faits 5.1 et 5.2."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Une économie croît de 2 % par tête, avec 1 % de population en plus.\n\n- Son PIB total croît de 3 %.\n- Le rapport capital/production reste le même.\n- Donc le rendement du capital reste stable, comme dans les données.",
  "graphs": [
   "solow_sce"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nSur le **sentier de croissance équilibrée (SCE)**, tout grandit au même rythme constant, comme une famille où chacun grandit exactement à la même vitesse.\n\n#### La définition\nQuand \\(Y_t\\), \\(K_t\\) et \\(C_t\\) (ou \\(y_t\\), \\(k_t\\) et \\(c_t\\)) **croissent au même taux, constant**, on parle de **sentier de croissance équilibrée (SCE)**.\n\n#### La croissance des variables par tête\nAvec un progrès technique exogène, le SCE donne le **taux de croissance de LT des variables par tête** :\n\\[g_y=g_k=g_c=g_A=g\\]\n\nEn mots : le revenu, le capital et la consommation par tête grandissent tous au rythme \\(g\\) de la technologie.\n\n#### La croissance des variables totales\nLa population croît au taux \\(n\\). On en déduit le taux de croissance de LT des **variables agrégées** (totales) :\n\\[g_Y=g_K=g_C=g_A+n=g+n\\]\n\nPourquoi ? Total = par tête × population. Les croissances s'additionnent : \\(g + n\\).\n\n#### Le SCE colle aux faits stylisés\n**Le SCE vérifie les faits stylisés :**\n- \\(Y_t\\) et \\(K_t\\) croissent au même taux, donc \\(r_t=\\alpha(Y_t/K_t)=\\) constante (faits 5.1 et 5.2).\n- \\(y_t\\) croît à un rythme constant car \\(g_y=g_A>0\\) (fait 5.3).\n- **Corollaire** (conséquence directe) : les salaires \\(w_t=(1-\\alpha)\\frac{Y_t}{L_t}\\) augmentent au taux \\(g\\).",
  "short": "Sur le sentier de croissance équilibrée (SCE), tout grandit au même rythme constant, comme une famille où chacun grandit exactement à la même vitesse.",
  "graph": "solow_sce"
 },
 {
  "id": "3.1.12",
  "title": "Règle d'or sur le SCE",
  "type": "point",
  "formulas": [
   {
    "title": "Capital de la règle d'or",
    "tex": "\\max\\widetilde c^*=\\widetilde k^{*\\alpha}-s\\widetilde k^{*\\alpha}=\\widetilde k^{*\\alpha}-(\\delta+n+g)\\widetilde k^*\\;\\longrightarrow\\;\\widetilde k^{*OR}=\\left(\\frac{\\alpha}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}",
    "intuition": "Le meilleur stock de capital (pour consommer le plus possible à long terme) est atteint quand la productivité marginale du capital égale n+g+δ.",
    "read": "« Le capital de la règle d'or égale α divisé par (n + g + δ), le tout puissance 1 sur (1 − α). »",
    "vars": [
     [
      "\\widetilde c^*",
      "consommation de LT par unité efficace"
     ],
     [
      "\\widetilde k^{*OR}",
      "capital intensif de la règle d'or"
     ]
    ],
    "effects": [
     "↑ α ⇒ ↑ k̃*^{OR} (le capital est plus productif, on veut davantage de capital).",
     "↑ (n+g+δ) ⇒ ↓ k̃*^{OR}."
    ],
    "example": ""
   },
   {
    "title": "Taux d'épargne de la règle d'or",
    "tex": "s^{OR}=\\alpha",
    "intuition": "Le taux d'épargne qui permet de consommer le plus possible à long terme est égal à la part du capital dans le revenu.",
    "read": "« Le taux d'épargne de la règle d'or égale α. »",
    "vars": [
     [
      "s^{OR}",
      "taux d'épargne de la règle d'or"
     ],
     [
      "\\alpha",
      "part du capital (~1/3)"
     ]
    ],
    "effects": [
     "Si s < α : épargner plus augmente la consommation de long terme (on est en « sous-épargne »).",
     "Si s > α : épargner plus la réduit (sur-accumulation de capital) : il vaut mieux épargner moins."
    ],
    "example": "α = 1/3 : le taux d'épargne optimal pour consommer au maximum à long terme est 33 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "- Si tu mets 5 % de ton salaire de côté, tu consommes beaucoup aujourd'hui, mais tu auras peu à long terme.\n- Si tu mets 95 %, tu auras un gros capital, mais plus rien à consommer.\n\nEntre les deux, il existe un optimum.",
  "graphs": [
   "solow_golden"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Maximiser la consommation de long terme",
    "steps": [
     {
      "text": "On écrit la consommation de LT par unité efficace : la production moins l'épargne. À l'état stationnaire, l'épargne égale le remplacement (n+g+δ)k̃*.",
      "tex": "\\widetilde c^*=\\widetilde k^{*\\alpha}-s\\widetilde k^{*\\alpha}=\\widetilde k^{*\\alpha}-(\\delta+n+g)\\widetilde k^*"
     },
     {
      "text": "On la maximise par rapport à k̃* : on cherche où la dérivée est nulle (le sommet de la courbe). La dérivée de k̃*^α est α k̃*^(α−1).",
      "tex": "\\alpha\\widetilde k^{*\\alpha-1}=n+g+\\delta\\;\\Rightarrow\\;\\widetilde k^{*OR}=\\left(\\frac{\\alpha}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}"
     },
     {
      "text": "Version avec s : on prend le log de la consommation (c'est plus simple à dériver) et on maximise par rapport à s.",
      "tex": "\\max_s\\log\\widetilde c^*=\\log(1-s)+\\frac{\\alpha}{1-\\alpha}\\bigl[\\log s-\\log(n+g+\\delta)\\bigr]"
     },
     {
      "text": "Condition du premier ordre (CPO) : on met la dérivée par rapport à s égale à zéro.",
      "tex": "-\\frac{1}{1-s}+\\frac{\\alpha}{1-\\alpha}\\cdot\\frac{1}{s}=0"
     },
     {
      "text": "On résout : on fait un produit en croix, puis on simplifie.",
      "tex": "\\alpha(1-s)=(1-\\alpha)s\\;\\Rightarrow\\;s=\\alpha\\qquad(s^{OR}=\\alpha)"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "#### En une phrase\nLa « règle d'or » donne le taux d'épargne qui permet de **consommer le plus possible** à long terme : il faut épargner une part égale à α.\n\n#### La question\n**Quelle est la « meilleure » propension à épargner \\(s\\) ?**\n- Celle qui maximise la production \\(y^*\\) ? Ce serait s = 1 : tout épargner… mais alors on ne mange rien !\n- Celle qui maximise la consommation ?\n\nOn choisit celle qui **maximise la consommation de LT par unité de travail efficace**.\n\n#### Un arbitrage (un choix avec des avantages et des inconvénients)\nPlus de \\(s\\) donne plus de revenu, mais avec une part plus faible réservée à la consommation : c'est un **arbitrage**.\n\n> **Imagine un jardinier.** S'il replante toutes ses graines, il aura un immense jardin mais rien à manger. S'il mange toutes ses graines, il n'aura plus rien l'an prochain. Il y a un juste milieu.\n\n#### La réponse\nOn trouve \\(s^{OR}=\\alpha\\) : **le taux d'épargne de la règle d'or est égal à la part du capital dans le revenu** (≈ 1/3).\n\nOn compare deux stocks de capital :\n- celui de la règle d'or ;\n- celui obtenu avec un \\(s\\) quelconque : \\(\\widetilde k^*=(s/(n+g+\\delta))^{1/(1-\\alpha)}\\).\n\nIls sont égaux quand \\(s=\\alpha\\).",
  "short": "La « règle d'or » donne le taux d'épargne qui permet de consommer le plus possible à long terme :",
  "graph": "solow_golden"
 },
 {
  "id": "3.1.13",
  "title": "Croissance hors SCE (moyen terme ≲ 25 ans)",
  "type": "point",
  "formulas": [
   {
    "title": "Trajectoire du PIB/tête : SCE × ajustement transitoire",
    "tex": "y_t\\equiv A_t\\widetilde y_t=A_t\\widetilde k_t^{\\alpha}=\\underbrace{A_t\\widetilde k^{*\\alpha}}_{=y_t^*}\\times\\left(\\frac{\\widetilde k_t}{\\widetilde k^*}\\right)^{\\alpha}\\;\\Rightarrow\\;y_t=y_t^*\\times\\left(\\frac{\\widetilde k_t}{\\widetilde k^*}\\right)^{\\alpha}",
    "intuition": "Le revenu par tête réel = le revenu du SCE × (écart au capital d'équilibre) élevé à la puissance α. Si k̃_t < k̃*, l'économie est en dessous de son SCE et rattrape.",
    "read": "« Le revenu par tête égale le revenu du SCE fois (k tilde divisé par k tilde étoile) puissance α. »",
    "vars": [
     [
      "y_t^*",
      "revenu par tête sur le SCE"
     ],
     [
      "\\widetilde k_t/\\widetilde k^*",
      "écart du capital intensif à son état stationnaire"
     ]
    ],
    "effects": [
     "Si k̃_t < k̃* ⇒ y_t < y_t^* : l'économie est sous son potentiel et va croître plus vite que g.",
     "Si k̃_t > k̃* ⇒ y_t > y_t^* : elle croîtra moins vite que g.",
     "L'ajustement disparaît en ~20-30 ans."
    ],
    "example": ""
   },
   {
    "title": "Taux de croissance hors SCE",
    "tex": "g_y\\equiv\\frac{\\Delta y_t}{y_t}=\\Delta\\log y_t=\\frac{\\Delta y_t^*}{y_t^*}+\\alpha\\frac{\\Delta\\widetilde k_t}{\\widetilde k_t}=g+\\alpha\\,\\frac{s\\widetilde k_t^{\\alpha-1}-(n+g+\\delta)}{(1+n)(1+g)}=g+\\alpha\\,g_{\\widetilde k}",
    "intuition": "La croissance = croissance du progrès technique + α × croissance transitoire du capital intensif.",
    "read": "« La croissance du revenu par tête égale g plus α fois la croissance du capital intensif. »",
    "vars": [
     [
      "g",
      "croissance du progrès technique (permanente)"
     ],
     [
      "g_{\\widetilde k}",
      "croissance du capital intensif (transitoire, s'annule à l'état stationnaire)"
     ]
    ],
    "effects": [
     "↑ g ⇒ ↑ g_y (permanent).",
     "Si k̃ < k̃* : g_k̃ > 0 ⇒ g_y > g (rattrapage). Si k̃ > k̃* : g_y < g.",
     "Plus l'écart |k̃ − k̃*| est grand, plus la composante transitoire est forte."
    ],
    "example": "g = 2 %, α = 1/3, g_k̃ = +6 %. Alors α × g_k̃ = 6 %/3 = 2 %, et g_y ≈ 2 % + 2 % = 4 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "- Un marathonien qui a pris du retard court plus vite pour revenir dans le peloton.\n- Un coureur déjà dans le groupe garde simplement l'allure g.",
  "graphs": [
   "solow_transition"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Trajectoire du PIB par tête hors SCE",
    "steps": [
     {
      "text": "On écrit y_t avec A_t et k̃_t (par définition, y = A × ỹ et ỹ = k̃^α) :",
      "tex": "y_t\\equiv A_t\\widetilde y_t=A_t\\widetilde k_t^{\\alpha}"
     },
     {
      "text": "On fait apparaître k̃* en multipliant et en divisant par k̃*^α (ça ne change rien à la valeur). La première partie est exactement y_t* :",
      "tex": "=A_t\\widetilde k^{*\\alpha}\\left(\\frac{\\widetilde k_t}{\\widetilde k^*}\\right)^{\\alpha}=y_t^*\\times\\left(\\frac{\\widetilde k_t}{\\widetilde k^*}\\right)^{\\alpha}"
     },
     {
      "text": "On passe aux taux de croissance avec le log (un produit devient une somme de croissances). y* croît à g, le second terme à α fois la croissance de k̃ :",
      "tex": "g_y\\equiv\\frac{\\Delta y_t}{y_t}=\\Delta\\log y_t=\\frac{\\Delta y_t^*}{y_t^*}+\\alpha\\frac{\\Delta\\widetilde k_t}{\\widetilde k_t}=g+\\alpha g_{\\widetilde k}"
     },
     {
      "text": "On remplace g_k̃ grâce à la loi de mouvement (divisée par k̃_t) :",
      "tex": "g_y=g+\\alpha\\,\\frac{s\\widetilde k_t^{\\alpha-1}-(n+g+\\delta)}{(1+n)(1+g)}"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "#### En une phrase\nAvant d'arriver sur le SCE, une économie peut grandir plus vite (si elle a peu de capital) ou moins vite (si elle en a trop) que \\(g\\).\n\n#### La trajectoire du revenu par tête\n**Au SCE, mais aussi en dehors, la trajectoire du PIB/tête est égale à :**\n- le niveau du SCE (\\(y_t^*\\)) ;\n- multiplié par un **ajustement transitoire** \\(\\left(\\widetilde k_t/\\widetilde k^*\\right)^{\\alpha}\\).\n\nCet ajustement **disparaît au bout de ~20-30 ans** : quand \\(\\widetilde k_t\\) arrive à \\(\\widetilde k^*\\), le rapport vaut 1.\n\n#### Le taux de croissance\nAvec l'équation de mouvement du capital et l'analyse du SCE, on obtient le **taux de croissance** :\n\n**taux de croissance = progrès technique + accumulation/décumulation transitoire du capital intensif relativement à \\(\\widetilde k^*\\).**\n\n- « Accumulation » : le capital intensif augmente.\n- « Décumulation » : il diminue.\n\n#### La composante transitoire\n**Composante transitoire :** \\(g_{\\widetilde k}\\gtrless0\\) (elle peut être positive ou négative).\n\nSa **magnitude augmente avec l'écart** \\(\\widetilde k_t-\\widetilde k^*\\) : plus on est loin de l'équilibre, plus elle est forte.",
  "short": "Avant d'arriver sur le SCE, une économie peut grandir plus vite (si elle a peu de capital) ou moins vite (si elle en a trop) que .",
  "graph": "solow_transition"
 },
 {
  "id": "3.1.14",
  "title": "Croissance hors SCE (moyen terme ≲ 25 ans) : composante transitoire",
  "type": "point",
  "formulas": [
   {
    "title": "Taux de croissance du capital intensif",
    "tex": "g_{\\widetilde k}=\\frac{\\widetilde k_{t+1}-\\widetilde k_t}{\\widetilde k_t}=\\frac{s\\widetilde k_t^{\\alpha-1}-(n+g+\\delta)}{(1+n)(1+g)}=\\frac{s\\widetilde k_t^{\\alpha-1}-s\\widetilde k^{*\\alpha-1}}{(1+n)(1+g)}",
    "intuition": "Le capital intensif croît d'autant plus vite qu'il est loin et en dessous de son niveau d'équilibre ; la dernière égalité vient de s·k̃*^{α−1} = n+g+δ.",
    "read": "« La croissance de k tilde égale (s fois k tilde puissance α − 1, moins n + g + δ), divisé par (1 + n)(1 + g). »",
    "vars": [
     [
      "g_{\\widetilde k}",
      "taux de croissance du capital intensif"
     ],
     [
      "s\\widetilde k_t^{\\alpha-1}",
      "productivité moyenne du capital × s (décroissante en k̃)"
     ],
     [
      "s\\widetilde k^{*\\alpha-1}",
      "la même grandeur à l'état stationnaire (= n+g+δ)"
     ]
    ],
    "effects": [
     "↓ k̃_t (plus loin sous k̃*) ⇒ ↑ g_k̃.",
     "↑ s ⇒ ↑ g_k̃ à k̃ donné (et k̃* augmente).",
     "↑ (n+g+δ) ⇒ ↓ g_k̃."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Une usine est détruite par une inondation.\n\n- Au début, elle se reconstruit à toute vitesse : les premières machines rapportent beaucoup.\n- Puis le rythme ralentit, à mesure qu'on retrouve l'équipement d'avant.",
  "graphs": [
   "solow_gk"
  ],
  "figs": [
   {
    "src": "img/c3-g-k.jpg",
    "caption": "Composante transitoire de la croissance (schéma du cours)",
    "note": "À gauche de l'état stationnaire, g_k > 0 ; à droite, g_k < 0."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\n**Composante transitoire de la croissance : accumulation/décumulation du capital intensif.** On la lit sur un graphique simple.\n\n#### Le graphique\nOn trace le taux de croissance du capital intensif \\(g_{\\widetilde k}\\) en fonction de \\(\\widetilde k_t\\). On compare :\n- la courbe \\(s\\widetilde k_t^{\\alpha-1}\\) : elle est **décroissante** (car \\(\\alpha<1\\)) ;\n- la droite horizontale \\((n+g+\\delta)\\) : elle est constante.\n\nElles se coupent à l'**état stationnaire** \\(\\widetilde k^*\\).\n\n#### Comment le lire\n- **À gauche** de \\(\\widetilde k^*\\) : \\(g_{\\widetilde k}>0\\) (accumulation). L'écart entre la courbe et la droite est la vitesse de croissance.\n- **À droite** : \\(g_{\\widetilde k}<0\\) (décumulation).\n- **En** \\(\\widetilde k^*\\) : \\(g_{\\widetilde k}=0\\).\n\n!> Plus on part loin **en dessous** de \\(\\widetilde k^*\\), plus le capital (et donc le revenu) grandit vite.",
  "short": "Composante transitoire de la croissance :",
  "graph": "solow_gk"
 },
 {
  "id": "3.1.15",
  "title": "Trajectoires de moyen terme et convergence vers le SCE",
  "type": "point",
  "formulas": [
   {
    "title": "log du PIB/tête : SCE + ajustement",
    "tex": "\\log y_t=\\log y_t^*+\\alpha\\log\\frac{\\widetilde k_t}{\\widetilde k^*}\\qquad\\text{avec}\\qquad\\log y_t^*=\\log A_t+\\frac{\\alpha}{1-\\alpha}\\log\\!\\left(\\frac{s}{n+g+\\delta}\\right)",
    "intuition": "Le log du revenu est la somme d'une droite de pente g (le SCE) et d'un terme d'ajustement qui disparaît avec le temps.",
    "read": "« Le log du revenu égale le log du revenu du SCE plus α fois le log de l'écart k tilde sur k tilde étoile. »",
    "vars": [
     [
      "\\log y_t^*",
      "droite du SCE, de pente g"
     ],
     [
      "\\alpha\\log(\\widetilde k_t/\\widetilde k^*)",
      "ajustement transitoire (disparaît)"
     ],
     [
      "\\frac{\\alpha}{1-\\alpha}\\log\\frac{s}{n+g+\\delta}",
      "terme constant : il décale la droite vers le haut ou vers le bas"
     ]
    ],
    "effects": [
     "↑ s (ou ↓ n, ↓ δ) ⇒ le terme constant augmente : la droite du SCE se décale vers le haut (même pente g).",
     "↑ g ⇒ la pente de la droite augmente.",
     "Plus k̃_t est loin sous k̃*, plus le terme d'ajustement est négatif au départ, mais il augmente vite."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Deux élèves progressent à la même vitesse g en fin d'année. Mais l'un a pris du retard au départ.\n\n- Il progresse plus vite pour rattraper son niveau « normal ».\n- Mais il ne dépassera pas celui qui avait de meilleures bases.",
  "graphs": [
   "solow_convergence"
  ],
  "figs": [
   {
    "src": "img/c3-convergence-gauche.jpg",
    "caption": "Convergence vers le SCE (schéma du cours, à gauche)",
    "note": "Pays H : convergence rapide ; pays L : convergence lente."
   },
   {
    "src": "img/c3-convergence-droite.jpg",
    "caption": "Convergence vers le SCE (schéma du cours, à droite)",
    "note": "H1 croît plus vite que L, car il est plus éloigné de son SCE.\n\nLes deux pays ont ensuite la même pente g."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nChaque pays se dirige vers **son propre** sentier de croissance ; plus il en est loin, plus il grandit vite pour le rejoindre.\n\n#### Le graphique\nOn trace \\(\\log y_t\\) en fonction du temps. Chaque pays suit un **sentier de croissance équilibrée (BGP**, en anglais « balanced growth path ») de **pente \\(g\\)**, vers lequel il converge (il s'en rapproche) :\n- **Pays H (niveau haut)** : il est proche de son SCE → **convergence rapide** vers \\(SCE_H\\).\n- **Pays L (niveau bas)** : **convergence lente** vers \\(SCE_L\\).\n\nRappel : **taux de croissance = pente de \\(\\log(y_t)\\)**. Plus la courbe monte vite, plus la croissance est forte.\n\n#### La figure de droite\n**Lecture de la figure de droite (annotations du cours) :**\n1. **H1 a un taux de croissance supérieur à L car H1 est plus éloigné de son SCE que L.** On croît d'autant plus vite qu'on est loin de son propre potentiel. Le cours dit : « H1 est vraiment sous-capitalisé par rapport à son potentiel de croissance » (il lui manque beaucoup de capital).\n2. Ensuite, **taux de croissance/rythme identique** : même pente \\(g\\), si les deux pays ont le même \\(\\log A_t\\). Mais les niveaux restent différents : \\(y^*_{pays\\,H}>y^*_{pays\\,L}\\).",
  "short": "Chaque pays se dirige vers son propre sentier de croissance ; plus il en est loin, plus il grandit vite pour le rejoindre.",
  "graph": "solow_convergence"
 },
 {
  "id": "3.1.16",
  "title": "Convergence vers le SCE",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "- **Convergence conditionnelle** : chaque pays rattrape *son propre* SCE.\n- **Convergence absolue** : tous les pays finiraient au même niveau.\n\nLes deux sont différentes (≠). Le modèle prédit un rattrapage vers *son propre* SCE, pas vers le niveau des pays riches.",
  "example": "- Un pays pauvre qui a de bonnes institutions et épargne beaucoup rattrape les pays riches.\n- Un pays pauvre qui épargne peu et a de mauvaises institutions peut rester pauvre.\n\nIl converge vers son propre niveau, pas vers celui des autres : c'est la convergence conditionnelle.",
  "graphs": [
   "solow_convergence"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLes pays ne convergent pas tous vers le même niveau : chacun rattrape **son propre** potentiel.\n\n#### Chaque pays a son propre SCE\n**Les pays ont des caractéristiques structurelles hétérogènes** (différentes : épargne, population, institutions…). Ils ont donc des états stationnaires \\(\\log(\\widetilde y^*)\\) et des **SCE différents**.\n\n#### La prédiction\n**Prédiction théorique :** les pays dont le PIB/tête est **relativement bas par rapport à leur SCE** vont **croître initialement plus rapidement** (pays H).\n\nCe qui compte, ce n'est pas d'être pauvre tout court. C'est : **de combien on est éloigné de son propre SCE**, c'est-à-dire de son potentiel de croissance à LT.\n\n#### Ce que ça implique pour les inégalités\n**Implication pour la dynamique de long terme des inégalités :**\n- **Pas de convergence absolue :** les écarts de développement ne vont pas disparaître tout seuls. Des pays peuvent rester **piégés sur un SCE faible** à cause de « mauvaises » caractéristiques structurelles.\n- Néanmoins, les **politiques d'aide au développement** peuvent **améliorer les caractéristiques structurelles du SCE**. Elles accélèrent ainsi la **convergence conditionnelle** vers leur propre SCE.\n- **Aide traditionnelle** [i.e. transferts d'argent] pour améliorer ces caractéristiques : **système éducatif, système financier sain, institutions**.",
  "short": "Les pays ne convergent pas tous vers le même niveau :",
  "graph": "solow_convergence"
 },
 {
  "id": "3.1.17",
  "title": "Destruction de capital (Guerre, catastrophe) et rattrapage",
  "type": "point",
  "formulas": [
   {
    "title": "Trajectoire après une destruction de capital",
    "tex": "y_t=A_t(\\widetilde k^*)^{\\alpha}\\times\\left(\\frac{\\widetilde k_t}{\\widetilde k^*}\\right)^{\\alpha}\\qquad\\text{avec}\\qquad g_y=g+\\alpha\\,g_{\\widetilde k}",
    "intuition": "Le niveau d'équilibre (SCE) ne change pas ; seul le terme transitoire est affecté. Après la guerre, k̃_t < k̃* : la croissance dépasse g.",
    "read": "« Le revenu par tête égale le revenu du SCE fois le terme d'écart ; sa croissance égale g plus α fois la croissance de k tilde. »",
    "vars": [
     [
      "A_t(\\widetilde k^*)^{\\alpha}",
      "y_t^*, niveau du SCE (inchangé)"
     ],
     [
      "(\\widetilde k_t/\\widetilde k^*)^{\\alpha}",
      "terme hors SCE (< 1 après la destruction)"
     ]
    ],
    "effects": [
     "↑ destruction de capital (↓ k̃_0) ⇒ ↓ y_0 immédiatement mais ↑ g_y ensuite (rattrapage plus rapide).",
     "Le niveau finit par retrouver la même trajectoire d'avant-guerre."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Après 1945, l'Allemagne a perdu environ un quart de son capital.\n\nSa croissance a ensuite dépassé celle du Royaume-Uni (peu touché) pendant 30 ans, jusqu'à retrouver sa trajectoire d'avant-guerre.",
  "graphs": [
   "solow_war"
  ],
  "figs": [
   {
    "src": "img/c3-guerre.jpg",
    "caption": "Destruction de capital et rattrapage (schéma du cours)",
    "note": "Les fondamentaux ne changent pas : l'économie converge à nouveau vers son état stationnaire d'avant-guerre."
   },
   {
    "src": "img/c3-apres-guerre.jpg",
    "caption": "Croissance et rattrapage après 1945",
    "note": "UK, Allemagne et USA retournent sur le même SCE.\n\nLe Japon change de SCE à la guerre."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nUne guerre détruit des machines mais ne change pas les « règles » de l'économie : le pays reconstruit vite et revient sur son ancien chemin.\n\n#### Ce qui se passe\n**Analyse d'une perturbation autour de l'équilibre stationnaire.**\n- La guerre détruit une partie du capital : on passe de \\((\\widetilde k^*,\\widetilde y^*)\\) à \\((\\widetilde k_0,\\widetilde y_0)\\), un point plus bas.\n- **Les fondamentaux de notre économie ne changent pas** : s, n, g, δ sont identiques.\n- → **L'état stationnaire reste le même.**\n\n#### La croissance après le conflit\n**Croissance post-conflit :** \\(g_y=g+\\alpha g_{\\widetilde k}\\) (SCE + transitoire).\n1. \\(g_y>g\\) pendant une phase transitoire : c'est le « **rattrapage** », car \\(g_{\\widetilde k}>0\\).\n2. Puis **retour graduel au SCE** avec \\(g_y\\simeq g\\), car \\(g_{\\widetilde k}=0\\).\n\nSur le graphique en log : un choc (\\(-\\Delta k\\)) fait chuter \\(\\log y_t\\). Puis la croissance est plus forte que \\(g\\) (« catch-up », rattrapage) jusqu'à retrouver la droite du SCE.\n\n#### L'exemple de l'après-1945\n**Croissance et rattrapage après 1945 :**\n- UK, ALL, US retournent sur le même SCE (des SCE parallèles).\n- **UK :** peu de destruction sur son territoire → croissance « molle ».\n- **Europe continentale & Japon :** destruction massive de capital physique (Allemagne ≈ 25 %, Japon ≈ 30 %).\n  - Effondrement économique, suivi d'un **rattrapage avec croissance élevée**.\n  - France : les « Trente glorieuses » ; Allemagne : le « Wirtschaftswunder » (miracle économique) ; Italie : le « Miracolo economico ».\n  - Le Japon, lui, change de SCE à la guerre.\n- **Rattrapage d'environ 30 ans (« catch up ~30 ans »).**\n\n#### Pourquoi si vite ?\n**Intuition ?** **Très forte productivité transitoire du capital physique après la guerre.** Avec peu de machines, chaque nouvelle machine rapporte énormément (rendements décroissants « à l'envers »).",
  "short": "Une guerre détruit des machines mais ne change pas les « règles » de l'économie :",
  "graph": "solow_war"
 },
 {
  "id": "3.1.18",
  "title": "Effet sur le niveau d'une augmentation de s à s'",
  "type": "point",
  "formulas": [
   {
    "title": "Nouvel état stationnaire après une hausse de s",
    "tex": "\\widetilde k^{*\\prime}=\\left(\\frac{s'}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}>\\widetilde k^*\\qquad\\text{et}\\qquad\\widetilde y^{*\\prime}=\\widetilde k^{*\\prime\\,\\alpha}>\\widetilde y^*",
    "intuition": "Un taux d'épargne plus élevé conduit, à long terme, à plus de capital et plus de production par unité de travail efficace.",
    "read": "« Le nouveau k tilde étoile, calculé avec s prime, est plus grand que l'ancien ; la nouvelle production aussi. »",
    "vars": [
     [
      "s'",
      "nouveau taux d'épargne (s' > s)"
     ],
     [
      "\\widetilde k^{*\\prime}, \\widetilde y^{*\\prime}",
      "nouveaux états stationnaires"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ k̃*, ↑ ỹ* (niveau plus élevé).",
     "À court terme : ↓ c̃ immédiatement (on consomme moins pour épargner plus).",
     "À long terme : ↑ c̃ si on est en sous-épargne (s < α)."
    ],
    "example": "α = 1/3, n+g+δ = 0,08. Avec s = 0,2 → k̃* ≈ 3,95. Avec s' = 0,3 : 0,3/0,08 = 3,75, donc k̃*′ = (3,75)^{1,5} ≈ 7,26. Le capital intensif presque double."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Une famille décide d'épargner plus.\n\n- Le mois suivant, elle consomme moins (c'est un sacrifice).\n- Avec le temps, son patrimoine grandit et ses revenus futurs sont plus élevés.",
  "graphs": [
   "solow_s_level"
  ],
  "figs": [
   {
    "src": "img/c3-statique-s.jpg",
    "caption": "Effet d'une hausse de s sur le niveau (schéma du cours)",
    "note": "Le nouvel état stationnaire est plus haut.\n\nLa consommation chute d'abord, puis remonte."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nSi on épargne plus, à long terme on a plus de capital et plus de production ; mais au début, on consomme moins.\n\n#### Ce qu'on fait : de la statique comparative\n**Analyse de statique comparative : changement d'état stationnaire et de SCE.**\n\nOn change les **fondamentaux** de l'économie : le taux d'épargne \\(s\\) passe à \\(s'>s\\). → **Notre SCE change !** (Ce n'est plus une simple perturbation.)\n\n#### Ce qui bouge sur le diagramme\n- La courbe de production \\(\\widetilde y=\\widetilde k^{\\alpha}\\) **ne dépend pas de \\(s\\)** : elle ne bouge pas.\n- La courbe d'épargne \\(s\\widetilde k^{\\alpha}\\) se déplace **vers le haut** (elle devient \\(s'\\widetilde k^{\\alpha}\\)).\n- La droite \\((n+g+\\delta)\\widetilde k\\) ne bouge pas.\n- Le nouvel état stationnaire \\((\\widetilde k^{*\\prime},\\widetilde y^{*\\prime})\\) est plus **à droite et plus haut** : le **niveau** de capital et de production par unité efficace augmente.\n\n#### Ce qui arrive à la consommation, en trois temps\n**Effet sur la consommation :**\n1. \\(\\widetilde c_{t=0^-}\\) = consommation **juste avant** le changement.\n2. \\(\\widetilde c_{t=0^+}\\) = consommation **juste après** : **elle baisse immédiatement**. Pourquoi ? Le capital n'a pas encore changé, mais on épargne plus : \\((1-s')\\widetilde y_0<(1-s)\\widetilde y_0\\).\n3. Puis le capital s'accumule, la production monte, et la **consommation remonte** jusqu'à sa « nouvelle conso » (\\(\\widetilde c_{t=1}\\)) à l'état stationnaire. Elle est supérieure à l'ancienne si \\(s<s^{OR}\\) (règle d'or).\n\n(Ex. du cours : « les Japonais des années 60 épargnent beaucoup plus que ceux des années 30 ».)\n\n> **Imagine que tu économises pour acheter un vélo.** Au début, tu as moins d'argent de poche à dépenser. Mais une fois le vélo acheté, tu peux faire des livraisons et gagner plus qu'avant.",
  "short": "Si on épargne plus, à long terme on a plus de capital et plus de production ; mais au début, on consomme moins.",
  "graph": "solow_s_level"
 },
 {
  "id": "3.1.19",
  "title": "Effet sur la croissance d'une augmentation de s à s'",
  "type": "point",
  "formulas": [
   {
    "title": "Effet transitoire de s sur la croissance",
    "tex": "g_y=g+\\alpha\\,g_{\\widetilde k}\\;\\;\\text{avec}\\;\\;g_{\\widetilde k}>0\\;(\\text{transition})\\;\\longrightarrow\\;g_{\\widetilde k}=0\\;\\Rightarrow\\;g_y=g",
    "intuition": "Après une hausse de s, le pays croît plus vite que g pendant la transition, puis revient à la croissance g.",
    "read": "« Pendant la transition, la croissance vaut g plus quelque chose de positif ; à la fin, elle revient à g. »",
    "vars": [
     [
      "g_{\\widetilde k}",
      "composante transitoire de la croissance"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ g_y temporairement (pendant ~20-30 ans), mais g_y de long terme inchangé (= g)."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un pays passe de 10 % à 30 % d'épargne.\n\n- Il connaît quelques décennies de croissance supérieure à la moyenne mondiale.\n- Puis il redevient « normal ».\n\nIl est devenu plus riche, pas durablement plus rapide.",
  "graphs": [
   "solow_s_growth"
  ],
  "figs": [
   {
    "src": "img/c3-s-croissance.jpg",
    "caption": "Effet d'une hausse de s sur la croissance (schéma du cours)",
    "note": "La courbe s·k̃^(α−1) se déplace vers le haut : g_k̃ > 0, puis retour à 0 au nouvel état stationnaire."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nÉpargner plus fait grandir l'économie plus vite **pendant un temps seulement** ; ensuite, on revient à la croissance \\(g\\).\n\n#### Sur le diagramme de croissance du capital\n- Quand \\(s\\) augmente, la courbe \\(s\\widetilde k_t^{\\alpha-1}\\) se déplace **vers le haut** (elle devient \\(s'\\widetilde k_t^{\\alpha-1}\\)).\n- À l'ancien état stationnaire \\(\\widetilde k^*_0\\) : maintenant \\(g_{\\widetilde k}>0\\), le capital s'accumule.\n- Ça continue jusqu'au **nouvel état stationnaire** \\(\\widetilde k^*_1\\), où \\(g_{\\widetilde k}=0\\).\n\n#### Le résultat\n**Résultat :** \\(g_y=g+\\alpha g_{\\widetilde k}\\).\n- **Pendant la transition**, \\(g_{\\widetilde k}>0\\) : la croissance est plus forte que \\(g\\), mais **temporairement**.\n- Ensuite \\(g_{\\widetilde k}=0\\) → **\\(g_y=g\\)**.\n\n!> **Une augmentation de \\(s\\) augmente le niveau de long terme mais n'a un effet que transitoire sur le taux de croissance.**",
  "short": "Épargner plus fait grandir l'économie plus vite pendant un temps seulement ; ensuite, on revient à la croissance .",
  "graph": "solow_s_growth"
 },
 {
  "id": "3.1.20",
  "title": "Effet d'une augmentation de s sur les variables intensives",
  "type": "point",
  "formulas": [
   {
    "title": "Investissement et consommation intensifs",
    "tex": "\\widetilde\\imath_t=s\\,\\widetilde y_t\\qquad\\text{et}\\qquad\\widetilde c_t=(1-s)\\,\\widetilde y_t",
    "intuition": "L'investissement est la part s de la production et la consommation la part (1−s). Quand s augmente, î saute et c̃ chute immédiatement.",
    "read": "« L'investissement est s fois la production ; la consommation est (1 − s) fois la production. »",
    "vars": [
     [
      "\\widetilde\\imath_t",
      "investissement par unité de travail efficace"
     ],
     [
      "\\widetilde c_t",
      "consommation par unité de travail efficace"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ î_t (immédiatement) et ↓ c̃_t (immédiatement, à ỹ donné).",
     "Ensuite ỹ monte ⇒ î_t continue de monter, c̃ remonte."
    ],
    "example": "ỹ_0 = 1,58 ; s passe de 0,20 à 0,30. Juste après : î = 0,3 × 1,58 = 0,47 (au lieu de 0,32) et c̃ = 0,7 × 1,58 = 1,11 (au lieu de 1,26)."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Tu passes d'épargner 20 % à 30 % de ton salaire.\n\n1. Ton épargne mensuelle bondit tout de suite.\n2. Ta consommation baisse tout de suite.\n3. Puis ta richesse accumulée augmente petit à petit.",
  "graphs": [
   "solow_irf"
  ],
  "figs": [
   {
    "src": "img/c3-irf.jpg",
    "caption": "Fonctions de réponse (schéma du cours)",
    "note": "k̃ et ỹ montent progressivement.\n\nc̃ baisse puis remonte ; î saute puis monte."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nOn suit, année après année, ce que devient chaque variable (par unité de travail efficace) après la hausse de \\(s\\).\n\n**Avec la fonction de réponses de notre économie** : ce sont 4 graphiques en fonction du temps.\n\n#### Les quatre réponses\n- **\\(\\widetilde k_t\\)** (le capital) : augmente progressivement de \\(\\widetilde k_0^*\\) vers \\(\\widetilde k_1^*\\). C'est une accumulation progressive.\n- **\\(\\widetilde y_t\\)** (la production) : augmente progressivement aussi, avec la même forme.\n- **\\(\\widetilde c_t\\)** (la consommation) :\n  1. ① elle **baisse immédiatement** (le choc) ;\n  2. ②, ③ puis elle **remonte** au-dessus de son ancien niveau (voir le diagramme de phases).\n- **\\(\\widetilde\\imath_t\\)** (l'investissement) : **choc immédiat positif en \\(0^+\\)** (il saute vers le haut tout de suite). Note du cours : « ici I = S car économie fermée ». Puis il augmente jusqu'au nouvel état stationnaire.",
  "short": "On suit, année après année, ce que devient chaque variable (par unité de travail efficace) après la hausse de .",
  "graph": "solow_irf"
 },
 {
  "id": "3.1.21",
  "title": "Effet d'une augmentation de s sur les variables par tête",
  "type": "point",
  "formulas": [
   {
    "title": "Écart de niveau en log après une hausse de s",
    "tex": "\\log y_1^*-\\log y_0^*=\\frac{\\alpha}{1-\\alpha}\\left[\\log s'-\\log s\\right]",
    "intuition": "La droite du SCE se décale vers le haut d'une quantité proportionnelle au log du rapport s'/s, mais avec la même pente g.",
    "read": "« L'écart entre le nouveau et l'ancien log du revenu égale α sur (1 − α) fois (log s prime moins log s). »",
    "vars": [
     [
      "\\log y_0^*, \\log y_1^*",
      "log du revenu de SCE avant et après"
     ],
     [
      "\\alpha/(1-\\alpha)",
      "coefficient (= 0,5 si α = 1/3)"
     ]
    ],
    "effects": [
     "↑ s' ⇒ ↑ décalage du niveau.",
     "Aucun effet sur la pente g."
    ],
    "example": "α = 1/3, s' = 1,5 s : le revenu de LT augmente de 0,5 × log(1,5) ≈ 0,5 × 0,405 ≈ 20 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Imagine deux droites parallèles. La droite d'après est plus haute, mais pas plus pentue.\n\nPasser à un taux d'épargne plus élevé, c'est changer d'étage, pas de pente.",
  "graphs": [
   "solow_irf_log"
  ],
  "figs": [
   {
    "src": "img/c3-irf-log.jpg",
    "caption": "Fonctions de réponse en logarithmes (schéma du cours)",
    "note": "Les niveaux changent, la pente g ne change pas."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nEn variables par tête et en log, la hausse de \\(s\\) fait « changer d'étage » la droite de croissance, sans changer sa pente.\n\n#### Les quatre réponses (par tête, en logarithmes)\nOn regarde \\(\\ln k_t,\\ln y_t,\\ln c_t,\\ln \\imath_t\\) :\n\n- **\\(\\ln k_t\\)** : comme \\(k_t=A_t\\widetilde k_t\\), le **niveau du SCE change**, mais **la pente \\(g\\) du SCE ne change pas**. Pendant la transition, **croissance très forte** (\\(\\log k_t-\\log A_t=\\log\\widetilde k_t\\)).\n- **\\(\\ln y_t\\)** : même forme. L'écart final est \\(\\alpha[\\log\\widetilde k_1^*-\\log\\widetilde k_0^*]\\), car \\(y_t=A_t\\widetilde k_t^{\\alpha}\\). **Croissance très forte sur la transition.**\n- **\\(\\ln c_t\\)** : **baisse immédiate, puis recouvre vers son nouvel E.S** (note du cours : « \\(\\ln c_t\\) reconverge »).\n- **\\(\\ln \\imath_t\\)** : saute vers le haut, puis suit une pente forte vers le nouveau SCE.\n\n!> La **pente de long terme** reste \\(g\\) : les droites avant/après sont parallèles ; seul le niveau est décalé.",
  "short": "En variables par tête et en log, la hausse de fait « changer d'étage » la droite de croissance, sans changer sa pente.",
  "graph": "solow_irf_log"
 },
 {
  "id": "3.2",
  "title": "Pourquoi certains pays sont-ils plus riches que d'autres ?",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nOn utilise la formule du revenu par tête de long terme pour comparer les pays, puis on teste ses prédictions avec les données.\n\n#### Ce que dit la formule\nUn pays est plus riche s'il a :\n- plus d'épargne et d'investissement ;\n- moins de croissance de population ;\n- moins de dépréciation du capital (moins d'usure, de destruction) ;\n- une meilleure technologie.",
  "short": "On utilise la formule du revenu par tête de long terme pour comparer les pays, puis on teste ses prédictions avec les données.",
  "graph": null
 },
 {
  "id": "3.2.1",
  "title": "Prédictions théoriques de LT dans le modèle de Solow :",
  "type": "point",
  "formulas": [
   {
    "title": "Revenu par tête de long terme avec système bancaire",
    "tex": "y_t^*=A_t\\times\\left(\\frac{\\beta\\,s}{n+g+\\delta}\\right)^{\\frac{\\alpha}{1-\\alpha}}\\qquad(0<\\beta<1)",
    "intuition": "Le revenu de LT dépend de la technologie A_t, de l'épargne effectivement investie (βs), de la croissance de la population, de la croissance technologique et de la dépréciation.",
    "read": "« Le revenu par tête de long terme égale A fois (β s divisé par n + g + δ) puissance α sur (1 − α). »",
    "vars": [
     [
      "\\beta",
      "efficacité du système bancaire (part de l'épargne transformée en investissement)"
     ],
     [
      "s",
      "taux d'épargne"
     ],
     [
      "n",
      "croissance de la population"
     ],
     [
      "\\delta",
      "dépréciation du capital"
     ],
     [
      "A_t",
      "technologie"
     ]
    ],
    "effects": [
     "↑ s ou ↑ β ⇒ ↑ y_t^* (plus d'investissement).",
     "↑ n ⇒ ↓ y_t^* (dilution du capital).",
     "↑ δ ⇒ ↓ y_t^* (institutions faibles, guerres, mauvais climat : le capital disparaît plus vite).",
     "↑ A_t ⇒ ↑ y_t^* proportionnellement."
    ],
    "example": "s = 0,2 ; β = 0,5 ; n+g+δ = 0,08 ; α = 1/3. Épargne investie : 0,5 × 0,2 = 0,1. Donc (0,1/0,08)^{0,5} = 1,25^{0,5} ≈ 1,12, contre 1,58 avec β = 1."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Deux pays ont le même taux d'épargne.\n\n- Dans l'un, les banques canalisent l'épargne vers des usines.\n- Dans l'autre, l'épargne dort sous le matelas ou fuit à l'étranger.\n\nLe premier sera beaucoup plus riche à long terme.",
  "graphs": [
   "solow_predictions"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLa formule du revenu de long terme dit ce qui rend un pays riche ou pauvre.\n\n#### La formule, avec le système bancaire\nLe revenu par tête de long terme s'écrit :\n\\[y^*_t=A_t\\times\\left(\\dfrac{\\beta s}{n+g+\\delta}\\right)^{\\alpha/(1-\\alpha)}\\]\n\n- \\(\\beta\\) (\\(0<\\beta<1\\)) **capture l'efficacité du système bancaire** : seule la part \\(\\beta s\\) de l'épargne est transformée en investissement \\(I\\). Le reste se perd (mal placé, gaspillé, parti à l'étranger).\n- \\(A_t\\) vient impacter la pente du SCE.\n\n#### Les prédictions\n**Prédictions :**\n- **Fort taux d'épargne :** niveau de PIB/tête ↑.\n- **Démographie dynamique (n ↑) :** niveau de PIB/tête ↓.\n- **Forte dépréciation du capital (δ ↑)** : niveau de PIB/tête ↓. Ce qui fait disparaître le capital plus vite : de mauvais droits de propriété, un système judiciaire faible, le climat, un mauvais fonctionnement des institutions, les guerres.\n- **Autres facteurs :** le taux de croissance du progrès technique est exogène dans Solow. Mais en réalité, il réagit aux incitations économiques (il est endogène) ⇒ **knowledge-based economy**, l'économie de la connaissance (chapitre 4) !\n\n#### Une note importante\n**Note :** le **facteur proximal** de croissance du revenu par tête est en fait **l'investissement \\(I\\)**.\n\n**L'épargne \\(S\\) compte uniquement si elle est correctement canalisée par le système financier vers l'investissement.**\n\n> **Imagine un tuyau d'arrosage percé.** L'épargne, c'est l'eau qui entre. L'investissement, c'est l'eau qui arrive aux plantes. Si le tuyau (le système bancaire) fuit, les plantes reçoivent moins.",
  "short": "La formule du revenu de long terme dit ce qui rend un pays riche ou pauvre.",
  "graph": "solow_predictions"
 },
 {
  "id": "3.2.2",
  "title": "Quelle validation empirique du modèle de Solow?",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Le modèle de Solow répond « oui » aux faits 1 à 4 et 5.1 à 5.3. C'est pourquoi on le garde.\n\nSa faiblesse : il n'explique pas d'où vient le progrès technique g. On le corrige au chapitre 4.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nOn vérifie si le modèle de Solow explique bien les faits stylisés : il en explique beaucoup, sauf l'origine du progrès technique.\n\n#### Ce que le modèle prédit\nLe modèle de Solow prédit :\n\n1. **Une variation entre les niveaux du produit par tête entre les pays :**\n   - à **LT**, si les paramètres \\(\\{n,s,\\alpha,\\delta,g\\}\\) sont différents ;\n   - à **CT**, si les économies sont en dehors de l'état stationnaire (\\(\\widetilde k_0<\\widetilde k_t\\)).\n2. **Une variation entre les taux de croissance du produit par tête entre les pays :**\n   - si \\(g\\) est différent à LT ;\n   - si les paramètres sont différents à CT.\n3. **Des changements dans la distribution mondiale des richesses** (en combinant les deux points ci-dessus) → faits stylisés 1 à 4.\n4. **À LT, le ratio K/Y est constant, donc le rendement du capital est constant** (fait 5.1).\n5. **Les parts des facteurs de production sont constantes** (c'est lié à la fonction Cobb-Douglas) (fait 5.2).\n6. **Le taux de croissance de LT est positif** (fait 5.3)… **mais exogène** : le modèle ne l'explique pas.",
  "short": "On vérifie si le modèle de Solow explique bien les faits stylisés :",
  "graph": null
 },
 {
  "id": "3.2.3",
  "title": "Taux d'investissement et revenu/tête",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Les pays qui investissent 30 % de leur PIB (Corée, Singapour…) sont en moyenne plus riches que ceux qui investissent 10 %.\n\nMais on ne peut pas exclure que ce soit la richesse qui permette d'investir : c'est la causalité inverse.",
  "graphs": [
   "solow_predictions"
  ],
  "figs": [
   {
    "src": "img/c3-scatter-invest.jpg",
    "caption": "PIB par habitant 2019 vs taux d'investissement (I/Y), moyenne 1970-2019",
    "note": "Plus le taux d'investissement est élevé, plus le PIB/hab est élevé (c'est une corrélation)."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nDans les données, les pays qui investissent plus sont plus riches, comme le prédit Solow.\n\n**Attention, évidence corrélationnelle ! causalité, causalité inverse et facteurs confondants.** Une corrélation ne prouve pas la cause.\n\n#### Ce que montre le nuage de points\n- Axe horizontal : le ratio \\(I/Y\\) (investissement / PIB), en moyenne sur 1970-2019.\n- Axe vertical : le PIB par habitant 2019, en PPP $ de 2017.\n- On voit une relation **positive** : « si \\(I\\uparrow\\), \\(y^*_t\\uparrow\\) ».\n\nC'est en accord avec la formule :\n\\[y^*_t=A_t\\left(\\frac{s}{n+g+\\delta}\\right)^{\\alpha/(1-\\alpha)}\\]",
  "short": "Dans les données, les pays qui investissent plus sont plus riches, comme le prédit Solow.",
  "graph": "solow_predictions"
 },
 {
  "id": "3.2.4",
  "title": "Démographie et revenu/tête",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Un pays dont la population augmente de 3 % par an doit construire énormément d'écoles, de logements et de machines, juste pour garder le même niveau par habitant.\n\nC'est l'effet de dilution du capital.",
  "graphs": [
   "solow_predictions"
  ],
  "figs": [
   {
    "src": "img/c3-scatter-demo.jpg",
    "caption": "PIB par habitant 2019 vs taux de croissance de la population (moyenne 1970-2019)",
    "note": "Plus la population croît vite, plus le PIB/hab est faible (c'est une corrélation)."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nDans les données, les pays dont la population grandit vite sont plus pauvres, comme le prédit Solow.\n\n**Attention, évidence corrélationnelle ! causalité, causalité inverse et facteurs confondants.**\n\n#### Ce que montre le nuage de points\n- Axe horizontal : le taux de croissance de la population, en moyenne sur 1970-2019.\n- Axe vertical : le PIB par habitant 2019.\n- On voit une relation **négative** : « si \\(n\\uparrow\\), \\(y^*_t\\downarrow\\) ».\n\n→ **Les données semblent ne pas contredire Solow !**",
  "short": "Dans les données, les pays dont la population grandit vite sont plus pauvres, comme le prédit Solow.",
  "graph": "solow_predictions"
 },
 {
  "id": "3.3",
  "title": "Modèle de Lucas",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLucas fait de l'**éducation** (le capital humain) un facteur de production **accumulable** : on peut l'accumuler, comme les machines.\n\n#### Pourquoi on a besoin de Lucas\nChez Solow :\n- le capital physique a des rendements décroissants ;\n- la croissance de long terme vient d'un progrès technique « mystérieux », tombé du ciel.\n\nLucas propose une autre source : on peut investir dans les compétences comme dans les machines. Et les compétences, on peut toujours les améliorer.",
  "short": "Lucas fait de l'éducation (le capital humain) un facteur de production accumulable :",
  "graph": null
 },
 {
  "id": "3.3.1",
  "title": "Le modèle de Solow + capital humain = Lucas",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Un ouvrier qui a fait un apprentissage est plus productif que celui qui n'en a pas fait.\n\nSi tout le monde peut se former encore et encore, la productivité peut croître sans limite. Il n'y a plus de rendements décroissants « fatals ».",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [
   "Solow : accumulation de capital physique seule ⇒ rendements décroissants.",
   "Lucas : capital humain accumulable + capital physique ⇒ rendements constants ⇒ croissance soutenue possible."
  ],
  "explanation": "#### En une phrase\nLucas reprend Solow, mais remplace le « travail efficace » par du **capital humain** que l'on peut accumuler grâce à l'éducation.\n\n#### Le travail devient un stock qu'on peut faire grandir\n- **La force de travail d'un individu est un stock accumulable.** Les dépenses de nourriture, de santé ou d'éducation sont une forme d'investissement : elles maintiennent (et améliorent) la capacité d'une personne à travailler.\n- **Le travail devient un facteur reproductible, au même titre que le capital physique** : c'est le **capital humain** (Gary Becker, 1963).\n\n#### La grande conséquence\n- ⇒ **Rendements d'échelle constants** par rapport aux facteurs accumulables (capital physique et capital humain).\n- ⇒ En conséquence, **la croissance sera soutenable dans le LT !!**\n- **Amélioration de la qualité du travail par l'éducation.**\n\n> **Imagine deux tirelires.** Chez Solow, une seule tirelire (les machines) se remplit de plus en plus lentement. Chez Lucas, il y en a deux (machines et compétences) qui se remplissent ensemble, sans ralentir.\n\n#### Comment le modèle est construit\n- **2 secteurs d'activité :**\n  1. la production d'un bien consommable et accumulable \\(Y_t\\) ;\n  2. la production de capital humain \\(H_t\\) (elle dépend du niveau d'éducation).\n- **On remplace \\(A_tL_t\\) (Solow) par \\(H_t\\) (Lucas)** dans la fonction de production.\n- Pour simplifier, on suppose la **population constante** (\\(n=0\\), donc \\(L_t=L=1\\)).\n- Pour bien montrer le rôle du capital humain, on suppose **qu'il n'y a pas de progrès technique** → la PTF est normalisée : \\(A_t=A=1\\).",
  "short": "Lucas reprend Solow, mais remplace le « travail efficace » par du capital humain que l'on peut accumuler grâce à l'éducation.",
  "graph": null
 },
 {
  "id": "3.3.2",
  "title": "Le secteur de l'éducation",
  "type": "point",
  "formulas": [
   {
    "title": "Accumulation du capital humain",
    "tex": "H_{t+1}=(1-\\delta_H)\\,H_t+E_t\\qquad\\text{avec}\\qquad E_t=u\\times H_t",
    "intuition": "Le capital humain de demain = le capital humain qui reste (après vieillissement) + ce que l'on crée en se formant (une proportion u de son temps).",
    "read": "« Le capital humain de demain égale ce qui reste du capital humain d'aujourd'hui, plus u fois H. »",
    "vars": [
     [
      "H_t",
      "capital humain"
     ],
     [
      "\\delta_H",
      "dépréciation du capital humain"
     ],
     [
      "u",
      "part du temps passé à se former (0 < u < 1)"
     ],
     [
      "E_t",
      "capital humain créé par la formation"
     ]
    ],
    "effects": [
     "↑ u ⇒ ↑ E_t ⇒ ↑ H_{t+1} (plus de formation, plus de compétences).",
     "↑ δ_H ⇒ ↓ H_{t+1}.",
     "↑ u ⇒ ↓ (1−u) : moins de temps pour produire aujourd'hui."
    ],
    "example": "H_t = 100, δ_H = 0,02, u = 0,10. Ce qui reste : 0,98 × 100 = 98. Ce qu'on crée : 0,10 × 100 = 10. Donc H_{t+1} = 98 + 10 = 108."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un étudiant passe 20 % de son temps à étudier.\n\nIl produit moins aujourd'hui, mais sa productivité augmente chaque année.",
  "graphs": [
   "lucas_education"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nL'école fabrique du capital humain… avec du temps et du capital humain (des professeurs, des connaissances déjà là).\n\nLe secteur de l'éducation permet d'**accroître le stock de capital humain**. Ce capital humain sert d'ingrédient (input) dans les deux secteurs. Il nécessite **du temps et… du capital humain.**\n\n#### Le temps passé à se former : u\nSoit **\\(u\\)** (**exogène et fixe**) **la proportion du temps moyen passé par la population à se former** dans l'éducation. On raisonne avec un « individu représentatif » (une personne moyenne).\n\n#### Comment le capital humain évolue\n\\[H_{t+1}=(1-\\delta_H)H_t+E_t\\]\navec \\(E_t=u\\times H_t\\).\n\n- \\(E_t=u\\times H_t\\) est la **fonction de production de capital humain**.\n- Le cours dit : « en passant \\(u\\) de sa vie à l'école, la population va créer \\(uH_t\\) de capital humain ».\n- Elle est à **rendements constants** : quel que soit le niveau de départ, \\(u\\) a le même rendement.\n\n#### L'usure du capital humain\n**Dépréciation \\(\\delta_H\\) du capital humain :** le vieillissement, la déqualification sur le marché du travail (des compétences qui deviennent dépassées), etc.\n\n#### Le dilemme\n**Tension pour la société :**\n- plus on passe de temps à se former, plus \\(H\\) augmente ;\n- mais pendant ce temps, on n'est pas en train de travailler, donc \\(Y_t\\) n'augmente pas.",
  "short": "L'école fabrique du capital humain… avec du temps et du capital humain (des professeurs, des connaissances déjà là).",
  "graph": "lucas_education"
 },
 {
  "id": "3.3.3",
  "title": "Le modèle de Lucas : fonction de production",
  "type": "point",
  "formulas": [
   {
    "title": "Fonction de production de Lucas",
    "tex": "Y_t=K_t^{\\alpha}\\big((1-u)\\times H_t\\big)^{1-\\alpha}",
    "intuition": "La production dépend du capital physique et du capital humain effectivement utilisé pour travailler (la part 1−u de H).",
    "read": "« La production égale le capital puissance α fois (la part 1 − u du capital humain) puissance (1 − α). »",
    "vars": [
     [
      "K_t",
      "capital physique"
     ],
     [
      "H_t",
      "capital humain (total)"
     ],
     [
      "u",
      "part du temps consacrée à la formation"
     ],
     [
      "(1-u)H_t",
      "capital humain disponible pour produire"
     ]
    ],
    "effects": [
     "↑ K_t ⇒ ↑ Y_t.",
     "↑ H_t ⇒ ↑ Y_t.",
     "↑ u ⇒ ↓ Y_t (à court terme, moins de temps pour produire), mais ↑ H_{t+1} (plus de production dans le futur)."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un cabinet de conseil envoie ses consultants 20 % du temps en formation.\n\n- Cette année, il facture moins.\n- L'année suivante, ses consultants sont plus performants.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nOn produit avec des machines et avec le capital humain des gens **qui sont au travail** (pas à l'école).\n\n#### La formule\n**La fonction de production :**\n\\[Y_t=K_t^{\\alpha}\\big((1-u)\\times H_t\\big)^{1-\\alpha}\\]\n\n- \\(K_t\\) : le stock de capital (comme dans le modèle de Solow).\n- \\((1-u)\\times H_t\\) : le **stock de capital humain disponible pour la production** (la part du temps qui n'est pas passée à se former). C'est l'équivalent de \\(A_tL_t\\) chez Solow, mais il **peut s'accumuler**.\n- **Rendements d'échelle constants par rapport aux 2 facteurs accumulables** (capital physique et capital humain).\n\n→ Une conséquence (intuitive) est que **la croissance sera soutenable dans le LT !!**",
  "short": "On produit avec des machines et avec le capital humain des gens qui sont au travail (pas à l'école).",
  "graph": null
 },
 {
  "id": "3.3.4",
  "title": "Le modèle de Lucas : SCE",
  "type": "point",
  "formulas": [
   {
    "title": "Croissance du PIB dans le modèle de Lucas",
    "tex": "g_y=g_Y=\\alpha\\,g_K+(1-\\alpha)\\,g_H",
    "intuition": "La croissance du PIB est une moyenne pondérée de la croissance du capital physique et de celle du capital humain.",
    "read": "« La croissance du PIB égale α fois la croissance du capital physique, plus (1 − α) fois la croissance du capital humain. »",
    "vars": [
     [
      "g_K, g_H",
      "taux de croissance du capital physique et du capital humain"
     ],
     [
      "\\alpha",
      "poids du capital physique"
     ]
    ],
    "effects": [
     "↑ g_K ⇒ ↑ g_Y (avec un poids α).",
     "↑ g_H ⇒ ↑ g_Y (avec un poids 1−α)."
    ],
    "example": ""
   },
   {
    "title": "Croissance du capital humain et SCE",
    "tex": "g_H=\\frac{H_{t+1}}{H_t}-1=u-\\delta_H\\qquad\\text{et, sur le SCE}\\quad g_Y=g_K=g_H=u-\\delta_H",
    "intuition": "Le capital humain croît d'autant plus vite que l'on consacre de temps à se former (u) et que son usure (δ_H) est faible. Sur le SCE, tout croît à ce rythme.",
    "read": "« La croissance du capital humain égale u moins δ_H ; sur le SCE, tout croît à ce rythme. »",
    "vars": [
     [
      "u",
      "part du temps passé à se former"
     ],
     [
      "\\delta_H",
      "dépréciation du capital humain"
     ]
    ],
    "effects": [
     "↑ u ⇒ ↑ g_H ⇒ ↑ croissance de long terme de Y, K et H.",
     "↑ δ_H ⇒ ↓ g_H."
    ],
    "example": "u = 0,10 ; δ_H = 0,02 ⇒ g_H = 0,10 − 0,02 = 8 % (par période)."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Si chacun consacre davantage d'années à apprendre, le « stock de compétences » du pays croît plus vite.\n\nEt avec lui, le PIB.",
  "graphs": [
   "lucas_sce"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Taux de croissance du PIB dans le modèle de Lucas",
    "steps": [
     {
      "text": "On prend le log de la fonction de production : le log transforme les produits en sommes et fait descendre les puissances.",
      "tex": "\\log Y_t=\\alpha\\log K_t+(1-\\alpha)\\log H_t+(1-\\alpha)\\log(1-u)"
     },
     {
      "text": "On prend les variations d'une période à l'autre. Le dernier terme est constant (u ne change pas), donc sa variation est nulle : il disparaît.",
      "tex": "\\Delta\\log Y_t=\\alpha\\,\\Delta\\log K_t+(1-\\alpha)\\,\\Delta\\log H_t"
     },
     {
      "text": "Une variation de log, c'est un taux de croissance. On l'écrit donc avec des g :",
      "tex": "g_y=g_Y=\\alpha\\,g_K+(1-\\alpha)\\,g_H"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "#### En une phrase\nChez Lucas, sur le sentier de croissance équilibrée, tout grandit au rythme du capital humain : \\(u-\\delta_H\\).\n\n#### La croissance du PIB\n**Existe-t-il un sentier de croissance équilibrée (SCE) ?**\n\nLe taux de croissance du PIB/tête est :\n\\[g_y=g_Y=\\alpha g_K+(1-\\alpha)g_H\\]\n\nLe terme en \\(\\log(1-u)\\) est constant : il ne dépend pas de \\(t\\), donc il ne contribue pas à la croissance.\n\n#### Sur le SCE\nSur le SCE, toutes ces variables croissent au même taux : \\(g_Y=g_K=g_H\\).\n\nOr, d'après l'équation d'accumulation du capital humain :\n\\[g_H=\\dfrac{H_{t+1}}{H_t}-1=u-\\delta_H\\]\n\n**C'est donc le taux de croissance sur le SCE (état stationnaire).**\n\n#### Le lien avec Solow\n- C'est **équivalent à \\(n+g\\) dans le modèle de Solow avec progrès technique**.\n- ⇒ Cela **confirme que \\(H_t\\approx\\) travail efficace chez Solow**.\n- C'est crucial pour interpréter les mécanismes économiques qui suivent.",
  "short": "Chez Lucas, sur le sentier de croissance équilibrée, tout grandit au rythme du capital humain :",
  "graph": "lucas_sce"
 },
 {
  "id": "3.3.5",
  "title": "Loi de mouvement",
  "type": "point",
  "formulas": [
   {
    "title": "Variables intensives dans Lucas",
    "tex": "\\widetilde k_t\\equiv\\frac{K_t}{H_t}\\qquad\\text{et}\\qquad\\widetilde y_t\\equiv\\frac{Y_t}{H_t}=\\widetilde k_t^{\\alpha}(1-u)^{1-\\alpha}",
    "intuition": "On rapporte tout au capital humain H_t (qui joue le rôle du travail efficace de Solow).",
    "read": "« k tilde est le capital divisé par le capital humain ; y tilde est la production divisée par le capital humain. »",
    "vars": [
     [
      "\\widetilde k_t",
      "capital physique par unité de capital humain"
     ],
     [
      "\\widetilde y_t",
      "production par unité de capital humain"
     ]
    ],
    "effects": [
     "↑ u ⇒ ↓ ỹ_t (moins de temps pour produire).",
     "↑ k̃_t ⇒ ↑ ỹ_t (concave)."
    ],
    "example": ""
   },
   {
    "title": "Loi de mouvement du capital dans Lucas",
    "tex": "\\widetilde k_{t+1}-\\widetilde k_t=\\frac{s\\,\\widetilde k_t^{\\alpha}(1-u)^{1-\\alpha}}{1+u-\\delta_H}-\\frac{\\delta+u-\\delta_H}{1+u-\\delta_H}\\,\\widetilde k_t",
    "intuition": "Même structure que Solow : investissement moins remplacement. Ici « n+g » est remplacé par u − δ_H (la croissance du capital humain).",
    "read": "« La variation de k tilde égale l'investissement moins le remplacement, le tout divisé par (1 + u − δ_H). »",
    "vars": [
     [
      "s\\widetilde k_t^{\\alpha}(1-u)^{1-\\alpha}",
      "investissement par unité de capital humain"
     ],
     [
      "(\\delta+u-\\delta_H)\\widetilde k_t",
      "remplacement et dilution"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ Δk̃_t.",
     "↑ u ⇒ ↓ Δk̃_t (la dilution augmente : le capital humain croît plus vite que K, et le temps de production baisse).",
     "↑ δ ⇒ ↓ Δk̃_t."
    ],
    "example": ""
   },
   {
    "title": "État stationnaire du modèle de Lucas",
    "tex": "\\widetilde k^*=(1-u)\\left(\\frac{s}{\\delta+u-\\delta_H}\\right)^{\\frac{1}{1-\\alpha}}\\qquad\\text{et}\\qquad y_t^*=H_t\\times\\widetilde k^{*\\alpha}(1-u)^{1-\\alpha}",
    "intuition": "Plus on épargne, plus le capital par unité de capital humain est élevé ; plus on se forme (u), plus ce rapport est faible (le capital humain grossit plus vite que le capital physique).",
    "read": "« k tilde étoile égale (1 − u) fois (s divisé par δ + u − δ_H) puissance 1 sur (1 − α). »",
    "vars": [
     [
      "\\widetilde k^*",
      "capital intensif d'état stationnaire"
     ],
     [
      "y_t^*",
      "PIB par tête sur le SCE"
     ],
     [
      "H_t",
      "capital humain, qui croît au rythme g_H"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ k̃*.",
     "↑ u ⇒ ↓ k̃* (dilution du capital physique par le capital humain).",
     "↑ δ ⇒ ↓ k̃*."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Dans une usine, les ingénieurs se multiplient plus vite que les machines.\n\nChacun dispose donc de moins de machines : le ratio capital/compétences baisse.",
  "graphs": [
   "lucas_sce"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Accumulation du capital dans le modèle de Lucas",
    "steps": [
     {
      "text": "On part de l'accumulation de K (comme chez Solow) :",
      "tex": "K_{t+1}=(1-\\delta)K_t+sY_t"
     },
     {
      "text": "On divise par H_t pour passer en variables intensives :",
      "tex": "\\frac{K_{t+1}}{H_t}=(1-\\delta)\\widetilde k_t+s\\widetilde y_t"
     },
     {
      "text": "À gauche, on veut k̃_{t+1} = K_{t+1}/H_{t+1}. On multiplie et divise par H_{t+1}, avec H_{t+1}/H_t = 1+u−δ_H :",
      "tex": "(1+u-\\delta_H)\\,\\widetilde k_{t+1}=(1-\\delta)\\widetilde k_t+s\\widetilde y_t"
     },
     {
      "text": "On isole k̃_{t+1} en divisant par (1+u−δ_H) :",
      "tex": "\\widetilde k_{t+1}=\\frac{(1-\\delta)\\widetilde k_t}{1+u-\\delta_H}+\\frac{s\\widetilde y_t}{1+u-\\delta_H}"
     },
     {
      "text": "On soustrait k̃_t des deux côtés et on remplace ỹ_t par sa formule :",
      "tex": "\\widetilde k_{t+1}-\\widetilde k_t=\\frac{s(1-u)^{1-\\alpha}\\widetilde k_t^{\\alpha}}{1+u-\\delta_H}-\\frac{\\delta+u-\\delta_H}{1+u-\\delta_H}\\widetilde k_t"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "#### En une phrase\nOn fait comme chez Solow, mais on divise par le capital humain \\(H_t\\) au lieu du travail efficace.\n\n#### Les variables intensives\n**L'économie en variables intensives :**\n- \\(\\widetilde k_t\\equiv K_t/H_t\\) : capital physique par unité de capital humain ;\n- \\(\\widetilde y_t\\equiv Y_t/H_t=\\widetilde k_t^{\\alpha}(1-u)^{1-\\alpha}\\).\n\n#### La loi de mouvement du capital\n**Loi de mouvement du capital :**\n\\[\\widetilde k_{t+1}-\\widetilde k_t=\\dfrac{s\\widetilde k_t^{\\alpha}(1-u)^{1-\\alpha}}{1+u-\\delta_H}-\\dfrac{\\delta+u-\\delta_H}{1+u-\\delta_H}\\widetilde k_t\\]\n\nÀ l'état stationnaire (E.S.), \\(\\Delta\\widetilde k=0\\).\n\n#### L'état stationnaire\n**Sur le SCE (= état stationnaire de LT) :**\n\\[\\widetilde k^*=(1-u)\\left(\\dfrac{s}{\\delta+u-\\delta_H}\\right)^{\\frac{1}{1-\\alpha}}\\]\net \\(y_t^*=H_t\\times\\widetilde k^{*\\alpha}(1-u)^{1-\\alpha}\\) (avec \\(H_t\\approx(1+g_H)^t\\)).\n\n#### Ce que ça veut dire\n**Le stock de capital intensif à l'E.S. dépend positivement du taux d'épargne et négativement de l'effort de formation \\(u\\).**\n- Si \\(s\\uparrow\\), \\(\\widetilde k^*\\uparrow\\).\n- Si \\(u\\uparrow\\), \\(\\widetilde k^*\\downarrow\\) : le capital humain grandit plus vite, donc il y a moins de machines par unité de capital humain.",
  "short": "On fait comme chez Solow, mais on divise par le capital humain au lieu du travail efficace.",
  "graph": "lucas_sce"
 },
 {
  "id": "3.3.6",
  "title": "Effort de formation sur le SCE",
  "type": "point",
  "formulas": [
   {
    "title": "PIB/tête sur le SCE dans le modèle de Lucas",
    "tex": "y_t^*=H_t\\times(1-u)\\times\\left(\\frac{s}{\\delta+u-\\delta_H}\\right)^{\\frac{\\alpha}{1-\\alpha}}\\qquad\\text{avec}\\quad g_H=u-\\delta_H",
    "intuition": "Le revenu par tête de SCE = capital humain (qui croît à g_H) × (1 − u) (temps de production) × un terme d'épargne comme chez Solow.",
    "read": "« Le revenu par tête égale le capital humain fois (1 − u) fois un terme d'épargne comme chez Solow. »",
    "vars": [
     [
      "H_t \\approx (1+g_H)^t",
      "capital humain qui croît dans le temps"
     ],
     [
      "(1-u)",
      "part du temps consacrée à produire"
     ],
     [
      "\\left(\\frac{s}{\\delta+u-\\delta_H}\\right)^{\\alpha/(1-\\alpha)}",
      "terme comme dans Solow"
     ]
    ],
    "effects": [
     "↑ u ⇒ ↑ g_H (croissance à LT plus forte) mais ↓ niveau initial via (1−u) : **arbitrage entre court terme et long terme**.",
     "↑ s ⇒ ↑ y_t^* (niveau).",
     "↑ δ_H ⇒ ↓ g_H."
    ],
    "example": "u = 0,10, δ_H = 0,02 → g_H = 8 %/période. Si u passe à 0,20 : g_H = 18 %. La production courante baisse d'environ 11 % (1−u passe de 0,9 à 0,8), mais la croissance du capital humain plus que double."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un étudiant en master (u élevé) gagne moins pendant ses études.\n\nMais il gagnera nettement plus toute sa vie : c'est l'arbitrage entre le niveau (aujourd'hui) et la croissance (demain).",
  "graphs": [
   "lucas_effort"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "Effort de formation u : coûte à court terme (moins de production), rapporte à long terme (plus de croissance).",
   "Lucas : même sans progrès technique, la croissance reste possible grâce à l'accumulation de capital humain."
  ],
  "explanation": "#### En une phrase\nSe former plus coûte aujourd'hui (on produit moins) mais rapporte demain (on grandit plus vite) : c'est un arbitrage entre court et long terme.\n\n#### Le revenu par tête sur le SCE\n**En poussant les calculs, on obtient la trajectoire du PIB/tête sur le SCE :**\n\\[y_t^*=H_t\\times(1-u)\\times\\left(\\dfrac{s}{\\delta+u-\\delta_H}\\right)^{\\alpha/(1-\\alpha)}\\]\navec \\(g_H=u-\\delta_H\\) (et \\(H_t\\approx(1+g_H)^t\\)).\n\n- La **nouveauté de Lucas** : le facteur \\(H_t\\), qui croît.\n- Les autres facteurs rappellent le SCE de Solow.\n\n#### Les effets de l'effort de formation u\n**Conséquences : l'effort de formation \\(u\\) :**\n- joue **positivement à LT** sur la croissance du capital humain, du capital physique et du produit ;\n- **réduit à CT** les ressources disponibles pour produire des biens ;\n- d'où un **arbitrage entre CT et LT** (entre le niveau et la croissance).\n\n#### La différence avec Solow\n**Comparaison :**\n- **Solow :** si \\(A_t\\) stagne (\\(g=0\\)) → le SCE est plat, **pas de croissance**.\n- **Lucas :** le progrès technique stagne, mais **il y a l'amélioration du capital humain → croissance soutenable à LT !**",
  "short": "Se former plus coûte aujourd'hui (on produit moins) mais rapporte demain (on grandit plus vite) :",
  "graph": "lucas_effort"
 },
 {
  "id": "3.3.7",
  "title": "Années d'éducation et PIB/tête",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "- Au Mali ou au Niger, la scolarisation moyenne est de moins de 3 ans.\n- En Allemagne ou aux États-Unis, elle dépasse 12 ans.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c3-education-pib.jpg",
    "caption": "Années moyennes de scolarisation (2010) vs log du PIB par travailleur en PPP (2010)",
    "note": "Il y a une corrélation positive entre éducation et richesse."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nDans les données, les pays où l'on va plus longtemps à l'école sont plus riches.\n\n#### Ce que montre le graphique\nLe graphique s'appelle « Educational Attainment and Economic Development ».\n- Il compare le nombre moyen d'années d'éducation (en 2010)…\n- … au log du PIB par travailleur en PPP (2010).\n- Les deux sont **fortement et positivement corrélés** : les pays plus riches sont aussi ceux où l'on passe plus de temps à l'école.",
  "short": "Dans les données, les pays où l'on va plus longtemps à l'école sont plus riches.",
  "graph": null
 },
 {
  "id": "3.3.8",
  "title": "Le modèle de Lucas : externalité",
  "type": "point",
  "formulas": [
   {
    "title": "Production avec externalité de capital humain",
    "tex": "Y_t=K_t^{\\alpha}\\big((1-u)H_t\\big)^{1-\\alpha}\\,\\bar H_t^{\\,\\psi}",
    "intuition": "Chaque travailleur bénéficie du capital humain moyen de la société (\\(\\bar H_t\\)) sans le payer : c'est une externalité positive.",
    "read": "« La production de Lucas, multipliée par le capital humain moyen de la société puissance ψ. »",
    "vars": [
     [
      "\\bar H_t",
      "capital humain moyen de la société (pris comme donné par chaque individu)"
     ],
     [
      "\\psi",
      "intensité de l'externalité"
     ]
    ],
    "effects": [
     "↑ \\(\\bar H_t\\) ⇒ ↑ \\(Y_t\\) pour tous (effet de débordement).",
     "↑ ψ ⇒ ↑ l'écart entre l'optimum privé et l'optimum social ⇒ ↑ justification de la subvention."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Une ville compte beaucoup de diplômés. Même les travailleurs non diplômés y gagnent plus : il y a des échanges d'idées et des entreprises plus performantes.\n\nMais chaque individu ne tient pas compte de ce bénéfice quand il décide de se former.\n\nRésultat : trop peu de formation, d'où des subventions.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nQuand une personne se forme, elle rend aussi les autres plus productifs, mais elle n'est pas payée pour ça : on se forme donc trop peu.\n\n*Les détails de cette version du modèle sont hors programme.*\n\n#### Le choix des ménages\nDans la version « complète » du modèle de Lucas, **les ménages arbitrent entre travail \\((1-u)\\) et formation \\(u\\)** : ils choisissent eux-mêmes \\(u\\).\n\n#### L'externalité positive\nIl existe une **externalité positive** liée au capital humain. Une externalité, c'est un effet sur les autres qui n'est pas payé. Ici, les individus formés augmentent la productivité des autres travailleurs dans les entreprises.\n\n#### Pourquoi c'est un problème\n- **Ménages et entreprises font abstraction de \\(\\bar H_t\\)** quand ils choisissent \\(u\\) et \\(H_t\\) : ils ne tiennent pas compte de cet effet.\n- Les ménages ne sont pas « rémunérés » pour \\(\\bar H_t^{\\psi}\\) sous forme de salaires futurs.\n- Un **planificateur bienveillant** (quelqu'un qui déciderait pour le bien de tous) considère \\(H_t=\\bar H_t\\) : il **internalise l'externalité**. C'est l'optimum social.\n\n#### La conséquence pour la politique\n**Risque de sous-accumulation du capital humain** : le \\(u\\) choisi par les gens est trop bas par rapport à l'optimum social.\n\n⇒ **Subvention de l'éducation par la puissance publique** (l'État paie une partie de l'éducation).",
  "short": "Quand une personne se forme, elle rend aussi les autres plus productifs, mais elle n'est pas payée pour ça :",
  "graph": null
 },
 {
  "id": "3.3.9",
  "title": "Le rôle des rendements de l'éducation",
  "type": "point",
  "formulas": [
   {
    "title": "Éducation à rendements décroissants",
    "tex": "H_{t+1}=(1-\\delta_H)H_t+uH_t^{\\phi}\\;(\\phi<1)\\qquad\\Longrightarrow\\qquad g_{H,t}=uH_t^{\\phi-1}\\quad\\text{et}\\quad\\Delta\\log g_{H,t}=(\\phi-1)\\,g_{H,t}<0",
    "intuition": "Quand chaque année d'éducation supplémentaire apporte moins, la croissance du capital humain ralentit et tend vers zéro : la croissance soutenue de Lucas disparaît.",
    "read": "« Avec φ plus petit que 1, la croissance du capital humain vaut u fois H puissance (φ − 1), et elle diminue avec le temps. »",
    "vars": [
     [
      "\\phi",
      "rendement de l'éducation (φ < 1 : décroissant ; φ = 1 : constant)"
     ],
     [
      "g_{H,t}",
      "taux de croissance du capital humain"
     ]
    ],
    "effects": [
     "↑ H_t ⇒ ↓ g_{H,t} (rendements décroissants).",
     "↑ u ⇒ ↑ g_{H,t} (mais toujours décroissant dans le temps).",
     "↑ φ (vers 1) ⇒ le ralentissement est plus lent ; φ = 1 ⇒ g_H constant (modèle de base)."
    ],
    "example": "u = 0,2 ; φ = 0,5. Avec H = 1 → g_H = 20 %. Avec H = 4 → g_H = 0,2 × 4^{−0,5} = 0,2 × 0,5 = 10 %. Avec H = 16 → 5 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Plus il y a de diplômés, moins un diplôme de plus apporte.\n\nSi on double le nombre de bacheliers, la valeur d'un bac diminue : l'éducation finit par ne plus soutenir la croissance.",
  "graphs": [
   "lucas_phi"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Rendements décroissants de l'éducation",
    "steps": [
     {
      "text": "On pose δ_H = 0 (pas d'usure, pour simplifier) et on divise par H_t pour trouver le facteur de croissance :",
      "tex": "\\frac{H_{t+1}}{H_t}=\\frac{H_t+uH_t^{\\phi}}{H_t}=1+uH_t^{\\phi-1}"
     },
     {
      "text": "Le taux de croissance, c'est ce facteur moins 1 :",
      "tex": "g_{H,t}=\\frac{H_{t+1}}{H_t}-1=u\\,H_t^{\\phi-1}"
     },
     {
      "text": "On veut savoir si g_H monte ou descend avec le temps. On prend le log, puis la variation :",
      "tex": "\\Delta\\log(g_{H,t})=\\Delta\\log u+(\\phi-1)\\,\\Delta\\log H_t"
     },
     {
      "text": "Δ log u = 0 (u est constant), Δ log H_t = g_{H,t} > 0 (H grandit) et φ − 1 < 0. Un nombre négatif fois un positif donne un négatif : g_H diminue.",
      "tex": "\\Delta\\log(g_{H,t})=(\\phi-1)\\,g_{H,t}<0"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "#### En une phrase\nSi chaque diplôme en plus rapporte de moins en moins, la croissance par l'éducation finit par s'arrêter.\n\n#### Le paramètre φ\n**De base, on croit que \\(\\phi=1\\)** : l'éducation a des rendements constants.\n\nMais il y a des **externalités négatives** qui font que \\(\\phi<1\\). Exemple du cours : si on double le nombre de gens formés (500 → 1 000 personnes obtiennent leur bachelor), *ils seront moins productifs sur le marché, leur formation aura moins de valeur*. Le rendement n'est donc pas croissant.\n\n#### Un secteur éducatif à rendements décroissants\n→ **Imaginons un secteur éducatif avec des rendements décroissants :**\n\\[H_{t+1}=(1-\\delta_H)H_t+uH_t^{\\phi}\\]\navec \\(\\phi<1\\).\n\n**Hypothèse :** \\(\\phi<1\\), rendements de l'éducation décroissants.\n\n#### Ce qui se passe\n- Pour simplifier, on suppose \\(\\delta_H=0\\).\n- On obtient \\(g_{H,t}=uH_t^{\\phi-1}\\).\n- Comme \\(H_t\\) augmente, et que l'exposant \\(\\phi-1\\) est négatif, \\(H_t^{\\phi-1}\\) diminue.\n- Donc **\\(g_{H,t}\\) est décroissant**.\n\n**La croissance ralentit petit à petit jusqu'à tomber à zéro… (tend vers 0)**.\n\n> **Imagine un champ de pommes.** Les premières pommes se cueillent facilement, puis il faut grimper de plus en plus haut. Avec φ < 1, chaque nouveau diplôme est une pomme plus haute.",
  "short": "Si chaque diplôme en plus rapporte de moins en moins, la croissance par l'éducation finit par s'arrêter.",
  "graph": "lucas_phi"
 },
 {
  "id": "3.4",
  "title": "Conclusion",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "- Subventionner l'école primaire dans un pays pauvre rapporte beaucoup.\n- Subventionner un énième master dans un pays riche rapporte peut-être moins.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLe modèle de Lucas donne des leçons de politique économique sur l'éducation.\n\n#### Ce qu'on retient\n- **La présence de l'externalité justifie les subventions à l'éducation.** Leur montant devrait dépendre de l'ampleur de l'externalité (de la taille du bénéfice pour les autres).\n- **Si les rendements de l'éducation sont décroissants, il est possible d'avoir trop d'éducation.** Tout dépend des évidences empiriques (de ce que montrent les données).\n\n#### Ce que disent les études\n**Dans leur survey de la littérature, Sianesi et Van Reenen (2003) identifient des résultats empiriques clés.** (Un « survey » est une synthèse de toutes les études sur un sujet.)\n1. L'éducation augmente avec le PIB par habitant :\n   - **primaire/secondaire pour les pays en développement (PED)** ;\n   - **tertiaire pour les pays avancés** (l'université).\n2. Les **rendements scolaires (sur les salaires) sont généralement plus élevés dans les pays à faible revenu et en développement (PED)** que dans les pays de l'OCDE (les pays riches).\n3. **L'efficacité de la formation et le type d'éducation** (ex : former des ingénieurs) comptent également.",
  "short": "Le modèle de Lucas donne des leçons de politique économique sur l'éducation.",
  "graph": null
 }
]);
