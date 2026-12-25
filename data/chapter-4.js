window.COURS_DATA = window.COURS_DATA || [];
window.COURS_DATA.push(...[
 {
  "id": "4",
  "title": "Circulation des idées et mobilité du capital",
  "type": "chapter",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Une entreprise pharmaceutique dépense des années et des centaines de millions pour inventer un médicament.\n\n- Une fois la molécule inventée, la fabriquer coûte peu.\n- Si n'importe qui pouvait la copier librement, personne n'inventerait.\n\nD'où les brevets.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nCe chapitre ouvre la « boîte noire » du progrès technique : on explique d'où viennent les **idées**, puis ce qui se passe quand l'argent circule entre pays.\n\n#### Partie 1 : d'où vient le progrès technique ?\n- Chez Solow, la technologie « tombe du ciel ».\n- Ici, on explique d'où viennent les **idées** : elles sont produites par des chercheurs qui répondent à des **incitations économiques** (ils cherchent parce que ça peut rapporter).\n- Les idées ont une propriété très spéciale : la **non-rivalité** (plusieurs personnes peuvent utiliser la même idée en même temps).\n- Cette propriété donne des rendements d'échelle croissants et nécessite des droits de propriété (les brevets).\n- Le **modèle de Romer** en tire un taux de croissance du progrès technique enfin expliqué.\n\n#### Partie 2 : l'argent qui voyage\nOn étudie ensuite ce qui se passe quand les **capitaux circulent entre pays** (Solow en économie ouverte).\n\nOn découvre alors le **paradoxe de Lucas** : pourquoi les capitaux ne vont-ils pas massivement des pays riches vers les pays pauvres ?",
  "short": "Ce chapitre ouvre la « boîte noire » du progrès technique :",
  "graph": null
 },
 {
  "id": "4.1",
  "title": "Principaux concepts de l'économie des idées",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\n**C'est quoi une idée ?** Un bien très particulier : très cher à inventer, presque gratuit à reproduire.\n\n#### Les caractéristiques d'une idée\n- Il faut **beaucoup de temps et de travail** pour la produire.\n- Les idées sont de **plus en plus rentables au fil du temps**, et plus le réseau (le nombre d'utilisateurs) est grand. Attention : elles commencent souvent par plusieurs années à pertes !\n- **Coût de production unitaire très élevé, mais une fois produite, elle ne coûte presque plus rien !**\n\n> **Exemple : un album de musique.** Le créer demande des mois d'enregistrement et de production. Mais une fois enregistré, l'écouter une fois de plus ne coûte plus rien.\n\n#### Où innove-t-on ?\nLes **USA** sont l'endroit où il y a le plus de tests d'entreprises biotech, car **le marché est énorme** → il y a sûrement des investisseurs !\n\n#### Des exemples d'idées\n**Exemples :** un film, un album de musique, des médicaments, un modèle économique, etc.",
  "short": "C'est quoi une idée ? Un bien très particulier :",
  "graph": null
 },
 {
  "id": "4.1.1",
  "title": "L'économie de la connaissance",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "- Dans une économie agricole, ce qui compte est la terre.\n- Dans une économie industrielle, ce sont les machines.\n- Dans une économie de la connaissance (logiciels, médicaments, finance), ce sont les idées et les brevets.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nAprès les machines et l'éducation, on étudie maintenant comment les **idées** se fabriquent.\n\n#### Ce qu'on a vu avant\n**Ce qu'on a vu :** le chapitre 3 étudie deux moteurs de croissance :\n- l'accumulation du capital physique, \\(\\Delta K_t\\) ;\n- l'accumulation du capital humain, \\(\\Delta H_t\\).\n\nJusqu'ici, on a considéré que le **progrès technique, \\(\\Delta A_t\\), était exogène** (il valait même 0 chez Lucas).\n\n#### Ce qu'on fait maintenant\n**Ce chapitre** étudie le **rôle des incitations économiques, des marchés et de la R&D** (recherche et développement) dans l'innovation et le progrès technique.\n\nOn va **modéliser la dynamique endogène du progrès technique** : expliquer le progrès technique à l'intérieur du modèle.\n\n→ Cette **économie des idées** utilise des mécanismes observés dans les sociétés **post-industrielles**, dites « **économies basées sur la connaissance** ».",
  "short": "Après les machines et l'éducation, on étudie maintenant comment les idées se fabriquent.",
  "graph": null
 },
 {
  "id": "4.1.2",
  "title": "Exemple du médicament",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "On ne voit que les médicaments qui ont réussi.\n\nLeur prix doit couvrir aussi la recherche des médicaments qui ont échoué : c'est le biais de survie.",
  "example": "Le médicament vendu 3 079 CHF coûte 190 CHF à produire.\n\nLa différence ne vient pas d'une cupidité sans limite : elle sert à rembourser les milliers de molécules testées qui n'ont jamais abouti.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c4-medicament-timeline.jpg",
    "caption": "Les étapes d'un médicament",
    "note": "De la recherche fondamentale à l'expiration du brevet : environ 25 ans.\n\nChaque essai clinique coûte plusieurs millions."
   },
   {
    "src": "img/c4-medicament-couts.jpg",
    "caption": "Estimation des coûts de R&D ajustés au risque",
    "note": "Les coûts de R&D « pour la Suisse » = coûts de R&D ajustés au risque × part des ventes suisses dans les ventes mondiales.\n\nBénéfice par unité = prix − R&D par unité − production − distribution."
   },
   {
    "src": "img/c4-kisqali-donut.jpg",
    "caption": "Décomposition du prix du Kisqali",
    "note": "Marge bénéficiaire 43,3 %, R&D 40,3 %, distribution 10,2 %, production 6,2 %."
   },
   {
    "src": "img/c4-kisqali-fiche.jpg",
    "caption": "Fiche du Kisqali (Novartis)",
    "note": "Prix public de 3 079,15 CHF contre un coût de production de 189,76 CHF par unité."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\n**Le médicament est le « bien-idée » typique : coûts fixes élevés et coûts de production faibles.**\n\nIl représente environ **30 % des exportations de la Suisse**.\n\n#### Un exemple concret : le Kisqali\n**Un exemple, le Kisqali (Novartis, traitement du cancer du sein HER2−)** :\n- Prix public par unité (63 comprimés de 200 mg) : **3 079,15 CHF**.\n- Coût de production par unité : **189,76 CHF**.\n- Coût annuel en monothérapie (ce médicament seul) : 37 000 CHF ; 43 000 CHF en thérapie combinée.\n- Chiffre d'affaires mondial depuis la première autorisation (2017) : 2,2 milliards CHF.\n- En Suisse, depuis l'admission dans la Liste des spécialités (06/2019) : 8 millions CHF.\n\n#### Où va l'argent ?\n**Décomposition du prix :**\n\n| Part | % du prix |\n|---|---|\n| R&D | 40,3 % |\n| Production | 6,2 % |\n| Distribution | 10,2 % |\n| **Marge bénéficiaire** | **43,3 %** |\n\n**La marge bénéficiaire est élevée pour pouvoir inclure les R&D qui ne peuvent pas être directement imputées aux produits.** Ce sont les tests pré-cliniques, les recherches qui n'ont pas abouti, etc.\n\n#### Le long parcours d'un médicament (≈ 25 ans)\n1. Recherche fondamentale.\n2. Phase pré-clinique.\n3. Octroi du brevet (année 0).\n4. Phases cliniques I, II, III. Chaque essai clinique coûte plusieurs millions (la note du cours indique ≈ 8 millions).\n5. Autorisation de mise sur le marché (par Swissmedic, vers 10 ans).\n6. Remboursement par l'assurance-maladie (OFSP).\n7. Études après commercialisation (le médicament « devient moins cher »).\n8. Expiration du brevet (vers 20 ans).\n9. Arrivée des génériques (des copies moins chères).\n\n#### Le piège : on ne voit que les gagnants\n**⚠ Attention au biais rétrospectif de réussite/survie en observant les prix dans l'échantillon des médicaments commercialisés !**\n1. **Une molécule sur 10 000 criblées est prometteuse.** (« Criblées » : testées.)\n2. **La marge chargée sur les médicaments commercialisés couvre la R&D « perdue » sur les échecs de développement.**\n\n**Le délai avant la mise sur le marché augmente tendanciellement : 10 ans → 12-15 ans.**\n\n> **Imagine un chercheur d'or.** Il creuse 10 000 trous pour trouver une seule pépite. Le prix de cette pépite doit payer tous les trous vides.",
  "short": "Le médicament est le « bien-idée » typique :",
  "graph": null
 },
 {
  "id": "4.1.3",
  "title": "Le concept de non-rivalité",
  "type": "point",
  "formulas": [
   {
    "title": "Coût moyen d'une idée",
    "tex": "c_M=\\frac{\\bar C}{Y}+c",
    "intuition": "Le coût fixe (très élevé) est partagé entre toutes les unités vendues : plus on vend, plus le coût par unité baisse.",
    "read": "« Le coût moyen égale le coût fixe divisé par la quantité, plus le coût marginal. »",
    "vars": [
     [
      "c_M",
      "coût unitaire moyen"
     ],
     [
      "\\bar C",
      "coût fixe de production de l'idée (R&D)"
     ],
     [
      "Y",
      "nombre d'unités produites/vendues"
     ],
     [
      "c",
      "coût marginal de production (faible mais > 0)"
     ]
    ],
    "effects": [
     "↑ Y ⇒ ↓ c_M : plus le marché est grand, plus le coût moyen est faible (rendements croissants).",
     "↑ C̄ ⇒ ↑ c_M : plus la R&D coûte cher, plus le prix minimal pour être rentable est élevé.",
     "↑ c ⇒ ↑ c_M (de la même quantité)."
    ],
    "example": "C̄ = 1 000 000, c = 2. Pour Y = 100 000 : c_M = 1 000 000/100 000 + 2 = 10 + 2 = 12. Pour Y = 1 000 000 : c_M = 1 + 2 = 3."
   },
   {
    "title": "Coût total d'une idée",
    "tex": "CT=\\bar C+c\\,Y",
    "intuition": "Coût total = coût fixe (payé une seule fois) + coût marginal × quantité.",
    "read": "« Le coût total égale le coût fixe plus le coût marginal fois la quantité. »",
    "vars": [
     [
      "CT",
      "coût total"
     ],
     [
      "\\bar C",
      "coût fixe"
     ],
     [
      "c",
      "coût marginal"
     ],
     [
      "Y",
      "quantité"
     ]
    ],
    "effects": [
     "↑ Y ⇒ ↑ CT mais de façon très modérée si c est faible."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Une chanson coûte 50 000 à enregistrer. Ensuite, chaque écoute ne coûte presque rien.\n\n- Avec 1 000 auditeurs, chacun « supporte » 50.\n- Avec 1 million, 5 centimes.",
  "graphs": [
   "non_rivalry"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nUne idée peut être utilisée par tout le monde en même temps sans s'user : c'est la **non-rivalité**.\n\n#### Rival ou non rival ?\n- Les **biens rivaux** doivent être produits à chaque fois qu'ils sont vendus. Une pomme mangée par l'un ne peut pas être mangée par un autre.\n- **Non-rivalité :** l'utilisation d'une idée par un agent n'empêche pas d'autres agents d'utiliser cette idée.\n  - Exemple : une fois que E = mc² a été trouvé, tout le monde peut l'utiliser.\n  - C'est pour cette raison qu'il y a des brevets.\n\n> **Imagine une recette de gâteau.** Si je te la donne, je la connais toujours. Nous pouvons tous les deux l'utiliser. Mais le gâteau lui-même, si tu le manges, je ne peux plus le manger.\n\n#### Les coûts d'un bien non rival\nLes **biens non-rivaux ne doivent être produits qu'une seule fois** :\n- **Coût fixe de production \\(\\bar C\\)** : on le paie une seule fois, et il peut être très important.\n- **Coût marginal de production** (le coût d'une unité de plus) : en théorie nul, mais en pratique faible (\\(c>0\\)). Pourquoi ? Pour être vendues, les idées sont « emballées » dans des **supports rivaux** : une pilule, un CD, du papier.\n\n#### Les conséquences\n→ **Rendements d'échelle croissants !** Le **coût unitaire moyen décroît avec le volume de production \\(Y\\)** : plus on vend, moins chaque unité coûte en moyenne.\n\n→ **La taille du marché de débouchés joue donc un rôle crucial** (voir plus bas).\n\n#### Lecture des graphiques du cours\n- **Cas classique (bien rival)** : le coût moyen CM a une forme de U (rendements croissants, puis constants, puis décroissants). Le coût marginal Cm le coupe en son minimum.\n- **Cas d'une idée** : CM est **décroissant** et reste **au-dessus** du coût marginal Cm (qui est constant).\n  - Note du cours : « **Ne sert à rien de vendre à ce prix ! → on réintroduit du monopole → Cm = p !** »\n  - En clair : si le prix était égal au coût marginal, l'innovateur ne couvrirait jamais son coût fixe.\n  - Avec un monopole, la recette marginale (Rm) coupe Cm plus haut, et le monopoleur dégage un bénéfice.",
  "short": "Une idée peut être utilisée par tout le monde en même temps sans s'user :",
  "graph": "non_rivalry"
 },
 {
  "id": "4.1.4",
  "title": "Non-rivalité et concurrence",
  "type": "point",
  "formulas": [
   {
    "title": "Conditions de prix de l'innovateur et de l'imitateur",
    "tex": "c<C_M\\le p^*\\qquad\\text{(innovateur)}\\qquad\\qquad c\\le p<C_M\\le p^*\\qquad\\text{(imitateur, car }C_i\\approx0\\text{)}",
    "intuition": "L'innovateur doit vendre cher pour rembourser sa R&D ; l'imitateur, qui n'a pas payé la R&D, peut vendre moins cher et prend le marché.",
    "read": "« L'innovateur doit vendre au moins à son coût moyen ; l'imitateur peut vendre entre le coût marginal et ce coût moyen. »",
    "vars": [
     [
      "p^*",
      "prix minimal que doit pratiquer l'innovateur pour couvrir son coût fixe"
     ],
     [
      "p",
      "prix de l'imitateur (sans coût de R&D)"
     ],
     [
      "C_M",
      "coût moyen"
     ],
     [
      "C_i",
      "coût fixe d'imitation (≈ 0)"
     ]
    ],
    "effects": [
     "↑ C̄ (R&D plus chère) ⇒ ↑ p* et ↑ l'avantage de l'imitateur ⇒ ↓ incitation à innover si pas de protection.",
     "Avec brevet (barrière à l'imitation) : l'imitateur ne peut plus vendre à p < p* ⇒ ↑ incitation à innover."
    ],
    "example": "C̄ = 1 000 000, c = 2, marché de 500 000 unités : p* = 1 000 000/500 000 + 2 = 2 + 2 = 4. L'imitateur vend à 2,5 et gagne 0,5 par unité ; l'innovateur ne peut pas suivre sans perdre."
   }
  ],
  "steps": [],
  "warning": "Un brevet crée un monopole.\n\n- C'est **bon** pour l'innovation (efficacité dynamique).\n- C'est **mauvais** pour les prix (efficacité statique).\n\nLe niveau optimal de protection est un compromis.",
  "example": "Si n'importe qui pouvait photocopier un manuel sans payer l'auteur, les auteurs arrêteraient d'écrire.\n\nLe droit d'auteur est une barrière à l'imitation : il maintient l'envie de créer.",
  "graphs": [
   "imitation"
  ],
  "figs": [
   {
    "src": "img/c4-couts-rivalite.jpg",
    "caption": "Coûts d'un bien rival (schéma du cours)",
    "note": "CM en U (rendements croissants, constants, décroissants) et Cm."
   },
   {
    "src": "img/c4-couts-idees.jpg",
    "caption": "Coûts d'une idée (schéma du cours)",
    "note": "CM est décroissant et au-dessus de Cm.\n\nLe prix concurrentiel P = Cm ne couvre pas le coût fixe → il faut un monopole."
   },
   {
    "src": "img/c4-brevets.jpg",
    "caption": "Nombre de brevets délivrés aux États-Unis (1890-2010)",
    "note": "C'est une mesure imparfaite de la production d'idées : « Total » et « U.S. origin »."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nSi on peut copier une idée gratuitement, plus personne n'invente : il faut donc protéger les inventeurs, mais pas trop.\n\n#### Pourquoi l'innovateur est en danger\n**Quelles sont les incitations économiques à produire des idées ?**\n\n1. Pour couvrir son coût fixe \\(\\bar C\\) et ne pas perdre d'argent, **l'innovateur doit vendre ses biens-idées au-dessus de leur coût moyen** : \\(c<C_M\\le p^*\\).\n2. Or, **une fois produites, les idées sont potentiellement sujettes à imitation** par la concurrence.\n3. Copier coûte beaucoup moins cher qu'inventer : supposons un coût fixe d'imitation \\(C_i\\approx0\\) pour faire simple.\n4. Stratégiquement, **les imitateurs vont fixer le prix de vente \\(p\\)** tel que \\(c\\le p<C_M\\le p^*\\) (pour une taille de marché donnée).\n   - Les imitateurs feront des profits, car \\(c\\le p\\).\n   - **L'innovateur sera évincé du marché car \\(p<p^*\\)** ☹ : il ne peut pas vendre aussi bas sans perdre.\n5. **Anticipant ce risque d'imitation, les entreprises réduisent voire arrêtent leur R&D.** → Cela péjore (abîme) fortement le progrès technique…\n\n#### La solution : des barrières à l'imitation\n**Comment maintenir des incitations économiques à la R&D ? → ériger des barrières à l'imitation :**\n- de **nature légale** : brevets, droits de propriété intellectuelle ;\n- et/ou de **nature technologique** : complexité technique, secret industriel (la recette du Coca-Cola).\n\n→ Elles permettent de **limiter l'imitation** afin de conserver un **minimum de monopole** (un « droit de monopole » : être le seul vendeur pendant un temps).\n\n#### Combien protéger ?\n**Quel est le niveau optimum de protection des droits de propriété intellectuelle ?** C'est une vraie question, car on introduit une inefficacité de marché.\n- On peut régler la durée des brevets, la zone géographique couverte, etc.\n- Les droits de propriété incitent à la R&D…\n- … mais ce **pouvoir de marché** donné à l'innovateur conduit à des **marges potentiellement élevées qui péjorent le consommateur** (il paie plus cher).\n- Il faut donc un **arbitrage entre inefficacité statique et inefficacité dynamique** (il faudra trouver un équilibre !) :\n  - inefficacité **statique** : aujourd'hui, les prix sont trop élevés ;\n  - inefficacité **dynamique** : sans protection, demain, il n'y a plus d'innovation.\n- Exemple : la **difficile tarification des médicaments** (HIV, Covid) dans les pays en développement.\n\n#### Comment mesurer la production d'idées ?\n**Quelques statistiques : comment mesurer la production d'idées ? → le nombre de brevets !**\n- Le principe : ↑ R&D → ↑ innovations (idées) → ↑ nombre de brevets.\n- **Les limites** ☹ :\n  - ça ne capture pas la qualité des brevets ;\n  - ça **sous-estime le progrès technique**, car le **secret reste une arme puissante de protection**, non comptabilisée.",
  "short": "Si on peut copier une idée gratuitement, plus personne n'invente :",
  "graph": "imitation"
 },
 {
  "id": "4.2",
  "title": "Le modèle de Romer",
  "type": "section",
  "formulas": [
   {
    "title": "Fonction de production de Romer",
    "tex": "Y_t=K_t^{\\alpha}\\,(A_t\\,L_{y,t})^{1-\\alpha}\\qquad\\text{avec}\\qquad L_{y,t}=(1-s_R)\\,L_t",
    "intuition": "Seuls les travailleurs du secteur productif (1−s_R) produisent des biens ; les autres cherchent de nouvelles idées.",
    "read": "« La production égale le capital puissance α, fois (la technologie fois les producteurs) puissance (1 − α). »",
    "vars": [
     [
      "K_t",
      "capital physique"
     ],
     [
      "A_t",
      "stock d'idées (technologie)"
     ],
     [
      "L_{y,t}",
      "travailleurs du secteur productif"
     ],
     [
      "s_R",
      "part des travailleurs en R&D"
     ]
    ],
    "effects": [
     "↑ s_R ⇒ ↓ Y_t à court terme (moins de producteurs).",
     "↑ s_R ⇒ ↑ A_{t+1} ⇒ ↑ Y à plus long terme.",
     "↑ A_t ⇒ ↑ Y_t."
    ],
    "example": "L_t = 100 ; s_R = 0,10 : 0,10 × 100 = 10 chercheurs et 90 producteurs."
   },
   {
    "title": "Accumulation du capital et de la population",
    "tex": "K_{t+1}=(1-\\delta)K_t+sY_t\\qquad\\qquad L_{t+1}=(1+n)L_t",
    "intuition": "Mêmes équations que Solow : le capital s'accumule par l'épargne, la population croît au taux n.",
    "read": "« Le capital de demain égale ce qui reste plus l'épargne ; la population est multipliée par (1 + n). »",
    "vars": [
     [
      "\\delta",
      "dépréciation"
     ],
     [
      "s",
      "taux d'épargne"
     ],
     [
      "n",
      "croissance de la population"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ K_{t+1}.",
     "↑ n ⇒ ↑ L_{t+1} (et ↑ nombre de chercheurs si s_R est constant)."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Une économie consacre 10 % de ses travailleurs à la recherche.\n\n- Aujourd'hui, elle produit un peu moins de biens.\n- Demain, ses inventions rendent tous les travailleurs plus productifs.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nRomer reprend Solow, mais une partie de la population devient **chercheur** et fabrique de nouvelles idées : il fait de la **technologie un facteur accumulable**.\n\n#### L'idée générale\n- Une partie de la population travaille dans le **secteur de la recherche** et produit de nouvelles idées.\n- Comme il y a des rendements constants dans les facteurs accumulables, la **croissance est soutenue** (elle dure).\n\n#### La fonction de production\n**Fonction de production agrégée :**\n\\[Y_t=K_t^{\\alpha}(A_tL_{y,t})^{1-\\alpha}\\]\n\navec :\n- \\(L_{y,t}=(1-s_R)L_t\\) : la population travaillant dans le **secteur productif** (qui fabrique des biens) ;\n- **\\(s_R\\) : part de la population travaillant dans le secteur des idées** ;\n- \\(A_t\\) : la technologie (le stock d'idées) ;\n- \\(K_t\\) : le stock de capital agrégé ;\n- \\(L_t=s_RL_t\\) (R&D) \\(+\\,(1-s_R)L_t\\) (production) : chacun est soit chercheur, soit producteur.\n\n#### Deux effets de la recherche\n- **D'un point de vue statique** (aujourd'hui) : \\(s_R\\uparrow\\) → \\(Y_t\\downarrow\\). Moins de travailleurs produisent.\n- **D'un point de vue dynamique** (dans le temps) : les chercheurs pourront améliorer \\(Y_t\\) dans le futur → \\(Y_t\\uparrow\\).\n\n> **Imagine une classe de cuisine.** Si quelques élèves arrêtent de cuisiner pour inventer de nouvelles recettes, on fait moins de plats aujourd'hui. Mais demain, tout le monde cuisinera mieux.\n\n#### Les autres équations, comme chez Solow\n- **Accumulation du capital** : \\(K_{t+1}=(1-\\delta)K_t+sY_t\\).\n- **Évolution de la main-d'œuvre totale** : \\(L_{t+1}=(1+n)L_t\\).\n\n!> **La technologie \\(A_t\\) va devenir un facteur accumulable.** Rendements constants dans les facteurs accumulables = **croissance soutenue** ☺",
  "short": "Romer reprend Solow, mais une partie de la population devient chercheur et fabrique de nouvelles idées :",
  "graph": null
 },
 {
  "id": "4.2.1",
  "title": "La dynamique apparente de la technologie",
  "type": "point",
  "formulas": [
   {
    "title": "Dynamique apparente de la technologie",
    "tex": "A_{t+1}=A_t+\\Delta A_t\\qquad\\text{avec}\\qquad\\Delta A_t=\\tau\\,L_{a,t}\\qquad\\text{et}\\qquad L_{a,t}=s_R\\,L_t",
    "intuition": "Les nouvelles idées = nombre de chercheurs × idées trouvées par chercheur (τ).",
    "read": "« Les idées de demain égalent les idées d'aujourd'hui plus τ fois le nombre de chercheurs. »",
    "vars": [
     [
      "\\Delta A_t",
      "nouvelles idées de la période"
     ],
     [
      "\\tau",
      "taux apparent de découverte (idées par chercheur)"
     ],
     [
      "L_{a,t}",
      "nombre de chercheurs"
     ]
    ],
    "effects": [
     "↑ τ ⇒ ↑ ΔA_t (chaque chercheur trouve plus).",
     "↑ L_{a,t} (↑ s_R ou ↑ L_t) ⇒ ↑ ΔA_t."
    ],
    "example": "τ = 0,5 idée par chercheur ; 1 000 chercheurs ⇒ ΔA = 0,5 × 1 000 = 500 nouvelles idées."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Une entreprise a 100 chercheurs. Chacun dépose en moyenne 0,2 brevet par an.\n\nElle obtient 100 × 0,2 = 20 brevets par an : c'est son rendement « apparent » de la R&D.",
  "graphs": [
   "romer_ideas"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nChaque année, les nouvelles idées = nombre de chercheurs × nombre d'idées trouvées par chercheur.\n\n#### L'évolution de la technologie\n**L'évolution de \\(A_t\\) :** \\(A_{t+1}=A_t+\\Delta A_t\\), avec \\(\\Delta A_t=\\tau L_{a,t}\\) = les « **nouvelles idées** ».\n\n- \\(L_{a,t}=s_RL_t\\) = la **population travaillant dans le secteur de la R&D** (les chercheurs).\n- **\\(\\tau\\)** (« tau ») : le **taux apparent** auquel les chercheurs/ingénieurs trouvent de nouvelles idées.\n  - C'est le **nombre d'idées par chercheur** (~ le nombre moyen de brevets par chercheur).\n  - **Ce taux baisse avec le nombre de chercheurs.**\n  - Pour connaître la probabilité qu'une entreprise ait de bonnes idées dans le futur, on regarde \\(\\tau\\).\n  - Le taux « apparent » **fait abstraction des externalités** (il ne tient pas compte des effets des autres chercheurs).\n- **Population totale :** \\(L_t=L_{y,t}+L_{a,t}=(1-s_R)L_t+s_RL_t\\).",
  "short": "Chaque année, les nouvelles idées = nombre de chercheurs × nombre d'idées trouvées par chercheur.",
  "graph": "romer_ideas"
 },
 {
  "id": "4.2.2",
  "title": "Les externalités dans la R&D",
  "type": "point",
  "formulas": [
   {
    "title": "Taux de découverte apparent avec externalités",
    "tex": "\\tau=\\frac{\\rho\\,A_t^{\\phi}}{L_{a,t}^{\\,1-\\lambda}}\\qquad(\\rho>0,\\;\\phi\\le1,\\;0<\\lambda<1)",
    "intuition": "Plus il y a d'idées déjà trouvées (A_t), plus il est facile d'en trouver de nouvelles ; plus il y a de chercheurs, plus ils se marchent sur les pieds (duplication).",
    "read": "« τ égale ρ fois A puissance φ, divisé par le nombre de chercheurs puissance (1 − λ). »",
    "vars": [
     [
      "\\rho",
      "productivité de base de la recherche (ρ > 0)"
     ],
     [
      "\\phi",
      "intensité de l'externalité positive de connaissance (φ ≤ 1)"
     ],
     [
      "\\lambda",
      "intensité de l'externalité négative de duplication (0 < λ < 1)"
     ],
     [
      "A_t",
      "stock d'idées existantes"
     ],
     [
      "L_{a,t}",
      "nombre de chercheurs"
     ]
    ],
    "effects": [
     "↑ ρ ⇒ ↑ τ.",
     "↑ φ ou ↑ A_t ⇒ ↑ τ (on « se tient sur les épaules de géants »).",
     "↑ L_{a,t} ⇒ ↓ τ si λ < 1 (duplication) ; τ constant si λ = 1.",
     "↑ λ (vers 1) ⇒ ↑ τ (moins de duplication)."
    ],
    "example": "ρ = 1, φ = 0,5, A = 100, λ = 0,5. Le numérateur vaut 100^{0,5} = 10. Avec L_a = 100 : τ = 10/100^{0,5} = 10/10 = 1. Avec L_a = 400 : τ = 10/20 = 0,5."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Si tu es seul à chercher un remède, chaque heure compte.\n\nSi cent équipes cherchent le même remède en même temps, beaucoup vont refaire le même travail : le rendement moyen de chaque équipe baisse.",
  "graphs": [
   "romer_ideas"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLe nombre d'idées par chercheur \\(\\tau\\) n'est pas constant : deux **externalités** (des effets que personne ne prend en compte en décidant) le poussent dans des sens opposés.\n\n#### Externalité 1 (positive) : s'appuyer sur les idées des autres\n**Hypothèse 1 : le taux de découverte apparent \\(\\tau\\) croît avec le stock d'idées existantes → externalité positive de connaissance.**\n\n- C'est plus facile d'avoir des idées quand on peut utiliser celles des autres. Exemple : je n'ai pas besoin de redémontrer Solow pour l'utiliser dans mon idée.\n- → « **la création d'idées bénéficie l'innovation** ».\n- Les paramètres : \\(\\rho>0\\) et \\(\\phi\\le1\\). On suppose un effet potentiellement positif de \\(A_t\\) sur le taux de découverte.\n- Si \\(\\phi=0\\) → **pas d'externalité de connaissance**.\n- \\(\\phi\\) capture l'importance de l'externalité.\n\n> **Imagine un mur de Lego.** Plus le mur est haut, plus c'est facile d'ajouter des briques en hauteur : on se tient « sur les épaules des géants ».\n\n#### Externalité 2 (négative) : se marcher sur les pieds\n**Hypothèse 2 : le taux de découverte apparent \\(\\tau\\) diminue avec le nombre de chercheurs.**\n\nPlus les chercheurs \\(L_{a,t}\\) sont nombreux, plus la probabilité de **découverte simultanée** est forte (plusieurs trouvent la même chose en même temps) → **externalité négative de duplication**, avec \\(0<\\lambda<1\\).\n- **pas d'externalité si \\(\\lambda=1\\)** ;\n- elle joue négativement dès que \\(\\lambda<1\\), et **de plus en plus négativement si \\(\\lambda\\to0\\)** (externalité maximale quand \\(\\lambda=0\\)) ;\n- des gens travaillent en même temps sur la même chose → trop de recherches en double + concurrence entre les chercheurs ☹.\n\n#### En résumé\n**Conclusion :** l'innovation aime :\n- un **grand \\(\\rho\\)** ;\n- un **grand \\(\\phi\\)** (beaucoup d'externalité positive) ;\n- un **grand \\(\\lambda\\)** (pas d'externalité négative).",
  "short": "Le nombre d'idées par chercheur n'est pas constant :",
  "graph": "romer_ideas"
 },
 {
  "id": "4.2.3",
  "title": "La dynamique effective de la technologie",
  "type": "point",
  "formulas": [
   {
    "title": "Dynamique effective de la technologie",
    "tex": "\\Delta A_t=\\tau L_{a,t}=\\underbrace{\\rho A_t^{\\phi}L_{a,t}^{\\lambda-1}}_{=\\tau}L_{a,t}=\\rho\\,A_t^{\\phi}\\,L_{a,t}^{\\lambda}\\qquad\\Longleftrightarrow\\qquad A_{t+1}-A_t=\\rho A_t^{\\phi}L_{a,t}^{\\lambda}",
    "intuition": "Au niveau de toute la société, les nouvelles idées dépendent du stock d'idées (puissance φ) et du nombre de chercheurs (puissance λ < 1 : rendements décroissants en chercheurs).",
    "read": "« Les nouvelles idées égalent ρ fois A puissance φ, fois le nombre de chercheurs puissance λ. »",
    "vars": [
     [
      "\\rho A_t^{\\phi}L_{a,t}^{\\lambda}",
      "nombre effectif de nouvelles idées"
     ]
    ],
    "effects": [
     "↑ A_t ⇒ ↑ ΔA_t (effet cumulatif : plus on a d'idées, plus on en trouve).",
     "↑ L_{a,t} ⇒ ↑ ΔA_t mais moins que proportionnellement (λ < 1).",
     "↑ φ ⇒ ↑ ΔA_t pour A_t > 1."
    ],
    "example": "ρ = 1, φ = 0,5, λ = 0,5, A = 100, L_a = 100 : ΔA = 100^{0,5} × 100^{0,5} = 10 × 10 = 100. Si L_a est multiplié par 4 (400) : ΔA = 10 × 20 = 200 (et non 400)."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Doubler le nombre de chercheurs ne double pas le nombre de découvertes : certains refont le travail des autres.\n\nMais les découvertes passées facilitent les suivantes.",
  "graphs": [
   "romer_ideas"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nAu niveau de toute la société, les nouvelles idées dépendent des idées déjà trouvées et du nombre de chercheurs, avec les deux externalités.\n\n#### La formule effective\n**Dynamique effective de la technologie :**\n\\[\\Delta A_t=\\tau L_{a,t}=\\rho A_t^{\\phi}L_{a,t}^{\\lambda}\\]\nEn effet, \\(\\tau=\\rho A_t^{\\phi}L_{a,t}^{\\lambda-1}\\).\n\n#### Pourquoi deux dynamiques ?\n**Pourquoi deux dynamiques (apparente vs effective) pour la technologie ?**\n- **Individuellement**, chaque chercheur/firme considère \\(\\tau\\) comme **donné (et constant)**. D'où \\(A_{t+1}-A_t=\\tau L_{a,t}\\) : un **rendement apparent constant de la recherche**.\n- **Au niveau global**, le **rendement de la recherche n'est pas constant** : \\(A_{t+1}-A_t=\\rho A_t^{\\phi}L_{a,t}^{\\lambda}\\).\n\n**Effet des externalités :** elles ne sont pas prises en compte dans les décisions individuelles. Chacun voit son petit morceau, pas l'effet d'ensemble.",
  "short": "Au niveau de toute la société, les nouvelles idées dépendent des idées déjà trouvées et du nombre de chercheurs, avec les deux externalités.",
  "graph": "romer_ideas"
 },
 {
  "id": "4.2.4",
  "title": "SCE dans le modèle de Romer",
  "type": "point",
  "formulas": [
   {
    "title": "Sentier de croissance équilibrée de Romer",
    "tex": "g_y=g_k=g_A\\qquad(s_R\\text{ constant})",
    "intuition": "Comme chez Solow, sur le SCE, le revenu par tête, le capital par tête et la technologie croissent tous au même rythme.",
    "read": "« Les croissances du revenu par tête, du capital par tête et de la technologie sont égales. »",
    "vars": [
     [
      "g_y, g_k, g_A",
      "taux de croissance du revenu par tête, du capital par tête et de la technologie"
     ]
    ],
    "effects": [
     "Tout ce qui accélère g_A accélère la croissance du revenu par tête à long terme (contrairement à Solow où g est exogène)."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Si la technologie progresse de 2 % par an, alors le revenu par tête et le capital par tête progressent aussi de 2 % par an à long terme.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nSur le sentier de croissance équilibrée de Romer, revenu par tête, capital par tête et technologie grandissent au même rythme.\n\n#### La question\n**Quel est le taux de croissance associé à ce modèle ?**\n\nSupposons que la **part de chercheurs (\\(s_R\\)) soit constante**. Alors, comme dans Solow, le long du sentier de croissance équilibrée :\n\\[g_y=g_k=g_A\\]",
  "short": "Sur le sentier de croissance équilibrée de Romer, revenu par tête, capital par tête et technologie grandissent au même rythme.",
  "graph": null
 },
 {
  "id": "4.2.5",
  "title": "Croissance du PT sur le SCE – Cas général",
  "type": "point",
  "formulas": [
   {
    "title": "Croissance du progrès technique sur le SCE",
    "tex": "g_A^*=\\frac{\\lambda\\,n}{1-\\phi}",
    "intuition": "À long terme, le progrès technique croît d'autant plus vite que la population croît (n), que la duplication est faible (λ grand) et que la connaissance passée est utile (φ proche de 1).",
    "read": "« La croissance du progrès technique égale λ fois n, divisé par (1 − φ). »",
    "vars": [
     [
      "g_A^*",
      "taux de croissance de la technologie sur le SCE"
     ],
     [
      "\\lambda",
      "absence de duplication (λ = 1 : aucune duplication)"
     ],
     [
      "\\phi",
      "intensité de l'externalité de connaissance"
     ],
     [
      "n",
      "croissance de la population"
     ]
    ],
    "effects": [
     "↑ n ⇒ ↑ g_A^* : une population qui croît plus vite fournit plus de chercheurs, donc plus d'idées.",
     "↑ λ ⇒ ↑ g_A^* (moins de duplication). Si λ = 0 ⇒ g_A^* = 0.",
     "↑ φ ⇒ ↑ g_A^* (car 1−φ baisse ; effet très fort quand φ → 1).",
     "Les paramètres s, δ, s_R n'ont aucun effet sur g_A^* (seulement sur le niveau)."
    ],
    "example": "n = 1 %, λ = 0,5, φ = 0,5 ⇒ g_A^* = 0,5 × 1 % / 0,5 = 1 %. Si φ = 0,75 : g_A^* = 0,5 %/0,25 = 2 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Chaque génération de chercheurs s'appuie davantage sur ce que les précédentes ont trouvé (φ élevé) et se marche moins sur les pieds (λ élevé).\n\nAlors la science avance plus vite, pour un même taux de croissance de la population.",
  "graphs": [
   "romer_growth"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nÀ long terme, le progrès technique grandit au rythme \\(g^*_A=\\dfrac{\\lambda n}{1-\\phi}\\) : plus de population, moins de doublons et plus d'appui sur le passé l'accélèrent.\n\n#### La formule\n**Le taux de croissance du PT sur le SCE est donné par (démonstration hors-programme) :**\n\\[g^*_A=\\dfrac{\\lambda n}{1-\\phi}\\]\n\n#### Rappel : que veulent dire λ et φ ?\n- \\(\\lambda\\) = l'externalité **négative** de duplication.\n  - Elle est **forte quand \\(\\lambda\\to0\\)**, faible quand \\(\\lambda\\to1\\) ☺.\n  - **Si \\(\\lambda=0\\), il n'y a plus de croissance du PT (\\(g^*_A=0\\)).**\n- \\(\\phi\\) = l'intensité de l'externalité **positive** de connaissance.\n  - Elle est **forte quand \\(\\phi\\to1\\)** ☺, faible quand \\(\\phi\\to0\\).\n  - Plus \\(\\phi\\) est important, plus on peut créer des brevets en se servant de la connaissance passée.\n  - **Si \\(\\phi\\uparrow\\), \\((1-\\phi)\\downarrow\\), \\(g^*_A\\uparrow\\)** (on divise par un nombre plus petit).\n\n!> **Interprétation :** la **croissance du PT est plus forte avec une forte externalité de connaissance (\\(\\phi\\to1\\)) et une faible externalité de duplication (\\(\\lambda\\to1\\)).**",
  "short": "À long terme, le progrès technique grandit au rythme :",
  "graph": "romer_growth"
 },
 {
  "id": "4.2.6",
  "title": "Résumé du modèle",
  "type": "point",
  "formulas": [
   {
    "title": "Revenu par tête sur le SCE de Romer (équation (1))",
    "tex": "y_t^*=A_t^*\\times(1-s_R)\\times\\left(\\frac{s}{n+\\delta+g_A^*}\\right)^{\\frac{\\alpha}{1-\\alpha}}",
    "intuition": "Même formule que Solow, avec deux nouveautés : le facteur (1 − s_R) (une part des travailleurs fait de la recherche) et g_A^* qui est maintenant expliqué par le modèle.",
    "read": "« Le revenu par tête égale A étoile fois (1 − s_R) fois le terme d'épargne de Solow. »",
    "vars": [
     [
      "A_t^*",
      "niveau de technologie sur le SCE"
     ],
     [
      "(1-s_R)",
      "part des travailleurs qui produisent des biens"
     ],
     [
      "g_A^*",
      "croissance de la technologie (= λn/(1−φ))"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ y_t^*. ↑ n ou ↑ δ ⇒ ↓ y_t^*.",
     "↑ g_A^* ⇒ ↓ le terme entre parenthèses (dilution accrue) mais ↑ A_t^* au cours du temps (pente plus forte).",
     "↑ s_R ⇒ ↓ (1−s_R) mais ↑ A_t^* : deux effets contradictoires."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Dans une économie, on envoie de plus en plus de monde en R&D.\n\n- Effet négatif immédiat : l'usine manque de bras.\n- Effet positif futur : les inventions s'accélèrent.",
  "graphs": [
   "romer_sce"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nRomer donne à la fois la **vitesse** de croissance (\\(g^*_A\\)) et le **niveau** du revenu par tête, où les chercheurs jouent deux rôles opposés.\n\n#### La vitesse\n**Le long du SCE, le taux de croissance est :**\n\\[g^*_A=\\dfrac{\\lambda n}{1-\\phi}\\]\n\n#### Le niveau\n**Le long du SCE, le niveau du PIB par tête est (équation (1)) :**\n\\[y^*_t=A^*_t\\times(1-s_R)\\times\\left(\\dfrac{s}{n+\\delta+g^*_A}\\right)^{\\alpha/(1-\\alpha)}\\]\n\nLe facteur \\((1-s_R)\\) **n'est pas dans Solow**. **Pourquoi ? → calculs ci-dessous** (point 4.2.7).\n\n#### Les chercheurs : deux effets contradictoires\n**Interprétation :** la part des chercheurs \\(s_R\\) **produit 2 effets contradictoires :**\n- a) **hausse du niveau de PT \\(A^*_t\\)**, car il y a plus de chercheurs ;\n- b) **baisse de \\((1-s_R)\\)** : il y a moins de travailleurs dans le secteur des biens de consommation.\n\n#### Le graphique du cours\nOn trace le log de \\(y^*_t\\) en fonction du temps. On voit deux SCE parallèles de **même pente \\(g^*_A=\\lambda n/(1-\\phi)\\)**. La note du cours dit : « \\(s_{R0}<s_{R1}\\) : plus de chercheurs ! ».\n\nChanger \\(s_R\\) **déplace le niveau** du SCE, mais **pas la pente** de long terme. (Attention : \\(y_t\\neq Y_t\\), par tête ≠ total.)",
  "short": "Romer donne à la fois la vitesse de croissance () et le niveau du revenu par tête, où les chercheurs jouent deux rôles opposés.",
  "graph": "romer_sce"
 },
 {
  "id": "4.2.7",
  "title": "Dynamique du modèle",
  "type": "point",
  "formulas": [
   {
    "title": "Production intensive de Romer",
    "tex": "\\widetilde y_t=\\frac{Y_t}{A_tL_t}=\\left(\\frac{K_t}{A_tL_t}\\right)^{\\alpha}\\left(\\frac{A_tL_t(1-s_R)}{A_tL_t}\\right)^{1-\\alpha}=(1-s_R)^{1-\\alpha}\\,\\widetilde k_t^{\\alpha}",
    "intuition": "Par rapport à Solow (ỹ = k̃^α), la production par unité de travail efficace est réduite du facteur (1−s_R)^{1−α} car une part des travailleurs fait de la recherche.",
    "read": "« y tilde égale (1 − s_R) puissance (1 − α), fois k tilde puissance α. »",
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
      "s_R",
      "part des chercheurs"
     ]
    ],
    "effects": [
     "↑ s_R ⇒ ↓ ỹ_t à k̃ donné."
    ],
    "example": ""
   },
   {
    "title": "Capital intensif d'état stationnaire (Romer)",
    "tex": "\\widetilde k_t^*=(1-s_R)\\left(\\frac{s}{n+\\delta+g_A^*}\\right)^{\\frac{1}{1-\\alpha}}\\qquad\\text{et}\\qquad\\widetilde y_t^*=\\frac{y_t^*}{A_t^*}=(1-s_R)\\left(\\frac{s}{n+\\delta+g_A^*}\\right)^{\\frac{\\alpha}{1-\\alpha}}",
    "intuition": "On retrouve les formules de Solow, multipliées par (1−s_R), avec g_A^* à la place de g.",
    "read": "« k tilde étoile et y tilde étoile : les formules de Solow, multipliées par (1 − s_R). »",
    "vars": [
     [
      "\\widetilde k_t^*, \\widetilde y_t^*",
      "capital et production intensifs d'état stationnaire"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ k̃*, ỹ*.",
     "↑ n, ↑ δ, ↑ g_A^* ⇒ ↓ k̃*, ỹ*.",
     "↑ s_R ⇒ ↓ k̃*, ỹ* (mais ↑ A_t^* : voir 4.2.6)."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "C'est la même mécanique que Solow : l'épargne finance du capital, la dépréciation et la dilution l'usent.\n\nLa seule différence : une part (s_R) des travailleurs ne produit pas de biens.",
  "graphs": [
   "romer_sce"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Détail du calcul de l'équation (1)",
    "steps": [
     {
      "text": "On part de l'accumulation du capital (comme chez Solow) :",
      "tex": "K_{t+1}=(1-\\delta)K_t+sY_t"
     },
     {
      "text": "On divise par A_tL_t. Pour avoir k̃_{t+1} à gauche, on fait apparaître A_{t+1}L_{t+1} = (1+g_A^*)(1+n) A_tL_t :",
      "tex": "(1+g_A^*)(1+n)\\,\\widetilde k_{t+1}=(1-\\delta)\\widetilde k_t+s\\widetilde y_t"
     },
     {
      "text": "On isole k̃_{t+1}, puis on retranche k̃_t. On néglige le petit produit n × g_A* :",
      "tex": "\\widetilde k_{t+1}-\\widetilde k_t=\\frac{s\\widetilde y_t}{(1+n)(1+g_A^*)}-\\frac{n+\\delta+g_A^*}{(1+n)(1+g_A^*)}\\,\\widetilde k_t\\qquad(n\\times g_A^*\\approx0)"
     },
     {
      "text": "La production intensive de Romer est (voir plus haut) :",
      "tex": "\\widetilde y_t=(1-s_R)^{1-\\alpha}\\widetilde k_t^{\\alpha}"
     },
     {
      "text": "À l'état stationnaire, Δk̃ = 0 : l'épargne égale exactement le remplacement.",
      "tex": "(n+\\delta+g_A^*)\\,\\widetilde k^*=s(1-s_R)^{1-\\alpha}\\,\\widetilde k^{*\\alpha}"
     },
     {
      "text": "On isole k̃* : on divise par k̃*^α, puis on élève à la puissance 1/(1−α). Le (1−s_R)^(1−α) devient (1−s_R).",
      "tex": "\\widetilde k^*=(1-s_R)\\left(\\frac{s}{n+\\delta+g_A^*}\\right)^{\\frac{1}{1-\\alpha}}"
     },
     {
      "text": "En combinant (on remplace k̃* dans la production) :",
      "tex": "\\widetilde y^*=\\frac{y_t^*}{A_t^*}=(1-s_R)\\left(\\frac{s}{n+\\delta+g_A^*}\\right)^{\\frac{\\alpha}{1-\\alpha}}"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "#### En une phrase\nOn retrouve l'équation (1) en refaisant exactement le calcul de Solow, avec deux petites différences.\n\n#### Les deux différences avec Solow\n**Détail de l'équation (1) :** on reprend la démarche de Solow (diviser par \\(A_tL_t\\)), mais :\n1. avec \\(g^*_A\\) à la place de \\(g\\) ;\n2. avec une fonction de production un peu différente : \\(Y_t=K_t^{\\alpha}\\big(A_t(1-s_R)L_t\\big)^{1-\\alpha}\\) (la « différence à Solow »).\n\n#### La production par unité de travail efficace\n**Rappel : fonction de production exprimée en variables par unité de travail efficace :**\n\\[\\widetilde y_t=\\dfrac{Y_t}{A_tL_t}=\\left(\\dfrac{K_t}{A_tL_t}\\right)^{\\alpha}\\left(\\dfrac{A_tL_t(1-s_R)}{A_tL_t}\\right)^{1-\\alpha}=(1-s_R)^{1-\\alpha}\\widetilde k_t^{\\alpha}\\]\n\n#### L'état stationnaire\n**Dynamique d'accumulation du capital :** à l'état stationnaire (\\(\\widetilde k_{t+1}-\\widetilde k_t=0\\)), on obtient pas à pas :\n\\[\\widetilde k^*_t=(1-s_R)\\left(\\dfrac{s}{n+\\delta+g^*_A}\\right)^{1/(1-\\alpha)}\\]\npuis\n\\[\\widetilde y^*_t=(1-s_R)\\left(\\dfrac{s}{n+\\delta+g^*_A}\\right)^{\\alpha/(1-\\alpha)}\\]\ndonc\n\\[y^*_t=A^*_t(1-s_R)\\left(\\dfrac{s}{n+\\delta+g^*_A}\\right)^{\\alpha/(1-\\alpha)}\\]",
  "short": "On retrouve l'équation (1) en refaisant exactement le calcul de Solow, avec deux petites différences.",
  "graph": "romer_sce"
 },
 {
  "id": "4.2.8",
  "title": "Cas simplifié – à connaître pour l'examen",
  "type": "point",
  "formulas": [
   {
    "title": "Dynamique du PT dans le cas simplifié",
    "tex": "A_{t+1}=A_t+\\rho\\,s_R\\,L_t\\;\\Longrightarrow\\;g_{A,t}=\\frac{A_{t+1}-A_t}{A_t}=\\rho\\,\\frac{s_R\\,L_t}{A_t}",
    "intuition": "Si les idées s'additionnent simplement (φ = 0 et λ = 1), chaque chercheur produit ρ idées par période, quel que soit le nombre d'idées déjà trouvées.",
    "read": "« Les idées de demain égalent celles d'aujourd'hui plus ρ fois le nombre de chercheurs ; leur croissance vaut ρ fois les chercheurs divisé par A. »",
    "vars": [
     [
      "\\rho",
      "nombre d'idées par chercheur"
     ],
     [
      "s_RL_t",
      "nombre de chercheurs"
     ],
     [
      "g_{A,t}",
      "taux de croissance de la technologie"
     ]
    ],
    "effects": [
     "↑ ρ ⇒ ↑ g_{A,t}.",
     "↑ s_R ⇒ ↑ g_{A,t}.",
     "↑ L_t ⇒ ↑ g_{A,t} (plus de chercheurs).",
     "↑ A_t ⇒ ↓ g_{A,t} (un même nombre de nouvelles idées pèse moins quand le stock est grand)."
    ],
    "example": "ρ = 1, s_R = 0,1, L = 1 000, A = 500. Nouvelles idées : ΔA = 1 × 0,1 × 1 000 = 100. Croissance : g_A = 100/500 = 20 %."
   },
   {
    "title": "Niveau de la technologie sur le SCE",
    "tex": "g_A^*=\\rho\\,\\frac{s_RL_t}{A_t^*}\\quad\\Longrightarrow\\quad A_t^*=\\rho\\,\\frac{s_R\\,L_t}{g_A^*}",
    "intuition": "Le stock d'idées d'équilibre est proportionnel au nombre de chercheurs (ρ s_R L_t) et inversement proportionnel à la vitesse du progrès technique.",
    "read": "« Le stock d'idées sur le SCE égale ρ fois le nombre de chercheurs, divisé par g_A étoile. »",
    "vars": [
     [
      "A_t^*",
      "stock d'idées sur le SCE"
     ],
     [
      "g_A^*",
      "croissance de la technologie sur le SCE"
     ]
    ],
    "effects": [
     "↑ s_R ⇒ ↑ A_t^*.",
     "↑ L_t ⇒ ↑ A_t^*.",
     "↑ ρ ⇒ ↑ A_t^*."
    ],
    "example": ""
   },
   {
    "title": "PIB par tête du cas simplifié : effet R&D, effet taille, effet Solow",
    "tex": "y_t^*=(1-s_R)\\,\\rho\\,\\frac{s_R}{g_A^*}\\,L_t\\left(\\frac{s}{n+\\delta+g_A^*}\\right)^{\\frac{\\alpha}{1-\\alpha}}",
    "intuition": "Le revenu par tête de LT dépend de trois effets : la recherche, la taille de la population et l'effet d'épargne de Solow.",
    "read": "« Le revenu par tête égale l'effet R&D, fois la population, fois l'effet Solow. »",
    "vars": [
     [
      "(1-s_R)\\rho\\,s_R/g_A^*",
      "effet R&D"
     ],
     [
      "L_t",
      "effet taille (effet d'échelle)"
     ],
     [
      "(s/(n+\\delta+g_A^*))^{\\alpha/(1-\\alpha)}",
      "effet Solow"
     ]
    ],
    "effects": [
     "↑ L_t ⇒ ↑ y_t^* (proportionnellement) : plus le pays est grand, plus il est riche.",
     "↑ s ⇒ ↑ y_t^* (effet Solow).",
     "↑ s_R ⇒ effet ambigu : (1−s_R) ↓ mais s_R ↑ (dans ce cas simplifié, le produit s_R(1−s_R) est maximal pour s_R = 1/2).",
     "↑ ρ ⇒ ↑ y_t^*."
    ],
    "example": "Si s_R passe de 0,1 à 0,3 : (1−s_R)s_R passe de 0,9 × 0,1 = 0,09 à 0,7 × 0,3 = 0,21 (×2,3). Pour s_R = 0,5 → 0,5 × 0,5 = 0,25 (c'est le maximum)."
   },
   {
    "title": "Croissance du PT dans le cas simplifié",
    "tex": "\\log A_t^*=\\log\\!\\left(\\frac{\\rho s_R}{g^*}\\right)+\\log L_t\\;\\Longrightarrow\\;d\\log A_t^*=d\\log L_t\\;\\Longrightarrow\\;g_A^*=n",
    "intuition": "Si φ = 0 et λ = 1, le progrès technique croît au rythme de la population. C'est un cas particulier de g_A^* = λn/(1−φ).",
    "read": "« Le log de A étoile égale une constante plus le log de L ; donc A étoile grandit comme L, au taux n. »",
    "vars": [
     [
      "g_A^*",
      "croissance du PT de long terme"
     ],
     [
      "n",
      "croissance de la population"
     ]
    ],
    "effects": [
     "↑ n ⇒ ↑ g_A^* (un pour un).",
     "s_R n'a aucun effet sur g_A^* (seulement sur le niveau)."
    ],
    "example": "n = 1 % ⇒ g_A^* = 1 % ⇒ le revenu par tête croît de 1 % par an à long terme."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un pays de 300 millions d'habitants a plus de chercheurs et un marché plus grand qu'un pays de 10 millions.\n\nÀ part égale de chercheurs, il invente beaucoup plus, et chaque invention est mieux rentabilisée.",
  "graphs": [
   "romer_sr"
  ],
  "figs": [
   {
    "src": "img/c4-romer-tfp-chercheurs.jpg",
    "caption": "Croissance du PT et effort de recherche aux USA",
    "note": "Il y a de plus en plus de chercheurs pour un g_A relativement stable.\n\nLa productivité individuelle des chercheurs a donc baissé au fil du temps."
   },
   {
    "src": "img/c4-romer-productivite-recherche.jpg",
    "caption": "Productivité de la recherche et effort de recherche aux USA",
    "note": "Le nombre moyen de brevets par chercheur, τ = A^φ/L^(1−λ), a baissé : il vaut 1/32 de ce que c'était en 1930.\n\nCela suggère φ << 1 et λ << 1 : le métier de chercheur est plus difficile qu'avant."
   },
   {
    "src": "img/c4-sce-romer.jpg",
    "caption": "Deux SCE dans le modèle de Romer",
    "note": "s_R0 < s_R1 (plus de chercheurs) : même pente g_A* = λn/(1−φ), mais des niveaux différents."
   },
   {
    "src": "img/c4-regression-taille.jpg",
    "caption": "Effets sur la croissance des principales variables (régression)",
    "note": "On croît plus vite si la taille (population) augmente."
   }
  ],
  "proofs": [],
  "remember": [
   "Cas général : g_A* = λn/(1−φ) ; cas simplifié (φ = 0, λ = 1) : g_A* = n.",
   "y* = effet R&D × effet taille × effet Solow.",
   "Plus le pays est grand, plus il est riche (effet d'échelle)."
  ],
  "explanation": "#### En une phrase\nDans le cas simple (\\(\\phi=0\\), \\(\\lambda=1\\)), la technologie grandit au rythme de la population, et un pays plus peuplé est plus riche.\n\n**On suppose : \\(\\phi=0\\) et \\(\\lambda=1\\).** Pas d'externalité de connaissance, pas de duplication.\n\n#### Étape 1 : la dynamique de la technologie\n**Dynamique de la technologie :** \\(A_{t+1}=A_t+\\rho s_RL_t\\).\n\nPourquoi ? Ici, \\(\\tau=\\rho\\frac{A_t^0}{L_{a,t}^0}=\\rho\\) (une puissance 0 vaut 1), donc \\(\\Delta A=\\rho L_{a,t}=\\rho s_RL_t\\).\n\nLe taux de croissance de la technologie est donc :\n\\[g_{A,t}=\\dfrac{A_{t+1}-A_t}{A_t}=\\dfrac{\\rho s_RL_t}{A_t}\\]\n\n#### Étape 2 : le niveau de technologie sur le SCE\n**Rappel :** \\(g_A\\) est constant sur le SCE. L'équation du PT donne \\(g^*_A=\\rho\\dfrac{s_RL_t}{A^*_t}\\) ⇒ \\(A^*_t=\\rho\\dfrac{s_RL_t}{g^*_A}\\).\n\n**Si \\(s_R\\uparrow\\), \\(A^*_t\\uparrow\\).**\n\n#### Étape 3 : le revenu par tête\n**En remplaçant dans l'équation (1)** :\n\\[y^*_t=(1-s_R)\\,\\rho\\,\\dfrac{s_R}{g^*_A}\\,L_t\\left(\\dfrac{s}{n+\\delta+g^*_A}\\right)^{\\alpha/(1-\\alpha)}\\]\n\nOn y voit trois effets :\n1. **effet R&D** : \\((1-s_R)\\rho s_R/g^*_A\\) ;\n2. **effet taille** : \\(L_t\\) ;\n3. **effet Solow** : le terme avec \\(s\\), \\(n\\), \\(\\delta\\), \\(g^*_A\\).\n\n#### Étape 4 : la vitesse du progrès technique\n**Quel est \\(g^*_A\\) ?**\n- On prend le log : \\(\\log(A^*_t)=\\log(\\rho s_R/g^*)+\\log(L_t)\\).\n- On regarde la variation : \\(d\\log(A^*_t)=0+d\\log(L_t)\\) (le premier terme est constant).\n- Donc **\\(g^*_A=n\\)** : la technologie grandit comme la population.\n\nVérification avec le cas général : \\(g^*_A=\\frac{\\lambda n}{1-\\phi}=\\frac{n}{1}=n\\) avec \\(\\lambda=1\\), \\(\\phi=0\\).\n\n#### Le rôle de la population : l'effet de taille\n**Rôle de la population (effet de taille)**, toujours dans le cas simplifié :\n- Sur le SCE, **le PIB/tête augmente avec la taille de la population \\(L_t\\)**.\n- C'est un **effet d'échelle** : plus le pays est grand, plus l'économie est riche.\n\nDeux intuitions :\n- **Effet de demande :** grâce à la non-rivalité des idées, une économie plus grande = un marché plus grand pour les idées → un rendement plus élevé des idées (on amortit mieux les coûts fixes). La taille du marché augmente la valeur du brevet et la demande de chercheurs.\n- **Effet d'offre :** une économie plus peuplée a plus d'inventeurs, donc plus d'idées. Plus de chercheurs embauchés ! L'innovation va plus vite !\n\n**Résultats empiriques (Alesina et al., 2005) :** « on croît + vite si *size* ↑ ». Comment lire le tableau de régression ?\n- La ligne **« Size »** (la taille du pays, mesurée par le log de la population) a un coefficient **positif** (environ 0,3 à 0,5) avec des étoiles : l'effet est **significatif** (ce n'est pas du hasard).\n- La ligne **« Openness »** (l'ouverture au commerce) est **positive** aussi.\n- La ligne **« Size × Openness »** est **négative** : plus un pays est ouvert, moins sa taille compte. C'est logique : un petit pays ouvert (comme la Suisse) a déjà le monde entier comme marché.\n\n#### Les autres effets\n**Autres facteurs (effet de la R&D)** : dans l'équation du produit/tête, on retrouve des effets proches de Solow (épargne, dépréciation et PT).\n- Effets de la R&D sur \\(y^*_t\\) : **\\((1-s_R)\\) joue négativement.** Plus de travailleurs en R&D → moins de travailleurs dans le secteur des biens finals.\n- Effets de la R&D sur \\(y^*_t\\) : **\\(\\rho s_R/g_A\\) joue positivement.** Plus de chercheurs efficaces → plus d'idées → plus de PT.",
  "short": "Dans le cas simple (, ), la technologie grandit au rythme de la population, et un pays plus peuplé est plus riche.",
  "graph": "romer_sr"
 },
 {
  "id": "4.3",
  "title": "Globalisation financière et mobilité du capital",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Un fonds de pension suisse achète des actions d'une entreprise indienne.\n\nIl finance ainsi de nouvelles usines en Inde : le capital « voyage » là où il rapporte le plus.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c4-flux-capitaux-pib.jpg",
    "caption": "Flux de capitaux en part du PIB mondial",
    "note": "On voit des mouvements de flux et de reflux : la globalisation financière, puis la crise de 2008."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nDepuis les années 90, l'argent peut traverser les frontières : un Suisse peut investir en Inde, par exemple.\n\n#### Ce qui s'est passé\n- C'est une **séquelle de la récession 2008** (le cours en parle à la lumière de cette crise).\n- La globalisation financière des années 90 : un Suisse peut acheter des actions cotées en bourse dans un autre pays. Le **capital physique suisse achète du capital physique non suisse**.\n\n#### Pourquoi l'argent voyage\n**Si forte intensité capitalistique** (beaucoup de capital **par travailleur**) **→ taux d'intérêt faible**.\n\nDonc la Suisse **investit en Inde**, car le taux d'intérêt (ce que rapporte l'argent placé) y est meilleur qu'en Suisse.\n\n#### Ce que montre le graphique\nLe graphique du cours montre les flux de capitaux en part du PIB mondial (entrées d'IDE, les investissements directs à l'étranger, et d'investissements de portefeuille). On voit des « mouvements de flux et de reflux » :\n- une forte hausse avec la **globalisation financière** ;\n- puis une chute lors de la **crise de 2008**.\n\n> **Imagine l'eau qui coule d'un endroit plein vers un endroit vide.** En théorie, l'argent coule des pays riches en capital vers les pays qui en manquent, là où il rapporte le plus.",
  "short": "Depuis les années 90, l'argent peut traverser les frontières :",
  "graph": null
 },
 {
  "id": "4.3.1",
  "title": "Introduction au modèle de Solow en économie ouverte",
  "type": "point",
  "formulas": [
   {
    "title": "Contrainte de ressources en économie ouverte",
    "tex": "Y_t=C_t+I_t+NX_t\\;\\Longleftrightarrow\\;\\underbrace{Y_t+r^w_tF_t}_{\\text{Revenu}}=C_t+I_t+\\underbrace{NX_t+r^w_tF_t}_{\\text{Compte courant }CC_t}",
    "intuition": "Le revenu national (production + revenus des actifs à l'étranger) est dépensé en consommation, investissement, ou prêté à l'étranger (compte courant).",
    "read": "« La production égale consommation plus investissement plus exportations nettes ; en ajoutant les revenus de l'étranger, on obtient le revenu national. »",
    "vars": [
     [
      "NX_t",
      "exportations nettes (exportations − importations)"
     ],
     [
      "F_t",
      "position financière nette (stock d'actifs extérieurs nets)"
     ],
     [
      "r^w_t",
      "rendement mondial des actifs"
     ],
     [
      "CC_t",
      "compte courant (flux)"
     ]
    ],
    "effects": [
     "↑ F_t (pays créditeur) ⇒ ↑ revenu national Y_t + r^w F_t.",
     "↑ NX_t ⇒ ↑ CC_t ⇒ plus de prêts à l'étranger."
    ],
    "example": "Y = 100, F = 50, r^w = 4 %. Revenus de l'étranger : 0,04 × 50 = 2, donc revenu = 102. Si C + I = 95, alors CC = 102 − 95 = 7."
   },
   {
    "title": "Équilibre de la balance des paiements",
    "tex": "\\Delta F_{t+1}=NX_t+r^w_tF_t\\equiv CC_t",
    "intuition": "La variation du stock de créances nettes (compte financier) est égale au compte courant (flux) : ce que le pays prête net à l'étranger.",
    "read": "« La variation de la position financière nette égale le compte courant. »",
    "vars": [
     [
      "\\Delta F_{t+1}",
      "variation de la position financière nette (stock)"
     ],
     [
      "CC_t",
      "compte courant (flux)"
     ]
    ],
    "effects": [
     "CC_t > 0 ⇒ F augmente (le pays prête). CC_t < 0 ⇒ F diminue (le pays s'endette)."
    ],
    "example": ""
   },
   {
    "title": "Épargne, investissement et compte courant",
    "tex": "S_t=Y_t+r^w_tF_t-C_t\\qquad\\text{et}\\qquad S_t=I_t+CC_t\\;\\Longrightarrow\\;I_t=S_t-CC_t",
    "intuition": "L'épargne nationale finance l'investissement dans le pays et les prêts à l'étranger.",
    "read": "« L'épargne égale le revenu moins la consommation ; elle finance l'investissement et le compte courant ; donc l'investissement égale l'épargne moins le compte courant. »",
    "vars": [
     [
      "S_t",
      "épargne domestique"
     ],
     [
      "I_t",
      "investissement domestique"
     ],
     [
      "CC_t",
      "compte courant"
     ]
    ],
    "effects": [
     "CC_t > 0 ⇒ I_t < S_t (une partie de l'épargne part à l'étranger).",
     "CC_t < 0 ⇒ I_t > S_t (le pays investit plus que ce qu'il épargne, grâce à l'épargne étrangère)."
    ],
    "example": "S = 25 et CC = 5 ⇒ I = 25 − 5 = 20. Si CC = −5 ⇒ I = 25 + 5 = 30."
   },
   {
    "title": "Accumulation du capital en économie ouverte",
    "tex": "K_{t+1}=(1-\\delta)K_t+I_t=(1-\\delta)K_t+S_t-CC_t\\qquad(\\text{Solow fermé : }sY_t)",
    "intuition": "Le capital s'accumule avec l'épargne nationale moins ce qui est prêté à l'étranger (plus l'épargne étrangère si CC < 0).",
    "read": "« Le capital de demain égale ce qui reste, plus l'épargne moins le compte courant. »",
    "vars": [
     [
      "S_t-CC_t",
      "investissement disponible"
     ]
    ],
    "effects": [
     "↓ CC_t (afflux de capitaux) ⇒ ↑ K_{t+1}.",
     "↑ CC_t (sorties) ⇒ ↓ K_{t+1}."
    ],
    "example": ""
   },
   {
    "title": "Loi d'accumulation du capital intensif (économie ouverte) et taux de croissance",
    "tex": "g_{\\widetilde k_t}=\\frac{\\widetilde k_{t+1}-\\widetilde k_t}{\\widetilde k_t}=\\underbrace{\\frac{s\\widetilde k_t^{\\alpha-1}}{(1+n)(1+g)}-\\frac{n+\\delta+g}{(1+n)(1+g)}}_{\\text{effet Solow (éco fermée)}}-\\frac{\\widetilde{CC}_t}{\\widetilde k_t(1+n)(1+g)}\\qquad g_y=g+\\alpha\\,g_{\\widetilde k_t}",
    "intuition": "Un afflux de capitaux (CC < 0) accélère l'accumulation de capital ; une sortie la ralentit. Le SCE ne change pas.",
    "read": "« La croissance de k tilde égale l'effet Solow habituel, moins un terme qui dépend du compte courant. »",
    "vars": [
     [
      "\\widetilde{CC}_t=CC_t/(A_tL_t)",
      "compte courant par unité de travail efficace"
     ],
     [
      "\\widetilde I_t=\\widetilde S_t-\\widetilde{CC}_t=s\\widetilde k_t^{\\alpha}-\\widetilde{CC}_t",
      "investissement intensif"
     ]
    ],
    "effects": [
     "↓ CC̃_t (plus négatif) ⇒ ↑ g_k̃ ⇒ ↑ g_y transitoirement : convergence plus rapide.",
     "↑ CC̃_t ⇒ ↓ g_k̃ ⇒ ↓ g_y.",
     "Aucun effet sur k̃* ni sur g_y de long terme."
    ],
    "example": "Pays émergent avec k̃ = 1 et un effet Solow s k̃^{α−1} − (n+δ+g) = 0,10. Si CC̃ = −0,05, on ajoute 0,05 : g_k̃ passe de 0,10 à ≈ 0,15 (la division par (1+n)(1+g) ≈ 1 change peu)."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un petit entrepreneur reçoit un prêt. Il peut construire son atelier plus vite que s'il devait attendre d'avoir épargné lui-même.\n\nMais, à long terme, son atelier ne sera pas plus gros que ce que ses talents et ses marchés justifient.",
  "graphs": [
   "capital"
  ],
  "figs": [
   {
    "src": "img/c4-flux-capitaux-pib.jpg",
    "caption": "Flux de capitaux (rappel)",
    "note": "Entrées d'IDE et d'investissements de portefeuille en part du PIB mondial."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nOn ajoute à Solow la possibilité de prêter et d'emprunter à l'étranger : un pays peut alors investir plus (ou moins) que ce qu'il épargne.\n\n#### L'hypothèse\n**Hypothèse :** modèle de Solow où **biens et capital sont parfaitement mobiles** (ils passent les frontières librement). Le **travail ne l'est pas du tout** (pour l'instant) : les gens restent dans leur pays.\n\n#### Ce qui change dans une économie ouverte\n**Deux nouveautés spécifiques à l'économie ouverte :**\n- **épargne ≠ investissement** ;\n- **production ≠ revenu**.\n\n#### La contrainte de ressources\nLa **contrainte de ressources** en biens et services s'écrit :\n\\[Y_t=C_t+I_t+NX_t\\]\noù NX = exportations nettes (exportations moins importations).\n\nOn peut l'écrire aussi, de façon équivalente (\\(\\Leftrightarrow\\)) :\n\\[Y_t+r^w_tF_t=C_t+I_t+NX_t+r^w_tF_t\\]\n\n- Le **revenu** est \\(Y_t+r^w_tF_t\\) : la production plus ce que rapportent les placements à l'étranger.\n- Le **compte courant** est \\(CC_t\\equiv NX_t+r^w_tF_t\\).\n\nQue veulent dire les lettres ?\n- \\(F_t\\) : la **position financière nette** (= les actifs extérieurs nets, ce que le pays possède à l'étranger moins ce qu'il doit). Si \\(F_t>0\\), c'est un stock de créances positif → c'est un **STOCK** ;\n- \\(r^w_t\\) : le rendement des actifs au niveau mondial ;\n- \\(r^w_tF_t\\) : les revenus tirés de ces actifs.\n\n**Compte courant excédentaire** = la Suisse prête plus aux autres que ce que les autres lui prêtent.\n\n#### La balance des paiements\n**Équilibre de la balance des paiements :**\n\\[\\Delta F_{t+1}=NX_t+r^w_tF_t\\equiv CC_t\\]\n\n- Le compte financier = la variation du **stock** \\(F\\).\n- Le compte courant = un **flux** (ce qui se passe pendant l'année).\n\n> **Imagine une tirelire.** Le stock, c'est l'argent dans la tirelire. Le flux, c'est ce que tu y mets cette année. La tirelire grandit exactement du flux.\n\n#### Épargne et investissement\n**L'épargne domestique et étrangère en économie ouverte :**\n- comptablement, l'épargne domestique est \\(S_t=Y_t+r^w_tF_t-C_t\\) (le revenu moins la consommation) ;\n- en combinant la balance des paiements et la contrainte de ressources : \\(S_t=I_t+CC_t\\).\n\n→ **L'épargne domestique finance l'investissement domestique et les créances sur l'étranger !** Cela implique \\(I_t=S_t-CC_t\\).\n- **\\(CC_t>0\\)** : flux de capitaux **sortant** du pays (pour financer l'étranger).\n- **\\(CC_t<0\\)** : flux de capitaux **entrant** dans le pays. (Note : une balance commerciale excédentaire au fil des années améliore notre CC.)\n\n#### L'accumulation du capital\n**Accumulation du capital physique en économie ouverte :**\n\\[K_{t+1}=(1-\\delta)K_t+I_t=(1-\\delta)K_t+S_t-CC_t\\]\n(Dans Solow fermé, c'était \\(sY_t\\).)\n\n#### L'effet sur la croissance\n**Mouvement de capitaux et croissance :**\n- les hypothèses de Solow ne changent pas : \\(A_{t+1}=(1+g)A_t\\), \\(L_{t+1}=(1+n)L_t\\) ;\n- \\(I_t=S_t-CC_t=sY_t-CC_t\\) ;\n- \\(g_y=g+\\alpha g_{\\widetilde k}\\).\n\nLa loi d'accumulation du capital intensif donne (avec \\(\\widetilde{CC}_t=CC_t/(A_tL_t)\\)) :\n- **Si \\(CC_t<0\\) (afflux de capitaux), contribution \\(>0\\) à la croissance** → \\(g_{\\widetilde k}\\uparrow\\) → on converge plus vite vers notre SCE. ⚠ **Le SCE n'est pas modifié !!**\n- **Si \\(CC_t>0\\) (sortie de capitaux), contribution \\(<0\\) à la croissance** → \\(g_{\\widetilde k}\\downarrow\\).\n\n#### À long terme\n**Dans le long terme**, l'économie atteint le SCE et \\(g_{\\widetilde k}\\) converge vers zéro.\n- La contribution (positive ou négative) de \\(\\widetilde{CC}_t\\) diminue à mesure que \\(k_t\\) se rapproche de \\(\\widetilde k^*\\).\n- **Le SCE est inchangé :** \\(y_t=A_t\\times\\widetilde k^{*\\alpha}\\) avec \\(\\widetilde k^*=\\left(\\frac{s}{n+\\delta+g}\\right)^{\\frac{1}{1-\\alpha}}\\).\n\n!> L'argent étranger aide à arriver **plus vite** à son SCE, mais il ne change **pas** le SCE lui-même.",
  "short": "On ajoute à Solow la possibilité de prêter et d'emprunter à l'étranger :",
  "graph": "capital"
 },
 {
  "id": "4.3.2",
  "title": "Paradoxe de Lucas",
  "type": "point",
  "formulas": [
   {
    "title": "Productivité marginale du capital et taux d'intérêt",
    "tex": "r_t+\\delta=\\alpha K_t^{\\alpha-1}(A_tL_t)^{1-\\alpha}=\\alpha A_t^{1-\\alpha}k_t^{\\alpha-1}\\equiv f_k(A_t,k_t)\\equiv PMK_t\\qquad(\\alpha-1<0)",
    "intuition": "Le taux d'intérêt réel (plus la dépréciation) est égal à la productivité marginale du capital, qui diminue quand le capital par travailleur augmente.",
    "read": "« Le taux d'intérêt plus la dépréciation égale la productivité marginale du capital, α fois A puissance (1 − α) fois k puissance (α − 1). »",
    "vars": [
     [
      "r_t",
      "taux d'intérêt réel"
     ],
     [
      "\\delta",
      "dépréciation"
     ],
     [
      "PMK_t",
      "productivité marginale du capital"
     ],
     [
      "k_t",
      "capital par travailleur"
     ]
    ],
    "effects": [
     "↑ k_t ⇒ ↓ PMK_t ⇒ ↓ r_t : un pays riche en capital a des taux d'intérêt plus bas.",
     "↑ A_t ⇒ ↑ PMK_t ⇒ ↑ r_t.",
     "↑ δ ⇒ ↓ r_t pour une PMK donnée (r = PMK − δ)."
    ],
    "example": "α = 1/3, A = 1. Avec k = 1 ⇒ PMK = 0,33. Avec k = 8 ⇒ PMK = 0,33 × 8^{−2/3} = 0,33 × 0,25 = 0,083."
   },
   {
    "title": "Écart de rendement entre l'autarcie et le monde",
    "tex": "\\frac{r^{AUT}_t+\\delta}{r^w_t+\\delta}=\\frac{PMK^{AUT}_t}{PMK^{W}_t}=\\left(\\frac{k^W_t}{k^{AUT}_t}\\right)^{1-\\alpha}",
    "intuition": "Si un pays a plus de capital par travailleur que la moyenne mondiale, son rendement du capital est plus faible que le rendement mondial : ses capitaux partent. Sinon, ils arrivent.",
    "read": "« Le rapport des rendements du pays et du monde égale (capital du monde sur capital du pays) puissance (1 − α). »",
    "vars": [
     [
      "r^{AUT}_t",
      "taux d'intérêt en autarcie financière"
     ],
     [
      "r^w_t",
      "taux d'intérêt mondial"
     ],
     [
      "k^{AUT}_t, k^W_t",
      "capital par travailleur du pays et du monde"
     ]
    ],
    "effects": [
     "↑ k^{AUT} (pays plus avancé) ⇒ ↓ r^{AUT}/r^w ⇒ sorties de capitaux (CC > 0), croissance faiblement négativement affectée (transitoire).",
     "↓ k^{AUT} (pays émergent) ⇒ ↑ r^{AUT}/r^w ⇒ afflux (CC < 0), croissance transitoirement plus forte."
    ],
    "example": "α = 1/3 : si le pays a 2 fois plus de capital par travailleur que le monde, PMK^AUT/PMK^W = (1/2)^{2/3} ≈ 0,63. Son capital rapporte 37 % de moins."
   },
   {
    "title": "Coût d'usage du capital et équation de Fisher",
    "tex": "cout_t=r_t+\\delta\\qquad\\text{et}\\qquad r_t=i_t-\\pi_t",
    "intuition": "Utiliser une machine un an coûte l'intérêt réel plus l'usure. Le taux réel se calcule en retirant l'inflation du taux nominal.",
    "read": "« Le coût d'usage égale r plus δ ; le taux réel égale le taux nominal moins l'inflation. »",
    "vars": [
     [
      "i_t",
      "taux d'intérêt nominal de long terme"
     ],
     [
      "\\pi_t",
      "taux d'inflation"
     ],
     [
      "r_t",
      "taux d'intérêt réel"
     ]
    ],
    "effects": [
     "↑ i_t ⇒ ↑ r_t (à inflation donnée).",
     "↑ π_t ⇒ ↓ r_t (à taux nominal donné)."
    ],
    "example": "i = 5 %, π = 2 % ⇒ r = 5 % − 2 % = 3 %. Avec δ = 5 % : coût d'usage = 3 % + 5 % = 8 %."
   },
   {
    "title": "Condition d'égalité des rendements (Lucas) vs réalité",
    "tex": "f_k(A_t,k_{it})-\\delta=r^i_t=r^w_t=r^j_t=f_k(A_t,k_{jt})-\\delta\\qquad\\text{vs}\\qquad\\frac{p^y_{it}}{p^k_{it}}(1-\\tau_{it})f_k(A_{it},k_{it},z_{it})-\\delta^i_t=r^i_t\\neq r^w_t\\neq r^j_t=\\dots",
    "intuition": "Dans la théorie simple, tous les pays ont le même rendement du capital, donc l'argent va vers les pays pauvres en capital. Dans la réalité, les écarts de productivité, de prix, d'impôts, d'institutions et de frictions financières empêchent cela.",
    "read": "« En théorie, tous les pays ont le même rendement ; en réalité, prix, impôts, technologie, institutions et capital humain les rendent différents. »",
    "vars": [
     [
      "p^k_{it}",
      "prix relatif des biens d'investissement"
     ],
     [
      "\\tau_{it}",
      "fiscalité"
     ],
     [
      "A_{it}, \\delta_{it}",
      "technologie et institutions"
     ],
     [
      "z_{it}",
      "facteurs non observés (capital humain)"
     ],
     [
      "r^i_t, r^w_t",
      "rendements financiers national et mondial"
     ]
    ],
    "effects": [
     "↑ p^k ou ↑ τ ⇒ ↓ rentabilité de l'investissement dans le pays.",
     "↓ A (technologie, institutions) ou ↓ z (capital humain) dans un pays pauvre ⇒ PMK plus faible que dans la théorie ⇒ le capital ne s'y rend pas.",
     "↑ frictions financières (risque de défaut, contrôle des capitaux) ⇒ écarts r^i ≠ r^w."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un investisseur hésite entre deux usines :\n- en Suisse : capital abondant, rendement faible mais sûr ;\n- au Niger : capital rare, rendement théorique élevé.\n\nIl choisit souvent la Suisse : droits de propriété solides, main-d'œuvre qualifiée, infrastructures, risque de défaut plus faible.",
  "graphs": [
   "capital_pmk"
  ],
  "figs": [
   {
    "src": "img/c4-flux-nord-sud.jpg",
    "caption": "Flux de capitaux par type et région (en % du PIB mondial)",
    "note": "Rose : Nord-Nord ; bleu : Nord-Sud.\n\nLes riches prêtent surtout aux riches, ce qui ne satisfait pas les calculs. On voit aussi l'effondrement du marché de la dette en 2008."
   },
   {
    "src": "img/c4-taux-reel-pib.jpg",
    "caption": "Taux d'intérêt réel (moyenne 2000-2015) en fonction du PIB par tête (2018)",
    "note": "Le taux réel est plus bas dans les économies avancées : les PMK baissent avec l'accumulation de capital.\n\nMais alors pourquoi les pays riches continuent d'investir dans les pays riches ?"
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLa théorie dit que l'argent devrait aller des pays riches vers les pays pauvres ; en réalité, les riches prêtent surtout aux riches : c'est le **paradoxe de Lucas**.\n\n#### Étape 1 : le rôle de la PMK\n**Le rôle de la PMK (productivité marginale du capital** : ce que rapporte une machine de plus).\n\nComment savoir si \\(CC_t>0\\) ou \\(CC_t<0\\) ? En principe, ça dépend de la **différence entre le taux de rendement sur les marchés internationaux et le rendement à « l'autarcie financière »** (le rendement qu'on aurait si le pays était fermé) :\n- \\(r^{AUT}_t/r^w_t<1\\) (le taux étranger est plus élevé que le nôtre) → \\(\\widetilde{CC}_t>0\\) : on prête à l'étranger (attention : une diapositive du cours, D4 p. 33, écrit l'inverse par erreur ; la page suivante donne bien ce sens-là) ;\n- et vice-versa.\n\n#### Étape 2 : le lien entre taux d'intérêt et capital\n**Comment le niveau de développement influence-t-il ce différentiel ?** C'est une **question cruciale pour les agences de développement** (i.e. la Banque mondiale). Elle décide si la libéralisation financière bénéficie aux pays émergents.\n\nLes entreprises maximisent leurs profits :\n\\[\\max_{K_t,L_t}K_t^{\\alpha}(A_tL_t)^{1-\\alpha}-w_tL_t-(r_t+\\delta)K_t\\]\n\nCondition du premier ordre (CPO) par rapport à \\(K_t\\) :\n\\[r_t+\\delta=\\alpha K_t^{\\alpha-1}(A_tL_t)^{1-\\alpha}=\\alpha A_t^{1-\\alpha}k_t^{\\alpha-1}\\equiv PMK_t\\]\navec \\(\\alpha-1<0\\).\n\n→ **Taux d'intérêt réel fondamentalement lié à la PMK !**\n\n**Plus le pays est développé, plus son intensité capitalistique \\(\\widetilde k_t\\) est élevée (donc \\(\\widetilde k_t^{\\alpha-1}\\downarrow\\), donc PMK \\(\\downarrow\\)), plus ses taux d'intérêt sont faibles.**\n\n#### Étape 3 : comparer un pays au monde\n**Avec un PT non-exclusif à travers les pays** (la même technologie partout : \\(A^W_t=A^{AUT}_t=A_t\\)), on obtient :\n\\[\\dfrac{r^{AUT}_t+\\delta}{r^w_t+\\delta}=\\dfrac{PMK^{AUT}_t}{PMK^W_t}=\\left(\\dfrac{k^W_t}{k^{AUT}_t}\\right)^{1-\\alpha}\\]\n\n- **Pays avancé :** \\(k^{AUT}_t>k^W_t\\) → \\(PMK^{AUT}_t<PMK^W_t\\) → \\(r^{AUT}_t<r^w_t\\) → **sortie de capitaux** et \\(\\widetilde{CC}_t\\gtrsim0\\).\n  - La globalisation financière contribue à la croissance de façon **faiblement négative**.\n  - Exemple : la Suisse prête à l'Inde → son taux de croissance ralentit de manière transitoire (10-20 ans) → \\(g_{\\widetilde k_t}\\downarrow\\).\n- **Pays émergent :** \\(k^{AUT}_t<k^W_t\\) → \\(PMK^{AUT}_t>PMK^W_t\\) → \\(r^{AUT}_t>r^w_t\\) → **afflux de capitaux** et \\(\\widetilde{CC}_t<0\\).\n  - Contribution **positive** → \\(g_{\\widetilde k_t}\\uparrow\\).\n\n⇒ **Prédiction :** on devrait observer surtout des flux de capitaux des pays avancés (le « Nord ») vers les économies émergentes (le « Sud »). **Flux du Nord vers le Sud.**\n\n#### Bilan de Solow en économie ouverte\n**Conclusion sur Solow en économie ouverte :**\n1. **La globalisation financière n'a pas d'effet de long terme sur le SCE** : ni sur le taux de croissance, ni sur le niveau de PIB/tête. Elle ne compense pas de mauvaises caractéristiques structurelles (\\(s,\\delta,n,g,\\alpha\\)) en termes de niveau (\\(\\widetilde k^*\\)).\n2. **Hors du SCE, dans le moyen terme (≈ moins de 30 ans)**, la globalisation financière **joue positivement sur la croissance des pays émergents** (\\(CC_t<0\\)) **et négativement pour les pays avancés** (\\(CC_t>0\\)). ⇒ L'accès à l'épargne mondiale permet d'atteindre plus vite l'état stationnaire (\\(g_{\\widetilde k}\\) plus élevé en valeur absolue).\n3. **La position financière nette \\(F_t\\)** s'ajoute à la valeur ajoutée \\(Y_t\\) pour donner le revenu \\(Y_t+r^w_tF_t\\). Elle contribue **positivement si le pays est créditeur** (\\(F_t>0\\)) ou **négativement si le pays est débiteur** (\\(F_t<0\\)).\n4. **Qu'en est-il empiriquement ?** Ça ne fonctionne pas comme les calculs l'indiquent… ☹\n\n#### Le paradoxe observé\n**Le paradoxe de Lucas : flux de capitaux.** Le graphique (flux de capitaux par type et région, en % du PIB mondial) montre que **l'essentiel de la mobilité des capitaux est constitué de flux Nord-Nord** (en rose : Nord-Nord ; en bleu : Nord-Sud).\n\n- « Les riches prêtent aux riches ».\n- Cela **ne satisfait pas les calculs**.\n- (On voit aussi l'effondrement du marché de la dette en 2008.)\n\n#### Comment mesurer la PMK dans les données\n**Mesurer la PMK dans les données :**\n1. Le **coût d'utilisation** d'une unité de capital pendant une année est \\(cout_t=r_t+\\delta\\). (\\(r_t\\) est le taux d'intérêt réel et \\(\\delta\\) le taux de dépréciation du capital.)\n2. **Maximisation du profit** des entreprises sur un marché concurrentiel : \\(\\max_{K_t,L_t}K_t^{\\alpha}(A_tL_t)^{1-\\alpha}-w_tL_t-cout_tK_t\\) (\\(w_t\\) est le salaire moyen). Avec la CPO (par rapport au capital), on obtient \\(r_t+\\delta=\\alpha K_t^{\\alpha-1}(A_tL_t)^{1-\\alpha}\\equiv PMK_t\\). → **Une approximation empirique de \\(PMK_t\\) est le taux d'intérêt réel (augmenté de \\(\\delta\\)).**\n3. **Grâce à l'équation de Fisher**, on calcule le taux d'intérêt réel à partir de \\(i_t\\) (le taux d'intérêt nominal de long terme, observé sur les marchés financiers) et de \\(\\pi_t\\) (le taux d'inflation) : \\(r_t=i_t-\\pi_t\\).\n\n#### Ce que montrent les données\n**Le graphique** (taux d'intérêt réel, moyenne 2000-2015, en fonction du PIB par tête en 2018). Note du cours : **« Le \\(r_t\\) a en effet tendance à être plus bas dans les économies avancées ! (illustre que les PMK tendent à diminuer avec l'accumulation de capital). Mais alors pourquoi les pays riches continuent d'investir dans les pays riches ?? »**\n\n#### Pourquoi le paradoxe ? Les explications\n**Explications possibles du paradoxe de Lucas :** il vient de notre **hypothèse simplificatrice d'une fonction de production de type Cobb-Douglas avec parfaite mobilité internationale du capital et PT homogène** (le même partout) :\n\\[y_{it}=f(A_t,k_{it})\\]\n(\\(A_t\\) est la productivité et \\(k_{it}\\) le capital par travailleur dans le pays \\(i\\).)\n\nCela implique, pour tout couple de pays \\(i\\) et \\(j\\) :\n\\[f_k(A_t,k_{it})-\\delta=r^i_t=r^w_t=r^j_t=f_k(A_t,k_{jt})-\\delta\\]\n\n**En réalité, cette série d'égalités n'est pas vérifiée dans les données.** On observe plutôt :\n\\[\\dfrac{p^y_{it}}{p^k_{it}}(1-\\tau_{it})f_k(A_{it},k_{it},z_{it})-\\delta^i_t=r^i_t\\neq r^w_t\\neq r^j_t=\\dfrac{p^y_{jt}}{p^k_{jt}}(1-\\tau_{jt})f_k(A_{jt},k_{jt},z_{jt})-\\delta^j_t\\]\n\nLes termes des deux bouts sont les *(causes fondamentales)* ; les inégalités du milieu sont les *(causes financières)*. En détail :\n- \\(p^k_{it}\\neq p^k_{jt}\\) : le **prix relatif des biens d'investissement** peut différer selon les pays. Un prix relatif plus élevé réduit la rentabilité des investissements (la PMK).\n- \\(\\tau_{it}\\neq\\tau_{jt}\\) : la **fiscalité** (les impôts) peut différer selon les pays.\n- \\(A_{it}\\neq A_{jt}\\), \\(\\delta_{it}\\neq\\delta_{jt}\\) : l'**accès à la technologie, les institutions** peuvent différer selon les pays.\n- \\(z_{it}\\neq z_{jt}\\) : des **facteurs de production non observés** (comme le capital humain) peuvent différer selon les pays.\n- \\(r_{it}\\neq r^w_t\\neq r_{jt}\\) : les **frictions financières** peuvent expliquer les **écarts de rendement entre pays**. Exemples : l'asymétrie d'information (l'un sait des choses que l'autre ignore), le risque de défaut souverain/privé (le risque de ne pas être remboursé), les contrôles de capitaux.\n\n> **Imagine deux magasins.** L'un est dans une rue calme mais sûre, l'autre dans une rue animée mais où l'on risque d'être volé. Même si le second semble plus rentable, beaucoup préfèrent le premier.",
  "short": "La théorie dit que l'argent devrait aller des pays riches vers les pays pauvres ; en réalité, les riches prêtent surtout aux riches :",
  "graph": "capital_pmk"
 }
]);
