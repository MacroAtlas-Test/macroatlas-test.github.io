window.COURS_DATA = window.COURS_DATA || [];
window.COURS_DATA.push(...[
 {
  "id": "7",
  "title": "IS/LM et demande agrégée",
  "type": "chapter",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "IS/LM, c'est comme la boîte de vitesses de la demande :\n- IS dit « combien les gens et les entreprises veulent acheter » ;\n- LM dit « combien de monnaie il y a, et à quel taux d'intérêt elle circule ».",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nCe chapitre construit **le côté « demande »** de l'économie à court terme : combien les gens, les entreprises et l'État veulent acheter.\n\n#### Le plan du chapitre\n1. On part de deux marchés :\n   - celui des **biens et services** : c'est la relation **IS** ;\n   - celui de la **monnaie** : c'est la relation **LM**.\n2. On voit comment la banque centrale et le gouvernement peuvent les faire bouger.\n3. On en déduit la **courbe de demande agrégée (DA)** : combien de biens et services les agents veulent acheter pour chaque niveau d'inflation.",
  "short": "Ce chapitre construit le côté « demande » de l'économie à court terme :",
  "graph": null
 },
 {
  "id": "7.0",
  "title": "Introduction : définition de la DA",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Pense à un magasin :\n- l'offre, c'est ce qu'il peut mettre en rayon (usine, employés) ;\n- la demande, c'est ce que les clients veulent acheter.\n\nCe chapitre étudie les clients.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c7-schema-offre-demande.jpg",
    "caption": "Schéma du cours : offre (chap. 8) et demande (chap. 7)",
    "note": "Offre : F(K,AL) = Y^S, marché du travail → OA.\n\nDemande : Y^D = C + I + G + (NX), relations IS et LM → DA."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLa **demande agrégée (DA)** dit combien de biens et services toute l'économie veut acheter, pour chaque niveau d'inflation possible.\n\n#### La définition\n**Définition de la DA :** la courbe de **Demande Agrégée (DA)** correspond à la **quantité de biens et services demandée \\(Y^d_t\\) pour chaque niveau d'inflation possible** (\\(\\neq\\) observé : on imagine tous les niveaux possibles, pas seulement celui qu'on voit).\n\nIci, on ne regarde que la demande. On ne cherche pas encore l'équilibre offre = demande (O = D).\n\n#### Le cœur de la DA : IS et LM\n**Le « réacteur nucléaire » de la DA : les relations IS & LM.** Elles concernent deux marchés :\n- le **marché « réel »** des biens et services ;\n- le **marché « financier »** des produits monétaires (= le marché interbancaire, où les banques se prêtent de l'argent).\n\n#### L'objectif\n**Objectif :**\n1. Identifier les variables qui changent la DA et peuvent donc provoquer des fluctuations du PIB.\n2. Parmi ces variables, repérer celles que la puissance publique (Gouvernement, Banque centrale) peut manipuler pour changer la DA. Ce sont les **politiques macroéconomiques de la demande** : fiscale, budgétaire, monétaire, dette.\n\n#### Le schéma du cours\n- **Offre (chap. 8) :** \\(F(K_t,A_tL_t)=Y^S_t\\) (la production) ; marché du travail → OA.\n- **Demande (chap. 7) :** \\(Y^D_t=C_t+I_t+G_t+(NX_t)\\) → IS + LM (monnaie) → DA.\n  - « On travaille en économie fermée » : \\(NX\\) (le commerce extérieur) est mis entre parenthèses.\n- L'inflation \\(\\pi_t\\) relie les deux côtés.",
  "short": "La demande agrégée (DA) dit combien de biens et services toute l'économie veut acheter, pour chaque niveau d'inflation possible.",
  "graph": null
 },
 {
  "id": "7.1",
  "title": "Relations IS et LM",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nOn construit les deux relations de base : IS (marché des biens) et LM (marché de la monnaie).",
  "short": "On construit les deux relations de base :",
  "graph": null
 },
 {
  "id": "7.1.1",
  "title": "La relation IS – Invest & Savings",
  "type": "point",
  "formulas": [
   {
    "title": "Relation IS (économie fermée)",
    "tex": "Y^d_t=C\\big(\\underset{(+)}{Y^d_t-T},\\;\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+I\\big(\\underset{(+)}{Y^d_t},\\;\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+G",
    "intuition": "La demande totale de biens et services est la somme de ce que consomment les ménages, de ce qu'investissent les entreprises et de ce que dépense l'État.",
    "read": "« La demande égale la consommation, plus l'investissement, plus les dépenses publiques. »",
    "vars": [
     [
      "Y^d_t",
      "demande agrégée (= revenu agrégé à l'équilibre du marché des biens)"
     ],
     [
      "C(\\cdot)",
      "consommation"
     ],
     [
      "I(\\cdot)",
      "investissement"
     ],
     [
      "G",
      "dépenses publiques (exogènes)"
     ],
     [
      "T",
      "taxes"
     ],
     [
      "i_{LT}-\\pi^a_{LT}",
      "taux d'intérêt réel de long terme"
     ]
    ],
    "effects": [
     "↑ G ⇒ ↑ Y^d (directement et via le multiplicateur).",
     "↑ T ⇒ ↓ Y^d (le revenu disponible baisse, donc C baisse).",
     "↑ r_LT ⇒ ↓ I et ↓ C ⇒ ↓ Y^d."
    ],
    "example": "G passe de 100 à 110 : la demande augmente d'au moins 10 (et plus, grâce au multiplicateur)."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Dans une ville, la demande totale de pain =\n- ce que les ménages achètent ;\n- + ce que les boulangers investissent en fours ;\n- + ce que la mairie commande pour les cantines.",
  "graphs": [
   "is_curve"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLa demande totale = ce que consomment les ménages + ce qu'investissent les entreprises + ce que dépense l'État.\n\n#### La relation IS\n**Ventilation de \\(Y^d\\) sur le marché des biens et services — relation (IS) en économie fermée :**\n\\[Y^d_t=C\\big(Y^d_t-T,\\;i_{LT}-\\pi^a_{LT}\\big)+I\\big(Y^d_t,\\;i_{LT}-\\pi^a_{LT}\\big)+G\\]\n\n#### Que veut dire chaque morceau ?\n- \\(Y^d_t-T\\) = le **revenu disponible** (ce qui reste après les impôts) ;\n- \\(T\\) = les taxes ;\n- \\(i_{LT}\\) = le taux nominal de long terme ;\n- \\(\\pi^a_{LT}\\) = l'inflation anticipée de long terme. Donc \\(i_{LT}-\\pi^a_{LT}=r_{LT}\\) : le taux réel de long terme ;\n- \\(G\\) = les **dépenses publiques (exogènes)**, décidées par l'État.\n\n#### Les signes\n- \\(C\\) augmente avec \\(Y^d-T\\) (+) et baisse avec \\(r_{LT}\\) (−).\n- \\(I\\) augmente avec \\(Y^d\\) (+) et baisse avec \\(r_{LT}\\) (−).\n\n#### Une simplification énorme\n- Les agrégats **consommation \\(C\\)** et **investissement \\(I\\)** additionnent les comportements de tous les agents.\n- **On simplifie les millions d'entreprises et de ménages à seulement 2 agrégats !**\n- Dans ce cours, on suit l'approche dite « **réductionniste** » : on les décrit avec des **fonctions de comportement** simples. (Cette « boîte noire » sera ouverte en master.)",
  "short": "La demande totale = ce que consomment les ménages + ce qu'investissent les entreprises + ce que dépense l'État.",
  "graph": "is_curve"
 },
 {
  "id": "7.1.2",
  "title": "La consommation agrégée",
  "type": "point",
  "formulas": [
   {
    "title": "Budget des ménages",
    "tex": "(Y-T)=C+S^{privée}",
    "intuition": "Le revenu qui reste après impôts est soit consommé, soit épargné.",
    "read": "« Le revenu après impôts égale la consommation plus l'épargne privée. »",
    "vars": [
     [
      "Y-T",
      "revenu disponible"
     ],
     [
      "C",
      "consommation"
     ],
     [
      "S^{privée}",
      "épargne privée"
     ]
    ],
    "effects": [
     "↑ T ⇒ ↓ (Y − T) ⇒ ↓ C et/ou ↓ S.",
     "↑ C ⇒ ↓ S^{privée} (à revenu donné)."
    ],
    "example": "Y = 100, T = 20, C = 64. Revenu disponible : 100 − 20 = 80. Donc S = 80 − 64 = 16."
   },
   {
    "title": "Propension marginale à consommer et multiplicateur",
    "tex": "0<C'_Y<1\\qquad\\text{et}\\qquad\\text{multiplicateur keynésien}=\\frac{1}{1-C'_Y}",
    "intuition": "Sur 1 franc de revenu en plus, une part C' (entre 0 et 1) est dépensée. Cette dépense devient le revenu de quelqu'un d'autre, qui en dépense à son tour une part C'…",
    "read": "« La propension à consommer est entre 0 et 1 ; le multiplicateur égale 1 divisé par (1 moins cette propension). »",
    "vars": [
     [
      "C'_Y",
      "propension marginale à consommer"
     ]
    ],
    "effects": [
     "↑ C'_Y ⇒ ↑ multiplicateur 1/(1 − C'_Y).",
     "C'_Y proche de 1 ⇒ multiplicateur très grand ; C'_Y = 0 ⇒ multiplicateur = 1."
    ],
    "example": "C' = 0,9 ⇒ multiplicateur = 1/0,1 = 10. C' = 0,5 ⇒ 2. C' = 0,8 ⇒ 5."
   },
   {
    "title": "Taux réel de long terme (relation de Fisher)",
    "tex": "r_{LT}=i_{LT}-\\pi^a_{LT}",
    "intuition": "Le taux qui compte pour emprunter ou placer est le taux nominal moins l'inflation attendue.",
    "read": "« Le taux réel de long terme égale le taux nominal moins l'inflation anticipée. »",
    "vars": [
     [
      "r_{LT}",
      "taux d'intérêt réel de long terme"
     ],
     [
      "i_{LT}",
      "taux nominal de long terme"
     ],
     [
      "\\pi^a_{LT}",
      "inflation anticipée de long terme"
     ]
    ],
    "effects": [
     "↑ i_LT ⇒ ↑ r_LT ⇒ ↓ C et ↓ I.",
     "↑ π^a_LT (à i donné) ⇒ ↓ r_LT ⇒ ↑ C et ↑ I."
    ],
    "example": "i_LT = 4 % et π^a = 2 % ⇒ r_LT = 4 % − 2 % = 2 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Tu gagnes 5 000 CHF et tu paies 1 000 d'impôts. Tes 4 000 restants sont répartis entre dépenses et épargne.\n\nSi les taux d'intérêt montent, épargner devient plus rentable : tu dépenses un peu moins.",
  "graphs": [
   "is_curve"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLes ménages partagent leur revenu après impôts entre **consommer** et **épargner**.\n\n#### Le choix des ménages\nLa consommation résulte d'un **arbitrage opéré par les ménages** : comment partager au mieux leur **revenu disponible \\((Y-T)\\)** entre **consommation \\(C\\)** et **épargne privée \\(S^{privée}\\)**.\n\nL'épargne est en général placée sur le long terme.\n\\[(Y-T)=C+S^{privée}\\]\n\n#### Les trois hypothèses de comportement\n**Hypothèses comportementales :**\n\n- **(H1)** \\(C(\\cdot)\\) dépend **positivement du revenu disponible** \\((Y-T)\\) : plus on gagne, plus on dépense.\n- **(H2)** **Propension marginale à consommer** \\(0<C'_Y(\\cdot)<1\\) : sur un franc de plus, on en dépense une partie seulement.\n  - C'est l'élément crucial qui crée un **multiplicateur keynésien** \\(\\frac{1}{1-C'_Y}\\) « stable » (sinon il exploserait).\n- **(H3)** \\(C(\\cdot)\\) dépend **négativement du taux d'intérêt réel de long terme** \\(r_{LT}=i_{LT}-\\pi^a_{LT}\\).\n  - Pourquoi ? Le crédit à la consommation coûte plus cher, et l'épargne rapporte plus.\n  - (\\(i_{LT}\\) = taux d'intérêt nominal à LT ; \\(\\pi^a_{LT}\\) = inflation anticipée.)\n  - Rappel de BSc1 : **la relation de Fisher** lie taux réel et taux nominal : \\(r=i-\\pi\\).\n  - **Pourquoi le taux réel ?** C'est la bonne mesure pour des préférences sur des biens matériels (voir le cours de micro).\n\n> **Le multiplicateur, c'est comme une rumeur.** Tu dépenses 100 francs chez le boulanger. Il en dépense 80 chez le boucher, qui en dépense 64 chez le coiffeur… Au total, tes 100 francs ont créé bien plus de 100 francs de dépenses.\n\n#### Remarque\n**Remarque :** dans les données, \\(C(\\cdot)\\) dépend aussi d'autres facteurs, en général moins fortement : l'effet de richesse, les revenus futurs, le risque. Pour simplifier, on ne les modélise pas (sauf mention contraire).",
  "short": "Les ménages partagent leur revenu après impôts entre consommer et épargner.",
  "graph": "is_curve"
 },
 {
  "id": "7.1.3",
  "title": "Propension à consommer dans les données",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Un pays épargne environ 10 % de son revenu depuis 20 ans.\n\nOn peut raisonnablement supposer qu'il en consomme toujours environ 90 % : c'est cette stabilité qui rend la propension à consommer utilisable dans un modèle.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c7-epargne-menages.jpg",
    "caption": "Épargne des ménages en % du revenu disponible, 1995-2019",
    "note": "Allemagne, France, Japon, Italie, Royaume-Uni : le taux d'épargne 1 − C/(Y−T) est à peu près constant dans le temps."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nDans les pays riches, la part du revenu que les ménages épargnent reste à peu près la même année après année.\n\n#### Ce que montrent les données\nOn regarde la contrepartie empirique de \\(1-\\dfrac{C}{Y-T}\\) : la part du revenu disponible qui est épargnée.\n\nPour un échantillon de pays OCDE, le taux d'épargne des ménages (en % du revenu disponible, 1995-2019) est **à peu près constant** dans le temps (≈ constante).\n\nC'est cohérent avec une propension à consommer stable.",
  "short": "Dans les pays riches, la part du revenu que les ménages épargnent reste à peu près la même année après année.",
  "graph": null
 },
 {
  "id": "7.1.4",
  "title": "L'investissement agrégé",
  "type": "point",
  "formulas": [
   {
    "title": "Fonction d'investissement",
    "tex": "I=I\\big(\\underset{(+)}{Y^d},\\;\\underset{(-)}{r_{LT}}\\big)\\qquad(I'_{Y}>0,\\;I'_{r}<0)",
    "intuition": "Les entreprises investissent plus quand elles vendent plus, et moins quand l'argent est cher (taux d'intérêt réel élevé).",
    "read": "« L'investissement augmente avec la demande et baisse avec le taux réel de long terme. »",
    "vars": [
     [
      "I'_Y",
      "sensibilité de l'investissement aux ventes"
     ],
     [
      "I'_r",
      "sensibilité de l'investissement au taux réel (négative)"
     ]
    ],
    "effects": [
     "↑ Y^d ⇒ ↑ I (besoin de capacité).",
     "↑ r_LT ⇒ ↓ I (emprunter coûte plus cher / coût d'opportunité)."
    ],
    "example": "Si r_LT passe de 2 % à 4 %, une entreprise qui planifiait 100 d'investissement peut descendre à 80 (I' < 0)."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "- Un boulanger voit ses ventes augmenter : il achète un deuxième four (effet ventes).\n- Mais si le taux d'intérêt de son prêt double, il peut reporter l'achat (effet du coût du crédit).",
  "graphs": [
   "is_curve"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLes entreprises investissent plus quand elles vendent plus, et moins quand l'argent coûte cher.\n\n#### Qu'est-ce que l'investissement ?\n**L'investissement** est le flux de formation de **capital productif** (par les entreprises : machines, usines) et de **logement** (pour les ménages). C'est aussi un choix qui regarde loin dans le futur.\n\n#### Les deux hypothèses\n- **(H4)** \\(I\\) dépend **positivement des ventes courantes ou attendues** : quand on vend plus, on a besoin de plus de capacité de production.\n- **(H5)** \\(I(\\cdot)\\) dépend **négativement du taux d'intérêt réel de long terme**. Deux exemples pour comprendre :\n  1. **Exemple 1 :** une firme emprunte pour acheter une machine. Le coût de son emprunt grandit avec le taux \\(r_{LT}\\).\n  2. **Exemple 2 :** une firme achète une machine avec son propre argent (ses fonds propres). Elle renonce alors à placer cet argent. Ce qu'elle perd est un **coût d'opportunité égal à \\(r_{LT}\\)**.\n\n> **Un coût d'opportunité**, c'est ce à quoi tu renonces. Si tu passes ton samedi au cinéma, tu renonces à ce que tu aurais gagné en travaillant ce jour-là.",
  "short": "Les entreprises investissent plus quand elles vendent plus, et moins quand l'argent coûte cher.",
  "graph": "is_curve"
 },
 {
  "id": "7.1.5",
  "title": "Relation IS simplifiée",
  "type": "point",
  "formulas": [
   {
    "title": "Relation IS simplifiée",
    "tex": "Y^d_t=C\\big(\\underset{(+)}{Y^d_t-T}\\big)+I\\big(\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+G",
    "intuition": "On garde l'essentiel : la consommation dépend du revenu disponible, l'investissement dépend du taux d'intérêt réel.",
    "read": "« La demande égale la consommation (qui dépend du revenu disponible), plus l'investissement (qui dépend du taux réel), plus G. »",
    "vars": [
     [
      "C(Y^d-T)",
      "consommation (dépend du revenu)"
     ],
     [
      "I(r_{LT})",
      "investissement (dépend du taux réel)"
     ]
    ],
    "effects": [
     "↑ G ⇒ ↑ Y^d ; ↑ T ⇒ ↓ Y^d ; ↑ r_LT ⇒ ↓ I ⇒ ↓ Y^d.",
     "Sur le graphique (i, Y), IS est décroissante : un taux plus bas ⇒ plus d'investissement ⇒ plus de demande."
    ],
    "example": "Avec C' = 0,8 : si r_LT baisse et que I augmente de 10, Y augmente de 10/(1−0,8) = 10/0,2 = 50."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "- Le revenu agit sur la demande surtout par la consommation : les ménages dépensent ce qu'ils gagnent.\n- Le taux d'intérêt agit surtout sur l'investissement : les entreprises comparent le rendement de leur projet au coût de l'argent.",
  "graphs": [
   "is_curve"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nPour simplifier : le revenu agit surtout sur la consommation, et le taux d'intérêt surtout sur l'investissement.\n\n#### Ce que disent les données\n- L'« élasticité » \\(C'_r\\) (la réaction de la consommation au taux) est **petite en valeur absolue** par rapport à \\(I'_r\\) (celle de l'investissement).\n  - ⇒ **\\(r_{LT}\\) influence la demande principalement à travers l'investissement**.\n- De même, \\(I'_Y\\ll C'_Y\\) (beaucoup plus petit).\n  - **Le revenu agrégé influence principalement la demande à travers la consommation.** La consommation est plus sensible au revenu que l'investissement.\n\n#### La simplification\nPour simplifier les calculs, on **omettra souvent les dépendances \\(C'_r\\) et \\(I'_Y\\)** dans nos équations théoriques.\n\n→ C'est le **modèle IS-LM dit « simplifié »**.",
  "short": "Pour simplifier : le revenu agit surtout sur la consommation, et le taux d'intérêt surtout sur l'investissement.",
  "graph": "is_curve"
 },
 {
  "id": "7.1.6",
  "title": "La relation LM",
  "type": "point",
  "formulas": [
   {
    "title": "Théorie quantitative de la monnaie",
    "tex": "M_t\\cdot V_t=P_t\\cdot TR_t",
    "intuition": "La monnaie en circulation multipliée par le nombre de fois qu'un franc change de main est égale à la valeur des transactions.",
    "read": "« La masse monétaire fois sa vitesse de circulation égale le niveau des prix fois le nombre de transactions. »",
    "vars": [
     [
      "M_t",
      "masse monétaire"
     ],
     [
      "V_t",
      "vitesse de circulation de la monnaie"
     ],
     [
      "P_t",
      "niveau des prix"
     ],
     [
      "TR_t",
      "nombre de transactions"
     ]
    ],
    "effects": [
     "↑ M_t (à V et TR donnés) ⇒ ↑ P_t (plus de monnaie pour le même nombre d'échanges).",
     "↑ V_t ⇒ ↑ P_t·TR_t (la même monnaie circule plus vite)."
    ],
    "example": "M = 100 francs, V = 5, TR = 50 transactions ⇒ M·V = 500, donc P = 500/50 = 10."
   },
   {
    "title": "Vitesse de circulation et taux d'intérêt",
    "tex": "V_t=V(\\underset{(+)}{i_t})\\qquad\\text{et}\\qquad r_t-(-\\pi_t)=i_t",
    "intuition": "Quand les taux d'intérêt montent, garder de l'argent liquide coûte plus cher : on le place en titres, donc la même monnaie circule plus vite.",
    "read": "« La vitesse de circulation augmente avec le taux nominal ; le coût d'opportunité de la monnaie est égal à i. »",
    "vars": [
     [
      "V(i_t)",
      "vitesse de circulation (croissante en i)"
     ],
     [
      "i_t",
      "taux nominal de court terme = coût d'opportunité de la monnaie"
     ]
    ],
    "effects": [
     "↑ i_t ⇒ ↑ V ⇒ moins de monnaie demandée pour une même valeur de transactions."
    ],
    "example": "i = 4 % : garder 1 000 francs en liquide coûte 0,04 × 1 000 = 40 francs d'intérêts perdus par an."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "La banque te paie 5 % sur ton épargne. Garder 1 000 francs dans ton tiroir te « coûte » donc 50 francs par an.\n\nTu vas garder moins d'argent liquide et mettre le reste sur un compte.",
  "graphs": [
   "lm_curve"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLM décrit le marché de la monnaie : combien de monnaie les gens veulent garder, selon leurs achats et le taux d'intérêt.\n\n#### La théorie quantitative de la monnaie\n**Théorie quantitative de la monnaie. Circulation des liquidités :**\n\\[M_t\\cdot V_t=P_t\\cdot TR_t\\]\n\n- \\(M\\) : la masse monétaire (le nombre de francs disponibles dans l'économie) ;\n- \\(P\\) : l'indice des prix (le prix moyen d'une transaction) ;\n- \\(TR\\) : le nombre de transactions ;\n- \\(V\\) : la **vitesse de circulation de la monnaie**. C'est la vitesse à laquelle une unité monétaire circule dans l'économie : plus elle est grande, plus le même franc est utilisé un grand nombre de fois.\n\n> **Imagine un seul billet de 10 francs dans un village.** S'il passe de main en main 5 fois dans la journée, il a servi à 50 francs d'achats. La vitesse de circulation, c'est ce « 5 ».\n\n#### Garder de la monnaie ou acheter des titres ?\n**Arbitrage Loan – Money :** la vitesse de circulation dépend d'un choix des ménages : comment partager leur épargne entre **liquidité (monnaie)** et **titres financiers** (obligations, actions…).\n\n↑\\(i_t\\) → on achète des titres avec une partie de notre liquidité. Cette monnaie est donc remise en circulation.\n\n#### L'hypothèse H6 et ses justifications\n- **(H6)** **Hypothèse comportementale 6 :** la vitesse de circulation dépend **positivement du taux d'intérêt nominal de court terme** : \\(V(i_t)\\) (+).\n  - **Taux de rendement (réel) des titres :** \\(r_t=i_t-\\pi_t\\) [relation de Fisher].\n  - **Taux de rendement (réel) de la monnaie** = l'opposé de l'inflation : \\(-\\pi_t\\). Détenir de la monnaie rapporte un rendement négatif (les prix montent), sauf en cas de déflation.\n  - **Coût d'opportunité de la monnaie :** \\(r_t-(-\\pi_t)=i_t\\). C'est ce qu'on « perd » en ne plaçant pas son argent quand \\(i\\) est élevé.\n- \\(TR_t\\) peut être **approximé par \\(Y_t\\)** (on ignore les stocks et les ventes d'occasion).",
  "short": "LM décrit le marché de la monnaie : combien de monnaie les gens veulent garder, selon leurs achats et le taux d'intérêt.",
  "graph": "lm_curve"
 },
 {
  "id": "7.1.7",
  "title": "La relation LM",
  "type": "point",
  "formulas": [
   {
    "title": "Relation LM (équilibre monétaire)",
    "tex": "\\frac{M_t}{P_t}=L\\big(\\underset{(+)}{Y^d_t},\\;\\underset{(-)}{i_t}\\big)\\qquad\\text{avec}\\qquad M_t=P_tY^d_t\\cdot\\frac{1}{V(i_t)}",
    "intuition": "La monnaie réelle offerte (M/P) doit être égale à la monnaie réelle que les agents veulent détenir. Plus on achète, plus on veut de monnaie ; plus l'intérêt est haut, moins on veut en garder.",
    "read": "« La monnaie réelle M sur P égale la demande de monnaie L, qui augmente avec Y et baisse avec i. »",
    "vars": [
     [
      "M_t/P_t",
      "offre réelle de monnaie"
     ],
     [
      "L(Y,i)",
      "demande réelle de monnaie"
     ],
     [
      "L'_Y>0",
      "demande de monnaie pour les transactions"
     ],
     [
      "L'_i<0",
      "coût d'opportunité de la monnaie"
     ]
    ],
    "effects": [
     "↑ M/P (à Y donné) ⇒ ↓ i (il y a trop de monnaie, il faut baisser le taux pour la faire « garder »).",
     "↑ Y (à M/P donné) ⇒ ↑ i (il faut un taux plus haut pour que les gens gardent moins de monnaie).",
     "Sur le graphique (Y, i) : LM croissante si M est la cible ; horizontale si i* est la cible."
    ],
    "example": "Si M/P = 100 et que les ménages demandent L = 0,5 Y − 10 i (en unités fictives) : avec Y = 400 et i = 10, L = 200 − 100 = 100 ✓ équilibre."
   },
   {
    "title": "Dérivées de la demande de monnaie",
    "tex": "L'_Y\\equiv\\frac{\\partial L}{\\partial Y}>0\\qquad\\qquad L'_i\\equiv\\frac{\\partial L}{\\partial i}<0",
    "intuition": "Si l'activité augmente, on veut plus de monnaie ; si le taux monte, on veut moins de monnaie.",
    "read": "« La demande de monnaie augmente avec Y et diminue avec i. »",
    "vars": [
     [
      "L'_Y",
      "effet du revenu sur la demande de monnaie"
     ],
     [
      "L'_i",
      "effet du taux sur la demande de monnaie"
     ]
    ],
    "effects": [
     "↑ |L'_i| ⇒ LM plus plate ; ↑ L'_Y ⇒ LM plus pentue."
    ],
    "example": "L'_Y = 0,5 et L'_i = −10 : si Y augmente de 40, i doit augmenter de 2 pour que M/P reste identique (0,5·40 − 10·2 = 0)."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "- Un jour de grand marché (Y élevé), tu as besoin de plus de liquide dans ton porte-monnaie.\n- Si ton compte épargne devient très rémunérateur (i élevé), tu en gardes le moins possible.",
  "graphs": [
   "lm_curve"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nÀ l'équilibre, la monnaie que la banque centrale met en circulation (en termes réels) égale la monnaie que les gens veulent détenir.\n\n#### L'équilibre du marché monétaire\n**Équilibre du marché monétaire.** On part de la circulation des liquidités, avec \\(TR_t\\approx Y^D_t\\) :\n\\[M_t\\cdot V(i_t)=P_t\\cdot TR_t\\;\\Rightarrow\\;M_t=P_tY^d_t\\cdot\\dfrac{1}{V(i_t)}\\]\n\n#### En termes réels\n**L'usage est de la réécrire en termes réels** (en divisant par les prix) et de la lire ainsi : **offre réelle de monnaie = demande réelle de monnaie** :\n\\[\\dfrac{M_t}{P_t}=L(Y^d_t,i_t)\\]\n\n- \\(L\\) est croissante en \\(Y\\) (+) et décroissante en \\(i\\) (−).\n- \\(i\\) : le taux d'intérêt nominal de court terme ; \\(Y\\) : la demande agrégée ; \\(M\\) : l'offre de monnaie nominale ; \\(P\\) : le niveau général des prix.\n\n#### Pourquoi ces signes ?\n- \\(L'_Y\\equiv\\frac{\\partial L}{\\partial Y}>0\\) : **détention de monnaie pour des motifs de transactions**. Plus on achète, plus on a besoin de monnaie.\n- \\(L'_i\\equiv\\frac{\\partial L}{\\partial i}<0\\) : **coût d'opportunité de détention de la monnaie**. Plus le taux est haut, plus garder de la monnaie « coûte ».",
  "short": "À l'équilibre, la monnaie que la banque centrale met en circulation (en termes réels) égale la monnaie que les gens veulent détenir.",
  "graph": "lm_curve"
 },
 {
  "id": "7.2",
  "title": "Macroéconomie financière",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nPour comprendre la demande, il faut comprendre les marchés financiers : c'est par eux que les décisions de la banque centrale arrivent jusqu'aux entreprises et aux ménages.",
  "short": "Pour comprendre la demande, il faut comprendre les marchés financiers :",
  "graph": null
 },
 {
  "id": "7.2.1",
  "title": "Les marchés financiers",
  "type": "point",
  "formulas": [
   {
    "title": "Rendement et taux d'intérêt",
    "tex": "\\mathcal{R}_t=1+i_t\\qquad\\text{(ex. : }i_t=4\\%\\Rightarrow\\mathcal{R}_t=1{,}04\\text{)}",
    "intuition": "Le rendement brut d'un placement est 1 plus le taux d'intérêt : 1 franc placé devient 1,04 franc.",
    "read": "« Le rendement brut égale 1 plus le taux d'intérêt. »",
    "vars": [
     [
      "\\mathcal R_t",
      "rendement brut (nominal)"
     ],
     [
      "i_t",
      "taux d'intérêt nominal"
     ]
    ],
    "effects": [
     "↑ i_t ⇒ ↑ R_t."
    ],
    "example": "i = 4 % : 1 000 francs deviennent 1 000 × 1,04 = 1 040 francs."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Trois façons de placer son argent, avec des risques différents :\n- acheter une action, c'est acheter une petite part d'entreprise ;\n- acheter une obligation, c'est prêter de l'argent à l'État ou à une entreprise ;\n- avoir de la monnaie, c'est garder du liquide.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLes marchés financiers servent à financer des projets et à partager les risques ; on y échange des actions, des obligations et de la monnaie.\n\n#### Pourquoi on en parle\nLe fonctionnement des marchés financiers est essentiel pour comprendre la DA. En particulier, pour comprendre **la courbe des taux** : la relation entre\n- le taux d'intérêt nominal de court terme \\(i_t\\), que la banque centrale manipule sur le marché interbancaire ;\n- et les taux d'intérêt nominaux de long terme \\(i_{LT}\\), qui comptent pour la « sphère réelle » de l'économie (les entreprises et les ménages).\n\n#### Trois catégories d'actifs, deux fonctions\nIl existe une multitude de produits financiers. On les classe en **3 catégories** : actions, obligations, produits monétaires.\n\nIls remplissent **2 fonctions** :\n1. **Financement de projets** pour investir ou consommer. C'est un échange dans le temps : l'un prête aujourd'hui, l'autre rembourse demain.\n2. **Partage et diversification du risque** (ne pas mettre tous ses œufs dans le même panier).\n\n#### Où et à quel prix ?\n- Ces actifs s'échangent sur des **marchés primaires** (quand l'actif naît) ou **secondaires** (quand on le revend).\n- Leur prix permet de calculer le **rendement (nominal) de l'actif \\(\\mathcal R_t\\)**.\n- Sa valeur exacte est souvent inconnue au moment de l'achat : c'est une variable aléatoire, plus ou moins volatile (qui bouge beaucoup ou peu).\n- Exemple : \\(i_t=4\\%\\Rightarrow\\mathcal R_t=1{,}04\\).\n- [Point de vocabulaire : le taux de rendement, parfois appelé taux d'intérêt pour les obligations, correspond à \\(\\mathcal R_{t}-1\\).]",
  "short": "Les marchés financiers servent à financer des projets et à partager les risques ; on y échange des actions, des obligations et de la monnaie.",
  "graph": null
 },
 {
  "id": "7.2.2",
  "title": "Classes d'actifs et rendements",
  "type": "point",
  "formulas": [
   {
    "title": "Rendement d'une action",
    "tex": "\\mathcal{R}(Action,t)=\\frac{dividende_{t+1}+prix_{t+1}}{prix_t}\\qquad prix_t=\\sum_{s=0}^{\\infty}\\frac{dividendes_{t+s}}{\\prod_{s=0}^{\\infty}\\mathcal{R}_{t+s}}",
    "intuition": "Une action rapporte un dividende et peut être revendue plus cher (ou moins cher). Son prix aujourd'hui est la somme de tous les dividendes futurs, actualisés.",
    "read": "« Le rendement d'une action égale (dividende plus prix de revente) divisé par le prix d'achat ; son prix est la somme des dividendes futurs actualisés. »",
    "vars": [
     [
      "dividende_{t+1}",
      "dividende versé"
     ],
     [
      "prix_{t+1}",
      "prix de revente anticipé"
     ],
     [
      "prix_t",
      "prix d'achat"
     ]
    ],
    "effects": [
     "↑ dividende ou ↑ prix_{t+1} ⇒ ↑ rendement.",
     "↑ prix_t (à gains futurs donnés) ⇒ ↓ rendement."
    ],
    "example": "prix_t = 100, dividende = 3, prix_{t+1} = 105 ⇒ R = (3 + 105)/100 = 108/100 = 1,08 (+8 %)."
   },
   {
    "title": "Rendement d'une obligation",
    "tex": "\\mathcal{R}(Obligataire,t)=\\frac{coupon_{t+1}+prix_{t+1}}{prix_t}",
    "intuition": "Une obligation rapporte des coupons et sa valeur de revente peut monter ou baisser.",
    "read": "« Le rendement d'une obligation égale (coupon plus prix de demain) divisé par le prix d'aujourd'hui. »",
    "vars": [
     [
      "coupon_{t+1}",
      "versement intérimaire"
     ],
     [
      "prix_{t+1}",
      "prix de l'obligation l'an prochain"
     ]
    ],
    "effects": [
     "↑ prix_{t+1} ⇒ R_t > 1 (gain) ; ↓ prix_{t+1} ⇒ R_t plus faible.",
     "↑ prix_t (aujourd'hui) ⇒ ↓ R_t."
    ],
    "example": "prix_t = 100, coupon = 2, prix_{t+1} = 100 ⇒ R = 102/100 = 1,02. Si prix_{t+1} = 98 ⇒ R = 100/100 = 1,00."
   },
   {
    "title": "Rendement des produits monétaires",
    "tex": "\\mathcal{R}(Monétaire,t)\\approx1",
    "intuition": "La monnaie ne rapporte (presque) rien en intérêts, mais on peut la dépenser tout de suite.",
    "read": "« Le rendement de la monnaie vaut environ 1 : elle ne rapporte presque rien. »",
    "vars": [
     [
      "R(Monétaire,t)",
      "rendement nominal de la monnaie"
     ]
    ],
    "effects": [
     "Rendement réel de la monnaie = −π_t : l'inflation « mange » la valeur de la monnaie."
    ],
    "example": "Avec une inflation de 3 % : on perd 3 % de pouvoir d'achat en gardant des billets."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "- Tu achètes une action à 100 francs, tu reçois 3 francs de dividende et tu la revends 105 : tu gagnes 8 %.\n- Tu gardes 100 francs sous ton matelas : tu ne gagnes rien (et tu perds si les prix montent).",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nChaque type d'actif rapporte de façon différente : dividendes pour les actions, coupons pour les obligations, presque rien pour la monnaie (mais elle est très pratique).\n\n**Les rendements nominaux.** (Pour obtenir le rendement réel, on retranche l'inflation : voir la relation de Fisher.)\n\n#### 1. Les actions\n**Actions : droit de propriété** (on possède un petit morceau de l'entreprise).\n- Le risque porte sur les dividendes versés et sur le prix futur (c'est le rendement du capital).\n\\[\\mathcal R(Action,t)=\\dfrac{dividende_{t+1}+prix_{t+1}}{prix_t}\\]\n- \\(prix_{t+1}\\) est une « anticipation » : le prix auquel je pourrais revendre. C'est l'équivalent du taux d'intérêt.\n- Une action dure toujours (durée de vie infinie), sauf en cas de faillite.\n- Son prix repose sur des anticipations : c'est la somme de tous les dividendes futurs, actualisés.\n\\[prix_t=\\sum_{s=0}^{\\infty}\\dfrac{dividendes_{t+s}}{\\prod_{s=0}^{\\infty}\\mathcal R_{t+s}}\\]\n\n#### 2. Les obligations\n**Obligataire :** des contrats de dette émis par des États ou des entreprises. Ils prévoient un **remboursement à maturité** (à la date de fin) et des **coupons** (des versements intermédiaires).\n\\[\\mathcal R(Obligataire,t)=\\dfrac{coupon_{t+1}+prix_{t+1}}{prix_t}\\]\n- Si \\(prix_{t+1}\\) augmente, \\(\\mathcal R_t>1\\), et vice versa.\n- Deux grandes différences entre obligations :\n  1. la **maturité** : de « jour le jour » jusqu'à des prêts de 30 ans ;\n  2. le **risque de défaut** : la probabilité que l'émetteur ne puisse pas rembourser les intérêts ou le capital à l'échéance. Il dépend de l'émetteur (AAA, très sûr, contre junk bonds, très risqués, etc.).\n\n#### 3. Les produits monétaires\n**Produits monétaires :** ils ne rapportent pas (ou peu) en nominal, mais ils sont **très liquides** : faciles à échanger et peu risqués.\n\\[\\mathcal R(Monétaire,t)\\approx1\\]",
  "short": "Chaque type d'actif rapporte de façon différente :",
  "graph": null
 },
 {
  "id": "7.2.3",
  "title": "Arbitrage et marchés « efficients »",
  "type": "point",
  "formulas": [
   {
    "title": "Attractivité d'un actif",
    "tex": "\\mathcal{A}_t(Actif)\\approx\\mathbb{E}[\\mathcal{R}_t]-\\Big(\\gamma\\times Var[\\mathcal{R}_t]+\\beta\\times Cov[\\mathcal{R}_t,Y_t]\\Big)",
    "intuition": "Un actif est d'autant plus attractif qu'il rapporte beaucoup en moyenne, qu'il est peu risqué (variance faible) et qu'il protège contre les mauvaises périodes (covariance négative avec le revenu).",
    "read": "« L'attractivité égale le rendement espéré moins la prime de risque (γ fois la variance plus β fois la covariance). »",
    "vars": [
     [
      "\\mathbb E[\\mathcal R_t]",
      "rendement espéré"
     ],
     [
      "\\gamma",
      "aversion au risque"
     ],
     [
      "Var[\\mathcal R_t]",
      "variance du rendement (volatilité)"
     ],
     [
      "\\beta",
      "sensibilité au hedge"
     ],
     [
      "Cov[\\mathcal R_t,Y_t]",
      "covariance entre rendement et revenu agrégé"
     ]
    ],
    "effects": [
     "↑ E[R] ⇒ ↑ attractivité.",
     "↑ γ (plus d'aversion au risque) ou ↑ Var[R] ⇒ ↓ attractivité.",
     "↓ Cov[R,Y] (actif « hedge ») ⇒ ↑ attractivité (si β > 0)."
    ],
    "example": "E[R] = 1,06, γ = 0,5, Var = 0,02, β = 0,1, Cov = 0,05. Prime : 0,5 × 0,02 + 0,1 × 0,05 = 0,01 + 0,005. Donc A ≈ 1,06 − (0,01 + 0,005) = 1,045."
   },
   {
    "title": "Arbitrage : rendement espéré = taux sans risque + prime de risque",
    "tex": "\\mathbb{E}[\\mathcal{R}_t(Actif)]\\overset{arbitrage}{\\approx}1+i_t+PrimeRisk_t\\qquad PrimeRisk_t=\\gamma\\times Var[\\mathcal{R}_t]+\\beta\\times Cov[\\mathcal{R}_t,Y_t]",
    "intuition": "Sur des marchés efficients, tout actif rapporte le taux sans risque plus une prime qui compense son risque. Si ce n'était pas le cas, des investisseurs achèteraient ou vendraient jusqu'à ce que ça le soit.",
    "read": "« Le rendement espéré d'un actif égale 1 plus le taux sans risque plus sa prime de risque. »",
    "vars": [
     [
      "i_t",
      "taux sans risque de court terme (taux interbancaire)"
     ],
     [
      "PrimeRisk_t",
      "prime de risque"
     ]
    ],
    "effects": [
     "↑ i_t ⇒ ↑ rendement attendu de tous les actifs (ancrage).",
     "↑ prime de risque (plus de variance ou de covariance) ⇒ ↑ rendement exigé.",
     "Spread junk/AAA (γ = β = 0) : E[R(junk)] ≈ E[R(AAA)] + P(défaut)."
    ],
    "example": "i = 2 %, prime de risque = 3 % ⇒ rendement espéré ≈ 5 %. Pour une obligation junk avec 4 % de probabilité de défaut : elle doit rapporter ≈ 4 points de plus qu'une AAA."
   }
  ],
  "steps": [],
  "warning": "L'ancrage de tous les rendements sur le taux sans risque est une simplification.\n\nDans les données, la relation entre marchés d'actions et marché monétaire est plus complexe.",
  "example": "Deux boulangeries vendent le même pain, mais la première est moins chère.\n\nTout le monde va à la première, qui monte alors ses prix, jusqu'à ce que les deux soient équivalentes.\n\nSur les marchés financiers, ce « va-et-vient » est instantané.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nSur des marchés rapides et bien informés, tous les placements finissent par rapporter « la même chose » une fois qu'on tient compte de leur risque.\n\n#### L'attractivité d'un actif\n**« L'attractivité »** d'un actif au moment où on l'achète ou le vend (élevée : je veux acheter ; faible : je veux vendre) **dépend de son rendement espéré net** de la prime de risque. Deux choses comptent :\n- son **rendement espéré** \\(\\mathbb E[\\mathcal R_t]\\) (inconnu, car on ne connaît pas le prix futur ; c'est une espérance mathématique, une moyenne attendue) ;\n- moins sa **prime de risque**.\n\\[\\mathcal A_t(Actif)\\approx\\mathbb E[\\mathcal R_t]-\\big(\\gamma\\times Var[\\mathcal R_t]+\\beta\\times Cov[\\mathcal R_t,Y_t]\\big)\\]\n\n#### Les deux morceaux de la prime de risque\nAu niveau macroéconomique, la **prime de risque a 2 principales composantes** :\n\n1. **Volatilité de l'actif :** \\(Var[\\mathcal R_t]\\) est la variance du rendement (à quel point il bouge).\n   - \\(\\gamma\\) mesure le **degré d'aversion au risque** des opérateurs financiers.\n   - Les « gros » opérateurs sont souvent « risque-neutres » (\\(\\gamma\\approx0\\)).\n   - Plus les investisseurs détestent le risque, plus \\(\\gamma\\) est élevé.\n2. **Exposition aux fluctuations macroéconomiques :** \\(Cov(\\mathcal R_t,Y_t)\\) est la covariance entre le rendement de l'actif et le revenu agrégé (est-ce que l'actif gagne quand l'économie va bien, ou quand elle va mal ?).\n   - **« Hedge » si négatif** : l'actif protège contre le risque macro.\n   - **« Leverage » si positif.**\n   - **Hedge** (couverture) : une technique pour **limiter le risque** de variations de prix défavorables. Le but n'est pas de gagner, mais de **réduire les pertes**. Avoir un hedge nous protège des fluctuations : c'est ce que recherchent la plupart des investisseurs.\n   - **Leverage** : utiliser de la dette pour augmenter les gains possibles d'un investissement.\n\n> **Un hedge, c'est comme un parapluie.** Il ne te rapporte rien les jours de soleil, mais il te protège quand il pleut (quand l'économie va mal).\n\n#### L'hypothèse des marchés efficients\n**Hypothèse des « marchés efficients » :** un grand volume de transactions et des opérateurs sophistiqués.\n- Tout écart d'attractivité entre deux actifs est **immédiatement exploité** (exemple : l'« algorithmic trading », le trading par ordinateur).\n- **Conséquence : à l'équilibre de marché, il n'y a plus de possibilités d'arbitrage, et le rendement espéré (net de la prime de risque) est égalisé à travers les actifs.**\n\n#### Pourquoi ? Le mécanisme pas à pas\n1. Si \\(\\mathcal A(Actif1)<\\mathcal A(Actif2)\\) ⇒ **ventes** de l'actif 1 et **achats** de l'actif 2.\n2. ⇒ Prix(Actif1) ↓ et Prix(Actif2) ↑.\n3. ⇒ \\(\\mathbb E[\\mathcal R(Actif1)]\\uparrow\\) et \\(\\mathbb E[\\mathcal R(Actif2)]\\downarrow\\) (acheter moins cher rapporte plus).\n4. Ça continue **jusqu'à égalisation des « attractivités ».**\n\n#### Un exemple : le spread sur la dette des États\n**Exemple : spread de taux sur la dette souveraine** (en supposant \\(\\gamma=\\beta=0\\)) :\n\\[\\mathbb E[\\mathcal R(junk)]\\approx\\mathbb E[\\mathcal R(AAA)]+\\mathbb P(\\text{« défaut »})\\]\n\n(Pour bien comprendre : c'est le rendement **promis** par l'obligation risquée qui est plus élevé. En **moyenne**, une fois les défauts retirés, un investisseur neutre au risque gagne la même chose avec les deux.)\nUne dette risquée doit rapporter plus, de la probabilité de ne pas être remboursé.\n\n**NB :** \\(\\beta\\) mesure la sensibilité des investisseurs au hedge. Si \\(\\beta>0\\) → on souhaite avoir un hedge.\n\n#### La grande simplification du cours\n**Synthèse et « réduction de la complexité » :** dans OA/DA, on considère **un seul taux d'intérêt nominal \\(i_t\\)**.\n- C'est le **taux interbancaire**, sans risque de défaut (AAA), à court terme (1 semaine, 2 semaines, etc. ; exemples : Euribor, SARON).\n- **Grâce aux marchés efficients, les rendements de tous les autres actifs s'en déduisent, en ajoutant leur prime de risque :**\n\\[\\mathbb E[\\mathcal R_t(Actif)]\\overset{arbitrage}{\\approx}1+i_t+PrimeRisk_t\\]\navec \\(PrimeRisk_t=\\gamma\\times Var[\\mathcal R_t]+\\beta\\times Cov[\\mathcal R_t,Y_t]\\).\n- Cet **ancrage du prix des actifs sur le taux sans risque de court terme est une simplification** : dans les données, le lien entre marchés d'actions et marché monétaire est complexe.\n\nEn résumé : dans ce « modèle » où l'on regarde la DA et l'OA, on part d'un seul taux principal \\(i_t\\) (court terme, sans risque). On trouve les autres taux en y ajoutant une prime de risque. On utilise cette prime pour les taux à LT, car prêter à LT est plus risqué qu'à CT : l'environnement économique peut changer, et on n'est plus forcément dans un cas sans risque AAA.",
  "short": "Sur des marchés rapides et bien informés, tous les placements finissent par rapporter « la même chose » une fois qu'on tient compte de leur risque.",
  "graph": null
 },
 {
  "id": "7.2.4",
  "title": "La courbe des taux",
  "type": "point",
  "formulas": [
   {
    "title": "Courbe des taux",
    "tex": "i_{t+m}=i_t+\\Delta(\\text{maturité}=m)\\qquad\\Delta(m)\\equiv\\gamma\\times Var[\\mathcal{R}]+\\beta\\times Cov[\\mathcal{R},Y]",
    "intuition": "Le taux d'un prêt à m années est le taux de court terme plus un supplément (prime) qui dépend de la durée et du risque macro.",
    "read": "« Le taux à maturité m égale le taux de court terme plus une prime Δ(m), qui dépend du risque. »",
    "vars": [
     [
      "i_{t+m}",
      "taux à maturité m"
     ],
     [
      "i_t",
      "taux de court terme (contrôlé par la banque centrale)"
     ],
     [
      "\\Delta(m)",
      "prime de maturité (spread)"
     ]
    ],
    "effects": [
     "↑ i_t ⇒ ↑ tous les taux (translation de la courbe).",
     "↑ Δ(m) (économie en croissance, Cov ↑) ⇒ courbe plus pentue.",
     "↓ Cov[R,Y] (récession anticipée) ⇒ ↓ Δ ⇒ courbe aplatie, voire inversée."
    ],
    "example": "i_t = 2 % ; Δ(1 an) = 0,3 %, Δ(5 ans) = 0,9 %, Δ(10 ans) = 1,2 % ⇒ taux à 1 an = 2,3 %, à 5 ans = 2,9 %, à 10 ans = 3,2 %."
   },
   {
    "title": "Taux de long terme dans le modèle",
    "tex": "i_{LT}=i_t+\\Delta",
    "intuition": "Dans la suite du cours, on simplifie : le taux de long terme est égal au taux directeur plus une prime constante Δ.",
    "read": "« Le taux de long terme égale le taux directeur plus Δ. »",
    "vars": [
     [
      "i_{LT}",
      "taux nominal de long terme"
     ],
     [
      "\\Delta",
      "prime de risque / maturité"
     ]
    ],
    "effects": [
     "↓ i_t (baisse du taux directeur) ⇒ ↓ i_LT (si Δ inchangé) ⇒ ↑ investissement.",
     "↑ Δ (aversion au risque, crise) ⇒ ↑ i_LT ⇒ ↓ investissement."
    ],
    "example": "i_t = 1 %, Δ = 1,5 % ⇒ i_LT = 1 % + 1,5 % = 2,5 %."
   }
  ],
  "steps": [],
  "warning": "Une courbe des taux qui s'inverse est un signal d'alerte.\n\nLes marchés anticipent une récession avant qu'elle ne se voie dans l'économie réelle.",
  "example": "Un prêt à 30 ans est plus risqué qu'un prêt à 1 semaine : il rapporte donc plus.\n\nMais quand tout le monde craint une crise, les épargnants se précipitent sur les obligations longues pour « sécuriser » un rendement.\n1. Leur prix monte.\n2. Leur rendement baisse.\n3. La courbe se creuse ou s'inverse.",
  "graphs": [
   "yield_curve"
  ],
  "figs": [
   {
    "src": "img/c7-courbe-taux-normale.jpg",
    "caption": "Courbe des taux : régime normal",
    "note": "Elle est croissante : i_LT augmente avec la maturité (1, 2, 5, 10 ans) à partir de i_t."
   },
   {
    "src": "img/c7-courbe-taux-retournement.jpg",
    "caption": "Courbe des taux : retournement",
    "note": "Quand une récession est anticipée, le spread baisse sur les maturités concernées.\n\nLa courbe peut devenir localement décroissante (inversion)."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLa **courbe des taux** montre combien rapporte un prêt selon sa durée ; d'habitude elle monte, mais quand une crise approche, elle s'aplatit ou s'inverse.\n\n#### Le régime normal\n**Régime normal.** Prenons des obligations de long terme, de **maturité \\(m\\)** (leur durée), avec un risque donné (=AAA).\n- Leur rendement moyen (\\(\\mathbb E[\\mathcal R]=1+i_{t+m}\\)) s'ancre sur le taux de court terme \\(i_t\\), selon leur maturité :\n\\[i_{t+m}=i_t+\\Delta(\\text{maturité}=m)\\]\n\n**NB :** ici le **spread de taux \\(\\Delta\\)** correspond à une **prime de maturité = prime de risque**.\n- Un spread de taux, c'est la différence entre deux taux d'intérêt ou rendements.\n- Il mesure l'écart de rendement entre un actif risqué et un actif de référence considéré comme sans risque.\n\n#### Qu'est-ce que la courbe des taux ?\n- La « **courbe des taux** » est la relation entre la maturité et \\(i_{LT}\\).\n- Sa forme s'explique par le besoin de se couvrir contre le risque macro. D'après les formules précédentes : \\(\\Delta(m)\\equiv\\gamma\\times Var[\\mathcal R]+\\beta\\times Cov[\\mathcal R,Y]=\\) prime de risque.\n\n#### En temps normal : une courbe croissante\n**Régime normal de la courbe des taux :** \\(\\Delta(\\text{maturité}=m)\\) (+), donc **la courbe des taux est croissante** (plus c'est long, plus ça rapporte).\n- Pourquoi ? Parce que **l'économie est en croissance**.\n- Intuition ? Les gens ont une **préférence pour consommer dans un futur proche**. Il faut donc mieux payer les épargnants qui prêtent pour longtemps, et d'autant plus que l'économie croît.\n- Techniquement, \\(Cov[\\mathcal R,Y]\\) augmente avec la maturité (leverage).\n\n#### Quand une crise approche\n**Retournement de conjoncture — crise et retournement :**\n- Quand les marchés **anticipent une récession** à un horizon donné, **le spread baisse** sur les maturités concernées.\n- Intuition ? On préfère **récupérer ses créances au moment de la crise** (avoir de l'argent qui rentre quand tout va mal). Ces maturités deviennent plus attractives → leur prix monte aujourd'hui → leur rendement baisse.\n- Techniquement, ↓\\(Cov[\\mathcal R,Y]\\) : la couverture contre le risque macro s'améliore.\n- En cas de **crise majeure anticipée**, on peut observer une **inversion** (totale ou partielle) : \\(\\Delta(\\cdot)\\) devient localement décroissante.\n\n!> **La courbe des taux est un indicateur avancé de la conjoncture future.** On voit arriver la crise dans la courbe des taux avant même qu'elle arrive dans le monde réel.\n\n#### Conclusion\n- **Conclusion : la prime de maturité est contra-cyclique** (elle va dans le sens inverse de l'économie) : \\(\\Delta(\\text{maturité},Y_t)\\) est (+) en maturité et (−) en \\(Y_t\\).\n- **Propriété non modélisée dans nos équations :** on pose simplement \\(i_{LT}=i_t+\\Delta\\) (on ne modélise pas comment la prime évolue).",
  "short": "La courbe des taux montre combien rapporte un prêt selon sa durée ; d'habitude elle monte, mais quand une crise approche, elle s'aplatit ou s'inverse.",
  "graph": "yield_curve"
 },
 {
  "id": "7.3",
  "title": "Interventions de la banque centrale",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nComment la banque centrale agit sur l'économie : soit en fixant un taux, soit en fixant une quantité de monnaie.",
  "short": "Comment la banque centrale agit sur l'économie :",
  "graph": null
 },
 {
  "id": "7.3.1",
  "title": "Les instruments de la politique monétaire",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "La banque centrale peut :\n- soit « annoncer le prix » (taux directeur) et laisser la quantité de monnaie s'ajuster ;\n- soit « décider de la quantité » (achats d'obligations) et laisser le taux s'ajuster.\n\nC'est comme un marchand qui fixe un prix ou qui fixe un stock.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [
   "Taux directeur : la BC contrôle i (exogène) et M est endogène → LM horizontale.",
   "Open-market : la BC contrôle M (exogène) et i est endogène → LM croissante."
  ],
  "explanation": "#### En une phrase\nLa banque centrale peut **fixer le prix** de la monnaie (le taux) ou **fixer la quantité** de monnaie ; elle ne peut pas fixer les deux à la fois.\n\n#### Le marché interbancaire\n**Marché interbancaire** = le lieu où les banques commerciales s'échangent des **liquidités** à court terme (entre elles et/ou avec la banque centrale), au **taux interbancaire d'équilibre \\(i_t\\)**.\n\nLa banque centrale (BC) a **2 principaux types d'interventions** pour y apporter ou y reprendre des liquidités.\n\n#### Instrument 1 : fixer les taux directeurs\n1. **Fixation des taux directeurs**\n   - Légalement, la BC est **market-maker** : c'est elle qui fixe les prix.\n   - Elle doit proposer un **prix d'achat (taux plancher)** et un **prix de vente (taux plafond)** de la liquidité.\n   - (NB : les banques commerciales empruntent au taux plafond sur le marché monétaire quand elles ne trouvent pas d'autres sources de liquidité. Ce taux sert de référence pour le coût maximum du financement à court terme.)\n   - **Taux plancher/plafond encadrent le taux du marché interbancaire.** Quand le taux de marché touche les bords de cette bande, les opérateurs font des transactions avec la BC.\n   - **Conceptuellement, la BC contrôle \\(i_t\\) (exogène) ; \\(M_t\\) est endogène** (elle s'ajuste toute seule).\n\n#### Instrument 2 : les opérations d'open-market\n2. **Opération d'open-market**\n   - La BC **achète (ou vend) des obligations de maturité \\(m\\)** contre une **injection (un retrait) de liquidités**.\n   - Le taux d'intérêt de maturité \\(m\\) réagit aux variations des prix des obligations. Cela se transmet à toute la courbe des taux : impact sur la sphère réelle.\n   - D'habitude, il s'agit de dette d'État peu risquée et de maturité courte (ex. AAA, 1 an).\n   - Mais le **Quantitative Easing** (une politique non conventionnelle) consiste à acheter de la dette publique **et privée**, à des horizons plus longs. C'est risqué, mais cela agit directement sur la sphère réelle.\n   - **Conceptuellement, la BC contrôle \\(M_t\\) (exogène) et \\(i_t\\) est endogène !**\n\n#### À noter\n**NB :** il y a de plus en plus de politique de taux (1) et de moins en moins de politique de masse (2). La création monétaire est en réalité encore plus complexe, car les banques commerciales créent aussi des liquidités.",
  "short": "La banque centrale peut fixer le prix de la monnaie (le taux) ou fixer la quantité de monnaie ; elle ne peut pas fixer les deux à la fois.",
  "graph": null
 },
 {
  "id": "7.3.2",
  "title": "Transmission de la politique monétaire",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Quand la banque centrale baisse son taux, c'est comme baisser le niveau d'une piscine : toute la surface (toutes les maturités) descend, mais pas forcément de la même façon.\n\nEt quand le niveau est déjà au fond (taux = 0), il faut agir sur la partie profonde (les taux longs).",
  "graphs": [
   "yield_curve"
  ],
  "figs": [
   {
    "src": "img/c7-transmission-taux.jpg",
    "caption": "Transmission d'une baisse des taux directeurs à la courbe des taux",
    "note": "Étape 1 : pression à la baisse sur les taux de court terme.\n\nÉtape 2 : arbitrage des opérateurs, baisse des taux de long terme (spread inchangé)."
   },
   {
    "src": "img/c7-bc-peut-agir.jpg",
    "caption": "Quand i_t = 0 : la BC agit sur les grandes maturités",
    "note": "Si i_t = 0, la BC ne peut plus baisser les premières maturités : elle peut agir sur les maturités plus longues."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nLa banque centrale agit sur le taux de court terme ; par arbitrage, ce changement se propage aux taux longs, qui comptent pour l'investissement et la consommation.\n\n#### Des marchés financiers à l'économie réelle\n**Des marchés financiers à la sphère réelle :**\n1. Les actions de la BC **impactent directement le marché interbancaire** → impact sur \\(i_t\\) de court terme.\n2. Les arbitrages des opérateurs financiers **transmettent la politique monétaire à l'ensemble de la courbe des taux**.\n3. **C'est l'ajustement des taux de long terme \\(i_{LT}\\) qui compte pour la sphère réelle** (I & C).\n\n#### Un exemple, étape par étape\n**Exemple d'une injection de liquidités par open-market / baisse des taux directeurs :**\n- **Étape 1 :** pression à la baisse sur les taux de court terme (CT).\n- **Étape 2 :** réaction d'arbitrage des opérateurs ; baisse des taux de long terme (LT), avec un **spread inchangé**.\n\n#### Quand le taux est déjà à zéro\n**Si \\(i_t=0\\)**, les BC ne peuvent plus baisser (on ne peut pas vraiment aller en dessous de 0).\n- La BC ne peut plus agir sur les premières années (les maturités courtes).\n- → **Il faut agir sur les grandes maturités** : c'est le rôle du Quantitative Easing.",
  "short": "La banque centrale agit sur le taux de court terme ; par arbitrage, ce changement se propage aux taux longs, qui comptent pour l'investissement et la consommation.",
  "graph": "yield_curve"
 },
 {
  "id": "7.3.3",
  "title": "Conséquences pour la relation LM – I",
  "type": "point",
  "formulas": [
   {
    "title": "LM avec cible de taux",
    "tex": "i_t=i^*\\ (\\text{exogène})\\qquad\\frac{M_t}{P_t}=L(Y^d_t,i^*)\\ (M_t\\text{ endogène})",
    "intuition": "Si la BC fixe le taux, elle fournit toute la monnaie demandée à ce taux : LM est une droite horizontale.",
    "read": "« Le taux est fixé à i étoile ; la monnaie s'ajuste pour satisfaire la demande à ce taux. »",
    "vars": [
     [
      "i^*",
      "taux directeur (cible)"
     ],
     [
      "M_t",
      "masse monétaire (endogène)"
     ]
    ],
    "effects": [
     "↑ i* ⇒ LM horizontale se déplace vers le haut.",
     "↑ Y ⇒ ↑ M (la BC fournit plus de monnaie), i inchangé."
    ],
    "example": "i* = 2 % : quel que soit Y, i = 2 %."
   },
   {
    "title": "LM avec cible de masse",
    "tex": "\\frac{M^*}{P_t}=L(Y^d_t,i_t)\\ (i_t\\text{ endogène})",
    "intuition": "Si la BC fixe la quantité de monnaie, c'est le taux d'intérêt qui s'ajuste : plus l'activité est forte, plus le taux est élevé. LM est croissante.",
    "read": "« La monnaie est fixée à M étoile ; le taux s'ajuste pour que la demande de monnaie soit égale à cette offre. »",
    "vars": [
     [
      "M^*",
      "masse monétaire (cible)"
     ],
     [
      "i_t",
      "taux d'intérêt (endogène)"
     ]
    ],
    "effects": [
     "↑ M* ⇒ LM se déplace vers le bas/droite (i baisse pour un Y donné).",
     "↑ Y ⇒ ↑ i (pente positive)."
    ],
    "example": "Même exemple que plus haut : M*/P = 100 et L = 0,5 Y − 10 i. Donc 100 = 0,5 Y − 10 i, soit i = 0,05 Y − 10."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un restaurateur peut :\n- fixer son prix et servir tous les clients qui viennent (taux directeur) ;\n- ou fixer le nombre de couverts et laisser le prix monter quand la salle est pleine (masse monétaire).",
  "graphs": [
   "is_lm"
  ],
  "figs": [
   {
    "src": "img/c7-lm-horizontale.jpg",
    "caption": "LM avec taux directeur (LM horizontale)",
    "note": "La BC fixe i* : LM est une droite horizontale dans le plan (Y, i)."
   },
   {
    "src": "img/c7-lm-croissante.jpg",
    "caption": "LM avec masse monétaire (LM croissante)",
    "note": "La BC fixe M* : i est endogène, et LM croît avec Y."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nSelon l'instrument choisi par la banque centrale, la courbe LM est **horizontale** (elle fixe le taux) ou **croissante** (elle fixe la monnaie).\n\n#### Une équation, deux instruments\n(LM) = 1 équation, mais **2 instruments possibles** pour la politique monétaire :\n\n- **Instrument n°1 = taux directeurs :** \\(i_t=i^*\\), une cible de taux exogène, choisie par la BC.\n  - \\(M_t\\) est endogène : il réagit aux mouvements du marché interbancaire.\n  - **LM est horizontale** dans le graphe IS/LM.\n- **Instrument n°2 = masse monétaire :** \\(M_t=M^*\\), une cible de masse monétaire exogène, choisie par la BC.\n  - \\(i_t\\) est endogène : il réagit aux mouvements du marché interbancaire.\n  - **LM est croissante** dans le graphe IS/LM.\n\n#### Taux ou masse ?\n**Taux ou masse ?**\n- **Régime macroéconomique « normal » :** la BC utilise la **politique de taux**, car elle **stabilise davantage la DA**.\n- **Période d'instabilité macro :** la BC peut utiliser une politique de masse monétaire.",
  "short": "Selon l'instrument choisi par la banque centrale, la courbe LM est horizontale (elle fixe le taux) ou croissante (elle fixe la monnaie).",
  "graph": "is_lm"
 },
 {
  "id": "7.4",
  "title": "Politique macroéconomique de la demande",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nOn assemble IS et LM, puis on regarde ce qui se passe quand l'État ou la banque centrale change ses réglages (dépenses, impôts, taux, monnaie).",
  "short": "On assemble IS et LM, puis on regarde ce qui se passe quand l'État ou la banque centrale change ses réglages (dépenses, impôts, taux, monnaie).",
  "graph": null
 },
 {
  "id": "7.4.1",
  "title": "Le modèle IS/LM",
  "type": "point",
  "formulas": [
   {
    "title": "Système IS/LM (avec prime Δ)",
    "tex": "\\begin{cases}Y^d_t=C\\big(Y^d_t-T,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+I\\big(Y^d_t,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+G\\\\[2mm]\\dfrac{M_t}{P_t}=L\\big(Y^d_t,\\;i_t\\big)\\end{cases}",
    "intuition": "Deux équations, deux inconnues : la demande Y et le taux i (ou la masse M). Les politiques (G, T, M* ou i*) sont les paramètres que l'État choisit.",
    "read": "« Première ligne : IS, la demande égale C + I + G. Deuxième ligne : LM, la monnaie réelle égale la demande de monnaie. »",
    "vars": [
     [
      "Y^d_t, i_t (ou M_t)",
      "variables endogènes"
     ],
     [
      "G, T, M^* ou i^*",
      "paramètres exogènes de politique"
     ],
     [
      "P_t, \\pi^a_{LT}",
      "pris comme donnés"
     ],
     [
      "\\Delta",
      "prime entre taux court et taux long"
     ]
    ],
    "effects": [
     "Chaque changement d'un paramètre de politique déplace IS ou LM et change l'équilibre (voir 7.4.2)."
    ],
    "example": "Avec cible de taux i* : le taux est fixé ; seule IS détermine Y. Avec cible de masse : Y et i se déterminent ensemble."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "- IS est la courbe « combien les gens veulent acheter pour chaque taux ».\n- LM est la courbe « combien de monnaie est disponible à chaque taux ».\n\nLeur croisement dit quel est le niveau d'activité et le taux d'intérêt de l'économie.",
  "graphs": [
   "is_lm"
  ],
  "figs": [
   {
    "src": "img/c7-is-lm-cibles.jpg",
    "caption": "IS/LM : cible de taux directeur vs cible de masse monétaire",
    "note": "À gauche : LM horizontale (i*) ; à droite : LM croissante (M*).\n\nL'équilibre est à l'intersection avec IS."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nDeux équations (IS et LM), deux inconnues (la demande \\(Y\\) et le taux \\(i\\) ou la monnaie \\(M\\)) : leur croisement donne l'équilibre.\n\n#### Les deux équations\n**Caractérisation algébrique.**\n- **Marché des biens et services (IS)** : revenu agrégé = demande agrégée.\n\\[Y^d_t=C\\big(Y^d_t-T,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+I\\big(Y^d_t,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+G\\]\n- **Sur le marché interbancaire (LM)** : offre de monnaie = demande de monnaie.\n\\[\\dfrac{M_t}{P_t}=L(Y^d_t,i_t)\\]\n\n#### Qui est donné, qui s'ajuste ?\n**Équilibre :**\n- \\(\\{G;T;(M^*\\text{ ou }i^*)\\}\\) sont des **paramètres exogènes de politique économique** : l'État et la BC les choisissent.\n- On prend le **prix \\(P_t\\)** et les **anticipations des marchés \\(\\pi^a_{LT}\\)** comme donnés. (Il faudra résoudre OA & DA pour trouver leur vraie valeur.)\n- **Demande agrégée \\(Y^d_t\\)** et **(\\(i_t\\) ou \\(M_t\\))** sont les **variables endogènes** : elles s'ajustent pour que les 2 relations soient vraies.\n  - Sur le marché des biens et services : c'est le **niveau de demande \\(Y^d_t\\)** qui s'ajuste.\n  - Sur le marché interbancaire : c'est (**\\(i_t\\) ou \\(M_t\\)**) qui s'ajuste.\n\n#### Le dessin\n**Caractérisation graphique :**\n- à gauche, **cible de taux directeur** : LM horizontale à \\(i^*\\), IS décroissante ;\n- à droite, **cible de masse monétaire** : LM croissante, IS décroissante.\n\nL'équilibre est à l'intersection (là où les courbes se croisent).",
  "short": "Deux équations (IS et LM), deux inconnues (la demande et le taux ou la monnaie ) :",
  "graph": "is_lm"
 },
 {
  "id": "7.4.2",
  "title": "Statique comparative",
  "type": "point",
  "formulas": [
   {
    "title": "Système d'équilibre implicite",
    "tex": "\\begin{cases}IS:\\;u(Y^d_t,i_t,Z)=0\\\\ LM:\\;v(Y^d_t,i_t,Z)=0\\end{cases}\\qquad Z\\in\\{G,\\,T,\\,M^*\\text{ ou }i^*\\}",
    "intuition": "L'équilibre est la solution de deux équations qui dépendent d'un paramètre de politique Z. Quand Z change, l'équilibre change.",
    "read": "« IS s'écrit u(Y, i, Z) = 0 et LM s'écrit v(Y, i, Z) = 0, où Z est un réglage de politique. »",
    "vars": [
     [
      "u(\\cdot)",
      "équation du marché des biens (IS) mise sous la forme « = 0 »"
     ],
     [
      "v(\\cdot)",
      "équation du marché monétaire (LM) mise sous la forme « = 0 »"
     ],
     [
      "Z",
      "paramètre de politique manipulé"
     ]
    ],
    "effects": [
     "Z → Z + ΔZ ⇒ nouvel équilibre (Y + ΔY, i + Δi)."
    ],
    "example": "Si Z = G : u(Y, i, G) = Y − C(Y−T) − I(i) − G = 0."
   },
   {
    "title": "Différentiation totale du système",
    "tex": "\\begin{cases}u'_Y\\,\\Delta Y+u'_i\\,\\Delta i+u'_Z\\,\\Delta Z=0\\\\ v'_Y\\,\\Delta Y+v'_i\\,\\Delta i+v'_Z\\,\\Delta Z=0\\end{cases}\\;\\xrightarrow{\\text{résolution}}\\;\\begin{cases}\\Delta Y/\\Delta Z=\\dots\\\\ \\Delta i/\\Delta Z=\\dots\\end{cases}",
    "intuition": "Pour de petites variations, les effets s'additionnent : on a deux équations linéaires en ΔY et Δi, qu'on sait résoudre.",
    "read": "« Deux équations linéaires en ΔY et Δi ; en les résolvant, on trouve ΔY/ΔZ et Δi/ΔZ. »",
    "vars": [
     [
      "u'_Y,u'_i,u'_Z,v'_Y,v'_i,v'_Z",
      "dérivées partielles (données)"
     ],
     [
      "\\Delta Y,\\Delta i",
      "variations des variables endogènes"
     ]
    ],
    "effects": [
     "Le signe de ΔY/ΔZ et de Δi/ΔZ s'obtient directement à partir des signes des dérivées."
    ],
    "example": "Voir 7.4.4 : ΔY/ΔG = 1/(1 − C') (cible de taux) ou 1/(1 − C' + I'L'_Y/L'_i) (cible de masse)."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "La statique comparative, c'est comme déplacer un curseur de réglage (ΔZ) et regarder de combien se déplace le point d'équilibre.",
  "graphs": [
   "is_lm"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Démonstration : de l'équilibre à la différentiation",
    "steps": [
     {
      "text": "Avant la perturbation, l'équilibre vérifie les deux équations :",
      "tex": "u(Y,i,Z)=0\\quad\\text{et}\\quad v(Y,i,Z)=0"
     },
     {
      "text": "Après la perturbation (Z a bougé de ΔZ), le nouvel équilibre vérifie aussi les deux équations :",
      "tex": "u(Y+\\Delta Y,i+\\Delta i,Z+\\Delta Z)=0\\quad\\text{et}\\quad v(Y+\\Delta Y,i+\\Delta i,Z+\\Delta Z)=0"
     },
     {
      "text": "On soustrait (après − avant). Comme les deux valent zéro, la différence vaut zéro aussi :",
      "tex": "u(Y+\\Delta Y,i+\\Delta i,Z+\\Delta Z)-u(Y,i,Z)=0\\quad\\text{(idem pour }v)"
     },
     {
      "text": "Développement au premier ordre : pour de petites variations, la variation de u = (sa pente en Y) × ΔY + (sa pente en i) × Δi + (sa pente en Z) × ΔZ.",
      "tex": "u'_Y\\Delta Y+u'_i\\Delta i+u'_Z\\Delta Z=0"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "#### En une phrase\n« Faire de la statique comparative », c'est changer un réglage de politique et calculer de combien bougent la demande et le taux.\n\n#### Les réglages de l'État\n{G ; T ; (M* ou i*)} sont des **variables de politique économique qui influencent la demande agrégée** décrite par IS/LM.\n\nLe gouvernement (ou la banque centrale) peut les manipuler, **dans la mesure où cela reste compatible avec la contrainte budgétaire de l'État.**\n\n#### La question\n**Que devient la demande agrégée lorsque la puissance publique change une des variables exogènes de politique \\(Z\\), avec \\(Z=\\{G;T;(M^*\\text{ ou }i^*)\\}\\) ?**\n- En économie, cette analyse s'appelle « **faire une statique comparative** » : on compare l'équilibre avant et après. Cela permet de comprendre l'effet de l'intervention publique.\n- Mathématiquement, c'est toujours la même méthode : on fait une **différenciation des équations d'équilibre**.\n\n#### La méthode, étape par étape\n**Résolution faite dans le cas d'une politique de masse monétaire :** \\(M^*\\) exogène et \\(i_t\\) endogène. (La logique est identique dans le cas d'une politique de taux \\(i^*\\).)\n\n1. L'équilibre \\((Y^d_t,i_t)\\) est décrit par les 2 relations IS et LM. Il dépend d'un paramètre exogène \\(Z\\), avec \\(Z=(G,T,\\text{ ou }M^*)\\). On a donc un **système d'équations implicites** :\n   - IS : \\(u(Y^d_t,i_t,Z)=0\\) ;\n   - LM : \\(v(Y^d_t,i_t,Z)=0\\).\n2. **Lorsque \\(Z\\) passe de manière exogène** (l'État le change) **à la valeur \\(Z+\\Delta Z\\)**, l'équilibre bouge de \\(\\Delta Y^d_t\\) et \\(\\Delta i_t\\). Les nouvelles valeurs sont \\(Y^d_t+\\Delta Y^d_t\\) et \\(i_t+\\Delta i_t\\). (NB : \\(Z\\) peut être un vecteur, c'est-à-dire plusieurs variables exogènes.)\n3. On trouve \\(\\Delta(Y^d_t,\\Delta i_t)\\) en **différenciant le système IS et LM** par rapport à \\(Y^d_t\\), \\(i_t\\) et \\(Z\\).\n4. Avant la perturbation : \\(u(Y,i,Z)=0,\\;v(Y,i,Z)=0\\). Après : \\(u(Y+\\Delta Y,i+\\Delta i,Z+\\Delta Z)=0,\\;v(Y+\\Delta Y,i+\\Delta i,Z+\\Delta Z)=0\\). **En soustrayant** (après − avant) : \\(u(Y+\\Delta Y,i+\\Delta i,Z+\\Delta Z)-u(Y,i,Z)=0\\) et \\(v(\\dots)-v(Y,i,Z)=0\\).\n5. Avec un **développement au premier ordre** (raisonnable si \\(\\Delta Z\\sim\\%\\), c'est-à-dire petit), on obtient la **différentiation totale du système** : \\(u'_Y\\Delta Y+u'_i\\Delta i+u'_Z\\Delta Z=0\\) et \\(v'_Y\\Delta Y+v'_i\\Delta i+v'_Z\\Delta Z=0\\) (les dérivées sont **données**).\n6. **Résolution du système :** on trouve \\(\\Delta Y/\\Delta Z=\\dots\\) et \\(\\Delta i/\\Delta Z=\\dots\\)\n\nCette méthode **se généralise immédiatement** à \\(n\\) variables endogènes, \\(n\\) relations d'équilibre et \\(p\\) variables exogènes (\\(X_1,\\dots,X_p\\)). Elle est bien plus puissante que l'analyse graphique !\n\n#### Comment savoir quoi différencier\n**Comment savoir quoi différencier :**\n- si \\(X_t\\) = variable **endogène** : on garde \\(X_t\\) → \\(dX_t\\neq0\\) ;\n- si \\(X_t\\) = variable **exogène qui bouge** : on garde \\(X_t\\) → \\(dX_t\\neq0\\) ;\n- si \\(X_t\\) = variable **exogène qui ne bouge pas** : \\(dX_t=0\\).\n\n> **Astuce :** pose-toi une seule question pour chaque lettre : « est-ce qu'elle bouge dans cet exercice ? » Si oui, elle a un « d » devant ; sinon, son « d » vaut zéro.",
  "short": "« Faire de la statique comparative », c'est changer un réglage de politique et calculer de combien bougent la demande et le taux.",
  "graph": "is_lm"
 },
 {
  "id": "7.4.3",
  "title": "Contrainte budgétaire",
  "type": "point",
  "formulas": [
   {
    "title": "Contrainte budgétaire de l'État (en niveau)",
    "tex": "G-T=\\frac{M}{P}+\\frac{Dette}{P}",
    "intuition": "Le déficit de l'État (dépenses − impôts) doit être financé : soit en créant de la monnaie, soit en émettant de la dette.",
    "read": "« Les dépenses moins les impôts égalent la monnaie créée plus la dette émise, en termes réels. »",
    "vars": [
     [
      "G-T",
      "déficit public"
     ],
     [
      "M/P",
      "monnaie créée (réelle)"
     ],
     [
      "Dette/P",
      "dette émise (réelle)"
     ]
    ],
    "effects": [
     "↑ G (sans ↑ T) ⇒ ↑ M/P ou ↑ Dette/P.",
     "↑ T ⇒ réduit le besoin de financement."
    ],
    "example": "G = 110, T = 100 ⇒ déficit = 10 ⇒ financé par 10 de dette (ou 6 de dette et 4 de monnaie créée)."
   },
   {
    "title": "Contrainte budgétaire en différences",
    "tex": "\\Delta G-\\Delta T=\\frac{\\Delta M}{P}+\\frac{\\Delta Dette}{P}\\qquad\\text{ou}\\qquad dG-dT=\\frac{dM}{P}+\\frac{dDette}{P}",
    "intuition": "Si l'État change un instrument, il doit en changer au moins un autre pour que le budget reste équilibré.",
    "read": "« La variation des dépenses moins celle des impôts égale la variation de monnaie plus celle de dette. »",
    "vars": [
     [
      "\\Delta G,\\Delta T,\\Delta M,\\Delta Dette",
      "variations des instruments"
     ]
    ],
    "effects": [
     "↑ dG de 1 sans ↑ dT : ↑ dette de 1 (ou ↑ monnaie de 1, ou une combinaison).",
     "Seuls 3 instruments sur 4 sont indépendants."
    ],
    "example": "dG = +10 et dT = +4 ⇒ dDette/P + dM/P = 10 − 4 = +6."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un ménage qui dépense plus (G ↑) sans gagner plus (T constant) doit emprunter (dette) ou vendre quelque chose : le budget doit toujours « boucler ».\n\nL'État aussi, mais lui peut en plus créer de la monnaie.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nL'État ne peut pas tout faire en même temps : chaque dépense doit être financée par des impôts, de la dette ou de la monnaie.\n\n#### Les quatre instruments de l'État\n**La contrainte budgétaire en niveau.** L'État peut jouer sur :\n1. les **dépenses publiques** (\\(G\\)) : la politique budgétaire ;\n2. les **impôts** (\\(T\\)) : la politique fiscale ;\n3. les **taux directeurs** ou la **masse monétaire** : la politique monétaire ;\n4. la **dette publique** : la politique de la dette.\n\nEn économie fermée, la **contrainte budgétaire (consolidée État-Banque centrale)** s'écrit :\n\\[G-T=\\dfrac{M}{P}+\\dfrac{Dette}{P}\\]\n\n(Ici, \\(M\\) et \\(Dette\\) veulent dire la monnaie et la dette **créées pendant l'année**, pas toute la monnaie ni toute la dette du pays. Le chapitre 10 écrit la version complète, avec la dette d'hier et ses intérêts.)\n\n#### On ne peut pas tout choisir librement\n**NB : on ne peut pas utiliser les 4 instruments de manière autonome !**\n- Le déficit public se finance par **émission de dette publique** ou par **seigneuriage / monétisation de la dette** (créer de la monnaie pour payer).\n- Illustration : la **crise de la dette souveraine en zone Euro (≈ 2010)**. La BCE est autonome des gouvernements, et il lui est interdit d'acheter de la dette sur les marchés primaires (mais c'est OK sur le marché secondaire après 2010).\n- En économie ouverte, il faut ajouter les variations de réserves officielles.\n- Enfin, il peut être utile dans certains cas de séparer le bilan de l'État et celui de la banque centrale.\n\n#### En variations\n**La contrainte budgétaire en différences :** elle est aussi vraie en **différences premières** (en variations) :\n\\[\\Delta G-\\Delta T=\\dfrac{\\Delta M}{P}+\\dfrac{\\Delta Dette}{P}\\]\n\nAinsi, **toute variation d'un des instruments doit être compensée par une variation d'un ou plusieurs autres instruments**, pour que la contrainte reste vraie.\n\n!> L'État ne dispose en fait que de **3 instruments indépendants** de politique économique : la contrainte budgétaire limite leur utilisation.",
  "short": "L'État ne peut pas tout faire en même temps :",
  "graph": null
 },
 {
  "id": "7.4.4",
  "title": "Impact sur la demande agrégée des politiques macroéconomiques",
  "type": "point",
  "formulas": [
   {
    "title": "Multiplicateur des dépenses publiques (cible de taux directeur)",
    "tex": "\\begin{cases}dY=C'\\,dY+dG\\\\ dM/P=L'_Y\\,dY\\end{cases}\\;\\Longrightarrow\\;\\frac{dY}{dG}=\\frac{1}{1-C'}>0",
    "intuition": "Si la banque centrale maintient le taux fixe, chaque euro de dépense publique en plus génère 1/(1−C') euros de revenu : le revenu supplémentaire est consommé en partie, qui devient un autre revenu, etc.",
    "read": "« Avec un taux fixe, le multiplicateur des dépenses publiques égale 1 divisé par (1 − C'). »",
    "vars": [
     [
      "C'",
      "propension marginale à consommer"
     ],
     [
      "dY/dG",
      "multiplicateur des dépenses publiques"
     ]
    ],
    "effects": [
     "↑ dG ⇒ ↑ dY (de 1/(1−C') fois plus).",
     "↑ C' ⇒ ↑ multiplicateur.",
     "di = 0 : le taux ne bouge pas, donc pas d'éviction financière.",
     "(même méthode, T) ↑ dT ⇒ dY/dT = −C'/(1−C') < 0 : un impôt de plus fait baisser Y."
    ],
    "example": "C' = 0,9 ⇒ dY/dG = 1/0,1 = 10 : +1 million de dépense publique → +10 millions de PIB. Avec C' = 0,6 : 2,5. (Ordre de grandeur réel : dG = +1 million € → dY ≈ +1,4 million € en France.)"
   },
   {
    "title": "Multiplicateur des dépenses publiques (cible de masse monétaire)",
    "tex": "\\frac{dY}{dG}=\\frac{1}{1-C'+I'\\,L'_Y/L'_i}>0\\qquad\\text{avec}\\quad di=-\\frac{L'_Y}{L'_i}\\,dY>0",
    "intuition": "Quand la BC fixe la quantité de monnaie, la hausse de la demande fait monter le taux d'intérêt, ce qui décourage l'investissement : c'est l'effet d'éviction, qui réduit le multiplicateur.",
    "read": "« Avec une masse monétaire fixe, le multiplicateur égale 1 divisé par (1 − C' + un terme d'éviction positif). »",
    "vars": [
     [
      "I'L'_Y/L'_i>0",
      "terme d'éviction financière"
     ],
     [
      "di",
      "hausse du taux d'intérêt"
     ]
    ],
    "effects": [
     "↑ dG ⇒ ↑ dY (moins qu'avec cible de taux) et ↑ i (di > 0).",
     "↑ |I'| (investissement très sensible au taux) ⇒ éviction plus forte ⇒ multiplicateur plus faible.",
     "↑ L'_Y ou ↓ |L'_i| (LM plus pentue) ⇒ éviction plus forte."
    ],
    "example": "C' = 0,8 ⇒ avec cible de taux : 1/0,2 = 5. Si I'L'_Y/L'_i = 0,3 : avec cible de masse : 1/(0,2 + 0,3) = 2. L'éviction divise le multiplicateur par 2,5."
   },
   {
    "title": "Chaîne du multiplicateur keynésien",
    "tex": "\\Delta Y^d=\\Delta G+C'\\Delta G+C'^2\\Delta G+\\dots=\\Delta G\\,(1+C'+C'^2+\\dots)=\\Delta G\\cdot\\frac{1}{1-C'}",
    "intuition": "La dépense publique initiale devient revenu, dont une part C' est consommée, ce qui devient revenu, dont une part C' est consommée… C'est une somme géométrique.",
    "read": "« La hausse de la demande égale ΔG fois (1 + C' + C' au carré + …), ce qui fait ΔG divisé par (1 − C'). »",
    "vars": [
     [
      "C'^n\\Delta G",
      "effet de la n-ième « vague » de dépenses"
     ]
    ],
    "effects": [
     "↑ C' ⇒ chaque vague est plus grande, la somme est plus grande."
    ],
    "example": "C' = 0,9, ΔG = 1 million : 1 + 0,9 + 0,81 + … = 10 millions."
   }
  ],
  "steps": [],
  "warning": "**Éviction financière** : avec une cible de masse monétaire, la hausse du taux d'intérêt réduit l'effet de la politique budgétaire.\n\nAvec une cible de taux, il n'y a pas d'éviction, car i* est fixé.",
  "example": "L'État construit une route (dG). Les ouvriers dépensent leur salaire chez les commerçants, qui dépensent chez d'autres...\n\nMais si l'État emprunte beaucoup, les taux d'intérêt montent, et les entreprises renoncent à certains investissements : une partie de l'effet est « chassée ».",
  "graphs": [
   "is_lm_fiscal"
  ],
  "figs": [
   {
    "src": "img/c7-eviction.jpg",
    "caption": "IS/LM : éviction financière (ΔG > 0, cible de masse monétaire)",
    "note": "Effet 1 : IS se déplace vers la droite (multiplicateur keynésien).\n\nEffet 2 : le taux monte (de i₀ à i₀ + Δi), ce qui freine l'investissement (éviction financière)."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nUne hausse des dépenses publiques fait grimper la demande grâce au multiplicateur ; mais si la banque centrale fixe la monnaie, le taux monte et « chasse » une partie de l'investissement (éviction).\n\n#### Le cas étudié\nÀ titre d'illustration, on analyse la **politique budgétaire, \\(dG\\gtrless0\\)**.\n\nD'abord, il est crucial de **spécifier les modalités de financement** (dire comment elle est financée). Ici, on suppose qu'elle est **financée par la dette** : \\(dG=\\dfrac{dDette}{P}\\) (on combinera cette relation avec la différenciation de l'équilibre).\n\nQue devient la demande agrégée quand \\(dG>0\\) (\\(\\Rightarrow\\dfrac{dDette}{P}>0\\)) ? On imagine une expansion budgétaire pour fixer les idées. On donne la chaîne causale (les intuitions) et la résolution analytique (valable quel que soit le signe de \\(dG\\)).\n\n#### Cas 1 : la banque centrale fixe le taux\n**Résolution analytique : IS/LM avec cible de taux directeur**\n\n**1. Contexte :** IS/LM (simplifié) avec **cible de taux directeur** :\n- \\(Y=C(Y-T)+I(i^*+\\Delta-\\pi^a)+G\\) ;\n- \\(M/P=L(Y,i^*)\\).\n\n**On agit uniquement sur \\(G\\)**, donc \\(dT=di^*=0\\) (on n'y touche pas).\n\nQui reçoit un « d » ?\n- \\(Y\\) endogène → \\(dY\\) ;\n- \\(T\\) exogène **non touché** → pas de différenciation ;\n- \\(i^*\\) exogène (la BC le contrôle, mais ici il ne bouge pas) → pas de différenciation ;\n- \\(G\\) exogène manipulé → différencié → \\(dG\\) ;\n- \\(M\\) endogène (il réagit, sans être manipulé directement) ; \\(P\\) endogène → \\(dM/P\\) ;\n- \\(L\\) : on ne différencie que par sa 1ère variable (\\(Y\\)), car \\(i^*\\) ne bouge pas → \\(L'_YdY\\).\n\nOn obtient : \\(dY=C'dY+dG\\) et \\(dM/P=L'_YdY\\). Donc \\(dY(1-C')=dG\\) :\n\\[\\dfrac{dY}{dG}=\\dfrac{1}{1-C'}>0\\]\n\n→ C'est le **multiplicateur des dépenses publiques, multiplicateur keynésien**, avec \\(1-C'>0\\). Si l'État augmente \\(G\\) de 1 unité avec une cible de taux directeur, il augmente \\(Y\\) de \\(1/(1-C')\\).\n\n#### La chaîne du multiplicateur, en mots\n**Chaîne causale :** \\(G\\uparrow\\), \\(Y\\uparrow\\), \\(C\\uparrow\\), \\(Y\\uparrow\\), \\(C\\uparrow\\), … (\\(C'\\) = propension marginale à consommer ≈ 0,9).\n\nExemple : \\(+1\\) million, puis \\(C'\\times1=0{,}9\\), puis \\(C'^2=0{,}81\\), … **= multiplicateur keynésien.**\n\nFormellement :\n\\[\\Delta Y^d=\\Delta G+C'\\Delta G+C'^2\\Delta G+\\dots=\\Delta G(1+C'+C'^2+\\dots)=\\Delta G\\cdot\\dfrac{1}{1-C'}\\]\ndonc \\(\\dfrac{\\Delta Y^d}{\\Delta G}=\\dfrac{1}{1-C'}>0\\).\n\n> **Imagine des dominos.** L'État fait tomber le premier (il dépense). Chaque domino en fait tomber un autre un peu plus petit (on dépense une partie de ce qu'on reçoit). Au total, beaucoup plus de dominos tombent que le premier.\n\n#### Cas 2 : la banque centrale fixe la monnaie\n**Résolution analytique : IS/LM avec cible de masse monétaire**\n\n**2. Contexte :** IS/LM (simplifié) avec **cible de masse monétaire** :\n- \\(Y=C(Y-T)+I(i+\\Delta-\\pi^a)+G\\) ;\n- \\(M^*/P=L(Y,i)\\) ;\n- \\(M^*\\) est exogène, mais ne bouge pas ici → \\(dM^*=0\\).\n\nÉtapes :\n1. Différentielles de IS et LM : \\(dY=C'dY+I'\\cdot di+dG\\) et \\(0=L'_YdY+L'_idi\\).\n2. Dans LM : \\(L'_YdY+L'_idi=0\\Rightarrow di=-\\dfrac{L'_YdY}{L'_i}\\).\n3. On remplace dans IS : \\(dY=C'dY+I'\\Big(-\\dfrac{L'_YdY}{L'_i}\\Big)+dG\\Rightarrow dY\\Big(1-C'+I'\\dfrac{L'_Y}{L'_i}\\Big)=dG\\).\n4. On obtient le **multiplicateur des dépenses publiques** :\n\\[\\dfrac{dY}{dG}=\\dfrac{1}{1-C'+I'\\cdot L'_Y/L'_i}>0\\]\nC'est l'effet d'« **éviction financière** ».\n\n#### Pourquoi le multiplicateur est plus petit\nRegardons les signes : \\(1-C'>0\\) ; \\(I'<0\\), \\(L'_Y>0\\), \\(L'_i<0\\) → donc \\(I'L'_Y/L'_i>0\\).\n\n**Puisqu'on ajoute un terme positif au dénominateur (éviction financière), le multiplicateur devient plus petit qu'avant.**\n\n→ \\(dY/dG|_{i^*}>dY/dG|_{M^*}\\) : l'effet d'une expansion budgétaire avec **taux directeur est plus fort** qu'avec **cible de masse monétaire**.\n\n#### La chaîne causale avec éviction\n**Chaîne causale (cible de masse monétaire) :** \\(G\\uparrow\\), \\(Y^d\\uparrow\\), \\(C\\uparrow\\), \\(Y^d\\uparrow\\), … (même logique de multiplicateur keynésien).\n\n**Mais** il y a une **rétroaction sur les marchés financiers** :\n1. \\(L(Y\\uparrow,i)\\) : la demande de liquidité augmente ;\n2. → on **vend des titres** pour avoir de la monnaie ;\n3. → les prix sur les marchés financiers baissent ;\n4. → le rendement des actifs financiers augmente (\\(i\\uparrow\\)) ;\n5. → l'investissement diminue beaucoup (car très sensible à \\(i\\)) ;\n6. → la consommation diminue → la demande \\(Y^d\\) diminue.\n\n→ **Effets contradictoires !!!** Il faut que \\(i\\) augmente pour que \\(L\\) reste stable : c'est l'effet d'éviction financière.\n\n#### Sur le graphique\n**Résolution graphique (\\(\\Delta G>0\\), cible de masse monétaire) :**\n- Effet de \\(\\Delta G>0\\) sur IS ? Pour un \\(r\\) fixé, \\(Y\\) augmente : la courbe **IS se déplace vers la droite**.\n- Pas d'effet de \\(\\Delta G\\) sur la courbe LM.\n- **Nouvel équilibre ?** Les **taux s'ajustent toujours très rapidement** : l'économie est donc en permanence sur LM. L'ajustement de \\(Y\\) le long de IS prend plus de temps.\n- **Effet 1 : multiplicateur keynésien. Effet 2 : éviction financière.**",
  "short": "Une hausse des dépenses publiques fait grimper la demande grâce au multiplicateur ; mais si la banque centrale fixe la monnaie, le taux monte et « chasse » une partie de l'investissement (éviction).",
  "graph": "is_lm_fiscal"
 },
 {
  "id": "7.4.5",
  "title": "La politique monétaire",
  "type": "point",
  "formulas": [
   {
    "title": "Multiplicateur monétaire (cible de taux directeur)",
    "tex": "\\begin{cases}dY=C'\\,dY+I'\\,di^*\\\\ dM/P=L'_Y\\,dY+L'_i\\,di^*\\end{cases}\\;\\Longrightarrow\\;(1-C')\\,dY=I'\\,di^*\\;\\Longrightarrow\\;\\frac{dY}{di^*}=\\frac{I'}{1-C'}<0",
    "intuition": "Si la BC baisse son taux directeur, l'investissement augmente, ce qui relance la demande et déclenche l'effet multiplicateur.",
    "read": "« L'effet d'une variation du taux directeur sur la demande égale I' divisé par (1 − C') ; il est négatif. »",
    "vars": [
     [
      "I'",
      "sensibilité de l'investissement au taux (négative)"
     ],
     [
      "di^*",
      "variation du taux directeur"
     ]
    ],
    "effects": [
     "↓ i* (di* < 0) ⇒ ↑ Y (dY > 0).",
     "↑ i* ⇒ ↓ Y (contraction de la demande).",
     "↑ |I'| ⇒ effet plus fort. ↑ C' ⇒ effet plus fort (multiplicateur)."
    ],
    "example": "I' = −20 par point de taux, C' = 0,8. Baisse de i* de 1 point (di* = −1) : dY = (−20)(−1)/(0,2) = 20/0,2 = 100."
   },
   {
    "title": "Multiplicateur monétaire (cible de masse monétaire)",
    "tex": "\\frac{dY}{dM^*/P}=\\frac{I'/L'_i}{1-C'+I'\\,L'_Y/L'_i}>0",
    "intuition": "En augmentant la quantité de monnaie, la BC fait baisser le taux d'intérêt, ce qui stimule l'investissement et la demande (avec un léger effet d'éviction).",
    "read": "« L'effet d'une hausse de la monnaie sur la demande égale (I' sur L'_i) divisé par (1 − C' + le terme d'éviction). »",
    "vars": [
     [
      "dM^*/P",
      "variation de la masse monétaire réelle"
     ]
    ],
    "effects": [
     "↑ M* ⇒ ↑ Y (dY > 0) et ↓ i (au total le taux baisse malgré l'éviction).",
     "↑ |I'| ⇒ ↑ effet. ↑ |L'_i| (LM plus plate) ⇒ effet plus fort sur Y."
    ],
    "example": "I' = −20, L'_i = −10, L'_Y = 0,5, C' = 0,8. Numérateur : (−20)/(−10) = 2. Dénominateur : 0,2 + (−20)(0,5)/(−10) = 0,2 + 1. Donc dY/(dM/P) = (2)/(0,2 + (−20)(0,5)/(−10)) = 2/(0,2 + 1) ≈ 1,67."
   }
  ],
  "steps": [],
  "warning": "- dY/di* < 0 : une hausse du taux directeur contracte la demande.\n- dY/d(M*/P) > 0 : une hausse de la masse monétaire relance l'économie.",
  "example": "Baisser les taux directeurs, c'est comme baisser le prix du crédit.\n1. Les entreprises empruntent et investissent plus.\n2. Les ménages consomment plus.\n3. Cela crée des revenus supplémentaires pour d'autres.\n\nQuand le taux est déjà à zéro, la banque centrale doit « injecter de la monnaie » autrement.",
  "graphs": [
   "is_lm"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nBaisser le taux directeur ou injecter de la monnaie fait baisser les taux, encourage l'investissement et relance la demande.\n\n#### Cas 1 : la banque centrale fixe le taux\n**IS/LM (simplifié) avec cible de taux directeur**\n\n**Détente monétaire = baisse des taux directeurs : \\(di^*<0\\).**\n\n**Chaîne causale :**\n1. \\(i^*\\downarrow\\) ;\n2. → \\(i_{LT}\\downarrow\\) (\\(=i^*+\\Delta\\) : toutes les maturités baissent) ;\n3. → \\(I\\uparrow\\) (la consommation augmente un peu aussi, même si ce n'est pas modélisé dans IS) ;\n4. → \\(Y^d\\uparrow\\), \\(C\\uparrow\\), \\(Y^d\\uparrow\\), … → le multiplicateur fait monter \\(Y^d\\) ↑↑.\n\n**Multiplicateur monétaire** (par différenciation de l'équilibre) :\n- \\(dY=C'dY+I'di^*\\) et \\(dM/P=L'_YdY+L'_idi^*\\) ;\n- donc \\((1-C')dY=I'di^*\\) ;\n\\[\\dfrac{dY}{di^*}=\\dfrac{I'}{1-C'}<0\\]\n→ **Quand on augmente les taux, on contracte la demande.**\n\n(Qui reçoit un « d » ? \\(Y\\) endogène ; \\(T\\) non touché → non différencié ; \\(i^*\\) exogène et fixé par la BC → différencié ; \\(G\\) exogène non manipulé ; \\(M\\) endogène et non manipulé.)\n\n#### Cas 2 : la banque centrale fixe la monnaie\n**IS/LM (simplifié) avec cible de masse monétaire**\n\n**Détente monétaire = injection de liquidités** : on augmente \\(M^*\\) par une opération d'open-market : \\(dM^*=-dDette>0\\).\n- La BC achète des titres avec la monnaie qu'elle a créée.\n- Elle achète des titres de maturité courte, car elle n'aime pas prendre de risques → des titres de type AAA.\n- (Contrainte budgétaire : \\(dM+dDette=0\\), avec \\(dM>0\\) et \\(dDette<0\\).)\n\n**Chaîne causale :** (\\(I\\) endogène, \\(G\\) non touché, \\(M^*\\) exogène et manipulé)\n1. \\(M^*\\uparrow\\) ;\n2. → \\(i\\downarrow\\) (\\(i+\\Delta\\downarrow\\) : toute la courbe des taux baisse) ;\n3. → \\(I\\uparrow\\) (c'est plus facile pour les entreprises d'acheter du capital physique) ;\n4. → \\(Y^d\\uparrow\\) (on relance l'économie) ;\n5. → \\(L\\uparrow\\) → \\(i\\uparrow\\) un peu : c'est un petit **effet d'éviction financière**.\n\n**Au total \\(i\\downarrow>i\\uparrow\\)** : la baisse l'emporte.\n\n**Multiplicateur monétaire** (par différenciation de l'équilibre) :\n- \\(dY=C'dY+I'di\\) et \\(\\dfrac{dM^*}{P}=L'_YdY+L'_idi\\) ;\n- on isole \\(di=\\Big(\\dfrac{dM^*}{P}-L'_YdY\\Big)\\dfrac{1}{L'_i}\\) et on le remplace dans IS :\n\\[\\dfrac{dY}{dM^*/P}=\\dfrac{I'/L'_i}{1-C'+I'\\cdot L'_Y/L'_i}>0\\]\n→ **Quand on augmente la masse monétaire, on relance l'économie.**",
  "short": "Baisser le taux directeur ou injecter de la monnaie fait baisser les taux, encourage l'investissement et relance la demande.",
  "graph": "is_lm"
 },
 {
  "id": "7.4.6",
  "title": "Remarques diverses",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Un médicament qui met 5 trimestres à agir peut arriver quand le patient est déjà guéri (ou pire).\n\nC'est le risque d'une politique conjoncturelle qui arrive trop tard.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [
   "Cible de taux : dY/dG = 1/(1−C') ; dY/di* = I'/(1−C') < 0.",
   "Cible de masse : dY/dG = 1/(1−C'+I'L'_Y/L'_i) (éviction) ; dY/d(M*/P) = (I'/L'_i)/(1−C'+I'L'_Y/L'_i) > 0.",
   "Contrainte budgétaire : dG − dT = dM/P + dDette/P."
  ],
  "explanation": "#### En une phrase\nQuatre remarques pratiques : combiner les politiques, mesurer leurs effets, tenir compte des délais, et vérifier que le modèle colle aux données.\n\n#### 1. Le « policy mix »\n**Le « policy mix »** = combiner plusieurs politiques macro, **dans les limites autorisées par la contrainte budgétaire** :\n\\[dG-dT=\\dfrac{dM}{P}+\\dfrac{dDette}{P}\\]\n- Si \\(G\\) varie, il faut compenser par une variation de \\(T\\), de la dette ou de \\(M\\).\n- **En combinant les 2 instruments, on aura 3 différentiels** : \\(dIS\\), \\(dLM\\), \\(dG=\\frac{dM}{P}+\\frac{dDette}{P}\\).\n\n#### 2. Chiffrer les multiplicateurs\n**Le chiffrage des multiplicateurs :** pour bien conduire les politiques publiques, il faut des versions plus riches et chiffrées de IS/LM : les **modèles macroéconométriques**. Ils mesurent l'intensité des effets d'une politique sur les variables macro.\n\n**Ordre de grandeur : \\(dG=+1\\) million € du PIB → \\(dY^d=+1{,}4\\) million € en France.**\n\n#### 3. Les délais d'action\n**Temps de latence des interventions :**\n- Sur le **marché des biens et services**, les entreprises et ménages réagissent lentement (inertie) : l'ajustement du revenu national prend du temps (**≈ 6-8 trimestres**).\n- Sur le **marché de la monnaie**, les opérateurs financiers réagissent très vite, et les taux longs se transmettent assez vite à l'investissement : c'est plus rapide (**≈ 3-4 trimestres**).\n- En pratique, le **délai de réaction moyen des économies européennes à des mesures de politique conjoncturelle est de 5 trimestres.**\n- Ce délai rend la politique économique risquée face aux chocs : elle peut produire son plein effet quand la conjoncture a déjà changé…\n\n#### 4. Le modèle marche-t-il ?\n**Le modèle IS/LM explique-t-il bien les données ?** Oui ! (voir le cours de BSc 1).",
  "short": "Quatre remarques pratiques : combiner les politiques, mesurer leurs effets, tenir compte des délais, et vérifier que le modèle colle aux données.",
  "graph": null
 },
 {
  "id": "7.5",
  "title": "Stabilisation et politique de taux",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nL'économie reçoit sans cesse des « secousses » (des chocs) ; la banque centrale doit choisir le meilleur outil pour les amortir.",
  "short": "L'économie reçoit sans cesse des « secousses » (des chocs) ; la banque centrale doit choisir le meilleur outil pour les amortir.",
  "graph": null
 },
 {
  "id": "7.5.1",
  "title": "Modèle IS/LM augmenté",
  "type": "point",
  "formulas": [
   {
    "title": "IS/LM augmenté de chocs",
    "tex": "\\begin{cases}Y^d_t=C\\big(Y^d_t-T,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+I\\big(Y^d_t,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+G+\\tilde u\\\\[2mm]\\dfrac{M_t}{P_t}=L(Y^d_t,\\;i_t)+\\tilde v\\end{cases}",
    "intuition": "On ajoute à IS un choc de demande (ũ) et à LM un choc de demande de liquidité (ṽ), qui peuvent être positifs ou négatifs.",
    "read": "« IS avec un choc ũ en plus ; LM avec un choc ṽ en plus. »",
    "vars": [
     [
      "\\tilde u",
      "choc sur la demande de biens et services (confiance, richesse…)"
     ],
     [
      "\\tilde v",
      "choc sur la demande de liquidité (portefeuilles)"
     ],
     [
      "Var(\\tilde v)>Var(\\tilde u)",
      "LM plus volatile que IS"
     ]
    ],
    "effects": [
     "ũ > 0 ⇒ IS se déplace vers la droite ⇒ ↑ Y^d (et ↑ i si cible de masse).",
     "ũ < 0 ⇒ IS à gauche ⇒ ↓ Y^d.",
     "ṽ > 0 (demande de monnaie ↑) ⇒ LM à gauche ⇒ ↑ i (cible de masse) ⇒ ↓ Y^d.",
     "ṽ < 0 ⇒ LM à droite ⇒ ↓ i ⇒ ↑ Y^d."
    ],
    "example": "Une victoire à la Coupe du monde : ũ = +2 (en unités de demande). Un krach boursier : ṽ > 0 et ũ < 0."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "- Un grand événement sportif met tout le monde de bonne humeur : les gens dépensent plus (choc positif sur IS).\n- Un krach boursier fait fuir vers le liquide et réduit la richesse : double choc (LM et IS).",
  "graphs": [
   "shock_policy"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nOn ajoute à IS et LM des **chocs** imprévus (bonnes ou mauvaises surprises) qui font bouger la demande.\n\n#### Les chocs\n**Modélisation des chocs macroéconomiques.** L'économie subit en permanence des **chocs exogènes** (on ajoute un peu de hasard, de « stochastique »).\n- Ils peuvent être négatifs ou positifs, petits ou gros.\n- Ils touchent la **consommation**, l'**investissement** ou la **demande de liquidités**.\n- ⇒ La demande agrégée est perturbée, et \\(Y^d_t\\) fluctue de façon aléatoire.\n\nOn les note :\n- \\(\\tilde u\\) : **choc sur la demande de B&S** (biens et services) ;\n- \\(\\tilde v\\) : **choc sur la demande de liquidité**.\n\n#### Ce qu'il faut savoir sur ces chocs\n- Les chocs \\((\\tilde u;\\tilde v)\\) peuvent être positifs ou négatifs.\n- **Les chocs sur LM sont plus volatils que ceux sur IS : \\(Var(\\tilde v)>Var(\\tilde u)\\).** Pourquoi ?\n  - LM repose sur des **arbitrages financiers** : comment répartir son portefeuille entre titres et liquidités. Les opérateurs de marché sont sophistiqués et réagissent vite aux informations et aux anticipations.\n  - IS est faite de **variables réelles qui ont plus d'inertie** (qui bougent lentement) : la consommation incompressible des ménages et des administrations, les habitudes (effets d'addiction), etc.\n- → Des politiques macroéconomiques peuvent **amortir l'effet de ces chocs** et **stabiliser la demande**.\n\n> **Imagine une voiture sur une route bosselée.** Les chocs sont les bosses. La politique de stabilisation, ce sont les amortisseurs.\n\n#### Des exemples de chocs\n**Exemples de chocs** (touchent-ils IS, LM ou les deux ?) :\n1. **Victoire à la coupe du monde de football** :\n   - IS : le moral des ménages monte ; \\(\\tilde u>0\\) → \\(Y^d_t\\uparrow\\).\n2. **Prévision par le FMI d'une sortie de crise précoce :**\n   - IS : le moral des ménages et des entreprises monte ; \\(\\tilde u>0\\).\n   - LM : les entreprises feront plus de chiffre d'affaires → on espère des dividendes plus élevés ⇒ les opérateurs financiers achètent plus d'actions et gardent moins de liquidités ; \\(\\tilde v<0\\).\n3. **Krach du marché actions ?**\n   - LM : les opérateurs financiers gardent plus de liquidités pour prendre moins de risques ; \\(\\tilde v>0\\).\n   - IS : la richesse financière des ménages diminue ⇒ ↓ consommation ; \\(\\tilde u<0\\) (**effet de richesse**).",
  "short": "On ajoute à IS et LM des chocs imprévus (bonnes ou mauvaises surprises) qui font bouger la demande.",
  "graph": "shock_policy"
 },
 {
  "id": "7.5.2",
  "title": "Quel instrument ?",
  "type": "point",
  "formulas": [
   {
    "title": "Intervention pour compenser un choc négatif de demande (−u)",
    "tex": "di=\\frac{du}{I'}\\qquad\\text{et}\\qquad\\frac{dM}{P}=L'_i\\,di",
    "intuition": "Pour compenser un choc de demande −u (u > 0 est la taille du choc), il faut modifier le taux de di = du/I' (une baisse, car I' < 0), puis fournir la monnaie correspondante dM/P = L'_i·di. L'intervention demande de connaître précisément I', L'_i et la taille du choc.",
    "read": "« Le taux doit changer de du divisé par I' ; la monnaie doit changer de L'_i fois ce changement de taux. »",
    "vars": [
     [
      "du",
      "taille du choc de demande −u (du > 0)"
     ],
     [
      "I'",
      "sensibilité de l'investissement au taux"
     ],
     [
      "L'_i",
      "sensibilité de la demande de monnaie au taux"
     ]
    ],
    "effects": [
     "Un choc −u plus grand ⇒ une baisse de taux plus grande nécessaire (di = du/I' < 0).",
     "Si on se trompe sur I' ou sur du ⇒ on sur- ou sous-stimule l'économie."
    ],
    "example": "Choc −u de taille du = 10 ; I' = −5 par point de taux : di = 10/(−5) = −2, soit une baisse de 2 points (qui ajoute 2 × 5 = 10 d'investissement et compense le choc). Si L'_i = −10 : dM/P = (−10)(−2) = +20 de monnaie à injecter."
   },
   {
    "title": "Choc de liquidité et politique de taux",
    "tex": "\\text{Cible de taux : }\\frac{dM}{P}=dv\\ (\\text{endogène})\\;\\Rightarrow\\;dY=0\\qquad\\qquad\\text{Cible de masse : }\\frac{dM}{P}=dv\\ (\\text{injection})\\;\\Rightarrow\\;LM_2=LM_0",
    "intuition": "Face à un choc de demande de monnaie, la politique de taux n'a rien à faire : la BC fournit automatiquement la monnaie demandée. Avec une cible de masse, il faut injecter exactement dv.",
    "read": "« Avec un taux fixe, la monnaie s'ajuste toute seule et Y ne bouge pas ; avec une masse fixe, il faut injecter exactement dv. »",
    "vars": [
     [
      "dv",
      "choc de demande de liquidité"
     ]
    ],
    "effects": [
     "Politique de taux : Y inchangé après un choc +v (neutralisation complète).",
     "Politique de masse : un choc +v contracte Y si la BC n'injecte pas dv."
    ],
    "example": "dv = +5 : avec cible de taux, M s'ajuste automatiquement de +5 ; avec cible de masse, il faut une injection de +5 pour éviter la contraction."
   }
  ],
  "steps": [],
  "warning": "Confondre un choc +u avec un choc −v conduit à une réponse contre-productive.\n\n« Ne rien faire » peut être préférable à une politique proactive mal calibrée.",
  "example": "- Si une secousse touche la monnaie (ṽ) et que la banque centrale fixe le taux, elle absorbe la secousse sans que l'économie réelle ne la sente.\n- Si c'est un choc de demande (ũ), la politique de taux ne le corrige pas toute seule.",
  "graphs": [
   "shock_policy"
  ],
  "figs": [
   {
    "src": "img/c7-choc-v-taux.jpg",
    "caption": "Scénario 1 : choc +v avec politique de taux",
    "note": "LM₀ ne bouge pas : E₀ = E₁. Pas besoin d'intervenir."
   },
   {
    "src": "img/c7-choc-v-masse.jpg",
    "caption": "Scénario 2 : choc +v avec politique de masse",
    "note": "+v contracte l'économie en E₁ (LM₁).\n\nUne injection de liquidité ramène à E₀ (LM₀ = LM₂)."
   },
   {
    "src": "img/c7-choc-u-taux.jpg",
    "caption": "Scénario 3 : choc −u avec politique de taux",
    "note": "IS₁ part à gauche : forte contraction (Y₁).\n\nIntervention pour revenir en E₂ (+dM, i₁)."
   },
   {
    "src": "img/c7-choc-u-masse.jpg",
    "caption": "Scénario 4 : choc −u avec politique de masse",
    "note": "Effet de l'éviction monétaire (i₀ → i₁).\n\nIntervention +dM pour revenir en Y₀."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nComme les chocs sur la monnaie sont les plus fréquents, la banque centrale préfère **fixer le taux** : cela les neutralise automatiquement.\n\n#### La question\nÀ des fins de **stabilisation de DA**, la Banque Centrale doit-elle utiliser un instrument de **masse monétaire** ou de **taux directeur** ?\n\n#### Le cadre d'analyse\n**Analyse graphique** du cadre IS/LM avec un choc sur IS ou sur LM :\n- \\(Y=C+I+G-u\\) ;\n- \\(\\dfrac{M}{P}=L(Y,i)+v\\).\n\nIl y a **4 scénarios possibles** : un choc \\(-u\\) ou \\(+v\\), et une politique de taux ou de masse monétaire.\n- \\(E_0\\) = avant le choc ;\n- \\(E_1\\) = après le choc, sans intervention ;\n- \\(E_2\\) = après le choc, avec intervention de l'État.\n\n#### Scénario 1 : choc +v, politique de taux\n**(1) Choc \\(+v\\) avec politique de taux :**\n- Le choc \\(+v\\) **ne déplace pas LM₀**. La monnaie s'ajuste toute seule : \\(\\dfrac{dM}{P}=dv\\).\n- **Pas besoin d'intervenir !** La politique de taux **neutralise complètement l'impact des chocs monétaires** sur la sphère réelle. Rien ne change sur la courbe des taux.\n\n#### Scénario 2 : choc +v, politique de masse\n**(2) Choc \\(+v\\) avec politique de masse :**\n- \\(+v\\) provoque une **contraction en \\(E_1\\)** : LM se déplace vers la gauche (\\(M^*_0/P=L(Y,i)+v\\)).\n- Une **injection de liquidité** (création de monnaie) permet de revenir en \\(E_0\\) (\\(LM_0=LM_2\\)) : \\(\\dfrac{M^*_1}{P}=L(Y,i)+v\\) avec \\(M^*_1>M^*_0\\). L'intervention est une injection \\(\\dfrac{dM}{P}=dv\\).\n- **La réponse adaptée suppose de mesurer avec précision \\(+v\\).**\n\n#### Scénarios 3 et 4 : choc −u\n**(3) Choc \\(-u\\) avec politique de taux** et **(4) choc \\(-u\\) avec politique de masse :**\n- IS se déplace vers la gauche.\n- **Sans intervention, la récession est plus forte sous une politique de taux**. Pourquoi ? Avec un taux fixe, i* reste bloqué ; avec une cible de masse, i baisse de lui-même et amortit le choc.\n- Dans les 2 cas, il faut **intervenir** pour que \\(di=\\dfrac{du}{I'}\\) et \\(\\dfrac{dM}{P}=L'_idi\\) (ce qui ramène \\(Y\\) en \\(E_0\\)).\n- ⇒ **Intervention délicate à calibrer** : il faut estimer précisément les élasticités et le choc \\(-u\\).\n\n#### Les conclusions\n**Conclusions :**\n1. **Réponse contre-productive si les chocs sont mal identifiés.** On peut confondre \\(+u\\) et \\(-v\\) ! Ce danger est réel quand on ne sait pas bien quel choc a eu lieu, ni sa taille. « **Ne rien faire** » peut alors être préférable à une politique active mal réglée.\n2. **Quel instrument utilisent les banques centrales (BC) ?**\n   - Si la **volatilité de \\(v\\)** domine, alors la **politique de taux** est préférable.\n   - Si la **volatilité de \\(u\\)** domine, alors la **politique de masse** est préférable.\n   - En pratique, en temps normal, **les chocs sur LM sont plus fréquents que les chocs sur IS**. Il est donc plus simple de stabiliser le revenu avec une **politique de taux** (qui n'exige pas de mesurer exactement la taille du choc) qu'avec une politique de masse monétaire.\n\n!> ⇒ **Dans la suite du cours, on supposera (sauf mention contraire) que la BC mène une politique de taux en fixant de manière exogène un taux directeur \\(i^*\\).**",
  "short": "Comme les chocs sur la monnaie sont les plus fréquents, la banque centrale préfère fixer le taux :",
  "graph": "shock_policy"
 },
 {
  "id": "7.5.3",
  "title": "Règle de taux",
  "type": "point",
  "formulas": [
   {
    "title": "Règle de Taylor (simplifiée)",
    "tex": "i^*_t=(r^*+\\pi^a_{LT}-\\Delta)+\\theta\\,(\\pi_t-\\pi^*)\\qquad\\Longleftrightarrow\\qquad i^*_t+\\Delta-\\pi^a_{LT}=r^*+\\theta\\,(\\pi_t-\\pi^*)",
    "intuition": "La BC fixe un taux « neutre » (r* + inflation attendue − prime) et le relève quand l'inflation dépasse la cible (θ mesure sa réactivité). Le taux réel de long terme est alors égal à r* + θ(π − π*).",
    "read": "« Le taux directeur égale le taux neutre (r* + inflation attendue − Δ), plus θ fois l'écart d'inflation à la cible. »",
    "vars": [
     [
      "i^*_t",
      "taux directeur"
     ],
     [
      "r^*",
      "taux d'intérêt réel naturel (r* ≈ PMK)"
     ],
     [
      "\\pi^a_{LT}",
      "inflation anticipée de long terme"
     ],
     [
      "\\Delta",
      "prime de maturité"
     ],
     [
      "\\theta",
      "réactivité de la BC à l'écart d'inflation"
     ],
     [
      "\\pi_t,\\pi^*",
      "inflation observée et cible (≈ 2 %)"
     ]
    ],
    "effects": [
     "↑ π_t (au-dessus de π*) ⇒ ↑ i* ⇒ ↑ r_LT ⇒ ↓ I, ↓ C ⇒ ↓ Y^d ⇒ ↓ π.",
     "↓ π_t (sous π*) ⇒ ↓ i* ⇒ ↑ Y^d.",
     "↑ θ ⇒ réaction plus forte de la BC.",
     "↑ r* ⇒ ↑ i* (même π).",
     "↑ π* (cible plus élevée) ⇒ ↓ i* (pour un π donné)."
    ],
    "example": "r* = 2 %, π^a = 2 %, Δ = 1 %, θ = 0,5, π* = 2 %. Si π = 4 % : i* = (2 + 2 − 1) + 0,5 (4 − 2) = 3 + 1 = 4 %. Si π = 2 % : i* = 3 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un thermostat :\n- quand il fait trop chaud (inflation trop haute), la BC refroidit (elle monte les taux) ;\n- quand il fait trop froid (inflation trop basse), elle réchauffe (elle baisse les taux).\n\nθ règle la sensibilité du thermostat.",
  "graphs": [
   "taylor"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "Règle de Taylor : i* = (r* + π^a − Δ) + θ(π − π*).",
   "Objectif 1 : inflation ≈ π* ≈ 2 %. Objectif 2 : r_LT proche de r* ≈ PMK.",
   "Si choc dominant sur LM (v) ⇒ politique de taux. Si choc dominant sur IS (u) ⇒ politique de masse."
  ],
  "explanation": "#### En une phrase\nLa **règle de Taylor** dit à la banque centrale comment fixer son taux : un niveau « neutre », relevé quand l'inflation dépasse la cible.\n\n#### Les deux objectifs de la banque centrale\n**À quel niveau \\(i^*\\) la BC fixe-t-elle son taux directeur ?**\n\n**Objectif 1 : atteindre une cible d'inflation \\(\\pi^*\\)** (en général autour de 2 %).\n- Si \\(\\pi_t>\\pi^*\\) : augmenter \\(i^*\\) pour freiner la demande \\(Y^d_t\\) (donc \\(\\pi_t\\downarrow\\) à l'équilibre OA-DA).\n- Si \\(\\pi_t<\\pi^*\\) : diminuer \\(i^*\\) pour relancer la demande \\(Y^d_t\\) (donc \\(\\pi_t\\uparrow\\) à l'équilibre OA-DA).\n\n**Objectif 2 : politique monétaire « neutre »**, qui ne « distord » pas (ne déforme pas) l'économie réelle.\n- On règle la courbe des taux pour que le **taux d'intérêt réel de LT soit proche de son « niveau naturel » \\(r^*\\)**.\n- \\(r^*\\) est lui-même déterminé par la démographie, la TFP et le stock de capital : \\(r^*\\approx MPK\\).\n- \\(C\\) et \\(I\\) dépendent de \\(i^*+\\Delta-\\pi^a_{LT}=r^a_{LT}\\). Le but : que \\(r^a_{LT}\\) se rapproche de \\(r^*\\).\n\n#### La règle de Taylor\n**La règle de Taylor** (très populaire parmi les BC) donne un taux directeur qui poursuit ces deux objectifs :\n\\[i^*_t=(r^*+\\pi^a_{LT}-\\Delta)+\\theta(\\pi_t-\\pi^*)\\]\n\n- La première parenthèse est le taux « neutre ».\n- Le second terme ajoute une correction quand l'inflation s'écarte de la cible ; \\(\\theta\\) dit à quel point la BC réagit.\n\n#### À noter\n- C'est une règle dite **simplifiée**, car elle ignore l'objectif d'output-gap (le chômage). Sauf mention contraire, on suppose dans le cours que le taux directeur suit cette règle.\n- (Après la crise de 2008, ce type de règle a été provisoirement mis de côté, et les BC se sont tournées vers le **Quantitative Easing** : une politique de masse monétaire.)\n\n> **Imagine un thermostat.** Quand il fait trop chaud (inflation trop haute), il refroidit (monte les taux). Quand il fait trop froid, il réchauffe (baisse les taux). θ règle la sensibilité du thermostat.",
  "short": "La règle de Taylor dit à la banque centrale comment fixer son taux :",
  "graph": "taylor"
 },
 {
  "id": "7.6",
  "title": "Courbe de demande agrégée",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nOn combine IS et la règle de Taylor pour obtenir la courbe de demande agrégée DA, qui descend quand l'inflation monte.",
  "short": "On combine IS et la règle de Taylor pour obtenir la courbe de demande agrégée DA, qui descend quand l'inflation monte.",
  "graph": null
 },
 {
  "id": "7.6.1",
  "title": "La relation décroissante entre inflation et demande agrégée",
  "type": "point",
  "formulas": [
   {
    "title": "Chaîne causale de la DA",
    "tex": "\\pi_t\\uparrow\\;\\Rightarrow\\;i^*_t\\uparrow\\;\\Rightarrow\\;I\\downarrow,\\,C\\downarrow\\;\\Rightarrow\\;Y^d_t\\downarrow",
    "intuition": "Quand l'inflation monte, la BC relève son taux, ce qui freine investissement et consommation, donc la demande.",
    "read": "« L'inflation monte, donc le taux directeur monte, donc investissement et consommation baissent, donc la demande baisse. »",
    "vars": [
     [
      "\\pi_t",
      "inflation"
     ],
     [
      "i^*_t",
      "taux directeur"
     ]
    ],
    "effects": [
     "↑ π ⇒ ↓ Y^d : la DA est décroissante dans le plan (Y, π)."
    ],
    "example": "π passe de 2 % à 4 % avec θ = 0,5 : i* monte de 1 point ; r_LT monte de 1 point ; I baisse ; Y^d baisse."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Quand les prix s'emballent, la banque centrale serre la vis.\n1. Emprunter devient cher.\n2. On achète moins.\n3. La demande baisse.\n\nLa demande globale est donc d'autant plus faible que l'inflation est élevée.",
  "graphs": [
   "da_curve"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nPlus l'inflation est forte, plus la banque centrale freine, donc plus la demande est faible : la DA **descend**.\n\n#### Ce que représente la DA\n- La **courbe DA** donne, **pour chaque niveau possible de l'inflation \\(\\pi_t\\)**, le niveau de demande \\(Y^d_t\\) compatible avec IS et LM.\n- **Attention, inflation « possible » ≠ inflation « observée »** (celle qui sort de l'équilibre macro OA/DA) !\n\n#### Le modèle utilisé\n**Modèle IS/LM avec règle de Taylor :**\n- (IS) : \\(Y^d_t=C(Y^d_t-T,i^*_t+\\Delta-\\pi^a_{LT})+I(Y^d_t,i^*_t+\\Delta-\\pi^a_{LT})+G\\) ;\n- (LM, \\(i^*\\) exogène, fixé par la BC) : \\(\\dfrac{M_t}{P_t}=L(Y^d_t,i^*_t)\\) ;\n- (règle de Taylor) : \\(i^*_t=(r^*+\\pi^a_{LT}-\\Delta)+\\theta(\\pi_t-\\pi^*)\\).\n\n#### Le mécanisme, étape par étape\nDans IS/LM, l'**inflation \\(\\pi_t\\) est « prise comme donnée »**. Que fait une hausse de \\(\\pi_t\\) à la demande \\(Y^d_t\\) ?\n1. Hausse de \\(\\pi_t\\) ;\n2. Hausse du taux directeur \\(i^*_t\\) (politique monétaire) ;\n3. Baisse de l'investissement et de la consommation (IS) ;\n4. Baisse de la demande agrégée \\(Y^d_t\\) (directement, et indirectement via le multiplicateur keynésien).\n\n!> → **Conclusion : \\(Y^d_t\\) diminue lorsque \\(\\pi_t\\) augmente. DA est décroissante.** (C'est une courbe de pente négative.)",
  "short": "Plus l'inflation est forte, plus la banque centrale freine, donc plus la demande est faible :",
  "graph": "da_curve"
 },
 {
  "id": "7.6.2",
  "title": "Construction de la courbe DA",
  "type": "point",
  "formulas": [
   {
    "title": "DA implicite (IS + règle de Taylor)",
    "tex": "Y^d_t=C\\big(Y^d_t-T,\\;r^*+\\theta(\\pi_t-\\pi^*)\\big)+I\\big(Y^d_t,\\;r^*+\\theta(\\pi_t-\\pi^*)\\big)+G",
    "intuition": "On remplace le taux directeur dans IS par la règle de Taylor : la demande dépend maintenant de l'inflation.",
    "read": "« IS dans laquelle le taux réel est remplacé par r* + θ(π − π*). »",
    "vars": [
     [
      "r^*+\\theta(\\pi_t-\\pi^*)",
      "taux réel de long terme fixé par la BC"
     ]
    ],
    "effects": [
     "↑ π_t ⇒ ↑ taux réel ⇒ ↓ C, ↓ I ⇒ ↓ Y^d."
    ],
    "example": "Avec r* = 2 %, θ = 0,5, π* = 2 % : si π = 2 % ⇒ r = 2 % ; si π = 6 % ⇒ r = 2 % + 0,5 × 4 % = 4 %."
   },
   {
    "title": "Pente de la DA",
    "tex": "dY=C'_YdY+\\theta C'_\\pi d\\pi+I'_ydY+\\theta I'_\\pi d\\pi\\;\\Longrightarrow\\;\\frac{dY}{d\\pi}=\\theta\\,\\frac{C'_\\pi+I'_\\pi}{1-C'_Y-I'_y}<0",
    "intuition": "Quand l'inflation augmente d'un point, la demande baisse d'autant plus que la BC réagit fortement (θ grand) et que consommation et investissement sont sensibles au taux.",
    "read": "« La pente de la DA égale θ fois (C'_π + I'_π) divisé par (1 − C'_Y − I'_y) ; elle est négative. »",
    "vars": [
     [
      "C'_\\pi, I'_\\pi",
      "sensibilités de C et I au taux réel (négatives)"
     ],
     [
      "1-C'_Y-I'_y",
      "positif (stabilité du multiplicateur)"
     ]
    ],
    "effects": [
     "↑ θ ⇒ DA plus plate/ plus inclinée (réaction plus forte de la demande à π).",
     "↑ |C'_π| ou ↑ |I'_π| ⇒ pente plus forte.",
     "↑ C'_Y ⇒ ↑ multiplicateur ⇒ pente plus forte."
    ],
    "example": "θ = 0,5, C'_π + I'_π = −4 par point de taux réel, 1 − C'_Y − I'_y = 0,2 : dY/dπ = 0,5 × (−4)/0,2 = −10 (en unités de Y par point d'inflation)."
   },
   {
    "title": "Fonction DA à plusieurs variables",
    "tex": "Y^d_t=DA\\big(\\underset{(-)}{\\pi_t};\\;\\underset{(+)}{G},\\;\\underset{(-)}{T},\\;\\underset{(-)}{r^*},\\;\\underset{(+)}{\\pi^*}\\big)",
    "intuition": "La demande agrégée dépend de l'inflation (négativement) et des paramètres de politique : la dépense publique (+), les impôts (−), le taux naturel r* (−), la cible d'inflation π* (+).",
    "read": "« La demande dépend de l'inflation (moins), de G (plus), de T (moins), de r* (moins) et de π* (plus). »",
    "vars": [
     [
      "G,T",
      "politique budgétaire"
     ],
     [
      "r^*,\\pi^*",
      "paramètres de la règle de Taylor"
     ]
    ],
    "effects": [
     "↑ G, ↓ T, ↓ r*, ↑ π* ⇒ ↓ i* ⇒ ↑ Y^d pour chaque π : DA se déplace vers la droite."
    ],
    "example": "Hausse de G de 10 ⇒ DA se déplace à droite de 10/(1 − C' …) pour chaque niveau d'inflation."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Pense à la DA comme un menu : pour chaque niveau d'inflation (le « prix »), elle indique combien les gens veulent acheter (la « quantité »).\n\nPlus l'inflation est élevée, plus la banque centrale freine, moins on demande.",
  "graphs": [
   "da_curve"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nOn met la règle de Taylor dans IS : on obtient la DA, puis on calcule sa pente, qui est négative.\n\n#### Étape 1 : la DA « implicite »\n**Pour obtenir la DA de manière implicite**, on combine (IS) et la règle monétaire. Comme \\(i^*_t+\\Delta-\\pi^a_{LT}=r^*+\\theta(\\pi_t-\\pi^*)\\), on obtient :\n\\[Y^d_t=C\\big(Y^d_t-T,\\;r^*+\\theta(\\pi_t-\\pi^*)\\big)+I\\big(Y^d_t,\\;r^*+\\theta(\\pi_t-\\pi^*)\\big)+G\\]\n\n#### Étape 2 : la pente\n**Pour étudier le sens de variation**, on différencie l'équation IS-RM par rapport à \\(Y\\) et \\(\\pi\\) :\n\\[dY=C'_YdY+\\theta C'_\\pi d\\pi+I'_ydY+\\theta I'_\\pi d\\pi\\]\n\nEn poussant le calcul (on regroupe les \\(dY\\) à gauche) :\n\\[\\dfrac{dY}{d\\pi}=\\theta\\,\\dfrac{C'_\\pi+I'_\\pi}{1-C'_Y-I'_y}<0\\]\n\n- Au numérateur : \\(C'_\\pi<0\\) et \\(I'_\\pi<0\\) ;\n- au dénominateur : \\(1-C'_Y-I'_y>0\\) ;\n- → **pente négative.**\n\n#### Étape 3 : la DA comme fonction\n**Mathématiquement**, pour obtenir la forme exacte de la DA, il « suffit » de résoudre l'équation IS-RM. On obtient une **fonction \\(DA(\\cdot)\\) à plusieurs variables** :\n\\[Y^d_t=DA(\\pi_t;\\,G,\\,T,\\,r^*,\\,\\pi^*)\\]\n\nAvec les signes :\n- \\(\\pi_t\\) (−) ;\n- \\(G\\) (+) ;\n- \\(T\\) (−) ;\n- \\(r^*\\) (−) ;\n- \\(\\pi^*\\) (+).",
  "short": "On met la règle de Taylor dans IS : on obtient la DA, puis on calcule sa pente, qui est négative.",
  "graph": "da_curve"
 },
 {
  "id": "7.6.3",
  "title": "Effet des politiques macroéconomiques sur la courbe DA",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Si l'État dépense plus, ou si la banque centrale baisse son taux, les gens veulent acheter plus, quel que soit le niveau d'inflation.\n\nToute la courbe se décale vers la droite.",
  "graphs": [
   "da_curve"
  ],
  "figs": [
   {
    "src": "img/c7-da-deplacement.jpg",
    "caption": "Déplacement de la courbe DA",
    "note": "Un creusement du déficit public ou un desserrement monétaire déplace toute la courbe DA vers la droite (DA → DA′)."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "#### En une phrase\nPlus de dépenses publiques, moins d'impôts ou une banque centrale plus souple déplacent **toute** la courbe DA vers la droite.\n\n#### Ce qui se passe\n- La courbe DA représente la relation entre \\(Y^d\\) et \\(\\pi_t\\), à \\((G,T)\\) donnés.\n- Un **creusement du déficit public** (\\(d(G-T)>0\\)) ou un **desserrement monétaire** (\\(dr^*<0\\)) :\n  1. augmente \\(Y^d\\) pour chaque niveau d'inflation \\(\\pi\\) possible ;\n  2. donc **déplace vers la droite toute la courbe DA** (DA → DA′).\n- (Griffonnage du cours : si \\(G\\uparrow\\), \\(T\\downarrow\\), \\(r^*\\downarrow\\) ou \\(\\pi^*\\uparrow\\) ⇒ \\(i^*\\downarrow\\) ⇒ \\(Y^d\\uparrow\\).)\n\n> **Bouger le long de la courbe ou déplacer la courbe ?** Un changement de \\(\\pi\\) fait **glisser** le long de la DA. Un changement de \\(G\\), \\(T\\), \\(r^*\\) ou \\(\\pi^*\\) **déplace** toute la DA.",
  "short": "Plus de dépenses publiques, moins d'impôts ou une banque centrale plus souple déplacent toute la courbe DA vers la droite.",
  "graph": "da_curve"
 },
 {
  "id": "7.6.4",
  "title": "Conclusion",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [
   "oa_da"
  ],
  "figs": [
   {
    "src": "img/c7-oa-da-schema.jpg",
    "caption": "Schéma OA/DA",
    "note": "OALT verticale, OACT croissante, DA décroissante (et DA′ après un choc de demande).\n\nOn y voit les équilibres de court terme (CT) et de long terme (LT)."
   }
  ],
  "proofs": [],
  "remember": [
   "DA décroissante : ↑ π ⇒ ↑ i* ⇒ ↓ I, C ⇒ ↓ Y^d.",
   "Y^d = DA(π ; G, T, r*, π*) : signes (−)(+)(−)(−)(+).",
   "G ↑, T ↓, r* ↓, π* ↑ ⇒ DA se déplace vers la droite."
  ],
  "explanation": "#### En une phrase\nOn a construit la demande ; il reste à construire l'offre et à les faire se rencontrer.\n\n#### Ce qu'il reste à faire\n**Ce qu'il nous reste à faire :**\n1. la **construction de OA CT et LT** (l'offre agrégée de court et de long terme) ;\n2. **confronter OA et DA** pour trouver l'**équilibre macroéconomique** \\((Y,\\pi)\\) de court et de long terme.",
  "short": "On a construit la demande ; il reste à construire l'offre et à les faire se rencontrer.",
  "graph": "oa_da"
 }
]);
