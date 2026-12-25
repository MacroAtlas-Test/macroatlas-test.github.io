window.COURS_DATA = window.COURS_DATA || [];
window.COURS_DATA.push(...[
 {
  "id": "1",
  "title": "Introduction : comprendre la croissance",
  "type": "chapter",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Deux pays peuvent avoir le même PIB par habitant aujourd'hui. Pourtant, leurs perspectives de croissance peuvent être très différentes.\n\n- L'un a peut-être des usines, des écoles et des institutions solides.\n- L'autre non.\n\nÀ long terme, leurs niveaux de vie n'auront plus rien à voir.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### De quoi parle ce chapitre ?\nCe chapitre pose le décor du cours. Il part d'une grande question : **pourquoi certains pays sont riches et d'autres pauvres, et pourquoi la richesse d'un pays change au fil du temps ?**\n\n#### Ce que tu vas apprendre ici\n- **Mesurer la richesse** d'un pays : on utilise le PIB par habitant (la production du pays partagée entre ses habitants).\n- **Calculer une croissance** : avec des pourcentages et avec des logarithmes (un outil de maths qui rend les calculs de croissance très simples).\n- **Reconnaître les grandes régularités** observées dans le monde. On les appelle les « faits stylisés ».\n- **Distinguer deux sortes de causes** : les causes immédiates de la croissance et ses causes profondes.\n\n#### Pourquoi ce chapitre compte\nTout le reste du cours répond à des questions posées ici :\n- Malthus, Solow, Lucas, Romer et l'environnement pour le long terme ;\n- puis le court terme, avec IS-LM et OA-DA.\n\n!> Avant de comprendre comment un pays s'enrichit, il faut savoir **mesurer** sa richesse et sa croissance.",
  "short": "Ce chapitre pose le décor du cours. Il part d'une grande question :",
  "graph": null
 },
 {
  "id": "1.1",
  "title": "Long terme",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nCette section fixe le vocabulaire de base du cours.\n\n#### Ce qu'on y fait\n1. On distingue le **court terme** : les fluctuations, c'est-à-dire les petits hauts et bas autour d'une tendance.\n2. On distingue le **long terme** : la tendance elle-même, la grande direction sur des dizaines d'années.\n3. On pose les trois grandes questions du cours.\n4. On constate que le monde est très inégal.",
  "short": "Cette section fixe le vocabulaire de base du cours.",
  "graph": null
 },
 {
  "id": "1.1.1",
  "title": "Court terme VS long terme",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Imagine une entreprise qui vend soudain moins (une panne de demande).\n\n- **Court terme :** elle peut réduire les heures de travail tout de suite.\n- **Long terme :** construire une nouvelle usine ou former des ingénieurs prend des années.\n\nC'est pour ça qu'une récession de deux ans ne détruit pas la capacité de production de long terme du pays.",
  "graphs": [
   "cycle_trend"
  ],
  "figs": [
   {
    "src": "img/c1-pib-us-log.jpg",
    "caption": "Figure du cours : PIB réel des États-Unis en dollars de 2009 (échelle logarithmique)",
    "note": "La droite verte en pointillés est la tendance de long terme. Sa pente est d'environ 2 % par an (g ≈ 0,02).\n\nQuand le PIB passe au-dessus ou en dessous de cette droite, ce sont les fluctuations conjoncturelles. Pour les comprendre, il faut les outils du court terme."
   }
  ],
  "proofs": [],
  "remember": [
   "Croissance = tendance de long terme ; fluctuations = écarts autour de cette tendance.",
   "Court terme : prix et salaires encore rigides, peu d'accumulation. Long terme : prix ajustés, stocks de capital et technologie qui changent beaucoup.",
   "Règle de pouce : < 10 ans = court terme, > 10 ans = long terme."
  ],
  "explanation": "#### En une phrase\nLe PIB d'un pays monte sur le long terme, mais en faisant des zigzags : on étudie séparément la **montée** et les **zigzags**.\n\n#### Imagine…\n> **Imagine que tu montes une colline en sautillant.** Tu vas globalement vers le haut : c'est la **tendance**.\n> Mais à chaque pas, tu montes un peu puis tu redescends un peu : ce sont les **zigzags**.\n\n#### La tendance et les zigzags\nUne économie ne progresse pas en ligne droite.\n\n- Son PIB suit une **tendance** : c'est la croissance de long terme.\n- Il fait aussi des **zigzags** autour de cette tendance : des crises, puis des reprises.\n\nPour étudier ces deux phénomènes, on les sépare.\n\n**Les théories de la croissance** s'intéressent seulement au **taux de croissance moyen de longue période**. C'est la pente de la tendance (à quel point la colline est raide). Elles laissent de côté les zigzags.\n\n#### Comment savoir si on est à court ou à long terme ?\nIl y a **deux marqueurs** (deux indices) :\n\n1. **L'ajustement des prix et des salaires.** À court terme, ils ne s'ajustent pas tout de suite : on dit qu'ils sont « rigides ». À long terme, ils ont eu le temps de s'adapter.\n2. **L'accumulation significative des stocks.** Il s'agit de trois stocks :\n   - le capital physique (les machines, les bâtiments) ;\n   - le capital humain (les compétences, l'éducation) ;\n   - la technologie.\n   À long terme, ces stocks ont eu le temps de beaucoup changer.\n\n#### Une règle simple pour les durées\nLe cours propose une **dichotomie approximative** (une séparation en deux). C'est une règle de pouce, pas une date exacte :\n\n- **Court terme (moins de 10 ans)** : on analyse les **fluctuations** (les récessions et les booms). C'est le sujet de la deuxième moitié du cours, les chapitres 6 à 9.\n- **Long terme (plus de 10 ans)** : on analyse la **tendance**. C'est le sujet des chapitres 2 à 5.\n\n!> Croissance = la pente de la tendance (long terme). Fluctuations = les zigzags autour d'elle (court terme).",
  "short": "Le PIB d'un pays monte sur le long terme, mais en faisant des zigzags :",
  "graph": "cycle_trend"
 },
 {
  "id": "1.1.2",
  "title": "Questions auxquelles on va répondre plus tard :",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Voici chaque question avec un exemple concret :\n\n1. Pourquoi le PIB par habitant des États-Unis double-t-il environ tous les 35 ans ?\n2. Pourquoi un habitant du Niger est-il environ 100 fois moins riche qu'un habitant de la Suisse ?\n3. L'économie mondiale peut-elle continuer à croître à 2 % par an sans épuiser les ressources ?",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nTout le cours est construit autour de trois grandes questions.\n\n#### Question 1 : qu'est-ce qui fait grandir l'économie ?\n**Quels sont les moteurs de la croissance à long terme ?**\n\nAutrement dit : qu'est-ce qui fait augmenter la production par habitant, année après année ?\n\nLes réponses du cours :\n- le capital physique (modèle de Solow) ;\n- le capital humain (modèle de Lucas) ;\n- les idées et la technologie (modèle de Romer).\n\n#### Question 2 : pourquoi pas tous au même niveau ?\n**Pourquoi certains pays sont-ils plus riches que d'autres ?**\n\nOn appelle ça le **développement comparatif**. On compare les niveaux de vie entre pays et on cherche d'où viennent les écarts.\n\n#### Question 3 : est-ce que ça peut durer ?\n**Existe-t-il des limites à la croissance ? Peut-on croître sans détruire l'environnement ?**\n\nRéponse au chapitre 5 : ressources épuisables (qui finissent par manquer), pollution, climat.",
  "short": "Tout le cours est construit autour de trois grandes questions.",
  "graph": null
 },
 {
  "id": "1.1.3",
  "title": "Citation de Lucas (1988)",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Une différence de croissance de seulement 1 point de pourcentage par an paraît minuscule : 1 % contre 2 %.\n\n- Après 70 ans, le pays à 1 % aura doublé son niveau de vie.\n- Le pays à 2 % l'aura multiplié par 4.\n\nC'est la raison pour laquelle « il devient impossible de penser à autre chose ».",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### Ce qu'a écrit Lucas\nL'économiste Robert Lucas a écrit en 1988 :\n\n> « Le gouvernement de l'Inde peut-il agir de sorte que son pays croisse au même taux que l'Indonésie ou l'Égypte ? Si oui, que doit-il faire au juste ? Sinon, que peut-il y avoir dans la nature de l'Inde pour qu'il en soit ainsi ? »\n\n> « Les conséquences que les réponses à ces questions entraînent pour le bien-être humain sont immenses : si on commence à y réfléchir, il devient impossible de penser à autre chose. »\n\n#### Ce que ça veut dire, en mots simples\n**Ce que Lucas veut dire :** ce n'est pas un jeu intellectuel.\n\nComprendre pourquoi un pays croît plus vite qu'un autre, c'est comprendre comment améliorer concrètement la vie de millions de personnes.\n\n#### Une question à deux faces\nLa question de Lucas est double :\n\n1. *Une politique publique peut-elle changer le taux de croissance ?* Si oui, laquelle ?\n2. *Y a-t-il quelque chose dans la nature même d'un pays qui l'en empêche ?* Par exemple sa géographie, sa culture ou son histoire.\n\n!> Une petite différence de croissance, répétée pendant des dizaines d'années, change la vie de millions de gens.",
  "short": "L'économiste Robert Lucas a écrit en 1988 :",
  "graph": null
 },
 {
  "id": "1.1.4",
  "title": "Monde inégal",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Une personne n'a pas le même pouvoir d'achat (ce qu'elle peut acheter avec son argent) selon le pays où elle vit. C'est vrai même quand les montants affichés se ressemblent.\n\nC'est pourquoi on compare les pays en PIB par tête ajusté pour la PPA.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c1-nuit-nasa.jpg",
    "caption": "Luminosité nocturne (2012, NASA)",
    "note": "Les zones éclairées correspondent aux économies riches et densément peuplées."
   },
   {
    "src": "img/c1-pib-carte-2022.jpg",
    "caption": "Carte du PIB par habitant en 2022 (avec correction PPA)",
    "note": "Les valeurs sont ajustées pour l'inflation et pour les différences de coût de la vie entre pays."
   },
   {
    "src": "img/c1-world-100-people.jpg",
    "caption": "« The World as 100 People over the last two centuries » (Our World in Data)",
    "note": "C'est une perspective historique de long terme.\n\nDepuis la révolution industrielle, les progrès sont considérables : pauvreté extrême, éducation de base, mortalité infantile, vaccination, démocratie."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLe monde est profondément inégal : les écarts de richesse entre pays sont gigantesques.\n\nLe cours part de ce constat, puis cherche à l'expliquer.\n\n#### Trois façons de le voir\nLes figures ci-dessous montrent ces inégalités de trois façons :\n\n1. **La nuit vue depuis l'espace (NASA, 2012).** Les zones très éclairées sont les régions riches et peuplées. Les zones sombres (l'Afrique, une partie de l'Asie) sont celles où l'accès à l'électricité et l'activité économique sont faibles.\n2. **Le PIB par habitant en 2022.** Il est ajusté pour l'inflation (la hausse des prix) et pour les différences de coût de la vie. On dit « avec correction PPA » : parité de pouvoir d'achat. Les pays les plus riches sont en bleu foncé.\n3. **« Le monde en 100 personnes sur les deux derniers siècles »** (Our World in Data). Sur le long terme, depuis la révolution industrielle :\n   - la pauvreté extrême, l'analphabétisme (ne pas savoir lire) et la mortalité infantile (les bébés qui meurent) ont reculé de façon spectaculaire ;\n   - la vaccination, l'éducation de base et la démocratie ont progressé.",
  "short": "Le monde est profondément inégal : les écarts de richesse entre pays sont gigantesques.",
  "graph": null
 },
 {
  "id": "1.2",
  "title": "PIB",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLe PIB mesure la valeur de tout ce qu'un pays produit pendant une année.\n\n#### Ce qu'on fait dans cette section\nPour comparer les niveaux de vie, on fait trois choses :\n1. on rapporte le PIB au nombre d'habitants ;\n2. on enlève l'effet de l'inflation (la hausse générale des prix) ;\n3. on tient compte des écarts de prix entre pays.\n\nOn apprend ensuite :\n- à calculer un taux de croissance ;\n- à utiliser les logarithmes ;\n- à retenir la règle des 70.",
  "short": "Le PIB mesure la valeur de tout ce qu'un pays produit pendant une année.",
  "graph": null
 },
 {
  "id": "1.2.1",
  "title": "Rappel Pib par tête",
  "type": "point",
  "formulas": [
   {
    "title": "PIB par tête",
    "tex": "y_t=\\frac{Y_t}{Pop_t}",
    "intuition": "On partage la production totale entre tous les habitants : c'est le revenu « moyen » par personne, la taille de la part de gâteau de chacun.",
    "read": "« Petit y à la date t égale grand Y divisé par la population. »",
    "vars": [
     [
      "y_t",
      "PIB (ou revenu) par tête à la date t"
     ],
     [
      "Y_t",
      "PIB total (valeur de la production du pays)"
     ],
     [
      "Pop_t",
      "population (nombre d'habitants)"
     ]
    ],
    "effects": [
     "Si Y_t augmente (population inchangée) → y_t augmente : chacun est en moyenne plus riche.",
     "Si Pop_t augmente (production inchangée) → y_t diminue : la même production doit être partagée entre plus de personnes.",
     "Si Y_t et Pop_t augmentent au même rythme → y_t ne bouge pas : il n'y a pas d'enrichissement par personne."
    ],
    "example": "Un pays produit 600 milliards et compte 10 millions d'habitants : y = 600 milliards ÷ 10 millions = 60 000 par tête. Si la population passe à 12 millions sans hausse de la production, y tombe à 600 milliards ÷ 12 millions = 50 000."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "**Grand pays, petites parts.** Un pays très peuplé peut avoir un PIB total énorme mais un faible PIB par habitant. Par exemple l'Inde ou la Chine, en comparaison de la Suisse.\n\n**Les prix ne sont pas les mêmes partout.** 100 USD achètent beaucoup plus de choses à New Delhi qu'à New York. Sans PPA, on sous-estimerait le niveau de vie des pays où les prix sont bas.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nPour mesurer la richesse d'une nation, on utilise le **PIB par tête** : le PIB divisé par le nombre d'habitants. C'est notre indicateur du niveau de vie.\n\n#### Imagine…\n> **Imagine un gâteau** : c'est tout ce que le pays produit en un an (le PIB).\n> Le PIB par tête, c'est la taille de la part de chaque habitant si on coupait le gâteau en parts égales.\n\n#### Trois corrections pour comparer correctement\nPour pouvoir **comparer au cours du temps et entre pays**, il faut faire trois corrections.\n\n**1. Ajustement pour l'inflation : le PIB réel.**\n- Si les prix doublent, le PIB « nominal » (calculé aux prix du moment) double aussi.\n- Pourtant, on ne produit pas plus !\n- Le PIB réel, lui, est mesuré à prix constants. Il ne compte que les vraies quantités produites.\n\n**2. Comparaison entre pays (1) : utiliser une même monnaie.**\nOn ne peut pas comparer des francs, des roupies et des dollars sans les convertir dans une même monnaie.\n\n**3. Comparaison entre pays (2) : utiliser un taux de conversion qui reflète le pouvoir d'achat.**\n- 100 USD n'offrent pas le même pouvoir d'achat à New York et à New Delhi.\n- On utilise donc le **PIB par tête ajusté pour la PPA** (Parité de Pouvoir d'Achat).\n- La PPA corrige les montants pour qu'ils représentent la même quantité de choses achetées.",
  "short": "Pour mesurer la richesse d'une nation, on utilise le PIB par tête :",
  "graph": null
 },
 {
  "id": "1.2.2",
  "title": "Pourquoi regarder le PIB par tête ?",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "- Passer d'un revenu de 1 000 à 2 000 dollars par an améliore énormément la vie : on peut mieux se nourrir et se soigner.\n- Passer de 100 000 à 101 000 ne change presque rien.\n\nC'est l'utilité marginale décroissante.",
  "graphs": [
   "wellbeing_gdp"
  ],
  "figs": [
   {
    "src": "img/c1-gapminder.jpg",
    "caption": "Revenu, santé et autres indicateurs (type Gapminder)",
    "note": "Les pays riches sont aussi, en général, ceux où l'espérance de vie et les autres indicateurs de développement humain sont élevés."
   },
   {
    "src": "img/c1-idh-revenu.jpg",
    "caption": "IDH vs revenu national par tête (Perkins et al., 2013)",
    "note": "Il y a une corrélation très nette entre IDH et revenu par tête (en échelle log)."
   },
   {
    "src": "img/c1-bonheur-carte.jpg",
    "caption": "Géographie du bonheur : World Happiness Report 2015",
    "note": "De nouveau, la carte est corrélée avec le PIB par habitant."
   },
   {
    "src": "img/c1-pib-carte-ppa.jpg",
    "caption": "PIB par habitant (avec correction PPA)",
    "note": "À comparer avec la carte du bonheur ci-dessus."
   },
   {
    "src": "img/c1-bonheur-log-revenu.jpg",
    "caption": "Bonheur et revenu : échelle linéaire (à gauche) vs échelle log (à droite)",
    "note": "De 0 à 100 000 : plus le revenu augmente, plus le bonheur augmente.\n\nEnsuite, le bonheur marginal (le bonheur en plus pour chaque euro en plus) baisse et la courbe devient plate. C'est l'utilité marginale décroissante."
   }
  ],
  "proofs": [],
  "remember": [
   "PIB/tête : un seul chiffre, corrélé à l'IDH et au bonheur → pratique.",
   "Limite : très réducteur, le bien-être humain ne se réduit pas à l'économie.",
   "Bonheur ≈ droite en fonction du logarithme du revenu (utilité marginale décroissante).",
   "Bonheur : échelle de Cantril (de 1 à 10). La corrélation avec le revenu se voit entre pays ET entre ménages (USA, 1972-2006)."
  ],
  "explanation": "#### En une phrase\n**Le PIB par tête est fortement corrélé aux mesures de développement humain** : quand l'un est haut, l'autre l'est souvent aussi.\n\nCes mesures, ce sont par exemple l'espérance de vie (combien d'années on vit en moyenne) ou l'éducation. On les résume dans l'IDH, l'Indice de Développement Humain.\n\n#### Ses avantages\n- Il y a **une seule variable à expliquer**. On dit que c'est un indicateur monodimensionnel (un seul chiffre). C'est donc plus simple.\n- Il est **corrélé avec beaucoup d'autres indicateurs** du développement humain.\n\n#### Son inconvénient\n- Il est **très réducteur**. Le progrès d'un être humain ne se réduit pas à sa croissance économique : il y a aussi la santé, la liberté, l'environnement, les relations, etc.\n\n#### L'échelle du bonheur (échelle de Cantril)\nComment mesurer le bonheur ? On pose une question toute simple, l'**échelle de Cantril** :\n- imagine une échelle avec des barreaux numérotés ;\n- tout en bas : la pire vie possible pour toi ; tout en haut (barreau 10) : la meilleure ;\n- « Sur quel barreau es-tu aujourd'hui ? »\n\nC'est une mesure **subjective** : chacun juge sa propre vie.\n\n#### Mais il dit quand même beaucoup de choses\n**Mais** : même s'il n'est qu'un seul chiffre, le PIB capture de bonnes informations sur l'**épanouissement personnel (bonheur subjectif)**, c'est-à-dire le bonheur tel que les gens le ressentent.\n\n- Les cartes du « World Happiness Report 2015 » et du PIB par habitant se ressemblent fortement.\n- La relation bonheur–revenu est **concave**. Ça veut dire : plus le revenu augmente, plus le bonheur augmente, mais de moins en moins vite.\n- Les économistes appellent ça l'utilité marginale décroissante : chaque euro en plus fait un peu moins plaisir que le précédent.\n- Si on met le revenu en échelle logarithmique, cette courbe devient une droite.\n- Et ce n'est pas vrai seulement **entre pays** : c'est vrai aussi **entre les ménages d'un même pays**. Aux États-Unis, de 1972 à 2006, les familles plus riches se disent en moyenne plus heureuses, et là aussi la courbe s'aplatit.\n\n> **Imagine que tu as très faim.** La première part de pizza te rend très heureux. La deuxième, un peu moins. La dixième, presque plus du tout. C'est ça, l'utilité marginale décroissante.",
  "short": "Le PIB par tête est fortement corrélé aux mesures de développement humain :",
  "graph": "wellbeing_gdp"
 },
 {
  "id": "1.2.3",
  "title": "Croissance du PIB",
  "type": "point",
  "formulas": [
   {
    "title": "Définition du taux de croissance",
    "tex": "g_t\\equiv\\frac{y_{t+1}-y_t}{y_t}=\\frac{\\Delta y_t/\\Delta t}{y_t}\\approx\\frac{\\Delta\\log y_t}{\\Delta t}",
    "intuition": "On divise la variation par le niveau de départ : on obtient un pourcentage. Pour de petites variations, c'est aussi la variation du logarithme.",
    "read": "« g égale la variation de y divisée par y ; c'est à peu près la variation du log de y. »",
    "vars": [
     [
      "g_t",
      "taux de croissance de y entre t et t+1 (en décimal, 0,02 = 2 %)"
     ],
     [
      "y_t",
      "niveau de la variable (ex. PIB par tête) à la date t"
     ],
     [
      "\\Delta y_t",
      "variation de y_t sur la période (y_{t+1} − y_t)"
     ],
     [
      "\\Delta t",
      "durée de la période (ici 1 an)"
     ]
    ],
    "effects": [
     "Si y_{t+1} est plus grand que y_t → g_t > 0 (croissance) ; s'il est plus petit → g_t < 0 (récession).",
     "À variation \\(\\Delta y\\) égale, un niveau de départ y_t plus élevé donne un g_t plus faible : il est plus difficile de croître vite quand on est déjà haut."
    ],
    "example": "Taux de croissance sur 25 ans (exemple du cours) : (y_{2025} − y_{2000}) / y_{2000}, divisé par 25 si l'on veut un taux annuel moyen. Exemple simple : si y passe de 100 à 110, g = (110 − 100)/100 = 10/100 = 10 %."
   },
   {
    "title": "Évolution temporelle du niveau",
    "tex": "y_{t+1}=(1+g_t)\\times y_t",
    "intuition": "Pour obtenir le niveau de l'an prochain, on multiplie le niveau actuel par (1 + taux de croissance).",
    "read": "« Le niveau de demain égale (1 plus g) fois le niveau d'aujourd'hui. »",
    "vars": [
     [
      "y_{t+1}",
      "niveau l'an prochain"
     ],
     [
      "g_t",
      "taux de croissance entre t et t+1"
     ],
     [
      "y_t",
      "niveau actuel"
     ]
    ],
    "effects": [
     "↑ g_t ⇒ ↑ y_{t+1} : plus de croissance donne un niveau futur plus haut.",
     "↑ y_t ⇒ ↑ y_{t+1} proportionnellement : une économie plus riche aujourd'hui sera plus riche demain, à taux identique.",
     "g_t = 0 ⇒ y_{t+1} = y_t : stagnation (on ne bouge pas)."
    ],
    "example": "y_t = 100 et g_t = 3 %, c'est-à-dire 0,03. Donc y_{t+1} = 1,03 × 100 = 103."
   }
  ],
  "steps": [
   "Choisir deux dates (par exemple 2000 et 2025) et relever le niveau du PIB par tête à chacune.",
   "Calculer (niveau final − niveau initial) / niveau initial.",
   "Si l'on veut un taux annuel, diviser par le nombre d'années (c'est une approximation) ou utiliser les logarithmes (voir 1.2.4).",
   "Convertir : G % = 100 × g (et g = G/100)."
  ],
  "warning": "Ne pas confondre :\n- **g** : le taux en décimal, par exemple 0,02 ;\n- **G** : le même taux en pourcentage, par exemple 2.\n\nDans les formules, on utilise g. Dans le langage courant, on dit G.",
  "example": "",
  "graphs": [
   "growth"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLe **taux de croissance** dit de combien une grandeur a augmenté, **en proportion**, d'une période à la suivante.\n\n#### La recette\nPour le PIB par tête \\(y\\), on calcule :\n\n**(valeur finale − valeur initiale) / valeur initiale**\n\nOn le définit sur une période \\(\\Delta t = 1\\) : en général un an.\n\n> **Imagine ta taille.** Tu passes de 100 cm à 110 cm. Tu as grandi de 10 cm. Mais en proportion, tu as grandi de 10 sur 100, soit 10 %.\n\n#### Le lien avec le logarithme\nPour des variations **petites**, le taux de croissance est (presque) égal à la **différence de logarithmes**.\n\nC'est le lien entre le « pourcentage » et le « log ». Il servira tout le long du cours.\n\nPourquoi ? En maths, la dérivée du log de \\(f\\) par rapport à \\(x\\) est \\(f'(x)/f(x)\\). C'est une variation divisée par le niveau : exactement un taux de croissance. Une petite différence de log représente donc un taux de croissance.\n\n#### Passer d'une année à la suivante\n**Évolution temporelle du niveau :** si l'on connaît le niveau d'aujourd'hui et le taux de croissance, on obtient le niveau de demain en multipliant par \\(1+g\\).\n\n**Attention (annotation du cours) :** un petit changement du taux de croissance à court terme aura beaucoup d'impact à long terme !\n\n#### Ordre de grandeur et unité\nLe taux \\(g\\) s'écrit en décimal. Le pourcentage \\(G\\) s'obtient en multipliant par 100 :\n- 1 pourcent de croissance ↔ \\(g = 0{,}01 = 1/100\\)\n- 2,5 pourcents de croissance ↔ \\(g = 0{,}025 = 2{,}5/100\\)\n- G pourcent de croissance ↔ \\(g = G/100\\)",
  "short": "Le taux de croissance dit de combien une grandeur a augmenté, en proportion, d'une période à la suivante.",
  "graph": "growth"
 },
 {
  "id": "1.2.4",
  "title": "De l'utilité du log",
  "type": "point",
  "formulas": [
   {
    "title": "Croissance cumulée (exponentielle)",
    "tex": "y_t=(1+g)\\times y_{t-1}=(1+g)(1+g)\\,y_{t-2}=\\dots=y_0\\times(1+g)^t",
    "intuition": "Un taux de croissance constant fait croître le niveau de façon exponentielle : chaque année, la croissance s'applique à un niveau déjà plus haut, comme une boule de neige.",
    "read": "« Le niveau à la date t égale le niveau de départ fois (1 plus g) puissance t. »",
    "vars": [
     [
      "y_t",
      "niveau à la date t"
     ],
     [
      "y_0",
      "niveau initial (au départ)"
     ],
     [
      "g",
      "taux de croissance annuel moyen (décimal)"
     ],
     [
      "t",
      "nombre d'années"
     ]
    ],
    "effects": [
     "↑ y_0 ⇒ ↑ y_t proportionnellement (le doublement de y_0 double y_t).",
     "↑ g ⇒ ↑ y_t, et l'effet devient **énorme** quand t est grand (effet exponentiel).",
     "↑ t ⇒ ↑ y_t si g > 0."
    ],
    "example": "On part de 100 pendant 100 ans. À 1,2 % → 100 × 1,012^100 ≈ 330. À 1,5 % → 100 × 1,015^100 ≈ 443. Un écart de seulement 0,3 point donne un niveau final 34 % plus élevé."
   },
   {
    "title": "Taux de croissance moyen par les logarithmes",
    "tex": "\\frac{\\log y_t-\\log y_0}{t}=\\log(1+g)\\approx g",
    "intuition": "La pente de la droite qui relie log y à t est le taux de croissance moyen.",
    "read": "« La différence des logs divisée par le nombre d'années donne à peu près g. »",
    "vars": [
     [
      "\\log y_t - \\log y_0",
      "variation totale du log du revenu entre 0 et t"
     ],
     [
      "t",
      "nombre d'années écoulées"
     ],
     [
      "g",
      "taux de croissance annuel moyen"
     ]
    ],
    "effects": [
     "Plus la droite (log y en fonction de t) est pentue, plus g est élevé.",
     "Deux pays qui ont la même pente ont le même taux de croissance, même si leurs niveaux sont très différents."
    ],
    "example": "Un revenu passe de 100 à 200 en 35 ans : (log 200 − log 100)/35 = 0,693/35 ≈ 0,0198, soit environ 2 % par an."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "On dessine le PIB par habitant de plusieurs pays en échelle logarithmique.\n\n- Des droites **parallèles** veulent dire des taux de croissance **identiques**, même si le pays le plus riche est loin au-dessus.\n- Une droite qui devient **plus pentue** signale une **accélération** de la croissance.",
  "graphs": [
   "log_trajectories"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Du niveau cumulé au taux de croissance moyen",
    "steps": [
     {
      "text": "On part de la définition du niveau de demain : le niveau de cette année est (1 + g) fois celui de l'an dernier.",
      "tex": "y_t=(1+g)\\,y_{t-1}"
     },
     {
      "text": "On remplace y_{t-1} par (1+g)·y_{t-2}, puis encore une fois, etc., jusqu'à la date 0. À chaque étape on ajoute un facteur (1 + g). Au bout de t étapes, on en a t : c'est (1 + g) puissance t.",
      "tex": "y_t=(1+g)(1+g)\\,y_{t-2}=\\dots=y_0\\times(1+g)^t"
     },
     {
      "text": "On prend le logarithme de chaque côté. Le log change la multiplication en addition, et la puissance t en « t fois ».",
      "tex": "\\log y_t=\\log y_0+t\\,\\log(1+g)"
     },
     {
      "text": "On isole le taux de croissance moyen : on passe log y₀ de l'autre côté et on divise par t. Comme g est petit, log(1 + g) ≈ g.",
      "tex": "\\frac{\\log y_t-\\log y_0}{t}=\\log(1+g)\\approx g"
     }
    ]
   }
  ],
  "remember": [
   "Niveau cumulé : \\(y_t = y_0 (1+g)^t\\).",
   "En log : \\(\\log y_t = \\log y_0 + t\\log(1+g)\\), droite de pente \\(\\log(1+g)\\approx g\\)."
  ],
  "explanation": "#### En une phrase\nQuand on grandit chaque année du même pourcentage, la croissance s'accumule comme des intérêts : c'est une croissance **exponentielle**, et le log la transforme en une simple droite.\n\n#### Croissance cumulée\n**Croissance cumulée avec un taux de croissance annuel moyen \\(g\\) :**\n- on applique la formule du niveau de demain à chaque période ;\n- on remonte ainsi jusqu'au début.\n\nLe niveau à la date \\(t\\) est le niveau initial multiplié par \\((1+g)^t\\) : on a multiplié \\(t\\) fois par \\((1+g)\\).\n\n#### Imagine…\n> **Imagine une boule de neige qui roule.** Plus elle est grosse, plus elle ramasse de neige à chaque tour. Elle grossit donc de plus en plus vite.\n> La croissance fait pareil : chaque année, le pourcentage s'applique à un niveau déjà plus haut.\n\n#### Une petite différence devient énorme\nCette relation illustre la **nature exponentielle de la croissance**.\n\n**Processus exponentiel :** croître à 1,2 % sur 100 ans ou à 1,5 % sur 100 ans résultera d'une différence majeure.\n\n#### À quoi sert le log ?\n**La fonction log est très utile.** Par exemple, elle permet de calculer le **taux de croissance moyen** d'une variable \\(y_t\\) entre 0 et t.\n\nComment ? En prenant le log de chaque côté :\n- la puissance devient une multiplication ;\n- la formule devient une droite.\n\n**Évolution temporelle en log :** la **pente du trend linéaire représente donc le taux de croissance moyen**. Sur le graphique du cours, \\(\\log y_t\\) en fonction du temps est une droite de pente \\(g\\).\n\n#### Un rappel utile\nRappel : \\(\\log(1+x)\\approx x\\) pour tout \\(x\\) petit. C'est pourquoi \\(\\log(1+g)\\approx g\\).\n\n!> En échelle log, une croissance à taux constant est une **droite**, et sa **pente** est le taux de croissance.",
  "short": "Quand on grandit chaque année du même pourcentage, la croissance s'accumule comme des intérêts :",
  "graph": "log_trajectories"
 },
 {
  "id": "1.2.5",
  "title": "Quelques rappels sur les log",
  "type": "point",
  "formulas": [
   {
    "title": "Dérivée du logarithme",
    "tex": "\\frac{d\\log(x)}{dx}=\\frac{1}{x}\\qquad\\Longrightarrow\\qquad\\Delta\\log(x)\\approx\\frac{\\Delta x}{x}",
    "intuition": "Quand x varie un tout petit peu, le log de x varie du même pourcentage.",
    "read": "« La dérivée de log x est 1 sur x ; donc la variation du log de x est à peu près la variation de x divisée par x. »",
    "vars": [
     [
      "\\log(x)",
      "logarithme naturel de x"
     ],
     [
      "\\Delta x / x",
      "variation relative (le taux de croissance) de x"
     ]
    ],
    "effects": [
     "Plus x est grand, plus il faut une grande variation absolue \\(\\Delta x\\) pour obtenir le même \\(\\Delta\\log x\\).",
     "Si x augmente de 2 % → \\(\\Delta\\log x \\approx 0{,}02\\)."
    ],
    "example": ""
   },
   {
    "title": "Log d'un produit et d'un quotient",
    "tex": "\\log(xy)=\\log(x)+\\log(y)\\qquad\\text{et}\\qquad\\log\\!\\left(\\frac{x}{y}\\right)=\\log(x)-\\log(y)",
    "intuition": "Le log transforme les multiplications en additions et les divisions en soustractions.",
    "read": "« Le log de x fois y égale log x plus log y ; le log de x divisé par y égale log x moins log y. »",
    "vars": [
     [
      "x, y",
      "deux variables positives"
     ]
    ],
    "effects": [
     "Si x et y croissent, le log de leur produit croît de la somme des deux croissances."
    ],
    "example": ""
   },
   {
    "title": "Taux de croissance d'un produit et d'un quotient",
    "tex": "g_{xy}=g_x+g_y\\qquad\\text{et}\\qquad g_{x/y}=g_x-g_y",
    "intuition": "Si deux grandeurs se multiplient, leurs croissances s'ajoutent ; si on les divise, elles se soustraient.",
    "read": "« La croissance de x fois y égale la croissance de x plus celle de y ; la croissance de x divisé par y égale la croissance de x moins celle de y. »",
    "vars": [
     [
      "g_x, g_y",
      "taux de croissance de x et de y"
     ],
     [
      "g_{xy}",
      "taux de croissance du produit xy"
     ],
     [
      "g_{x/y}",
      "taux de croissance du rapport x/y"
     ]
    ],
    "effects": [
     "↑ g_x ⇒ ↑ g_{xy} et ↑ g_{x/y} (de la même quantité) ; ↑ g_y ⇒ ↑ g_{xy} mais ↓ g_{x/y}.",
     "Application : le PIB par tête est Y/Pop, donc sa croissance est la croissance du PIB moins la croissance de la population."
    ],
    "example": "Le PIB croît de 3 % et la population de 1 % → le PIB par tête croît d'environ 3 % − 1 % = 2 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Le chiffre d'affaires d'un magasin, c'est « prix × quantité ».\n\n- Les prix augmentent de 2 %.\n- Les quantités vendues augmentent de 3 %.\n\nC'est une multiplication, donc on additionne : le chiffre d'affaires augmente d'environ 2 % + 3 % = 5 %.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nTrois propriétés du logarithme à connaître par cœur pour la suite du cours.\n\n#### Propriété 1 : le log mesure la croissance\nLa dérivée de \\(\\log x\\) est \\(1/x\\).\n\nDonc, pour une petite variation : \\(\\Delta\\log x\\approx\\Delta x/x\\).\n\nEn mots : **la variation du log, c'est le taux de croissance**.\n\n#### Propriété 2 : le log simplifie les calculs\nLe log transforme :\n- un **produit en somme** (une multiplication devient une addition) ;\n- un **quotient en différence** (une division devient une soustraction).\n\n#### Propriété 3 : la conséquence pour les croissances\nConséquence pour les **taux de croissance** :\n- le taux de croissance d'un produit est la somme des taux ;\n- le taux de croissance d'un quotient est la différence des taux.\n\n!> Multiplier deux grandeurs → on **additionne** leurs croissances. Diviser → on les **soustrait**.",
  "short": "Trois propriétés du logarithme à connaître par cœur pour la suite du cours.",
  "graph": null
 },
 {
  "id": "1.2.6",
  "title": "La règle des 70",
  "type": "point",
  "formulas": [
   {
    "title": "Règle des 70",
    "tex": "t\\approx\\frac{70}{G}",
    "intuition": "Pour trouver en combien d'années une grandeur double, il suffit de diviser 70 par son taux de croissance en pourcents.",
    "read": "« Le temps pour doubler égale environ 70 divisé par G. »",
    "vars": [
     [
      "t",
      "nombre d'années pour doubler"
     ],
     [
      "G",
      "taux de croissance annuel en pourcents (G = 100 g)"
     ]
    ],
    "effects": [
     "↑ G ⇒ ↓ t : plus la croissance est rapide, plus le doublement est rapide.",
     "Le niveau initial y_0 n'a aucun effet sur t."
    ],
    "example": "G = 1 % → 70 ans ; G = 2 % → 35 ans ; G = 3,5 % → 20 ans ; G = 7 % → 10 ans."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Avec 2 % de croissance, le niveau de vie double tous les 35 ans.\n\n- À 35 ans, un enfant né aujourd'hui vivra dans une économie 2 fois plus riche.\n- À 70 ans, elle sera 4 fois plus riche (deux doublements : 2 × 2).\n\nAvec 1 %, à 70 ans, elle ne sera que 2 fois plus riche.",
  "graphs": [
   "rule70"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Démonstration de la règle des 70",
    "steps": [
     {
      "text": "On veut que le revenu double : le niveau à la date t doit valoir 2 fois le niveau de départ. On utilise la formule de croissance cumulée, avec g = G/100.",
      "tex": "y_t=2y_0=y_0\\times\\left(1+\\frac{G}{100}\\right)^t"
     },
     {
      "text": "On simplifie par y_0 : il est des deux côtés, on peut le barrer. Le niveau de départ disparaît, c'est pour ça qu'il ne compte pas.",
      "tex": "2=\\left(1+\\frac{G}{100}\\right)^t"
     },
     {
      "text": "On prend le log de chaque côté : le log fait « descendre » la puissance t devant.",
      "tex": "\\log(2)=t\\times\\log\\!\\left(1+\\frac{G}{100}\\right)"
     },
     {
      "text": "On utilise deux approximations : log(2) ≈ 0,7 et log(1+x) ≈ x pour x petit.",
      "tex": "0{,}7=t\\times\\frac{G}{100}"
     },
     {
      "text": "On isole t : on multiplie les deux côtés par 100 et on divise par G.",
      "tex": "\\frac{70}{G}=t"
     }
    ]
   }
  ],
  "remember": [
   "Temps de doublement = 70 / G (G en %).",
   "Il ne dépend pas du niveau de départ.",
   "Petites différences de taux ⇒ grosses différences de niveaux à long terme."
  ],
  "explanation": "#### La question\n**Question :** combien de temps faut-il pour qu'une quantité \\(y_0\\) double lorsqu'elle croît à un taux de \\(G\\) pourcents par an ?\n\n#### La réponse, toute simple\nOn résout \\(y_t = 2y_0\\) avec la formule de croissance. Le temps de doublement est approximativement **70 / G** années.\n\n- Si **G = 1 %**, t ≈ 70 : il faut **70 ans** à l'économie pour doubler.\n- Si **G = 2 %**, t ≈ 35 : **tous les 35 ans**, l'économie américaine double son PIB par habitant.\n\n> **Astuce :** tu n'as besoin que d'une division. Croissance de 5 % ? 70 ÷ 5 = 14 ans pour doubler.\n\n#### Deux conséquences importantes\n1. **De petites différences de taux de croissance font de grosses différences de niveaux !**\n2. **Le temps que prend le PIB pour doubler ne dépend pas du niveau initial mais de G.** Il faut autant de temps pour passer de 100 à 200 que de 1 000 à 2 000.",
  "short": "Question : combien de temps faut-il pour qu'une quantité double lorsqu'elle croît à un taux de pourcents par an ?",
  "graph": "rule70"
 },
 {
  "id": "1.3",
  "title": "Faits stylisés de la croissance et du développement",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLes « faits stylisés » sont des régularités frappantes qu'on observe dans les données. Un bon modèle de croissance doit pouvoir les expliquer.\n\n#### Les cinq faits, en bref\nIl y en a cinq :\n1. les niveaux de revenu diffèrent énormément d'un pays à l'autre ;\n2. les taux de croissance aussi ;\n3. ils changent dans le temps ;\n4. les pays changent donc de rang ;\n5. croissance et commerce international avancent ensemble.\n\n> **Imagine des indices dans une enquête.** Les faits stylisés sont les indices. Les modèles des chapitres suivants sont les explications : un bon modèle doit coller à tous les indices.",
  "short": "Les « faits stylisés » sont des régularités frappantes qu'on observe dans les données.",
  "graph": null
 },
 {
  "id": "1.3.1",
  "title": "Fait stylisé 1: il existe une variation considérable du niveau de revenu par tête (y) entre les économies.",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Un habitant d'un pays très pauvre a un revenu annuel moyen d'environ 1 % de celui d'un habitant d'un pays très riche.\n\nConcrètement : si le second gagne 100 000 par an, le premier en gagne environ 1 000.",
  "graphs": [
   "theil"
  ],
  "figs": [
   {
    "src": "img/c1-theil.jpg",
    "caption": "Décomposition des inégalités mondiales (indice de Theil, 1820–1992)",
    "note": "Inégalité globale ≈ inégalité au sein des pays + inégalité entre pays.\n\nCe sont les écarts entre pays qui expliquent l'essentiel de la hausse."
   },
   {
    "src": "img/c1-dispersion-log.jpg",
    "caption": "Dispersion des niveaux de vie en longue période (log du PIB par habitant)",
    "note": "La pente de chaque courbe = taux de croissance g.\n\nLes courbes s'éloignent les unes des autres : les écarts de niveau se sont creusés."
   },
   {
    "src": "img/c1-croissance-vs-niveau.jpg",
    "caption": "PIB/tête rapporté à celui des USA vs taux de croissance du PIB/tête (Jones, 2016)",
    "note": "L'axe horizontal est en échelle log : 1/64, 1/32, … 1 (= même PIB/tête que les USA).\n\nLes pays les plus pauvres (Mozambique, Burundi, Congo…) sont à environ 1 % du niveau des États-Unis."
   },
   {
    "src": "img/c1-croissance-apres-decollage.jpg",
    "caption": "Croissance soutenue après le décollage (log du PIB/tête)",
    "note": "À gauche : 1800-2000. À droite : 1960-2000.\n\nEn log, la pente = le taux de croissance moyen. Une fois le décollage fait, les courbes montent presque en ligne droite."
   }
  ],
  "proofs": [],
  "remember": [
   "La date du décollage explique plus de 95 % de la dispersion actuelle (Cervellati et al., 2025)."
  ],
  "explanation": "#### En une phrase\nD'un pays à l'autre, le revenu par habitant est incroyablement différent.\n\n#### L'ordre de grandeur\n**Ordre de grandeur :** les pays les plus « pauvres » ont des revenus par tête qui représentent **1 % de ceux des pays les plus riches**.\n\n#### Comment on mesure les inégalités : l'indice de Theil\nLe cours fait une **décomposition des inégalités de revenus** : il découpe l'inégalité totale en morceaux. Les inégalités sont mesurées ici avec un **indice de Theil**.\n\n- **L'indice de Theil** est une mesure statistique des inégalités de revenus ou de salaires. Il est basé sur l'entropie (une notion qui mesure le « désordre »).\n- On l'aime bien car il peut être **décomposé** en deux parties :\n  - une partie **intragroupe** : les inégalités **au sein** d'un groupe, ici à l'intérieur d'un pays ;\n  - une partie **intergroupe** : les écarts **entre** les moyennes des groupes, ici entre pays.\n- Un indice de **0** représente une égalité parfaite. Plus l'indice est élevé, plus l'inégalité est grande.\n\n#### Lecture de la figure (1820–1992)\n- L'inégalité **globale** passe de 0,42 (1820) à 0,69 (1929) puis 0,83 (1992) : elle a **doublé**.\n- L'inégalité **entre pays** passe de 0,05 à 0,33 puis 0,50 : **forte augmentation**.\n- L'inégalité **au sein des pays** reste à peu près stable : 0,37 → 0,36 → 0,33.\n\n#### Ce que ça veut dire\n**Interprétation :** choisis 2 individus au hasard dans le monde.\n\n- Leur inégalité a doublé en 200 ans.\n- Ils ont tendance à avoir des écarts de revenu 2 fois plus importants qu'il y a 200 ans.\n- La raison : **les différences entre les pays ont augmenté** (ce n'est pas bon signe).\n\n#### Les pays se sont éloignés\n**Dispersion des niveaux de vie en longue période :** sur la figure en log, les pays partent de niveaux proches vers 1820, puis ils s'écartent.\n\nLa pente de chaque courbe est son taux de croissance \\(g\\).\n\n!> Si les inégalités mondiales ont augmenté, c'est surtout parce que les **pays** se sont éloignés les uns des autres.\n\n#### D'où vient cette dispersion ? De la date du décollage\nLes pays ne se sont pas mis à grandir en même temps. Certains ont décollé vers 1800, d'autres seulement vers 1950.\n\n**Le moment du décollage (tôt ou tard) explique plus de 95 % des écarts de revenu d'aujourd'hui** (Cervellati et al., 2025). Il y a deux raisons :\n1. **Après le décollage, la croissance dure** (elle est « soutenue ») : une fois partie, elle ne s'arrête plus.\n2. **La croissance est exponentielle** : chaque année, on grandit un peu plus que l'année d'avant. Un départ en avance devient donc un écart énorme.\n\nSur la figure en logarithme, la **pente** de chaque courbe donne le **taux de croissance moyen**.\n\n> **Imagine deux boules de neige identiques.** L'une commence à rouler à midi, l'autre à 15 heures. Même si elles grossissent à la même vitesse, la première sera toujours beaucoup plus grosse.",
  "short": "D'un pays à l'autre, le revenu par habitant est incroyablement différent.",
  "graph": "theil"
 },
 {
  "id": "1.3.2",
  "title": "Faits stylisés 2 : Les taux de croissance varient considérablement d'un pays à l'autre.",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Deux pays qui commencent au même niveau peuvent finir très loin l'un de l'autre.\n\n- 5,9 % par an (Botswana) pendant 38 ans multiplie le revenu par environ 9.\n- −1,2 % par an (Niger) pendant la même durée le divise par 1,6.",
  "graphs": [
   "growth"
  ],
  "figs": [
   {
    "src": "img/c1-tableau-miracles.jpg",
    "caption": "Désastres et miracles de la croissance (1960–1998)",
    "note": "Le tableau donne le PIB réel par travailleur relatif aux États-Unis, en 1960 et en 1998, et le taux de croissance annuel moyen."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nCertains pays grandissent très vite, d'autres reculent : les vitesses de croissance sont très différentes.\n\n#### Ce que montre le tableau du cours\nLe tableau montre des **écarts importants de taux de croissance moyens** sur 1960–1998.\n\nOn y trouve deux familles :\n- les « désastres de la croissance » ;\n- les « miracles de la croissance ».\n\nLes écarts entre pays, **même en log, ne sont pas constants**. Les courbes ne sont donc pas des droites parallèles.\n\n#### Les chiffres\nIl s'agit du taux annuel moyen du PIB par travailleur, de 1960 à 1998.\n\n- **Désastres** : République centrafricaine −1,4 %, Nicaragua −1,4 %, Niger −1,2 %, Mali −1,1 %, Venezuela −0,7 %, Zimbabwe −0,7 %…\n- **Miracles** : Taïwan +6,1 %, Botswana +5,9 %, Hong Kong +5,6 %, Corée +5,2 %, Thaïlande +4,4 %, Japon +4,2 %…\n\n#### Deux exemples parlants\n- **Taïwan** passe d'un PIB réel par travailleur de 12,7 (1960) à 64,2 (1998). C'est plus de 5 fois plus.\n- **Le Venezuela** passe de 83,5 à 31,9 : il s'est appauvri.",
  "short": "Certains pays grandissent très vite, d'autres reculent :",
  "graph": "growth"
 },
 {
  "id": "1.3.3",
  "title": "Fait stylisé 3: Les taux de croissance ne sont pas nécessairement constants dans le temps",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "- Un pays qui croît à 1,3 % double son revenu en environ 54 ans (70 ÷ 1,3).\n- S'il passe à 6,4 %, il double en 11 ans (70 ÷ 6,4).\n\nPendant 20 ans à 1,3 %, il avance peu. Le changement de régime de croissance modifie complètement le destin du pays.",
  "graphs": [
   "india_growth"
  ],
  "figs": [
   {
    "src": "img/c1-inde-croissance.jpg",
    "caption": "Exemple de l'Inde : taux de croissance par sous-période",
    "note": "À partir de 1980-90, on observe un succès économique."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nUn même pays peut changer de vitesse : il peut avoir des taux de croissance **très différents selon les périodes**.\n\n#### L'exemple de l'Inde\nL'exemple du cours est l'**Inde**. Voici la croissance annuelle de son PIB par tête :\n\n| 1960-90 | 1960-80 | 1980-90 | 1990-00 | 2000-08 |\n|---|---|---|---|---|\n| 2 % | 1,3 % | 3,4 % | 4 % | 6,4 % |\n\n#### Comment lire le tableau\nÀ partir de 1980, on voit un **succès économique** :\n- la croissance passe de 1,3 % à 3,4 % ;\n- puis à 4 % ;\n- puis à 6,4 %.\n\n!> **Conclusion : la pauvreté n'est pas nécessairement définitive.** Un pays peut accélérer.",
  "short": "Un même pays peut changer de vitesse : il peut avoir des taux de croissance très différents selon les périodes.",
  "graph": "india_growth"
 },
 {
  "id": "1.3.4",
  "title": "Fait stylisé 4: La position relative d'un pays du point de vue de la distribution mondiale des revenus/tête n'est pas immuable.",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "C'est comme un classement sportif sur plusieurs saisons.\n\n- Un pays champion peut ralentir.\n- Un pays « outsider » (qu'on n'attendait pas) peut accélérer et le dépasser.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLe classement des pays du plus riche au plus pauvre peut changer : un pays riche peut redescendre, un pays pauvre peut monter.\n\n#### Pourquoi ? On combine les trois premiers faits\nSi l'on combine :\n- le **fait 1** (niveaux différents entre pays),\n- le **fait 2** (taux de croissance différents entre pays),\n- et le **fait 3** (taux de croissance variables dans le temps),\n\nalors **les pays « riches » peuvent devenir « pauvres » et vice versa.**\n\n#### Des exemples réels\n- **L'exemple de l'Argentine est frappant.** C'était l'un des pays les plus riches du monde à la fin du 19e siècle. Elle a ensuite perdu du terrain par rapport aux pays riches.\n- **À l'inverse**, la Corée du Sud ou Taïwan étaient pauvres dans les années 1960. Ils sont devenus riches.",
  "short": "Le classement des pays du plus riche au plus pauvre peut changer :",
  "graph": null
 },
 {
  "id": "1.3.5",
  "title": "Fait stylisé 5: La croissance du PIB/tête et la croissance du commerce international sont étroitement liées",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "La Chine, la Corée du Sud ou l'Irlande ont à la fois :\n- fortement augmenté leurs exportations ;\n- et fortement fait croître leur PIB par habitant.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c1-commerce-croissance.jpg",
    "caption": "Croissance du PIB et du commerce, 1945 à 2014",
    "note": "Chaque bulle est un pays (taille de la bulle = population).\n\nPlus la croissance du PIB/tête est élevée, plus la hausse des exportations en % du PIB est élevée."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLes pays dont le **commerce international** grandit vite sont, en général, aussi ceux dont le **PIB par tête** grandit vite.\n\nLe commerce international est mesuré ici par les exportations (ce qu'on vend à l'étranger) en part du PIB.\n\n#### Ce que montre la figure\nLa figure du cours s'appelle « Growth of GDP and trade, 1945 to 2014 ».\n- En abscisse (axe horizontal) : la croissance annuelle moyenne du PIB par tête.\n- En ordonnée (axe vertical) : la variation annuelle moyenne des exportations en part du PIB.\n- On voit une relation globalement croissante : les deux montent ensemble.\n\n#### Attention au sens de la flèche\n**Attention :** une corrélation ne dit pas quelle variable cause l'autre.\n\n- L'ouverture peut aider la croissance : marchés plus grands, technologies importées.\n- Mais un pays qui croît peut aussi commercer davantage.\n\nOn ne sait donc pas, avec ce seul graphique, lequel entraîne l'autre.",
  "short": "Les pays dont le commerce international grandit vite sont, en général, aussi ceux dont le PIB par tête grandit vite.",
  "graph": null
 },
 {
  "id": "1.4",
  "title": "Les causes proximales et fondamentales de la croissance",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nPour expliquer la croissance, on distingue deux niveaux de causes.\n\n#### Les deux niveaux\n- Les causes **proximales** (« proches ») : on peut les mesurer directement dans la fonction de production.\n- Les causes **fondamentales** (« profondes ») : elles influencent les premières. Ce sont la chance, la géographie, les institutions, la culture.\n\n> **Imagine une plante.** Les causes proximales, c'est l'eau, la lumière et l'engrais qu'elle reçoit. Les causes fondamentales, c'est pourquoi elle les reçoit : le climat de la région, le jardinier qui s'en occupe, etc.",
  "short": "Pour expliquer la croissance, on distingue deux niveaux de causes.",
  "graph": null
 },
 {
  "id": "1.4.1",
  "title": "Les causes proximales",
  "type": "point",
  "formulas": [
   {
    "title": "Fonction de production",
    "tex": "Y_t=F(A_t,K_t,H_t)",
    "intuition": "La production dépend de trois ingrédients : la technologie (productivité), le capital physique et le capital humain (travail qualifié). C'est comme une recette de cuisine : F est la recette, A, K et H sont les ingrédients.",
    "read": "« Grand Y égale F de A, K et H : la production dépend de la technologie, du capital physique et du capital humain. »",
    "vars": [
     [
      "Y_t",
      "PIB (production totale)"
     ],
     [
      "A_t",
      "productivité / niveau de technologie"
     ],
     [
      "K_t",
      "capital physique (machines, bâtiments, infrastructures)"
     ],
     [
      "H_t",
      "capital humain et travail (nombre de travailleurs et leurs compétences)"
     ]
    ],
    "effects": [
     "↑ K_t (toutes choses égales par ailleurs) ⇒ ↑ Y_t.",
     "↑ H_t ⇒ ↑ Y_t.",
     "↑ A_t ⇒ ↑ Y_t : mieux produire avec les mêmes quantités de facteurs.",
     "Une économie peut donc croître en accumulant plus de facteurs (\\(\\Delta K\\), \\(\\Delta H\\)) ou en les utilisant mieux (\\(\\Delta A\\))."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Une boulangerie produit plus de pain si :\n- elle achète un deuxième four (capital physique) ;\n- elle embauche des boulangers formés (capital humain) ;\n- ou elle adopte une meilleure recette (productivité).",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLes causes proximales sont les ingrédients **directs** de la production.\n\n#### Les trois causes d'Acemoglu\nAcemoglu (2009) distingue **les causes proximales de la croissance**. Ce sont celles qui ont un **effet directement mesurable sur le PIB/tête** :\n- **Accumulation de capital physique** : \\(\\Delta K_t\\) (plus de machines, de bâtiments) ;\n- **Accumulation de capital humain et de travail** : \\(\\Delta H_t\\) (plus de travailleurs, mieux formés) ;\n- **Gains de productivité et progrès technique** : \\(\\Delta A_t\\) (mieux produire avec la même chose).\n\nLe symbole \\(\\Delta\\) (« delta ») veut dire « variation », « augmentation ».\n\n#### La définition du cours\n**Définition (cours) :** les causes proximales de la croissance sont les **mécanismes immédiats et stimuli qui déclenchent ou influencent un processus de croissance**.\n\nLe cours donne deux exemples de « croissance » :\n- la croissance économique : disponibilité des facteurs de production, innovation ;\n- la croissance d'un organisme : hormones, nutrition, génétique.\n\n#### Comment on les étudie\nOn fait une **analyse fondée sur la fonction de production**, avec :\n- le PIB \\(Y_t\\) ;\n- le capital physique \\(K_t\\) ;\n- le capital humain \\(H_t\\) ;\n- la productivité \\(A_t\\).\n\nOn étudie comment **les mécanismes de marché et les incitations** (ce qui pousse les gens à agir) conduisent à accumuler ces facteurs.",
  "short": "Les causes proximales sont les ingrédients directs de la production.",
  "graph": null
 },
 {
  "id": "1.4.2",
  "title": "Les causes fondamentales",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "Corrélation ≠ causalité.\n\nUn pays peut avoir de bonnes institutions **parce qu'il est riche** (causalité inverse), et pas forcément l'inverse.",
  "example": "Les pays tempérés sont, en moyenne, plus riches que les pays tropicaux.\n\nMais est-ce la géographie qui cause directement la pauvreté ? Ou bien ses effets passent-ils par les institutions et les maladies ?\n\nDistinguer les causes est difficile. C'est pourquoi le cours se concentre sur les causes proximales.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c1-geographie-latitude.jpg",
    "caption": "Le PIB par habitant selon la latitude",
    "note": "Il est très faible près de l'équateur et nettement plus élevé aux latitudes tempérées."
   },
   {
    "src": "img/c1-geographie-carte.jpg",
    "caption": "Carte du PIB par habitant en 1995",
    "note": "La zone « tempérée centrale » est en rouge (riche) ; les zones équatoriales sont plus pauvres."
   },
   {
    "src": "img/c1-institutions.jpg",
    "caption": "PIB par habitant, droits de propriété et état de droit",
    "note": "La relation est positive, mais corrélationnelle.\n\nAttention à la causalité inverse et aux facteurs confondants."
   },
   {
    "src": "img/c1-confiance-carte.jpg",
    "caption": "Distribution spatiale des mesures de confiance",
    "note": "On voit une corrélation très nette entre confiance et PIB/hab."
   },
   {
    "src": "img/c1-confiance-scatter.jpg",
    "caption": "Confiance et PIB/tête à différents niveaux d'agrégation (entre pays, régions européennes, États américains)",
    "note": "La relation positive se retrouve à tous les niveaux d'analyse."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLes causes fondamentales **influencent les causes proximales** : elles expliquent pourquoi un pays accumule plus ou moins de capital, d'éducation et de technologie.\n\n#### Les quatre grandes causes profondes\n- **La « (mal-)chance »** : décolonisation, esclavage, conflits.\n- **La géographie** : terres, climat, accès aux ressources.\n- **Les institutions** : droits de propriété, état de droit (les règles du jeu qui protègent les gens et leurs biens).\n- **Les différences culturelles** : confiance, coopération sociale.\n\n#### Deux idées importantes\n- **À chaque force, sa réponse de politique publique.** Chaque cause appelle une action différente de l'État.\n- **Le développement de long terme est multi-factoriel** : toutes ces forces y contribuent en même temps. La question pertinente porte donc sur leur **contribution quantitative** : quel est le poids de chacune ? On le mesure par le \\(R^2\\) dans les régressions (la part des écarts que chaque cause explique).\n\n#### La géographie\n**La géographie : quelle place pour les réponses de politique publique ?**\n\nLe cours pose la question : « Est-ce que la géographie joue un rôle dans les différences de croissance ? → oui sûrement ».\n\nLa figure montre le PIB par habitant selon la latitude (la distance à l'équateur) :\n- très bas près de l'équateur ;\n- plus haut loin de l'équateur, dans les zones tempérées.\n\n#### Les institutions\n**Les institutions : attention à l'évidence corrélationnelle !**\n\nOn voit que les pays avec de meilleures institutions (protection de la propriété, état de droit) sont plus riches.\n\nMais c'est **corrélationnel et pas causal** : l'un ne cause pas forcément l'autre. Trois cas possibles :\n- **causalité** : A cause B ;\n- **causalité inverse** : B cause A. Par exemple, un pays riche peut se payer de meilleures institutions ;\n- **facteurs confondants**.\n\nUn **facteur confondant** est une variable aléatoire qui influence à la fois la variable dépendante (ce qu'on veut expliquer) et les variables explicatives (ce qui sert à expliquer). Ces facteurs sont notamment à l'origine de la différence entre **corrélation et causalité**.\n\n> **Imagine** : les jours où on vend beaucoup de glaces, il y a aussi beaucoup de coups de soleil. Les glaces ne causent pas les coups de soleil ! C'est le soleil (le facteur confondant) qui cause les deux.\n\n#### La culture : la confiance\n**Les différences culturelles : la confiance.**\n\n**Comment on la mesure :** dans une grande enquête mondiale (le *World Values Survey*, vague de 2022), on compte la part des gens qui répondent que « la plupart des gens sont dignes de confiance ». Cela mesure la confiance envers des **inconnus**, au-delà de la famille, des amis et de la communauté. On s'en sert souvent pour résumer le **capital social** (la qualité des relations dans une société).\n\nLa carte de la distribution spatiale des mesures de confiance et les nuages de points montrent une corrélation très nette entre le niveau de confiance et le PIB/tête. On la voit entre pays, entre régions européennes et entre États américains.\n\nLes notes du cours disent :\n- *« incomplétudes des contrats, tout ne peut pas être mis dans un contrat → si il y a de la confiance dans le pays, c'est ok »* ;\n- *« haut PIB car haut niveau de confiance, mais aussi parce que le PIB/hab est élevé que je peux faire confiance (facteurs confondants) »*.\n\nEn mots simples : on ne peut pas tout écrire dans un contrat, donc la confiance aide les échanges. Mais la richesse elle-même peut aussi rendre les gens plus confiants.",
  "short": "Les causes fondamentales influencent les causes proximales :",
  "graph": null
 },
 {
  "id": "1.5",
  "title": "Histoire rapide des théories de la croissance",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Chaque théorie répond à une limite de la précédente :\n\n1. Malthus ne peut pas expliquer la croissance moderne.\n2. Solow explique la croissance par le capital.\n3. Mais chez Solow, le progrès technique reste « tombé du ciel ».\n4. Lucas et Romer l'expliquent par l'éducation et les idées.\n5. Et les écologistes demandent si tout cela est soutenable.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### Pourquoi le cours se concentre sur les causes proximales\nDans ce cours, on **insiste sur les causes proximales**. Elles sont plus « faciles » à mesurer et à étudier.\n\nLes causes fondamentales posent souvent deux problèmes techniques :\n- l'**identification** : il est difficile d'isoler l'effet d'une cause parmi toutes les autres ;\n- l'**endogénéité** : la cause et l'effet s'influencent dans les deux sens.\n\n#### L'histoire en quatre étapes\n1. **19e siècle : Malthus et Ricardo (classiques).** Ils parlent de population et de rendements décroissants. Mais leur théorie est en contradiction avec la croissance soutenue du 19e et du 20e siècle (chapitre 2).\n2. **Renouveau avec Solow (années 1950 ; son article est de 1956).** Fonction de production et capital physique ; progrès technique (exogène, c'est-à-dire non expliqué par le modèle) (chapitre 3).\n3. **Années 80 : repousser la frontière de production.** Capital humain (Lucas, chapitre 3) ; économie des idées (Romer, chapitre 4).\n4. **Depuis les années 70 et plus récemment : les limites de la croissance.** Épuisement des ressources ; pollution et changement climatique (chapitre 5).",
  "short": "Dans ce cours, on insiste sur les causes proximales.",
  "graph": null
 }
]);
