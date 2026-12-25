window.COURS_DATA = window.COURS_DATA || [];
window.COURS_DATA.push(...[
 {
  "id": "6",
  "title": "Introduction au court terme",
  "type": "chapter",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Imagine une randonnée en montagne.\n\n- La pente générale du chemin, c'est la tendance (le long terme).\n- Les petites montées et descentes du sentier, ce sont les fluctuations (le court terme).",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nOn passe de la **tendance** (la croissance sur des décennies) aux **fluctuations** : les hauts et les bas de l'économie sur quelques années.\n\n#### Ce qui change\n- Jusqu'ici, on a étudié la **tendance** de l'économie sur de nombreuses décennies (la croissance).\n- Ici, on s'intéresse aux **fluctuations** : pourquoi le PIB, le chômage et l'inflation montent et descendent autour de cette tendance, sur quelques années.\n\n#### Ce que fait ce chapitre d'introduction\n1. Il définit ce qu'on appelle « court terme » et « structurel ».\n2. Il montre les conséquences des fluctuations (chômage, inflation).\n3. Il annonce les résultats des chapitres 7 à 9.\n\n#### L'organisation de la partie « court terme »\nOn étudie une économie **fermée** (sans échanges avec l'étranger) :\n- **chapitre 7** : la **demande agrégée** (ce que les gens, les entreprises et l'État veulent acheter) ;\n- **chapitre 8** : l'**offre agrégée** (ce que les entreprises veulent produire) ;\n- **chapitre 9** : l'**équilibre** des deux (OA/DA) ;\n- **chapitre 10** : la **dette publique**.\n\nL'économie **ouverte** à court terme sera vue plus tard (en Bachelor 3).\n\n#### Ce qu'il y a de nouveau par rapport à la première année\n- On apprend à **manier les équations** des modèles.\n- On insiste sur la **compréhension intuitive** : pourquoi ça bouge ?\n- On donne un **rôle crucial aux « anticipations des marchés »** : ce que les gens prévoient change ce qui arrive.\n- Le **chapitre 9** est entièrement nouveau.",
  "short": "On passe de la tendance (la croissance sur des décennies) aux fluctuations :",
  "graph": null
 },
 {
  "id": "6.1",
  "title": "Conjoncturel et structurel I",
  "type": "section",
  "formulas": [
   {
    "title": "Tendance structurelle par moyenne mobile",
    "tex": "Y_T^{struc}\\equiv\\sum_{t=T-5}^{T-1}\\frac{Y_t}{5}",
    "intuition": "Le PIB « structurel » d'une année est la moyenne des 5 PIB précédents : on lisse les hauts et les bas pour ne garder que la tendance.",
    "read": "« Le PIB structurel de l'année T égale la moyenne des PIB des 5 années précédentes. »",
    "vars": [
     [
      "Y_T^{struc}",
      "PIB structurel (tendance) de l'année T"
     ],
     [
      "Y_t",
      "PIB observé de l'année t"
     ]
    ],
    "effects": [
     "↑ Y_t des 5 dernières années ⇒ ↑ Y_T^{struc}.",
     "Une fenêtre plus longue lisse davantage la série (la tendance réagit plus lentement)."
    ],
    "example": "PIB des années 48 à 52 : 100, 102, 104, 106, 108. Leur somme vaut 520. Donc le PIB structurel de l'année 53 = 520/5 = 104."
   },
   {
    "title": "Fluctuation conjoncturelle",
    "tex": "f_T\\equiv Y_T-Y_T^{struc}",
    "intuition": "La fluctuation est l'écart entre le PIB observé et le PIB structurel : positive en période de boom, négative en récession.",
    "read": "« La fluctuation égale le PIB observé moins le PIB structurel. »",
    "vars": [
     [
      "f_T",
      "fluctuation conjoncturelle (écart conjoncturel)"
     ],
     [
      "Y_T",
      "PIB observé"
     ]
    ],
    "effects": [
     "f_T < 0 : l'économie fait moins bien que son niveau structurel (récession).",
     "f_T > 0 : l'économie dépasse son niveau structurel (expansion)."
    ],
    "example": "Y_53 = 110 et Y_53^{struc} = 104 ⇒ f_53 = 110 − 104 = +6 (en % : environ +5,8 %). Dans les graphiques du cours, on utilise souvent les logarithmes : log Y − log Y^{struc} ≈ écart en %."
   }
  ],
  "steps": [],
  "warning": "La séparation court terme / long terme est « approximative » : c'est un outil pour s'organiser, pas une frontière exacte.",
  "example": "Ton salaire moyen des 5 dernières années est de 4 000 CHF. Ce mois-ci, tu touches 4 500 CHF (grâce à une prime).\n\nLa fluctuation est de +500 CHF : un « boom » personnel, qui ne change pas ta tendance.",
  "graphs": [
   "moving_average"
  ],
  "figs": [
   {
    "src": "img/c6-pib-structurel.jpg",
    "caption": "PIB observé et structurel (USA) ; fluctuations",
    "note": "À gauche : log du PIB réel (noir : observé ; magenta : structurel). En 1934, log Y₃₄ − log Y₃₄^{struc} ≈ −0,2, soit −20 % : grosse récession, l'économie fait beaucoup moins bien que son niveau structurel.\n\nÀ droite : les fluctuations en pourcentage (de +2 % à −8 % vers 1979-1984, soit −10 points)."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nOn sépare le PIB en deux morceaux : la **tendance structurelle** (lissée) et la **fluctuation conjoncturelle** (l'écart par rapport à la tendance).\n\n#### Deux horizons\n**Une dichotomie « approximative »** (une séparation en deux, pas exacte) :\n- **Théories et phénomènes de court terme** (< 10 années) : on analyse les **fluctuations** → c'est le **conjoncturel**.\n- **Théories et phénomènes de long terme** (> 10 années) : on analyse la **tendance** → c'est le **structurel**.\n\n#### Comment on sépare les deux, concrètement\n**Opérationnalisation : extraction de la tendance structurelle et des fluctuations conjoncturelles à partir d'une série macro observée \\(Y_t\\) :**\n\n- **Étape 1 : moyenne mobile.** On fait la moyenne sur une fenêtre, par exemple de 5 années.\n  - Exemple : la moyenne des PIB des années 48, 49, …, 52 → donne le **PIB structurel de 53**.\n- **Étape 2 : la fluctuation conjoncturelle est la série filtrée de la tendance.** Autrement dit : PIB observé moins tendance.\n\n> **Imagine tes notes à l'école.** Ta moyenne sur les 5 derniers contrôles, c'est ta « tendance ». Une très bonne note un jour, c'est une « fluctuation » au-dessus de ta moyenne.",
  "short": "On sépare le PIB en deux morceaux : la tendance structurelle (lissée) et la fluctuation conjoncturelle (l'écart par rapport à la tendance).",
  "graph": "moving_average"
 },
 {
  "id": "6.1.1",
  "title": "Conséquences des fluctuations : chômage",
  "type": "point",
  "formulas": [
   {
    "title": "Taux de chômage",
    "tex": "u_t=\\frac{L-N_t}{L}=1-\\frac{\\text{nb travailleurs (en emploi)}}{\\text{nb actifs}}",
    "intuition": "Le chômage est la part des actifs qui n'ont pas d'emploi.",
    "read": "« Le taux de chômage égale (les actifs moins ceux qui ont un emploi), divisé par les actifs. »",
    "vars": [
     [
      "u_t",
      "taux de chômage"
     ],
     [
      "L",
      "nombre d'actifs (population active)"
     ],
     [
      "N_t",
      "nombre de personnes en emploi"
     ]
    ],
    "effects": [
     "↓ N_t (récession) ⇒ ↑ u_t.",
     "↑ N_t (expansion) ⇒ ↓ u_t."
    ],
    "example": "L = 150 millions, N = 142,5 millions ⇒ chômeurs = 7,5 millions, donc u = 7,5/150 = 5 %. 1 point de chômage de plus = 1,5 million de chômeurs en plus."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Le chômage passe de 5 % à 9,5 % dans un pays de 150 millions d'actifs.\n\nPlus de 6 millions de personnes perdent leur travail : les fluctuations ont un coût humain énorme.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c6-chomage.jpg",
    "caption": "Taux de chômage : USA, Suisse, UE28 (1970-2020)",
    "note": "USA 1979 : 150 millions d'actifs ; 1 % = 1,5 million de chômeurs.\n\n+4,5 points de chômage entre 1979 et 1984 ⇒ ≈ +6,75 millions de chômeurs en 5 ans."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nQuand l'économie ralentit, des millions de personnes peuvent perdre leur emploi : les fluctuations ont un coût humain énorme.\n\n#### Le taux de chômage\n**Évolution du taux de chômage** :\n\\[u_t=\\dfrac{L-N_t}{L}=1-\\left(\\dfrac{\\text{nb travailleurs en emploi}}{\\text{nb actifs}}\\right)_t\\]\n\nEn mots : la part des personnes actives (qui veulent travailler) qui n'ont pas d'emploi.\n\n#### Lecture du graphique (USA, Suisse, UE28)\nLe chômage fluctue fortement dans le temps. L'exemple du cours, pas à pas :\n1. Aux **USA en 1979**, il y a **150 millions de personnes actives**.\n2. Donc **1 % de chômage = 1,5 million de chômeurs**.\n3. Entre **1979 et 1984**, le taux de chômage augmente d'environ **+4,5 points**.\n4. → Cela fait environ **6,75 millions de personnes au chômage en plus** en 5 ans (4,5 × 1,5 million).",
  "short": "Quand l'économie ralentit, des millions de personnes peuvent perdre leur emploi :",
  "graph": null
 },
 {
  "id": "6.1.2",
  "title": "Conséquences des fluctuations : inflation",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "Contrôler l'inflation a un coût réel : plus de chômage à court terme.\n\nOn le retrouvera avec la courbe de Phillips (chapitre 8).",
  "example": "Pour faire baisser la « fièvre » de l'inflation, la banque centrale a augmenté très fortement ses taux.\n\nLe « remède » a fonctionné, mais il a provoqué une récession et beaucoup de chômage.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c6-inflation-taux.jpg",
    "caption": "Taux directeur américain (Fed funds) et inflation",
    "note": "1981-1982 : récession, taux à ≈ 18 %. En 15 ans, l'inflation baisse grâce à l'autonomie des banques centrales, au prix d'un coût humain massif (+ 6 millions de chômeurs).\n\nL'inflation remonte après le Covid."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nPour casser une forte inflation, la banque centrale a fortement monté ses taux : ça a marché, mais au prix de millions de chômeurs.\n\n#### Le graphique : taux de la Fed contre inflation\nOn compare le taux directeur de la Réserve fédérale américaine (le taux auquel la banque centrale prête aux banques) et l'inflation en glissement annuel (la hausse des prix sur un an).\n\n#### L'histoire en étapes\n1. **1981-1982 : récession.** L'inflation est très élevée (≈ 15 %). Le taux directeur grimpe jusqu'à environ **18 %**. (À ce moment, les banques centrales n'étaient pas autonomes.)\n2. En **15 ans, l'inflation baisse** grâce à l'autonomie des banques centrales, **mais au coût humain massif** (environ + 6 millions de chômeurs).\n3. Ensuite viennent plusieurs crises :\n   - **2001** : bulle internet & 9/11 ;\n   - **2008** : crise financière ;\n   - **2020** : pandémie de Covid ;\n   - **2023** : faillite de la SVB.\n4. L'inflation **est restée basse** (autour de 3 % : l'« inflation structurelle ») jusqu'à la **remontée due au Covid**.",
  "short": "Pour casser une forte inflation, la banque centrale a fortement monté ses taux :",
  "graph": null
 },
 {
  "id": "6.1.3",
  "title": "Aperçu des résultats",
  "type": "point",
  "formulas": [
   {
    "title": "PIB structurel déterminé par l'offre",
    "tex": "Y_t^{struct}=A_t\\times F(K_t,L_t)",
    "intuition": "Le PIB de tendance dépend seulement de la technologie et des quantités de capital et de travail disponibles (le côté offre).",
    "read": "« Le PIB structurel égale A fois la fonction de production du capital et du travail. »",
    "vars": [
     [
      "A_t",
      "productivité totale des facteurs"
     ],
     [
      "K_t",
      "capital physique"
     ],
     [
      "L_t",
      "travail (capital humain)"
     ],
     [
      "F(\\cdot)",
      "fonction de production"
     ]
    ],
    "effects": [
     "↑ A_t, ↑ K_t ou ↑ L_t ⇒ ↑ PIB structurel.",
     "Ces trois fondamentaux sont pris comme donnés à court terme (ils évoluent lentement)."
    ],
    "example": "Si A passe de 1 à 1,02 (+2 %) et que K et L ne changent pas, le PIB structurel augmente de 2 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "La taille de ton garage (K, L, A) fixe le nombre maximal de voitures que tu peux réparer à long terme.\n\nÀ court terme, c'est la demande des clients (DA) qui décide combien tu en répares réellement : certains jours c'est plein, d'autres jours c'est vide.",
  "graphs": [
   "oa_da"
  ],
  "figs": [
   {
    "src": "img/c6-schema-da-oa.jpg",
    "caption": "Schéma du cours : DA, OACT, OALT",
    "note": "Les chocs de demande ont un impact réel à CT (équilibre CT) et nominal à LT (équilibre LT)."
   }
  ],
  "proofs": [],
  "remember": [
   "Court terme (< 10 ans) : fluctuations (conjoncturel). Long terme : tendance (structurel).",
   "PIB structurel = A × F(K, L) (offre). Court terme : fondamentaux donnés, prix visqueux ⇒ la demande agrégée compte.",
   "Chocs de demande : effet réel à CT, nominal à LT."
  ],
  "explanation": "#### En une phrase\nÀ long terme, c'est l'**offre** (ce que l'économie peut produire) qui décide du PIB ; à court terme, la **demande** compte aussi, parce que les prix bougent lentement.\n\n#### Ce qui détermine le PIB structurel (long terme)\n**Ce que l'on va montrer :**\n- **Le PIB structurel est déterminé par le côté « offre » de l'économie** (la production des firmes).\n- Pourquoi ? Parce qu'à long terme :\n  - les prix sont **flexibles** (ils ont le temps de s'ajuster) ;\n  - les **anticipations** (des « marchés », des prévisionnistes…) sur l'évolution future de l'économie sont **en moyenne correctes**.\n- La production dépend de la **productivité totale des facteurs \\(A\\)** et des stocks de facteurs : **capital physique \\(K\\)** et **travail (capital humain) \\(L\\)**.\n- On les appelle parfois les « **fondamentaux** » de l'offre : \\(Y_t^{struct}=A_t\\times F(K_t,L_t)\\).\n\n#### Long terme contre court terme\n- **Analyse macroéconomique de long terme :** on étudie comment \\(A\\), \\(K\\) et \\(L\\) s'accumulent sur des échelles de temps longues (« plusieurs décennies »).\n- **Analyse macroéconomique de court terme (cette partie du cours) :** on prend les **fondamentaux comme donnés**. Ils bougent « à bas bruit » (très doucement) sur moins de 10 ans.\n\n#### Pourquoi la demande compte à court terme\n- **On montrera que dans le court terme, la viscosité des prix et/ou les erreurs d'anticipations donnent un rôle crucial à la demande agrégée.**\n  - La viscosité des prix : ils mettent du temps à changer ; ils bougent tout le temps, mais lentement. Synonyme : **rigidité**.\n- Le **PIB conjoncturel fluctue** alors **autour de sa valeur structurelle**, en fonction de l'offre agrégée et de la demande agrégée.\n\n> **Imagine un restaurant.** Sa taille (tables, cuisiniers, recettes) fixe combien de repas il peut servir à long terme : c'est l'offre. Mais un soir donné, le nombre de clients (la demande) décide combien de repas sont vraiment servis.\n\n#### Les trois horizons\n**Trois horizons :**\n- **Long terme** = le temps de la croissance des fondamentaux.\n- **Moyen terme** = environ une décennie. Les fondamentaux structurels macro sont relativement stables.\n- **Court terme** : à l'intérieur d'une décennie, avec des fluctuations de l'équilibre macroéconomique autour de sa valeur structurelle.\n\n#### Les briques du modèle (schéma du cours)\n- **Demande Agrégée (DA).**\n- **Offre Agrégée de Court Terme (OACT)** : prix visqueux + erreurs d'anticipations.\n- **Offre Agrégée de Long Terme (OALT)** : prix flexibles + pas d'erreurs d'anticipations en moyenne.\n- **Seul l'équilibre macroéconomique est observé !** (On ne voit jamais les courbes, seulement le point où elles se croisent.)\n\n!> **Les chocs sur la demande agrégée (DA) ont un impact réel sur l'équilibre de court terme (CT), nominal sur l'équilibre de long terme (LT).** Réel = sur la production et l'emploi ; nominal = seulement sur les prix.",
  "short": "À long terme, c'est l'offre (ce que l'économie peut produire) qui décide du PIB ; à court terme, la demande compte aussi, parce que les prix bougent lentement.",
  "graph": "oa_da"
 }
]);
